import { DatabaseSync } from 'node:sqlite';
import { join } from 'node:path';
import { temporary } from '../files.mjs';

const manifest = [
  { event: 'IN-601', sku: 'A4', units: 24 },
  { event: 'IN-602', sku: 'ENV', units: 16 },
  { event: 'IN-603', sku: 'A4', units: 12 },
];

export function openStore(dir) {
  const db = new DatabaseSync(join(dir, 'warehouse.db'));
  db.exec(`CREATE TABLE IF NOT EXISTS receipts (
    event TEXT PRIMARY KEY, sku TEXT NOT NULL, units INTEGER NOT NULL CHECK(units > 0)
  ) STRICT;`);
  return db;
}

export function commitBatch(db, events, afterWrite = () => {}) {
  const insert = db.prepare('INSERT INTO receipts VALUES (?, ?, ?) ON CONFLICT(event) DO NOTHING');
  const prior = db.prepare('SELECT sku, units FROM receipts WHERE event = ?');
  let added = 0;
  db.exec('BEGIN IMMEDIATE');
  try {
    for (const { event, sku, units } of events) {
      if (![event, sku].every(s => typeof s === 'string' && s.trim()) || !Number.isSafeInteger(units) || units <= 0) {
        throw new Error('SCHEMA');
      }
      const { changes } = insert.run(event, sku, units);
      if (!changes) {
        const previous = prior.get(event);
        if (previous.sku !== sku || previous.units !== units) throw new Error('EVENT_CONFLICT');
      }
      added += changes;
      afterWrite(added);
    }
    db.exec('COMMIT');
    return added;
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

export function snapshot(db) {
  return db.prepare('SELECT event, sku, units FROM receipts ORDER BY event').all().map(row => ({ ...row }));
}

export function demo() {
  return temporary(dir => {
    const errors = [];
    let db = openStore(dir);
    try {
      try {
        commitBatch(db, manifest, count => { if (count === 2) throw new Error('INTERRUPTED'); });
      } catch (err) {
        if (err.message !== 'INTERRUPTED') throw err;
        errors.push({ code: err.message, afterWrites: 2, rowsAfterRollback: snapshot(db).length });
      }
      const inserted = commitBatch(db, manifest);
      db.close();
      db = openStore(dir);
      const insertedAfterRestart = commitBatch(db, manifest);
      return { source: 'P-008/solution.mjs#manifest', inserted, insertedAfterRestart, records: snapshot(db), errors };
    } finally { db.close(); }
  });
}
