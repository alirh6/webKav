import assert from 'node:assert/strict';
import { stat } from 'node:fs/promises';
import { join } from 'node:path';
import { origin, withChrome, withContext } from './browser.mjs';
import { checkpoint, workspace, report } from './lab.mjs';

const fixture = [
  { id: 'A1', price: '480', closeFirst: 0 },
  { id: 'B2', price: '620', closeFirst: 1 },
  { id: 'C3', price: '390', closeFirst: 2 },
  { id: 'D4', price: '—', closeFirst: 0 },
];
const limit = 2;

async function readOffer(browser, dir, job, attempt) {
  const html = `<article data-offer="${job.id}"><output>${job.price}</output></article>`;
  return withContext(browser, { '/offer': html }, async context => {
    const path = join(dir, `${job.id}-${attempt}.zip`);
    await context.tracing.start({ snapshots: true, screenshots: false });
    try {
      const page = await context.newPage();
      await page.goto(`${origin}/offer`);
      // Inject a lost page, not a process kill. Never reuse this context.
      if (attempt <= job.closeFirst) await page.close();
      try {
        const text = await page.locator(`article[data-offer="${job.id}"] output`).innerText();
        return /^\d{1,6}$/.test(text) ? { outcome: 'ok', price: Number(text) } : { outcome: 'invalid-price' };
      } catch (error) {
        if (!page.isClosed()) throw error;
        return { outcome: 'page-lost' };
      }
    } finally {
      await context.tracing.stop({ path });
      assert.ok((await stat(path)).size > 0, 'trace is empty');
    }
  });
}

export async function collect(browser, dir, tasks, interruptAt) {
  if (tasks.length > 20 || new Set(tasks.map(j => j.id)).size !== tasks.length ||
      tasks.some(j => !/^[A-Z]\d$/.test(j.id) || !/^(?:\d{1,6}|—)$/.test(j.price))) throw new Error('invalid tasks');
  const store = checkpoint(dir, { schema: 1, tasks, limit });
  const state = await store.read({ cursor: 0, records: [], failures: [], trace: [] });
  while (state.cursor < tasks.length) {
    const job = tasks[state.cursor];
    const { id } = job;
    const past = state.trace.filter(event => event.id === id);
    // A durable reservation counts even if the previous run never published its result.
    if (past.at(-1)?.outcome === 'started') past.at(-1).outcome = 'interrupted';
    if (past.length === limit) {
      state.failures.push({ id, reason: 'exhausted' });
      state.cursor++;
      await store.commit(state);
      continue;
    }
    const attempt = past.length + 1;
    const event = { id, attempt, outcome: 'started' };
    state.trace.push(event);
    await store.commit(state);
    const { outcome, price } = await readOffer(browser, dir, job, attempt);
    event.outcome = outcome;
    if (outcome === 'ok') state.records.push({ id, price });
    if (outcome === 'invalid-price') state.failures.push({ id, reason: outcome });
    if (outcome !== 'page-lost') state.cursor++;
    await store.commit(state, id === interruptAt);
  }
  return state;
}

export async function acceptance() {
  return withChrome(browser => workspace(async dir => {
    await assert.rejects(collect(browser, dir, fixture, 'B2'), /interrupted before publish/);
    const result = await collect(browser, dir, fixture);
    assert.deepEqual(result.records, [{ id: 'A1', price: 480 }, { id: 'B2', price: 620 }]);
    assert.deepEqual(result.failures, [{ id: 'C3', reason: 'exhausted' }, { id: 'D4', reason: 'invalid-price' }]);
    assert.deepEqual(result.trace.map(e => [e.id, e.attempt, e.outcome]), [
      ['A1', 1, 'ok'], ['B2', 1, 'interrupted'], ['B2', 2, 'ok'],
      ['C3', 1, 'page-lost'], ['C3', 2, 'page-lost'], ['D4', 1, 'invalid-price'],
    ]);
    assert.deepEqual(await collect(browser, dir, fixture), result);
    assert.equal(browser.contexts().length, 0);
    const transient = await workspace(d => collect(browser, d, [fixture[1]]));
    assert.deepEqual(transient.trace.map(e => e.outcome), ['page-lost', 'ok']);
    return result;
  }));
}

if (import.meta.main) await report('P-017', acceptance);
