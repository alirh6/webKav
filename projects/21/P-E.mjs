import assert from 'node:assert/strict';
import { bounded, report, validId } from './lab.mjs';

// A municipal bike board must never replace a complete station view with a partial one.
const registered = ['park', 'rail', 'museum'];
const oldFeed = [
  { id: 'park', bikes: 2, docks: 8 }, { id: 'rail', bikes: 0, docks: 12 },
  { id: 'museum', bikes: 3, docks: 5 },
];
const newFeed = [
  { station: 'park', free: 6, capacity: 8 }, { station: 'rail', free: 7, capacity: 12 },
  { station: 'museum', free: 1, capacity: 5 },
];
export const fixture = [
  { minute: 100, version: 1, rows: oldFeed },
  { minute: 102, version: 2, rows: [newFeed[0], { ...newFeed[1], free: null }] },
  { minute: 104, version: 2, rows: newFeed },
  { minute: 107, version: 2, rows: [{ ...newFeed[0], free: -1 }, ...newFeed.slice(1)] },
];

function adapt(row, version) {
  if (version === 1) return { id: row?.id, available: row?.bikes, capacity: row?.docks };
  if (version === 2) {
    const { station: id, free, capacity } = row ?? {};
    // In v2 'free' counts empty docks, not available bikes. Never coerce null to zero.
    const available = Number.isInteger(free) && Number.isInteger(capacity) ? capacity - free : null;
    return { id, available, capacity };
  }
  throw new Error('unsupported version');
}

export function operate(batches, stations = registered, now = 110) {
  const scope = new Set(bounded(stations, 64));
  if (!scope.size || scope.size !== stations.length || !stations.every(validId)) throw new Error('registry');
  if (!Number.isSafeInteger(now) || now < 0) throw new Error('clock');
  const failures = [], audit = [];
  let live = null;
  for (const [batch, candidate] of bounded(batches, 32).entries()) {
    const { minute, version, rows } = candidate;
    const stage = new Map(), seen = new Set();
    const reject = (code, row) => failures.push(row === undefined ? { batch, code } : { batch, row, code });
    const before = failures.length;
    bounded(rows, 128);
    if (!Number.isSafeInteger(minute) || minute <= (live?.minute ?? -1) || minute > now) reject('time');
    if (![1, 2].includes(version) || version < (live?.version ?? 1)) reject('version');
    if (before === failures.length) {
      for (const [row, input] of rows.entries()) {
        const item = adapt(input, version);
        const { id, available, capacity } = item;
        if (!scope.has(id)) { reject('scope', row); continue; }
        if (seen.has(id)) { reject('duplicate', row); continue; }
        seen.add(id);
        if (!Number.isInteger(capacity) || capacity < 1 || capacity > 200 ||
            !Number.isInteger(available) || available < 0 || available > capacity) {
          reject('counts', row);
          continue;
        }
        stage.set(id, item);
      }
      if (seen.size !== scope.size) reject('missing');
    }
    const promote = before === failures.length && stage.size === scope.size;
    // A pointer swap is the entire publication boundary. Rejection keeps the old view.
    if (promote) live = { version, minute, records: stations.map(id => stage.get(id)) };
    audit.push({ batch, valid: stage.size, expected: scope.size, action: promote ? 'promote' : 'reject',
      serving: live?.minute ?? null, servingVersion: live?.version ?? null });
  }
  const age = live ? now - live.minute : null;
  const alert = !live ? 'unavailable' : age > 5 ? 'stale' : 'ok';
  return { records: live?.records ?? [], failures, audit, version: live?.version ?? null, age, alert };
}

export function acceptance(result) {
  assert.deepEqual(result.audit.map(a => [a.valid, a.action, a.serving]), [
    [3, 'promote', 100], [1, 'reject', 100], [3, 'promote', 104], [2, 'reject', 104],
  ]);
  assert.deepEqual(result.audit.map(a => a.servingVersion), [1, 1, 2, 2]);
  assert.deepEqual(result.records.map(r => r.available), [2, 5, 4]);
  assert.deepEqual(result.failures.map(f => f.code), ['counts', 'missing', 'counts']);
  assert.equal(result.age, 6);
  assert.equal(result.alert, 'stale');
  const trial = { minute: 8, version: 2, rows: [{ station: 'beach', free: 14, capacity: 14 }] };
  const replay = operate([trial, trial, { ...trial, minute: 9, rows: [...trial.rows, ...trial.rows] },
    { ...trial, minute: 10, version: 1 }, { ...trial, minute: 11, rows: newFeed }], ['beach'], 13);
  assert.equal(replay.alert, 'ok');
  assert.deepEqual(replay.records, [{ id: 'beach', available: 0, capacity: 14 }]);
  assert.deepEqual(replay.failures.map(f => f.code), ['time', 'duplicate', 'version', 'scope', 'scope', 'scope', 'missing']);
  assert.equal(operate([fixture[1]]).alert, 'unavailable');
  assert.throws(() => operate([], ['beach', 'beach']), /registry/);
}
export const main = () => report('P-E', () => operate(fixture), acceptance);
if (import.meta.main) await main();
