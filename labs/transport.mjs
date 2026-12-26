import assert from 'node:assert/strict';
import { createServer, get } from 'node:http';
import { once } from 'node:events';
import { hash } from 'node:crypto';
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Each run owns its loopback listener. Only literal fixture routes can be dispatched.
async function serve(routes, exercise) {
  const hits = [];
  const server = createServer((req, res) => {
    if (req.method !== 'GET' || !Object.hasOwn(routes, req.url)) return res.writeHead(404).end();
    hits.push(req.url);
    const { status = 200, headers = {}, body = '', interrupt } = routes[req.url];
    if (interrupt === 'before') return res.destroy();
    res.writeHead(status, { ...headers, connection: 'close' });
    if (interrupt === 'during') {
      // Flush the partial bytes before closing, so the parser sees a short HTTP body.
      const socket = res.socket;
      res.write(body, () => socket.end());
    } else res.end(body);
  });
  const host = '127.0.0.1';
  server.listen(0, host);
  await once(server, 'listening');
  const { port } = server.address();
  function request(path) {
    if (!Object.hasOwn(routes, path) || !/^\/[a-z0-9/-]+$/.test(path)) throw new Error('مسیر تعریف نشده است');
    return new Promise((resolve, reject) => {
      const chunks = [];
      const req = get({ host, port, path, agent: false }, res => {
        const finish = () => resolve({ status: res.statusCode, headers: res.headers,
          bytes: Buffer.concat(chunks), complete: res.complete });
        res.on('data', chunk => chunks.push(chunk));
        res.once('end', finish);
        res.on('error', error => error.code === 'ECONNRESET' ? finish() : reject(error));
      });
      req.setTimeout(5000, () => req.destroy(new Error('مهلت ایمنی سرور محلی')));
      req.on('error', error => {
        if (error.code === 'ECONNRESET') resolve({ complete: false, bytes: Buffer.concat(chunks) });
        else reject(error);
      });
    });
  }
  try { return await exercise(request, hits); }
  finally {
    const closed = once(server, 'close');
    server.close();
    server.closeAllConnections();
    await closed;
  }
}

function classify({ status, headers, bytes }) {
  const type = headers['content-type'].split(';')[0].trim().toLowerCase();
  const raw = bytes.toString('utf8');
  let format;
  try { JSON.parse(raw); format = 'json'; }
  catch { format = 'text'; }
  const valid = (type === 'application/json' && format === 'json') || (type === 'text/plain' && format === 'text');
  return { status, type, format, valid };
}

function decide({ status, headers }) {
  const family = `${Math.floor(status / 100)}xx`;
  let policy = 'stop';
  if (status === 204) policy = 'empty';
  else if (family === '2xx') policy = 'parse';
  else if (status === 304) policy = 'cache';
  else if (family === '3xx' && headers.location) policy = 'check-location';
  else if (status === 429 && headers['retry-after']) policy = 'defer';
  else if (family === '5xx') policy = 'review-budget';
  return { status, family, policy };
}

function evaluate(routes, classifyResponse) {
  return serve(routes, async request => {
    const report = [];
    for (const path of Object.keys(routes)) {
      const response = await request(path);
      if (!response.complete) throw new Error('پاسخ ناقص');
      report.push(classifyResponse(response));
    }
    return report;
  });
}

async function redirect({ routes, starts, limit }) {
  // Resolve names in a fixed namespace; request() receives only a checked relative path.
  const origin = 'http://127.0.0.1';
  return serve(routes, async (request, hits) => {
    const results = [];
    for (const start of starts) {
      const trail = [];
      let url = new URL(start, origin);
      while (true) {
        const path = url.pathname;
        if (url.origin !== origin || url.search || !path.startsWith('/lab/') || !Object.hasOwn(routes, path)) {
          results.push({ trail, reason: 'scope' });
          break;
        }
        if (trail.includes(path) || trail.length >= limit) {
          results.push({ trail, reason: trail.includes(path) ? 'cycle' : 'limit' });
          break;
        }
        trail.push(path);
        const response = await request(path);
        if (!response.complete) throw new Error('پاسخ ناقص');
        if (![301, 302, 303, 307, 308].includes(response.status)) {
          results.push({ trail, status: response.status, body: response.bytes.toString() });
          break;
        }
        if (!response.headers.location) throw new Error('مقصد مشخص نیست');
        url = new URL(response.headers.location, url);
      }
    }
    return { results, hits };
  });
}

async function download({ routes, expectedHash }) {
  return serve(routes, async request => {
    const dir = await mkdtemp(new URL('./.download-', import.meta.url));
    try {
      const files = [], failures = [];
      for (const path of Object.keys(routes)) {
        const { status, headers, bytes, complete } = await request(path);
        const type = headers['content-type'];
        const name = /^attachment; filename="([a-z0-9-]+\.csv)"$/.exec(headers['content-disposition'])?.[1];
        const size = bytes.length, expected = Number(headers['content-length']);
        const digest = hash('sha256', bytes);
        if (!complete || size !== expected) failures.push({ path, reason: 'truncated', size, expected });
        else if (status !== 200 || type !== 'text/csv' || name !== 'books.csv' || digest !== expectedHash) {
          failures.push({ path, reason: 'metadata-or-digest' });
        } else {
          const target = join(dir, name);
          await writeFile(target, bytes, { flag: 'wx' });
          const saved = await readFile(target);
          files.push({ name, type, size: saved.length, sha256: hash('sha256', saved) });
        }
      }
      return { files, failures, directory: await readdir(dir) };
    } finally { await rm(dir, { recursive: true, force: true }); }
  });
}

