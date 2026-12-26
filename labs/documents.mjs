import assert from 'node:assert/strict';
import { all, children, one, parse, text } from './markup.mjs';

function readCard({ file, html }) {
  const card = one(parse(html), 'article');
  const link = one(card, 'a');
  const id = Number(card.attrs['data-id']);
  const title = text(one(card, 'h2'));
  const url = link.attrs.href;
  if (!Number.isSafeInteger(id) || id <= 0 || !title || !/^\/books\/\d+$/.test(url)) {
    throw new TypeError('کارت نامعتبر');
  }
  return { id, title, url, source: { file, ...card.location } };
}

function readTable(html) {
  const table = one(parse(html), 'table', { id: 'inventory' });
  const headers = children(children(table, 'thead')[0], 'tr').flatMap(row => children(row, 'th').map(cell => text(cell)));
  const rows = [], diagnostics = [];
  for (const [index, row] of children(children(table, 'tbody')[0], 'tr').entries()) {
    const cells = children(row, 'td');
    if (cells.length !== headers.length) {
      diagnostics.push({ row: index + 1, cells: cells.length, expected: headers.length });
      continue;
    }
    const values = cells.map(cell => {
      const list = children(cell, 'ul')[0];
      return list ? children(list, 'li').map(item => text(item)) : text(cell, 'table');
    });
    rows.push(Object.fromEntries(headers.map((name, i) => [name, values[i]])));
  }
  return { headers, rows, diagnostics };
}

function recover(bytes) {
  const tree = parse(bytes);
  const item = one(tree, 'article');
  return {
    id: item.attrs['data-id'], title: text(one(item, 'h2')),
    diagnostics: tree.diagnostics, confidence: tree.diagnostics.length ? 'review' : 'high',
  };
}

