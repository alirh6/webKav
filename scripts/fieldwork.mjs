import { createHash } from "node:crypto";
import { z } from "zod";
import { group, groups } from "../src/reader/ui.js";

const sentence = z.string().trim().min(10);
const question = z.strictObject({
  prompt: sentence,
  answer: z.string().min(1).max(80),
  options: z.array(z.string().trim().min(1).max(80)).min(2).max(4).optional(),
  hint: sentence,
}).refine(({ answer, options }) => options
  ? new Set(options).size === options.length && options.includes(answer)
  : /^-?(0|[1-9][0-9]*)$/.test(answer) && Number.isSafeInteger(Number(answer)) && String(Number(answer)) === answer,
"Invalid answer key");

export const challengeSchema = z.strictObject({
  title: sentence,
  scenario: sentence,
  questions: z.array(question).min(3).max(5),
  explanation: sentence,
  followup: sentence,
  followupAnswer: sentence,
  section: z.string().min(1),
});

const fieldwork = challengeSchema.extend({ lessonId: z.string().regex(/^L-[a-z0-9-]+$/) });

export function compileFieldwork(input, lessons, bodies, draft = false) {
  const units = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  const pending = new Set(groups);
  const compiled = new Map();
  const seen = new Set();
  for (const item of z.array(fieldwork).parse(input)) {
    const lesson = units.get(item.lessonId);
    if (!lesson || !pending.delete(group(lesson)) || seen.has(item.scenario)) {
      throw Error("Unexpected or duplicate chapter challenge: " + item.lessonId);
    }
    seen.add(item.scenario);
    const body = bodies.get(item.lessonId);
    if (draft && !body) continue;
    const sections = body?.sections.flatMap(({ title }, index) => title === item.section ? [index] : []);
    if (sections?.length !== 1) throw Error("Invalid challenge review section: " + item.lessonId);
    if (new Set(item.questions.map(({ prompt }) => prompt)).size !== item.questions.length) {
      throw Error("Repeated question in " + item.lessonId);
    }
    const revision = createHash("sha256").update(JSON.stringify(item)).digest("hex").slice(0, 16);
    compiled.set(item.lessonId, { ...item, revision, sectionIndex: sections[0] });
  }
  if (pending.size && !draft) throw Error("Missing chapter challenges: " + [...pending].join(", "));
  return compiled;
}
