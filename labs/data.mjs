import assert from 'node:assert/strict';

export function validate(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return { error: 'object', path: '$' };
  for (const field of ['id', 'title']) {
    const path = `$.${field}`;
    if (!Object.hasOwn(value, field)) return { error: 'missing', path };
    if (field === 'id' && (!Number.isSafeInteger(value.id) || value.id < 1)) return { error: 'positive-integer', path };
    if (field === 'title' && (typeof value.title !== 'string' || !value.title.trim())) return { error: 'nonempty-string', path };
  }
  return { record: { id: value.id, title: value.title.trim() } };
}

function normalize({ id, raw }) {
  const search = raw.normalize('NFC').replace(/ي/g, 'ی').replace(/ك/g, 'ک')
    .replace(/[\u200e\u200f]/gu, '').replace(/[\s\u200c]+/gu, ' ').trim().toLowerCase();
  return { id, raw, search };
}

function deduplicate(rows) {
  const unique = new Map();
  for (const { url, payload, time } of rows) {
    const location = new URL(url, 'http://127.0.0.1');
    location.searchParams.delete('utm_source');
    location.searchParams.sort();
    const canonical = location.pathname + location.search;
    // Payload is a flat object in this exercise. Time is provenance, not identity.
    const key = JSON.stringify([canonical, Object.entries(payload).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)]);
    if (!unique.has(key)) unique.set(key, { canonical, payload, sources: [] });
    unique.get(key).sources.push({ url, time });
  }
  return [...unique.values()];
}

function resolve(rows) {
  const accepted = [], conflicts = [];
  const groups = Map.groupBy(rows, row => JSON.stringify([row.snapshot, row.id]));
  for (const group of groups.values()) {
    const [first] = group;
    const fields = ['title', 'price'].filter(field => group.some(item => item[field] !== first[field]));
    if (fields.length) conflicts.push({ id: first.id, snapshot: first.snapshot, fields, variants: group, policy: 'quarantine' });
    else accepted.push(first);
  }
  return { accepted, conflicts };
}

function receive({ type, length, chunks }) {
  const bytes = Buffer.concat(chunks.map(chunk => Buffer.from(chunk)));
  const reject = reason => ({ type, received: bytes.length, reason, committed: [] });
  if (length !== undefined && bytes.length !== length) return reject('length');
  if (type === 'download') return { type, received: bytes.length, committed: [bytes.toString('base64')] };
  const body = bytes.toString('utf8');
  if (type === 'ndjson' && !body.endsWith('\n')) return reject('unfinished-line');
  const lines = type === 'ndjson' ? body.slice(0, -1).split('\n') : [body];
  // Stage the entire response: no output from earlier lines survives a later parse failure.
  try { return { type, received: bytes.length, committed: lines.map(line => JSON.parse(line)) }; }
  catch { return reject('invalid-json'); }
}

export default {
  'API-002': {
    fixture: ['{"id":3,"title":"  باد "}', 'null', '{"id":4}', '{"id":"4","title":"برف"}', '{"id":1,"title":null}'],
    solve: bodies => bodies.map(body => validate(JSON.parse(body))),
    check(result) {
      assert.deepEqual(result, [ { record: { id: 3, title: 'باد' } }, { error: 'object', path: '$' },
        { error: 'missing', path: '$.title' }, { error: 'positive-integer', path: '$.id' }, { error: 'nonempty-string', path: '$.title' } ]);
      assert.deepEqual(validate({ id: 0, title: 'الف' }), { error: 'positive-integer', path: '$.id' });
    },
  },
  'TEXT-001': {
    fixture: [{ id: 'K-ي01', raw: '\u200fكتاب‌هاي من' }, { id: 'k-ی01', raw: 'کتاب های  من' },
      { id: 'EN-02', raw: '  Blue SKY ' }, { id: 'AR-03', raw: 'كتاب عربي' }],
    solve: rows => rows.map(normalize),
    check(result) {
      assert.deepEqual(result.map(item => item.search), ['کتاب های من', 'کتاب های من', 'blue sky', 'کتاب عربی']);
      assert.deepEqual(result.map(item => item.id), ['K-ي01', 'k-ی01', 'EN-02', 'AR-03']);
      assert.equal(result[0].raw, '\u200fكتاب‌هاي من');
      assert.equal(result[2].raw, '  Blue SKY ');
      for (const { search } of result) assert.equal(normalize({ raw: search }).search, search);
    },
  },
  'DATA-001': {
    fixture: [
      { url: '/item?b=2&a=1#top', payload: { title: 'باد', id: 9 }, time: 25 },
      { url: '/item?a=1&utm_source=list&b=2', payload: { id: 9, title: 'باد' }, time: 100 },
    ],
    solve: deduplicate,
    check(result) {
      assert.deepEqual(result, [{ canonical: '/item?a=1&b=2', payload: { id: 9, title: 'باد' },
        sources: [{ url: '/item?b=2&a=1#top', time: 25 }, { url: '/item?a=1&utm_source=list&b=2', time: 100 }] }]);
      assert.equal(deduplicate([{ url: '/a', payload: { id: 1 } }, { url: '/a', payload: { id: 2 } }, { url: '/b', payload: { id: 1 } }]).length, 3);
    },
  },
  'DATA-002': {
    fixture: [
      { snapshot: 1, id: 4, source: 'a', title: 'قلم', price: 20 }, { snapshot: 1, id: 4, source: 'b', title: 'مداد', price: 25 },
      { snapshot: 2, id: 4, source: 'a', title: 'قلم', price: 30 },
    ],
    solve: resolve,
    check({ accepted, conflicts }) {
      assert.deepEqual(accepted, [{ snapshot: 2, id: 4, source: 'a', title: 'قلم', price: 30 }]);
      assert.deepEqual(conflicts, [{ snapshot: 1, id: 4, fields: ['title', 'price'], policy: 'quarantine', variants: [
        { snapshot: 1, id: 4, source: 'a', title: 'قلم', price: 20 }, { snapshot: 1, id: 4, source: 'b', title: 'مداد', price: 25 },
      ] }]);
    },
  },
  'FAULT-004': {
    fixture: [
      { type: 'json', length: 12, chunks: ['{"id":1}'] },
      { type: 'ndjson', chunks: ['{"id":1}\n{"i', 'd":'] },
      { type: 'download', length: 6, chunks: ['ab', 'cd'] },
      { type: 'ndjson', chunks: ['{"id":1}\n{"i', 'd":2}\n'] },
    ],
    solve: cases => cases.map(receive),
    check(result) {
      assert.deepEqual(result, [ { type: 'json', received: 8, reason: 'length', committed: [] },
        { type: 'ndjson', received: 15, reason: 'unfinished-line', committed: [] },
        { type: 'download', received: 4, reason: 'length', committed: [] },
        { type: 'ndjson', received: 18, committed: [{ id: 1 }, { id: 2 }] } ]);
      assert.deepEqual(receive({ type: 'ndjson', chunks: ['1\n?\n'] }).committed, []);
    },
  },
};
