import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { z } from "zod";
import { challengeSchema } from "./fieldwork.mjs";
import { group, label, num, phases } from "../src/reader/ui.js";
import { roadmapSteps } from "../src/reader/roadmap.js";

const title = z.string().trim().min(5).max(75);
const assignment = z.string().trim().min(30).max(400);
const review = z.strictObject({ id: z.string().regex(/^C-[a-z0-9-]+$/), focus: z.string().trim().min(20).max(170) });
const boundary = z.strictObject({
  title, end: z.string().min(1), task: assignment, check: assignment,
  reviews: z.array(review).min(1).optional(),
});
const text = z.string().trim().min(1);
const primerSchema = z.strictObject({
  title, lead: text,
  sections: z.array(z.strictObject({
    title, body: text, task: assignment, check: assignment,
    checkpoint: z.strictObject({ task: text, answer: text }),
    table: z.strictObject({
      caption: text, columns: z.array(text).min(2), rows: z.array(z.array(text)).min(1),
    }).refine(({ columns, rows }) => rows.every((row) => row.length === columns.length)).optional(),
  })).min(1),
});

function distinct(values, label) {
  if (new Set(values).size !== values.length) throw Error("Repeated " + label);
}

export function compileSteps(book, boundaries, exercises) {
  const { id, sections } = book;
  const headings = sections.map((part) => part.title);
  distinct(headings, "section heading in " + id);
  const rows = z.array(boundary).min(2).parse(boundaries);
  for (const field of ["title", "task", "check"]) distinct(rows.map((row) => row[field]), field + " in " + id);
  const cases = exercises === undefined ? null : z.array(challengeSchema).length(rows.length).parse(exercises);
  let cursor = 0;
  const steps = rows.map(({ end, reviews, ...goal }, index) => {
    const start = cursor;
    const stop = headings.indexOf(end) + 1;
    if (stop <= start || stop - start > 4) throw Error(`Check step ${id}/${index + 1}: ${end}`);
    cursor = stop;
    const challenge = cases?.[index];
    if (challenge) {
      if (challenge.section !== end) throw Error("Mismatched exercise: " + id + "/" + (index + 1));
      distinct(challenge.questions.map((item) => item.prompt), "prompt in " + id);
    }
    const revision = createHash("sha256").update(JSON.stringify([id, goal, sections.slice(start, stop), challenge])).digest("hex").slice(0, 16);
    return {
      ...goal, start, stop, revision, ...(reviews ? { reviews } : {}),
      ...(challenge ? { challenge: { ...challenge, revision, lessonId: id, step: index + 1 } } : {}),
    };
  });
  if (cursor !== sections.length) throw Error("Missing last section of " + id);
  return steps;
}

export function verifyReviews(lesson, steps) {
  const reviews = steps.flatMap((step) => step.reviews ?? []);
  const targets = reviews.map((item) => item.id);
  distinct(targets, "review concept in " + lesson.id);
  distinct(reviews.map((item) => item.focus), "review goal in " + lesson.id);
  for (const id of targets) if (!lesson.conceptIds?.includes(id)) throw Error("Unexpected review: " + id);
  for (const id of lesson.conceptIds ?? []) if (!targets.includes(id)) throw Error("Missing review: " + id);
}

const json = async (path) => JSON.parse((await readFile(path, "utf8")).replace(/^\uFEFF/, ""));
const files = async (directory) => (await readdir(directory)).filter((name) => name.endsWith(".json")).sort();

