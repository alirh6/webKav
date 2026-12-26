import { createHash } from "node:crypto";
import { z } from "zod";
import { expectedSheet } from "../src/reader/ledger.js";

const text = z.string().trim().min(2);
const code = z.string().regex(/^[0-9]{1,8}$/);
const packet = z.strictObject({
  id: z.string().regex(/^[a-z]+$/), title: text, brief: text, scope: text,
  unit: text, largeUnit: text.nullable(), order: z.enum(["min", "max"]), partial: z.boolean(),
  targets: z.array(code).min(3).max(8),
  cards: z.array(z.strictObject({
    id: code, day: z.enum(["امروز", "دیروز"]), unit: z.string(),
    amount: z.number().int().nonnegative().nullable(),
  })).min(3).max(15),
  noise: text, hint: text, change: text, review: text,
});

export function compileLedger(raw) {
  const cases = z.array(packet).min(3).parse(raw);
  if (new Set(cases.map((item) => item.id)).size !== cases.length) throw Error("Repeated handoff");
  return cases.map((item) => {
    if (new Set(item.targets).size !== item.targets.length || item.unit === item.largeUnit)
      throw Error("Check expected identifiers and units in " + item.id);
    for (const card of item.cards) {
      if (!["", item.unit, item.largeUnit].includes(card.unit) ||
          (card.amount !== null && !Number.isSafeInteger(card.amount * (card.unit === item.largeUnit ? 1000 : 1))))
        throw Error("Invalid source card in " + item.id);
    }
    const expected = expectedSheet(item);
    if (!expected.winners) throw Error("No comparable values in " + item.id);
    const revision = createHash("sha256").update(JSON.stringify([item, expected])).digest("hex").slice(0, 16);
    return { ...item, revision };
  });
}
