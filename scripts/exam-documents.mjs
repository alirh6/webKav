import { readFile, writeFile, mkdir } from "node:fs/promises";

const diagnostic = {
  "guide.md": "راهنمای شروع",
  "manifest.json": "مجوز تمرین",
  "exam.md": "صورت آزمون و واژه‌نامه",
  "worksheet.md": "کاربرگ پاسخ",
  "catalog.html": "جدول کارگاه",
  "api.json": "شمارش اول",
  "next.json": "شمارش دوم",
  "transfer.json": "مسئلهٔ انبار",
  "rubric.md": "معیار خودسنجی",
  "answers.md": "پاسخ تشریحی",
};
const first = {
  "brief.md": "صورت کار اتاق مطالعه",
  "worksheet.md": "برگهٔ ثبت شاهد",
  "paper.md": "مشاهدهٔ آماده، بدون مرورگر",
  "delivery.md": "ساخت، اجرا و اصلاح پرونده",
  "rubric.md": "داوری و تغییر شرط",
  "labels.md": "انتقال به سفارش برچسب",
  "change.md": "پاکت تغییر سفارش",
  "answer.md": "تحلیل نمونهٔ اتاق مطالعه",
  "labels-key.md": "کلید سفارش برچسب",
};
const final = {
  "brief.md": "صورت آزمون و راه‌اندازی",
  "worksheet.json": "کاربرگ شواهد",
  "rubric.md": "معیار داوری",
  "answer.md": "تحلیل و پاسخ نمونه",
  "reference.mjs": "نمونهٔ اجرایی برداشت",
  "service.mjs": "کد سرویس آزمون",
  "resources.mjs": "کد ورودی‌ها و زمان‌بندی خرابی",
  "station-page.js": "رفتار صفحهٔ آزمایشی",
};

export function examBlocks(source, files) {
  const result = [];
  const lines = source.replaceAll("\r\n", "\n").split("\n");
  const cells = (text) => text.trim().slice(1, -1).split("|").map((value) => value.trim());
  for (const match of source.matchAll(/\[[^\]\n]+\]\(([^)\n]+)\)/g)) {
    if (!Object.hasOwn(files, match[1])) throw Error("Unknown exam link: " + match[1]);
  }
  for (let index = 0; index < lines.length; index++) {
    const text = lines[index].trim();
    if (!text) continue;
    if (text.startsWith("```")) {
      const stop = lines.indexOf("```", index + 1);
      if (stop < 0) throw Error("Unclosed example");
      result.push({ type: "code", language: text.slice(3), text: lines.slice(index + 1, stop).join("\n") });
      index = stop;
    } else if (text.startsWith("|") && text.endsWith("|")) {
      const columns = cells(text);
      const separator = cells(lines[++index]);
      if (separator.length !== columns.length || !separator.every((value) => /^:?-+:?$/.test(value))) throw Error("Exam table header");
      const rows = [];
      while (lines[index + 1]?.trim().startsWith("|")) {
        const row = cells(lines[++index]);
        if (row.length !== columns.length) throw Error("Exam table width: " + row.join(" / "));
        rows.push(row);
      }
      if (!rows.length) throw Error("Empty exam table");
      result.push({ type: "table", columns, rows });
    } else if (text.startsWith("- ")) {
      const rows = [text.slice(2)];
      while (lines[index + 1]?.startsWith("- ")) rows.push(lines[++index].slice(2));
      result.push({ type: "list", rows });
    } else {
      const heading = /^(#{1,3}) (.+)/.exec(text);
      result.push({ type: heading ? "h" + heading[1].length : "p", text: heading ? heading[2] : text });
    }
  }
  return result;
}

export async function bundleExams() {
  await mkdir("site/assessment", { recursive: true });
  for (const [kind, files] of Object.entries({ diagnostic, first, final })) {
    const chapters = [];
    for (const [name, title] of Object.entries(files)) {
      const source = await readFile(`fixtures/assessment/${kind}-v1/${name}`, "utf8");
      if (name === "manifest.json" && JSON.stringify(JSON.parse(source).displayOrder) !== JSON.stringify(Object.keys(files))) {
        throw Error("Diagnostic document order differs from manifest");
      }
      const hidden = ["answers.md", "answer.md", "labels-key.md", "service.mjs", "resources.mjs", "reference.mjs", "station-page.js"].includes(name);
      const file = kind + "-" + name + ".txt";
      const blocks = name.endsWith(".md") ? examBlocks(source, files)
        : [{ type: "code", language: name, text: source }];
      await writeFile("site/assessment/" + file, source);
      chapters.push({ name, title, hidden, file, blocks });
    }
    await writeFile("site/assessment/" + kind + ".json", JSON.stringify(chapters));
  }
}
