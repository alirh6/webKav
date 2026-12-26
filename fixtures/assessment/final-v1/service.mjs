import { createServer } from "node:http";
import { once } from "node:events";
import { randomInt } from "node:crypto";
import { resources } from "./resources.mjs";

const headers = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy": "default-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'; object-src 'none'",
};

export async function startAssessment({ run = randomInt(1, 1000000), clock = () => performance.now() } = {}) {
  if (!Number.isInteger(run) || run < 1 || run > 999999) throw Error("run must be an integer between 1 and 999999");
  const origins = {};
  const servers = [];
  const events = [];
  let scope, until, deadline, cooldown, closing, inFlight = 0;
  function close() {
    clearTimeout(deadline);
    closing ??= Promise.all(servers.map((server) => new Promise((resolve) => {
      server.close(resolve);
      server.closeAllConnections();
    })));
    return closing;
  }
  function handle(origin, request, response) {
    const reject = (code) => response.writeHead(code, headers).end();
    if (!scope || clock() >= until) return reject(410);
    if (request.method !== "GET") return reject(405);
    if ("http://" + request.headers.host !== origin || request.headers["sec-fetch-site"] === "cross-site") return reject(403);
    const url = origin + request.url;
    const entry = scope.paths.get(url);
    if (!entry) return reject(404);
    const { permission } = scope.manifest;
    if (events.length >= permission.maxRequests || inFlight >= permission.maxInFlight) return reject(429);
    inFlight++;
    response.once("close", () => { inFlight--; });
    const now = clock();
    if (url === scope.temporary) {
      cooldown ??= now + 1000;
      if (now < cooldown) {
        events.push({ url, status: 503, elapsedMs: Math.floor(now) });
        return response.writeHead(503, { ...headers, "Retry-After": "1" }).end();
      }
    }
    events.push({ url, status: 200, elapsedMs: Math.floor(now) });
    return response.writeHead(200, { ...headers, "Content-Type": entry.type }).end(entry.body);
  }
  try {
    for (const role of ["catalog", "readings", "bulletins"]) {
      const server = createServer({ requestTimeout: 5000, headersTimeout: 5000, keepAliveTimeout: 1000 },
        (request, response) => handle(origins[role], request, response));
      servers.push(server);
      server.listen(0, "127.0.0.1");
      await once(server, "listening");
      origins[role] = "http://127.0.0.1:" + server.address().port;
    }
    scope = resources(origins, run);
    const ttl = scope.manifest.permission.durationMinutes * 60000;
    until = clock() + ttl;
    deadline = setTimeout(close, ttl);
    deadline.unref();
    return { manifest: structuredClone(scope.manifest), close, events: () => structuredClone(events) };
  } catch (error) {
    await close();
    throw error;
  }
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  if (args.length > 1 || (args.length && !/^[1-9][0-9]{0,5}$/.test(args[0]))) throw Error("node service.mjs [run: 1..999999]");
  const exam = await startAssessment({ run: args.length ? Number(args[0]) : undefined });
  console.log(exam.manifest.origins.catalog + "/manifest.json");
  console.log("F-001 · نوبت اجرا: " + exam.manifest.run + " · توقف: Ctrl+C · حداکثر ۶۰ دقیقه");
  const stop = async () => {
    await exam.close();
    const events = exam.events();
    console.log(JSON.stringify({ requests: events.length, busy: events.filter((event) => event.status === 503).length }));
  };
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
}
