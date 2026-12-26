import assert from 'node:assert/strict';
import { readSample } from './solution.mjs';

export async function accept({ records, errors }) {
  assert.deepEqual(records, [{ path: '/air/01', status: 200, station: 'THR', pm25: 17.4, unit: 'µg/m³' }]);
  assert.deepEqual(errors, [
    { path: '/air/02', status: 403, code: 'FORBIDDEN' },
    { path: '/air/03', status: 200, code: 'INVALID_JSON' },
    { path: '/air/04', status: 200, code: 'SCHEMA' },
  ]);
  const payload = { version: 1, station: 'RAS', pm25: 0, unit: 'µg/m³' };
  const read = (data, type = 'application/json') => readSample(async () => ({ status: 200, type, body: JSON.stringify(data) }), '/air/05');
  assert.equal((await read(payload)).record.pm25, 0);
  assert.equal((await read({ ...payload, version: 2 })).error.code, 'SCHEMA');
  assert.equal((await read(payload, 'text/html')).error.code, 'MEDIA_TYPE');
  assert.equal((await readSample(async () => { throw new Error(); }, '/air/06')).error.code, 'NETWORK');
}
