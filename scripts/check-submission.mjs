import { open } from "node:fs/promises";
import { checkReport, reportLimit } from "../src/reader/report-checker.js";

async function readReport(path) {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,75}\.json$/.test(path)) {
    throw Error("فقط نام فایل JSON در ریشهٔ دوره را وارد کن؛ نمونه: my-final.json");
  }
  const input = await open(path, "r");
  try {
    const info = await input.stat();
    if (!info.isFile() || info.size > reportLimit) throw Error("فایل متنی عادی تا ۳۲ کیبی‌بایت لازم است.");
    const bytes = Buffer.alloc(reportLimit + 1);
    let offset = 0;
    while (offset < bytes.length) {
      const { bytesRead } = await input.read(bytes, offset, bytes.length - offset, offset);
      if (!bytesRead) break;
      offset += bytesRead;
    }
    if (offset !== info.size) throw Error("اندازهٔ فایل عوض شده؛ پس از پایان ذخیره دوباره امتحان کن.");
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, offset));
  } finally {
    await input.close();
  }
}

try {
  const [kind, file, ...extra] = process.argv.slice(2);
  if (!["price", "final"].includes(kind) || !file || extra.length) throw Error("npm run exam:check -- final my-final.json");
  const result = checkReport(kind, await readReport(file));
  console.log(JSON.stringify(result, null, 2));
  if (!result.matches) process.exitCode = 1;
} catch (error) {
  console.error(error.code === "ENOENT" ? "پرونده در ریشهٔ دوره پیدا نشد." : error.message);
  process.exitCode = 2;
}
