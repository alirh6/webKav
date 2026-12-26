import assert from 'node:assert/strict';
import { cell, importLines } from './solution.mjs';

export function accept({ records, errors, csv, ndjson }) {
  assert.deepEqual(records, [
    { line: 1, sku: 'A4', label: 'Paper, "Ivory"\n80 gsm', units: 12 },
    { line: 2, sku: 'B7', label: '  =SUM(A1:A2)', units: 4 },
    { line: 3, sku: 'C8', label: 'پاکت', units: 0 },
  ]);
  assert.deepEqual(errors, [{ line: 4, code: 'INCOMPLETE_LINE' }]);
  assert.deepEqual(importLines(ndjson), { records, errors: [] });
  assert.equal(csv, 'line,sku,label,units\r\n"1","A4","Paper, ""Ivory""\n80 gsm","12"\r\n' +
    `"2","B7","'  =SUM(A1:A2)","4"\r\n"3","C8","پاکت","0"\r\n`);
  for (const text of ['+5', '-7', '@SUM', '\t=8']) assert.equal(cell(text), `"'${text}"`);
  const fresh = importLines('{no}\r\n{}\n' + ndjson.trimEnd());
  assert.equal(fresh.records.length, 2);
  assert.deepEqual(fresh.errors.map(e => e.code), ['INVALID_JSON', 'SCHEMA', 'INCOMPLETE_LINE']);
}
