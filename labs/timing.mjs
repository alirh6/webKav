import assert from 'node:assert/strict';
import { Clock } from './clock.mjs';
import { validate } from './data.mjs';

function deadlines({ delays, deadline }) {
  const clock = new Clock();
  const active = new Set();
  return delays.map((delay, index) => {
    const controller = new AbortController();
    const start = clock.now;
    let outcome;
    active.add(index);
    const cancelResponse = clock.schedule(delay, () => {
      active.delete(index);
      cancelDeadline();
      outcome = 'ok';
    });
    controller.signal.addEventListener('abort', () => {
      cancelResponse();
      active.delete(index);
      outcome = controller.signal.reason.name;
    }, { once: true });
    const cancelDeadline = clock.schedule(deadline, () => controller.abort(new DOMException('مهلت تمام شد', 'TimeoutError')));
    clock.tick();
    return { delay, elapsed: clock.now - start, outcome, cancelled: controller.signal.aborted, timers: clock.pending, active: active.size };
  });
}

function latency({ delays, repetitions }) {
  const clock = new Clock(), samples = [], records = [];
  for (let run = 0; run < repetitions; run++) {
    for (const [id, delay] of delays.entries()) {
      const start = clock.now;
      clock.schedule(delay, () => records.push({ run, id }));
      clock.tick();
      samples.push(clock.now - start);
    }
  }
  const ordered = samples.toSorted((a, b) => a - b);
  const percentile = p => ordered[Math.ceil(p * ordered.length) - 1];
  return { correctness: { received: records.length, unique: new Set(records.map(row => `${row.run}:${row.id}`)).size },
    performance: { clock: 'logical-ms', repetitions, samples, p50: percentile(0.5), p95: percentile(0.95) } };
}

function retry({ sequence, maxAttempts, seed }) {
  const clock = new Clock(), attempts = [], committed = [], active = new Set();
  let reason;
  function fallback(attempt) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return 100 * 2 ** (attempt - 1) + Math.floor(seed / 2 ** 32 * 100);
  }
  function dispatch() {
    const number = attempts.length + 1;
    const response = sequence[number - 1];
    if (!response) throw new Error('پاسخ آزمایشی تعریف نشده است');
    const entry = { number, at: clock.now, status: response.status };
    attempts.push(entry);
    active.add(number);
    clock.schedule(0, () => {
      active.delete(number);
      if (response.status === 200) {
        const { id, value } = response.body ?? {};
        if (typeof id !== 'string' || !id || typeof value !== 'string' || !value) reason = 'invalid';
        else { committed.push({ id, value }); reason = 'success'; }
      } else if (response.status !== 503) reason = 'permanent';
      else if (number === maxAttempts) reason = 'budget';
      else {
        const header = response.headers?.['retry-after'];
        entry.delay = /^\d+$/.test(header) ? Number(header) * 1000 : fallback(number);
        clock.schedule(entry.delay, dispatch);
      }
    });
  }
  dispatch();
  while (!reason && clock.pending) clock.tick();
  return { attempts, retries: attempts.length - 1, committed, reason, pending: clock.pending, active: active.size };
}

function rejectPermanent({ routes, queue }) {
  const failures = [], dispatched = [], accepted = [];
  const waiting = [...queue];
  while (waiting.length) {
    const path = waiting.shift();
    if (!Object.hasOwn(routes, path)) {
      failures.push({ path, reason: 'disallowed' });
      continue;
    }
    dispatched.push(path);
    const { status, body } = routes[path];
    if (status !== 200) {
      failures.push({ path, reason: `http-${status}` });
      continue;
    }
    const result = validate(body);
    if (result.error) failures.push({ path, reason: 'schema', field: result.path });
    else accepted.push(result.record);
  }
  return { failures, dispatched, accepted };
}

// This models a UI decision from synthetic state only, not real authentication.
function session({ lifetime, checks, profiles }) {
  return profiles.map(({ valid, mayRenew }) => {
    const clock = new Clock();
    let expires = lifetime, renewals = 0;
    const refresh = () => {
      if (!valid || !mayRenew || renewals > 0) return false;
      renewals++;
      expires = clock.now + lifetime;
      return true;
    };
    const events = [];
    for (const at of checks) {
      clock.advance(at - clock.now);
      if (!valid) { events.push({ at, state: 'invalid' }); break; }
      if (clock.now < expires) events.push({ at, state: 'active' });
      else {
        events.push({ at, state: 'expired' });
        if (!refresh()) break;
        events.push({ at, state: 'renewed', expires });
      }
    }
    return { events, renewals };
  });
}

