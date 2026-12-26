import assert from 'node:assert/strict';
import { report } from './lab.mjs';

// [response latency in ms, HTTP status, current available seats]
const fixture = [[3, 503], [80, 200, 8], [4, 200, 6]];

export async function seats(clock, request, { budget = 60, timeout = 15, limit = 3 } = {}) {
  for (const [n, cap] of [[budget, 60000], [timeout, 60000], [limit, 10]]) {
    if (!Number.isInteger(n) || n < 1 || n > cap) throw new RangeError('policy bounds');
  }
  const deadline = clock.now() + budget;
  const trace = [];
  for (let attempt = 1; attempt <= limit; attempt++) {
    const left = deadline - clock.now();
    if (left <= 0) break;
    const controller = new AbortController();
    let timer;
    let response;
    try {
      const expired = new Promise(resolve => {
        timer = clock.schedule(Math.min(timeout, left), () => {
          resolve({ status: 'timeout' });
          controller.abort();
        });
      });
      response = await Promise.race([request(attempt, controller.signal), expired]);
    } finally {
      clock.cancel(timer);
    }
    const { status, available } = response;
    trace.push({ attempt, status, at: clock.now() });
    if (status === 200) {
      return Number.isSafeInteger(available) && available >= 0
        ? { records: [{ service: 'T12', available }], failures: [], trace }
        : { records: [], failures: ['invalid-seats'], trace };
    }
    if (![503, 429, 'timeout'].includes(status)) return { records: [], failures: ['permanent'], trace };
    const wait = 5 * 2 ** (attempt - 1);
    if (attempt === limit || clock.now() + wait >= deadline) break;
    await new Promise(resolve => clock.schedule(wait, resolve));
  }
  return { records: [], failures: ['retry-budget'], trace };
}

// Virtual event loop: advance one scheduled event, then drain promise callbacks.
async function replay(tape, options) {
  let now = 0;
  const queue = new Set();
  const clock = {
    now: () => now,
    schedule(ms, fire) {
      const event = { at: now + ms, fire };
      queue.add(event);
      return event;
    },
    cancel: event => queue.delete(event),
  };
  const result = seats(clock, (attempt, signal) => new Promise((resolve, reject) => {
    const [ms, status, available] = tape[attempt - 1];
    const pending = clock.schedule(ms, () => resolve({ status, available }));
    signal.addEventListener('abort', () => {
      clock.cancel(pending);
      reject(signal.reason);
    }, { once: true });
  }), options);
  const turns = [];
  while (queue.size) {
    const next = [...queue].sort((a, b) => a.at - b.at)[0];
    queue.delete(next);
    now = next.at;
    turns.push(now);
    next.fire();
    await new Promise(resolve => setImmediate(resolve));
  }
  const output = await result;
  assert.equal(now, output.trace.at(-1).at, 'no stray timers after completion');
  return { ...output, turns, pending: queue.size };
}

export async function acceptance() {
  const result = await replay(fixture);
  assert.deepEqual(result.records, [{ service: 'T12', available: 6 }]);
  assert.deepEqual(result.trace.map(t => t.status), [503, 'timeout', 200]);
  assert.deepEqual(result.turns, [3, 8, 23, 33, 37]);
  const outage = await replay(Array(3).fill([1, 503]));
  assert.equal(outage.trace.length, 3);
  assert.deepEqual(outage.failures, ['retry-budget']);
  const clipped = await replay([[50, 200, 4]], { budget: 7 });
  assert.deepEqual(clipped.turns, [7]);
  assert.deepEqual(clipped.records, []);
  assert.deepEqual((await replay([[1, 404]])).failures, ['permanent']);
  assert.deepEqual((await replay([[1, 200, -1]])).failures, ['invalid-seats']);
  assert.deepEqual((await replay([[2, 429], [1, 200, 0]])).records[0].available, 0);
  await assert.rejects(seats(null, null, { limit: Infinity }), RangeError);
  return result;
}

if (import.meta.main) await report('P-011', acceptance);
