import { esc, icon, inline, num, prose } from "./ui.js";
import { blankSheet, decisions, recordDraft, recordSubmission, rowStates, sheetEvidence } from "./ledger.js";

const outcomes = {
  retry: "نیاز به اصلاح", "needs-reasoning": "منتظر توضیح تو",
  "ready-for-review": "آمادهٔ بازبینی انسانی", outdated: "صورت کار عوض شده است",
};
const corrections = {
  blank: ["id", "شناسهٔ خواسته‌شده را بنویس، حتی اگر برگه‌ای نرسیده باشد."],
  outside: ["id", "شناسه در فهرست نیست. صفر آغازین و تفاوت شناسه با شمارهٔ برگه را بررسی کن."],
  duplicate: ["id", "این شناسه قبلاً آمده است. شاهدهایش باید در یک ردیف جمع شوند."],
  source: ["refs", "شمارهٔ همهٔ برگه‌های امروز برای همین شناسه را هر کدام یک بار بنویس. اگر شاهدی نیست، این خانه را خالی بگذار."],
  state: ["state", "وضعیت را بازبینی کن: آیا شاهد امروز داری؟ مقدار و واحد روشن‌اند؟ همهٔ شاهدها پس از تبدیل با هم سازگارند؟"],
  amount: ["value", "عدد را پس از تبدیل به واحد خواسته‌شده بنویس؛ بدون واژه یا اعشار. صفرِ واقعی هم عدد است."],
  "unexpected-value": ["value", "وقتی عدد قابل اتکا نداری، خانهٔ مقدار باید خالی باشد؛ نه صفر و نه خط تیره."],
  missing: [null, "فهرست شناسه‌ها را با ردیف‌های جدول تطبیق بده. دست‌کم یک شناسه هنوز ردیف مجزا ندارد."],
  coverage: ["known", "فقط ردیف‌هایی را بشمار که یک مقدار قطعی دارند، نه تعداد برگه‌ها را."],
  winners: ["winners", "بین مقدارهای معلوم و هم‌واحد مقایسه کن. شناسهٔ همهٔ موارد مساوی در رتبهٔ اول را بنویس، نه مقدارشان را."],
  decision: ["decision", "تعداد ردیف‌های معلوم را با شرط گیرنده کنار هم بگذار. اجازهٔ تحویل محدود را از خود صورت کار بخوان."],
};

const digits = (value) => String(value).replace(/[0-9]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);
const codes = (list) => list.map((id) => `<bdi>${digits(id)}</bdi>`).join("، ");
const rowName = (index, field) => "rows-" + index + "-" + field;
const fold = (label, body, attr) => `<details class="fold" ${attr}><summary>${label}${icon("ChevronDown", 17)}</summary>${body}</details>`;

function cardList(item) {
  const cards = item.cards.map((card, index) => {
    const amount = card.amount === null ? "اعلام نشده" : num(card.amount) + " " + esc(card.unit || "(بدون واحد)");
    return `<li data-source-card><span>برگهٔ ${num(index + 1)} · ${card.day}</span><span>شناسهٔ <bdi>${digits(card.id)}</bdi></span><strong>${amount}</strong></li>`;
  });
  return `<aside class="desk-cards" aria-label="برگه‌های ورودی"><h2>برگه‌های ورودی</h2><p>فقط امروز · شناسه‌ها: ${codes(item.targets)}</p>
    <ul>${cards.join("")}</ul><p class="step-caption">${inline(item.noise)}</p></aside>`;
}

