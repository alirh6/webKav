import { describe, expect, test } from "vitest";
import { fresh, validate } from "../src/reader/state.js";
import { studyIndex, studyRecord, studyStatus, stepReport, nextStudyKey, recordStepCheck } from "../src/reader/study-state.js";
import { fieldworkSection } from "../src/reader/fieldwork.js";

const revision = "1234567890abcdef";
const intro = { title: "شروع", revision, guided: true, questions: 3 };
const lesson = { title: "درس", revision, guided: false };
const entries = studyIndex({ primer: { id: "primer", steps: [intro] }, lessons: [{ id: "L-example", steps: [lesson] }] });
const key = "primer/1";
const question = { prompt: "عدد را وارد کن", answer: "0", hint: "با واحد بخوان." };
const step = { ...intro, task: "یک عدد بنویس", check: "مقدار معلوم را بشمار", challenge: {
  lessonId: "primer", revision, step: 1, title: "کدام عدد؟", section: "مقدار", scenario: "برگه را بخوان",
  questions: [question, { ...question, answer: "4" }, { ...question, answer: "5" }],
  explanation: "پاسخ نمونه", followup: "اگر عوض شود؟", followupAnswer: "تفاوت را پیدا کن.",
} };
const restore = (object) => validate(object, new Set(["L-example"]), new Set(), new Set(), entries);
const attempt = (record, answers, now = 123) => recordStepCheck(step, record, answers, now);

describe("Study path evidence is not a mastery score", () => {
  test("legacy backups remain usable; a step does not mark a lesson or award a level", () => {
    const previous = fresh();
    delete previous.study;
    const saved = restore(previous);
    expect(saved.study).toEqual({ last: "", records: {} });
    expect(nextStudyKey(entries, saved.study)).toBe(key);
    saved.study.last = key;
    const record = attempt(studyRecord(intro), ["۰", "۴", "٥"]);
    saved.study.records[key] = record;
    expect(studyStatus(intro, record)).toBe("attempted");
    expect(nextStudyKey(entries, saved.study)).toBe(key);
    record.practisedAt = 200;
    expect(nextStudyKey(entries, saved.study)).toBe("L-example/1");
    expect(restore(JSON.parse(JSON.stringify(saved)))).toEqual(saved);
    expect(saved.read).toEqual([]);
    expect(saved.done).toEqual([]);
    const report = stepReport(key, step, record);
    expect(report.review).toBe("not-reviewed");
    expect(report.result).toBe("complete");
    expect(report).not.toHaveProperty("mastery");
    expect(report).not.toHaveProperty("challenge");
    expect(report.questions).toEqual(step.challenge.questions.map(({ prompt }) => prompt));
    expect(report.scenario).toBe(step.challenge.scenario);
    expect(report.changedCondition).toBe(step.challenge.followup);
    expect(report.criterion).toBeUndefined();
    expect(JSON.stringify(report)).not.toContain(step.challenge.explanation);
    expect(stepReport(key, step, { ...record, assisted: true }).criterion).toBe(step.check);
  });

  test("keeps the first check apart from the latest one and invalidates revised exercises", () => {
    const original = attempt(studyRecord(intro), ["۹", "۴", "۵"]);
    const improved = attempt({ ...original, assisted: true, practisedAt: 99 }, ["۰", "۴", "۵"], 250);
    expect(improved.first).toEqual({ answers: ["۹", "۴", "۵"], at: 123, assisted: false });
    expect(improved.latest).toEqual({ answers: ["۰", "۴", "۵"], at: 250, assisted: true });
    expect(improved.practisedAt).toBe(0);
    expect(improved.count).toBe(2);
    expect(stepReport(key, step, improved).firstResult).toBe("retry");
    const changed = { ...step, revision: "0".repeat(16) };
    expect(studyStatus(changed, improved)).toBe("outdated");
    expect(studyRecord(changed, improved)).toEqual(studyRecord(changed));
    expect(stepReport(key, changed, improved).result).toBe("outdated");
    expect(fieldworkSection(step.challenge, { revision, answers: ["9", "4", "5"] })).toContain('#step/primer/1/text');
  });

  test("records an unfinished note and paper exercise without fabricating a check", () => {
    const record = { ...studyRecord(lesson), note: "۰ عدد است، نه یک خانهٔ خالی" };
    expect(studyStatus(lesson, record)).toBe("draft");
    record.practisedAt = 1400;
    expect(studyStatus(lesson, record)).toBe("practised");
    expect(stepReport("L-example/1", lesson, record).result).toBe("not-graded");
    const saved = fresh();
    saved.study.last = "L-example/1";
    saved.study.records[saved.study.last] = record;
    expect(restore(saved)).toEqual(saved);
    expect(nextStudyKey(entries, saved.study)).toBe(key);
  });

  test.each([
    ["unknown last", (study) => { study.last = "primer/0"; }],
    ["unknown key", (study) => { study.records["L-example/99"] = study.records[key]; }],
    ["oversized note", (study) => { study.records[key].note = "x".repeat(1201); }],
    ["forged score", (study) => { study.records[key].score = true; }],
    ["malformed revision", (study) => { study.records[key].revision = 1; }],
    ["negative attempts", (study) => { study.records[key].count = -1; }],
    ["incorrect check shape", (study) => { study.records[key].first.answers = [false]; }],
    ["valid array with wrong count", (study) => { study.records[key].first.answers.push("4"); }],
    ["extra field", (study) => { study.records[key].latest.level = "L5"; }],
    ["ungraded step with submitted quiz", (study) => { study.records["L-example/1"] = study.records[key]; }],
    ["negative date", (study) => { study.records[key].practisedAt = -200; }],
    ["assistance flag", (study) => { study.records[key].assisted = 0; }],
    ["bad map", (study) => { study.records = []; }],
  ])("rejects %s", (description, change) => {
    const saved = fresh();
    saved.study.records[key] = attempt(studyRecord(intro), ["۰", "۴", "۵"]);
    change(saved.study);
    expect(() => restore(saved)).toThrow();
  });
});
