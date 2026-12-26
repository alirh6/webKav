import assert from 'node:assert/strict';
import guide from './guide.json' with { type: 'json' };
import documents from './documents.mjs';
import browser from './browser.mjs';
import data from './data.mjs';
import transport from './transport.mjs';
import timing from './timing.mjs';
import recovery from './recovery.mjs';

const labs = { ...documents, ...browser, ...data, ...transport, ...timing, ...recovery };
assert.deepEqual(guide.map(item => item.id).sort(), Object.keys(labs).sort());
const [requested, ...extra] = process.argv.slice(2);
const selected = guide.filter(item => requested === undefined || item.id === requested.toUpperCase());
if (!selected.length || extra.length) {
  console.error('کاربرد: node labs/run.mjs [شناسه]\n' + guide.map(item => item.id).join(' '));
  process.exitCode = 2;
} else {
  let passed = 0;
  for (const { id, title, task, hint, solution } of selected) {
    console.log(`\n${id} — ${title}`);
    if (requested) console.log(`تمرین: ${task}\nراهنما: ${hint}\nپاسخ و خروجی مورد انتظار: ${solution}`);
    try {
      const { fixture, solve, check } = labs[id];
      // A new input and a new runtime per invocation; the oracle never sees mutated input.
      const result = await solve(structuredClone(fixture));
      await check(result);
      console.log('خروجی:', JSON.stringify(result, null, requested ? 2 : 0));
      console.log('درستی: تأیید شد');
      passed++;
    } catch (error) {
      console.error('شکست:', error);
      process.exitCode = 1;
    }
  }
  console.log(`\n${passed}/${selected.length} تمرین موفق`);
}
