import { expect, test } from "vitest";
import { readFile } from "node:fs/promises";
import { projectPlans } from "../scripts/curriculum-projects.mjs";
import { projectApplications } from "../scripts/project-applications.mjs";

const json = async (file) => JSON.parse(await readFile(file, "utf8"));
const source = await json("content/project-applications.json");
const { lessons } = await json("docs/curriculum/data/lessons.json");
const { projects } = await json("docs/curriculum/data/projects.json");
const { relations } = await json("docs/curriculum/data/concept-relations.json");

test("every project applies named lessons, never a transitive dump into the final project", () => {
  const applications = projectApplications(source, projectPlans);
  const all = new Set();
  for (const project of projects) {
    const tasks = applications.get(project.id);
    expect(project.applications).toEqual(tasks);
    expect(tasks.map((item) => item.lessonId)).toEqual(project.prerequisiteLessonIds);
    expect(project.starterLessonIds.length).toBeGreaterThan(0);
    for (const task of tasks) {
      all.add(task.lessonId);
      const lesson = lessons.find(({ id }) => id === task.lessonId);
      for (const concept of lesson.conceptIds) {
        const relation = relations.find((edge) => edge.from === concept && edge.to === project.id);
        expect(relation).toMatchObject({ type: "applied-in", rationale: task.task });
      }
    }
  }
  expect(all).toEqual(new Set(lessons.map(({ id }) => id)));
  expect(projects.find(({id}) => id === "P-E").starterLessonIds).toEqual(["L-capstone"]);
});

test.each(["missing-project", "extra-project", "wrong-lesson", "generic", "duplicate-task", "empty-check"])(
  "rejects broken lesson-to-project links: %s", (kind) => {
    const rows = structuredClone(source);
    const pair = rows[0].applications;
    if (kind === "missing-project") rows.pop();
    if (kind === "extra-project") rows.push(rows[0]);
    if (kind === "wrong-lesson") pair[0].lessonId = "L-not-here";
    if (kind === "generic") pair[0].task = "بخوان";
    if (kind === "duplicate-task") pair[1].task = pair[0].task;
    if (kind === "empty-check") pair[0].check = "";
    expect(() => projectApplications(rows, projectPlans)).toThrow();
  },
);
