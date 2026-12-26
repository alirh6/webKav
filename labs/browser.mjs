import assert from 'node:assert/strict';
import { Clock } from './clock.mjs';
import { all, children, one, parse, text } from './markup.mjs';

// Inert, in-memory page models. No browser profile, network requests or script execution.
function render({ html, response, responseMs, mountMs }) {
  const clock = new Clock();
  const target = one(parse(html), 'output');
  let mounted = false, data;
  const events = [];
  function update(event) {
    if (mounted && data) {
      target.children = [data.title];
      target.attrs['data-id'] = String(data.id);
      target.attrs['data-ready'] = 'yes';
    }
    events.push({ at: clock.now, event, visible: text(target) });
  }
  clock.schedule(mountMs, () => { mounted = true; update('mount'); });
  clock.schedule(responseMs, () => { data = JSON.parse(response); update('response'); });
  while (clock.pending && target.attrs['data-ready'] !== 'yes') clock.tick();
  if (target.attrs['data-ready'] !== 'yes') throw new Error('صفحه آماده نشد');
  return { id: Number(target.attrs['data-id']), title: text(target), at: clock.now, events };
}

function scroll({ html, batches, cap }) {
  const page = parse(html);
  const list = one(page, 'ul');
  const sentinel = one(page, 'aside', { id: 'more' });
  let index = 0;
  while (sentinel.attrs.state === 'visible' && index < cap) {
    const batch = batches[index++];
    if (!batch) throw new Error('صفحه نشانهٔ پایان ندارد');
    list.children.push(...children(parse(batch.html), 'li'));
    if (!batch.more) sentinel.attrs.state = 'done';
  }
  return { items: children(list, 'li').map(item => text(item)), count: index,
    reason: sentinel.attrs.state === 'done' ? 'sentinel' : 'cap' };
}

function readFrame({ host, origin, id, documents }) {
  const frame = one(parse(host), 'iframe', { id });
  const url = new URL(frame.attrs.src, origin);
  if (url.origin !== origin || !Object.hasOwn(documents, url.pathname)) throw new Error('قاب غیرمجاز');
  const doc = parse(documents[url.pathname]);
  return { frame: id, origin: url.origin, value: text(one(doc, 'output')) };
}

function component({ html, name }) {
  const host = one(parse(html), name);
  const template = children(host, 'template').find(node => node.attrs.shadowrootmode === 'open');
  if (!template) throw new Error('ریشهٔ باز در دسترس نیست');
  // Attach the declarative template separately, then distribute light children by slot name.
  host.children = host.children.filter(child => child !== template);
  host.shadowRoot = template;
  const label = one(host.shadowRoot, 'strong');
  const slot = one(label, 'slot');
  const assigned = children(host).filter(node => node.attrs.slot === slot.attrs.name);
  if (assigned.length) slot.children = assigned;
  return { component: host.attrs.id, label: text(label),
    path: `${host.tag}#${host.attrs.id} > shadowRoot > ${label.tag} > slot[${slot.attrs.name}]` };
}

function profile() {
  const stores = { cookie: new Map(), local: new Map(), session: new Map(), indexedDB: new Map() };
  return {
    write(entries) {
      for (const [store, values] of Object.entries(entries)) {
        for (const [key, value] of Object.entries(values)) stores[store].set(key, structuredClone(value));
      }
    },
    snapshot() {
      return Object.fromEntries(Object.entries(stores).map(([name, map]) => [name, Object.fromEntries(map)]));
    },
    clear() { for (const map of Object.values(stores)) map.clear(); },
  };
}
function isolate({ left, right }) {
  const a = profile(), b = profile();
  a.write(left);
  b.write(right);
  const before = [a.snapshot(), b.snapshot()];
  a.clear();
  const after = [a.snapshot(), b.snapshot()];
  b.clear();
  return { before, after };
}

