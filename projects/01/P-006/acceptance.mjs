import assert from 'node:assert/strict';
import { clean } from './solution.mjs';

export function accept({ records, errors }) {
  assert.deepEqual(records.map(({ row, title, toman }) => [row, title, toman]), [
    [1, 'کاغذ A4', 125000], [2, 'نمونهٔ چاپ', 0], [6, 'مداد', 4500],
  ]);
  assert.deepEqual(records[0].raw, { title: '  كاغذ  A4 ', price: '۱۲۵٬۰۰۰ تومان' });
  assert.deepEqual(errors.map(e => [e.row, e.code]), [[3, 'MISSING_PRICE'], [4, 'MISSING_PRICE'], [5, 'INVALID_PRICE']]);
  assert.equal('price' in errors[0].raw, false);
  const fresh = [0, null, '0 تومان', '9007199254740992', '12 ریال', false, -1].map(price => ({ title: 'کارت', price }));
  const out = clean(fresh);
  fresh[0].price = 5;
  assert.equal(out.records[0].raw.price, 0);
  assert.deepEqual(out.records.map(r => r.toman), [0, 0]);
  assert.deepEqual(out.errors.map(e => e.code), ['MISSING_PRICE', 'OUT_OF_RANGE', 'INVALID_PRICE', 'INVALID_PRICE', 'INVALID_PRICE']);
}
