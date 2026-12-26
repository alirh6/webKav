import assert from 'node:assert/strict';
import { readFile, rename, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { origin, withChrome, withContext } from './browser.mjs';
import { report, workspace } from './lab.mjs';

const fixture = {
  branch: 'west', rows: [{ order: 'S32', amount: 240 }, { order: 'S33', amount: 180 }],
};
const manifest = { branch: 'west', count: 2, total: 420 };
const dashboard = `<!doctype html><label>شعبه<select>
  <option value="east">شرق</option><option value="west">غرب</option></select></label>
  <button>دریافت گزارش</button><output></output>
  <script>
    const choice = document.querySelector('select');
    choice.value = localStorage.getItem('branch') || 'east';
    choice.onchange = () => localStorage.setItem('branch', choice.value);
    document.querySelector('button').onclick = async () => {
      const branch = choice.value;
      if (!confirm('Export ' + branch + '?')) {
        document.querySelector('output').textContent = 'cancelled';
        return;
      }
      const response = await fetch('/' + branch + '.json');
      const link = document.createElement('a');
      link.href = URL.createObjectURL(await response.blob());
      link.download = 'sales.json';
      link.click();
    };
  </script>`;

function valid(report) {
  if (report?.branch !== manifest.branch || !Array.isArray(report.rows) || report.rows.length !== manifest.count) return false;
  const ids = new Set();
  let sum = 0;
  for (const row of report.rows) {
    if (!/^S\d{2}$/.test(row?.order) || ids.has(row.order) || !Number.isSafeInteger(row.amount) || row.amount < 0) return false;
    ids.add(row.order);
    sum += row.amount;
  }
  return sum === manifest.total;
}

export function exportSales(browser, dir, body, approve = true) {
  const pages = { '/': dashboard, '/west.json': body };
  return withContext(browser, pages, async context => {
    const page = await context.newPage();
    await page.goto(`${origin}/`);
    await page.getByLabel('شعبه').selectOption('west');
    await page.reload();
    assert.equal(await page.getByLabel('شعبه').inputValue(), manifest.branch);
    const fail = reason => ({ records: [], failures: [reason] });
    const dialog = page.waitForEvent('dialog').then(async prompt => {
      const expected = prompt.type() === 'confirm' && prompt.message() === 'Export west?';
      if (expected && approve) await prompt.accept();
      else await prompt.dismiss();
      return expected;
    });
    const completion = approve ? page.waitForEvent('download') : page.getByText('cancelled').waitFor();
    const [expected, download] = await Promise.all([dialog, completion, page.getByRole('button').click()]);
    if (!expected || !approve) return fail('cancelled');
    if (await download.failure()) return fail('transfer-failed');
    const draft = join(dir, 'sales.part');
    await download.saveAs(draft);
    if ((await stat(draft)).size > 8192) return fail('too-large');
    let parsed;
    try { parsed = JSON.parse(await readFile(draft, 'utf8')); }
    catch (error) {
      if (error instanceof SyntaxError) return fail('broken-json');
      throw error;
    }
    if (!valid(parsed)) return fail('manifest-mismatch');
    await rename(draft, join(dir, 'sales.json'));
    return { records: parsed.rows, failures: [], branch: parsed.branch, total: manifest.total };
  });
}

export async function acceptance() {
  return withChrome(browser => workspace(async dir => {
    const body = JSON.stringify(fixture);
    const final = join(dir, 'sales.json');
    for (const [raw, approve, reason] of [
      [body.slice(0, -4), true, 'broken-json'],
      [JSON.stringify({ ...fixture, rows: fixture.rows.slice(1) }), true, 'manifest-mismatch'],
      [body.replace('180', '181'), true, 'manifest-mismatch'],
      [body, false, 'cancelled'],
    ]) {
      assert.deepEqual(await exportSales(browser, dir, raw, approve), { records: [], failures: [reason] });
      await assert.rejects(stat(final), { code: 'ENOENT' });
    }
    const result = await exportSales(browser, dir, body);
    assert.deepEqual(result.records, fixture.rows);
    assert.equal(await readFile(final, 'utf8'), body);
    return result;
  }));
}

if (import.meta.main) await report('P-019', acceptance);
