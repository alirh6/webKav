import assert from 'node:assert/strict';
import { crawl } from './solution.mjs';

export async function accept({ records, errors, attempted, stop, skipped }) {
  assert.deepEqual(records, [
    { path: '/atlas/', parent: null, title: 'کویرهای ایران' },
    { path: '/atlas/lut', parent: '/atlas/', title: 'لوت' },
    { path: '/atlas/kavir', parent: '/atlas/', title: 'دشت کویر' },
    { path: '/atlas/kaluts', parent: '/atlas/lut', title: 'کلوت‌های شهداد' },
  ]);
  assert.deepEqual(errors, [{ path: '/atlas/dry-lake', status: 404, code: 'RESPONSE' }]);
  assert.equal(attempted, 5);
  assert.equal(stop, 'EXHAUSTED');
  assert.deepEqual(skipped, { duplicate: 4, outside: 2, budget: 0 });
  const calls = [];
  const fresh = await crawl(async path => {
    calls.push(path);
    return { status: 200, type: 'text/html', body: '<h1>Index</h1><a href="a"></a><a href="a#b"></a><a href="b"></a><a href="?v=2"></a>' };
  }, 2);
  assert.deepEqual(calls, ['/atlas/', '/atlas/a']);
  assert.equal(fresh.stop, 'PAGE_BUDGET');
  assert.deepEqual(fresh.skipped, { duplicate: 3, outside: 2, budget: 2 });
  await assert.rejects(crawl(() => {}, 0), /page budget/);
}
