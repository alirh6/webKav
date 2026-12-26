import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { z } from "zod";

const sentence = z.string().trim().min(15);
const caseSchema = z.strictObject({
  id: z.string().regex(/^C-[a-z0-9-]+-\d+$/),
  input: sentence,
  task: sentence,
  artifact: sentence,
  criteria: z.array(sentence).length(3).refine((items) => new Set(items).size === 3),
  stop: sentence,
  source: z.url({ protocol: /^https$/ }).refine((value) => {
    const parsed = new URL(value);
    return !parsed.username && !parsed.password;
  }),
});

export function validateCases(items) {
  const cards = new Map();
  const inputs = new Set();
  const tasks = new Set();
  for (const item of items) {
    const result = caseSchema.safeParse(item);
    if (!result.success) throw Error(`Invalid case ${item?.id}: ${JSON.stringify(result.error.issues.slice(0, 3))}`);
    const card = result.data;
    if (cards.has(card.id) || inputs.has(card.input) || tasks.has(card.task))
      throw Error(`Duplicate assessment id, task or input: ${card.id}`);
    cards.set(card.id, card);
    inputs.add(card.input);
    tasks.add(card.task);
  }
  return cards;
}

export async function loadAssessmentCases() {
  const directory = resolve(import.meta.dirname, "../content/assessments");
  const items = [];
  for (const file of (await readdir(directory)).sort()) {
    if (!file.endsWith(".json")) continue;
    const raw = await readFile(resolve(directory, file), "utf8");
    const records = JSON.parse(raw.replace(/^\uFEFF/, ""));
    if (!Array.isArray(records) || !records.length) throw Error(`Expected assessment cases in ${file}`);
    items.push(...records);
  }
  return validateCases(items);
}

export function caseReference(card) {
  const revision = createHash("sha256").update(JSON.stringify(card)).digest("hex").slice(0, 16);
  return { revision, source: card.source };
}

export function verifyAssessmentCases(cards, assessments) {
  const unused = new Set(cards.keys());
  for (const { conceptId, practiceCase } of assessments) {
    if (!unused.delete(conceptId)) throw Error(`Missing case or repeated concept: ${conceptId}`);
    const expected = caseReference(cards.get(conceptId));
    if (practiceCase?.revision !== expected.revision || practiceCase.source !== expected.source)
      throw Error(`Outdated case: ${conceptId}. Run npm run generate:curriculum.`);
  }
  if (unused.size) throw Error(`Unmapped cases: ${[...unused].join(", ")}`);
}

export function caseContract(card, foundation, task) {
  return {
    inputSpec: foundation?.inputSpec ?? card.input,
    taskSpec: foundation ? task : card.task,
    expectedArtifact: foundation?.expectedArtifact ?? card.artifact,
    masteryCriteria: foundation?.criteria ?? card.criteria,
    rubric: foundation?.rubric ?? card.criteria.map((criterion, index) => ({ criterion, weight: [40, 35, 25][index] })),
    criticalFailures: [card.stop, "استفادهٔ بدون مجوز از منبع خارجی", "اعلام نتیجهٔ اجرا‌نشده به‌عنوان موفق", "پنهان‌کردن شکست مؤثر در نتیجه"],
  };
}
