import { describe, expect, test } from "vitest";
import { readFile } from "node:fs/promises";
import { load } from "cheerio";
import { compileLedger } from "../scripts/foundation-ledger.mjs";
import { blankSheet, expectedSheet, recordDraft, recordSubmission } from "../src/reader/ledger.js";
import { deskPage, deskSummary } from "../src/reader/desk.js";

const cases = compileLedger(JSON.parse(await readFile("content/foundation/ledger.json", "utf8")));
const [price, seats] = cases;
const pageFor = (item, saved) => load(deskPage(cases, item, saved));

describe("First chapter workbench", () => {
  test.each(cases)("one visible source per card, one empty row per target, no worked key ($id)", (item) => {
    const page = pageFor(item);
    expect(page("[data-source-card]")).toHaveLength(item.cards.length);
    expect(page("[data-ledger-row]")).toHaveLength(item.targets.length);
    expect(page("[data-ledger] input, [data-ledger] select, [data-ledger] textarea").toArray().every((node) => page(node).val() === "")).toBe(true);
    expect(page("[data-ledger] label")).toHaveLength(item.targets.length * 4 + 5);
    expect(page("[data-ledger-hint][open]")).toHaveLength(0);
    expect(page("[data-ledger-review]").text()).not.toContain(item.review);
    expect(page("a[aria-current='page']").attr("href")).toBe("#desk/" + item.id);
  });
  test("indicates new drafts, hides stale scores and renders handwritten notes safely", () => {
    const sheet = { ...blankSheet(price), why: '</textarea><img src="oops">', changed: "دلیل" };
    sheet.rows[0].id = '"/><img src=wrong>';
    const draft = recordDraft(price, null, sheet, true);
    const page = pageFor(price, draft);
    expect(page("img")).toHaveLength(0);
    expect(page('[name="why"]').val()).toBe(sheet.why);
    expect(page('[name="rows-0-id"]').val()).toBe(sheet.rows[0].id);
    expect(page("[data-ledger-result]").text()).toContain("پیش‌نویس");
    expect(page("[data-ledger-export]")).toHaveLength(0);
    const submitted = recordSubmission(price, draft, sheet, true);
    const saved = pageFor(price, submitted);
    expect(saved("[data-ledger-result] [data-outcome]").attr("data-outcome")).toBe("retry");
    expect(saved("[data-ledger-review]").text()).toContain(price.review);
    expect(saved("[data-ledger-review][open]")).toHaveLength(0);
    const old = pageFor(price, { ...submitted, revision: "0".repeat(16) });
    expect(old("[data-ledger-stale]")).toHaveLength(1);
    expect(old("[data-ledger-result] [data-outcome]")).toHaveLength(0);
    expect(old("[data-ledger-row]")).toHaveLength(0);
  });
  test("labels reports for review, never as independently verified", () => {
    const sheet = { ...expectedSheet(seats), why: "علت", changed: "تغییر" };
    const record = recordSubmission(seats, undefined, sheet, false);
    const page = pageFor(seats, record);
    expect(page("[data-ledger-result] [data-outcome]").attr("data-outcome")).toBe("ready-for-review");
    const summary = load(deskSummary(cases, { seats: record }));
    expect(summary('a[href="#desk/seats"]').text()).toContain("بازبینی");
    expect(summary("a")).toHaveLength(1);
    expect(deskSummary(cases, {})).toBe("");
  });
});
