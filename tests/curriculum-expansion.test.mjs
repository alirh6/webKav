import { describe, expect, test } from "vitest";
import { readdir, readFile } from "node:fs/promises";
import { group, groups, label } from "../src/reader/ui.js";
import { units } from "../scripts/curriculum-units.mjs";

const read = async (path) => JSON.parse(await readFile(path, "utf8"));
const catalog = async (name) => (await read("docs/curriculum/data/" + name + ".json"))[name];
const content = async (directory) => {
  const files = (await readdir(directory)).filter((name) => name.endsWith(".json"));
  return (await Promise.all(files.map((name) => read(directory + "/" + name)))).flat();
};
const lessons = await catalog("lessons");
const concepts = await catalog("concepts");
const projects = await catalog("projects");
const assessments = await catalog("assessments");
const sources = await catalog("sources");
const bodies = await content("content/lessons");
const drills = await content("content/drills");
const extensions = [
  "js-records", "js-text", "js-json", "time-basics",
  "web-evidence", "local-versions", "api-contracts", "graphql-pages", "html-basics",
  "structured-data", "sql-foundations", "sql-recovery", "browser-replay", "event-streams",
  "discovery-protocols", "crawl-traps", "entity-resolution", "document-ocr", "web-archives",
];

describe("Learning path and reference cases", () => {
  test("navigation follows the same lesson order as the roadmap and generated course map", () => {
    expect(lessons.map(({ id }) => id)).toEqual(units.map(([key]) => "L-" + key));
    expect(groups.flatMap((phase) => lessons.filter((lesson) => group(lesson) === phase))).toEqual(lessons);
    expect(groups.map(label)).toEqual(groups.map((phase, index) => "فصل " + (index + 1).toLocaleString("fa-IR")));
  });

  test.each([
    ["js-objects", "js-records"], ["js-records", "async-promise"], ["js-records", "async-composition"],
    ["js-text", "js-json"], ["js-json", "js-iteration"], ["js-json", "node-io"], ["js-text", "ts-foundation"],
    ["ts-boundary", "ts-validation"], ["js-json", "ts-validation"], ["time-basics", "http-cache"],
    ["time-basics", "http-capacity"], ["time-basics", "discovery-protocols"],
    ["pw-network", "pw-storage"], ["pw-locators", "pw-storage"], ["cheerio-select", "crawlee-tools"],
    ["pw-locators", "crawlee-tools"], ["crawlee-core", "crawlee-policy"], ["crawlee-core", "crawlee-ops"],
    ["node-io", "node-workers"], ["node-io", "node-network"],
    ["http-url", "http-session"], ["web-evidence", "pw-network"], ["html-basics", "dom-parsing"],
    ["sql-foundations", "sql-recovery"], ["sql-recovery", "http-output"],
    ["api-contracts", "graphql-pages"], ["cheerio-quality", "structured-data"],
    ["pw-debug", "browser-replay"], ["discovery-protocols", "crawl-traps"],
    ["data-incremental", "entity-resolution"], ["documents-text", "document-ocr"],
    ["documents-change", "web-archives"],
  ])("teaches %s before its first dependent task %s", (before, after) => {
    const target = lessons.find((lesson) => lesson.id === "L-" + after);
    expect(target?.prerequisiteLessonIds).toContain("L-" + before);
    expect(lessons.slice(0, lessons.indexOf(target)).some(({ id }) => id === "L-" + before)).toBe(true);
  });

  test("the paper exercises follow teaching order and require independent authority evidence", () => {
    const lesson = lessons.find((row) => row.id === "L-rights");
    expect(lesson.conceptIds.slice(-2)).toEqual(["C-rights-816", "C-rights-815"]);
    const rep = assessments.find((row) => row.id === "A-rights-809");
    expect(JSON.stringify(rep)).toContain("ابطال");
    const exercise = bodies.find((row) => row.id === "L-rights");
    expect(exercise.sections[6].checkpoint.answer).toContain("ابطال");
  });

  test.each(extensions)("%s has a teachable, traceable application rather than a placeholder", (key) => {
    const lesson = lessons.find(({ id }) => id === "L-" + key);
    const body = bodies.find(({ id }) => id === lesson?.id);
    const concept = concepts.find(({ id }) => id === "C-" + key + "-01");
    expect(body?.id).toBe("L-" + key);
    expect(concept?.lessonId).toBe(body.id);
    expect(drills.filter(({ id }) => id === concept.id)).toHaveLength(1);
    expect(body.quiz.options[body.quiz.answer]).toBeTruthy();
    if (lesson.phase !== 0) {
      expect(body.sections.filter((section) => section.run).length).toBeGreaterThanOrEqual(2);
    }
    for (const section of body.sections.filter((section) => section.run)) {
      expect(section.code.trim()).toBeTruthy();
      expect(section.output.trim()).toBeTruthy();
    }
    expect(concept.projectIds.some((id) => id !== "P-E" && projects.find((project) => project.id === id)?.prerequisiteLessonIds.includes(body.id))).toBe(true);
    expect(concept.sourceIds.some((id) => body.sources.includes(sources.find((source) => source.id === id)?.url))).toBe(true);
    const assessment = assessments.find(({ id }) => id === concept.assessmentId);
    expect(assessment.reviewStatus).toBe("planned");
    expect(assessment.rubric.reduce((total, part) => total + part.weight, 0)).toBe(100);
    expect(assessment.rubric[0].criterion).not.toBe("صحت مفهوم و نتیجه");
    expect(concept.prerequisites.length).toBeGreaterThan(0);
    expect(lesson.entryRationale.map((entry) => entry.lessonId)).toEqual(lesson.prerequisiteLessonIds);
  });

  test("every lesson has a separate entry check and a worked incident with transfer evidence", async () => {
    const clinics = await content("content/clinics");
    expect(clinics.map((row) => row.id).sort()).toEqual(lessons.map((row) => row.id).sort());
    for (const key of ["title", "readiness", "recall", "case", "walkthrough", "transfer"]) {
      expect(new Set(clinics.map((row) => row[key]?.trim())).size, key).toBe(lessons.length);
    }
    for (const clinic of clinics) {
      expect(new URL(clinic.source).protocol).toBe("https:");
      expect(new Set(clinic.criteria).size, clinic.id).toBe(3);
      expect(clinic.transfer).not.toBe(bodies.find((body) => body.id === clinic.id).exercise);
    }
  });
});
