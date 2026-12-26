import { integerText, latinDigits } from "./fieldwork.js";

export const rowStates = {
  known: "معلوم", unknown: "اعلام نشده", absent: "برگه نرسیده", unit: "واحد نامعلوم", conflict: "شاهد ناسازگار",
};
export const decisions = { hold: "توقف تحویل", partial: "تحویل محدود", full: "تحویل کامل" };

export function blankSheet(item) {
  return {
    rows: item.targets.map(() => ({ id: "", refs: "", state: "", value: "" })),
    known: "", winners: "", decision: "", why: "", changed: "",
  };
}

export function expectedSheet(item) {
  const rows = item.targets.map((id) => {
    const sources = item.cards.flatMap((card, index) => card.day === "امروز" && card.id === id ? [{ ...card, ref: index + 1 }] : []);
    const refs = sources.map((card) => card.ref).join(",");
    const amounts = new Set(sources.map(({ amount, unit }) => amount === null ? null : amount * (item.largeUnit === unit ? 1000 : 1)));
    let state = "known";
    if (!sources.length) state = "absent";
    else if (sources.some((card) => !card.unit)) state = "unit";
    else if (amounts.size > 1) state = "conflict";
    else if (amounts.has(null)) state = "unknown";
    return { id, refs, state, value: state === "known" ? String([...amounts][0]) : "" };
  });
  const measured = rows.filter((row) => row.state === "known");
  const choose = item.order === "min" ? Math.min : Math.max;
  const extreme = choose(...measured.map((row) => Number(row.value)));
  const winners = measured.filter((row) => Number(row.value) === extreme).map((row) => row.id).join(",");
  const decision = measured.length === rows.length ? "full" : item.partial && measured.length ? "partial" : "hold";
  return { rows, known: String(measured.length), winners, decision };
}

function sameCodes(actual, expected) {
  const fields = (value) => latinDigits(value).split(/[,،]/).map((code) => code.trim()).sort();
  const values = fields(actual);
  const target = fields(expected);
  return target.length === values.length && values.every((value, index) => value === target[index]);
}

export function compareSheet(item, sheet) {
  const expected = expectedSheet(item);
  const issues = [];
  const seen = new Set();
  for (const [index, row] of sheet.rows.entries()) {
    const id = latinDigits(row.id.trim());
    const target = expected.rows.find((entry) => entry.id === id);
    if (!target || seen.has(id)) {
      issues.push({ kind: !id ? "blank" : target ? "duplicate" : "outside", row: index });
      continue;
    }
    seen.add(id);
    if (!sameCodes(row.refs, target.refs)) issues.push({ kind: "source", row: index });
    if (row.state !== target.state) issues.push({ kind: "state", row: index });
    if (target.state === "known") {
      if (integerText(row.value) !== target.value) issues.push({ kind: "amount", row: index });
    } else if (row.value.trim()) issues.push({ kind: "unexpected-value", row: index });
  }
  if (seen.size !== expected.rows.length) issues.push({ kind: "missing" });
  if (integerText(sheet.known) !== expected.known) issues.push({ kind: "coverage" });
  if (!sameCodes(sheet.winners, expected.winners)) issues.push({ kind: "winners" });
  if (sheet.decision !== expected.decision) issues.push({ kind: "decision" });
  const written = sheet.why.trim() && sheet.changed.trim();
  return { issues, result: issues.length ? "retry" : written ? "ready-for-review" : "needs-reasoning" };
}

export function recordDraft(item, previous, sheet, assisted) {
  const prior = previous?.revision === item.revision ? previous : null;
  return {
    revision: item.revision, draft: sheet, assisted: Boolean(assisted || prior?.assisted),
    first: prior?.first ?? null, latest: prior?.latest ?? null, count: prior?.count ?? 0,
  };
}

export function recordSubmission(item, previous, sheet, assisted, at = Date.now()) {
  const record = recordDraft(item, previous, null, assisted);
  const latest = { sheet, at, assisted: record.assisted };
  return { ...record, first: record.first ?? latest, latest, count: record.count + 1 };
}

export function sheetEvidence(item, record) {
  const check = (attempt) => attempt && ({ ...attempt, ...(item.revision === record.revision
    ? compareSheet(item, attempt.sheet) : { result: "outdated" }) });
  return {
    id: item.id, revision: record.revision, count: record.count,
    first: check(record.first), latest: check(record.latest), review: "not-reviewed",
  };
}

const objectOfSize = (value, size) => value && typeof value === "object" && !Array.isArray(value) && Object.keys(value).length === size;
const field = (value, limit = 80) => typeof value === "string" && value.length <= limit;
const option = (values, value) => field(value) && (!value || Object.hasOwn(values, value));
function validSheet(sheet, expectedLength) {
  if (!objectOfSize(sheet, 6)) return false;
  const { rows, winners, decision, known, why, changed } = sheet;
  return Array.isArray(rows) && rows.length >= 3 && rows.length <= 8 && (!expectedLength || rows.length === expectedLength) &&
    rows.every((row) => objectOfSize(row, 4) && field(row.id) && field(row.refs) && option(rowStates, row.state) && field(row.value)) &&
    field(winners) && field(known) && option(decisions, decision) && field(why, 1200) && field(changed, 1200);
}

function validAttempt(attempt, expectedLength) {
  return objectOfSize(attempt, 3) && Number.isSafeInteger(attempt.at) && attempt.at >= 0 && attempt.at <= 8640000000000000 &&
    typeof attempt.assisted === "boolean" && validSheet(attempt.sheet, expectedLength);
}

function sameSubmission(first, latest) {
  return first.at === latest.at && first.assisted === latest.assisted &&
    Object.entries(first.sheet).every(([key, value]) => key === "rows"
      ? value.every((row, index) => Object.keys(row).every((field) => latest.sheet.rows[index][field] === row[field]))
      : latest.sheet[key] === value);
}

export function validateLedgers(input, cases = new Map()) {
  if (input === undefined) return {};
  const invalid = () => { throw Error("پروندهٔ کارگاه معتبر نیست."); };
  if (!input || typeof input !== "object" || Array.isArray(input)) invalid();
  const output = {};
  for (const [id, record] of Object.entries(input)) {
    const current = cases.get(id);
    if (!current || !objectOfSize(record, 6)) invalid();
    const { revision, first, latest, count, draft, assisted } = record;
    const length = revision === current.revision ? current.targets.length : undefined;
    if (typeof revision !== "string" || !/^[a-f0-9]{16}$/.test(revision) || typeof assisted !== "boolean" ||
        !Number.isSafeInteger(count) || count < 0 || count === Number.MAX_SAFE_INTEGER ||
        (draft !== null && !validSheet(draft, length))) invalid();
    if (count === 0) {
      if (first !== null || latest !== null || !draft) invalid();
    } else if (!validAttempt(first, length) || !validAttempt(latest, first.sheet.rows.length) ||
               (first.assisted && !latest.assisted) || (!assisted && latest.assisted) ||
               (count === 1 && !sameSubmission(first, latest))) invalid();
    output[id] = { revision, first, latest, count, draft, assisted };
  }
  return output;
}
