export const CONCEPT_STATUSES = [
  "planned",
  "in-progress",
  "implemented-unreviewed",
  "reviewed-accepted",
  "deficient",
  "out-of-scope",
] as const;

export const DEPTHS = ["short", "standard", "advanced"] as const;
export const MASTERY_LEVELS = ["L0", "L1", "L2", "L3", "L4", "L5"] as const;
export const RELATION_TYPES = [
  "hard-prerequisite",
  "recommended-prerequisite",
  "advanced-dependency",
  "related",
  "applied-in",
] as const;

export type ConceptStatus = (typeof CONCEPT_STATUSES)[number];
export type Depth = (typeof DEPTHS)[number];
export type MasteryLevel = (typeof MASTERY_LEVELS)[number];
export type RelationType = (typeof RELATION_TYPES)[number];

export interface Concept {
  id: string;
  titleFa: string;
  titleEn: string;
  scope: string;
  lessonId: string;
  prerequisites: string[];
  depth: Depth;
  assessmentId: string;
  masteryLevel: MasteryLevel;
  exerciseId: string;
  projectIds: string[];
  sourceIds: string[];
  status: ConceptStatus;
}

export interface ConceptRelation {
  from: string;
  to: string;
  type: RelationType;
  rationale: string;
}

export interface Lesson {
  id: string;
  titleFa: string;
  titleEn: string;
  phase: number;
  conceptIds: string[];
  prerequisiteLessonIds: string[];
  exerciseId: string;
  assessmentId: string;
  masteryCriteria: string;
  status: ConceptStatus;
}

export interface Exercise {
  id: string;
  title: string;
  conceptId: string;
  acceptanceCriteria: string[];
}

export type AssessmentType =
  | "conceptual"
  | "code-reading"
  | "implementation"
  | "debugging"
  | "transfer"
  | "architecture"
  | "browser"
  | "security";

export interface Assessment {
  id: string;
  title: string;
  conceptId: string;
  type: AssessmentType;
  targetLevel: MasteryLevel;
  version: string;
  reviewStatus: "planned" | "in-progress" | "reviewed" | "accepted";
}

export interface Project {
  id: string;
  title: string;
  level: MasteryLevel;
  conceptIds: string[];
  status: ConceptStatus;
  problemStatement: string;
  requirements: string[];
  architecture: string;
  dataFlow: string;
  folderStructure: string[];
  acceptanceCriteria: string[];
  testMatrix: string[];
  failureScenarios: string[];
  securityRequirements: string[];
  performanceTargets: string[];
  recoveryCriteria: string[];
  documentationPlan: string[];
}

export interface Source {
  id: string;
  title: string;
  url: string;
  section: string;
  versionOrDate: string;
  checkedAt: string;
  status: "verified" | "observed-accessible" | "unverified" | "superseded";
  notes: string;
}

export interface CourseData {
  concepts: Concept[];
  relations: ConceptRelation[];
  lessons: Lesson[];
  exercises: Exercise[];
  assessments: Assessment[];
  projects: Project[];
  sources: Source[];
}

export type IssueSeverity = "error" | "warning";

export interface ValidationIssue {
  severity: IssueSeverity;
  code: string;
  path: string;
  message: string;
}

export interface ValidationReport {
  ok: boolean;
  issues: ValidationIssue[];
  counts: { errors: number; warnings: number };
}

export { isCourseData } from "./schema.js";
