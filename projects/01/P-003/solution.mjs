import { load } from 'cheerio';
import { html } from '../files.mjs';

const base = new URL('http://127.0.0.1/rail/routes/list?page=1');
const keys = new Set(['date', 'via', 'class', 'page']);

export function frontier(markup) {
  const $ = load(markup);
  const seen = new Set([base.href]);
  const records = [], errors = [];
  $('a[href]').each((i, node) => {
    const anchor = i + 1;
    const href = $(node).attr('href').trim();
    const reject = code => { errors.push({ anchor, code }); };
    if (!href || href.startsWith('#')) return reject('EMPTY_OR_FRAGMENT');
    const url = URL.parse(href, base);
    if (!url) return reject('INVALID_URL');
    if (url.origin !== base.origin || url.username || url.password || !url.pathname.startsWith('/rail/')) {
      return reject('OUT_OF_SCOPE');
    }
    if ([...url.searchParams.keys()].some(key => !keys.has(key))) return reject('UNKNOWN_QUERY');
    url.hash = '';
    if (seen.has(url.href)) return reject('DUPLICATE');
    seen.add(url.href);
    records.push({ anchor, url: url.href });
  });
  return { records, errors };
}

export async function demo() {
  return { source: 'P-003/fixture.html', base: base.href, ...frontier(await html(import.meta.url)) };
}
