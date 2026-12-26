import { describe, expect, test } from "vitest";
import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { load } from "cheerio";
import { checkReport } from "../src/reader/report-checker.js";
import { checkObservations } from "../src/reader/room-sheet.js";
import { examPage } from "../src/reader/exam.js";
import { examBlocks } from "../scripts/exam-documents.mjs";

const source = (name) => readFile("src/reader/" + name, "utf8");
const paper = (name) => readFile("fixtures/assessment/first-v1/" + name, "utf8");
const documents = ["brief.md", "worksheet.md", "paper.md", "delivery.md", "rubric.md", "labels.md", "change.md", "answer.md", "labels-key.md"];
const keys = ["answer.md", "labels-key.md"];
const match = (output) => checkReport("first", output);

describe("End of chapter one: a new local bulletin", () => {
  test("reconciles raw replies by identity and keeps the paper option faithful", async () => {
    const html = load(await source("halls.html"));
    const ids = html("[data-hall]").map((index, row) => html(row).attr("data-hall")).get();
    expect(ids).toEqual(["03", "3", "18"]);
    expect(html("[data-free]").map((index, cell) => html(cell).text()).get()).toEqual(["—", "—", "—"]);
    expect(html('[src^="http"], [href^="http"]')).toHaveLength(0);
    const printed = await paper("paper.md");
    for (const shift of ["morning", "evening"]) {
      const raw = await source("halls-" + shift + ".json");
      const reply = JSON.parse(raw);
      expect(reply.shift).toBe(shift);
      expect(reply.rows.map(({ id }) => id).sort()).toEqual([...ids].sort());
      expect(printed).toContain(JSON.stringify(reply));
      const agrees = reply.rows.every(({ id }, index) => id === ids[index]);
      expect(agrees).toBe(shift === "morning");
      if (agrees) {
        const best = reply.rows.reduce((first, next) => first.free > next.free ? first : next);
        expect(best).toEqual({ id: "18", free: 7 });
      } else expect(reply.rows.find(({ id }) => id === "3").free).toBeNull();
    }
  });
  test("has connected readable parts, keeps solutions folded and offers a non-executing text check", async () => {
    const files = Object.fromEntries(documents.map((name) => [name, name]));
    const entries = await Promise.all(documents.map(async (name) => ({ name, file: name, title: name,
      hidden: keys.includes(name), blocks: examBlocks(await paper(name), files) })));
    for (const name of documents) {
      const html = load(examPage("first", name, entries));
      expect(html("h1")).toHaveLength(1);
      expect(html(".kicker").text()).toContain("فصل اول");
      expect(html(".exam-nav a")).toHaveLength(documents.length);
      expect(html(".exam-key:not([open])")).toHaveLength(keys.includes(name) ? 1 : 0);
      expect(html('a[href="halls.html"][target="_blank"]')).toHaveLength(name === "brief.md" ? 1 : 0);
      expect(html("[data-observations] fieldset")).toHaveLength(name === "worksheet.md" ? 6 : 0);
      expect(html('[data-report="first"]')).toHaveLength(name === "delivery.md" ? 1 : 0);
    }
  });
  test("an independent order needs an identity join, pack arithmetic and a decision after each change", async () => {
    const sourceText = await paper("labels.md");
    const changes = await paper("change.md");
    const answer = await paper("labels-key.md");
    const files = Object.fromEntries(documents.map((name) => [name, name]));
    const [catalog, warehouse] = examBlocks(sourceText, files).filter((block) => block.type === "table");
    const stock = new Map(warehouse.rows.map(([id, remaining]) => [id, Number(remaining)]));
    expect([...stock.keys()]).toEqual(["12", "9", "09"]);
    expect(catalog.rows.map(([id]) => id)).toEqual(["09", "9", "12"]);
    const prices = catalog.rows.map(([id, size, price, shipping]) => {
      const count = 12 / Number(size);
      expect(Number.isInteger(count)).toBe(true);
      return { id, possible: count <= stock.get(id), total: count * Number(price) + Number(shipping) };
    });
    expect(prices).toEqual([
      { id: "09", possible: true, total: 62 }, { id: "9", possible: true, total: 60 },
      { id: "12", possible: false, total: 52 },
    ]);
    expect(changes).toContain("از ۹ به ۱۱");
    expect(changes).toContain("از ۳ به ۴");
    for (const message of ["base 9 60", "fee HOLD", "stock 12 52", "missing HOLD"]) {
      expect(sourceText + changes).not.toContain(message);
      expect(answer).toContain(message);
    }
  });

  test("the documented pair of static print statements runs, a syntax mistake stops both", async () => {
    const healthy = 'console.log("morning 18 7");\nconsole.log("evening HOLD");';
    expect(await paper("answer.md")).toContain(healthy);
    const run = (text) => spawnSync(process.execPath, ["--input-type=commonjs", "--eval", text], { encoding: "utf8", timeout: 5000, windowsHide: true });
    const broken = run(healthy.replace('HOLD");', 'HOLD";'));
    expect(broken.status).toBe(1);
    expect(broken.stderr).toContain("SyntaxError");
    expect(broken.stdout).toBe("");
    const repaired = run(healthy);
    expect(repaired.status).toBe(0);
    expect(match(repaired.stdout).matches).toBe(true);
  });

  test("matches a transcription by exact room, independent of response position", async () => {
    const form = new FormData();
    const blocks = examBlocks(await paper("paper.md"), Object.fromEntries(documents.map((name) => [name, name])));
    const table = blocks.find((block) => block.type === "table");
    for (const [column, shift] of ["morning", "evening"].entries()) {
      const { rows } = JSON.parse(await source("halls-" + shift + ".json"));
      form.set(shift + "-source", "observed");
      form.set(shift + "-decision", column ? "hold" : "deliver");
      for (const cells of table.rows) {
        const id = cells[0].replaceAll("`", "");
        const position = rows.findIndex((row) => row.id === id);
        const prefix = shift + "-" + id;
        form.set(prefix + "-position", String(position + 1));
        form.set(prefix + "-raw", String(rows[position].free));
        form.set(prefix + "-shown", cells[column + 1]);
        form.set(prefix + "-agreement", column ? "different" : "same");
      }
    }
    const review = () => checkObservations(form);
    expect(review()).toEqual({ issues: [], observed: 2, provided: 0, missing: 0 });
    const errors = () => review().issues.map((issue) => issue.field);
    form.set("evening-source", "provided");
    expect(errors()).toEqual(["evening-source"]);
    form.set("morning-source", "provided");
    expect(review()).toEqual({ issues: [], observed: 0, provided: 2, missing: 0 });
    form.set("morning-source", "observed");
    form.set("evening-source", "observed");
    form.set("morning-03-shown", "۲");
    form.set("morning-03-agreement", "different");
    form.set("morning-decision", "hold");
    expect(errors()).toEqual(["morning-03-shown"]);
    form.set("morning-03-agreement", "same");
    form.set("morning-decision", "deliver");
    expect(errors()).toEqual(["morning-03-shown", "morning-03-agreement", "morning-decision"]);
    form.set("morning-03-raw", "null");
    form.set("morning-03-shown", "-");
    form.set("morning-decision", "hold");
    expect(errors()).toEqual(["morning-03-raw", "morning-03-shown"]);
    form.set("morning-03-raw", "7");
    form.set("morning-03-shown", "7");
    expect(errors()).toEqual(["morning-03-raw", "morning-03-shown"]);
    form.set("morning-03-shown", "0");
    form.set("morning-decision", "deliver");
    form.set("evening-03-shown", "-");
    form.set("evening-03-position", "٣");
    form.set("morning-03-raw", "۰");
    expect(review().issues).toEqual([]);
    const variants = {
      "evening-03-position": "1", "evening-3-raw": "0", "evening-3-agreement": "same", "evening-03-shown": "",
      "morning-18-raw": "07", "evening-3-shown": "null",
      "morning-source": "", "evening-decision": "deliver", "morning-decision": "hold", "evening-18-position": "<svg>",
    };
    for (const [name, mistake] of Object.entries(variants)) {
      const valid = form.get(name);
      form.set(name, mistake);
      const result = review();
      expect(result.issues.map((issue) => issue.field)).toEqual([name]);
      expect(JSON.stringify(result)).not.toContain("<svg>");
      form.set(name, valid);
    }
    form.set("evening-source", "missing");
    form.delete("evening-3-raw");
    expect(review()).toEqual({ issues: [], observed: 1, provided: 0, missing: 1 });
    form.set("evening-decision", "deliver");
    expect(review().issues.map((issue) => issue.field)).toEqual(["evening-decision"]);
  });

  test.each(["morning 18 7\nevening HOLD", "morning 18 7\r\nevening HOLD\r\n"])("checks printed messages only, not implementation: %j", (output) => {
    expect(match(output)).toMatchObject({ matches: true, issues: [], implementation: "not-executed", independentReview: "not-performed" });
  });
  test.each(["", "morning 18 7", "morning 18 7\nevening 03 5", "morning 18 7\nevening HOLD\nextra", "morning 018 7\nevening HOLD", "morning 18 07\nevening HOLD", "morning 18 7\nevening hold", "<a>\n\n", "console.log('morning 18 7');\nconsole.log('evening HOLD');"])("declines incorrect or overbroad output %j", (text) => {
    const result = match(text);
    expect(result.matches).toBe(false);
    expect(result.issues.length).toBeGreaterThan(0);
    expect(JSON.stringify(result.issues)).not.toContain("<a>");
  });
});
