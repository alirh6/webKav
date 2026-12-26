import assert from 'node:assert/strict';
import { mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Only fixed, bundled teaching data. The CLI never accepts a URL or a path.
export async function report(id, acceptance) {
  const start = performance.now();
  const result = await acceptance();
  const ms = performance.now() - start;
  assert.ok(Array.isArray(result.records) && Array.isArray(result.failures));
  const output = {
    id, schema: `${id}/1`, source: `projects/11/${id}.mjs#fixture`,
    command: `node projects/11/run.mjs ${id}`, node: process.version,
    acceptance: 'passed', ...result,
  };
  if (process.env.WSC_BASELINE === '1') {
    output.baseline = {
      boundary: 'one acceptance run including negative cases and cleanup, excluding module imports',
      platform: `${process.platform}/${process.arch}`, repetitions: 1,
      ms, suitesPerSecond: 1000 / ms, endRssBytes: process.memoryUsage().rss,
      records: result.records.length, failures: result.failures.length,
    };
  }
  console.log(JSON.stringify(output));
}

// A new private directory per experiment. Cleanup includes interrupted drafts.
export async function workspace(run) {
  const dir = await mkdtemp(join(import.meta.dirname, '.lab-'));
  try { return await run(dir); }
  finally { await rm(dir, { recursive: true, force: true, maxRetries: 3 }); }
}

// Single writer: replace the whole local snapshot, never publish a cursor alone.
export function checkpoint(dir, fixture) {
  const file = join(dir, 'state.json');
  const version = JSON.stringify(fixture);
  return {
    async read(initial) {
      let raw;
      try { raw = await readFile(file, 'utf8'); }
      catch (error) { if (error.code === 'ENOENT') return initial; throw error; }
      const snapshot = JSON.parse(raw);
      if (snapshot.version !== version) throw new Error('fixture changed');
      return snapshot.state;
    },
    async commit(state, interrupt = false) {
      await writeFile(`${file}.next`, JSON.stringify({ version, state }), 'utf8');
      if (interrupt) throw new Error('interrupted before publish');
      await rename(`${file}.next`, file);
    },
  };
}