export async function loadStudySteps(lessons, bodies, draft = false) {
  const primer = { id: "primer", ...primerSchema.parse(await json("content/foundation/primer.json")) };
  const rows = new Map([[primer.id, primer.sections.map(({ title, task, check }) => ({ title, task, check, end: title }))]]);
  const known = new Set(lessons.map(({ id }) => id));
  for (const file of await files("content/steps")) {
    for (const [id, entries] of Object.entries(await json("content/steps/" + file))) {
      if (!known.has(id) || rows.has(id)) throw Error("Unexpected step plan: " + id);
      rows.set(id, entries);
    }
  }
  const exercises = new Map();
  for (const file of await files("content/step-cases")) {
    const id = file.slice(0, -5);
    if (!rows.has(id)) throw Error("Unexpected exercise file: " + id);
    exercises.set(id, await json("content/step-cases/" + file));
  }
  const plan = new Map();
  for (const lesson of [primer, ...lessons]) {
    const { id } = lesson;
    const book = id === primer.id ? primer : bodies.get(id);
    if (draft && (!book || !rows.has(id))) continue;
    if (!book || !rows.has(id)) throw Error("Missing text or study steps for " + id);
    const guided = id === primer.id || group(lesson) === 0 || ["L-js-values", "L-js-control-flow", "L-js-functions"].includes(id);
    if (!draft && guided && !exercises.has(id)) throw Error("Missing step exercises: " + id);
    try {
      const steps = compileSteps(book, rows.get(id), exercises.get(id));
      if ((!draft && guided) || steps.some((step) => step.reviews)) verifyReviews(lesson, steps);
      plan.set(id, steps);
    } catch (error) {
      throw Error(`Invalid study steps for ${id}: ${error.message}`, { cause: error });
    }
  }
  const all = [...plan.values()].flat();
  distinct(all.map((step) => step.task), "step assignment");
  distinct(all.map((step) => step.check), "step criterion");
  distinct(all.filter((step) => step.challenge).map((step) => step.challenge.scenario), "step case");
  return { primer, plan };
}

export function stepMetadata(steps = []) {
  return steps.map(({ title, revision, challenge }) => ({
    title, revision, guided: Boolean(challenge), ...(challenge ? { questions: challenge.questions.length } : {}),
  }));
}

export function studyGuide(lessons, primer, plan) {
  const entries = [...plan.values()].flat();
  const chapters = roadmapSteps.map(({ phase }) => phases[phase][0]);
  const output = [
    "# راهنمای گام‌به‌گام مهندسی استخراج داده",
    "",
    `از پیش‌درآمد کاغذی تا دفاع نهایی: ${num(chapters.length)} فصل، ${num(lessons.length)} درس و ${num(entries.length)} گام با احتساب پیش‌درآمد. ${num(entries.filter((step) => step.challenge).length)} گام علاوه بر تکلیف، تمرین با بازخورد خودکار دارند.`,
    "",
    "در سایت «گام‌های دوره» را باز کن. نشانی هر گام را می‌توانی به‌جای قسمت پس از علامت # در نشانی سایت محلی بگذاری. شمارهٔ بخش‌ها در این سند از یک شروع می‌شود. هر تکلیف را پیش از دیدن معیار بساز. در پایان هر درس مسئلهٔ انتقال آن درس را هم روی ورودی متفاوت حل کن. ثبت کار، درستی چند پاسخ یا اجرای راه‌حل مرجع، تأیید مستقل مهارت نیست.",
    "",
    "[شروع بدون نصب](zero-start.txt) · [فصل اول برای چاپ](first-chapter.txt) · [فاصله تا تسلط](mastery-audit.md) · [سطوح مهارت](mastery-rubric.md)",
    "",
    ...chapters.map((chapter, index) => `- [${num(index + 1)}. ${chapter}](#stage-${index + 1})`),
    "",
  ];
  function append(lesson, heading) {
    const steps = plan.get(lesson.id);
    const prerequisites = (lesson.prerequisiteLessonIds || []).map((id) => `[${lessons.find((item) => item.id === id).titleFa}](#${id})`);
    output.push(`<a id="${lesson.id}"></a>`, "", `### ${heading}`, "", "پیش‌نیاز: " + (prerequisites.join("، ") || "ندارد") + " · " + (steps[0].challenge ? "با بازخورد مرحله‌ای" : "تکلیف با معیار خودسنجی"), "");
    for (const [index, step] of steps.entries()) {
      const range = step.start + 1 === step.stop ? num(step.stop) : num(step.start + 1) + " تا " + num(step.stop);
      output.push(`**${num(index + 1)}. ${step.title}** · بخش ${range} · ` + "\`#step/" + lesson.id + "/" + (index + 1) + "\`", "", "- کار: " + step.task, "- معیار: " + step.check);
      for (const { id, focus } of step.reviews ?? []) output.push("- کاربرگ: " + focus + " `#lesson/" + lesson.id + "/" + id + "`");
      output.push("");
    }
  }
  append(primer, "پیش‌درآمد · " + primer.title);
  for (const [index, stage] of roadmapSteps.entries()) {
    output.push(`<a id="stage-${index + 1}"></a>`, "", `## ${label(stage.phase)} · ${chapters[index]}`, "", "محصول فصل: " + stage.artifact, "", "شرط بازبینی: " + stage.check, "");
    output.push("**تکلیف مستقل فصل:** " + stage.delivery.trial, "", "**شرط تازه:** " + stage.delivery.change, "",
      "**مانع تحویل:** " + stage.delivery.reject, "", "**سؤال بازبین:** " + stage.delivery.defense, "");
    if (stage.phase === 0) output.push("[صورت آزمون اتاق مطالعه](../../fixtures/assessment/first-v1/brief.md) · [کاربرگ ثبت شاهد](../../fixtures/assessment/first-v1/worksheet.md) · [داوری](../../fixtures/assessment/first-v1/rubric.md) · [سفارش برچسب](../../fixtures/assessment/first-v1/labels.md)", "");
    for (const lesson of lessons.filter((item) => group(item) === stage.phase)) {
      append(lesson, `درس ${num(lessons.indexOf(lesson) + 1)} · ${lesson.titleFa}`);
    }
  }
  return output.join("\n");
}