function input(name, label, value) {
  return `<label>${label}<input class="field" name="${name}" dir="ltr" maxlength="80" value="${esc(value)}"></label>`;
}
function select(name, label, selected, options) {
  const choices = Object.entries(options).map(([value, text]) => `<option value="${value}"${value === selected ? " selected" : ""}>${text}</option>`);
  return `<label>${label}<select name="${name}"><option value="">انتخاب کن</option>${choices.join("")}</select></label>`;
}
function note(name, label, value) {
  return `<label>${label}<textarea name="${name}" maxlength="1200">${esc(value)}</textarea></label>`;
}
function rowFields(item, row, index) {
  return `<fieldset data-ledger-row><legend>ردیف ${num(index + 1)}</legend>
    ${input(rowName(index, "id"), "شناسه", row.id)}${input(rowName(index, "refs"), "شمارهٔ برگه‌ها", row.refs)}
    ${select(rowName(index, "state"), "وضعیت", row.state, rowStates)}${input(rowName(index, "value"), "مقدار به " + esc(item.unit), row.value)}
  </fieldset>`;
}

function feedback(item, record) {
  if (!record) return "";
  const help = record.assisted ? "راهنما یا پاسخ را باز کرده‌ای." : "در این کارگاه هنوز راهنما یا پاسخ را باز نکرده‌ای.";
  const summary = record.first ? sheetEvidence(item, record) : null;
  const history = summary ? `<p>بررسی اول: ${outcomes[summary.first.result]}${record.first.assisted ? " (با راهنما)" : ""} · تعداد بررسی: ${num(record.count)}</p>` : "";
  const caption = `<p class="step-caption">${help}</p>`;
  if (record.draft) return `<p>این پیش‌نویس هنوز بررسی نشده است.</p>${history}${caption}`;
  const { result, issues } = summary.latest;
  const problems = issues.map(({ kind, row }) => {
    const [field, message] = corrections[kind];
    const description = row === undefined ? message : "ردیف " + num(row + 1) + ": " + message;
    const target = row === undefined ? field : rowName(row, field);
    return field ? `<li><button type="button" data-return-field="${target}">${description}</button></li>` : `<li>${description}</li>`;
  });
  const next = result === "retry" ? `<p>روی پیام بزن تا به خانهٔ مربوط برگردی.</p><ul>${problems.join("")}</ul>` : result === "needs-reasoning"
    ? "<p>جدول و تصمیم درست‌اند. دلیل تصمیم و پاسخ به تغییر شرط را در دو کادر بنویس و دوباره بررسی کن.</p>"
    : "<p>جدول و تصمیم با برگه‌ها می‌خوانند. رایانه فقط وجود دو توضیح را می‌سنجد، نه درستی آن‌ها را. گزارش را به بازبین بده تا استدلالت را با شاهد بسنجد.</p>";
  return `<div data-outcome="${result}"><h3>${outcomes[result]}</h3>${next}${history}${caption}</div>`;
}

function review(item, record) {
  if (!record?.first) return "";
  return fold("بعد از نوشتن پاسخ: مقایسه با استدلال نمونه", prose(item.review), "data-ledger-review") +
    `<button type="button" class="secondary" data-ledger-export>${icon("Download", 17)} دریافت اولین و آخرین بررسی</button>
     <p class="step-caption">نسخهٔ دریافت‌شده شامل دو بررسی ثبت‌شده است، نه تغییرهای پیش‌نویس. برای نگهداری همهٔ داده‌ها از تنظیمات خروجی بگیر.</p>`;
}

export function deskSummary(cases, saved) {
  const reports = cases.filter((item) => saved[item.id]).map((item) => {
    const record = saved[item.id];
    const status = item.revision !== record.revision ? outcomes.outdated : record.draft ? "پیش‌نویس" : outcomes[sheetEvidence(item, record).latest.result];
    return `<div><a href="#desk/${item.id}">${inline(item.title)} · ${status}</a></div>`;
  });
  return reports.length ? `<section class="panel library"><h2>کارگاه تحویل فصل اول</h2>${reports.join("")}</section>` : "";
}

