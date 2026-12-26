import { roomSheet } from "./room-sheet.js";
import { codeBlock, esc, icon, inline, num } from "./ui.js";

function renderBlocks(sections, kind, chapters, title) {
  const markup = (value) => value.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*|\[[^\]\n]+\]\([a-z0-9.-]+\))/g).map((part) => {
    if (part.startsWith("**")) return "<strong>" + inline(part.slice(2, -2)) + "</strong>";
    const link = /^\[([^\]]+)\]\(([a-z0-9.-]+)\)$/.exec(part);
    if (!link || !chapters.some(({ name }) => name === link[2])) return inline(part);
    return `<a href="#exam/${kind}/${link[2]}">${inline(link[1])}</a>`;
  }).join("");
  return sections.map((part) => {
    if (part.type === "code") return codeBlock({ code: part.text }, part.language);
    if (part.type === "table") {
      const header = part.columns.map((column) => `<th scope="col">${markup(column)}</th>`).join("");
      const rows = part.rows.map((row) => `<tr>${row.map((value) => `<td>${markup(value)}</td>`).join("")}</tr>`).join("");
      return `<div class="lesson-table" tabindex="0" role="region" aria-label="${esc(title)}"><table><thead><tr>${header}</tr></thead><tbody>${rows}</tbody></table></div>`;
    }
    if (part.type === "list") return `<ul>${part.rows.map((text) => `<li>${markup(text)}</li>`).join("")}</ul>`;
    const tag = ["h1", "h2", "h3"].includes(part.type) ? part.type : "p";
    return `<${tag}>${markup(part.text)}</${tag}>`;
  }).join("");
}

export function reportPanel(kind) {
  const price = kind === "price";
  const first = kind === "first";
  const example = { revision: 2, offers: [{ key: "seller/item", page: 1, raw: "400", unit: "TOMAN", rials: 4000, change: -10 }],
    activeAfterPartial: 0, historyBeforeCommit: 0, historyAfterReplay: 0 };
  return `<section class="practice report-check" data-report="${kind}">
  <h2>بررسی خروجی خودت</h2>
  ${price ? `<p>تغییر چهار پیشنهاد را در یک نسخهٔ جدا اجرا کن. از نسخهٔ دوم چهار ردیف بده. کلید به شکل <code dir="ltr">seller/sku</code> است. متن مبلغ و واحد اصلی، مبلغ تبدیل‌شده به ریال و اختلاف ریالی با نوبت اول را نگه دار. سپس شمارهٔ نسخهٔ فعال بعد از دریافت ناقص، تعداد ردیف‌های تاریخچه در بازخوانی پس از قطعِ پیش از ثبت و تعدادشان پس از بازپخش موفق را اضافه کن.</p>
  <details class="fold"><summary>شکل فایل با مقدارهای فرضی، نه پاسخ</summary>${codeBlock({ code: JSON.stringify(example, null, 2) }, "JSON")}<p>نسخهٔ واقعی هر چهار ردیف را می‌خواهد؛ ترتیب ردیف‌ها مهم نیست. برای بررسی از پایانه می‌توانی از <code dir="ltr">npm run exam:check -- price my-price.json</code> هم استفاده کنی.</p></details>` : ""}
  ${first ? '<p>فقط دو پیام ساختگی اجرا را با رقم انگلیسی وارد کن؛ نه فرمان، مسیر شخصی یا خود کد را. این متن ذخیره یا ارسال نمی‌شود. بررسی تطابق دو خط، اجرای فایل، مشاهدهٔ مرورگر یا تشخیص علت را اثبات نمی‌کند.</p><label>دو خط چاپ‌شده<textarea dir="ltr" spellcheck="false" maxlength="160" autocomplete="off" placeholder="morning …&#10;evening …"></textarea></label>' : `<p>فقط دادهٔ ساختگی این تمرین را وارد کن؛ حداکثر ۳۲ کیبی‌بایت. متن را ذخیره یا ارسال نمی‌کنیم. این بررسی مقدارهای گزارش را با انتظار همین مسئله می‌سنجد؛ کد تو را اجرا نمی‌کند و داوری مستقل نیست.</p>
  <label>متن گزارش <bdi>JSON</bdi><textarea dir="ltr" spellcheck="false" maxlength="32768" autocomplete="off" placeholder="{ … }"></textarea></label>`}
  <div class="actions"><button class="primary" type="button" data-compare>بررسی گزارش</button><button class="secondary" type="button" data-clear>پاک کردن متن</button></div>
  <div role="status" data-report-result aria-live="polite" aria-atomic="true"></div></section>`;
}

