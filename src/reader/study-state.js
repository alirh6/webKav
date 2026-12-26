import { checkFieldwork } from "./fieldwork.js";

export const studyNoteLimit = 1200;
export const freshStudy = () => ({ last: "", records: {} });

export function studyIndex(catalog) {
  const entries = new Map();
  for (const lesson of [catalog.primer, ...catalog.lessons]) {
    for (const [index, step] of lesson.steps.entries()) {
      entries.set(lesson.id + "/" + (index + 1), { ...step, lesson, index });
    }
  }
  return entries;
}

export function studyRecord(step, previous) {
  if (previous?.revision === step.revision) return { ...previous };
  return {
    revision: step.revision, note: "", assisted: false, practisedAt: 0,
    first: null, latest: null, count: 0,
  };
}

export function studyStatus(step, record) {
  if (!record) return "empty";
  if (record.revision !== step.revision) return "outdated";
  if (record.practisedAt) return "practised";
  if (record.latest) return "attempted";
  return record.note.trim() || record.assisted ? "draft" : "empty";
}

export function nextStudyKey(entries, study) {
  const pending = (key) => studyStatus(entries.get(key), study.records[key]) !== "practised";
  if (entries.has(study.last) && pending(study.last)) return study.last;
  const keys = [...entries.keys()];
  const start = keys.indexOf(study.last) + 1;
  return keys.slice(start).find(pending) ?? keys.find(pending) ?? study.last;
}

export function recordStepCheck(step, previous, answers, now = Date.now()) {
  const record = studyRecord(step, previous);
  const latest = { answers: [...answers], at: now, assisted: record.assisted };
  return { ...record, first: record.first ?? latest, latest, count: record.count + 1, practisedAt: 0 };
}

export function stepReport(key, step, record) {
  const result = (attempt) => {
    if (step.revision !== record.revision) return "outdated";
    if (!step.challenge || !attempt) return "not-graded";
    return checkFieldwork(step.challenge, { revision: record.revision, answers: attempt.answers }).status;
  };
  return {
    step: key, title: step.title, assignment: step.task,
    ...(record.assisted ? { criterion: step.check } : {}),
    ...(step.challenge ? {
      scenario: step.challenge.scenario, questions: step.challenge.questions.map(({ prompt }) => prompt),
      changedCondition: step.challenge.followup,
    } : {}),
    evidence: record, result: result(record.latest), firstResult: result(record.first), review: "not-reviewed",
  };
}

const objectOfSize = (value, size) => value && typeof value === "object" && !Array.isArray(value) && Object.keys(value).length === size;
const timestamp = (value) => Number.isSafeInteger(value) && value >= 0 && value <= 8640000000000000;
function validCheck(attempt) {
  return objectOfSize(attempt, 3) && timestamp(attempt.at) && typeof attempt.assisted === "boolean" &&
    Array.isArray(attempt.answers) && attempt.answers.length >= 3 && attempt.answers.length <= 5 &&
    attempt.answers.every((value) => typeof value === "string" && value.length <= 80);
}

export function validateStudy(input, entries = new Map()) {
  if (input === undefined) return freshStudy();
  const invalid = () => { throw Error("پروندهٔ گام‌ها معتبر نیست."); };
  if (!objectOfSize(input, 2) || (input.last !== "" && !entries.has(input.last)) || !input.records ||
      typeof input.records !== "object" || Array.isArray(input.records)) invalid();
  const records = {};
  for (const [key, record] of Object.entries(input.records)) {
    const step = entries.get(key);
    if (!step || !objectOfSize(record, 7)) invalid();
    const { revision, note, assisted, practisedAt, first, latest, count } = record;
    if (typeof revision !== "string" || !/^[a-f0-9]{16}$/.test(revision) ||
        typeof note !== "string" || note.length > studyNoteLimit || typeof assisted !== "boolean" ||
        !timestamp(practisedAt) || !Number.isSafeInteger(count) || count < 0) invalid();
    if (count === 0) {
      if (first !== null || latest !== null) invalid();
    } else if ((!step.guided && step.revision === revision) || !validCheck(first) || !validCheck(latest) ||
               first.answers.length !== latest.answers.length || (first.assisted && !latest.assisted) ||
               (latest.assisted && !assisted) || (step.revision === revision && step.questions !== first.answers.length) ||
               (count === 1 && (first.at !== latest.at || first.assisted !== latest.assisted ||
                 first.answers.some((answer, index) => latest.answers[index] !== answer)))) invalid();
    records[key] = { revision, note, assisted, practisedAt, first, latest, count };
  }
  return { last: input.last, records };
}
