import { describe, expect, test } from "vitest";
import { execFile, spawn } from "node:child_process";
import { once } from "node:events";
import { copyFile, mkdir, mkdtempDisposable, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { promisify } from "node:util";

const execute = promisify(execFile);
const serverSource = new URL("../scripts/serve-reader.mjs", import.meta.url);
const options = (port) => ({ env: { ...process.env, PORT: String(port) }, windowsHide: true });

async function withReader(run, preferred = 0) {
  const workspace = await mkdtempDisposable(join(tmpdir(), "webkav-test-"));
  const entry = join(workspace.path, "scripts", "serve-reader.mjs");
  const site = join(workspace.path, "site");
  let server;
  try {
    await mkdir(join(workspace.path, "scripts"));
    await mkdir(site);
    await copyFile(serverSource, entry);
    await writeFile(join(site, "index.html"), "WebKav test");
    await writeFile(join(site, "app.js"), 'import "./fresh.js";');
    await writeFile(join(site, "index.json"), "{}");
    server = spawn(process.execPath, [entry, "--no-open"], {
      ...options(preferred), stdio: ["ignore", "pipe", "inherit"],
    });
    const lines = createInterface({ input: server.stdout });
    const [origin] = await Promise.race([
      once(lines, "line", { signal: AbortSignal.timeout(5000) }),
      once(server, "exit").then(() => { throw Error("Reader exited before binding"); }),
    ]);
    expect(origin).toMatch(/^http:\/\/127\.0\.0\.1:\d+$/);
    await run({ entry, site, origin });
  } finally {
    if (server?.exitCode === null && server.signalCode === null) {
      const closed = once(server, "close");
      server.kill();
      await closed;
    }
    await workspace.remove();
  }
}

describe("local WebKav launcher", () => {
  test("reuses the same reader and reads files introduced by a later build", async () => {
    await withReader(async ({ entry, site, origin }) => {
      expect((await fetch(origin + "/fresh.js")).status).toBe(404);
      await writeFile(join(site, "fresh.js"), "export const ready = true;");
      const second = await execute(process.execPath, [entry, "--no-open"], {
        ...options(new URL(origin).port), timeout: 5000,
      });
      expect(second.stdout.trim()).toBe(`${origin}\nWebKav is already running here.`);
      expect(second.stderr).toBe("");
      const module = await fetch(origin + "/fresh.js?v=2");
      expect(module.headers.get("content-type")).toContain("text/javascript");
      expect(await module.text()).toBe("export const ready = true;");
      expect(await (await fetch(origin)).text()).toBe("WebKav test");
      expect((await fetch(origin + "/scripts/serve-reader.mjs")).status).toBe(404);
      expect((await fetch(origin, { method: "POST" })).status).toBe(404);
    });
  }, 15000);

  test("chooses another port rather than opening a different service", async () => {
    const occupied = createServer((request, response) => response.end("Another service"));
    occupied.listen(0, "127.0.0.1");
    await once(occupied, "listening");
    const port = occupied.address().port;
    try {
      await withReader(async ({ origin }) => {
        expect(Number(new URL(origin).port)).not.toBe(port);
        expect(await (await fetch(origin)).text()).toBe("WebKav test");
        expect(await (await fetch(`http://127.0.0.1:${port}`)).text()).toBe("Another service");
      }, port);
    } finally {
      await new Promise((done) => occupied.close(done));
    }
  }, 15000);

  test.each(["-1", "65536", "4173x", "1.5"])("rejects invalid PORT %s before opening a browser", async (port) => {
    await expect(execute(process.execPath, ["scripts/serve-reader.mjs", "--no-open"], {
      ...options(port), timeout: 5000,
    })).rejects.toMatchObject({ code: 1, stderr: "WebKav: PORT must be an integer from 0 to 65535.\n" });
  });
});
