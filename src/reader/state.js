import { validateLedgers } from "./ledger.js";
import { freshStudy, validateStudy } from "./study-state.js";

const key = "webkav/1";
export const fresh = () => ({
  version: 1,
  dark: false,
  size: 18,
  space: 2,
  studio: false,
  marks: [],
  read: [],
  done: [],
  notes: {},
  attempts: {},
  fieldwork: {},
  study: freshStudy(),
  ledgers: {},
  review: {},
  last: "",
});
export const normalize = (s) =>
  s
    .replaceAll("ي", "ی")
    .replaceAll("ك", "ک")
    .replace(/[\u200c\s]+/g, " ")
    .trim()
    .toLowerCase();
export const evidenceLimit = 1200;
export function validate(input, ids, caseIds = new Set(), fieldworkIds = new Set(), stepEntries, ledgerEntries) {
  const error = () => {
    throw Error("پرونده معتبر نیست یا به نسخهٔ دیگری تعلق دارد.");
  };
  if (input?.version !== 1) error();
  const obj = fresh();
  const isId = (id) => typeof id === "string" && ids.has(id);
  for (const k of ["dark", "studio"]) {
    if (typeof input[k] !== "boolean") error();
    obj[k] = input[k];
  }
  if (
    ![16, 18, 20, 22, 24].includes(input.size) ||
    ![1.8, 2, 2.3].includes(input.space)
  )
    error();
  obj.size = input.size;
  obj.space = input.space;
  if (input.last !== "" && !isId(input.last)) error();
  obj.last = input.last;
  for (const k of ["marks", "read", "done"]) {
    if (
      !Array.isArray(input[k]) ||
      input[k].length > ids.size ||
      !input[k].every(isId)
    )
      error();
    obj[k] = [...new Set(input[k])];
  }
  for (const k of ["notes", "review"]) {
    if (!input[k] || typeof input[k] !== "object" || Array.isArray(input[k]))
      error();
    for (const [id, v] of Object.entries(input[k])) {
      if (!isId(id)) error();
      if (k === "notes") {
        if (typeof v !== "string" || v.length > 8000) error();
        obj.notes[id] = v;
      } else {
        if (
          !Number.isSafeInteger(v?.due) ||
          v.due < 0 ||
          v.due > 8640000000000000 ||
          !Number.isInteger(v.step) ||
          v.step < 0 ||
          v.step > 4
        )
          error();
        obj.review[id] = { due: v.due, step: v.step };
      }
    }
  }
  if (input.attempts !== undefined) {
    if (!input.attempts || typeof input.attempts !== "object" || Array.isArray(input.attempts)) error();
    for (const [id, record] of Object.entries(input.attempts)) {
      if (!caseIds.has(id) || !record || typeof record !== "object" || Array.isArray(record)) error();
      const { revision, evidence, checks, critical } = record;
      if (Object.keys(record).length !== 4 || typeof revision !== "string" || !/^[0-9a-f]{16}$/.test(revision) ||
          typeof evidence !== "string" || evidence.length > evidenceLimit ||
          !Array.isArray(checks) || checks.length !== 3 || !checks.every((check) => typeof check === "boolean") ||
          !["unknown", "absent", "present"].includes(critical)) error();
      obj.attempts[id] = { revision, evidence, checks: [...checks], critical };
    }
  }
  if (input.fieldwork !== undefined) {
    if (!input.fieldwork || typeof input.fieldwork !== "object" || Array.isArray(input.fieldwork)) error();
    for (const [id, work] of Object.entries(input.fieldwork)) {
      if (!isId(id) || !fieldworkIds.has(id) || !work || typeof work !== "object" || Array.isArray(work)) error();
      const { revision, answers } = work;
      if (Object.keys(work).length !== 2 || typeof revision !== "string" || !/^[0-9a-f]{16}$/.test(revision) ||
          !Array.isArray(answers) || answers.length < 3 || answers.length > 5 ||
          !answers.every((value) => typeof value === "string" && value.length <= 80)) error();
      obj.fieldwork[id] = { revision, answers: [...answers] };
    }
  }
  obj.study = validateStudy(input.study, stepEntries);
  obj.ledgers = validateLedgers(input.ledgers, ledgerEntries);
  return obj;
}
export function load(ids, caseIds, fieldworkIds, stepEntries, ledgerEntries) {
  const serialized = localStorage.getItem(key);
  return serialized ? validate(JSON.parse(serialized), ids, caseIds, fieldworkIds, stepEntries, ledgerEntries) : fresh();
}
export function save(obj) {
  localStorage.setItem(key, JSON.stringify(obj));
}
export function grade(obj, id, correct, now = Date.now()) {
  const prior = obj.review[id];
  if (!correct) {
    obj.review[id] = { step: 0, due: now };
    return;
  }
  if (prior?.due > now) return;
  const step = Math.min(4, (prior?.step ?? 0) + 1);
  obj.review[id] = { step, due: now + [0, 1, 3, 7, 21][step] * 86400000 };
}
