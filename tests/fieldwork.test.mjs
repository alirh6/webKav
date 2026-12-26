import { describe, expect, test } from "vitest";
import { readdir, readFile } from "node:fs/promises";
import { compileFieldwork } from "../scripts/fieldwork.mjs";
import { checkFieldwork, fieldworkSection, fieldworkLabel } from "../src/reader/fieldwork.js";
import { group, groups } from "../src/reader/ui.js";
import { fresh, validate } from "../src/reader/state.js";

const json = async (file) => JSON.parse((await readFile(file, "utf8")).replace(/^\uFEFF/, ""));
const lessons = (await json("docs/curriculum/data/lessons.json")).lessons;
const cases = await json("content/fieldwork.json");
const bodies = new Map();
for (const file of await readdir("content/lessons")) {
  if (!file.endsWith(".json")) continue;
  for (const body of await json("content/lessons/" + file)) bodies.set(body.id, body);
}
const compile = (input) => compileFieldwork(input, lessons, bodies);
const catalog = compile(cases);
const allowed = new Set(catalog.keys());
const ids = new Set(lessons.map(({ id }) => id));
const first = catalog.get("L-orientation");
const attempt = (item) => ({ revision: item.revision, answers: item.questions.map(({ answer }) => answer) });
const restored = (state) => validate(state, ids, new Set(), allowed);

describe("Chapter challenge coverage and feedback", () => {
  test("binds one authored case to a section in each visible chapter", () => {
    expect(catalog.size).toBe(groups.length);
    expect([...catalog.keys()].map((id) => group(lessons.find((unit) => unit.id === id)))).toEqual(groups);
    expect(new Set(cases.map((item) => item.title)).size).toBe(catalog.size);
    for (const item of catalog.values()) {
      expect(bodies.get(item.lessonId).sections[item.sectionIndex].title).toBe(item.section);
      expect(item.followupAnswer).not.toEqual(item.explanation);
      expect(checkFieldwork(item).status).toBe("empty");
      const full = attempt(item);
      expect(checkFieldwork(item, full).status).toBe("complete");
      for (const [index, question] of item.questions.entries()) {
        const changed = structuredClone(full);
        changed.answers[index] = question.options?.find((option) => option !== question.answer) ?? String(Number(question.answer) + 1);
        const grade = checkFieldwork(item, changed);
        expect(grade.results[index]).toBe("retry");
        expect(grade.count).toBe(item.questions.length - 1);
        expect(fieldworkSection(item, changed)).toContain("#lesson/" + item.lessonId + "/" + item.sectionIndex);
        changed.answers[index] = "";
        expect(checkFieldwork(item, changed).results[index]).toBe("missing");
      }
    }
  });
  test.each([
    ["L-orientation", [2, 4, 1]], ["L-async-budget", [2, 2 + 3, Math.max(6, 2 + 3 + 4)]],
    ["L-http-policy", [2 + Math.max(3, 1), 7 + Math.max(2, 1), 2]],
    ["L-ops-performance", [100 * 20 / 25, [...Array(18).fill(100), 300, 900][Math.ceil(20 * 0.95) - 1], 20 / 5]],
    ["L-crawl-traps", [100 * (52 - 12) / 80, 100 * 32 / 40, 100 * 32 / 80]],
    ["L-entity-resolution", [100 * 6 / 8, 100 * 6 / 10, (8 - 6) * 5 + (10 - 6) * 2]],
    ["L-capstone", [1, (8000 - 8100) * 10, 4, 2 * 4]],
  ])("matches an independent calculation for %s", (id, values) => {
    expect(catalog.get(id).questions.filter((question) => !question.options).map(({ answer }) => Number(answer))).toEqual(values);
  });
  test("rejects incomplete, ambiguous and orphaned catalog entries", () => {
    expect(() => compile(cases.slice(1))).toThrow(/Missing chapter/);
    expect(() => compile([...cases, cases[0]])).toThrow(/duplicate chapter/);
    expect(() => compile([{ ...cases[0], section: "absent" }, ...cases.slice(1)])).toThrow(/review section/);
    const wrong = structuredClone(cases);
    wrong[0].questions.at(-1).answer = "not an option";
    expect(() => compile(wrong)).toThrow(/answer key/);
  });
  test("changing the exercise invalidates the former score but preserves its evidence", () => {
    const changed = structuredClone(cases);
    changed[0].scenario += " بازنگری";
    const current = compile(changed).get(first.lessonId);
    expect(checkFieldwork(current, attempt(first)).status).toBe("outdated");
    expect(fieldworkLabel(current, attempt(first))).toContain("تغییر");
    expect(fieldworkSection(current, attempt(first))).toContain("پاسخ‌های نسخهٔ قبل");
  });
});

describe("Persian input and local backups", () => {
  const task = catalog.get("L-capstone");
  test.each(["−۱٬۰۰۰", "-١٠٠٠", " -1,000 ", "-1000"])("accepts %s", (value) => {
    const submission = { revision: task.revision, answers: ["۱", value, "٤", "8"] };
    expect(checkFieldwork(task, submission).status).toBe("complete");
  });
  test.each(["1e3", "0x01", "-1,0,00", "−۱٫۰۰۰", "-۱,۰۰۰٬۰۰۰", "۱۰۰۰ تومان", "1.0", "9007199254740993"])("rejects %s", (value) => {
    const submission = { revision: task.revision, answers: ["۱", value, "۴", "۸"] };
    expect(checkFieldwork(task, submission).results[1]).toBe("format");
  });
  test("does not accept an empty numeric answer as zero", () => {
    const item = catalog.get("L-http-cache");
    const entry = attempt(item);
    entry.answers[1] = " ";
    expect(checkFieldwork(item, entry).results[1]).toBe("missing");
  });
  test("validates restoration, supports older backups and never restores a supplied score", () => {
    const old = fresh();
    delete old.fieldwork;
    expect(restored(old).fieldwork).toEqual({});
    const work = attempt(first);
    const saved = { ...old, fieldwork: { [first.lessonId]: work } };
    expect(restored(JSON.parse(JSON.stringify(saved)))).toEqual(saved);
    for (const invalid of [null, [], { "L-rights": work }, { [first.lessonId]: { ...work, score: 100 } },
      { [first.lessonId]: { ...work, answers: ["", 42, ""] } }, { [first.lessonId]: { ...work, revision: null } },
      { [first.lessonId]: { ...work, answers: ["", "", "x".repeat(81)] } }]) {
      expect(() => restored({ ...old, fieldwork: invalid })).toThrow();
    }
  });
  test("rendering a current or outdated answer never injects submitted markup", () => {
    const work = attempt(first);
    work.answers[0] = '\"><div>آزمایش</div>';
    for (const entry of [work, { ...work, revision: "0".repeat(16) }]) {
      const markup = fieldworkSection(first, entry);
      expect(markup).not.toContain("<div>آزمایش");
      expect(markup).toContain("&lt;div&gt;");
    }
  });
});