function paperStep(notes, key, header, sections, step) {
  notes.push(header, "");
  key.push(header, "");
  for (const part of sections) {
    if (part.title !== step.title) notes.push(part.title);
    notes.push(part.body, "");
    if (part.code) notes.push("نمونهٔ همین بخش:", part.code, "");
    if (part.output !== undefined) {
      notes.push("پیش از دیدن نتیجه، انتظار خودت را یادداشت کن.", "");
      key.push("نتیجهٔ نمونه · " + part.title, part.output, "");
    }
    if (part.table) {
      notes.push(part.table.caption);
      for (const row of part.table.rows) notes.push(row.map((cell, column) => part.table.columns[column] + ": " + cell).join(" | "));
      notes.push("");
    }
    if (part.checkpoint) {
      notes.push("مکث: " + part.checkpoint.task, "");
      key.push("مکث · " + part.title + ": " + part.checkpoint.answer, "");
    }
  }
  notes.push("کار تو: " + step.task, "");
  key.push("معیار: " + step.check, "");
  const { challenge } = step;
  if (!challenge) return;
  notes.push(challenge.title, challenge.scenario);
  for (const [index, question] of challenge.questions.entries()) {
    notes.push(num(index + 1) + ". " + question.prompt + (question.options ? " («" + question.options.join("» یا «") + "»)" : ""));
  }
  notes.push("تغییر شرط: " + challenge.followup, "");
  key.push("پاسخ‌های تمرین: " + challenge.questions.map((question) => question.answer).join("، "), challenge.explanation, "تغییر شرط: " + challenge.followupAnswer, "");
}

export function paperGuide(primer, steps) {
  const notes = ["وب‌کاو | " + primer.title, "", primer.lead, "", "اول کارها را روی کاغذ انجام بده. پاسخ‌های همین گام‌ها در انتهای این نوشته هستند.", ""];
  const key = ["پاسخ‌ها و روش برگشت", ""];
  for (const [index, part] of primer.sections.entries()) {
    paperStep(notes, key, num(index + 1) + ". " + part.title, [part], steps[index]);
  }
  return [...notes, ...key, "گام بعد: تحلیل مسئله و منبع مجاز، در فصل اول وب‌کاو. برای خواندن بدون سایت، فایل first-chapter.txt را کنار این فایل باز کن.", ""].join("\n");
}

