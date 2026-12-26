import { afterEach, describe, expect, it } from "vitest";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import type { CourseData, ValidationReport } from "../src/course-checker/model.js";
import { isCourseData } from "../src/course-checker/model.js";
import { buildHardPrerequisiteGraph, findCycles } from "../src/course-checker/graph.js";
import { CourseDataLoadError, DATA_FILES, loadCourseData } from "../src/course-checker/load.js";
import { createReport, formatJsonReport, formatReport } from "../src/course-checker/report.js";
import { validateCourse } from "../src/course-checker/validate.js";
import { COLLECTIONS } from "../src/course-checker/schema.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const temporaryDirectories: string[] = [];
afterEach(async () => { await Promise.all(temporaryDirectories.splice(0).map((directory) => rm(directory, { recursive: true, force: true }))); });

function fixture(): CourseData {
  return {
    concepts: [1, 2].map((n) => ({ id: `C${n}`, titleFa: "مفهوم", titleEn: `Concept ${n}`, scope: "Atomic scope", lessonId: `L${n}`, prerequisites: n === 2 ? ["C1"] : [], depth: "standard", assessmentId: `A${n}`, masteryLevel: "L3", exerciseId: `E${n}`, projectIds: ["P1"], sourceIds: ["S1"], status: "planned" })),
    relations: [{ from: "C1", to: "C2", type: "hard-prerequisite", rationale: "C2 builds on C1" }],
    lessons: [1, 2].map((n) => ({ id: `L${n}`, titleFa: "درس", titleEn: `Lesson ${n}`, phase: n, conceptIds: [`C${n}`], prerequisiteLessonIds: n === 2 ? ["L1"] : [], exerciseId: `E${n}`, assessmentId: `A${n}`, masteryCriteria: "Explain and demonstrate the behavior", status: "planned" })),
    exercises: [1, 2].map((n) => ({ id: `E${n}`, title: "Exercise", conceptId: `C${n}`, acceptanceCriteria: ["Tests pass"] })),
    assessments: [1, 2].map((n) => ({ id: `A${n}`, title: "Assessment", conceptId: `C${n}`, type: "implementation", targetLevel: "L3", version: "1.0.0", reviewStatus: "planned" })),
    projects: [{ id: "P1", title: "Project", level: "L4", conceptIds: ["C1", "C2"], status: "planned", problemStatement: "Implement a parser", requirements: ["Parse valid data"], architecture: "Pipeline", dataFlow: "Input -> output", folderStructure: ["src"], acceptanceCriteria: ["Output matches fixture"], testMatrix: ["Valid input", "Invalid input"], failureScenarios: ["Corrupt record"], securityRequirements: ["Reject invalid input"], performanceTargets: ["Record memory baseline"], recoveryCriteria: ["Resume after failure"], documentationPlan: ["Record decisions"] }],
    sources: [{ id: "S1", title: "Specification", url: "https://example.test/spec", section: "Parsing", versionOrDate: "1", checkedAt: "2026-12-08", status: "verified", notes: "Offline fixture source" }],
  };
}

async function writeDataset(data = fixture()): Promise<string> {
  const directory = await mkdtemp(resolve(tmpdir(), "course-checker-"));
  temporaryDirectories.push(directory);
  await Promise.all(Object.entries(DATA_FILES).map(async ([collection, file]) => {
    const value = Object.entries(data).find(([name]) => name === collection)?.[1];
    await writeFile(resolve(directory, file), JSON.stringify({ schemaVersion: 1, [collection]: value }));
  }));
  return directory;
}

function has(report: ValidationReport, code: string, path?: string): void {
  expect(report.ok).toBe(false);
  expect(report.issues).toEqual(expect.arrayContaining([expect.objectContaining(path ? { code, path } : { code })]));
}
function cli(args: string[]) {
  return spawnSync(process.execPath, ["--import", "tsx", resolve(root, "scripts/course-checker.ts"), ...args], { cwd: root, encoding: "utf8", timeout: 20000 });
}

