import assert from 'node:assert/strict';
import { report } from './lab.mjs';

const base = 'http://127.0.0.1/books';
const fixture = [
  '?sort=price&page=2&utm_source=flyer',
  'http://127.0.0.1:80/stock/../books?page=2&sort=price#top',
  '?page=2&sort=title', '?page=3&sort=price', '?page=2&sort=price#offer',
  '/outside?page=2', 'http://127.0.0.1:81/books', '?sort=title&coupon=summer',
];

export function key(raw) {
  if (typeof raw !== 'string' || !raw.trim() || raw.length > 1024 || !URL.canParse(raw, base)) return null;
  const url = new URL(raw, base);
  if (url.origin !== new URL(base).origin || url.pathname !== '/books' || url.username || url.password) return null;
  url.hash = '';
  url.searchParams.delete('utm_source');
  for (const [name, value] of url.searchParams) {
    if (!['page', 'sort', 'tag'].includes(name) || !/^[\p{L}\d -]{1,40}$/u.test(value)) return null;
  }
  // Stable by name: the order of repeated values can express priority.
  url.searchParams.sort();
  return url.href;
}

export function group(links) {
  if (!Array.isArray(links) || links.length > 100) throw new RangeError('links');
  const groups = new Map();
  const failures = [];
  links.forEach((link, index) => {
    const canonical = key(link);
    if (!canonical) return failures.push({ index, reason: 'outside-contract' });
    if (!groups.has(canonical)) groups.set(canonical, { canonical, indexes: [] });
    groups.get(canonical).indexes.push(index);
  });
  return { records: [...groups.values()], failures };
}

export async function acceptance() {
  const result = group(fixture);
  assert.deepEqual(result.records, [
    { canonical: `${base}?page=2&sort=price`, indexes: [0, 1, 4] },
    { canonical: `${base}?page=2&sort=title`, indexes: [2] },
    { canonical: `${base}?page=3&sort=price`, indexes: [3] },
  ]);
  assert.deepEqual(result.failures.map(x => x.index), [5, 6, 7]);
  for (const { canonical } of result.records) assert.equal(key(canonical), canonical);
  const tags = group(['?tag=art&tag=design', '?tag=design&tag=art', '?tag=art', '?tag=art&tag=art']);
  assert.equal(tags.records.length, 4);
  assert.equal(key('?tag=web%20design'), key('?tag=web+design'));
  assert.equal(key('http://['), null);
  assert.equal(key('http://reader@127.0.0.1/books'), null);
  assert.deepEqual(group(fixture), result);
  return result;
}

if (import.meta.main) await report('P-012', acceptance);