export function activateReport(panel) {
  const input = panel.querySelector("textarea");
  const feedback = panel.querySelector("[data-report-result]");
  const compare = panel.querySelector("[data-compare]");
  panel.querySelector("[data-clear]").onclick = () => {
    input.value = "";
    feedback.replaceChildren();
    input.focus();
  };
  input.oninput = () => feedback.replaceChildren();
  compare.onclick = async () => {
    compare.disabled = true;
    try {
      const { checkReport } = await import("./report-checker.js");
      const result = checkReport(panel.dataset.report, input.value);
      if (result.matches) {
        feedback.textContent = "گزارش با داده‌های این تمرین مطابقت دارد. برای داوری پیاده‌سازی، شواهد اجرای جداگانه لازم است.";
      } else {
        feedback.innerHTML = `<p>${num(result.issues.length)} مورد برای بازبینی:</p><ul>${result.issues.map(({ path, message }) => `<li><code dir="ltr">${esc(path)}</code> · ${esc(message)}</li>`).join("")}</ul>`;
      }
    } catch {
      feedback.textContent = "ابزار بررسی آماده نیست. اتصال به سرور دوره را بررسی کن؛ گزارش ارزیابی نشد.";
    } finally {
      compare.disabled = false;
    }
  };
}

export function examPage(kind, selected, chapters) {
  const final = kind === "final";
  const first = kind === "first";
  const current = chapters.find(({ name }) => name === selected) ?? chapters[0];
  const position = chapters.indexOf(current);
  const route = "#exam/" + kind + "/";
  const paths = chapters.map((part, index) =>
    `<a class="tag" href="${route}${esc(part.name)}"${current === part ? ' aria-current="page"' : ""}>${num(index + 1)}. ${inline(part.title)}</a>`);
  const split = chapters.findIndex(({ hidden }) => hidden);
  const back = final ? "#lesson/L-capstone" : first ? "#step/L-local-versions/4" : "#lesson/L-orientation";
  const content = renderBlocks(current.blocks, kind, chapters, current.title);
  const next = chapters[position + 1];
  const previous = chapters[position - 1];
  return `<article class="paper panel single exam" data-document="${esc(current.name)}">
    <div class="between"><a class="quiet" href="#roadmap">نقشهٔ راه</a><button class="quiet" data-act="print">${icon("Printer", 16)} چاپ برگه</button></div>
    <div class="kicker">${final ? "آزمون پایانی · F-001" : first ? "تحویل فصل اول · اتاق مطالعه و سفارش برچسب" : "تعیین سطح · D-001"} · بخش ${num(position + 1)} از ${num(chapters.length)}</div>
    <details class="fold exam-nav"><summary>رفتن به بخش دیگر آزمون</summary>${paths.slice(0, split).join("")}<p>فقط پس از ثبت پاسخ:</p>${paths.slice(split).join("")}</details>
    ${current.hidden ? `<h1>${inline(current.title)}</h1><p>تا وقتی پاسخ خودت را ثبت نکرده‌ای، این بخش را باز نکن. حل پس از مشاهدهٔ کلید، تمرین هدایت‌شده است.</p><details class="fold exam-key"><summary>پاسخم را ثبت کرده‌ام؛ نمایش نمونه</summary>${content.replace("<h1>", "<h2>").replace("</h1>", "</h2>")}</details>`
    : (current.blocks[0]?.type === "h1" ? "" : `<h1>${inline(current.title)}</h1>`) + content}
    <a class="tag" href="assessment/${esc(current.file)}" download="${esc(current.name)}">دریافت متن اصلی <bdi dir="ltr">${esc(current.name)}</bdi></a>
    ${first && current.name === "brief.md" ? '<div class="actions"><a class="primary" target="_blank" rel="noopener" href="halls.html">باز کردن اتاق مطالعه در برگهٔ تازه</a><a class="quiet" href="#step/L-web-evidence/2">مرور کار با دفتر شبکه</a></div>' : ""}
    ${first && current.name === "worksheet.md" ? roomSheet() : ""}
    ${first && current.name === "delivery.md" ? reportPanel("first") + '<div class="actions"><a href="#step/L-workbench/9">مرور اجرای فایل</a><a href="#step/L-local-versions/1">مرور نسخه‌ها</a></div>' : ""}
    ${first && ["rubric.md", "labels-key.md"].includes(current.name) ? '<a href="#step/L-js-values/1">پس از بازبینی: نخستین گام جاوااسکریپت</a>' : ""}
    ${final && current.name === "brief.md" ? reportPanel("final") : ""}
    <div class="between pager">${previous ? `<a href="${route}${esc(previous.name)}">قبلی: ${inline(previous.title)}</a>` : ""}
    ${next ? `<a href="${route}${esc(next.name)}">بعدی: ${inline(next.title)}</a>` : `<a href="${back}">بازگشت به درس</a>`}</div></article>`;
}
