import { describe, expect, test } from "vitest";
import { readFile, readdir } from "node:fs/promises";
import { loadAssessmentCases, validateCases, caseReference, verifyAssessmentCases } from "../scripts/assessment-cases.mjs";
import { loadDrills, loadClinics } from "../scripts/reader-coverage.mjs";
import { fresh, validate } from "../src/reader/state.js";
import { assessmentCard, attemptFor, evidenceReport, attemptStatus } from "../src/reader/assessment.js";

const json = async (path) => JSON.parse(await readFile(path, "utf8"));
const registry = async (name) => (await json(`docs/curriculum/data/${name}.json`))[name];
const [concepts, lessons, assessments, exercises] = await Promise.all(
  ["concepts", "lessons", "assessments", "exercises"].map(registry),
);
const [first, second] = await json("content/assessments/orientation.json");
const sample = { ...first, ...caseReference(first), title: concepts[0].titleFa, type: "conceptual", targetLevel: "L4", assessmentId: concepts[0].assessmentId };
const identifiers = new Set([lessons[0].id]);
const caseIds = new Set([sample.id]);

describe("Independent case contracts", () => {
  test("requires one original task and input per concept and binds revisions to the registry", async () => {
    const cards = await loadAssessmentCases();
    expect(cards.size).toBe(concepts.length);
    expect(() => verifyAssessmentCases(cards, assessments)).not.toThrow();
    const drills = await loadDrills(concepts, false);
    const clinics = await loadClinics(lessons, false);
    const taught = new Set([...drills.values()].map((drill) => drill.task));
    for (const clinic of clinics.values()) {
      taught.add(clinic.case);
      taught.add(clinic.transfer);
    }
    for (const file of await readdir("content/lessons")) {
      if (file.endsWith(".json")) {
        for (const lesson of await json(`content/lessons/${file}`)) taught.add(lesson.exercise);
      }
    }
    const byId = new Map(assessments.map((assessment) => [assessment.conceptId, assessment]));
    for (const concept of concepts) {
      const card = cards.get(concept.id);
      const record = byId.get(concept.id);
      expect(taught.has(card.task) || taught.has(card.input), concept.id).toBe(false);
      expect(record.practiceCase).toEqual(caseReference(card));
      expect(record.reviewStatus).toBe("planned");
      expect(record.evidenceContract.independentReview).toBe("not-performed");
      expect(record.rubric[0].criterion).not.toBe("صحت مفهوم و نتیجه");
      expect(record.taskSpec).not.toContain("بخش مورد داوری:");
      expect(record.rubric.reduce((sum, row) => sum + row.weight, 0)).toBe(100);
    }
    expect(exercises.some((exercise) => exercise.inputSpec.includes("فایل اجرایی در Gate"))).toBe(false);
    const contract = byId.get("C-distributed-failure-756");
    const practice = cards.get(contract.conceptId);
    expect(contract.rubric.map((row) => row.criterion)).toEqual(practice.criteria);
    expect(contract.criticalFailures).toContain(practice.stop);
    expect(exercises.find((entry) => entry.conceptId === practice.id)).toMatchObject({inputSpec: practice.input, expectedArtifact: practice.artifact});
  });

  test.each([
    { id: "bad" }, { task: " " }, { artifact: "x" }, { criteria: first.criteria.slice(0, 2) },
    { criteria: [first.criteria[0], ...first.criteria.slice(0, 2)] },
    { source: "https://user@example.org/" }, { source: "http://example.org/" },
    { reviewed: true }, { input: second.input }, { task: second.task }, { id: second.id },
  ])("rejects an invalid or repeated case %#", (change) => {
    expect(() => validateCases([{ ...first, ...change }, second])).toThrow();
  });
  test("refuses missing, extra or outdated material before publication", () => {
    const records = [{ conceptId: first.id, practiceCase: caseReference(first) }];
    const modified = { ...first, stop: first.stop + " یک شکست جدید" };
    expect(() => verifyAssessmentCases(validateCases([first]), records)).not.toThrow();
    for (const cards of [[], [first, second], [second], [modified]]) {
      expect(() => verifyAssessmentCases(validateCases(cards), records)).toThrow();
    }
  });
});

describe("Reader evidence is not an endorsement", () => {
  const attempt = { revision: sample.revision, evidence: "رد تصمیم خودم", checks: [true, true, true], critical: "absent" };
  test("keeps old progress and preserves only explicitly scoped self-assessments", () => {
    const legacy = fresh();
    delete legacy.attempts;
    legacy.read.push(lessons[0].id);
    expect(validate(legacy, identifiers, caseIds)).toEqual({ ...legacy, attempts: {} });
    const state = { ...fresh(), attempts: { [sample.id]: attempt } };
    expect(validate(JSON.parse(JSON.stringify(state)), identifiers, caseIds)).toEqual(state);
    expect(() => validate(state, identifiers, new Set())).toThrow();
    expect(() => validate({ ...fresh(), attempts: null }, identifiers, caseIds)).toThrow();
  });
  test.each([{ revision: "" }, { checks: [false] }, { checks: [true, 1, false] },
    { critical: "verified" }, { evidence: "x".repeat(1201) }, { independentReview: "passed" }])(
    "rejects corrupt or misleading imported records %#", (change) => {
      const state = { ...fresh(), attempts: { [sample.id]: { ...attempt, ...change } } };
      expect(() => validate(state, identifiers, caseIds)).toThrow();
    },
  );
  test("never promotes a report to mastery and invalidates stale checks, not a learner's text", () => {
    expect(attemptStatus(sample)).toBe("not-started");
    expect(attemptStatus(sample, { ...attempt, critical: "present" })).toBe("stopped");
    expect(attemptStatus(sample, { ...attempt, critical: "unknown" })).toBe("needs-evidence");
    expect(attemptStatus(sample, { ...attempt, evidence: "  " })).toBe("needs-evidence");
    expect(attemptStatus(sample, { ...attempt, checks: [true, false, true] })).toBe("needs-evidence");
    const older = { ...attempt, revision: "1234567890abcdef" };
    expect(attemptStatus(sample, older)).toBe("outdated");
    expect(attemptFor(sample, older)).toEqual({ revision: sample.revision, checks: [false, false, false], evidence: older.evidence, critical: "unknown" });
    expect(evidenceReport(lessons[0].id, sample, attempt)).toMatchObject({
      result: "self-reported", conceptId: first.id, revision: sample.revision,
      independentReview: "not-performed", identityGuarantee: false, localExecution: "not-verified",
    });
    expect(evidenceReport(lessons[0].id, sample, older).result).toBe("outdated");
  });
  test("keeps the rubric closed and renders inputs and imported notes as text", () => {
    const html = assessmentCard(lessons[0].id, { ...sample, input: "<span>test</span>" }, { ...attempt, evidence: "</textarea><em>note</em>" });
    expect(html).toContain('id="s' + sample.id + '"');
    expect(html).toContain('&lt;<bdi dir="ltr">span</bdi>&gt;');
    expect(html).not.toContain("<span>test</span>");
    expect(html).not.toContain("<em>note");
    expect(html).not.toMatch(/<details[^>]*\sopen\b/);
    expect(html).toContain('data-act="evidence"');
  });
});
