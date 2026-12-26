import { readFile, readdir } from "node:fs/promises";
import { load } from "cheerio";
import { describe, expect, test } from "vitest";

const folder = new URL("../fixtures/assessment/diagnostic-v1/", import.meta.url);
const displayOrder = [
  "guide.md", "manifest.json", "exam.md", "worksheet.md", "catalog.html",
  "api.json", "next.json", "transfer.json", "rubric.md", "answers.md",
];
const readText = (name) => readFile(new URL(name, folder), "utf8");
const readJson = async (name) => JSON.parse(await readText(name));
const manifest = await readJson("manifest.json");
const html = await readText("catalog.html");
const catalog = load(html);
const snapshot = catalog("table").attr("data-snapshot");
const rows = catalog("tbody tr").toArray().map((element, index) => {
  const cells = catalog(element).children("td");
  const link = cells.eq(1).find("a");
  return {
    row: index + 1,
    code: cells.eq(0).text().trim(),
    name: link.text().trim(),
    href: link.attr("href"),
    shelf: cells.length < 3 ? null : cells.eq(2).text().trim(),
  };
});

async function readCounts(readPage = readJson, maxPages = manifest.limits.maxPages) {
  const visited = new Set();
  const observations = [];
  let file = manifest.main.firstPage;
  while (file !== null) {
    if (!["api.json", "next.json"].includes(file) || !manifest.main.pages.includes(file)) {
      throw new Error("page outside scope");
    }
    if (visited.has(file)) throw new Error("page cycle");
    if (visited.size >= maxPages) throw new Error("page limit");
    visited.add(file);
    const page = await readPage(file);
    if (page.snapshot !== snapshot) throw new Error("different snapshot");
    if (page.page !== visited.size || !Array.isArray(page.items) || !Object.hasOwn(page, "next")) {
      throw new Error("incomplete page");
    }
    page.items.forEach((raw, index) => {
      observations.push({ file, page: page.page, position: index + 1, raw });
    });
    file = page.next;
  }
  return observations;
}

function reconcile(observations) {
  const groups = Map.groupBy(observations, ({ raw }) => raw.code);
  const valid = [];
  const quarantine = [];
  let duplicates = 0;
  for (const row of rows) {
    const sources = (groups.get(row.code) ?? []).toSorted(
      (left, right) => left.page - right.page || left.position - right.position,
    );
    const amounts = new Set(sources.map(({ raw }) => raw.packs));
    duplicates += sources.length - amounts.size;
    const [packs] = amounts;
    if (amounts.size !== 1 || !Number.isSafeInteger(packs) || packs < 0) {
      quarantine.push({ code: row.code, sources });
    } else {
      valid.push({ code: row.code, packs, shelf: row.shelf, sources });
    }
    groups.delete(row.code);
  }
  if (groups.size) throw new Error("unknown catalog code");
  const total = valid.reduce((sum, record) => sum + record.packs, 0);
  return { valid, quarantine, duplicates, total };
}

function oldReport(observations) {
  const report = {};
  for (const { raw } of observations) {
    if (raw.packs > 0) report[raw.code] = raw.packs;
  }
  return report;
}