describe("runtime JSON boundary", () => {
  it("accepts a complete planning fixture through the public guard", () => {
    expect(isCourseData(fixture())).toBe(true);
    expect(validateCourse(fixture())).toEqual({ ok: true, issues: [], counts: { errors: 0, warnings: 0 } });
  });
  it.each([null, [], "text", 0, false, {}, { concepts: null }])("does not crash on root %j", (input) => {
    expect(isCourseData(input)).toBe(false);
    expect(validateCourse(input).ok).toBe(false);
  });
  it.each(Object.keys(DATA_FILES))("rejects wrong %s collection and null records", (collection) => {
    has(validateCourse({ ...fixture(), [collection]: {} }), "REQUIRED_ARRAY", collection);
    has(validateCourse({ ...fixture(), [collection]: [null] }), "REQUIRED_OBJECT", `${collection}[0]`);
  });
  it("rejects empty required collections but permits an empty relation list for isolated concepts", () => {
    for (const collection of Object.keys(DATA_FILES).filter((name) => name !== "relations")) has(validateCourse({ ...fixture(), [collection]: [] }), "MISSING_DATA", collection);
  });
  it.each([
    ["id", null, "INVALID_ID"], ["scope", "  ", "REQUIRED_STRING"], ["titleEn", 42, "REQUIRED_STRING"],
    ["prerequisites", null, "REQUIRED_ARRAY"], ["sourceIds", [null], "REQUIRED_STRING"], ["projectIds", [], "REQUIRED_NONEMPTY_ARRAY"],
    ["sourceIds", [" "], "REQUIRED_STRING"], ["status", "taught", "INVALID_ENUM"], ["depth", "deep", "INVALID_ENUM"], ["masteryLevel", "L9", "INVALID_ENUM"],
  ])("rejects malformed concept field %s=%j", (field, value, code) => {
    const data = fixture();
    const first = data.concepts[0];
    has(validateCourse({ ...data, concepts: [{ ...first, [field]: value }, ...data.concepts.slice(1)] }), code);
  });
  it("rejects every missing or null required field across every record shape", () => {
    const baseline = fixture();
    for (const collection of COLLECTIONS) {
      const first = baseline[collection][0];
      if (!first) throw new Error(`Missing fixture ${collection}`);
      for (const field of Object.keys(first)) {
        for (const replacement of [undefined, null]) {
          const invalid = { ...baseline, [collection]: [{ ...first, [field]: replacement }, ...baseline[collection].slice(1)] };
          const report = validateCourse(invalid);
          expect(report.ok, `${collection}.${field}=${replacement}`).toBe(false);
          expect(report.issues.some((issue) => issue.path === `${collection}[0].${field}`), `${collection}.${field}`).toBe(true);
        }
      }
    }
  });
  it("rejects wrong project contract types, missing sections, and blank entries", () => {
    for (const [field, value] of [["architecture", []], ["requirements", "text"], ["testMatrix", []], ["failureScenarios", [""]], ["recoveryCriteria", undefined]]) {
      const data = fixture();
      expect(validateCourse({ ...data, projects: [{ ...data.projects[0], [String(field)]: value }] }).ok).toBe(false);
    }
  });
  it("validates all status and assessment enums and phases", () => {
    const data = fixture();
    has(validateCourse({ ...data, assessments: [{ ...data.assessments[0], type: "quiz", reviewStatus: "passed" }] }), "INVALID_ENUM", "assessments[0].type");
    has(validateCourse({ ...data, assessments: [{ ...data.assessments[0], reviewStatus: "passed" }] }), "INVALID_ENUM", "assessments[0].reviewStatus");
    has(validateCourse({ ...data, sources: [{ ...data.sources[0], status: "online" }] }), "INVALID_ENUM", "sources[0].status");
    has(validateCourse({ ...data, lessons: [{ ...data.lessons[0], phase: -1, status: "complete" }] }), "INVALID_PHASE", "lessons[0].phase");
    has(validateCourse({ ...data, projects: [{ ...data.projects[0], level: "L6", status: "done" }] }), "INVALID_ENUM", "projects[0].status");
    has(validateCourse({ ...data, relations: [{ ...data.relations[0], type: "unknown" }] }), "INVALID_ENUM", "relations[0].type");
  });
});