export function firstChapterGuide(lessons, bodies, plan, clinics) {
  const first = lessons.filter((lesson) => group(lesson) === 0);
  if (!first.every(({ id }) => plan.get(id)?.every((step) => step.challenge) && bodies.has(id) && clinics.has(id))) return null;
  const notes = [
    "وب‌کاو | دفتر کار فصل اول: از سؤال روی کاغذ تا بازسازی اجرای برنامه", "",
    "اگر خواندن جدول یا عدد همراه واحد تازه است، اول zero-start.txt را بخوان. برای خواندن این دفتر نیازی به باز کردن سایت یا نصب برنامه نیست.",
    "هر بار فقط یک گام. شمارهٔ درس و گام، پیش‌بینی، مشاهده، اختلاف و اصلاح را روی برگه بگذار. راه‌حل‌ها پس از آخرین درس هستند. اگر کمک گرفتی، همان جا بنویس چه کمکی.",
    "در درس مشاهدهٔ صفحه، اگر سایت در دسترس نیست از کارت‌های تمرین و جدول شش مشاهده استفاده کن. در درس فایل و ثبت نسخه، اول روی کاغذ تمرین کن. تا اجرای شخصی، روی برگه بنویس «اجرا نشده».",
    "خط‌های نمونه لزوماً فرمان نیستند. تنها دستورهایی را که درس برای محیط و پوشهٔ آزمایشی خودت توضیح داده، با اجازه اجرا کن. نتیجهٔ نمونه و علامت‌های دور متن را وارد نکن. برای راه‌اندازی خود دوره، فایل Start-Here.txt در پوشهٔ اصلی را بخوان.", "",
    ...first.map(({ titleFa }, index) => num(index + 1) + ". " + titleFa), "",
  ];
  const key = ["پاسخ‌نامهٔ فصل اول", "", "قبل از خواندن این قسمت، پیش‌بینی و اولین پاسخ خود را نگه دار. در هر اختلاف بنویس کدام شاهد تصمیمت را عوض کرد.", ""];
  for (const [ordinal, lesson] of first.entries()) {
    const book = bodies.get(lesson.id);
    const clinic = clinics.get(lesson.id);
    const heading = "درس " + num(ordinal + 1) + " · " + lesson.titleFa + " · " + lesson.id;
    notes.push(heading, "", book.lead, "", "از حافظه: " + clinic.readiness, "");
    key.push(heading, "", "راه مرور: " + clinic.recall, "");
    for (const [index, step] of plan.get(lesson.id).entries()) {
      const header = "درس " + num(ordinal + 1) + "، گام " + num(index + 1) + " · " + step.title;
      paperStep(notes, key, header, book.sections.slice(step.start, step.stop), step);
    }
    notes.push("عیب‌یابی · " + clinic.title, clinic.case, "", "کار مستقل", book.exercise, "", "مسئلهٔ تازه", clinic.transfer, "",
      "سنجش: " + book.quiz.question, ...book.quiz.options.map((option, index) => num(index + 1) + ". " + option), "",
      "واژه‌های همین درس", ...book.terms.map(([term, definition]) => term + ": " + definition), "");
    key.push("عیب‌یابی · " + clinic.title, clinic.walkthrough, "", "راهنمای کار مستقل", book.hint, "پاسخ پیشنهادی", book.solution, "",
      "معیار مسئلهٔ تازه", ...clinic.criteria, "", "سنجش: گزینهٔ " + num(book.quiz.answer + 1) + " · " + book.quiz.why, "");
  }
  notes.push("تحویل فصل اول", "در پوشهٔ اصلی، از fixtures وارد assessment و سپس first-v1 شو. اول brief.md و worksheet.md را مثل یک نوشتهٔ ساده بخوان. بدون مرورگر از paper.md کمک بگیر و شاهدهای آماده را از مشاهدهٔ شخصی جدا نگه دار. در نوبت بعد، labels.md و پس از تصمیم اولیه، change.md را بخوان. تا پایان تلاش خودت کلیدهای answer.md و labels-key.md را باز نکن.", "");
  return [...notes, ...key, "پایان دفتر کار · پاسخ‌نامه شاهد اجرای شخصی یا داوری مستقل نیست.", ""].join("\n");
}
