import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';

const ids = Array.from({ length: 10 }, (_, i) => `P-${String(i + 1).padStart(3, '0')}`);
const args = process.argv.slice(2);
if (args.length > 1 || (args.length && !ids.includes(args[0]))) {
  console.error('Usage: node projects/01/run.mjs [P-001 … P-010]');
  process.exitCode = 2;
} else {
  for (const id of args.length ? args : ids) {
    const { demo } = await import(`./${id}/solution.mjs`);
    const { accept } = await import(`./${id}/acceptance.mjs`);
    const start = performance.now();
    const result = await demo();
    // Discard a completed run before publication. Rebuild from the same fixture.
    const replay = await demo();
    const elapsed = performance.now() - start;
    assert.deepStrictEqual(replay, result, `${id}: non-deterministic replay`);
    await accept(replay);
    const report = {
      id, schemaVersion: 1, node: process.version, command: `node projects/01/run.mjs ${id}`,
      acceptance: 'passed', replay: 'identical', ...replay,
    };
    console.log(JSON.stringify(report));
    if (process.env.WSC_BENCH === '1') {
      const valid = result.records.length;
      const outcomes = valid + result.errors.length;
      console.error(JSON.stringify({ id, platform: process.platform, arch: process.arch,
        scope: 'two demo calls before acceptance; RSS snapshot after checks', runs: 2,
        meanMs: elapsed / 2, validRecordsPerSecond: valid * 2000 / elapsed,
        rssBytes: process.memoryUsage().rss, validPerRun: valid, outcomesPerRun: outcomes }));
    }
  }
}
