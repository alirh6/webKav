import { load } from 'cheerio';
import { laboratory } from '../http.mjs';

const atlas = new Map([
  ['/atlas/', '<h1>کویرهای ایران</h1><a href="lut">لوت</a><a href="kavir">دشت کویر</a><a href="lut#map">نقشه</a><a href="/about">درباره</a>'],
  ['/atlas/lut', '<h1>لوت</h1><a href="./">فهرست</a><a href="kaluts">کلوت‌ها</a>'],
  ['/atlas/kavir', '<h1>دشت کویر</h1><a href="lut">لوت</a><a href="//127.0.0.1:8123/atlas/other">آرشیو</a><a href="dry-lake">دریاچه</a>'],
  ['/atlas/kaluts', '<h1>کلوت‌های شهداد</h1><a href="#top">بالا</a>'],
]);

// Logical origin for URL resolution only. The HTTP adapter owns the physical port.
const origin = 'http://127.0.0.1';
const root = '/atlas/';
export async function crawl(request, limit = 8) {
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) throw new RangeError('page budget');
  const queue = [{ path: root, parent: null }];
  const seen = new Set([root]);
  const records = [], errors = [];
  const skipped = { duplicate: 0, outside: 0, budget: 0 };
  while (queue.length) {
    const { path, parent } = queue.shift();
    let reply;
    try { reply = await request(path); }
    catch { errors.push({ path, code: 'NETWORK' }); continue; }
    if (reply.status !== 200 || reply.type !== 'text/html') {
      errors.push({ path, status: reply.status, code: 'RESPONSE' });
      continue;
    }
    const $ = load(reply.body);
    const title = $('h1').text().trim();
    if ($('h1').length !== 1 || !title) {
      errors.push({ path, code: 'SCHEMA' });
      continue;
    }
    records.push({ path, parent, title });
    for (const node of $('a[href]').toArray()) {
      const url = URL.parse($(node).attr('href'), origin + path);
      if (!url || url.origin !== origin || url.username || url.password || url.search || !/^\/atlas\/[a-z-]{0,64}$/.test(url.pathname)) {
        skipped.outside++;
        continue;
      }
      // Scope excludes queries; pathname therefore identifies a page without fragments.
      const key = url.pathname;
      if (seen.has(key)) { skipped.duplicate++; continue; }
      if (seen.size >= limit) { skipped.budget++; continue; }
      seen.add(key);
      queue.push({ path: key, parent: path });
    }
  }
  return { records, errors, skipped, attempted: seen.size, stop: skipped.budget ? 'PAGE_BUDGET' : 'EXHAUSTED' };
}

export function demo() {
  return laboratory(path => atlas.has(path) ? { type: 'text/html', body: atlas.get(path) } : { status: 404, body: '' },
    async request => ({ source: 'loopback /atlas/ (P-010/solution.mjs)', ...await crawl(request) }));
}
