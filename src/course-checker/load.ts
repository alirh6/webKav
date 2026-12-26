import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { CourseData, ValidationIssue, ValidationReport } from "./model.js";
import { COLLECTIONS, isCourseData, isRecord, validateShape } from "./schema.js";
import { createReport } from "./report.js";

export const dataDirectory = resolve(process.cwd(), "docs/curriculum/data");
export const DATA_FILES = {
  concepts: "concepts.json",
  relations: "concept-relations.json",
  lessons: "lessons.json",
  exercises: "exercises.json",
  assessments: "assessments.json",
  projects: "projects.json",
  sources: "sources.json",
} as const;

export class CourseDataLoadError extends Error {
  readonly report: ValidationReport;
  constructor(issues: ValidationIssue[]) {
    super("Course data could not be loaded or did not match schema version 1.");
    this.name = "CourseDataLoadError";
    this.report = createReport(issues);
  }
}

export async function readJson(fileName: string, directory = dataDirectory): Promise<unknown> {
  return JSON.parse(await readFile(resolve(directory, fileName), "utf8"));
}

export async function loadCourseData(directory = dataDirectory): Promise<CourseData> {
  const issues: ValidationIssue[] = [];
  const input: Record<string, unknown> = {};
  // Preserve a deterministic file order even when multiple files fail.
  const results = await Promise.all(COLLECTIONS.map(async (collection) => {
    const file = DATA_FILES[collection];
    let raw: string;
    try {
      raw = await readFile(resolve(directory, file), "utf8");
    } catch (error: unknown) {
      const code = isRecord(error) && typeof error.code === "string" ? error.code : "UNKNOWN";
      return { collection, file, issue: { severity: "error", code: "LOAD_ERROR", path: file, message: `Cannot read required file (${code}). Check --data-dir and file permissions.` } satisfies ValidationIssue };
    }
    try {
      const value: unknown = JSON.parse(raw);
      return { collection, file, value };
    } catch {
      return { collection, file, issue: { severity: "error", code: "INVALID_JSON", path: file, message: "Malformed JSON. Correct the JSON syntax before checking the course." } satisfies ValidationIssue };
    }
  }));
  for (const result of results) {
    if (result.issue) {
      issues.push(result.issue);
      continue;
    }
    const { value, file, collection } = result;
    if (!isRecord(value)) {
      issues.push({ severity: "error", code: "REQUIRED_OBJECT", path: file, message: "File root must be an object with schemaVersion: 1 and its required collection." });
      continue;
    }
    if (value.schemaVersion !== 1) issues.push({ severity: "error", code: "UNSUPPORTED_SCHEMA_VERSION", path: `${file}.schemaVersion`, message: "Expected numeric schemaVersion 1. Missing, string, or other versions are unsupported." });
    input[collection] = value[collection];
  }
  // Validate intact files even if another file failed, without cascading missing-collection errors.
  const unavailable = new Set(results.filter((result) => result.issue || !isRecord(result.value)).map((result) => result.collection));
  for (const issue of validateShape(input)) {
    const collection = COLLECTIONS.find((name) => issue.path === name || issue.path.startsWith(`${name}[`));
    if (collection && !unavailable.has(collection)) issues.push({ ...issue, path: `${DATA_FILES[collection]}.${issue.path}` });
  }
  if (issues.length > 0) throw new CourseDataLoadError(issues);
  if (!isCourseData(input)) throw new CourseDataLoadError(validateShape(input));
  return input;
}
