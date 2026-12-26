import { readdir, readFile, writeFile } from "node:fs/promises";
import { z } from "zod";

const sentence = z.string().trim().min(12);
const drill = z.object({
  id: z.string(),
  explain: sentence,
  task: sentence,
  solution: sentence,
  check: sentence,
});
export async function loadDrills(concepts, draft) {
  const valid = new Set(concepts.map((c) => c.id)),
    collected = new Map(),
    tasks = new Set();
  for (const name of await readdir("content/drills")) {
    if (!name.endsWith(".json")) continue;
    const content = await readFile(`content/drills/${name}`, "utf8");
    let list;
    try {
      list = z.array(drill).parse(JSON.parse(content.replace(/^\uFEFF/, "")));
    } catch (e) {
      if (draft) continue;
      throw Error(`${name}: ${e.message.slice(0, 400)}`);
    }
    for (const item of list) {
      if (!valid.has(item.id) || collected.has(item.id) || tasks.has(item.task))
        throw Error(`Invalid or duplicate drill ${item.id}`);
      collected.set(item.id, item);
      tasks.add(item.task);
    }
  }
  if (!draft && collected.size !== valid.size)
    throw Error(
      `Drills missing: ${[...valid].filter((id) => !collected.has(id)).join(", ")}`,
    );
  return collected;
}

const clinicSchema = z.object({
  id: z.string().regex(/^L-[a-z0-9-]+$/),
  readiness: sentence,
  recall: sentence,
  title: z.string().trim().min(1),
  case: sentence,
  walkthrough: sentence,
  transfer: sentence,
  criteria: z.array(sentence).length(3),
  source: z.url({ protocol: /^https$/ }).refine((value) => {
    const parsed = new URL(value);
    return !parsed.username && !parsed.password;
  }),
}).strict();

export function recallTarget(clinic, previous) {
  const mentions = [...clinic.recall.matchAll(/\x60(L-[a-z0-9-]+)\x60/g)];
  if (clinic.id === "L-orientation" && !previous.size && !mentions.length) return null;
  const lessonId = mentions[0]?.[1];
  const source = previous.get(lessonId);
  if (mentions.length !== 1 || !source) throw Error("Expected one earlier lesson in " + clinic.id);
  const matches = source.sections.flatMap(({ title }, index) => clinic.recall.includes(title) ? [index] : []);
  if (matches.length !== 1) throw Error("Expected one matching review section in " + clinic.id + " -> " + lessonId);
  return { lessonId, index: matches[0] };
}

export async function loadClinics(lessons, draft) {
  const pending = new Set(lessons.map((lesson) => lesson.id));
  const clinics = new Map();
  const incidents = new Set();
  for (const file of await readdir("content/clinics")) {
    if (!file.endsWith(".json")) continue;
    const raw = await readFile(`content/clinics/${file}`, "utf8");
    const parsed = z.array(clinicSchema).safeParse(JSON.parse(raw.replace(/^﻿/, "")));
    if (!parsed.success) throw Error(`${file}: ${JSON.stringify(parsed.error.issues.slice(0, 3))}`);
    for (const clinic of parsed.data) {
      if (!pending.delete(clinic.id) || incidents.has(clinic.case) || new Set(clinic.criteria).size !== 3)
        throw Error(`Unknown or repeated clinic in ${file}: ${clinic.id}`);
      clinics.set(clinic.id, clinic);
      incidents.add(clinic.case);
    }
  }
  if (!draft && pending.size) throw Error(`Clinics missing: ${[...pending].join(", ")}`);
  return clinics;
}

export const labMap = {
  "HTML-001": "L-cheerio-select",
  "HTML-002": "L-cheerio-structure",
  "HTML-003": "L-cheerio-quality",
  "PAGE-001": "L-http-pages",
  "PAGE-002": "L-http-pages",
  "BROWSER-001": "L-pw-locators",
  "BROWSER-002": "L-pw-network",
  "BROWSER-003": "L-pw-interaction",
  "BROWSER-004": "L-pw-interaction",
  "BROWSER-005": "L-pw-storage",
  "API-001": "L-http-api",
  "API-002": "L-http-output",
  "FILE-001": "L-pw-interaction",
  "TEXT-001": "L-documents-text",
  "DATA-001": "L-data-model",
  "DATA-002": "L-data-pipeline",
  "DRIFT-001": "L-documents-change",
  "HTTP-001": "L-http-message",
  "HTTP-002": "L-http-session",
  "FAULT-001": "L-http-capacity",
  "FAULT-002": "L-http-client",
  "FAULT-003": "L-http-body",
  "FAULT-004": "L-http-tests",
  "FAULT-005": "L-http-policy",
  "FAULT-006": "L-reliability-policy",
  "SESSION-001": "L-pw-storage",
  "PROCESS-001": "L-reliability-recovery",
};