describe("planning consistency", () => {
  it("resolves applied-in edges to project contracts instead of prerequisite concepts", () => {
    const data = fixture();
    data.relations.push({ from: "C1", to: "P1", type: "applied-in", rationale: "C1 is implemented in the project pipeline" });
    expect(validateCourse(data).ok).toBe(true);
    data.relations[1]!.to = "missing-project";
    has(validateCourse(data), "BROKEN_REFERENCE", "relations[1].to");
  });
  it("requires the lesson path to teach a concept prerequisite before use", () => {
    const data = fixture();
    data.lessons[1]!.prerequisiteLessonIds = [];
    has(validateCourse(data), "LESSON_CONCEPT_DEPENDENCY_MISMATCH");
  });
  it("checks unknown references and duplicate IDs", () => {
    const data = fixture();
    data.concepts[0]!.lessonId = "missing";
    data.concepts[0]!.sourceIds = ["missing"];
    data.exercises.push({ ...data.exercises[0]! });
    has(validateCourse(data), "BROKEN_REFERENCE", "concepts[0].lessonId");
    has(validateCourse(data), "BROKEN_REFERENCE", "concepts[0].sourceIds[0]");
    has(validateCourse(data), "DUPLICATE_ID", "exercises[2].id");
  });
  it.each([
    ["concept -> lesson", (data: CourseData) => { data.concepts[0]!.lessonId = "L2"; }],
    ["lesson -> concept", (data: CourseData) => { data.lessons[0]!.conceptIds = ["C2"]; }],
    ["concept -> exercise", (data: CourseData) => { data.concepts[0]!.exerciseId = "E2"; }],
    ["exercise -> concept", (data: CourseData) => { data.exercises[0]!.conceptId = "C2"; }],
    ["concept -> assessment", (data: CourseData) => { data.concepts[0]!.assessmentId = "A2"; }],
    ["assessment -> concept", (data: CourseData) => { data.assessments[0]!.conceptId = "C2"; }],
    ["lesson -> exercise", (data: CourseData) => { data.lessons[0]!.exerciseId = "E2"; }],
    ["lesson -> assessment", (data: CourseData) => { data.lessons[0]!.assessmentId = "A2"; }],
    ["project -> concept", (data: CourseData) => { data.projects[0]!.conceptIds = ["C1"]; }],
    ["concept -> project", (data: CourseData) => { data.projects.push({ ...data.projects[0]!, id: "P2", conceptIds: ["C1"] }); }],
  ])("checks reciprocal %s", (_label, mutate) => {
    const data = fixture();
    mutate(data);
    has(validateCourse(data), "NONRECIPROCAL_MAPPING");
  });
  it("checks assessment mastery targets while allowing a project to integrate lower-level concepts", () => {
    const data = fixture();
    expect(validateCourse(data).ok).toBe(true);
    data.assessments[0]!.targetLevel = "L4";
    has(validateCourse(data), "MASTERY_LEVEL_MISMATCH", "concepts[0].masteryLevel");
  });
  it.each(["implemented-unreviewed", "reviewed-accepted"] as const)("rejects unsupported %s artifact claims", (status) => {
    const data = fixture();
    data.concepts[0]!.status = status;
    data.lessons[0]!.status = status;
    data.projects[0]!.status = status;
    const report = validateCourse(data);
    has(report, "UNSUPPORTED_COMPLETION_CLAIM", "concepts[0].status");
    has(report, "UNSUPPORTED_COMPLETION_CLAIM", "lessons[0].status");
    has(report, "UNSUPPORTED_COMPLETION_CLAIM", "projects[0].status");
  });
  it.each(["reviewed", "accepted"] as const)("rejects unsupported %s assessments even at L3", (status) => {
    const data = fixture();
    data.assessments[0]!.reviewStatus = status;
    has(validateCourse(data), "UNSUPPORTED_COMPLETION_CLAIM", "assessments[0].reviewStatus");
  });
  it.each(["unverified", "observed-accessible", "superseded"] as const)("reports %s source as a planning warning", (status) => {
    const data = fixture();
    data.sources[0]!.status = status;
    const report = validateCourse(data);
    expect(report.ok).toBe(true);
    expect(report.counts).toEqual({ errors: 0, warnings: 1 });
    expect(report.issues[0]?.code).toBe("UNVERIFIED_SOURCE");
  });
  it.each(["https://", "javascript:alert(1)", "https://user:password@example.test/spec"])("rejects source URL %s", (url) => {
    const data = fixture();
    data.sources[0]!.url = url;
    has(validateCourse(data), "INVALID_URL", "sources[0].url");
  });
});

