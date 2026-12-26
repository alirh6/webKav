import assert from 'node:assert/strict';
import { combine } from './solution.mjs';

export function accept({ records, errors }) {
  assert.deepEqual(records, [
    { table: 1, row: 1, city: 'رشت', product: 'برنج هاشمی', units: 18 },
    { table: 1, row: 2, city: 'رشت', product: 'چای سیاه', units: 0 },
    { table: 2, row: 1, city: 'یزد', product: 'چای سیاه', units: 7 },
  ]);
  assert.deepEqual(errors, [{ table: 2, row: 2, code: 'BAD_ROW' }]);
  const page = `<table data-stock><thead><tr><th>محصول</th><th>شهر</th><th>تعداد</th></tr></thead>
    <tbody><tr><td>چای</td><td>قم</td><td>3</td></tr></tbody></table>`;
  assert.deepEqual(combine(page).records[0], { table: 1, row: 1, city: 'قم', product: 'چای', units: 3 });
  assert.equal(combine(page.replace('شهر', 'محصول')).errors[0].code, 'BAD_HEADER');
  assert.equal(combine(page.replace('<td>', '<td colspan="1000">')).errors[0].code, 'BAD_SPAN');
}
