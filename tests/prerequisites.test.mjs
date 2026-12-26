import { describe, expect, test } from "vitest";
import { readFile } from "node:fs/promises";
import { loadPrerequisiteMaps, resolvePreparation } from "../scripts/prerequisites.mjs";
import { units } from "../scripts/curriculum-units.mjs";
import { extensionPlans } from "../scripts/curriculum-extensions.mjs";
import { preparationFor, preparationPanel } from "../src/reader/preparation.js";

const registry = async (name, key = name) => JSON.parse(await readFile(`docs/curriculum/data/${name}.json`, "utf8"))[key];
const lessons = await registry("lessons");
const concepts = await registry("concepts");
const relations = await registry("concept-relations", "relations");
const byId = new Map(concepts.map((concept) => [concept.id, concept]));
const prerequisites = relations.filter(({type}) => type.endsWith("-prerequisite"));
const declaredUnits = units.filter(([key]) => !extensionPlans[key] && !["orientation", "rights"].includes(key));
const edge = { from: "C-origin-01", to: ["C-next-02"], reason: "مرور تشخیص مقدار غایب، تفاوت عدد صفر با نبود گزارش را در این مثال روشن می‌کند." };
const prepare = (edges) => resolvePreparation("next", ["origin"], ["C-next-01", "C-next-02"], new Map([["origin", ["C-origin-01"]]]), edges);

describe("Skill-specific entry conditions", () => {
  test.each([ [], [edge, edge], [{ ...edge, to: [] }], [{ ...edge, to: ["C-missing-01"] }],
    [{ ...edge, from: "C-elsewhere-01" }], [{ ...edge, reason: " " }],
    [{ ...edge, recommended: 1 }], [{ ...edge, ignored: true }],
  ].map((edges) => [edges]))("rejects forged, incomplete or overlapping prerequisites %#", (edges) => {
    expect(() => prepare(edges)).toThrow();
  });
  test("recommendations do not silently become hard locks", () => {
    const soft = prepare([{ ...edge, recommended: true }]);
    expect(soft.hard).toEqual([]);
    expect(soft.recommended).toEqual(["L-origin"]);
    expect(soft.relations[0].type).toEqual("recommended-prerequisite");
  });
  test("all dependency declarations reproduce the published graph without Cartesian fallback", async () => {
    const maps = await loadPrerequisiteMaps();
    expect(new Set(maps.keys())).toEqual(new Set(declaredUnits.map(([key]) => key)));
    const prior = new Map();
    const pairs = new Set();
    for (const relation of prerequisites) {
      const pair = relation.from + ">" + relation.to;
      expect(pairs.has(pair), pair).toBe(false);
      pairs.add(pair);
      expect(relation.rationale).not.toContain("کاربرد این پیش‌نیاز در درس");
      expect(concepts.indexOf(byId.get(relation.from))).toBeLessThan(concepts.indexOf(byId.get(relation.to)));
    }
    for (const [key, , , , , , deps] of units) {
      const lesson = lessons.find((record) => record.id === "L-" + key);
      const entries = lesson.entryRationale;
      expect(entries.map((entry) => entry.lessonId)).toEqual(lesson.prerequisiteLessonIds);
      for (const { reason } of entries) expect(reason).not.toContain("عمل لازم در این تکلیف ممکن نیست");
      if (maps.has(key)) {
        const resolved = resolvePreparation(key, deps, lesson.conceptIds, prior, maps.get(key));
        expect(lesson.prerequisiteLessonIds).toEqual(resolved.hard);
        expect(lesson.recommendedLessonIds).toEqual(resolved.recommended);
        expect(lesson.entryRationale).toEqual(resolved.entryRationale);
        for (const relation of resolved.relations) expect(prerequisites).toContainEqual(relation);
      }
      prior.set(key, lesson.conceptIds);
    }
  });
  test("only the first lesson assumes no prior instruction", () => {
    expect(lessons.filter((lesson) => !lesson.prerequisiteLessonIds.length).map((lesson) => lesson.id)).toEqual(["L-orientation"]);
  });
  test("bridges first use without a lock on unrelated skills", () => {
    for (const [source, slug, targets] of [
      ["C-js-values-337", "ts-foundation", [388]],
      ["C-ts-boundary-401", "ts-boundary", [402]],
      ["C-async-composition-368", "frontier-recovery", [635]],
      ["C-web-evidence-01", "pw-network", [569,570]],
      ["C-html-basics-01", "dom-parsing", [484,485,486,487]],
      ["C-sql-recovery-01", "http-output", [550]],
      ["C-js-collections-01", "js-runtime", [354,355]],
    ]) {
      const edges = prerequisites.filter((relation) => relation.from === source && byId.get(relation.to).lessonId === "L-" + slug && relation.type === "hard-prerequisite");
      expect(edges.map((relation) => byId.get(relation.to).sourceLine).sort()).toEqual(targets);
    }
  });
  test("the learner can jump straight to the earlier drill; recommendations are labeled", () => {
    const capstone = lessons.at(-1);
    const entries = preparationFor(capstone, byId, prerequisites);
    const html = preparationPanel(entries);
    expect(html).toContain("#lesson/L-distributed-guarantees/drill-C-distributed-guarantees-760");
    expect(html).toContain("#lesson/L-http-versions/drill-C-http-versions-447");
    expect(html).toContain("مرور پیشنهادی");
    expect(html).toContain("#lesson/L-capstone/C-capstone-01");
    expect(preparationFor(lessons[0], byId, prerequisites)).toEqual([]);
    expect(preparationPanel([])).toBe("");
  });
});
