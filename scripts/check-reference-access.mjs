import { readFile, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const { sources } = JSON.parse(await readFile(resolve(root, "docs/curriculum/data/sources.json"), "utf8"));
const results = [];
let cursor = 0;
async function worker() {
  while (cursor < sources.length) {
    const source = sources[cursor++];
    const startedAt = new Date().toISOString();
    const start = performance.now();
    try {
      const response = await fetch(source.url, {
        signal: AbortSignal.timeout(10000),
        redirect: "follow",
        headers: { "user-agent": "WSE-reference-access-check/0.1 (documentation availability check)" },
      });
      await response.body?.cancel();
      results.push({ id: source.id, requestedUrl: source.url, finalUrl: response.url,
        startedAt, httpStatus: response.status, durationMs: Math.round(performance.now() - start),
        result: response.ok ? "observed-accessible" : "http-error" });
    } catch (error) {
      results.push({ id: source.id, requestedUrl: source.url, startedAt,
        durationMs: Math.round(performance.now() - start), result: "unverified",
        error: error.message, cause: error.cause?.code ?? null });
    }
  }
}
await Promise.all(Array.from({ length: Math.min(3, sources.length) }, worker));
results.sort((a, b) => a.id.localeCompare(b.id, "en"));
const report = {
  checkedAt: new Date().toISOString(), node: process.version,
  scope: "Exact-URL GET availability only, 10s timeout, max 3 concurrent. Does not verify scientific claims, API compatibility, versions or page contents. Registry statuses are not automatically changed.",
  results,
};
await mkdir(resolve(root, "reports"), { recursive: true });
await writeFile(resolve(root, "reports/reference-access.json"), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ sources: results.length, accessible: results.filter((item) => item.result === "observed-accessible").length,
  unverified: results.filter((item) => item.result === "unverified").length,
  httpErrors: results.filter((item) => item.result === "http-error").length }, null, 2));
