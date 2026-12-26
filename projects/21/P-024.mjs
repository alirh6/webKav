import assert from 'node:assert/strict';
import { bounded, report, validId } from './lab.mjs';

const initial = [{ sku: 'pen', stock: 10 }, { sku: 'pad', stock: 5 }];
export const fixture = [
  { revision: 1, complete: true, expected: 2, items: initial },
  { revision: 2, complete: false, expected: 2, items: [initial[0]] },
  { revision: 3, complete: true, expected: 1, items: [{ sku: 'pen', stock: null }] },
  { revision: 4, complete: true, expected: 2, items: [{ sku: 'pen', stock: 0 }, { sku: 'ink', stock: 7 }] },
];

export function extract(batches) {
  let last = null, snapshot = new Map();
  const records = [], failures = [];
  for (const [row, batch] of bounded(batches, 32).entries()) {
    const { revision, items, complete, expected } = batch;
    bounded(items);
    const next = new Map();
    let code;
    if (!Number.isSafeInteger(revision) || revision <= (last ?? 0)) code = 'stale';
    else if (complete !== true || items.length !== expected) code = 'incomplete';
    else for (const item of items) {
      if (!validId(item?.sku) || !Number.isSafeInteger(item.stock) || item.stock < 0 || next.has(item.sku)) {
        code = 'invalid-snapshot';
        break;
      }
      next.set(item.sku, item.stock);
    }
    // Never diff against a partially built map, including extraction failures.
    if (code) {
      failures.push({ row, code });
      continue;
    }
    const keys = new Set([...snapshot.keys(), ...next.keys()]);
    for (const sku of [...keys].sort()) {
      const before = snapshot.get(sku) ?? null, after = next.get(sku) ?? null;
      if (before === after) continue;
      const type = before === null ? 'add' : after === null ? 'remove' : 'update';
      records.push({ sku, type, before, after, from: last, to: revision });
    }
    snapshot = next;
    last = revision;
  }
  return { records, failures, revision: last, snapshot: Object.fromEntries(snapshot) };
}

export function acceptance(result) {
  assert.deepEqual(result.failures, [{ row: 1, code: 'incomplete' }, { row: 2, code: 'invalid-snapshot' }]);
  assert.deepEqual(result.snapshot, { pen: 0, ink: 7 });
  assert.deepEqual(result.records.slice(2), [
    { sku: 'ink', type: 'add', before: null, after: 7, from: 1, to: 4 },
    { sku: 'pad', type: 'remove', before: 5, after: null, from: 1, to: 4 },
    { sku: 'pen', type: 'update', before: 10, after: 0, from: 1, to: 4 },
  ]);
  const invalid = { ...fixture[0], revision: 5, items: [initial[0], initial[0]] };
  const trial = extract([...fixture, invalid, fixture[0], { ...invalid, revision: 6, items: [], expected: 0 }]);
  assert.deepEqual(trial.failures.slice(-2).map(f => f.code), ['invalid-snapshot', 'stale']);
  assert.deepEqual(trial.snapshot, {});
  assert.ok(trial.records.slice(-2).every(e => e.type === 'remove' && e.from === 4 && e.to === 6));
}
export const main = () => report('P-024', () => extract(fixture), acceptance);
if (import.meta.main) await main();
