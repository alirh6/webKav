import { chromium } from 'playwright';

export const origin = 'http://127.0.0.1';

export async function withChrome(run) {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try { return await run(browser); }
  finally { await browser.close(); }
}

// Serve the in-memory fixture at a stable origin for browser storage. No server,
// DNS lookup, redirects or fallback to the network, including for subresources.
export async function withContext(browser, pages, run) {
  const routes = new Map();
  for (const [path, body] of Object.entries(pages)) {
    if (!/^\/[a-z0-9./-]*$/.test(path) || typeof body !== 'string' || body.length > 32768) {
      throw new RangeError('fixture bounds');
    }
    routes.set(origin + path, body);
  }
  const context = await browser.newContext({ serviceWorkers: 'block', acceptDownloads: true });
  try {
    context.setDefaultTimeout(4000);
    await context.route('**/*', route => {
      const url = route.request().url();
      if (!routes.has(url) || route.request().method() !== 'GET') return route.abort();
      const mime = url.endsWith('.json') ? 'application/json' : 'text/html';
      return route.fulfill({ contentType: `${mime}; charset=utf-8`, body: routes.get(url) });
    });
    return await run(context);
  } finally {
    await context.close();
  }
}
