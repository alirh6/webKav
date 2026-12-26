import assert from 'node:assert/strict';
import { readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { bounded, digest, report, validId, workspace } from './lab.mjs';

export const fixture = [
  { event: 'recv-1', sku: 'paper', delta: 8 }, { event: 'sale-2', sku: 'paper', delta: -3 },
  { event: 'sale-2', sku: 'paper', delta: -3 }, { event: 'recv-3', sku: 'ink', delta: 2 },
  { event: 'bad', sku: 'ink', delta: null },
];

async function load(file, initial) {
  try { return JSON.parse(await readFile(file, 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return initial; throw error; }
}
async function replace(file, value) {
  await writeFile(`${file}.next`, JSON.stringify(value));
  await rename(`${file}.next`, file);
}

function record(state, input, row) {
  const { event, sku, delta } = input ?? {};
  const old = state.records.find(entry => entry.event === event);
  let code;
  if (!validId(event) || !validId(sku) || !Number.isInteger(delta) || !delta || Math.abs(delta) > 1000) {
    code = 'invalid-event';
  } else if (old && (old.sku !== sku || old.delta !== delta)) {
    code = 'key-conflict';
  } else if (old) return 'duplicate';
  else {
    state.records.push({ event, sku, delta });
    return 'applied';
  }
  if (!state.failures.some(failure => failure.row === row)) state.failures.push({ row, code });
  return code;
}

function verifyLedger(state, events, next) {
  const expected = { version: state.version, records: [], failures: [] };
  for (let row = 0; row < next; row++) {
    if (record(expected, events[row], row) === 'key-conflict') throw new Error('cursor past conflict');
  }
  if (isDeepStrictEqual(state, expected)) return;
  if (next < events.length) record(expected, events[next], next);
  if (!isDeepStrictEqual(state, expected)) throw new Error('inconsistent ledger');
}

// Single writer; the ledger is the effect. The cursor is a separate commit.
export async function apply(dir, events, interruptAfter = -1) {
  const version = digest(JSON.stringify(bounded(events, 64)));
  const ledger = join(dir, 'ledger.json'), checkpoint = join(dir, 'cursor.json');
  const cursor = await load(checkpoint, { version, next: 0 });
  const state = await load(ledger, cursor.next === 0 ? { version, records: [], failures: [] } : undefined);
  if (state === undefined) throw new Error('missing ledger');
  if (version !== state.version || version !== cursor.version) throw new Error('source changed');
  if (!Number.isInteger(cursor.next) || cursor.next < 0 || cursor.next > events.length) throw new Error('invalid cursor');
  verifyLedger(state, events, cursor.next);
  const resumedAt = cursor.next;
  let skipped = 0, next = resumedAt;
  for (let row = resumedAt; row < events.length; row++) {
    const outcome = record(state, events[row], row);
    if (outcome === 'duplicate') skipped++;
    await replace(ledger, state);
    if (row === interruptAfter) throw new Error('interrupted after effect');
    if (outcome === 'key-conflict') break;
    next = row + 1;
    await replace(checkpoint, { version, next });
  }
  return { records: state.records, failures: state.failures, resumedAt, skipped, next };
}

export const demo = () => workspace(async dir => {
  await assert.rejects(apply(dir, fixture, 1), /after effect/);
  return apply(dir, fixture);
});
export async function acceptance(result) {
  assert.deepEqual(result, { records: [fixture[0], fixture[1], fixture[3]],
    failures: [{ row: 4, code: 'invalid-event' }], resumedAt: 1, skipped: 2, next: 5 });
  await workspace(async dir => {
    const checkpoint = join(dir, 'cursor.json');
    const cursor = { version: digest(JSON.stringify(fixture)), next: fixture.length };
    await replace(checkpoint, cursor);
    await assert.rejects(apply(dir, fixture), /missing ledger/);
    assert.deepEqual(await load(checkpoint), cursor);
    await assert.rejects(readFile(join(dir, 'ledger.json')), { code: 'ENOENT' });
    await replace(join(dir, 'ledger.json'), { version: cursor.version, records: [fixture[0]], failures: [] });
    await assert.rejects(apply(dir, fixture), /inconsistent ledger/);
    assert.deepEqual(await load(checkpoint), cursor);
  });
  await workspace(async dir => {
    const changed = [...fixture, { ...fixture[1], delta: -9 }, { event: 'recv-4', sku: 'ink', delta: 1 }];
    await assert.rejects(apply(dir, changed, 4), /after effect/);
    await assert.rejects(apply(dir, changed, 5), /after effect/);
    const replay = await apply(dir, changed);
    assert.deepEqual(replay, { records: result.records,
      failures: [...result.failures, { row: 5, code: 'key-conflict' }], resumedAt: 5, skipped: 0, next: 5 });
    assert.deepEqual(await apply(dir, changed), replay);
    assert.equal((await load(join(dir, 'cursor.json'))).next, 5);
    await assert.rejects(apply(dir, fixture), /source changed/);
  });
}
export const main = () => report('P-023', demo, acceptance);
if (import.meta.main) await main();
