import assert from 'node:assert/strict';
import { load } from 'cheerio';
import { checkpoint, workspace, report } from './lab.mjs';

const fixture = [
  `<ul><li data-sku="B12"><b> دفتر </b><span>۱۲</span></li>
       <li data-sku="C07"><b>مداد</b><span>نامشخص</span></li></ul>`,
  `<ul><li data-sku="B12"><b>دفتر</b><span>12</span></li>
       <li data-sku="M01"><b>ماژیک</b><span>۰</span></li></ul>`,
  `<ul><li data-sku="T43"><b>تراش</b><span>7</span></li></ul>`,
];

function extract(html, page, state) {
  const $ = load(html);
  const rows = $('ul > li');
  if (!rows.length) throw new Error('missing inventory');
  rows.each((row, element) => {
    const source = { page, row: row + 1 };
    const item = $(element);
    const sku = item.attr('data-sku');
    const name = item.children('b').text().trim();
    const raw = item.children('span').text().trim();
    const count = raw.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
    if (!/^[A-Z]\d{2}$/.test(sku ?? '') || !name || item.children('span').length !== 1 || !/^\d{1,5}$/.test(count)) {
      state.failures.push({ source, reason: 'invalid-item' });
    } else if (state.records.some(record => record.sku === sku)) {
      state.failures.push({ source, reason: 'duplicate-sku' });
    } else {
      state.records.push({ sku, name, quantity: Number(count), source });
    }
  });
}

export async function pipeline(dir, pages, interruptPage) {
  if (!Array.isArray(pages) || pages.length > 20 || pages.some(p => typeof p !== 'string' || p.length > 8192)) {
    throw new RangeError('inventory bounds');
  }
  const store = checkpoint(dir, { schema: 1, pages });
  const state = await store.read({ cursor: 0, records: [], failures: [] });
  const processed = [];
  while (state.cursor < pages.length) {
    const page = state.cursor + 1;
    extract(pages[state.cursor], page, state);
    state.cursor = page;
    await store.commit(state, page === interruptPage);
    processed.push(page);
  }
  return { ...state, processed };
}

export async function acceptance() {
  return workspace(async dir => {
    await assert.rejects(pipeline(dir, fixture, 2), /interrupted before publish/);
    await assert.rejects(pipeline(dir, fixture.slice(1)), /fixture changed/);
    const result = await pipeline(dir, fixture);
    assert.deepEqual(result.processed, [2, 3]);
    assert.deepEqual(result.records, [
      { sku: 'B12', name: 'دفتر', quantity: 12, source: { page: 1, row: 1 } },
      { sku: 'M01', name: 'ماژیک', quantity: 0, source: { page: 2, row: 2 } },
      { sku: 'T43', name: 'تراش', quantity: 7, source: { page: 3, row: 1 } },
    ]);
    assert.deepEqual(result.failures, [
      { source: { page: 1, row: 2 }, reason: 'invalid-item' },
      { source: { page: 2, row: 1 }, reason: 'duplicate-sku' },
    ]);
    assert.deepEqual(await pipeline(dir, fixture), { ...result, processed: [] });
    const clean = await workspace(d => pipeline(d, fixture));
    assert.deepEqual(clean, { ...result, processed: [1, 2, 3] });
    await assert.rejects(workspace(d => pipeline(d, ['<main>empty</main>'])), /missing inventory/);
    return result;
  });
}

if (import.meta.main) await report('P-013', acceptance);
