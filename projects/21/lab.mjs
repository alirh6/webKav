import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

export const digest = bytes => createHash('sha256').update(bytes).digest('hex');
export const validId = value => typeof value === 'string' && /^[A-Za-z0-9_-]{1,32}$/.test(value);
export function bounded(items, max = 256) {
  if (!Array.isArray(items) || items.length > max) throw new RangeError('batch limit');
  return items;
}

// Only generated paths below this batch. No user-provided file names or URLs.
export async function workspace(run) {
  const dir = await mkdtemp(join(import.meta.dirname, '.trial-'));
  try { return await run(dir); }
  finally { await rm(dir, { recursive: true, force: true, maxRetries: 3 }); }
}

export async function report(id, demo, acceptance) {
  const start = performance.now();
  // Simulate losing a complete draft before publication. No fixture is mutated.
  const discarded = await demo();
  const result = await demo();
  const elapsed = performance.now() - start;
  assert.deepEqual(result, discarded, 'replay changed the report');
  assert.ok(Array.isArray(result.records) && Array.isArray(result.failures));
  await acceptance(result);
  console.log(JSON.stringify({
    id, schemaVersion: 1, node: process.version, command: `node projects/21/run.mjs ${id}`,
    source: `projects/21/${id}.mjs#fixture`, acceptance: 'passed', replay: 'identical', ...result,
  }));
  if (process.env.WSC_BENCH === '1' || process.env.WSC_BASELINE === '1') {
    const valid = result.records.length;
    console.error(JSON.stringify({ id, platform: process.platform, arch: process.arch,
      boundary: 'two demo calls incl. recovery/cleanup, excluding imports and acceptance(); RSS after tests',
      repetitions: 2, meanMs: elapsed / 2, runsPerSecond: 2000 / elapsed,
      rssBytes: process.memoryUsage().rss, recordsPerRun: valid,
      reportedOutcomesPerRun: valid + result.failures.length,
    }));
  }
}
