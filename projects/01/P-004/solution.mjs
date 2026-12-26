import { laboratory } from '../http.mjs';

const samples = new Map([
  ['/air/01', { body: { version: 1, station: 'THR', pm25: 17.4, unit: 'µg/m³' } }],
  ['/air/02', { status: 403, body: { message: 'not permitted' } }],
  ['/air/03', { body: '{"version":1,"station":' }],
  ['/air/04', { body: { version: 1, station: 'RAS', pm25: '9.2', unit: 'µg/m³' } }],
]);

export async function readSample(request, path) {
  let reply;
  try { reply = await request(path); }
  catch { return { error: { path, code: 'NETWORK' } }; }
  const { status, type, body } = reply;
  const fail = code => ({ error: { path, status, code } });
  if (status === 403) return fail('FORBIDDEN');
  if (status !== 200) return fail('HTTP');
  if (type !== 'application/json') return fail('MEDIA_TYPE');
  let data;
  try { data = JSON.parse(body); }
  catch { return fail('INVALID_JSON'); }
  if (data?.version !== 1 || typeof data.station !== 'string' || !/^[A-Z]{3}$/.test(data.station) ||
      !Number.isFinite(data.pm25) || data.pm25 < 0 || data.unit !== 'µg/m³') return fail('SCHEMA');
  const { station, pm25, unit } = data;
  return { record: { path, status, station, pm25, unit } };
}

export function demo() {
  return laboratory(path => samples.get(path) ?? { status: 404, body: {} }, async request => {
    const records = [], errors = [];
    for (const path of samples.keys()) {
      const { record, error } = await readSample(request, path);
      if (error) errors.push(error);
      else records.push(record);
    }
    return { source: 'loopback /air (P-004/solution.mjs)', records, errors };
  });
}
