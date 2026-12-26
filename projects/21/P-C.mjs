import assert from 'node:assert/strict';
import { bounded, report, validId } from './lab.mjs';

export const fixture = [
  { id: 'index-7', pages: 8 }, { id: 'index-7', pages: 8 },
  { id: 'index-9', pages: 0 }, { id: 'index-8', pages: 4 },
];

// Serializable state of one local broker. Time advances only through advance().
export function broker(jobs, limit = 2) {
  if (!Number.isInteger(limit) || limit < 1 || limit > 8) throw new RangeError('attempt limit');
  const state = { now: 0, busyUntil: 0, limit, queue: [], records: [], failures: [], duplicates: 0 };
  for (const job of bounded(jobs)) {
    if (!validId(job?.id) || !Number.isSafeInteger(job.pages)) throw new Error('bad envelope');
    const prior = state.queue.find(t => t.id === job.id);
    if (prior && prior.pages !== job.pages) throw new Error('conflicting key');
    if (prior) state.duplicates++;
    else state.queue.push({ id: job.id, pages: job.pages, attempt: 0, status: 'ready', readyAt: 0 });
  }
  return state;
}
function fail(state, task, code) {
  const retryable = code === 'expired' || code === 'busy';
  if (retryable && task.attempt < state.limit) {
    task.status = 'ready';
    task.readyAt = state.now + (code === 'busy' ? 1 : 0);
    return;
  }
  task.status = 'dead';
  state.failures.push({ id: task.id, attempts: task.attempt, code, action: 'DLQ' });
}
export function advance(state, ticks) {
  if (!Number.isSafeInteger(ticks) || ticks < 0 || ticks > 1000) throw new RangeError('clock');
  state.now += ticks;
  for (const task of state.queue) {
    if (task.status === 'leased' && state.now >= task.until) fail(state, task, 'expired');
  }
}
export function claim(state, worker) {
  if (!validId(worker)) throw new Error('worker');
  const task = state.queue.find(candidate => candidate.status === 'ready' && candidate.readyAt <= state.now);
  if (!task) return null;
  task.attempt++;
  Object.assign(task, { worker, until: state.now + 3, status: 'leased' });
  return { id: task.id, fence: task.attempt, worker };
}
function owner(state, lease) {
  const task = state.queue.find(t => t.id === lease.id);
  if (task?.status !== 'leased' || task.attempt !== lease.fence || task.worker !== lease.worker ||
      task.until <= state.now) throw new Error('stale lease');
  return task;
}
export function commit(state, lease, stopBeforeAck = false) {
  const task = owner(state, lease);
  if (task.pages <= 0) {
    fail(state, task, 'invalid-pages');
    return 'rejected';
  }
  if (state.now < state.busyUntil) {
    fail(state, task, 'busy');
    return 'busy';
  }
  const existing = state.records.some(r => r.id === task.id);
  if (!existing) state.records.push({ id: task.id, pages: task.pages });
  if (stopBeforeAck) return 'unacknowledged';
  owner(state, lease).status = 'done';
  return existing ? 'already-applied' : 'applied';
}

export function demo() {
  const before = broker(fixture);
  const old = claim(before, 'worker-a');
  const trace = [commit(before, old, true)];
  // Restart with the effect present but no acknowledgement.
  const state = JSON.parse(JSON.stringify(before));
  advance(state, 3);
  const replacement = claim(state, 'worker-b');
  assert.throws(() => commit(state, old), /stale lease/);
  trace.push(commit(state, replacement));
  trace.push(commit(state, claim(state, 'worker-b')));
  state.busyUntil = state.now + 1;
  trace.push(commit(state, claim(state, 'worker-b')));
  assert.equal(claim(state, 'worker-a'), null);
  advance(state, 1);
  trace.push(commit(state, claim(state, 'worker-a')));
  return { records: state.records, failures: state.failures, duplicates: state.duplicates, trace,
    checkpoints: state.queue.map(({ id, status, attempt }) => ({ id, status, attempt })) };
}
export function acceptance(result) {
  assert.deepEqual(result.records, [fixture[0], fixture[3]]);
  assert.equal(result.duplicates, 1);
  assert.deepEqual(result.trace, ['unacknowledged', 'already-applied', 'rejected', 'busy', 'applied']);
  assert.deepEqual(result.failures, [{ id: 'index-9', attempts: 1, code: 'invalid-pages', action: 'DLQ' }]);
  assert.deepEqual(result.checkpoints, [
    { id: 'index-7', status: 'done', attempt: 2 },
    { id: 'index-9', status: 'dead', attempt: 1 },
    { id: 'index-8', status: 'done', attempt: 2 },
  ]);
  const busy = broker([fixture[3]], 2);
  busy.busyUntil = 2;
  const first = claim(busy, 'worker-a');
  assert.equal(commit(busy, first), 'busy');
  assert.equal(claim(busy, 'worker-b'), null);
  advance(busy, 1);
  const second = claim(busy, 'worker-b');
  assert.throws(() => commit(busy, first), /stale lease/);
  assert.equal(commit(busy, second), 'busy');
  advance(busy, 1);
  assert.equal(claim(busy, 'worker-a'), null);
  assert.deepEqual(busy.records, []);
  assert.deepEqual(busy.failures, [{ id: 'index-8', attempts: 2, code: 'busy', action: 'DLQ' }]);
  const other = broker([fixture[3]], 2);
  const old = claim(other, 'same-worker');
  advance(other, 3);
  claim(other, 'same-worker');
  assert.throws(() => commit(other, old), /stale lease/);
  advance(other, 3);
  assert.equal(other.failures[0].code, 'expired');
  assert.equal(claim(other, 'worker-c'), null);
  assert.deepEqual(other.records, []);
  assert.throws(() => broker([fixture[0], { ...fixture[0], pages: 7 }]), /conflicting key/);
}
export const main = () => report('P-C', demo, acceptance);
if (import.meta.main) await main();