export default {
  'BROWSER-001': {
    fixture: { html: '<output data-ready="no">انتظار</output>', response: '{"id":8,"title":"بهار"}', mountMs: 25, responseMs: 100 },
    solve: render,
    check(result) {
      assert.deepEqual(result, { id: 8, title: 'بهار', at: 100, events: [
        { at: 25, event: 'mount', visible: 'انتظار' }, { at: 100, event: 'response', visible: 'بهار' },
      ] });
      const early = render({ html: '<output></output>', response: '{"id":2,"title":"برگ"}', mountMs: 500, responseMs: 0 });
      assert.equal(early.at, 500);
      assert.equal(early.events[0].visible, '');
    },
  },
  'BROWSER-002': {
    fixture: { html: '<ul></ul><aside id="more" state="visible"></aside>', caps: [2, 5], batches: [
      { html: '<li>الف</li><li>ب</li>', more: true }, { html: '<li>پ</li>', more: true }, { html: '<li>ت</li>', more: false },
    ] },
    solve: input => input.caps.map(cap => scroll({ ...input, cap })),
    check(result) {
      assert.deepEqual(result, [ { items: ['الف', 'ب', 'پ'], count: 2, reason: 'cap' },
        { items: ['الف', 'ب', 'پ', 'ت'], count: 3, reason: 'sentinel' } ]);
    },
  },
  'BROWSER-003': {
    fixture: { host: '<output>میزبان</output><iframe id="help" src="/help"></iframe><iframe id="detail" src="/item"></iframe>',
      origin: 'http://127.0.0.1', id: 'detail', documents: { '/item': '<output>دفتر</output>', '/help': '<output>راهنما</output>' } },
    solve: readFrame,
    check(result) {
      assert.deepEqual(result, { frame: 'detail', origin: 'http://127.0.0.1', value: 'دفتر' });
      assert.throws(() => readFrame({ host: '<iframe id="x" src="http://127.0.0.1:9001/item"></iframe>',
        origin: 'http://127.0.0.1', id: 'x', documents: { '/item': '<output>قلم</output>' } }), /غیرمجاز/);
    },
  },
  'BROWSER-004': {
    fixture: { name: 'book-card', html: `<book-card id="b5"><strong>حاشیه</strong><span slot="title">دریا</span>
      <template shadowrootmode="open"><strong>کتاب: <slot name="title">بی‌نام</slot></strong></template></book-card>` },
    solve: component,
    check(result) {
      assert.deepEqual(result, { component: 'b5', label: 'کتاب: دریا', path: 'book-card#b5 > shadowRoot > strong > slot[title]' });
      assert.throws(() => component({ name: 'x-box', html: '<x-box><template shadowrootmode="closed"></template></x-box>' }), /باز/);
      assert.equal(component({ name: 'x-box', html: '<x-box><template shadowrootmode="open"><strong><slot name="x">خالی</slot></strong></template></x-box>' }).label, 'خالی');
    },
  },
  'BROWSER-005': {
    fixture: {
      left: { cookie: { lang: 'fa' }, local: { color: 'blue', size: 'L' }, session: { page: '2' }, indexedDB: { cart: [8] } },
      right: { cookie: { lang: 'ar' }, local: { color: 'red' }, session: { page: '4' }, indexedDB: { cart: [6], list: [] } },
    },
    solve: isolate,
    check({ before, after }) {
      assert.deepEqual(before[0], { cookie: { lang: 'fa' }, local: { color: 'blue', size: 'L' }, session: { page: '2' }, indexedDB: { cart: [8] } });
      assert.deepEqual(before[1], { cookie: { lang: 'ar' }, local: { color: 'red' }, session: { page: '4' }, indexedDB: { cart: [6], list: [] } });
      assert.deepEqual(after[0], { cookie: {}, local: {}, session: {}, indexedDB: {} });
      assert.deepEqual(after[1], before[1]);
    },
  },
};