export function deskPage(cases, item, record) {
  const index = cases.indexOf(item);
  const next = cases[index + 1];
  const links = cases.map((entry, position) => `<a href="#desk/${entry.id}" ${entry.id === item.id ? 'aria-current="page"' : ""}>${num(position + 1)}. ${inline(entry.title)}</a>`);
  const intro = `<div class="kicker">کارگاه تحویل فصل اول · پروندهٔ ${num(index + 1)} از ${num(cases.length)}</div>
    <h1>${inline(item.title)}</h1><div class="actions step-links">${links.join("")}</div>`;
  if (record && record.revision !== item.revision) return `<article class="paper panel single" data-ledger-stale>${intro}<p>صورت کار تغییر کرده است. پاسخ قبلی با داده‌های جدید سنجیده نمی‌شود. پیش از شروع دوباره از پروندهٔ قبلی خروجی بگیر.</p>
    <div class="actions"><button class="secondary" data-ledger-old>دریافت پروندهٔ قبلی</button><button class="quiet" data-ledger-restart>شروع دوباره با داده‌های جدید</button></div></article>`;
  const sheet = record?.draft ?? record?.latest?.sheet ?? blankSheet(item);
  const order = item.order === "min" ? "کمترین" : "بیشترین";
  return `<article class="paper panel study desk" data-desk="${item.id}">${intro}
    <p class="lead">${inline(item.brief)}</p>${prose(item.scope)}
    <p>برگه‌ها ساختگی‌اند. فقط با همین داده‌ها کار کن. پیش‌نویس‌ها، باز کردن راهنما و اولین و آخرین بررسی در همین مرورگر می‌مانند. دادهٔ شخصی ننویس.</p>
    <div class="desk-work">${cardList(item)}
    <form data-ledger autocomplete="off">
      <h2>جدول تو</h2>
      <p>برای هر شناسهٔ خواسته‌شده یک ردیف بساز، حتی اگر برگه‌ای نرسیده باشد. ترتیب آزاد است. همهٔ برگه‌های همان شناسه در روز خواسته‌شده را با «،» جدا کن. وقتی برگه‌ای نیست، شمارهٔ برگه‌ها را خالی بگذار. فقط برای وضعیت «معلوم» مقدار بنویس؛ بدون واژه و با رقم فارسی یا انگلیسی.</p>
      ${fold("یک نمونه از روش پر کردن ردیف", "<p>اگر در نمونه‌ای دیگر تنها دو برگهٔ ۸ و ۹ هر دو برای شناسهٔ ۰۵ در یک روز عدد ۶ جعبه را ثبت کنند، ردیف چنین است: شناسه ۰۵، شمارهٔ برگه‌ها «۸،۹»، وضعیت «معلوم»، مقدار ۶. دو شاهد یک موجودی‌اند، نه دوازده جعبه.</p>", "data-ledger-hint")}
      ${sheet.rows.map((row, position) => rowFields(item, row, position)).join("")}
      <h2>تصمیم برای دادهٔ اولیه</h2>
      ${input("known", "چند شناسه مقدار معلوم دارند؟", sheet.known)}
      ${input("winners", "شناسه‌های دارای " + order + " مقدار معلوم، با جداکنندهٔ «،»", sheet.winners)}
      ${select("decision", "طبق شرط گیرنده چه می‌کنی؟", sheet.decision, decisions)}
      ${note("why", "به چه شاهدهایی تکیه کردی؟ چه چیزی را نمی‌توانی ادعا کنی؟ دلیل تصمیم را برای گیرنده بنویس.", sheet.why)}
      <h2>اگر شرط عوض شود</h2>${prose(item.change)}
      ${note("changed", "بدون دست زدن به جدول نخست، نتیجهٔ تازه را با دلیل بنویس.", sheet.changed)}
      ${fold("راهنمای این پرونده", prose(item.hint), "data-ledger-hint")}
      <div class="actions"><button type="submit" class="primary">بررسی جدول و تصمیم</button><button type="button" class="quiet" data-ledger-clear>برگهٔ خالی</button></div>
      <div data-ledger-result tabindex="-1" role="status">${feedback(item, record)}</div>
      <div data-ledger-after>${review(item, record)}</div>
    </form></div>
    <section><h2>بازبینی و تلاش بعدی</h2>
    <p>بازبین باید یک ردیف را از روی شمارهٔ برگه‌ها دوباره بسازد و بپرسد: «اگر این شاهد را بردارم، هنوز می‌توانی همین نتیجه را بگیری؟» شناسهٔ عوض‌شده، صفر به‌جای مجهول، واحد حدسی یا تحویل بیرون از اجازه خطای بحرانی است. دلیل را بنویس، همان ردیف را اصلاح کن و دوباره بسنج.</p>
    <p>در نوبت دیگری یک پروندهٔ متفاوت را بدون باز کردن راهنما حل کن. اگر همه را دیده‌ای، از بازبین برگه‌های ساختگی تازه بگیر. این کارگاه جای اجرای فایل و بازبینی تغییر در پایان فصل را نمی‌گیرد.</p>
    <div class="actions"><a href="#exam/first">تحویل عملی پایان فصل</a><a href="#step/primer/3">مرور شناسه‌ها</a><a href="#step/primer/5">مرور دادهٔ گمشده</a><a href="#step/primer/10">مرور دامنهٔ ادعا</a></div></section>
    <div class="between pager"><a href="#steps/L-orientation">گام‌های فصل اول</a>
      ${next ? `<a class="primary" href="#desk/${next.id}">پروندهٔ بعدی ${icon("ArrowLeft", 17)}</a>` : '<a class="primary" href="#exam/first">آزمون عملی: اتاق مطالعه</a>'}</div>
    </article>`;
}