function merge({ start, fragments }) {
  const sections = new Map();
  for (const [file, html] of Object.entries(fragments)) {
    const section = one(parse(html), 'section');
    const { id } = section.attrs;
    if (!id || sections.has(id)) throw new Error('شناسهٔ بخش نامعتبر');
    sections.set(id, { file, section });
  }
  const records = [];
  let current = start;
  while (current) {
    const source = sections.get(current);
    if (!source) throw new Error('پیوند تکراری یا ناشناخته');
    sections.delete(current);
    const { section, file } = source;
    for (const p of all(section, 'p')) records.push({ section: current, file, value: text(p) });
    const next = all(section, 'a').find(a => a.attrs.rel === 'next');
    if (next && !/^#[\w-]+$/.test(next.attrs.href)) throw new Error('فقط پیوند داخلی');
    current = next?.attrs.href.slice(1);
  }
  if (sections.size) throw new Error('بخش بدون پیوند');
  return records;
}

function paginate({ mode, start, pages }) {
  const visited = new Set(), ids = new Set();
  let key = start;
  const end = reason => ({ ids: [...ids], visited: [...visited], reason });
  while (key != null) {
    if (visited.has(key)) return end('cycle');
    if (!Object.hasOwn(pages, key)) throw new Error('صفحه تعریف نشده است');
    visited.add(key);
    const { items, next } = pages[key];
    if (!items.length) return end('empty');
    for (const id of items) ids.add(id);
    key = mode === 'offset' ? key + items.length : next;
  }
  return end('end');
}

function drift({ baseline, candidate, threshold }) {
  function inspect({ status, html }) {
    if (status !== 200) throw new Error('پاسخ ناموفق');
    const items = all(parse(html), 'article').map(item => {
      const field = all(item, 'span').find(s => s.attrs.class === 'price');
      return { id: item.attrs.id, price: field ? text(field) : null };
    });
    const missing = items.filter(row => !row.price);
    return { items, rate: items.length ? missing.length / items.length : 1 };
  }
  const before = inspect(baseline), after = inspect(candidate);
  const changes = before.items.flatMap(({ id, price }) => {
    const next = after.items.find(item => item.id === id)?.price ?? null;
    return price && !next ? [{ id, from: price, to: next }] : [];
  });
  const delta = after.rate - before.rate;
  return { rates: [before.rate, after.rate], event: delta > 0 ? 'drift' : 'stable',
    sample: changes[0] ?? null, policy: delta >= threshold ? 'stop' : 'continue' };
}

export default {
  'HTML-001': {
    fixture: { file: 'index.html', html: `<main>\n  <article data-id="17"><h2>آب &amp; <em>خاک</em></h2><a href="/books/17">بخوان</a></article>\n</main>` },
    solve: readCard,
    check(result) {
      assert.deepEqual(result, { id: 17, title: 'آب & خاک', url: '/books/17', source: { file: 'index.html', line: 2, column: 3 } });
      assert.throws(() => readCard({ html: '<article data-id="x"><h2>نام</h2><a href="/books/1"></a></article>' }), TypeError);
    },
  },
  'HTML-002': {
    fixture: `<table class="grid"><tr><td>حاشیه</td></tr></table>
      <table class="grid" id="inventory"><thead><tr><th>نام</th><th>رنگ</th></tr></thead><tbody>
      <tr><td> قلم <table class="grid"><tr><td>داخلی</td></tr></table></td><td><ul><li>آبی</li><li>سبز</li></ul></td></tr>
      <tr><td>ناقص</td></tr><tr><td>کیف</td><td> مشکی </td></tr></tbody></table>`,
    solve: readTable,
    check(result) {
      assert.deepEqual(result, { headers: ['نام', 'رنگ'], rows: [{ نام: 'قلم', رنگ: ['آبی', 'سبز'] }, { نام: 'کیف', رنگ: 'مشکی' }],
        diagnostics: [{ row: 2, cells: 1, expected: 2 }] });
    },
  },
  'HTML-003': {
    fixture: Uint8Array.from([...Buffer.from('<article data-id=7><h2>دفتر'), 0xd8]),
    solve: recover,
    check(result) {
      assert.deepEqual(result, { id: '7', title: 'دفتر\ufffd', confidence: 'review', diagnostics: [
        { issue: 'invalid-utf8' }, { issue: 'unquoted', key: 'data-id' },
        { issue: 'unclosed', tag: 'h2' }, { issue: 'unclosed', tag: 'article' },
      ] });
      assert.equal(recover(Buffer.from('<article data-id="7"><h2>دفتر</h2></article>')).confidence, 'high');
    },
  },
  'PAGE-001': {
    fixture: { start: 'intro', fragments: {
      'a.html': '<section id="end"><p>پایان</p></section>',
      'b.html': '<section id="intro"><p>آغاز</p><a rel="next" href="#body">بعد</a></section>',
      'c.html': '<section id="body"><p>یک</p><p>دو</p><a rel="next" href="#end">بعد</a></section>',
    } },
    solve: merge,
    check(result) {
      assert.deepEqual(result, [
        { section: 'intro', file: 'b.html', value: 'آغاز' }, { section: 'body', file: 'c.html', value: 'یک' },
        { section: 'body', file: 'c.html', value: 'دو' }, { section: 'end', file: 'a.html', value: 'پایان' },
      ]);
      assert.throws(() => merge({ start: 'x', fragments: { a: '<section id="x"><a rel="next" href="#x"></a></section>' } }), /تکراری/);
    },
  },
  'PAGE-002': {
    fixture: [
      { mode: 'cursor', start: 'a', pages: { a: { items: [1, 2], next: 'b' }, b: { items: [2, 3], next: 'a' } } },
      { mode: 'offset', start: 0, pages: { 0: { items: [5, 5] }, 2: { items: [6] }, 3: { items: [] } } },
    ],
    solve: cases => cases.map(paginate),
    check(result) {
      assert.deepEqual(result, [ { ids: [1, 2, 3], visited: ['a', 'b'], reason: 'cycle' },
        { ids: [5, 6], visited: [0, 2, 3], reason: 'empty' } ]);
      assert.equal(paginate({ mode: 'cursor', start: 'a', pages: { a: { items: [7], next: null } } }).reason, 'end');
    },
  },
  'DRIFT-001': {
    fixture: {
      baseline: { status: 200, html: '<article id="a"><span class="price">20</span></article><article id="b"><span class="price">30</span></article>' },
      candidate: { status: 200, html: '<article id="a"><span class="amount">20</span></article><article id="b"><span class="price">30</span></article>' },
      threshold: 0.5,
    },
    solve: drift,
    check(result) {
      assert.deepEqual(result, { rates: [0, 0.5], event: 'drift', sample: { id: 'a', from: '20', to: null }, policy: 'stop' });
      const page = { status: 200, html: '<article id="c"><span class="price">0</span></article>' };
      assert.equal(drift({ baseline: page, candidate: page, threshold: 0.5 }).policy, 'continue');
    },
  },
};
