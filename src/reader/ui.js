import { roadmapSteps } from "./roadmap.js";

export const $ = (selector) => document.querySelector(selector);
export const num = (n) => n.toLocaleString("fa-IR");
export const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
export function reviewLink(lessonId, steps, conceptId) {
  const index = steps?.findIndex((step) => step.reviews?.some((item) => item.id === conceptId)) ?? -1;
  return index < 0 ? "" : `<a class="tag" data-review-return href="#step/${esc(lessonId)}/${index + 1}/reviews">بازگشت به گام ${num(index + 1)}</a>`;
}
export const icon = (name, size = 20) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" class="icon"><use href="icons.svg#${name}"></use></svg>`;
export const btn = (name, title, action, extra = "") =>
  `<button class="tool ${extra}" title="${esc(title)}" aria-label="${esc(title)}" data-act="${action}">${icon(name)}</button>`;
export const inline = (s) =>
  String(s)
    .split(/(`[^`\n]+`)/g)
    .map((part) =>
      part.startsWith("`")
        ? `<code dir="ltr">${esc(part.slice(1, -1))}</code>`
        : part
            .split(
              /([A-Za-z][A-Za-z0-9\-_.:()/+#@%?=]*[A-Za-z0-9/+#%)]|\b[A-Za-z]\b)/g,
            )
            .map((p, i) => (i % 2 ? `<bdi dir="ltr">${esc(p)}</bdi>` : esc(p)))
            .join(""),
    )
    .join("");
export const prose = (s) =>
  s
    .split(/\n\s*\n/)
    .map((p) => `<p>${inline(p).replaceAll("\n", "<br>")}</p>`)
    .join("");
export function recallAnswer(clinic, lookup) {
  if (!clinic.review) return prose(clinic.recall);
  const { lessonId, index } = clinic.review;
  const [before, after] = clinic.recall.split("`" + lessonId + "`");
  const target = `<a href="#lesson/${esc(lessonId)}/${index}">${inline(lookup(lessonId).title)}</a>`;
  return `<p>${inline(before)}${target}${inline(after)}</p>`;
}

export const codeBlock = (s, language = "Code") =>
  `<div class="code"><div class="codebar"><span dir="ltr">${s.file ? `<a class="examplefile" download="${esc(s.file)}" href="examples/${esc(s.file)}.txt" title="دریافت فایل مثال">${esc(s.file)}</a>` : esc(language)}</span><button data-act="copy">${icon("Copy", 15)} کپی</button></div><pre tabindex="0" dir="ltr"><code>${s.highlight || esc(s.code)}</code></pre>${s.output !== undefined ? `<div class="stdout">${s.file ? "خروجی مورد انتظار" : "نتیجه"}</div><pre tabindex="0" dir="ltr"><samp>${esc(s.output)}</samp></pre>` : ""}</div>`;
export function lessonTable({ caption, columns, rows }) {
  const header = columns.map((column) => `<th scope="col">${inline(column)}</th>`).join("");
  const body = rows.map((row) => `<tr>${row.map((value) => `<td>${inline(value)}</td>`).join("")}</tr>`).join("");
  return `<div class="lesson-table" tabindex="0" role="region" aria-label="${esc(caption)}"><table><caption>${inline(caption)}</caption><thead><tr>${header}</tr></thead><tbody>${body}</tbody></table></div>`;
}
export function referenceGuide(references, links) {
  const covered = new Set(references.map((entry) => entry.url));
  const further = links.filter((url) => !covered.has(url));
  const link = (url, title) => `<a class="source" dir="ltr" target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(title)}</a>`;
  const readings = references.map((entry) => `<li>${link(entry.url, entry.title)}
    <bdi dir="ltr">${esc(entry.section)}</bdi>${prose(entry.notes)}
    <small>${entry.status === "verified" ? "بررسی همین بخش" : "بررسی محتوایی کامل نیست"} · <bdi dir="ltr">${esc(entry.checkedAt)}</bdi> · <bdi dir="ltr">${esc(entry.versionOrDate)}</bdi></small></li>`);
  return `<p>برای هر مرجع، بخش مرتبط و نتیجهٔ بررسی آن را بخوان. بررسی یک بند به معنای اجرای نرم‌افزار یا تأیید همهٔ مثال‌های درس نیست.</p>
    <ol class="references">${readings.join("")}</ol>
    ${further.length ? "<h3>برای مطالعهٔ بیشتر</h3>" + further.map((url) => link(url, url)).join("") : ""}`;
}
export const phases = [
  ["شروع و آشنایی با مسیر", "Compass", "از کاغذ تا اولین برنامه"],
  ["مبانی جاوااسکریپت", "Braces", "مقدارها، توابع، مجموعه‌ها و مدل اجرا"],
  ["برنامه‌نویسی ناهمگام", "Timer", "زمان‌بندی و لغو کارها"],
  ["تایپ‌اسکریپت", "FileCode2", "از نوع‌ها تا اعتبارسنجی داده"],
  ["محیط اجرای Node.js", "Terminal", "فایل، جریان، پردازه و منابع"],
  ["شبکه و HTTP", "Globe", "از نشانی تا پاسخ سرور"],
  ["ساختار صفحات وب", "PanelsTopLeft", "درخت سند و رفتار مرورگر"],
  ["استخراج با Cheerio", "ScanLine", "از کارت‌های صفحه تا رکوردهای معتبر"],
  ["ساخت استخراج‌گر مستقل", "Workflow", "چند صفحه، خروجی و آزمون"],
  ["مرورگر با Playwright", "MousePointer2", "انتظار، تعامل و عیب‌یابی"],
  ["خزنده با Crawlee", "Layers", "صف، مسیریابی و مدیریت چرخهٔ اجرا"],
  ["معماری خزیدن", "Network", "اولویت، دامنه و بودجه"],
  ["مهندسی داده", "Database", "ذخیره، تغییر و منشأ داده"],
  ["کیفیت، پایداری و امنیت", "ShieldCheck", "پیشگیری، آزمون و بازیابی"],
  ["عملیات و استقرار", "Gauge", "هزینه، پایش و راهنمای عملیات"],
  ["سیستم‌های توزیع‌شده", "Server", "هماهنگی، تکرار و مرز تضمین"],
  ["پروژه و دفاع نهایی", "GraduationCap", "مسئلهٔ مستقل و ارائهٔ شواهد"],
  [
    "اسناد و منابع چندزبانه",
    "Files",
    "بخش تکمیلی مهندسی داده، پس از ایمنی ورودی",
  ],
  ["قراردادهای API", "Braces", "از OpenAPI تا GraphQL و مرز صفحه‌بندی"],
  ["دادهٔ ساخت‌یافته", "Database", "از JSON-LD تا payload و منشأ مقدار"],
  ["کشف منبع و سیاست خزش", "Network", "نقشهٔ سایت، خوراک، دام‌ها و بودجهٔ هر مبدأ"],
  ["بازپخش و دادهٔ زنده", "Monitor", "پاسخ محلی، HAR، رویداد و مرز پیام"],
  ["ذخیره و آزمون استخراج‌گر", "Database", "فایل، SQL، بازیابی و آزمون خط لوله"],
];
const storageLessons = new Set(["L-data-export-basic", "L-http-output", "L-http-tests"]);
export const group = (lesson) => {
  if (lesson.id.startsWith("L-documents-")) return 17;
  return storageLessons.has(lesson.id) ? 22 : lesson.phase;
};
export const groups = roadmapSteps.map((step) => step.phase);
export const label = (phase) => `فصل ${num(groups.indexOf(phase) + 1)}`;
export const pill = (name, text) =>
  `<span class="pair">${icon(name, 18)}${text}</span>`;
export const pageHead = (name, title, body) =>
  `<div class="pagehead"><div class="tile">${icon(name, 28)}</div><div><h1>${title}</h1><p>${body}</p></div></div>`;
