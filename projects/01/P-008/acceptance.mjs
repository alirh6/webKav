import assert from 'node:assert/strict';
import { commitBatch, openStore, snapshot } from './solution.mjs';
import { temporary } from '../files.mjs';

export async function accept({ records, errors, inserted, insertedAfterRestart }) {
  assert.equal(inserted, 3);
  assert.equal(insertedAfterRestart, 0);
  assert.deepEqual(records, [
    { event: 'IN-601', sku: 'A4', units: 24 },
    { event: 'IN-602', sku: 'ENV', units: 16 },
    { event: 'IN-603', sku: 'A4', units: 12 },
  ]);
  assert.deepEqual(errors, [{ code: 'INTERRUPTED', afterWrites: 2, rowsAfterRollback: 0 }]);
  await temporary(dir => {
    const db = openStore(dir);
    try {
      const [a, b] = records;
      assert.equal(commitBatch(db, [a, a]), 1);
      assert.throws(() => commitBatch(db, [b, { ...a, units: 99 }]), /EVENT_CONFLICT/);
      assert.deepEqual(snapshot(db), [a]);
      assert.throws(() => commitBatch(db, [b, { ...a, units: -1 }]), /SCHEMA/);
      assert.deepEqual(snapshot(db), [a]);
    } finally { db.close(); }
  });
}
