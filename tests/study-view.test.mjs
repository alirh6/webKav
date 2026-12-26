import { describe, expect, test } from "vitest";
import { load } from "cheerio";
import { readFile } from "node:fs/promises";
import { compileSteps, stepMetadata } from "../scripts/study-steps.mjs";
import { chapterHandoff, stepPage, stepMap, stepSummary } from "../src/reader/study.js";
import { lessonBlock } from "../src/reader/lesson-block.js";
import { roadmapSteps } from "../src/reader/roadmap.js";
import { freshStudy, studyIndex, studyRecord, recordStepCheck } from "../src/reader/study-state.js";

const json = async (file) => JSON.parse(await readFile(file, "utf8"));
const primer = { id: "primer", ...await json("content/foundation/primer.json") };
const book = (await json("content/lessons/start.json"))[0];
primer.steps = compileSteps(primer, primer.sections.map(({ title, task, check }) => ({ title, task, check, end: title })), await json("content/step-cases/primer.json"));
book.steps = compileSteps(book, (await json("content/steps/01-start.json"))[book.id], await json("content/step-cases/" + book.id + ".json"));
const catalog = {
  primer: { id: "primer", title: primer.title, steps: stepMetadata(primer.steps) },
  lessons: [{ id: book.id, title: "تحلیل مسئله", phase: 0, pre: [], steps: stepMetadata(book.steps) }],
};
const entries = studyIndex(catalog);
const state = freshStudy();
const render = (key, source = primer, study = state) => load(stepPage(entries, key, source, study));

describe("Step-by-step study route", () => {
  test("every step link resolves and the primer stays separate from lesson counts", () => {
    const page = load(stepMap(catalog, entries, state, book.id));
    expect(page("[data-step-link]").map((index, link) => page(link).attr("href")).get()).toEqual([...entries.keys()].map((key) => "#step/" + key));
    expect(page("[data-step-lesson][open]").attr("data-step-lesson")).toBe(book.id);
    expect(page("a[download]").attr("href")).toBe("zero-start.txt");
    expect(stepSummary(catalog.lessons[0], state)).toContain("#step/L-orientation/1");
  });

  test("keeps additional drill and worksheet links closed and local to the current skill", () => {
    const page = render(book.id + "/2", book);
    expect(page("details#sreviews")).toHaveLength(1);
    expect(page("#sreviews[open]")).toHaveLength(0);
    expect(page("#sreviews a").map((index, link) => page(link).attr("href")).get()).toEqual([
      "#lesson/L-orientation/drill-C-orientation-319", "#lesson/L-orientation/C-orientation-319",
    ]);
    expect(render("primer/1")("#sreviews")).toHaveLength(0);
  });

  test("chapter handoffs demand concrete evidence and a changed condition rather than a score", () => {
    for (const key of ["trial", "change", "reject", "defense"]) {
      const descriptions = roadmapSteps.map((stage) => stage.delivery[key]);
      expect(descriptions.every((text) => text.length > 45)).toBe(true);
      expect(new Set(descriptions).size).toBe(roadmapSteps.length);
    }
    const chapter = load(chapterHandoff(0));
    expect(chapter('[data-chapter-handoff="0"]')).toHaveLength(1);
    expect(chapter('a[href="#exam/first"]')).toHaveLength(1);
    expect(chapter("details[open]")).toHaveLength(0);
    const other = load(chapterHandoff(15));
    expect(other("[data-chapter-handoff]").text()).toContain("واگذاری");
    expect(other("[data-chapter-handoff] button")).toHaveLength(0);
    const quiz = load(chapterHandoff(16));
    expect(quiz('a[href="#exam/final"]')).toHaveLength(1);
  });

  test("shows one task at a time, no text from later sections, no disclosed keys", () => {
    const page = render("primer/1");
    expect(page("h1").text()).toBe(primer.sections[0].title);
    expect(page("main h1,article h1")).toHaveLength(1);
    expect(page("[data-step-text]").text()).not.toContain(primer.sections[1].body.slice(0, 15));
    expect(page("details[open]")).toHaveLength(0);
    expect(page("[data-fieldwork]")).toHaveLength(1);
    expect(page("[data-step-next]").attr("href")).toBe("#step/primer/2");
    expect(render("primer/" + primer.steps.length)("[data-step-next]").attr("href")).toBe("#step/L-orientation/1");
  });

  test("keeps both tables, the canonical section link, lesson transfer and backtracking", () => {
    const page = render("L-orientation/2", book);
    expect(page("table")).toHaveLength(2);
    expect(page('a[href="#lesson/L-orientation/2"]')).toHaveLength(1);
    expect(page("[data-step-back]").attr("href")).toBe("#step/L-orientation/1");
    expect(render("L-orientation/" + book.steps.length, book)('a[href="#lesson/L-orientation/transfer"]')).toHaveLength(1);
  });

  test("keeps example outputs behind a prediction in step view only", () => {
    const page = render("L-orientation/4", book);
    const fold = page("[data-step-text] details[data-prediction]:not([open])");
    expect(fold).toHaveLength(1);
    expect(fold.find("samp").text()).toBe(book.sections[7].output);
    expect(page("[data-step-text] pre code").text()).toBe(book.sections[7].code);
    const full = load(lessonBlock(book.id, book.sections[7], 7));
    expect(full("[data-prediction]")).toHaveLength(0);
    expect(full("samp").text()).toBe(book.sections[7].output);
    expect(render("L-orientation/6", book)("[data-step-text] details[data-prediction]").text()).toContain("پیشنهادهای خوانده‌شده");
  });

  test("shows the original and revised answers with status, without executing the input", () => {
    const saved = freshStudy();
    const step = primer.steps[0];
    const first = recordStepCheck(step, studyRecord(step), ["<svg onload=alert(1)>", "", ""]);
    saved.records["primer/1"] = recordStepCheck(step, first, step.challenge.questions.map(({ answer }) => answer));
    const page = render("primer/1", primer, saved);
    expect(page("[data-comparison] details[open]")).toHaveLength(0);
    expect(page("[data-comparison] li")).toHaveLength(3);
    expect(page("[data-comparison] [onload]")).toHaveLength(0);
    expect(page("[data-comparison]").text()).toContain("<svg onload=alert(1)>");
    expect(page("[data-comparison]").text()).toContain("بی‌پاسخ");
    expect(page("[data-comparison]").text()).toContain("درست");
  });

  test("escapes typed evidence even for stale records; never displays them as current", () => {
    const saved = freshStudy();
    const record = studyRecord(primer.steps[0]);
    saved.records["primer/1"] = record;
    record.note = '</textarea><img src="anything">';
    const page = render("primer/1", primer, saved);
    expect(page("textarea").val()).toBe(record.note);
    expect(page("img")).toHaveLength(0);
    record.revision = "a".repeat(16);
    const stale = render("primer/1", primer, saved);
    expect(stale("[data-stale]").text()).toContain(record.note);
    expect(stale("textarea").val()).toBe("");
    expect(stale("img")).toHaveLength(0);
  });
});
