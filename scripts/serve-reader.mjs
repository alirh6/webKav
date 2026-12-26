import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { once } from "node:events";
import { lstat, readFile } from "node:fs/promises";
import { createServer, request } from "node:http";
import { extname, resolve } from "node:path";

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};
const fonts = {
  dana: "DanaFamily/DanaRegular",
  "dana-bold": "DanaFamily/DanaBold",
  "dana-heavy": "DanaFamily/DanaExtrabold",
  vazir: "Vazir/Vazir",
  "vazir-bold": "Vazir/Vazir-Bold",
  paykan: "Paykan/PaykanBold",
  mono: "Berkeley/Berkeley-Mono-Variable",
};
const root = resolve(import.meta.dirname, "..");
const host = "127.0.0.1";
const readerId = createHash("sha256")
  .update(import.meta.url)
  .update(await readFile(new URL(import.meta.url)))
  .digest("hex");
const fontsByPath = new Map(
  Object.entries(fonts).map(([alias, path]) => [
    `/fonts/${alias}.woff2`,
    resolve(root, `../fonts/${path}.woff2`),
  ]),
);
const publicFile = /^\/[a-zA-Z0-9][a-zA-Z0-9_-]*\.(?:html|js|css|json|svg|txt|woff2)$/;
const courseFile = /^\/(?:assessment\/(?:diagnostic|first|final)(?:\.json|-[a-z0-9-]+\.(?:json|html|md|mjs|js)\.txt)|lessons\/L-[a-z0-9-]+\.json|examples\/(?:L-[a-z0-9-]+\.(?:cjs|mjs|ts)|(?:labs|projects)-[A-Za-z0-9-]+\.(?:mjs|html|json))\.txt)$/;

function resolveResource(path) {
  if (fontsByPath.has(path)) return fontsByPath.get(path);
  if (path === "/") return resolve(root, "site/index.html");
  if (publicFile.test(path) || courseFile.test(path))
    return resolve(root, "site", path.slice(1));
  return null;
}

const server = createServer(async (req, res) => {
  const path = req.url.split("?")[0];
  const file = resolveResource(path);
  if (!file || !["GET", "HEAD"].includes(req.method))
    return res.writeHead(404).end();
  try {
    if (!(await lstat(file)).isFile()) return res.writeHead(404).end();
    const body = req.method === "HEAD" ? null : await readFile(file);
    res.writeHead(200, {
      "Content-Type": types[extname(file)],
      "Cache-Control": "no-cache",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy":
        "default-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'none'",
      ...(path === "/" ? { "X-WebKav-Reader": readerId } : {}),
    });
    res.end(body);
  } catch (error) {
    res.writeHead(error.code === "ENOENT" ? 404 : 500).end();
  }
});

function sameReader(port) {
  return new Promise((done) => {
    const check = request(
      { host, port, method: "HEAD", agent: false, signal: AbortSignal.timeout(1200) },
      (response) => {
        response.resume();
        done(response.statusCode === 200 && response.headers["x-webkav-reader"] === readerId);
      },
    );
    check.on("error", () => done(false));
    check.end();
  });
}

async function listen(preferred) {
  const limit = Math.min(preferred + 9, 65535);
  for (let port = preferred; port <= limit; port++) {
    try {
      server.listen(port, host);
      await once(server, "listening");
      return { port: server.address().port, reused: false };
    } catch (error) {
      if (error.code !== "EADDRINUSE" || !port) throw error;
      if (await sameReader(port)) return { port, reused: true };
    }
  }
  throw Error(`Ports ${preferred} through ${limit} are busy. Set PORT to a free local port.`);
}

function openBrowser(url) {
  const opener = spawn(resolve(process.env.SystemRoot, "System32/rundll32.exe"),
    ["url.dll,FileProtocolHandler", url],
    { detached: true, windowsHide: true, stdio: "ignore" },
  );
  opener.on("error", () => console.error(`Please open ${url} in your browser.`));
  opener.unref();
}

async function start() {
  const value = process.env.PORT || "4173";
  if (!/^\d{1,5}$/.test(value) || Number(value) > 65535)
    throw Error("PORT must be an integer from 0 to 65535.");
  for (const name of ["index.html", "app.js", "index.json"]) {
    const info = await lstat(resolve(root, "site", name)).catch(() => null);
    if (!info?.isFile()) throw Error(`Missing site/${name}. Run npm run build:site first.`);
  }
  const preferred = Number(value);
  const { port, reused } = await listen(preferred);
  const origin = `http://${host}:${port}`;
  console.log(origin);
  if (preferred && port !== preferred)
    console.log(`Port ${preferred} is busy. Progress is stored separately for each port.`);
  console.log(reused ? "WebKav is already running here." : "Keep this window open while studying. Press Ctrl+C to stop.");
  if (process.platform === "win32" && process.argv.includes("--open") && !process.argv.includes("--no-open"))
    openBrowser(origin + "/");
}

start().catch((error) => {
  console.error("WebKav:", error.message);
  process.exitCode = 1;
});
