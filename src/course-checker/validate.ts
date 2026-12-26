import type { ValidationIssue, ValidationReport } from "./model.js";
import { buildHardPrerequisiteGraph, buildLessonPrerequisiteGraph, findCycles } from "./graph.js";
import { isCourseData, validateShape } from "./schema.js";
import { createReport } from "./report.js";

export function validateCourse(input: unknown): ValidationReport {
  if (!isCourseData(input)) return createReport(validateShape(input));
  const data = input;
  const issues: ValidationIssue[] = [];
  const add = (code: string, path: string, message: string, severity: ValidationIssue["severity"] = "error"): void => { issues.push({ code, path, message, severity }); };
  function index<T extends { id: string }>(items: T[], name: string): Map<string, T> {
    const result = new Map<string, T>();
    items.forEach((item, i) => {
      if (result.has(item.id)) add("DUPLICATE_ID", `${name}[${i}].id`, `Duplicate ID: ${item.id}`);
      else result.set(item.id, item);
    });
    return result;
  }
  const concepts = index(data.concepts, "concepts");
  const lessons = index(data.lessons, "lessons");
  const exercises = index(data.exercises, "exercises");
  const assessments = index(data.assessments, "assessments");
  const projects = index(data.projects, "projects");
  const sources = index(data.sources, "sources");
  function reference<T>(id: string, known: Map<string, T>, path: string): T | undefined {
    const found = known.get(id);
    if (!found) add("BROKEN_REFERENCE", path, `Unknown reference: ${id}`);
    return found;
  }
  function references<T>(ids: string[], known: Map<string, T>, path: string): void {
    ids.forEach((id, i) => { reference(id, known, `${path}[${i}]`); });
  }
  const reciprocal = (matches: boolean, path: string, message: string): void => {
    if (!matches) add("NONRECIPROCAL_MAPPING", path, message);
  };
  function completion(status: string, path: string): void {
    if (["implemented-unreviewed", "reviewed-accepted", "reviewed", "accepted"].includes(status)) {
      add("UNSUPPORTED_COMPLETION_CLAIM", path, "Schema v1 records plans, not verified artifacts or review evidence. Use planned/in-progress until an artifact and evidence contract is supported.");
    }
  }
  const hardRelations = new Set<string>();
  const seenRelations = new Set<string>();
  data.relations.forEach((relation, i) => {
    const path = `relations[${i}]`;
    reference(relation.from, concepts, `${path}.from`);
    const target = relation.type === "applied-in" ? undefined : reference(relation.to, concepts, `${path}.to`);
    if (relation.type === "applied-in") {
      const project = reference(relation.to, projects, `${path}.to`);
      if (project) reciprocal(project.conceptIds.includes(relation.from), path, `Applied-in project ${project.id} must list concept ${relation.from}.`);
    }
    const key = JSON.stringify([relation.from, relation.to, relation.type]);
    if (seenRelations.has(key)) add("DUPLICATE_RELATION", path, `Duplicate ${relation.type} edge: ${relation.from} -> ${relation.to}`);
    seenRelations.add(key);
    if (relation.type === "hard-prerequisite") {
      hardRelations.add(JSON.stringify([relation.from, relation.to]));
      if (target && !target.prerequisites.includes(relation.from)) add("MISSING_PREREQUISITE", path, `Add ${relation.from} to concept ${relation.to}.prerequisites or remove this hard relation.`);
    }
  });

  data.concepts.forEach((concept, i) => {
    const path = `concepts[${i}]`;
    const lesson = reference(concept.lessonId, lessons, `${path}.lessonId`);
    const exercise = reference(concept.exerciseId, exercises, `${path}.exerciseId`);
    const assessment = reference(concept.assessmentId, assessments, `${path}.assessmentId`);
    references(concept.prerequisites, concepts, `${path}.prerequisites`);
    references(concept.projectIds, projects, `${path}.projectIds`);
    references(concept.sourceIds, sources, `${path}.sourceIds`);
    if (lesson) reciprocal(lesson.conceptIds.includes(concept.id), `${path}.lessonId`, `Lesson ${lesson.id} must list concept ${concept.id}.`);
    if (exercise) reciprocal(exercise.conceptId === concept.id, `${path}.exerciseId`, `Exercise ${exercise.id} must point back to concept ${concept.id}.`);
    if (assessment) {
      reciprocal(assessment.conceptId === concept.id, `${path}.assessmentId`, `Assessment ${assessment.id} must point back to concept ${concept.id}.`);
      if (assessment.targetLevel !== concept.masteryLevel) add("MASTERY_LEVEL_MISMATCH", `${path}.masteryLevel`, `Concept level ${concept.masteryLevel} differs from assessment ${assessment.id} target ${assessment.targetLevel}.`);
    }
    concept.projectIds.forEach((id, j) => {
      const project = projects.get(id);
      if (project) reciprocal(project.conceptIds.includes(concept.id), `${path}.projectIds[${j}]`, `Project ${id} must list concept ${concept.id}.`);
    });
    concept.prerequisites.forEach((id, j) => {
      if (!hardRelations.has(JSON.stringify([id, concept.id]))) add("MISSING_HARD_RELATION", `${path}.prerequisites[${j}]`, `Add hard-prerequisite relation ${id} -> ${concept.id}.`);
    });
    completion(concept.status, `${path}.status`);
  });

  const lessonAncestors = new Map<string, Set<string>>();
  for (const lesson of data.lessons) {
    const ancestors = new Set<string>();
    const pending = [...lesson.prerequisiteLessonIds];
    while (pending.length) {
      const id = pending.pop();
      if (!id || ancestors.has(id)) continue;
      ancestors.add(id);
      pending.push(...(lessons.get(id)?.prerequisiteLessonIds ?? []));
    }
    lessonAncestors.set(lesson.id, ancestors);
  }
  for (const concept of data.concepts) {
    for (const prerequisite of concept.prerequisites) {
      const prerequisiteLesson = concepts.get(prerequisite)?.lessonId;
      if (prerequisiteLesson && prerequisiteLesson !== concept.lessonId && !lessonAncestors.get(concept.lessonId)?.has(prerequisiteLesson)) {
        add("LESSON_CONCEPT_DEPENDENCY_MISMATCH", `concepts.${concept.id}.prerequisites`, `Lesson ${concept.lessonId} must require ${prerequisiteLesson} directly or transitively before using ${prerequisite}.`);
      }
    }
  }
  data.lessons.forEach((lesson, i) => {
    const path = `lessons[${i}]`;
    references(lesson.conceptIds, concepts, `${path}.conceptIds`);
    references(lesson.prerequisiteLessonIds, lessons, `${path}.prerequisiteLessonIds`);
    lesson.conceptIds.forEach((id, j) => {
      const concept = concepts.get(id);
      if (concept) reciprocal(concept.lessonId === lesson.id, `${path}.conceptIds[${j}]`, `Concept ${id} must point back to lesson ${lesson.id}.`);
    });
    const exercise = reference(lesson.exerciseId, exercises, `${path}.exerciseId`);
    const assessment = reference(lesson.assessmentId, assessments, `${path}.assessmentId`);
    if (exercise) {
      const concept = concepts.get(exercise.conceptId);
      reciprocal(lesson.conceptIds.includes(exercise.conceptId) && concept?.lessonId === lesson.id && concept.exerciseId === exercise.id, `${path}.exerciseId`, `Lesson exercise ${exercise.id} must belong to a concept in this lesson and be that concept's exercise.`);
    }
    if (assessment) {
      const concept = concepts.get(assessment.conceptId);
      reciprocal(lesson.conceptIds.includes(assessment.conceptId) && concept?.lessonId === lesson.id && concept.assessmentId === assessment.id, `${path}.assessmentId`, `Lesson assessment ${assessment.id} must belong to a concept in this lesson and be that concept's assessment.`);
    }
    completion(lesson.status, `${path}.status`);
  });
  data.exercises.forEach((exercise, i) => {
    const concept = reference(exercise.conceptId, concepts, `exercises[${i}].conceptId`);
    if (concept) reciprocal(concept.exerciseId === exercise.id, `exercises[${i}].conceptId`, `Concept ${concept.id} must point back to exercise ${exercise.id}.`);
  });
  data.assessments.forEach((assessment, i) => {
    const concept = reference(assessment.conceptId, concepts, `assessments[${i}].conceptId`);
    if (concept) reciprocal(concept.assessmentId === assessment.id, `assessments[${i}].conceptId`, `Concept ${concept.id} must point back to assessment ${assessment.id}.`);
    completion(assessment.reviewStatus, `assessments[${i}].reviewStatus`);
  });
  data.projects.forEach((project, i) => {
    references(project.conceptIds, concepts, `projects[${i}].conceptIds`);
    project.conceptIds.forEach((id, j) => {
      const concept = concepts.get(id);
      if (concept) reciprocal(concept.projectIds.includes(project.id), `projects[${i}].conceptIds[${j}]`, `Concept ${id} must list project ${project.id}.`);
    });
    completion(project.status, `projects[${i}].status`);
  });
  data.sources.forEach((source, i) => {
    try {
      const url = new URL(source.url);
      if (!["https:", "http:"].includes(url.protocol) || !url.hostname || url.username || url.password) throw new Error("invalid URL");
    } catch {
      add("INVALID_URL", `sources[${i}].url`, "Use a complete HTTP(S) source URL without credentials.");
    }
    if (source.status !== "verified") add("UNVERIFIED_SOURCE", `sources[${i}].status`, `Source ${source.id} is ${source.status}; accessibility or a planned citation does not verify its technical claims.`, "warning");
  });
  for (const cycle of findCycles(buildHardPrerequisiteGraph(data.concepts, data.relations))) add("PREREQUISITE_CYCLE", "relations", `Concept hard-prerequisite cycle: ${cycle.path.join(" -> ")}`);
  for (const cycle of findCycles(buildLessonPrerequisiteGraph(data.lessons))) add("LESSON_PREREQUISITE_CYCLE", "lessons", `Lesson hard-prerequisite cycle: ${cycle.path.join(" -> ")}`);
  return createReport(issues);
}
