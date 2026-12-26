import { describe, test, expect } from "vitest";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import guide from "../projects/integrated/guide.json" with { type: "json" };
import { DatabaseSync } from "node:sqlite";
import { mkdtempDisposable } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { catalog, collect, parsePage } from "../projects/integrated/catalog.mjs";
import { publish, readActive } from "../projects/integrated/storage.mjs";
import { interruptPublication } from "../projects/integrated/interrupt.mjs";

async function withArchive(body) {
  const folder = await mkdtempDisposable(join(tmpdir(), "webkav-test-"));
  try {
    await body(join(folder.path, "archive.sqlite"));
  } finally {
    await folder.remove();
  }
}

function countRows(file) {
  const db = new DatabaseSync(file, { readOnly: true });
  try {
    return db.prepare("SELECT count(*) AS count FROM offers").get().count;
  } finally {
    db.close();
  }
}

describe("Price project: two local pages to one published snapshot", () => {
  test("the learner guide matches the real demonstration, including recovery", async () => {
    const { stdout } = await promisify(execFile)(process.execPath, ["projects/integrated/run.mjs"], {
      windowsHide: true, timeout: 30000,
    });
    expect(stdout.replaceAll("\r\n", "\n").trimEnd()).toBe(guide.output);
  }, 35000);
  test("scopes each amount to its own offer, preserves units and does not merge sellers", async () => {
    const result = await collect(catalog(1));
    expect(result.revision).toBe(1);
    expect(result.rows).toEqual([
      { seller: "shop", sku: "tea", raw: "125,000", unit: "IRR", rials: 125000, page: 1 },
      { seller: "coop", sku: "tea", raw: "12000", unit: "TOMAN", rials: 120000, page: 1 },
      { seller: "shop", sku: "dates", raw: "78,000", unit: "IRR", rials: 78000, page: 2 },
    ]);
  });
  test("changing a price-like element outside a card does not affect product data", () => {
    const html = catalog(1)[0].body;
    const changed = html.replace('class="price"', 'class="shipment"');
    expect(changed).not.toBe(html);
    expect(parsePage(changed, 1)).toEqual(parsePage(html, 1));
  });
  test.each([
    ["blank", "125,000", "", "invalid offer"],
    ["zero", "125,000", "0", "invalid offer"],
    ["wrong grouping", "125,000", "12,50", "invalid offer"],
    ["overflow during conversion", "12000", "900719925474100", "invalid offer"],
    ["foreign unit", "TOMAN", "USD", "invalid offer"],
    ["extra price", "125,000", '125,000</span><span class="price">3', "price count"],
    ["changed layout", 'class="price" data-unit=', 'class="new-price" data-unit=', "price count"],
    ["extra continuation", "</main>", '<a rel="next" href="/last">more</a></main>', "continuation"],
    ["not a link", '<a rel="next"', '<span rel="next"', "continuation"],
    ["no href", 'href="/last"', "", "continuation"],
    ["repeated page", 'href="/last"', 'href="/first"', "continuation"],
  ])("rejects %s before publication", (_label, old, replacement, error) => {
    const page = catalog(1)[0].body;
    expect(page).toContain(old);
    expect(() => parsePage(page.replace(old, replacement), 1)).toThrow(error);
  });
  test.each([
    ["unavailable page", { status: 503 }, "HTTP 503"],
    ["wrong type", { type: "application/json" }, "media type"],
    ["too many bytes", { body: "ش".repeat(9000) }, "body budget"],
    ["invalid encoding", { body: Buffer.from([0xc3, 0x28]) }, "encoded data"],
    ["different publication", catalog(2)[1], "mixed revisions"],
    ["repeated key", { body: catalog(1)[1].body.replace('data-sku="dates"', 'data-sku="tea"') }, "coverage"],
  ])("rejects %s over real loopback HTTP", async (_label, change, error) => {
    const pages = catalog(1);
    Object.assign(pages[1], change);
    await expect(collect(pages)).rejects.toThrow(error);
  });
  test("never publishes an incomplete set; reopens the file with the old values", async () => {
    await withArchive(async (file) => {
      const previous = await collect(catalog(1));
      expect(publish(file, previous)).toBe("published");
      const next = await collect(catalog(2));
      expect(() => publish(file, { ...next, rows: next.rows.slice(0, 2) })).toThrow("coverage");
      expect(() => publish(file, { ...next, rows: [...next.rows, next.rows[0]] })).toThrow("coverage");
      expect(() => publish(file, { ...next, revision: 0 })).toThrow();
      expect(() => publish(file, { ...next, rows: next.rows.map((row) => ({ ...row, rials: 7 })) })).toThrow("inconsistent amount");
      expect(readActive(file)).toEqual(previous);
      expect(countRows(file)).toBe(3);
    });
  });
  test("treats replay as a no-op but rejects older or conflicting snapshots", async () => {
    await withArchive(async (file) => {
      const first = await collect(catalog(1));
      const second = await collect(catalog(2));
      expect(publish(file, first)).toBe("published");
      expect(publish(file, second)).toBe("published");
      expect(publish(file, { ...second, rows: second.rows.toReversed() })).toBe("replay");
      expect(() => publish(file, first)).toThrow("stale revision");
      expect(() => publish(file, { ...first, revision: 2 })).toThrow("conflict");
      expect(readActive(file)).toEqual(second);
      expect(countRows(file)).toBe(6);
    });
  });
  test("a failed first transaction exposes no half-built initial snapshot", async () => {
    await withArchive(async (file) => {
      const first = await collect(catalog(1));
      expect(() => publish(file, first, (stage) => {
        if (stage === "head") throw Error("stop before commit");
      })).toThrow("stop before commit");
      expect(readActive(file)).toBeNull();
      expect(countRows(file)).toBe(0);
      expect(publish(file, first)).toBe("published");
    });
  });
  test.each(["first-row", "head", "committed"])("survives writer exit at %s and replay", async (point) => {
    await withArchive(async (file) => {
      const first = await collect(catalog(1));
      const second = await collect(catalog(2));
      publish(file, first);
      await interruptPublication(file, second, point);
      const committed = point === "committed";
      expect(readActive(file)).toEqual(committed ? second : first);
      expect(countRows(file)).toBe(committed ? 6 : 3);
      expect(publish(file, second)).toBe(committed ? "replay" : "published");
      expect(readActive(file)).toEqual(second);
      expect(countRows(file)).toBe(6);
    });
  }, 20000);
});
