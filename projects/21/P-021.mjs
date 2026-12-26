import assert from 'node:assert/strict';
import { bounded, report, validId } from './lab.mjs';

// Local catalog refreshes. One dispatch takes one virtual tick.
export const fixture = [
  { id: 'archive', at: 0, lane: 'routine' },
  { id: 'index', at: 1, lane: 'routine' },
  ...Array.from({ length: 7 }, (_, at) => ({ id: `stock-${at}`, at, lane: 'urgent' })),
  { id: 'bad', at: 2, lane: 'unknown' },
];

export function schedule(jobs, burst = 3) {
  if (!Number.isInteger(burst) || burst < 1 || burst > 16) throw new RangeError('burst');
  const records = [], failures = [], pending = [], seen = new Set();
  for (const [row, job] of bounded(jobs).entries()) {
    if (!validId(job?.id) || !Number.isInteger(job.at) || job.at < 0 || job.at > 10000 ||
        !['routine', 'urgent'].includes(job.lane)) {
      failures.push({ row, code: 'invalid-job' });
    } else if (seen.has(job.id)) {
      failures.push({ row, code: 'duplicate' });
    } else {
      seen.add(job.id);
      pending.push(job);
    }
  }
  pending.sort((a, b) => a.at - b.at); // stable: ties keep input order
  const ready = { urgent: [], routine: [] };
  let tick = 0, streak = 0;
  while (pending.length || ready.urgent.length || ready.routine.length) {
    if (!ready.urgent.length && !ready.routine.length) tick = Math.max(tick, pending[0].at);
    while (pending[0]?.at <= tick) {
      const job = pending.shift();
      ready[job.lane].push(job);
    }
    const urgent = ready.urgent.length && (!ready.routine.length || streak < burst);
    const job = urgent ? ready.urgent.shift() : ready.routine.shift();
    streak = urgent && ready.routine.length ? streak + 1 : 0;
    records.push({ id: job.id, lane: job.lane, tick, wait: tick - job.at });
    tick++;
  }
  return { records, failures };
}

export function acceptance({ records, failures }) {
  assert.deepEqual(records.map(r => r.id), ['stock-0', 'stock-1', 'stock-2', 'archive',
    'stock-3', 'stock-4', 'stock-5', 'index', 'stock-6']);
  assert.deepEqual(failures, [{ row: 9, code: 'invalid-job' }]);
  const late = { id: 'manual', lane: 'routine', at: 500 };
  const extra = schedule([...fixture, late, late], 1);
  assert.deepEqual(extra.records.filter(r => r.lane === 'routine').map(r => r.tick), [1, 3, 500]);
  assert.equal(extra.failures.at(-1).code, 'duplicate');
  assert.throws(() => schedule([], 0), /burst/);
}
export const main = () => report('P-021', () => schedule(fixture), acceptance);
if (import.meta.main) await main();
