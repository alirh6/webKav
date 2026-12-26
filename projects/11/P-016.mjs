import assert from 'node:assert/strict';
import { origin, withChrome, withContext } from './browser.mjs';
import { report } from './lab.mjs';

const fixture = {
  '/': `<table aria-label="کالا"><tbody>
    <tr data-sku="L02"><td>چراغ</td></tr><tr data-sku="B19"><td>باتری</td></tr>
  </tbody></table>
  <iframe title="انبار" src="/stock"></iframe><iframe title="نمونه" src="/demo"></iframe>`,
  '/stock': `<stock-view data-branch="west"></stock-view><script>
    document.querySelector('stock-view').attachShadow({ mode: 'open' }).innerHTML =
      '<table><tbody><tr data-sku="B19"><td>17</td></tr><tr data-sku="L02"><td>0</td></tr></tbody></table>';
  </script>`,
  '/demo': `<stock-view data-branch="demo"><table><tr data-sku="L02"><td>800</td></tr></table></stock-view>`,
};

export function inventory(browser, pages, frameTitle = 'انبار') {
  return withContext(browser, pages, async context => {
    const page = await context.newPage();
    await page.goto(`${origin}/`);
    const frame = page.getByTitle(frameTitle, { exact: true });
    const fail = reason => ({ records: [], failures: [{ reason }] });
    if (await frame.count() !== 1) return fail('missing-frame');
    const west = frame.contentFrame().locator('stock-view[data-branch="west"]');
    if (await west.count() !== 1) return fail('wrong-branch');
    const rows = table => table.getByRole('row').evaluateAll(elements => elements.map(el => ({
      sku: el.dataset.sku, value: el.cells.length === 1 ? el.cells[0].textContent.trim() : '',
    })));
    const names = await rows(page.getByRole('table', { name: 'کالا' }));
    const stock = await rows(west.getByRole('table'));
    const bySku = new Map(stock.map(r => [r.sku, r.value]));
    if (!names.length || !stock.length || new Set(names.map(r => r.sku)).size !== names.length || bySku.size !== stock.length) {
      return fail('missing-or-ambiguous-rows');
    }
    const records = [];
    const failures = [];
    for (const { sku, value: name } of names) {
      const count = bySku.get(sku);
      if (!name || !/^[A-Z]\d{2}$/.test(sku) || !/^\d{1,5}$/.test(count)) failures.push({ sku, reason: 'unmatched-or-invalid' });
      else records.push({ sku, name, quantity: Number(count), branch: 'west' });
    }
    return { records, failures };
  });
}

export async function acceptance() {
  return withChrome(async browser => {
    const result = await inventory(browser, fixture);
    assert.deepEqual(result, { records: [
      { sku: 'L02', name: 'چراغ', quantity: 0, branch: 'west' },
      { sku: 'B19', name: 'باتری', quantity: 17, branch: 'west' },
    ], failures: [] });
    assert.deepEqual(await inventory(browser, fixture, 'نمونه'), { records: [], failures: [{ reason: 'wrong-branch' }] });
    const changed = { ...fixture, '/stock': fixture['/stock'].replace('B19', 'T42') };
    assert.deepEqual(await inventory(browser, changed), {
      records: [result.records[0]], failures: [{ sku: 'B19', reason: 'unmatched-or-invalid' }],
    });
    const duplicate = { ...fixture, '/stock': fixture['/stock'].replace('B19', 'L02') };
    assert.deepEqual((await inventory(browser, duplicate)).records, []);
    return result;
  });
}

if (import.meta.main) await report('P-016', acceptance);
