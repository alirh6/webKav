import { readFile, writeFile } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
const run = promisify(execFile);
const base = "examples/generated/";
const samples = JSON.parse(await readFile(base + "index.json", "utf8"));
if (!samples.length) throw Error("Build the reader first");
const norm = (s) => s.trim().replaceAll("\r\n", "\n");
const results = [];
for (const { file, stdout } of samples) {
  if (!/^L-[a-z0-9-]+\.(mjs|cjs|ts)$/.test(file))
    throw Error("Unexpected example name");
  const started = performance.now();
  const elapsed = () => Math.round(performance.now() - started);
  const timeout = /^L-(crawlee|pw|browser-replay)-/.test(file) ? 90000 : 20000;
  try {
    const args = file.endsWith(".ts")
      ? ["--import", "tsx", base + file]
      : [base + file];
    const actual = await run(process.execPath, args, {
      timeout,
      windowsHide: true,
    });
    if (norm(actual.stdout) !== norm(stdout))
      throw Error(`Expected ${stdout}\nGot ${actual.stdout}`);
    results.push({ file, ok: true, durationMs: elapsed() });
  } catch (error) {
    const message = error.killed ? "Process terminated at the " + timeout + "ms limit" : error.message;
    console.error(file, message);
    results.push({ file, ok: false, durationMs: elapsed(), timeoutMs: timeout, error: message });
  }
}
await writeFile(
  "reports/generated/example-results.json",
  JSON.stringify({ date: new Date().toISOString(), node: process.version, results }, null, 2),
);
const failed = results.filter((s) => !s.ok).length;
console.log(`${results.length - failed}/${results.length} passed`);
if (failed) process.exitCode = 1;
