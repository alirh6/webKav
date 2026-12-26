import assert from 'node:assert/strict';
import { load } from 'cheerio';
import { report } from './lab.mjs';

const fixture = {
  before: { status: 200, html: `
    <article><h2>چای</h2><b class="price">650</b></article>
    <article><h2>قهوه</h2><b class="price">950</b></article>
    <article><h2>شیر</h2><b class="price">300</b></article>` },
  after: { status: 200, html: `
    <article><h2>چای</h2><b class="amount">670</b></article>
    <article><h2>قهوه</h2><b class="price"> </b></article>
    <article><h2>شیر</h2><b class="price">350</b></article>` },
};

function inspect({ status, html }) {
  if (status !== 200) return { status, issue: 'transport' };
  if (typeof html !== 'string' || html.length > 16384) throw new RangeError('document bounds');
  const $ = load(html);
  const cards = $('article');
  if (!cards.length) return { status, issue: 'no-cards' };
  const invalid = { name: 0, price: 0 };
  const records = [];
  const failures = [];
  cards.each((index, el) => {
    const card = $(el);
    const names = card.find('h2');
    const prices = card.find('.price');
    const name = names.text().trim();
    const price = prices.text().trim();
    const fields = [];
    if (names.length !== 1 || !name) fields.push('name');
    if (prices.length !== 1 || !/^\d{1,8}$/.test(price)) fields.push('price');
    for (const field of fields) invalid[field]++;
    if (fields.length) failures.push({ index, fields });
    else records.push({ index, name, price: Number(price) });
  });
  return { status, total: cards.length, invalid, records, failures };
}

export function compare(before, after, threshold = 0.5) {
  if (!(threshold > 0 && threshold <= 1)) throw new RangeError('threshold');
  const old = inspect(before);
  const next = inspect(after);
  if (old.issue || next.issue) {
    return { records: [], failures: [{ stage: old.issue ? 'before' : 'after', issue: old.issue ?? next.issue }], alerts: ['not-comparable'] };
  }
  const rates = Object.keys(old.invalid).map(field => {
    const previous = old.invalid[field] / old.total;
    const current = next.invalid[field] / next.total;
    return { field, previous, current, delta: current - previous };
  });
  return {
    ...next, previousTotal: old.total, rates,
    alerts: rates.filter(m => m.current >= threshold).map(m => m.field),
  };
}

export async function acceptance() {
  const { before, after } = fixture;
  const result = compare(before, after);
  assert.deepEqual(result.records, [{ index: 2, name: 'شیر', price: 350 }]);
  assert.deepEqual(result.alerts, ['price']);
  assert.deepEqual(result.rates[1], { field: 'price', previous: 0, current: 2 / 3, delta: 2 / 3 });
  assert.equal(result.failures.length, 2);
  assert.deepEqual(compare(before, { ...before, html: before.html.replace('650', '780') }).alerts, []);
  assert.equal(compare(before, { status: 503 }).failures[0].issue, 'transport');
  assert.equal(compare(before, { status: 200, html: '<main></main>' }).failures[0].issue, 'no-cards');
  const ambiguous = { ...before, html: before.html.replace('650', '650</b><b class="price">900') };
  assert.deepEqual(compare(before, ambiguous, 1 / 3).alerts, ['price']);
  return result;
}

if (import.meta.main) await report('P-014', acceptance);
