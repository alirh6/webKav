import assert from 'node:assert/strict';
import { origin, withChrome, withContext } from './browser.mjs';
import { report } from './lab.mjs';

const fixture = [
  { train: 'R21', destination: 'رشت', seats: 8 },
  { train: 'Y09', destination: 'یزد', seats: 0 },
];
const timetable = `<!doctype html><button>نمایش حرکت‌ها</button>
  <ol aria-busy="true"><li>در حال دریافت</li></ol>
  <script>
    document.querySelector('button').onclick = async () => {
      const { trains, complete } = await (await fetch('/trains.json')).json();
      const list = document.querySelector('ol');
      list.replaceChildren();
      for (const row of trains) {
        const item = document.createElement('li');
        item.dataset.train = row.train;
        item.dataset.seats = row.seats;
        item.textContent = row.destination;
        list.append(item);
      }
      if (complete) list.setAttribute('aria-busy', 'false');
    };
  </script>`;

export function departures(browser, trains, complete = true, timeout = 3000) {
  const pages = { '/': timetable, '/trains.json': JSON.stringify({ trains, complete }) };
  return withContext(browser, pages, async context => {
    const page = await context.newPage();
    await page.goto(`${origin}/`);
    await page.getByRole('button', { name: 'نمایش حرکت‌ها' }).click();
    const ready = page.locator('ol[aria-busy="false"]');
    try {
      await ready.waitFor({ state: 'attached', timeout });
    } catch (error) {
      if (error.name !== 'TimeoutError') throw error;
      return { records: [], failures: [{ reason: 'not-ready' }] };
    }
    const rows = await ready.getByRole('listitem').evaluateAll(items => items.map(item => ({
      train: item.dataset.train, destination: item.textContent.trim(), seats: item.dataset.seats,
    })));
    const records = [];
    const failures = [];
    rows.forEach((row, index) => {
      if (!/^[A-Z]\d{2}$/.test(row.train) || !row.destination || !/^\d{1,3}$/.test(row.seats)) {
        failures.push({ index, reason: 'bad-departure' });
      } else records.push({ ...row, seats: Number(row.seats) });
    });
    return { records, failures };
  });
}

export async function acceptance() {
  return withChrome(async browser => {
    const result = await departures(browser, fixture);
    assert.deepEqual(result, { records: fixture, failures: [] });
    const partial = await departures(browser, fixture, false, 250);
    assert.deepEqual(partial, { records: [], failures: [{ reason: 'not-ready' }] });
    assert.deepEqual(await departures(browser, []), { records: [], failures: [] });
    const mixed = await departures(browser, [...fixture, { ...fixture[0], seats: '—' }]);
    assert.deepEqual(mixed, { records: fixture, failures: [{ index: 2, reason: 'bad-departure' }] });
    return result;
  });
}

if (import.meta.main) await report('P-015', acceptance);