export async function writeCoverage(data, bodies, drills, metrics, bindings, fieldwork) {
  const byConcept = new Map(
    bindings.map((b) => [b.conceptId, b.requirementId]),
  );
  const rows = data.lessons.map((lesson, i) => {
    const b = bodies.get(lesson.id);
    const concepts = lesson.conceptIds.map((id) =>
      data.concepts.find((c) => c.id === id),
    );
    const mapping = concepts.map((c) => ({
      id: c.id,
      title: c.titleFa,
      requirement: byConcept.get(c.id) || "supplement",
      exercise: c.exerciseId,
      assessment: c.assessmentId,
      practiceCase: b.assessments.find((card) => card.id === c.id),
      level: c.masteryLevel,
      projects: c.projectIds,
      prerequisites: c.prerequisites,
      success: drills.get(c.id).check,
    }));
    return {
      number: i + 1,
      id: lesson.id,
      title: lesson.titleFa,
      pre: lesson.prerequisiteLessonIds,
      preparation: b.preparation,
      question: b.lead,
      readiness: b.clinic.readiness,
      review: b.clinic.review,
      chapterChallenge: fieldwork.get(lesson.id)?.title,
      caseStudy: b.clinic.title,
      transfer: b.clinic.transfer,
      transferCriteria: b.clinic.criteria,
      checkpoints: b.sections.filter((section) => section.checkpoint).map((section) => section.checkpoint.task),
      sections: b.sections.map((s) => s.title),
      exampleFiles: b.sections.filter((s) => s.file).map((s) => s.file),
      exercise: b.exercise,
      quiz: b.quiz.question,
      concepts: mapping,
      labIds: Object.keys(labMap).filter((key) => labMap[key] === lesson.id),
      references: b.references.map(({ id, section }) => ({ id, section })),
      sources: b.sources,
      metrics: metrics[i],
    };
  });
  const body = [
    `# برنامهٔ اجرایی و مسیر تمرین ${data.lessons.length.toLocaleString("fa-IR")} درس وب‌کاو`,
    "این سند از محتوای تألیفی و شناسه‌های مرجع ساخته می‌شود. هر مدخل را به‌ترتیب شماره بخوانید. ابتدا به پرسش پاسخ اولیه بدهید، بخش‌ها را به‌ترتیب بخوانید، مثال را پیش‌بینی و اجرا کنید و پس از تمرین، نمونهٔ تغییریافته را بدون مراجعه به پاسخ حل کنید. سطح کنار هر مفهوم هدف نهایی طرح است، نه شرط ورود. سطح شروع برای درس نخست آشنایی صفر و برای بقیه توانایی انجام تکالیف پیش‌نیاز است.",
    "هر سطر مفهوم با توضیح و تکلیف مخصوص همان مفهوم در بخش «تمرین‌های موضوعی» سایت متناظر است. بخش «سنجش عملی هر مفهوم» ورودی مستقل، تکلیف، خروجی تحویلی، سه معیار قابل‌بررسی، خطای تعیین‌کننده و کاربرگ محلی دارد. شناسهٔ نسخه برای تشخیص تغییر محتوای مسئله است، نه گواه هویت یا مهارت. برای احراز مستقل باید صورت‌مسئلهٔ تازه، سابقهٔ اجرا و دفاع تصمیم‌ها هم بررسی شود. این ماتریس شاهد اتصال است نه داوری علمی یا ارتقای وضعیت طرح‌های قبلی. برای بازتولید از `npm run build:site` استفاده کنید.",
    ...rows.map(
      (r) =>
        `## ${r.number}. ${r.title} — ${r.id}\n\n${r.question}\n\nپیش‌سنجی: ${r.readiness}\n\nپیش‌نیاز: ${r.pre.join("، ") || "ندارد"}\n\n${r.preparation.map((step) => `- ${step.recommended ? "مرور پیشنهادی" : "مهارت ورودی"}: ${step.title} (${step.id})؛ ${step.reason}`).join("\n")}\n\n${r.sections.map((s, n) => `${n + 1}. ${s}`).join("\n")}\n\nفایل‌های خودآزما: ${r.exampleFiles.join("، ") || "فعالیت دستی؛ به دستورهای خود درس مراجعه کنید."}\n\nپروندهٔ عیب‌یابی: ${r.caseStudy}\n\nتمرین انتقال: ${r.transfer}\n\nمعیارهای بازبینی:\n${r.transferCriteria.map((criterion) => `- ${criterion}`).join("\n")}\n\nتکلیف: ${r.exercise}\n\nسنجش: ${r.quiz}\n\n${r.chapterChallenge ? "تمرین فصل با بازخورد: " + r.chapterChallenge + "\n\n" : ""}${r.labIds.length ? "آزمایشگاه: " + r.labIds.join("، ") + "\n\n" : ""}${r.concepts.map((c) => `- ${c.title} (${c.id}، ${c.level}، ${c.exercise}، ${c.assessment}): ${c.success} — تحویل سنجش مستقل: ${c.practiceCase.artifact} — کاربرد در طرح: ${c.projects.join("، ") || "پایه"}`).join("\n")}`,
    ),
  ];
  await writeFile(
    "docs/curriculum/reader-course-map.md",
    body.join("\n\n") + "\n",
  );
  await writeFile(
    "reports/generated/coverage.json",
    JSON.stringify(rows, null, 2),
  );
}
