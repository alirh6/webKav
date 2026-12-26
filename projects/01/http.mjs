import { createServer, get } from 'node:http';
import { once } from 'node:events';

// Only a path crosses the client boundary. No DNS, redirects or proxy settings.
export async function laboratory(route, work) {
  const server = createServer((req, res) => {
    const reply = route(req.url);
    if (reply === null) return res.destroy(); // deliberate transport failure
    const { status = 200, type = 'application/json', body } = reply;
    res.writeHead(status, { 'content-type': `${type}; charset=utf-8` });
    res.end(typeof body === 'string' ? body : JSON.stringify(body));
  });
  const host = '127.0.0.1';
  server.listen(0, host);
  await once(server, 'listening');
  const { port } = server.address();
  function request(path) {
    if (!/^\/(?!\/)[!-~]{0,512}$/.test(path)) throw new Error('invalid lab path');
    return new Promise((resolve, reject) => {
      const req = get({ host, port, path, agent: false }, res => {
        const chunks = [];
        let size = 0;
        res.on('error', reject);
        res.on('data', chunk => {
          size += chunk.length;
          if (size > 64 * 1024) res.destroy(new Error('response too large'));
          else chunks.push(chunk);
        });
        res.on('end', () => resolve({ status: res.statusCode,
          type: res.headers['content-type']?.split(';')[0], body: Buffer.concat(chunks).toString('utf8') }));
      });
      req.on('error', reject);
      req.setTimeout(3000, () => req.destroy(new Error('lab timeout')));
    });
  }
  try {
    return await work(request);
  } finally {
    const closed = once(server, 'close');
    server.close();
    server.closeAllConnections();
    await closed;
  }
}
