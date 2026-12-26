import { describe, expect, test } from "vitest";
import { readdir, readFile } from "node:fs/promises";
import { compileSteps, verifyReviews, loadStudySteps, stepMetadata, studyGuide, paperGuide, firstChapterGuide } from "../scripts/study-steps.mjs";
import { loadClinics } from "../scripts/reader-coverage.mjs";
import { checkFieldwork } from "../src/reader/fieldwork.js";
import { group, groups } from "../src/reader/ui.js";

const json = async (file) => JSON.parse((await readFile(file, "utf8")).replace(/^\uFEFF/, ""));
const lessons = (await json("docs/curriculum/data/lessons.json")).lessons;
const bodies = new Map();
for (const file of await readdir("content/lessons")) {
  if (!file.endsWith(".json")) continue;
  for (const body of await json("content/lessons/" + file)) bodies.set(body.id, body);
}
const initial = (await json("content/steps/01-start.json"))["L-orientation"];
const first = bodies.get("L-orientation");
const split = (rows, book = first, cases) => compileSteps(book, rows, cases);

describe("Small instructional steps", () => {
  test("keeps consecutive half-open ranges and revises only affected work", () => {
    const steps = split(initial);
    expect(steps.map(({ start, stop }) => [start, stop])).toEqual([[0, 2], [2, 5], [5, 7], [7, 8], [8, 10], [10, 12], [12, 14]]);
    const updated = structuredClone(first);
    updated.sections[3].body += " متن بازبینی‌شده";
    const revised = split(initial, updated);
    expect(revised.filter((step, index) => step.revision !== steps[index].revision)).toEqual([revised[1]]);
    expect(stepMetadata(steps)[0]).toEqual({ title: initial[0].title, revision: steps[0].revision, guided: false });
  });

  test.each([
    ["uncovered tail", (rows) => rows.pop()],
    ["overlong group", (rows) => rows.shift()],
    ["same end twice", (rows) => { rows[1].end = rows[0].end; }],
    ["unresolvable title", (rows) => { rows[1].end = "ناشناخته"; }],
    ["reversed groups", (rows) => rows.reverse()],
    ["missing check", (rows) => { delete rows[0].check; }],
    ["duplicate work", (rows) => { rows[1].task = rows[0].task; }],
    ["extra key", (rows) => { rows[0].accepted = true; }],
  ])("rejects %s", (name, mutate) => {
    const rows = structuredClone(initial);
    mutate(rows);
    expect(() => split(rows)).toThrow();
  });

  test("refuses ambiguous section anchors and partial sets of guided exercises", () => {
    const book = structuredClone(first);
    book.sections[0].title = book.sections[1].title;
    expect(() => split(initial, book)).toThrow();
    expect(() => split(initial, first, [])).toThrow();
  });

  test("a practice bridge cannot skip, duplicate or cross lesson concepts", () => {
    const lesson = lessons[0];
    const steps = split(initial);
    const review = steps[1].reviews[0];
    expect(() => verifyReviews(lesson, steps)).not.toThrow();
    expect(() => verifyReviews(lesson, [])).toThrow(/Missing/);
    expect(() => verifyReviews(lesson, steps.slice(2))).toThrow(/Missing/);
    expect(() => verifyReviews(lesson, [...steps, { reviews: [review] }])).toThrow(/Repeated/);
    expect(() => verifyReviews(lesson, [...steps, { reviews: [{ id: lessons[1].conceptIds[0] }] }])).toThrow(/Unexpected/);
    const noLinks = structuredClone(initial);
    for (const row of noLinks) delete row.reviews;
    expect(split(noLinks).map((item) => item.revision)).toEqual(steps.map((item) => item.revision));
  });

  test("paper readers can attempt all beginner tasks before consulting the end key", async () => {
    const { primer, plan } = await loadStudySteps(lessons, bodies);
    const clinics = await loadClinics(lessons, false);
    const start = paperGuide(primer, plan.get(primer.id));
    const [work, solutions] = firstChapterGuide(lessons, bodies, plan, clinics).split("پاسخ‌نامهٔ فصل اول");
    expect(start).toContain("first-chapter.txt");
    const initial = lessons.filter((lesson) => group(lesson) === 0);
    for (const lesson of initial) {
      const book = bodies.get(lesson.id);
      expect(work).toContain(book.exercise);
      expect(work).toContain(clinics.get(lesson.id).transfer);
      expect(work).not.toContain(book.solution);
      expect(solutions).toContain(book.solution);
      for (const section of book.sections) {
        expect(work).toContain(section.body);
        if (section.code) expect(work).toContain(section.code);
        if (section.table) expect(work).toContain(section.table.caption);
        if (section.output) expect(solutions).toContain(section.output);
      }
      for (const step of plan.get(lesson.id)) {
        expect(work).toContain(step.task);
        expect(work).toContain(step.challenge.scenario);
        expect(work).not.toContain(step.challenge.explanation);
        expect(solutions).toContain(step.challenge.explanation);
        expect(solutions).toContain(step.challenge.followupAnswer);
      }
    }
    expect(work).not.toContain(lessons[initial.length].titleFa);
    expect(work).not.toContain("undefined");
    expect(solutions).not.toContain("undefined");
  });

  test("covers every chapter, prerequisite and section exactly once in teaching order", async () => {
    const { primer, plan } = await loadStudySteps(lessons, bodies);
    expect([...plan.keys()]).toEqual(["primer", ...lessons.map(({ id }) => id)]);
    expect([...new Set(lessons.map(group))]).toEqual(groups);
    const seen = new Set();
    const guide = studyGuide(lessons, primer, plan);
    for (const lesson of [primer, ...lessons]) {
      const book = lesson.id === primer.id ? primer : bodies.get(lesson.id);
      const parts = plan.get(lesson.id);
      expect((lesson.prerequisiteLessonIds ?? []).every((id) => seen.has(id))).toBe(true);
      seen.add(lesson.id);
      expect(parts.flatMap((step) => book.sections.slice(step.start, step.stop))).toEqual(book.sections);
      const guided = group(lesson) === 0 || ["primer", "L-js-values", "L-js-control-flow", "L-js-functions"].includes(lesson.id);
      if (guided && lesson.conceptIds) {
        const reviews = parts.flatMap((step) => step.reviews ?? []);
        expect(reviews.map((item) => item.id).sort()).toEqual([...lesson.conceptIds].sort());
        for (const review of reviews) expect(guide).toContain(review.focus);
      }
      for (const [index, step] of parts.entries()) {
        expect(step.stop - step.start).toBeGreaterThanOrEqual(1);
        expect(step.stop - step.start).toBeLessThanOrEqual(4);
        expect(step.revision).toMatch(/^[a-f0-9]{16}$/);
        expect(guide.includes("#step/" + lesson.id + "/" + (index + 1) + "`")).toBe(true);
        if (guided) expect(step.challenge).toBeDefined();
        if (!step.challenge) continue;
        const item = step.challenge;
        expect(item.section).toBe(book.sections[step.stop - 1].title);
        expect(item.revision).toBe(step.revision);
        const correct = item.questions.map(({ answer }) => answer);
        expect(checkFieldwork(item, { revision: step.revision, answers: correct }).status).toBe("complete");
        for (const [target, question] of item.questions.entries()) {
          const answers = [...correct];
          answers[target] = question.options?.find((choice) => choice !== question.answer) ?? "0" + (Number(question.answer) + 1);
          expect(checkFieldwork(item, { revision: step.revision, answers }).count).toBe(correct.length - 1);
        }
      }
    }
  });
});