describe("hard prerequisites", () => {
  it("requires hard relations and prerequisites in both directions", () => {
    const data = fixture();
    data.relations = [];
    has(validateCourse(data), "MISSING_HARD_RELATION", "concepts[1].prerequisites[0]");
    const inverse = fixture();
    inverse.concepts[1]!.prerequisites = [];
    has(validateCourse(inverse), "MISSING_PREREQUISITE", "relations[0]");
  });
  it("rejects duplicate edges while the graph stores one edge", () => {
    const data = fixture();
    data.relations.push({ ...data.relations[0]! });
    has(validateCourse(data), "DUPLICATE_RELATION", "relations[1]");
    expect([...buildHardPrerequisiteGraph(data.concepts, data.relations).edges.get("C1") ?? []]).toEqual(["C2"]);
    data.concepts[1]!.prerequisites.push("C1");
    has(validateCourse(data), "DUPLICATE_ENTRY", "concepts[1].prerequisites[1]");
  });
  it("detects a concept cycle and a lesson cycle independently", () => {
    const data = fixture();
    data.concepts[0]!.prerequisites = ["C2"];
    data.relations.push({ from: "C2", to: "C1", type: "hard-prerequisite", rationale: "Cycle" });
    has(validateCourse(data), "PREREQUISITE_CYCLE", "relations");
    expect(validateCourse(data).issues.some((issue) => issue.code === "LESSON_PREREQUISITE_CYCLE")).toBe(false);
    const lessonCycle = fixture();
    lessonCycle.lessons[0]!.prerequisiteLessonIds = ["L2"];
    has(validateCourse(lessonCycle), "LESSON_PREREQUISITE_CYCLE", "lessons");
  });
  it("detects self-loops but ignores recommended relations for hard cycles", () => {
    const data = fixture();
    data.relations.push({ from: "C2", to: "C1", type: "recommended-prerequisite", rationale: "Recommended only" });
    expect(validateCourse(data).ok).toBe(true);
    data.lessons[0]!.prerequisiteLessonIds = ["L1"];
    has(validateCourse(data), "LESSON_PREREQUISITE_CYCLE");
    data.concepts[0]!.prerequisites = ["C1"];
    has(validateCourse(data), "PREREQUISITE_CYCLE");
  });
  it("handles a deep graph without recursive stack overflow", () => {
    const nodes = new Set(Array.from({ length: 20000 }, (_, i) => String(i)));
    const edges = new Map([...nodes].map((id) => [id, new Set(Number(id) < 19999 ? [String(Number(id) + 1)] : [])]));
    expect(findCycles({ nodes, edges })).toEqual([]);
  });
});

describe("deterministic reporting", () => {
  it("sorts issues without mutating input and formats stable JSON", () => {
    const issues = [
      { severity: "warning" as const, code: "Z", path: "z", message: "Warning" },
      { severity: "error" as const, code: "B", path: "a", message: "Error" },
      { severity: "error" as const, code: "A", path: "a", message: "Error" },
    ];
    const report = createReport(issues);
    expect(report.issues.map((issue) => issue.code)).toEqual(["A", "B", "Z"]);
    expect(issues[0]?.code).toBe("Z");
    expect(formatJsonReport(report)).toBe(formatJsonReport(createReport([...issues].reverse())));
    expect(JSON.parse(formatJsonReport(report))).toEqual(report);
    expect(formatReport(report)).toContain("[ERROR] A a: Error");
    expect(formatReport(report)).toContain("errors=2 warnings=1");
  });
  it("repeated malformed input gives byte-identical reports", () => {
    const input = { ...fixture(), concepts: [null, { id: "" }] };
    expect(formatJsonReport(validateCourse(input))).toBe(formatJsonReport(validateCourse(input)));
  });
});

