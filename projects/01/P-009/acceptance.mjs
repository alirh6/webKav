import assert from 'node:assert/strict';
import { temporary } from '../files.mjs';
import { collect, parse, store } from './solution.mjs';

export async function accept({ records, errors }) {
  assert.deepEqual(records, [{ path: '/levels/karaj', name: 'کرج', percent: 61 }]);
  assert.deepEqual(errors, [
    { path: '/levels/empty', status: 200, code: 'SCHEMA' },
    { path: '/levels/old', status: 410, code: 'PERMANENT_HTTP' },
    { path: '/levels/interrupted', code: 'NETWORK' },
    { path: '/levels/offline', status: 503, code: 'TRANSIENT_HTTP' },
  ]);
  const page = value => `<main><h1>الف</h1><data id="level" value="${value}"></data></main>`;
  assert.equal(parse(page('101')), null);
  assert.deepEqual(parse(page('0')), { name: 'الف', percent: 0 });
  const forbidden = () => assert.fail('parser/store called after HTTP error');
  const failure = await collect(['/other'], async () => ({ status: 429 }), { save: forbidden }, forbidden);
  assert.equal(failure.errors[0].code, 'TRANSIENT_HTTP');
  await temporary(async dir => {
    const db = store(dir);
    await db.save(records);
    const fresh = [{ path: '/levels/new', name: 'الف', percent: 0 }];
    await assert.rejects(db.save(fresh, () => { throw new Error('cut'); }), /cut/);
    assert.deepEqual(await db.read(), records);
    await db.save(fresh);
    assert.deepEqual(await db.read(), fresh);
  });
}
