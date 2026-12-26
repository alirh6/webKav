import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { compareTitles, knownPdf } from './document-samples.mjs';

function readPage(program, args) {
  const result = spawnSync(program, args, {
    input: knownPdf(), encoding: 'utf8', timeout: 5000, maxBuffer: 32768,
    windowsHide: true, shell: false, env: { ...process.env, LC_ALL: 'C' },
  });
  if (result.error?.code === 'ENOENT') throw Error('برای تمرین اختیاری، ابزار ' + program + ' از مجموعهٔ Poppler باید در مسیر فرمان‌ها باشد.');
  if (result.error) throw result.error;
  if (result.status !== 0) throw Error(program + ': ' + (result.stderr.trim() || 'reader failed'));
  return result.stdout;
}

const lines = (value) => value.split(/[\r\n\f]+/).map((line) => line.trim().replace(/\s+/g, ' ')).filter(Boolean);

export function readFixture() {
  const info = readPage('pdfinfo', ['-enc', 'UTF-8', '-']);
  const raw = lines(readPage('pdftotext', ['-raw', '-enc', 'UTF-8', '-', '-']));
  const layout = lines(readPage('pdftotext', ['-layout', '-enc', 'UTF-8', '-', '-']));
  const title = /^Title:[ \t]*(.+)$/m.exec(info)?.[1]?.trim() ?? null;
  const pages = Number(/^Pages:[ \t]*(\d+)/m.exec(info)?.[1]);
  const heading = layout[0] ?? null;
  return { title, titleSource: 'pdfinfo:Title', pages, raw, layout, heading, headingSource: 'page:1/layout:1',
    comparison: compareTitles(title, heading) };
}

if (import.meta.main) {
  const document = readFixture();
  assert.equal(document.pages, 1);
  assert.equal(document.title, 'Water Report');
  assert.deepEqual(document.raw, ['South 9', 'Station readings', 'North 12']);
  assert.deepEqual(document.layout, ['Station readings', 'North 12', 'South 9']);
  assert.equal(document.comparison, 'review');
  console.log(JSON.stringify(document, null, 2));
}
