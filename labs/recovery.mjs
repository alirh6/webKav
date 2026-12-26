import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { rm } from 'node:fs/promises';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const read = path => JSON.parse(readFileSync(path, 'utf8'));
const write = (path, value) => writeFileSync(path, JSON.stringify(value), { flush: true });

// Terminate a disposable Node process, never the runner. A staged write isn't a commit.
function consume(dir, fault) {
  if (dirname(dir) !== import.meta.dirname || !/^\.checkpoint-\w{6}$/.test(basename(dir))) throw new Error('پوشهٔ موقت نامعتبر');
  const { records, seed } = read(join(dir, 'queue.json'));
  const effects = join(dir, 'effects.json'), checkpoint = join(dir, 'cursor.json');
  const target = seed % records.length;
  for (let i = read(checkpoint); i < records.length; i++) {
    const stop = stage => { if (i === target && fault === stage) process.exit(77); };
    const record = records[i];
    stop('after-fetch');
    const saved = read(effects);
    if (!saved.some(row => row.id === record.id)) {
      write(effects + '.tmp', [...saved, record]);
      stop('before-commit');
      renameSync(effects + '.tmp', effects);
      stop('after-commit');
    }
    write(checkpoint + '.tmp', i + 1);
    renameSync(checkpoint + '.tmp', checkpoint);
  }
}

async function simulate({ stages, ...input }) {
  const results = [];
  for (const stage of stages) {
    const dir = mkdtempSync(join(import.meta.dirname, '.checkpoint-'));
    try {
      write(join(dir, 'queue.json'), input);
      write(join(dir, 'cursor.json'), 0);
      write(join(dir, 'effects.json'), []);
      function launch(fault) {
        const child = spawnSync(process.execPath, [fileURLToPath(import.meta.url), dir, fault], { encoding: 'utf8', timeout: 10000 });
        if (child.error) throw child.error;
        if (child.status !== (fault === 'resume' ? 0 : 77)) throw new Error(`کد خروج ${child.status}: ${child.stderr}`);
      }
      function snapshot() {
        return { cursor: read(join(dir, 'cursor.json')), records: read(join(dir, 'effects.json')),
          staged: existsSync(join(dir, 'effects.json.tmp')) };
      }
      launch(stage);
      const interrupted = snapshot();
      launch('resume');
      results.push({ stage, interrupted, recovered: snapshot() });
    } finally {
      await rm(dir, { recursive: true, maxRetries: 3 });
      assert.equal(existsSync(dir), false);
    }
  }
  return results;
}

if (import.meta.main) consume(process.argv[2], process.argv[3]);

export default {
  'PROCESS-001': {
    fixture: { seed: 1700000026, stages: ['after-fetch', 'before-commit', 'after-commit'],
      records: [{ id: 1, value: 'آب' }, { id: 2, value: 'باد' }, { id: 3, value: 'خاک' }] },
    solve: simulate,
    check(result) {
      const records = [{ id: 1, value: 'آب' }, { id: 2, value: 'باد' }, { id: 3, value: 'خاک' }];
      assert.deepEqual(result.map(item => item.stage), ['after-fetch', 'before-commit', 'after-commit']);
      assert.deepEqual(result.map(item => item.interrupted), [
        { cursor: 1, records: records.slice(0, 1), staged: false }, { cursor: 1, records: records.slice(0, 1), staged: true },
        { cursor: 1, records: records.slice(0, 2), staged: false },
      ]);
      for (const run of result) assert.deepEqual(run.recovered, { cursor: 3, records, staged: false });
    },
  },
};
