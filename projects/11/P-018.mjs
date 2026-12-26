import assert from 'node:assert/strict';
import { origin, withChrome, withContext } from './browser.mjs';
import { report } from './lab.mjs';

const fixture = [
  { account: 'reader-a', theme: 'paper', shelf: 'history' },
  { account: 'reader-b', theme: 'night', shelf: 'poetry' },
];
const pages = { '/library': `<!doctype html><main><h1>کتابخانه</h1><output></output></main>
  <script>
    const theme = document.cookie.split('; ').find(x => x.startsWith('theme='))?.slice(6);
    const shelf = localStorage.getItem('shelf');
    document.querySelector('output').textContent = (theme || '-') + '/' + (shelf || '-');
  </script>` };

// Only synthetic display preferences, never authentication state or a real profile.
export async function readLibraries(contexts) {
  const tabs = await Promise.all(contexts.map(async (context, i) => {
    const page = await context.newPage();
    await page.goto(`${origin}/library`);
    const initial = await page.locator('output').innerText();
    return { page, initial, profile: fixture[i] };
  }));
  if (tabs.some(t => t.initial !== '-/-')) return { records: [], failures: ['not-empty'] };
  await Promise.all(tabs.map(({ page, profile }) => page.evaluate(({ theme, shelf }) => {
    document.cookie = `theme=${theme}; Path=/; SameSite=Strict`;
    localStorage.setItem('shelf', shelf);
  }, profile)));
  // Both writes must finish before either read. A single shared context cannot pass.
  const checks = await Promise.all(tabs.map(async ({ page, profile }) => {
    await page.reload();
    return (await page.locator('output').innerText()) === `${profile.theme}/${profile.shelf}`;
  }));
  if (!checks.every(Boolean)) return { records: [], failures: ['preference-mismatch'] };
  return { records: tabs.map(({ profile }) => ({ account: profile.account, verified: true })), failures: [] };
}

export async function acceptance() {
  return withChrome(async browser => {
    const result = await withContext(browser, pages, a => withContext(browser, pages, b => readLibraries([a, b])));
    assert.deepEqual(result, { records: [
      { account: 'reader-a', verified: true }, { account: 'reader-b', verified: true },
    ], failures: [] });
    await withContext(browser, pages, async shared => {
      assert.deepEqual(await readLibraries([shared, shared]), { records: [], failures: ['preference-mismatch'] });
      assert.deepEqual(await readLibraries([shared, shared]), { records: [], failures: ['not-empty'] });
    });
    assert.equal(browser.contexts().length, 0);
    return result;
  });
}

if (import.meta.main) await report('P-018', acceptance);