export default {
  'FAULT-001': {
    fixture: { delays: [500, 25, 100], deadline: 100 },
    solve: deadlines,
    check(result) {
      assert.deepEqual(result, [
        { delay: 500, elapsed: 100, outcome: 'TimeoutError', cancelled: true, timers: 0, active: 0 },
        { delay: 25, elapsed: 25, outcome: 'ok', cancelled: false, timers: 0, active: 0 },
        { delay: 100, elapsed: 100, outcome: 'ok', cancelled: false, timers: 0, active: 0 },
      ]);
    },
  },
  'FAULT-003': {
    fixture: { delays: [500, 0, 100, 25], repetitions: 3 },
    solve: latency,
    check({ correctness, performance }) {
      assert.deepEqual(correctness, { received: 12, unique: 12 });
      assert.deepEqual(performance, { clock: 'logical-ms', repetitions: 3,
        samples: [500, 0, 100, 25, 500, 0, 100, 25, 500, 0, 100, 25], p50: 25, p95: 500 });
      const alternate = latency({ delays: [7, 1, 4], repetitions: 1 });
      assert.equal(alternate.performance.p50, 4);
    },
  },
  'FAULT-005': {
    fixture: { seed: 1700000023, maxAttempts: 4, sequence: [
      { status: 503, headers: { 'retry-after': '1' } }, { status: 503, headers: { 'retry-after': '1' } },
      { status: 503, headers: { 'retry-after': '1' } }, { status: 200, body: { id: 'retry-fixture-1', value: 'accepted' } },
    ] },
    solve: retry,
    check(result) {
      assert.deepEqual(result, {
        attempts: [ { number: 1, at: 0, status: 503, delay: 1000 }, { number: 2, at: 1000, status: 503, delay: 1000 },
          { number: 3, at: 2000, status: 503, delay: 1000 }, { number: 4, at: 3000, status: 200 } ],
        retries: 3, committed: [{ id: 'retry-fixture-1', value: 'accepted' }], reason: 'success', pending: 0, active: 0,
      });
      // The server-directed oracle has no jitter. Exercise seeded fallback and exhaustion separately.
      const exhausted = retry({ seed: 1700000023, maxAttempts: 4, sequence: Array(5).fill({ status: 503 }) });
      assert.deepEqual(exhausted.attempts.map(a => a.at), [0, 137, 351, 805]);
      assert.equal(exhausted.reason, 'budget');
      assert.equal(exhausted.pending, 0);
      assert.equal(exhausted.committed.length, 0);
      assert.equal(retry({ maxAttempts: 4, sequence: [{ status: 200, body: {} }] }).reason, 'invalid');
    },
  },
  'FAULT-006': {
    fixture: { queue: ['/denied', '/invalid', '/out'], routes: { '/denied': { status: 403 }, '/invalid': { status: 200, body: { id: 1 } } } },
    solve: rejectPermanent,
    check(result) {
      assert.deepEqual(result, { failures: [ { path: '/denied', reason: 'http-403' }, { path: '/invalid', reason: 'schema', field: '$.title' },
        { path: '/out', reason: 'disallowed' } ], dispatched: ['/denied', '/invalid'], accepted: [] });
      assert.deepEqual(rejectPermanent({ queue: ['/ok'], routes: { '/ok': { status: 200, body: { id: 9, title: 'باران' } } } }).accepted,
        [{ id: 9, title: 'باران' }]);
    },
  },
  'SESSION-001': {
    fixture: { lifetime: 100, checks: [25, 100, 125], profiles: [
      { valid: true, mayRenew: true }, { valid: true, mayRenew: false }, { valid: false, mayRenew: true },
    ] },
    solve: session,
    check(result) {
      assert.deepEqual(result, [
        { events: [{ at: 25, state: 'active' }, { at: 100, state: 'expired' }, { at: 100, state: 'renewed', expires: 200 }, { at: 125, state: 'active' }], renewals: 1 },
        { events: [{ at: 25, state: 'active' }, { at: 100, state: 'expired' }], renewals: 0 },
        { events: [{ at: 25, state: 'invalid' }], renewals: 0 },
      ]);
    },
  },
};
