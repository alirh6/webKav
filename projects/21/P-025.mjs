import assert from 'node:assert/strict';
import { bounded, digest, report, validId } from './lab.mjs';

// Only two small receipt formats are admitted. File names never become paths.
const receipt = '<receipt><ref>R-41</ref><total>8700</total></receipt>';
export const fixture = [
  { name: 'sale.xml', bytes: Buffer.from(receipt) },
  { name: 'return.json', bytes: Buffer.from('{"ref":"R-42","total":0}') },
  { name: 'broken.xml', bytes: Buffer.from(receipt.slice(0, -1)) },
  { name: 'blocked.xml', bytes: Buffer.from('<!DOCTYPE receipt [<!ENTITY note SYSTEM "urn:lab:note">]>' + receipt) },
  { name: 'large.json', bytes: Buffer.alloc(513) },
  { name: 'wrong.json', bytes: Buffer.from(receipt) },
];

function inspect({ name, bytes }) {
  if (typeof name !== 'string' || !/^[A-Za-z0-9_-]{1,32}\.(json|xml)$/.test(name)) return 'name';
  if (!Buffer.isBuffer(bytes) || !bytes.length || bytes.length > 512) return 'size';
  let text;
  try { text = new TextDecoder('utf-8', { fatal: true }).decode(bytes).trim(); }
  catch { return 'encoding'; }
  const format = text.startsWith('<') ? 'xml' : text.startsWith('{') ? 'json' : null;
  if (!format || !name.endsWith(`.${format}`)) return 'type';
  let ref, total;
  if (format === 'xml') {
    // No XML engine, entity expansion, includes or fetching. Accept one grammar only.
    if (/<[!?]|&/.test(text)) return 'xml-policy';
    const fields = /^<receipt><ref>([A-Za-z0-9_-]+)<\/ref><total>(\d+)<\/total><\/receipt>$/.exec(text);
    if (!fields) return 'structure';
    ref = fields[1];
    total = Number(fields[2]);
  } else {
    let value;
    try { value = JSON.parse(text); } catch { return 'structure'; }
    if (Object.keys(value).length !== 2) return 'schema';
    ({ ref, total } = value);
  }
  if (!validId(ref) || !Number.isSafeInteger(total) || total < 0) return 'schema';
  return { ref, total, format, size: bytes.length, sha256: digest(bytes) };
}

export function intake(files) {
  const records = [], failures = [];
  for (const [row, file] of bounded(files, 32).entries()) {
    const result = inspect(file ?? {});
    if (typeof result === 'string') failures.push({ row, code: result, action: 'quarantine' });
    else records.push({ row, ...result });
  }
  return { records, failures };
}

export function acceptance({ records, failures }) {
  assert.deepEqual(records.map(r => [r.ref, r.total, r.format]), [['R-41', 8700, 'xml'], ['R-42', 0, 'json']]);
  assert.equal(records[0].sha256, digest(receipt));
  assert.deepEqual(failures.map(f => f.code), ['structure', 'xml-policy', 'size', 'type']);
  assert.ok(failures.every(f => f.action === 'quarantine'));
  const trial = intake([
    { name: '../other.xml', bytes: fixture[0].bytes }, { name: 'bad.xml', bytes: Buffer.from([255]) },
    { name: 'cap.xml', bytes: Buffer.from(receipt.padEnd(512)) },
    { name: 'bad.json', bytes: Buffer.from('{"ref":"R-4","total":-1}') },
  ]);
  assert.equal(trial.records[0].size, 512);
  assert.deepEqual(trial.failures.map(f => f.code), ['name', 'encoding', 'schema']);
}
export const main = () => report('P-025', () => intake(fixture), acceptance);
if (import.meta.main) await main();