function readSheet(form, item) {
  const data = new FormData(form);
  const sheet = blankSheet(item);
  for (const [index, row] of sheet.rows.entries()) {
    for (const key of Object.keys(row)) row[key] = data.get(rowName(index, key));
  }
  for (const key of ["known", "winners", "decision", "why", "changed"]) sheet[key] = data.get(key);
  return sheet;
}

export function bindDesk(main, item, saved, persist, download, restart) {
  let record = saved[item.id];
  if (main.querySelector("[data-ledger-stale]")) {
    main.querySelector("[data-ledger-old]").onclick = () => download(record, "webkav-ledger-" + item.id + "-old.json");
    main.querySelector("[data-ledger-restart]").onclick = () => {
      if (!confirm("فقط کار قبلی این پرونده پاک شود؟")) return;
      delete saved[item.id];
      persist();
      restart();
    };
    return;
  }
  const form = main.querySelector("[data-ledger]");
  const result = form.querySelector("[data-ledger-result]");
  const after = form.querySelector("[data-ledger-after]");
  function update(next) {
    record = saved[item.id] = next;
    result.innerHTML = feedback(item, record);
    persist();
  }
  form.addEventListener("input", () => update(recordDraft(item, record, readSheet(form, item), false)));
  form.addEventListener("toggle", (event) => {
    const source = event.target;
    if (!source.open || !source.matches("[data-ledger-hint], [data-ledger-review]") || record?.assisted) return;
    if (record) update({ ...record, assisted: true });
    else update(recordDraft(item, record, readSheet(form, item), true));
  }, true);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    update(recordSubmission(item, record, readSheet(form, item), false));
    after.innerHTML = review(item, record);
    result.focus();
  });
  form.addEventListener("click", (event) => {
    const target = event.target.closest("button");
    if (!target) return;
    if (target.dataset.returnField) form.elements.namedItem(target.dataset.returnField).focus();
    if (target.matches("[data-ledger-export]")) download(sheetEvidence(item, record), "webkav-ledger-" + item.id + ".json");
    if (target.matches("[data-ledger-clear]") && confirm("پیش‌نویس این پرونده خالی شود؟ اولین و آخرین بررسی و سابقهٔ راهنمایی حفظ می‌شوند.")) {
      for (const field of form.querySelectorAll("input, select, textarea")) field.value = "";
      update(recordDraft(item, record, blankSheet(item), false));
      form.elements.namedItem(rowName(0, "id")).focus();
    }
  });
}
