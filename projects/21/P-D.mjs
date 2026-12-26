import assert from 'node:assert/strict';
import { appendFile, readFile, rename, stat, truncate, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { digest, report, workspace } from './lab.mjs';
import { compareTitles, describeSample, knownPdf, knownWord } from './document-samples.mjs';

const cap = 1024, chunk = 32;
function sample(type, body) {
  const bytes = Buffer.from(body);
  return { type, bytes, expected: bytes.length, hash: digest(bytes) };
}
export const fixture = [
  sample('pdf', knownPdf()),
  sample('wordml', knownWord()),
  sample('pdf', '%PDF-1.4\n1 0 obj\n<< /Title (Damaged) >>'),
  sample('pdf', 'x'.repeat(cap + 1)),
];

async function readSmall(path) {
  try {
    if ((await stat(path)).size > cap) throw new Error('oversized stage');
    return await readFile(path);
  } catch (e) { if (e.code !== 'ENOENT') throw e; }
}

// Each transfer owns one private directory; receipt is the only resume authority.
export async function transfer(dir, { type, expected, hash, bytes }, available = expected) {
  if (!Buffer.isBuffer(bytes) || !Number.isInteger(expected) || expected < 1 ||
      expected > cap || bytes.length > expected) return { code: 'size' };
  if (!Number.isInteger(available) || available < 0 || available > expected) throw new RangeError('available');
  const part = join(dir, 'draft.part'), receipt = join(dir, 'receipt.json'), final = join(dir, 'published.bin');
  const published = await readSmall(final);
  if (published) {
    const info = describeSample(published);
    if (published.length !== expected || digest(published) !== hash || info?.type !== type) return { code: 'revision' };
    return { ...info, size: expected, hash, resumedAt: expected };
  }
  const saved = await readSmall(receipt);
  const { hash: version, offset } = saved ? JSON.parse(saved) : { hash, offset: 0 };
  if (version !== hash) return { code: 'revision' };
  const prior = await readSmall(part) ?? Buffer.alloc(0);
  if (!Number.isInteger(offset) || offset < 0 || offset > expected || offset > prior.length ||
      !prior.subarray(0, offset).equals(bytes.subarray(0, offset))) return { code: 'checkpoint' };
  if (prior.length > offset) await truncate(part, offset); // discard uncommitted tail
  let next = offset;
  const end = Math.min(bytes.length, available);
  while (next < end) {
    const stop = Math.min(end, next + chunk);
    await appendFile(part, bytes.subarray(next, stop));
    await writeFile(`${receipt}.next`, JSON.stringify({ hash, offset: stop }));
    await rename(`${receipt}.next`, receipt);
    next = stop;
  }
  if (next < expected) return { code: 'partial', next };
  const complete = await readSmall(part);
  if (digest(complete) !== hash) return { code: 'checksum' };
  const info = describeSample(complete);
  if (!info || info.type !== type) return { code: 'format' };
  await rename(part, final);
  return { ...info, size: expected, hash, resumedAt: offset };
}

export async function demo() {
  const records = [], failures = [];
  for (const [row, file] of fixture.entries()) {
    const result = await workspace(async dir => {
      if (row === 0) {
        const interrupted = await transfer(dir, file, chunk);
        assert.deepEqual(interrupted, { code: 'partial', next: chunk });
        assert.equal(await readSmall(join(dir, 'published.bin')), undefined);
        await appendFile(join(dir, 'draft.part'), 'uncommitted');
      }
      return transfer(dir, file);
    });
    if (result.code) failures.push({ row, code: result.code });
    else records.push({ row, ...result });
  }
  return { records, failures };
}
export async function acceptance({ records, failures }) {
  assert.deepEqual(records.map(r => [r.type, r.title, r.resumedAt]), [['pdf', 'Water Report', 32], ['wordml', 'Station log', 0]]);
  assert.equal(records[0].titleSource, 'fixture-manifest');
  assert.equal(records[0].comparison, 'not-extracted');
  assert.equal(records[1].heading, 'Field notes');
  assert.equal(records[1].comparison, 'review');
  assert.notEqual(records[1].headingSource, records[1].titleSource);
  assert.equal(compareTitles(null, 'Field notes'), 'metadata-unavailable');
  assert.equal(compareTitles('Field notes', ''), 'heading-unavailable');
  assert.equal(compareTitles('Field notes', 'Field notes'), 'match');
  await workspace(async dir => {
    const unlisted = sample('pdf', fixture[0].bytes.toString().replace('South 9', 'South 8'));
    assert.equal((await transfer(dir, unlisted)).code, 'format');
    assert.equal(await readSmall(join(dir, 'published.bin')), undefined);
  });
  assert.deepEqual(failures, [{ row: 2, code: 'format' }, { row: 3, code: 'size' }]);
  await workspace(async dir => {
    const file = fixture[1];
    assert.equal((await transfer(dir, { ...file, bytes: file.bytes.subarray(0, 20) })).next, 20);
    assert.equal((await transfer(dir, fixture[0])).code, 'revision');
    await writeFile(join(dir, 'draft.part'), 'corrupt');
    assert.equal((await transfer(dir, file)).code, 'checkpoint');
  });
  await workspace(async dir => {
    const file = fixture[0];
    assert.equal((await transfer(dir, { ...file, hash: fixture[1].hash })).code, 'checksum');
    assert.equal(await readSmall(join(dir, 'published.bin')), undefined);
  });
  await workspace(async dir => {
    await transfer(dir, fixture[1]);
    assert.equal((await transfer(dir, fixture[1])).resumedAt, fixture[1].expected);
  });
}
export const main = () => report('P-D', demo, acceptance);
if (import.meta.main) await main();