describe("file loading and CLI", () => {
  it("loads actual repository data offline and checks the full dataset", async () => {
    const data = await loadCourseData(resolve(root, "docs/curriculum/data"));
    const report = validateCourse(data);
    expect(report.issues.filter((issue) => issue.severity === "error")).toEqual([]);
    expect(report.ok).toBe(true);
    expect(data.sources.length).toBeGreaterThan(0);
    const expected = data.sources.flatMap((source, index) =>
      source.status === "verified" ? [] : ["sources[" + index + "].status"],
    );
    const warnings = report.issues.filter((issue) => issue.code === "UNVERIFIED_SOURCE");
    expect(warnings.map((issue) => issue.path).sort()).toEqual(expected.sort());
    expect(warnings.every((issue) => issue.severity === "warning")).toBe(true);
  });
  it("loads a real directory containing all seven JSON files", async () => {
    const directory = await writeDataset();
    expect(await loadCourseData(directory)).toEqual(fixture());
  });
  it.each(Object.entries(DATA_FILES))("requires strict schemaVersion on %s", async (collection, file) => {
    const directory = await writeDataset();
    for (const schemaVersion of [undefined, "1", 0, 2, null]) {
      await writeFile(resolve(directory, file), JSON.stringify({ schemaVersion, [collection]: [] }));
      await expect(loadCourseData(directory)).rejects.toMatchObject({ report: { ok: false, issues: expect.arrayContaining([expect.objectContaining({ code: "UNSUPPORTED_SCHEMA_VERSION", path: `${file}.schemaVersion` })]) } });
    }
  });
  it("reports null file roots, bad collections, and malformed field paths without a TypeError", async () => {
    const directory = await writeDataset();
    await writeFile(resolve(directory, "concepts.json"), "null");
    await writeFile(resolve(directory, "lessons.json"), JSON.stringify({ schemaVersion: 1, lessons: {} }));
    await writeFile(resolve(directory, "projects.json"), JSON.stringify({ schemaVersion: 1, projects: [null] }));
    await expect(loadCourseData(directory)).rejects.toMatchObject({ report: { issues: expect.arrayContaining([
      expect.objectContaining({ code: "REQUIRED_OBJECT", path: "concepts.json" }),
      expect.objectContaining({ code: "REQUIRED_ARRAY", path: "lessons.json.lessons" }),
      expect.objectContaining({ code: "REQUIRED_OBJECT", path: "projects.json.projects[0]" }),
    ]) } });
  });
  it("collects malformed JSON and load errors into an actionable report", async () => {
    const directory = await writeDataset();
    await writeFile(resolve(directory, "concepts.json"), "{");
    await rm(resolve(directory, "sources.json"));
    try {
      await loadCourseData(directory);
      expect.fail("Should reject malformed files");
    } catch (error: unknown) {
      expect(error).toBeInstanceOf(CourseDataLoadError);
      if (!(error instanceof CourseDataLoadError)) throw error;
      has(error.report, "INVALID_JSON", "concepts.json");
      has(error.report, "LOAD_ERROR", "sources.json");
      expect(error.report.issues).toHaveLength(2);
    }
  });
  it("CLI exits zero and emits only JSON on a valid dataset, including warnings", { timeout: 30000 }, async () => {
    const data = fixture();
    data.sources[0]!.status = "unverified";
    const directory = await writeDataset(data);
    const result = cli(["--data-dir", directory, "--json"]);
    expect(result.error).toBeUndefined();
    expect(result.status, result.stderr).toBe(0);
    expect(result.stderr).toBe("");
    expect(JSON.parse(result.stdout)).toMatchObject({ ok: true, counts: { errors: 0, warnings: 1 } });
  });
  it("CLI exits nonzero with JSON for semantic errors, malformed JSON, and missing files", { timeout: 30000 }, async () => {
    const data = fixture();
    data.assessments[0]!.reviewStatus = "accepted";
    const directory = await writeDataset(data);
    const semantic = cli([`--data-dir=${directory}`, "--json"]);
    expect(semantic.status).toBe(1);
    expect(JSON.parse(semantic.stdout)).toMatchObject({ ok: false });
    await writeFile(resolve(directory, "concepts.json"), "[");
    const malformed = cli(["--json", "--data-dir", directory]);
    expect(malformed.status).toBe(1);
    expect(JSON.parse(malformed.stdout).issues).toEqual(expect.arrayContaining([expect.objectContaining({ code: "INVALID_JSON" })]));
    await rm(resolve(directory, "lessons.json"));
    const missing = cli(["--json", "--data-dir", directory]);
    expect(missing.status).toBe(1);
    expect(JSON.parse(missing.stdout).issues).toEqual(expect.arrayContaining([expect.objectContaining({ code: "LOAD_ERROR" })]));
  });
  it("CLI reports invalid arguments as JSON and prints text by default", { timeout: 30000 }, async () => {
    for (const args of [["--json", "--data-dir"], ["--json", "--unknown"], ["--data-dir=", "--json"]]) {
      const result = cli(args);
      expect(result.status).toBe(2);
      expect(JSON.parse(result.stdout).issues[0].code).toBe("CLI_ARGUMENT_ERROR");
    }
    const directory = await writeDataset();
    const result = cli(["--data-dir", directory]);
    expect(result.status).toBe(0);
    expect(result.stdout).toContain("Course Checker: PASS");
    expect(result.stdout).toContain("mastery were not evaluated");
  });
});
