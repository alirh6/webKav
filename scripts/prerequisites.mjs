import { readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { z } from "zod";

const conceptId = z.string().regex(/^C-[a-z0-9-]+-\d+$/);
const edge = z.strictObject({
  from: conceptId,
  to: z.array(conceptId).min(1),
  reason: z.string().trim().min(45),
  recommended: z.boolean().optional(),
});
const lessonMap = z.strictObject({
  id: z.string().regex(/^L-[a-z0-9-]+$/),
  edges: z.array(edge).min(1),
});

export async function loadPrerequisiteMaps() {
  const directory = resolve(import.meta.dirname, "../content/prerequisites");
  const maps = new Map();
  for (const file of (await readdir(directory)).sort()) {
    if (!file.endsWith(".json")) continue;
    const raw = await readFile(resolve(directory, file), "utf8");
    const records = z.array(lessonMap).min(1).parse(JSON.parse(raw.replace(/^\uFEFF/, "")));
    for (const { id, edges } of records) {
      const key = id.slice(2);
      if (maps.has(key)) throw Error(`Duplicate prerequisite map: ${id}`);
      maps.set(key, edges);
    }
  }
  return maps;
}

export function resolvePreparation(key, dependencies, targets, previous, definitions) {
  const owners = new Map();
  const lessons = new Map();
  for (const source of dependencies) {
    if (key === source || !previous.has(source) || lessons.has(source))
      throw Error(`Invalid lesson order or repeated dependency: ${source} -> ${key}`);
    for (const concept of previous.get(source)) owners.set(concept, source);
    lessons.set(source, { necessary: new Set(), helpful: new Set() });
  }
  if (!definitions) throw Error(`No prerequisite map for ${key}`);
  const pairs = new Set();
  const relations = [];
  for (const item of z.array(edge).parse(definitions)) {
    const group = lessons.get(owners.get(item.from));
    if (!group) throw Error(`Unknown prerequisite for ${key}: ${item.from}`);
    (item.recommended ? group.helpful : group.necessary).add(item.reason);
    for (const target of item.to) {
      const pair = item.from + ">" + target;
      if (!targets.includes(target) || pairs.has(pair)) throw Error(`Invalid or duplicate pair: ${pair}`);
      pairs.add(pair);
      relations.push({
        from: item.from, to: target,
        type: item.recommended ? "recommended-prerequisite" : "hard-prerequisite",
        rationale: item.reason,
      });
    }
  }
  const hard = [], recommended = [], entryRationale = [];
  for (const [source, { necessary, helpful }] of lessons) {
    const lessonId = "L-" + source;
    if (necessary.size) {
      hard.push(lessonId);
      entryRationale.push({ lessonId, reason: [...necessary].join(" ") });
    } else if (helpful.size) recommended.push(lessonId);
    else throw Error(`Missing skill link for ${key} from ${source}`);
  }
  return { relations, hard, recommended, entryRationale };
}
