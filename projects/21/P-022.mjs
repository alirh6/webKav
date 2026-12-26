import assert from 'node:assert/strict';
import { bounded, report, validId } from './lab.mjs';

// These are local origin aliases and saved response durations, not addresses.
export const fixture = [
  { origin: 'museum', gap: 5, pages: [{ id: 'map', duration: 12 }, { id: 'hours', duration: 2 }] },
  { origin: 'library', gap: 2, pages: [{ id: 'books', duration: 1 }, { id: 'bad', duration: 0 },
    { id: 'events', duration: 3 }, { id: 'desk', duration: 1 }] },
];

export function dispatch(origins) {
  const states = new Map(), records = [], failures = [];
  for (const { origin, gap, pages } of bounded(origins, 16)) {
    if (!validId(origin) || states.has(origin) || !Number.isInteger(gap) || gap < 1 || gap > 1000) {
      throw new Error('invalid origin policy');
    }
    const queue = [];
    for (const [row, page] of bounded(pages, 64).entries()) {
      if (!validId(page?.id) || !Number.isInteger(page.duration) || page.duration < 1 || page.duration > 1000) {
        failures.push({ origin, row, code: 'invalid-page' });
      } else queue.push(page);
    }
    states.set(origin, { origin, gap, queue, next: 0 });
  }
  while (true) {
    // One slot per origin. Jump to the next eligible dispatch, never wait globally.
    let state;
    for (const candidate of states.values()) {
      if (candidate.queue.length && (!state || candidate.next < state.next)) state = candidate;
    }
    if (!state) break;
    const { id, duration } = state.queue.shift();
    const start = state.next, finish = start + duration;
    records.push({ origin: state.origin, id, start, finish });
    state.next = Math.max(finish, start + state.gap);
  }
  return { records, failures };
}

export function acceptance({ records, failures }) {
  assert.deepEqual(records.map(r => [r.id, r.start, r.finish]), [
    ['map', 0, 12], ['books', 0, 1], ['events', 2, 5], ['desk', 5, 6], ['hours', 12, 14],
  ]);
  assert.deepEqual(failures, [{ origin: 'library', row: 1, code: 'invalid-page' }]);
  const other = dispatch([...fixture, { origin: 'gallery', gap: 7, pages: fixture[0].pages.toReversed() }]);
  assert.deepEqual(other.records.filter(r => r.origin === 'gallery').map(r => r.start), [0, 7]);
  assert.deepEqual(other.records.filter(r => r.origin !== 'gallery'), records);
  assert.throws(() => dispatch([fixture[0], fixture[0]]), /policy/);
  assert.throws(() => dispatch([{ ...fixture[0], gap: 0 }]), /policy/);
}
export const main = () => report('P-022', () => dispatch(fixture), acceptance);
if (import.meta.main) await main();
