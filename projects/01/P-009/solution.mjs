import { load } from 'cheerio';
import { readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { laboratory } from '../http.mjs';
import { temporary } from '../files.mjs';

const pages = new Map([
  ['/levels/karaj', { type: 'text/html', body: '<main><h1>کرج</h1><data id="level" value="61">۶۱ درصد</data></main>' }],
  ['/levels/empty', { type: 'text/html', body: '<h1>لتیان</h1><p>بدون اندازه‌گیری</p>' }],
  ['/levels/old', { status: 410, body: 'gone' }],
  ['/levels/interrupted', null],
  ['/levels/offline', { status: 503, body: 'maintenance' }],
]);

export async function client(request, path) {
  let response;
  try { response = await request(path); }
  catch { return { code: 'NETWORK' }; }
  const { status, body, type } = response;
  if (status === 408 || status === 429 || status >= 500) return { code: 'TRANSIENT_HTTP', status };
  if (status !== 200) return { code: 'PERMANENT_HTTP', status };
  if (type !== 'text/html') return { code: 'MEDIA_TYPE', status };
  return { status, body };
}

export function parse(body) {
  const $ = load(body);
  const name = $('main h1').text().trim();
  const raw = $('main data#level').attr('value');
  if ($('main h1').length !== 1 || !name || $('main data#level').length !== 1 || !/^\d{1,3}$/.test(raw) || Number(raw) > 100) return null;
  return { name, percent: Number(raw) };
}

export function store(dir) {
  const staging = join(dir, 'levels.pending');
  const file = join(dir, 'levels.v1.json');
  return {
    async save(rows, beforePublish = () => {}) {
      await writeFile(staging, JSON.stringify(rows));
      await beforePublish();
      await rename(staging, file);
    },
    async read() { return JSON.parse(await readFile(file, 'utf8')); },
  };
}

export async function collect(paths, request, destination, parser = parse) {
  const rows = [], errors = [];
  for (const path of paths) {
    const reply = await client(request, path);
    if (reply.code) { errors.push({ path, ...reply }); continue; }
    const record = parser(reply.body);
    if (!record) errors.push({ path, status: reply.status, code: 'SCHEMA' });
    else rows.push({ path, ...record });
  }
  if (rows.length) await destination.save(rows);
  return { records: rows.length ? await destination.read() : [], errors };
}

export function demo() {
  return temporary(dir => laboratory(path => pages.has(path) ? pages.get(path) : { status: 404, body: '' },
    async request => ({ source: 'loopback /levels (P-009/solution.mjs)', ...await collect(pages.keys(), request, store(dir)) })));
}
