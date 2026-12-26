import { writeFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { temporary } from '../files.mjs';

const shipment = [
  JSON.stringify({ sku: 'A4', label: 'Paper, "Ivory"\n80 gsm', units: 12 }),
  JSON.stringify({ sku: 'B7', label: '  =SUM(A1:A2)', units: 4 }),
  JSON.stringify({ sku: 'C8', label: 'پاکت', units: 0 }),
  '{"sku":"D9","label":',
].join('\n');

// One JSON value plus LF is our commit unit. No LF => uncommitted tail.
export function importLines(input) {
  const lines = input.split('\n');
  const tail = lines.pop();
  const records = [], errors = [];
  lines.forEach((text, index) => {
    const line = index + 1;
    let row;
    try { row = JSON.parse(text); }
    catch { errors.push({ line, code: 'INVALID_JSON' }); return; }
    if (![row?.sku, row?.label].every(x => typeof x === 'string' && x.trim()) ||
        !Number.isSafeInteger(row.units) || row.units < 0) {
      errors.push({ line, code: 'SCHEMA' });
      return;
    }
    const { sku, label, units } = row;
    records.push({ line, sku, label, units });
  });
  if (tail) errors.push({ line: lines.length + 1, code: 'INCOMPLETE_LINE' });
  return { records, errors };
}

export function cell(value) {
  let text = String(value);
  if (/^\s*[=+@-]|^[\t\r\n]/u.test(text)) text = "'" + text;
  return `"${text.replaceAll('"', '""')}"`;
}

export async function exportFiles(dir, records) {
  const columns = ['line', 'sku', 'label', 'units'];
  const csv = [columns.join(','), ...records.map(row => columns.map(k => cell(row[k])).join(','))];
  const data = {
    'stock.v1.json': JSON.stringify(records, null, 2) + '\n',
    'stock.v1.ndjson': records.map(row => JSON.stringify(row) + '\n').join(''),
    'stock.v1.csv': csv.join('\r\n') + '\r\n',
  };
  for (const [name, text] of Object.entries(data)) await writeFile(join(dir, name), text, 'utf8');
}

export async function demo() {
  const { records, errors } = importLines(shipment);
  return temporary(async dir => {
    await exportFiles(dir, records);
    const read = ext => readFile(join(dir, `stock.v1.${ext}`), 'utf8');
    return { source: 'P-007/solution.mjs#shipment', records: JSON.parse(await read('json')), errors,
      ndjson: await read('ndjson'), csv: await read('csv') };
  });
}
