import assert from 'node:assert/strict';
import { bounded, report } from './lab.mjs';

// Single-item excerpts. The PDF has a previously exported metadata sidecar, not a live reader.
export const fixture = [
  { format: 'html', body: '<article data-doi="10.1234/Lake" data-date="2025-05-01T01:00:00+03:30">Water in lakes</article>' },
  { format: 'api', body: '{"doi":"10.1234/lake","title":"Water in lakes","date":"2025-04-30T21:30:00Z"}' },
  { format: 'rss', body: '<item><guid>10.1234/river</guid><title>River water</title><dc:date>2025-05-02T11:00:00-04:00</dc:date></item>' },
  { format: 'atom', body: '<entry><id>10.1234/clay</id><title>Clay minerals</title><updated>2025-04-10T15:00:00Z</updated></entry>' },
  { format: 'pdf', body: '%PDF-1.4\n% local metadata sample\n%%EOF',
    metadata: { doi: '10.1234/rain', title: 'Water in lakes', date: '2025-05-03T10:00:00Z' } },
  { format: 'api', body: '{"doi":"10.1234/snow","title":"Snow","date":"2025-05-01T01:00:00"}' },
];

function unpack({ format, body, metadata }) {
  if (typeof body !== 'string' || body.length > 2048) return;
  if (format === 'api') {
    try { return JSON.parse(body); } catch { return; }
  }
  if (format === 'pdf') return body.startsWith('%PDF-') && body.endsWith('%%EOF') ? metadata : null;
  if (format === 'html') {
    const match = /^<article data-doi="([^"]+)" data-date="([^"]+)">([^<]+)<\/article>$/.exec(body);
    if (match) return { doi: match[1], title: match[3], date: match[2] };
  }
  const fields = format === 'rss'
    ? /^<item><guid>([^<]+)<\/guid><title>([^<]+)<\/title><dc:date>([^<]+)<\/dc:date><\/item>$/.exec(body)
    : format === 'atom' && /^<entry><id>([^<]+)<\/id><title>([^<]+)<\/title><updated>([^<]+)<\/updated><\/entry>$/.exec(body);
  if (fields) return { doi: fields[1], title: fields[2], date: fields[3] };
}

function toUtc(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:Z|[+-](?:(?:0\d|1[0-3]):[0-5]\d|14:00))$/.test(date)) return;
  const day = date.slice(0, 10);
  if (!Number.isFinite(Date.parse(date)) || new Date(day).toISOString().slice(0, 10) !== day) return;
  return new Date(date).toISOString();
}

export function monitor(inputs, query = 'water') {
  if (typeof query !== 'string' || query.length > 80) throw new RangeError('query');
  const papers = new Map(), failures = [];
  for (const [row, input] of bounded(inputs).entries()) {
    const { doi, title, date } = unpack(input) ?? {};
    if (typeof doi !== 'string' || !/^10\.\d{4,9}\/[a-z0-9._-]{1,64}$/i.test(doi) ||
        typeof title !== 'string' || !title.trim() || title.length > 128) {
      failures.push({ row, code: 'metadata' });
      continue;
    }
    const utc = toUtc(date);
    if (!utc) {
      failures.push({ row, code: 'date' });
      continue;
    }
    const id = doi.toLowerCase();
    const paper = papers.get(id) ?? { id, title: title.trim(), latest: utc, observations: [] };
    paper.observations.push({ row, format: input.format, doi, date, utc });
    if (utc > paper.latest) Object.assign(paper, { title: title.trim(), latest: utc });
    papers.set(id, paper);
  }
  const records = [...papers.values()].sort((a, b) => Date.parse(b.latest) - Date.parse(a.latest));
  const matches = records.filter(r => r.title.toLowerCase().includes(query.trim().toLowerCase())).map(r => r.id);
  return { records, failures, matches };
}

export function acceptance({ records, failures, matches }) {
  assert.equal(records.length, 4);
  assert.deepEqual(matches, ['10.1234/rain', '10.1234/river', '10.1234/lake']);
  const lake = records.find(r => r.id === '10.1234/lake');
  assert.deepEqual(lake.observations.map(o => o.date), ['2025-05-01T01:00:00+03:30', '2025-04-30T21:30:00Z']);
  assert.equal(lake.observations[0].utc, lake.observations[1].utc);
  assert.deepEqual(failures, [{ row: 5, code: 'date' }]);
  const update = { format: 'api', body: JSON.stringify({ doi: lake.id, title: 'Revised', date: '2026-01-01T00:00:00Z' }) };
  const result = monitor([update, fixture[0], { ...fixture[4], body: '%PDF-' },
    { ...update, body: update.body.replace('01-01', '02-30') }], 'REVIS');
  assert.deepEqual(result.matches, [lake.id]);
  assert.deepEqual(result.failures.map(f => f.code), ['metadata', 'date']);
}
export const main = () => report('P-B', () => monitor(fixture), acceptance);
if (import.meta.main) await main();
