import { describe, expect, test } from "vitest";
import { readFile, readdir } from "node:fs/promises";
import { posix } from "node:path";
import { practicePaths, integratedPaths } from "../scripts/practice-sources.mjs";
import { fresh, grade, normalize, validate } from "../src/reader/state.js";
import { inline, recallAnswer, codeBlock, lessonTable, referenceGuide, group, groups, phases } from "../src/reader/ui.js";
import { lessonBlock } from "../src/reader/lesson-block.js";
import { roadmapSteps } from "../src/reader/roadmap.js";
import { loadDrills, loadClinics, recallTarget, labMap } from "../scripts/reader-coverage.mjs";

const json = async (file) =>
  JSON.parse((await readFile(file, "utf8")).replace(/^\uFEFF/, ""));
const registry = (name) => json(`docs/curriculum/data/${name}.json`);
const lessons = (await registry("lessons")).lessons;
const appSource = await readFile("src/reader/app.js", "utf8");
const ids = new Set(lessons.map((l) => l.id));
const first = lessons[0].id;

describe("Reader: progress transfer", () => {
  test("keeps separate read, practice and review states on roundtrip", () => {
    const data = fresh();
    data.read.push(first);
    data.notes[first] = "درس «یک»";
    grade(data, first, true, 0);
    expect(validate(JSON.parse(JSON.stringify(data)), ids)).toEqual(data);
    expect(data.done).toEqual([]);
  });
  test.each([
    { size: "18px" },
    { version: 2 },
    { notes: { "L-missing": "unknown" } },
    { read: [first, {}] },
    { done: [""] },
    { review: { [first]: { due: 1, step: 200 } } },
    { notes: { [first]: "a".repeat(8001) } },
  ])("rejects invalid fields %#", (p) => {
    expect(() => validate({ ...fresh(), ...p }, ids)).toThrow();
  });
  test("repeating immediately does not advance the review calendar", () => {
    const data = fresh();
    grade(data, first, true, 0);
    grade(data, first, true, 6000);
    expect(data.review[first]).toEqual({ step: 1, due: 86400000 });
    grade(data, first, true, 86400000);
    expect(data.review[first].due).toBe(345600000);
    grade(data, first, false, 90000000);
    expect(data.review[first]).toEqual({ step: 0, due: 90000000 });
  });
});
describe("Reader: content integration", () => {
  test("keeps lesson tables accessible and treats the cells as text", () => {
    const table = lessonTable({
      caption: "مقایسهٔ دو پیشنهاد",
      columns: ["کد", "قیمت"],
      rows: [["A7", "<em>0</em>"], ["B9", "—"]],
    });
    expect(table).toContain("<caption>");
    expect(table.match(/<th scope="col">/g)).toHaveLength(2);
    expect(table).toContain('&lt;');
    expect(table).not.toContain("<em>");
    expect(table).toContain('<bdi dir="ltr">A7</bdi>');
  });
  test("keeps the first lesson usable on paper and aligns setup with the pinned runtime", async () => {
    const [firstLesson, rights, setup] = await json("content/lessons/start.json");
    expect(firstLesson.sections[2].table.rows).toHaveLength(3);
    const offers = firstLesson.sections[3].table.rows;
    expect(offers.map((row) => row[0])).toEqual(["A7", "A7", "B9", "C2"]);
    expect(offers[2][2]).toBe("—");
    for (const lesson of [firstLesson, rights, setup]) {
      expect(lesson.sections.filter((section) => section.checkpoint).length).toBeGreaterThanOrEqual(3);
    }
    expect(setup.sections[6].output).toBe("v24.13.0");
    expect(JSON.stringify(setup)).toContain("macOS");
    expect(JSON.stringify(setup)).toContain("Linux");
  });
  test("keeps the isolated observation exercise honest about the initial response", async () => {
    const markup = await readFile("src/reader/shelf.html", "utf8");
    const sample = await json("src/reader/stock.json");
    expect(markup).toContain('data-offer="A"');
    expect(markup).toContain('data-offer="B"');
    expect(markup).toContain('<span id="amount-a">۹</span>');
    expect(markup).toContain('<span id="amount-b">—</span>');
    expect(markup).not.toMatch(/(?:href|src)=["'](?:https?:)?\/\//);
    expect(sample).toEqual({ id: "B", price: 0, unit: "تومان" });
  });
  test("links every readiness answer after lesson one to a precise earlier section", async () => {
    const clinics = await loadClinics(lessons, false);
    const previous = new Map();
    const bodies = new Map();
    for (const file of await readdir("content/lessons")) {
      if (!file.endsWith(".json")) continue;
      for (const body of await json("content/lessons/" + file)) bodies.set(body.id, body);
    }
    for (const { id } of lessons) {
      const clinic = clinics.get(id);
      const review = recallTarget(clinic, previous);
      const html = recallAnswer({ ...clinic, review }, () => ({ title: "درس <همراه>" }));
      if (id === first) {
        expect(review).toBeNull();
        expect(html).not.toContain("<a ");
      } else {
        expect(html).toContain('#lesson/' + review.lessonId + '/' + review.index + '"');
        expect(html).toContain("&lt;همراه&gt;");
        expect(html).not.toContain("<code dir=\"ltr\">L-");
        expect(previous.get(review.lessonId).sections[review.index].title).toBeTruthy();
      }
      previous.set(id, bodies.get(id));
    }
  });
  test.each(["بدون ارجاع", "درس `L-next` بخش اول", "در `L-past` عنوان ناموجود",
    "در `L-past` بخش اول و بخش دوم", "در `L-past` بخش اول و `L-past`"])("rejects broken or ambiguous review: %s", (recall) => {
    const earlier = new Map([["L-past", { sections: [{ title: "بخش اول" }, { title: "بخش دوم" }] }]]);
    expect(() => recallTarget({ id: "L-now", recall }, earlier)).toThrow(/Expected one/);
  });
  test("does not hide the clinic in a generated report instead of the reader", () => {
    expect(appSource).toContain('id="sentry"');
    expect(appSource).toContain('id="sclinic"');
    expect(appSource).toContain('id="stransfer"');
    for (const demo of ["shelf", "selectors"]) {
      const part = { title: "تمرین", demo, body: "برگهٔ نمونه را باز کن." };
      expect(lessonBlock("L-example", part, 0)).toContain('href="' + demo + '.html"');
    }
  });
  test("Persian search recognizes Arabic letter forms and joining marks", () => {
    expect(normalize("  يادگيري\u200cكاربردي ")).toBe(
      normalize("یادگیری کاربردی"),
    );
    expect(normalize("Node.JS")).toBe("node.js");
  });
  test("renders code and prose as text, with isolated code", () => {
    expect(inline("قیمت `<h3>` و <div>")).toContain(
      '<code dir="ltr">&lt;h3&gt;</code>',
    );
    expect(inline("کالا <div>")).not.toContain("<div>");
    expect(codeBlock({ code: "<h1>", output: "</samp>" })).toContain(
      "&lt;/samp&gt;",
    );
  });
  test("lists every lesson once in prerequisite order", () => {
    const seen = new Set();
    for (const id of groups) {
      expect(phases[id]).toBeTruthy();
      for (const lesson of lessons.filter((l) => group(l) === id)) {
        expect(
          lesson.prerequisiteLessonIds.filter((x) => !seen.has(x)),
        ).toEqual([]);
        expect(seen.has(lesson.id)).toBe(false);
        seen.add(lesson.id);
      }
    }
    expect(seen).toEqual(ids);
  });
  test("gives every displayed course phase a distinct, evidence-oriented roadmap checkpoint", () => {
    expect(roadmapSteps.map((step) => step.phase)).toEqual(groups);
    expect(new Set(roadmapSteps.map((step) => step.phase)).size).toBe(
      roadmapSteps.length,
    );
    for (const step of roadmapSteps) {
      expect(phases[step.phase]).toBeTruthy();
      expect(lessons.some((lesson) => group(lesson) === step.phase)).toBe(true);
      expect(step.outcome.length).toBeGreaterThan(30);
      expect(step.artifact.length).toBeGreaterThan(30);
      expect(step.check.length).toBeGreaterThan(30);
      expect(`${step.outcome} ${step.artifact} ${step.check}`).not.toMatch(
        /تسلط قطعی|تأییدشده|mastery/i,
      );
    }
  });
  test("preserves the roadmap list role when its visual markers are removed", () => {
    expect(appSource).toContain('<ol role="list" class="roadmap-list">');
  });
  test("all lesson bodies have unique questions and reference exercises", async () => {
    const list = [];
    for (const file of await readdir("content/lessons"))
      if (file.endsWith(".json"))
        list.push(...(await json(`content/lessons/${file}`)));
    expect(new Set(list.map((b) => b.id))).toEqual(ids);
    for (const fn of [
      (b) => b.lead,
      (b) => b.quiz.question,
      (b) => b.exercise,
      (b) => b.solution,
    ])
      expect(new Set(list.map(fn)).size).toBe(ids.size);
    for (const b of list) {
      expect(b.sections.length).toBeGreaterThan(2);
      expect(b.sections.some((section) => section.checkpoint?.task && section.checkpoint.answer), b.id).toBe(true);
      expect(b.quiz.options[b.quiz.answer]).toBeTruthy();
      if (!lessons.find((l) => l.phase === 0 && l.id === b.id))
        expect(
          b.sections.some((s) => s.run),
          b.id,
        ).toBe(true);
    }
  });
  test("all concepts and source bindings have distinct exercises", async () => {
    const { concepts } = await registry("concepts");
    const drills = await loadDrills(concepts, false);
    expect(drills.size).toBe(concepts.length);
    const { bindings } = await registry("requirement-teaching-bindings");
    for (const item of bindings) expect(drills.has(item.conceptId)).toBe(true);
  });
  test("practice source lists include every directly imported local helper", async () => {
    const bundles = [integratedPaths];
    const folders = ["labs", "projects/01", "projects/11", "projects/21"];
    for (const folder of folders) {
      const guides = await json(folder + "/guide.json");
      for (const item of guides) bundles.push(practicePaths(folder, item));
    }
    const files = [...new Set(bundles.flat())];
    const sources = new Map(await Promise.all(files.map(async (file) => [file, await readFile(file, "utf8")])));
    for (const paths of bundles) {
      expect(new Set(paths).size).toBe(paths.length);
      for (const file of paths) {
        const source = sources.get(file);
        expect(source.trim().length, file).toBeGreaterThan(0);
        if (!file.endsWith(".mjs") || folders.some((folder) => file === folder + "/run.mjs")) continue;
        for (const match of source.matchAll(/(?:from\s+|import\s*\(?\s*)['"](\.{1,2}\/[^'"\s]+)['"]/g)) {
          expect(paths, file).toContain(posix.join(posix.dirname(file), match[1]));
        }
      }
    }
  });
  test("all lab and project guides are reachable", async () => {
    const { labs } = await registry("lab-catalog");
    expect(Object.keys(labMap).sort()).toEqual(labs.map((l) => l.id).sort());
    expect(new Set((await json("labs/guide.json")).map((l) => l.id))).toEqual(
      new Set(Object.keys(labMap)),
    );
    for (const id of Object.values(labMap)) expect(ids.has(id)).toBe(true);
    const { projects } = await registry("projects");
    const guides = await Promise.all(
      ["01", "11", "21"].map((folder) => json(`projects/${folder}/guide.json`)),
    );
    expect(
      guides
        .flat()
        .map((p) => p.id)
        .sort(),
    ).toEqual(projects.map((p) => p.id).sort());
  });
});

describe("Reader: evidence for a scoped technical claim", () => {
  test("renders a chapter citation with its exact scope, review date and limitation", () => {
    const markup = referenceGuide([{
      title: "Guide <script>", url: "https://example.test/doc?first=2&next=4",
      section: "§2.3 <br>", notes: "فقط همین ادعا و نه اجرای نرم‌افزار", status: "verified",
      versionOrDate: "Node.js 24.13.0", checkedAt: "2026-12-25",
    }], ["https://example.test/doc?first=2&next=4", "https://example.test/extra"]);
    expect(markup).toContain("§2.3 &lt;br&gt;");
    expect(markup).not.toContain("<script>");
    expect(markup).toContain("2026-12-25");
    expect(markup).toContain("فقط همین ادعا");
    expect(markup.match(/first=2&amp;next=4/g)).toHaveLength(1);
    expect(markup).toContain('href="https://example.test/extra"');
    expect(markup).toContain('rel="noopener noreferrer"');
  });
  test("does not promote availability to content verification", () => {
    const markup = referenceGuide([{
      title: "Rolling Guide", url: "https://example.test/doc", section: "§2.3",
      versionOrDate: "2026-01", checkedAt: "2026-12-25", status: "observed-accessible", notes: "نامشخص",
    }], []);
    expect(markup).toContain("بررسی محتوایی کامل نیست");
  });
  test("maps focused chapter sources instead of fallback citations", async () => {
    const { concepts } = await registry("concepts");
    const { sources } = await registry("sources");
    expect(new Set(sources.map((item) => item.url)).size).toBe(sources.length);
    for (const [lesson, expected] of Object.entries({
      "L-js-iteration": "SRC-JS-ITERATION", "L-node-io": "SRC-NODE-STREAM",
      "L-reliability-policy": "SRC-RETRY", "L-distributed-effects": "SRC-OUTBOX",
      "L-documents-change": "SRC-DWBP", "L-ops-observe": "SRC-SRE-SLO",
    })) {
      expect(concepts.find((item) => item.lessonId === lesson).sourceIds).toContain(expected);
      expect(sources.find((item) => item.id === expected)?.notes.length).toBeGreaterThan(40);
    }
  });
});