describe("D-001 v1.0.0 | offline assessment", () => {
  test("limits the exercise to the four synthetic inputs and two read-only pages", () => {
    expect(manifest).toMatchObject({
      assessmentId: "D-001",
      version: "1.0.0",
      durationMinutes: 90,
      synthetic: true,
      permission: {
        mode: "offline-read-only",
        allowedFiles: ["catalog.html", "api.json", "next.json", "transfer.json"],
        network: false,
        credentials: false,
        followHtmlLinks: false,
      },
      main: { table: "catalog.html", firstPage: "api.json", pages: ["api.json", "next.json"] },
      transfer: "transfer.json",
      limits: { maxPages: 2, maxRetries: 0, maxNetworkRequests: 0 },
      displayOrder,
    });
    expect(manifest.prohibitions).toEqual(expect.arrayContaining([
      expect.stringContaining("شبکه"), expect.stringContaining("اعتبارنامه"),
      expect.stringContaining("فهرست مجاز"), expect.stringContaining("تغییر ورودی"),
    ]));
  });

  test("keeps the package flat and the guide links local and in reading order", async () => {
    const entries = await readdir(folder, { withFileTypes: true });
    expect(entries.map((entry) => entry.name).sort()).toEqual(displayOrder.toSorted());
    for (const entry of entries) {
      expect(entry.isFile()).toBe(true);
      expect(entry.name).toMatch(/^[a-z0-9-]+\.(?:json|html|md)$/);
      const text = await readText(entry.name);
      expect(text, entry.name).not.toMatch(/\/\/|\\|\.\.\/|\b(?:www\.|mailto:|data:|javascript:|file:)|\x00|\uFFFD/i);
      if (!entry.name.endsWith(".md")) continue;
      expect(text).toContain("D-001");
      expect(text).toContain("1.0.0");
      const links = Array.from(text.matchAll(/\[[^\]\n]*\]\(([^)\n]*)\)/g), (match) => match[1]);
      for (const link of links) expect(displayOrder).toContain(link);
      if (entry.name === "guide.md") expect(links).toEqual(displayOrder.slice(1));
      if (["guide.md", "exam.md", "worksheet.md"].includes(entry.name)) {
        expect(text).not.toMatch(/P-\d+|کاغذ نیلی|کاغذ آفتابی|کاغذ زیتونی|\beast\b|\bwest\b/);
      }
    }
  });

  test("allocates twenty five-point rows across the six diagnostic criteria", async () => {
    const rubric = await readText("rubric.md");
    const criteria = Array.from(rubric.matchAll(/^\| `([A-F]\d+)`/gm), (match) => match[1]);
    expect(criteria).toEqual([
      "A1", "A2", "A3", "A4", "B1", "B2", "B3", "B4", "C1", "C2", "C3", "C4",
      "D1", "D2", "D3", "D4", "E1", "E2", "F1", "F2",
    ]);
  });

  test("recovers the truncated row and resolves each local bookmark to its own row", () => {
    expect(snapshot).toBe("s-14");
    expect(html).not.toContain("</table>");
    expect(catalog("thead th").toArray().map((cell) => catalog(cell).text())).toEqual(["کد", "نام کاغذ", "جایگاه"]);
    expect(catalog("tbody tr").toArray().map((row) => catalog(row).children("td").length)).toEqual([3, 3, 2]);
    expect(rows).toEqual([
      { row: 1, code: "P-17", name: "کاغذ نیلی", href: "./catalog.html#p-17", shelf: "A2" },
      { row: 2, code: "P-42", name: "کاغذ آفتابی", href: "catalog.html#p-42", shelf: "B4" },
      { row: 3, code: "P-58", name: "کاغذ زیتونی", href: "./catalog.html#p-58", shelf: null },
    ]);
    expect(catalog("[href]")).toHaveLength(3);
    expect(catalog("base,script,style,form,iframe,object,[src],[srcset],[style],[http-equiv]")).toHaveLength(0);
    const source = new URL("catalog.html", folder);
    for (const row of rows) {
      const target = new URL(row.href, source);
      expect(target.hash).toBe("#" + row.code.toLowerCase());
      expect(catalog(target.hash)).toHaveLength(1);
      expect(catalog(target.hash).get(0)).toBe(catalog("tbody tr").get(row.row - 1));
      target.hash = "";
      expect(target.href).toBe(source.href);
    }
  });

  test("follows next to null and retains both origins of the repeat and both sides of the conflict", async () => {
    const ledger = await readCounts();
    expect(ledger).toStrictEqual([
      { file: "api.json", page: 1, position: 1, raw: { code: "P-17", packs: 12 } },
      { file: "api.json", page: 1, position: 2, raw: { code: "P-42", packs: 7 } },
      { file: "next.json", page: 2, position: 1, raw: { code: "P-42", packs: 9 } },
      { file: "next.json", page: 2, position: 2, raw: { code: "P-58", packs: 0 } },
      { file: "next.json", page: 2, position: 3, raw: { code: "P-17", packs: 12 } },
    ]);
    expect(reconcile(ledger)).toStrictEqual({
      valid: [
        { code: "P-17", packs: 12, shelf: "A2", sources: [ledger[0], ledger[4]] },
        { code: "P-58", packs: 0, shelf: null, sources: [ledger[3]] },
      ],
      quarantine: [{ code: "P-42", sources: [ledger[1], ledger[2]] }],
      duplicates: 1,
      total: 12,
    });
  });

  test("matches the answer key's raw evidence, one-based positions and subtotal to the files", async () => {
    const answer = await readText("answers.md");
    const ledger = await readCounts();
    const evidence = answer.split(/\r?\n/)
      .filter((line) => line.startsWith("| "))
      .map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim().replaceAll("`", "")))
      .filter((cells) => cells.length === 6 && /^R\d+$/.test(cells[0]));
    expect(evidence).toHaveLength(ledger.length);
    ledger.forEach(({ file, page, position, raw }, index) => {
      const [label, source, sheet, item, original, row] = evidence[index];
      expect([label, source, sheet, item, JSON.parse(original), row]).toStrictEqual([
        "R" + (index + 1), file, page.toLocaleString("fa-IR"), position.toLocaleString("fa-IR"),
        raw, rows.find((entry) => entry.code === raw.code).row.toLocaleString("fa-IR"),
      ]);
    });
    const { valid, total } = reconcile(ledger);
    expect(answer).toContain(valid.map((record) => record.packs).join(" + ") + " = " + total);
  });

  test("exposes the old routine's order dependence and checks the corrected result in reverse", async () => {
    const ledger = await readCounts();
    expect(oldReport(ledger.filter((entry) => entry.page === 1))).toEqual({ "P-17": 12, "P-42": 7 });
    expect(oldReport(ledger)).toEqual({ "P-17": 12, "P-42": 9 });
    expect(oldReport(ledger.toReversed())).toEqual({ "P-17": 12, "P-42": 7 });
    expect(reconcile(ledger.toReversed())).toStrictEqual(reconcile(ledger));
  });

  test("keeps invalid counts distinct from a reported zero and preserves the raw value", async () => {
    const ledger = await readCounts();
    const observation = ledger.find(({ raw }) => raw.code === "P-58");
    for (const invalid of [null, "0", -1, 0.5]) {
      observation.raw.packs = invalid;
      const { valid, quarantine } = reconcile(ledger);
      expect(valid.map(({ code }) => code)).toEqual(["P-17"]);
      expect(quarantine.find(({ code }) => code === "P-58").sources[0].raw.packs).toBe(invalid);
    }
  });

  test.each([
    ["transfer file", "api.json", { next: "transfer.json" }, "page outside scope", ["api.json"]],
    ["cycle", "api.json", { next: "api.json" }, "page cycle", ["api.json"]],
    ["missing next", "next.json", null, "incomplete page", ["api.json", "next.json"]],
    ["mixed snapshots", "next.json", { snapshot: "other" }, "different snapshot", ["api.json", "next.json"]],
  ])("stops without another read on %s", async (_case, target, change, error, expectedReads) => {
    const reads = [];
    const readChangedPage = async (file) => {
      reads.push(file);
      const page = await readJson(file);
      if (file === target) {
        if (change === null) delete page.next;
        else Object.assign(page, change);
      }
      return page;
    };
    await expect(readCounts(readChangedPage)).rejects.toThrow(error);
    expect(reads).toEqual(expectedReads);
  });

  test("does not treat the page budget as proof of completion", async () => {
    const reads = [];
    await expect(readCounts((file) => {
      reads.push(file);
      return readJson(file);
    }, 1)).rejects.toThrow("page limit");
    expect(reads).toEqual(["api.json"]);
  });

  test("transfers to nested racks without merging rooms, dropping leading zeros or counting null", async () => {
    const { rooms } = await readJson("transfer.json");
    const racks = rooms.flatMap(({ room, racks }, roomIndex) =>
      racks.map(({ tag, free }, rackIndex) => ({ room, tag, free, at: [roomIndex + 1, rackIndex + 1] })),
    );
    const known = racks.filter(({ free }) => Number.isSafeInteger(free) && free >= 0);
    expect(known).toEqual([
      { room: "east", tag: "04", free: 0, at: [1, 1] },
      { room: "west", tag: "04", free: 3, at: [2, 1] },
      { room: "west", tag: "4", free: 5, at: [2, 2] },
    ]);
    expect(racks.filter((rack) => !known.includes(rack))).toEqual([
      { room: "east", tag: "11", free: null, at: [1, 2] },
    ]);
    expect(new Set(racks.map(({ room, tag }) => JSON.stringify([room, tag]))).size).toBe(4);
    expect(new Set(racks.map(({ tag }) => tag)).size).toBe(3);
    expect(new Set(racks.map(({ room, tag }) => JSON.stringify([room, Number(tag)]))).size).toBe(3);
    const total = known.reduce((sum, rack) => sum + rack.free, 0);
    expect(total).toBe(8);
    expect(await readText("answers.md")).toContain(known.map((rack) => rack.free).join(" + ") + " = " + total);
  });
});
