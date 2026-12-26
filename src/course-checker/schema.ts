import { CONCEPT_STATUSES, DEPTHS, MASTERY_LEVELS, RELATION_TYPES, type CourseData, type ValidationIssue } from "./model.js";

type Rule = "string" | "strings" | "nonempty-strings" | "phase" | readonly string[];
type CourseSchemas = { [K in keyof CourseData]: { [F in keyof CourseData[K][number]]-?: Rule } };
const assessmentTypes = ["conceptual", "code-reading", "implementation", "debugging", "transfer", "architecture", "browser", "security"] as const;
const reviewStatuses = ["planned", "in-progress", "reviewed", "accepted"] as const;
const sourceStatuses = ["verified", "observed-accessible", "unverified", "superseded"] as const;

// Every required field is checked at the JSON boundary. Unknown planning metadata is allowed.
function schemas(): CourseSchemas {
  return {
  concepts: { id: "string", titleFa: "string", titleEn: "string", scope: "string", lessonId: "string", prerequisites: "strings", depth: DEPTHS, assessmentId: "string", masteryLevel: MASTERY_LEVELS, exerciseId: "string", projectIds: "nonempty-strings", sourceIds: "nonempty-strings", status: CONCEPT_STATUSES },
  relations: { from: "string", to: "string", type: RELATION_TYPES, rationale: "string" },
  lessons: { id: "string", titleFa: "string", titleEn: "string", phase: "phase", conceptIds: "nonempty-strings", prerequisiteLessonIds: "strings", exerciseId: "string", assessmentId: "string", masteryCriteria: "string", status: CONCEPT_STATUSES },
  exercises: { id: "string", title: "string", conceptId: "string", acceptanceCriteria: "nonempty-strings" },
  assessments: { id: "string", title: "string", conceptId: "string", type: assessmentTypes, targetLevel: MASTERY_LEVELS, version: "string", reviewStatus: reviewStatuses },
  projects: { id: "string", title: "string", level: MASTERY_LEVELS, conceptIds: "nonempty-strings", status: CONCEPT_STATUSES, problemStatement: "string", requirements: "nonempty-strings", architecture: "string", dataFlow: "string", folderStructure: "nonempty-strings", acceptanceCriteria: "nonempty-strings", testMatrix: "nonempty-strings", failureScenarios: "nonempty-strings", securityRequirements: "nonempty-strings", performanceTargets: "nonempty-strings", recoveryCriteria: "nonempty-strings", documentationPlan: "nonempty-strings" },
  sources: { id: "string", title: "string", url: "string", section: "string", versionOrDate: "string", checkedAt: "string", status: sourceStatuses, notes: "string" },
  };
}

export const COLLECTIONS = ["concepts", "relations", "lessons", "exercises", "assessments", "projects", "sources"] as const;

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateShape(value: unknown): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const add = (code: string, path: string, message: string): void => { issues.push({ severity: "error", code, path, message }); };
  if (!isRecord(value)) {
    add("REQUIRED_OBJECT", "$", "Course data must be an object containing the seven required collections.");
    return issues;
  }
  const definitions = schemas();
  for (const name of COLLECTIONS) {
    const collection = value[name];
    if (!Array.isArray(collection)) {
      add("REQUIRED_ARRAY", name, "Required collection must be an array.");
      continue;
    }
    if (name !== "relations" && collection.length === 0) add("MISSING_DATA", name, "Required collection must contain at least one record.");
    collection.forEach((entry: unknown, index: number) => {
      const path = `${name}[${index}]`;
      if (!isRecord(entry)) {
        add("REQUIRED_OBJECT", path, "Each collection entry must be an object.");
        return;
      }
      for (const [field, rule] of Object.entries(definitions[name])) {
        const item = entry[field];
        const fieldPath = `${path}.${field}`;
        if (rule === "string") {
          if (typeof item !== "string" || item.trim() === "") add(field === "id" ? "INVALID_ID" : "REQUIRED_STRING", fieldPath, "Expected a nonblank string.");
        } else if (rule === "phase") {
          if (typeof item !== "number" || !Number.isSafeInteger(item) || item < 0) add("INVALID_PHASE", fieldPath, "Phase must be a nonnegative safe integer.");
        } else if (rule === "strings" || rule === "nonempty-strings") {
          if (!Array.isArray(item)) {
            add("REQUIRED_ARRAY", fieldPath, "Expected an array of nonblank strings.");
            continue;
          }
          if (rule === "nonempty-strings" && item.length === 0) add(name === "projects" ? "INCOMPLETE_CONTRACT" : "REQUIRED_NONEMPTY_ARRAY", fieldPath, "At least one nonblank entry is required.");
          const seen = new Set<string>();
          item.forEach((member: unknown, memberIndex: number) => {
            if (typeof member !== "string" || member.trim() === "") add("REQUIRED_STRING", `${fieldPath}[${memberIndex}]`, "Expected a nonblank string.");
            else if (seen.has(member)) add("DUPLICATE_ENTRY", `${fieldPath}[${memberIndex}]`, `Duplicate array entry: ${member}`);
            else seen.add(member);
          });
        } else if (typeof item !== "string" || !rule.includes(item)) {
          add("INVALID_ENUM", fieldPath, `Expected one of: ${rule.join(", ")}.`);
        }
      }
    });
  }
  return issues;
}

export function isCourseData(value: unknown): value is CourseData {
  return validateShape(value).length === 0;
}
