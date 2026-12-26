import assert from 'node:assert/strict';
import { load } from 'cheerio';
import { BasicCrawler, Configuration, createBasicRouter, log, LogLevel, MemoryStorage } from 'crawlee';
import { origin, withChrome, withContext } from './browser.mjs';
import { report, workspace } from './lab.mjs';

const fixture = [
  { path: '/atlas', status: 200, html: '<article><h1>اطلس</h1><b class="price">730</b></article><script>void 0</script>' },
  { path: '/novel', status: 200, html: `<article data-price-pending><h1>رمان</h1></article>
    <script>queueMicrotask(() => {
      const book = document.querySelector('article');
      book.insertAdjacentHTML('beforeend', '<b class="price">310</b>');
      book.removeAttribute('data-price-pending');
    });</script>` },
  { path: '/poems', status: 200, html: '<article><h1>شعر</h1><b class="price">؟</b></article>' },
  { path: '/empty', status: 200, html: '<article><h1>فرهنگ</h1></article>' },
  { path: '/down', status: 503, html: '<article data-price-pending><h1>تاریخ</h1></article>' },
  { path: '/art', status: 200, html: `<article data-price-pending><h1>هنر</h1></article>
    <script>document.querySelector('article').removeAttribute('data-price-pending')</script>` },
];

function inspect(html) {
  const $ = load(html);
  const book = $('article');
  const name = book.find('h1');
  const title = name.text().trim();
  const price = book.find('.price');
  const value = price.text().trim();
  if (book.length !== 1 || name.length !== 1 || !title) return { reason: 'invalid-book' };
  if (price.length === 1 && /^\d{1,7}$/.test(value)) return { title, price: Number(value) };
  if (!price.length && book.is('[data-price-pending]')) return { reason: 'pending-price' };
  return { reason: 'invalid-price' };
}

export function crawl(pages) {
  if (!pages.length || pages.length > 12 || new Set(pages.map(p => p.path)).size !== pages.length ||
      pages.some(p => !/^\/[a-z]+$/.test(p.path) || p.html.length > 16384)) throw new Error('fixture bounds');
  return workspace(async dir => {
    const config = new Configuration({
      storageClient: new MemoryStorage({ localDataDirectory: dir, persistStorage: false, writeMetadata: false }),
      persistStorage: false, purgeOnStart: false, logLevel: LogLevel.OFF,
    });
    const records = [];
    const failures = [];
    const escalations = [];
    const router = createBasicRouter();
    const source = (page, label) => ({ url: origin + page.path, label, uniqueKey: label + page.path });
    const lookup = request => pages.find(p => origin + p.path === request.url);
    const finish = (path, route, data) => {
      if (data.reason) failures.push({ path, route, reason: data.reason });
      else records.push({ path, route, ...data });
    };
    router.addHandler('HTML', async ({ request, crawler }) => {
      const page = lookup(request);
      if (page.status !== 200) return finish(page.path, 'HTML', { reason: 'transport' });
      const data = inspect(page.html);
      if (data.reason !== 'pending-price') return finish(page.path, 'HTML', data);
      escalations.push({ path: page.path, reason: data.reason });
      await crawler.addRequests([source(page, 'BROWSER')]);
    });
    router.addHandler('BROWSER', async ({ request }) => {
      const { path, html } = lookup(request);
      const data = await withChrome(browser => withContext(browser, { [path]: html }, async context => {
        const tab = await context.newPage();
        await tab.goto(request.url);
        try {
          await tab.locator('article:not([data-price-pending])').waitFor({ state: 'attached' });
        } catch (error) {
          if (error.name !== 'TimeoutError') throw error;
          return { reason: 'render-timeout' };
        }
        return inspect(await tab.content());
      }));
      finish(path, 'BROWSER', data);
    });
    const crawler = new BasicCrawler({
      log: log.child({ level: LogLevel.OFF }),
      requestHandler: router, maxConcurrency: 1, maxRequestRetries: 0,
      maxRequestsPerCrawl: pages.length * 2, requestHandlerTimeoutSecs: 30,
    }, config);
    const stats = await crawler.run(pages.map(p => source(p, 'HTML')));
    assert.equal(stats.requestsFailed, 0);
    assert.equal(stats.requestsFinished, pages.length + escalations.length);
    const bySource = (a, b) => pages.findIndex(p => p.path === a.path) - pages.findIndex(p => p.path === b.path);
    return { records: records.sort(bySource), failures: failures.sort(bySource), escalations: escalations.sort(bySource) };
  });
}

export async function acceptance() {
  const result = await crawl(fixture);
  assert.deepEqual(result.records, [
    { path: '/atlas', route: 'HTML', title: 'اطلس', price: 730 },
    { path: '/novel', route: 'BROWSER', title: 'رمان', price: 310 },
  ]);
  assert.deepEqual(result.escalations, [
    { path: '/novel', reason: 'pending-price' }, { path: '/art', reason: 'pending-price' },
  ]);
  assert.deepEqual(result.failures, [
    { path: '/poems', route: 'HTML', reason: 'invalid-price' },
    { path: '/empty', route: 'HTML', reason: 'invalid-price' },
    { path: '/down', route: 'HTML', reason: 'transport' },
    { path: '/art', route: 'BROWSER', reason: 'invalid-price' },
  ]);
  const updated = await crawl([{ ...fixture[1], html: '<article data-price-pending><h1>رمان</h1><b class="price">0</b></article>' }]);
  assert.deepEqual(updated.escalations, []);
  assert.equal(updated.records[0].price, 0);
  return result;
}

if (import.meta.main) await report('P-020', acceptance);
