import { describe, expect, test } from "vitest";
import { readFile } from "node:fs/promises";
import { compileLedger } from "../scripts/foundation-ledger.mjs";
import { blankSheet, compareSheet, expectedSheet, recordDraft, recordSubmission, sheetEvidence } from "../src/reader/ledger.js";
import { fresh, validate } from "../src/reader/state.js";

const raw = JSON.parse(await readFile("content/foundation/ledger.json", "utf8"));
const cases = compileLedger(raw);
const [price, seats, weight] = cases;
const restores = (ledgers) => validate({ ...fresh(), ledgers }, new Set(), new Set(), new Set(), new Map(), new Map(cases.map((item) => [item.id, item])));
const row = (id, refs, state, value = "") => ({ id, refs, state, value });
const solution = (item) => ({ ...expectedSheet(item), why: "محدوده و شاهد را توضیح می‌دهم.", changed: "دلیل تغییر و ردیف اثرپذیر را جدا می‌نویسم." });

describe("First handoff: grade the learner's actual rows", () => {
  test("the three scenarios have distinct transfer goals, grounded totals and traceable winners", () => {
    expect(expectedSheet(price)).toEqual({
      rows: [row("07", "2", "known", "9000"), row("7", "3", "unknown"), row("23", "1,5", "known", "0"), row("40", "", "absent"), row("56", "6", "unit")],
      known: "2", winners: "23", decision: "partial",
    });
    expect(expectedSheet(seats)).toEqual({
      rows: [row("11", "1,4", "conflict"), row("12", "2", "known", "8"), row("13", "5", "known", "8"), row("14", "3", "known", "0")],
      known: "3", winners: "12,13", decision: "hold",
    });
    expect(expectedSheet(weight)).toEqual({
      rows: [row("01", "4", "known", "2000"), row("02", "2,6", "known", "1800"), row("03", "3", "known", "2000"), row("04", "5", "known", "900")],
      known: "4", winners: "04", decision: "full",
    });
  });
  test.each([0, 1, 2])("allows arbitrary row and reference order, requires reasoning apart from correctness (%i)", (index) => {
    const item = cases[index];
    const input = solution(item);
    input.rows.reverse();
    for (const entry of input.rows) entry.refs = entry.refs.split(",").reverse().join("، ");
    input.winners = input.winners.split(",").reverse().join("،");
    expect(compareSheet(item, input)).toEqual({ issues: [], result: "ready-for-review" });
    input.why = " ";
    expect(compareSheet(item, input).result).toBe("needs-reasoning");
    input.changed = "";
    input.why = "دلیل";
    expect(compareSheet(item, input).result).toBe("needs-reasoning");
    expect(compareSheet(item, blankSheet(item)).result).toBe("retry");
  });
  test("accepts Arabic and Persian digits for counts and identical codes, preserving leading zeros", () => {
    const input = solution(price);
    Object.assign(input.rows[0], { id: "۰۷", refs: "٢", value: "۹٬۰۰۰" });
    input.rows[2].refs = "۵، ١";
    input.winners = "۲۳";
    input.known = "٢";
    expect(compareSheet(price, input).result).toBe("ready-for-review");
    input.rows[0].id = "۷";
    expect(compareSheet(price, input).issues.map((issue) => issue.kind)).toEqual(expect.arrayContaining(["duplicate", "missing"]));
  });
  test.each([
    ["empty quantity", 2, { value: "" }, "amount"],
    ["wrong grouping", 0, { value: "٩٠،٠٠" }, "amount"],
    ["unexplained prefix", 0, { value: "9e3" }, "amount"],
    ["zero is not unknown", 1, { value: "0" }, "unexpected-value"],
    ["missing unit", 4, { state: "known" }, "state"],
    ["evidence for wrong edition", 3, { refs: "4" }, "source"],
    ["ignored duplicate evidence", 2, { refs: "1" }, "source"],
    ["duplicated evidence", 2, { refs: "1,5,5" }, "source"],
    ["empty list member", 2, { refs: "1,,5" }, "source"],
    ["unrequested item", 2, { id: "99" }, "outside"],
  ])("catches %s", (name, index, change, kind) => {
    const input = solution(price);
    Object.assign(input.rows[index], change);
    expect(compareSheet(price, input).issues).toContainEqual(expect.objectContaining({ kind, row: index }));
  });
  test("withholds a complete report despite apparently good totals when a price or proof is wrong", () => {
    const input = solution(seats);
    input.winners = "12";
    input.decision = "full";
    input.rows[0].state = "known";
    input.known = "4";
    const comparison = compareSheet(seats, input);
    expect(comparison.result).toBe("retry");
    expect(comparison.issues.map((issue) => issue.kind)).toEqual(expect.arrayContaining(["winners", "decision", "state", "coverage"]));
  });
  test("preserves the first attempt while checking corrections, and never trusts claims on backup import", () => {
    const first = recordSubmission(price, null, blankSheet(price), false, 100);
    const next = recordSubmission(price, first, solution(price), true, 200);
    const restored = restores({ [price.id]: next });
    const report = sheetEvidence(price, restored.ledgers[price.id]);
    expect(report.first.result).toBe("retry");
    expect(report.latest).toMatchObject({ result: "ready-for-review", assisted: true, at: 200 });
    expect(report.review).toBe("not-reviewed");
    expect(report.count).toBe(2);
    expect(sheetEvidence({ ...price, revision: "aaaaaaaaaaaaaaaa" }, next).latest.result).toBe("outdated");
    expect(() => restores({ whatever: next })).toThrow();
    next.latest.result = "approved";
    expect(() => restores({ [price.id]: next })).toThrow();
    expect(restoreLegacy().ledgers).toEqual({});
  });
  test.each([
    (attempt) => { attempt.latest.sheet.rows[1].refs = "3".repeat(81); },
    (attempt) => { attempt.latest.sheet.why = null; },
    (attempt) => { attempt.first.sheet.rows[0].id = { key: "07" }; },
    (attempt) => { attempt.count = 0; },
    (attempt) => { attempt.latest.assisted = "true"; },
    (attempt) => { attempt.latest.sheet.rows[1].state = "invented"; },
  ])("refuses malformed sheets before display", (change) => {
    const record = recordSubmission(price, null, solution(price), false, 100);
    change(record);
    expect(() => restores({ [price.id]: record })).toThrow();
  });
  test("keeps an unchecked draft and help flag apart from submitted work across reloads", () => {
    const original = solution(price);
    const draft = recordDraft(price, undefined, original, true);
    expect(draft).toMatchObject({ count: 0, first: null, latest: null, assisted: true });
    expect(restores({ price: draft }).ledgers.price).toEqual(draft);
    const checked = recordSubmission(price, draft, original, false, 100);
    expect(checked.first.assisted).toBe(true);
    expect(checked.draft).toBeNull();
    const later = recordDraft(price, checked, blankSheet(price), false);
    expect(later.assisted).toBe(true);
    expect(later.first.sheet).toEqual(original);
    expect(later.draft).toEqual(blankSheet(price));
    expect(sheetEvidence(price, later)).not.toHaveProperty("draft");
    expect(sheetEvidence(price, later).latest.result).toBe("ready-for-review");
    const revised = { ...price, revision: "a".repeat(16) };
    expect(recordDraft(revised, later, original, false)).toMatchObject({ count: 0, assisted: false });
  });
  test.each([
    (record) => { record.latest.sheet.rows.pop(); record.first.sheet.rows.pop(); },
    (record) => { record.first.sheet.known = "300"; },
    (record) => { record.assisted = "yes"; },
    (record) => { record.draft = { ...blankSheet(price), grade: true }; },
    (record) => { record.latest.assisted = true; record.count = 2; },
  ])("refuses incompatible restore data that could misrepresent a submission", (mutate) => {
    const record = JSON.parse(JSON.stringify(recordSubmission(price, null, solution(price), false, 100)));
    mutate(record);
    expect(() => restores({ price: record })).toThrow();
  });
  test("refuses duplicate exercises, repeated IDs and invalid card quantities", () => {
    for (const mutate of [
      (array) => array.push(array[0]),
      (array) => array[0].targets.push(array[0].targets[0]),
      (array) => { array[0].cards[0].amount = -1; },
      (array) => { array[2].cards[3].amount = Number.MAX_SAFE_INTEGER; },
    ]) {
      const copy = structuredClone(raw);
      mutate(copy);
      expect(() => compileLedger(copy)).toThrow();
    }
  });
});

function restoreLegacy() {
  const data = fresh();
  delete data.ledgers;
  return validate(data, new Set());
}