async function disruptions({ routes, cases }) {
  return serve(routes, async request => {
    const reports = [];
    for (const initial of cases) {
      const events = [];
      for (const path of [initial, '/complete']) {
        const { complete, bytes } = await request(path);
        if (complete) {
          events.push({ committed: bytes.toString() });
          break;
        }
        events.push({ error: 'network-reset', stage: bytes.length ? 'mid-stream' : 'before-body', discarded: bytes.length });
      }
      reports.push(events);
    }
    return reports;
  });
}

const csvHeaders = { 'content-type': 'text/csv', 'content-disposition': 'attachment; filename="books.csv"', 'content-length': '17' };
export default {
  'API-001': {
    fixture: {
      '/json': { headers: { 'content-type': 'application/json; charset=utf-8' }, body: '{"count":5}' },
      '/text': { headers: { 'content-type': 'text/plain' }, body: 'آماده' },
      '/bad': { status: 400, headers: { 'content-type': 'application/json' }, body: 'ناخوانا' },
      '/mismatch': { headers: { 'content-type': 'text/plain' }, body: '[1,2]' },
    },
    solve: routes => evaluate(routes, classify),
    check(result) {
      assert.deepEqual(result, [ { status: 200, type: 'application/json', format: 'json', valid: true },
        { status: 200, type: 'text/plain', format: 'text', valid: true },
        { status: 400, type: 'application/json', format: 'text', valid: false },
        { status: 200, type: 'text/plain', format: 'json', valid: false } ]);
    },
  },
  'HTTP-001': {
    fixture: { '/ok': { status: 200, body: 'ok' }, '/empty': { status: 204 }, '/moved': { status: 301, headers: { location: '/ok' } },
      '/same': { status: 304 }, '/missing': { status: 404 }, '/slow': { status: 429, headers: { 'retry-after': '2' } }, '/error': { status: 500 } },
    solve: routes => evaluate(routes, decide),
    check(result) {
      assert.deepEqual(result.map(row => [row.status, row.family, row.policy]), [
        [200, '2xx', 'parse'], [204, '2xx', 'empty'], [301, '3xx', 'check-location'], [304, '3xx', 'cache'],
        [404, '4xx', 'stop'], [429, '4xx', 'defer'], [500, '5xx', 'review-budget'],
      ]);
    },
  },
  'HTTP-002': {
    fixture: { starts: ['/lab/start', '/lab/out', '/lab/x'], limit: 4, routes: {
      '/lab/start': { status: 301, headers: { location: 'step' } }, '/lab/step': { status: 307, headers: { location: '/lab/end' } },
      '/lab/end': { body: 'پایان' }, '/lab/out': { status: 302, headers: { location: '/other' } },
      '/lab/x': { status: 302, headers: { location: 'y' } }, '/lab/y': { status: 302, headers: { location: 'x' } },
    } },
    solve: redirect,
    check({ results, hits }) {
      assert.deepEqual(results, [ { trail: ['/lab/start', '/lab/step', '/lab/end'], status: 200, body: 'پایان' },
        { trail: ['/lab/out'], reason: 'scope' }, { trail: ['/lab/x', '/lab/y'], reason: 'cycle' } ]);
      assert.deepEqual(hits, ['/lab/start', '/lab/step', '/lab/end', '/lab/out', '/lab/x', '/lab/y']);
    },
  },
  'FILE-001': {
    fixture: { expectedHash: 'ae4f468a65b2c888662e869b94a918d1dc37749d8721620bd67bbb3c51377a5b', routes: {
      '/full': { headers: csvHeaders, body: 'id,name\n1,باد\n' }, '/short': { headers: csvHeaders, body: 'id,name\n', interrupt: 'during' },
      '/changed': { headers: csvHeaders, body: 'id,name\n2,باد\n' },
    } },
    solve: download,
    check({ files, failures, directory }) {
      assert.deepEqual(directory, ['books.csv']);
      assert.deepEqual(files, [{ name: 'books.csv', type: 'text/csv', size: 17, sha256: 'ae4f468a65b2c888662e869b94a918d1dc37749d8721620bd67bbb3c51377a5b' }]);
      assert.deepEqual(failures, [ { path: '/short', reason: 'truncated', size: 8, expected: 17 }, { path: '/changed', reason: 'metadata-or-digest' } ]);
    },
  },
  'FAULT-002': {
    fixture: { cases: ['/before', '/during'], routes: { '/before': { interrupt: 'before' },
      '/during': { headers: { 'content-length': '6' }, body: 'abc', interrupt: 'during' }, '/complete': { body: 'abcdef' } } },
    solve: disruptions,
    check(result) {
      assert.deepEqual(result, [
        [{ error: 'network-reset', stage: 'before-body', discarded: 0 }, { committed: 'abcdef' }],
        [{ error: 'network-reset', stage: 'mid-stream', discarded: 3 }, { committed: 'abcdef' }],
      ]);
    },
  },
};
