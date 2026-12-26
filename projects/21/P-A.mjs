import assert from 'node:assert/strict';
import { bounded, report, validId } from './lab.mjs';

const shop = (day, amount, currency = 'IRR') => ({ day, source: 'shop', sku: 'tea',
  body: `<span class="price" data-unit="${currency}">${amount}</span>` });
const coop = (day, price) => ({ day, source: 'coop', sku: 'tea', body: { price, unit: 'TOMAN' } });
export const fixture = [
  shop(1, '125,000'), coop(1, '12000'), shop(2, ''), coop(2, '12000'),
  shop(3, '2', 'USD'), { ...shop(4, '99'), body: '<div class="offer">99</div>' },
  shop(5, '119000'), coop(5, '12300'),
];

function priceInRials(row) {
  let raw, unit;
  if (row.source === 'shop' && typeof row.body === 'string' && row.body.length <= 256) {
    const match = /^<span class="price" data-unit="([A-Z]+)">([^<]*)<\/span>$/.exec(row.body);
    if (!match) return 'layout';
    [, unit, raw] = match;
  } else if (row.source === 'coop') {
    ({ price: raw, unit } = row.body ?? {});
  } else return 'adapter';
  if (unit !== 'IRR' && unit !== 'TOMAN') return 'currency';
  if (typeof raw !== 'string' || raw.length > 20 || !/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(raw)) return 'amount';
  const value = Number(raw.replaceAll(',', '')) * (unit === 'IRR' ? 1 : 10);
  return Number.isSafeInteger(value) && value > 0 ? value : 'amount';
}

export function track(rows) {
  const records = [], failures = [], changes = [], latest = new Map();
  for (const [row, input] of bounded(rows).entries()) {
    const { day, source, sku } = input;
    if (!validId(sku) || !Number.isSafeInteger(day) || day < 1) {
      failures.push({ row, code: 'identity' });
      continue;
    }
    const irr = priceInRials(input);
    if (typeof irr === 'string') {
      failures.push({ row, code: irr });
      continue;
    }
    const key = `${source}:${sku}`, old = latest.get(key);
    if (old && day <= old.day) {
      failures.push({ row, code: 'stale' });
      continue;
    }
    const observation = { row, day, source, sku, irr };
    if (old && old.irr !== irr) changes.push({ source, sku, from: old.day, to: day, delta: irr - old.irr });
    latest.set(key, observation);
    records.push(observation);
  }
  return { records, failures, changes };
}

export function acceptance({ records, failures, changes }) {
  assert.deepEqual(records.map(r => r.irr), [125000, 120000, 120000, 119000, 123000]);
  assert.deepEqual(failures.map(f => f.code), ['amount', 'currency', 'layout']);
  assert.deepEqual(changes, [
    { source: 'shop', sku: 'tea', from: 1, to: 5, delta: -6000 },
    { source: 'coop', sku: 'tea', from: 2, to: 5, delta: 3000 },
  ]);
  const next = track([shop(1, '10'), shop(2, '1', 'TOMAN'), { ...shop(3, '50'), sku: 'coffee' },
    shop(4, '1,00'), shop(1, '100'), coop(1, '9007199254740991')]);
  assert.deepEqual(next.changes, []);
  assert.deepEqual(next.failures.map(f => f.code), ['amount', 'stale', 'amount']);
}
export const main = () => report('P-A', () => track(fixture), acceptance);
if (import.meta.main) await main();
