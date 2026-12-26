import assert from 'node:assert/strict';
import { extract } from './solution.mjs';

export function accept({ records, errors }) {
  assert.deepEqual(records, [
    { cardNumber: 1, isbn: '9780141439518', title: 'Pride & Prejudice', pence: 799 },
    { cardNumber: 4, isbn: '9780141439471', title: 'Frankenstein', pence: 650 },
  ]);
  assert.deepEqual(errors, [{ cardNumber: 2, fields: ['pence'] }, { cardNumber: 3, fields: ['title'] }]);
  const page = price => `<main id="books"><article data-isbn="9780141439518"><h2>A\n B</h2>${price}</article></main>`;
  const free = '<data class="price" value="0"></data>';
  assert.equal(extract(page(free)).records[0].pence, 0);
  assert.deepEqual(extract(page(free + free)).errors[0].fields, ['pence']);
  assert.equal(extract('<main></main>').errors[0].code, 'NO_CARDS');
}
