import { laboratory } from '../http.mjs';

const departures = [
  { id: 'IR401', destination: 'Mashhad' }, { id: 'IR227', destination: 'Shiraz' },
  { id: 'IR733', destination: 'Tabriz' }, { id: 'IR156', destination: 'Yazd' },
  { id: 'IR582', destination: 'Kerman' },
];
const tokens = ['start', 'b+2=', 'x/4'];
const size = 2;
function route(path) {
  const { pathname, searchParams } = new URL(path, 'http://127.0.0.1');
  if (pathname === '/offset') {
    const offset = Number(searchParams.get('offset'));
    return { body: { items: departures.slice(offset, offset + size), total: departures.length } };
  }
  const page = tokens.indexOf(searchParams.get('cursor'));
  if (page < 0) return { status: 400, body: {} };
  const next = pathname === '/cycle' && page === 1 ? tokens[0] : tokens[page + 1] ?? null;
  return { body: { items: departures.slice(page * size, (page + 1) * size), next } };
}

export async function paginate(request, mode, budget = 5) {
  if (!['cursor', 'offset', 'cycle'].includes(mode) || !Number.isInteger(budget) || budget < 1 || budget > 20) {
    throw new RangeError('invalid mode or budget');
  }
  const offset = mode === 'offset';
  const records = [], seen = new Set();
  let key = offset ? 0 : 'start';
  let total;
  const stop = reason => ({ records, pages: seen.size, reason });
  while (key !== null) {
    if (seen.has(key)) return stop('REPEATED_CURSOR');
    if (seen.size === budget) return stop('PAGE_BUDGET');
    seen.add(key);
    const query = new URLSearchParams({ [offset ? 'offset' : 'cursor']: key });
    const reply = await request(`/${mode}?${query}`);
    if (reply.status !== 200) return stop('HTTP');
    let data;
    try { data = JSON.parse(reply.body); } catch { return stop('JSON'); }
    if (!Array.isArray(data?.items) || data.items.length > size || data.items.some(item =>
      typeof item?.id !== 'string' || !item.id.trim() || typeof item.destination !== 'string' || !item.destination.trim())) return stop('SCHEMA');
    if (offset) {
      total ??= data.total;
      if (!Number.isSafeInteger(total) || data.total !== total || key + data.items.length > total) return stop('SCHEMA');
      if (!data.items.length && key < total) return stop('NO_PROGRESS');
      key += data.items.length;
      if (key === total) key = null;
    } else {
      if (data.next !== null && (typeof data.next !== 'string' || !data.next || data.next.length > 80)) return stop('SCHEMA');
      key = data.next;
    }
    for (const { id, destination } of data.items) records.push({ mode, page: seen.size, id, destination });
  }
  return stop('END');
}

export function demo() {
  return laboratory(route, async request => {
    const records = [], errors = [];
    for (const mode of ['cursor', 'offset', 'cycle']) {
      const result = await paginate(request, mode);
      if (result.reason === 'END') records.push(...result.records);
      else errors.push({ mode, code: result.reason, pages: result.pages, discarded: result.records.length });
    }
    return { source: 'loopback departures (P-005/solution.mjs)', pageBudget: 5, records, errors };
  });
}
