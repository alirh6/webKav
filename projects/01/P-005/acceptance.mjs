import assert from 'node:assert/strict';
import { paginate } from './solution.mjs';

export async function accept({ records, errors }) {
  const rows = [['IR401', 'Mashhad'], ['IR227', 'Shiraz'], ['IR733', 'Tabriz'], ['IR156', 'Yazd'], ['IR582', 'Kerman']];
  assert.deepEqual(records, ['cursor', 'offset'].flatMap(mode => rows.map(([id, destination], i) =>
    ({ mode, page: Math.floor(i / 2) + 1, id, destination }))));
  assert.deepEqual(errors, [{ mode: 'cycle', code: 'REPEATED_CURSOR', pages: 2, discarded: 4 }]);
  const page = data => ({ status: 200, body: JSON.stringify({ items: [], ...data }) });
  let calls = 0;
  const endless = await paginate(async () => page({ next: `key-${++calls}` }), 'cursor', 2);
  assert.equal(endless.reason, 'PAGE_BUDGET');
  assert.equal(calls, 2);
  assert.equal((await paginate(async () => page({ total: 3 }), 'offset')).reason, 'NO_PROGRESS');
  assert.equal((await paginate(async () => page({}), 'cursor')).reason, 'SCHEMA');
  assert.equal((await paginate(async () => page({ total: 0 }), 'offset')).reason, 'END');
}
