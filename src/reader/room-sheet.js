import { latinDigits } from "./fieldwork.js";
import { esc, num } from "./ui.js";

const shifts = [
  {
    key: "morning", title: "صبح",
    rows: [
      { id: "03", position: "1", raw: "0", shown: "0" },
      { id: "3", position: "2", raw: "2", shown: "2" },
      { id: "18", position: "3", raw: "7", shown: "7" },
    ],
  },
  {
    key: "evening", title: "عصر",
    rows: [
      { id: "03", position: "3", raw: "5", shown: "—" },
      { id: "3", position: "1", raw: "null", shown: "4" },
      { id: "18", position: "2", raw: "4", shown: "5" },
    ],
  },
];

export function checkObservations(form) {
  const report = { issues: [], observed: 0, provided: 0, missing: 0 };
  const read = (name) => latinDigits(String(form.get(name) ?? "").trim());
  let firstSource;
  for (const shift of shifts) {
    const prefix = shift.key + "-";
    const issue = (field, text) => report.issues.push({ field: prefix + field, message: shift.title + " · " + text });
    const source = read(prefix + "source");
    if (!["missing", "observed", "provided"].includes(source)) {
      issue("source", "روشن کن شاهد را خودت دیدی، از روی برگه خواندی یا در اختیار نداری.");
      continue;
    }
    report[source]++;
    let deliver = false;
    if (source !== "missing") {
      if (firstSource && source !== firstSource) {
        issue("source", "دو منشأ را در یک گزارش مخلوط نکن. مشاهدهٔ ناقص را جدا نگه دار و تحلیل برگهٔ آماده را از ابتدا روی برگهٔ دیگری انجام بده.");
      }
      firstSource = source;
      const counts = [];
      let comparable = true;
      for (const { id, position, raw, shown } of shift.rows) {
        const cell = (name) => read(prefix + id + "-" + name);
        const mark = (name, message) => issue(id + "-" + name, "اتاق «" + id + "» · " + message);
        const recorded = cell("raw");
        const display = cell("shown").replace(/^-$/, "—");
        if (cell("position") !== position) mark("position", "جای این شناسه را در فهرست پاسخ از یک بشمار، نه در صفحه.");
        if (recorded !== raw) mark("raw", "در پاسخ همان نوبت، مقدار کنار شناسه را عیناً بخوان. عدد صفر با اعلام نشدن فرق دارد.");
        if (display !== shown) mark("shown", "از خانهٔ صفحه پس از پایان نمایش بخوان؛ خالی گذاشتن خانه با ثبت خط تیره فرق دارد.");
        if (!/^(?:null|0|[1-9][0-9]{0,7})$/.test(recorded) || !/^(?:—|0|[1-9][0-9]{0,7})$/.test(display)) {
          comparable = false;
          continue;
        }
        const same = recorded === "null" ? display === "—" : recorded === display;
        if (cell("agreement") !== (same ? "same" : "different")) mark("agreement", "معنی دو مقداری را که خودت در همین ردیف نوشته‌ای مقایسه کن؛ درستی رونویسی جدا بررسی می‌شود.");
        if (same && recorded !== "null") counts.push(Number(recorded));
      }
      if (!comparable) continue;
      const highest = Math.max(...counts);
      deliver = counts.length === shift.rows.length && counts.filter((value) => value === highest).length === 1;
    }
    if (read(prefix + "decision") !== (deliver ? "deliver" : "hold")) {
      issue("decision", "طبق نوشته‌های خودت برای تحویل، همهٔ عددها باید معلوم و با نمایش یکسان باشند و بیشینهٔ یکتا داشته باشی. اگر شاهد نداری باید تحویل متوقف شود.");
    }
  }
  return report;
}

function choice(name, label, options) {
  const entries = Object.entries(options).map(([key, title]) => `<option value="${key}">${title}</option>`);
  return `<label>${label}<select class="field" name="${name}"><option value="">انتخاب کن</option>${entries.join("")}</select></label>`;
}

function shiftFields({ key, title, rows }) {
  const source = choice(key + "-source", "شاهد این نوبت را از کجا آوردی؟", {
    observed: "خودم پاسخ و صفحه را دیدم", provided: "از برگهٔ آماده خواندم", missing: "شاهد کافی ندارم",
  });
  const controls = rows.map(({ id }) => {
    const prefix = key + "-" + id + "-";
    return `<fieldset><legend>${title} · اتاق <bdi>${id}</bdi></legend>
      <label>شماره در پاسخ<input class="field" name="${prefix}position" dir="ltr" inputmode="numeric" maxlength="2"></label>
      <label>متن خام تعداد<input class="field" name="${prefix}raw" dir="ltr" maxlength="8" spellcheck="false"></label>
      <label>نمایش صفحه<input class="field" name="${prefix}shown" dir="ltr" maxlength="8"></label>
      ${choice(prefix + "agreement", "دو شاهد این اتاق", { same: "سازگارند", different: "اختلاف دارند" })}</fieldset>`;
  });
  return `<section data-round="${key}"><h3>نوبت ${title}</h3>${source}${controls.join("")}
    ${choice(key + "-decision", "تصمیم برای «" + title + "»", { deliver: "اعلام نتیجه", hold: "توقف تحویل" })}</section>`;
}

export function roomSheet() {
  return `<section class="practice desk room-sheet"><h2>بررسی اختیاری شش ردیف</h2>
    <p>اول یادداشت و دلیل خودت را روی کاغذ نگه دار. اینجا فقط مقدارهای ساختگی را وارد کن. اگر شاهدی کم است، «شاهد کافی ندارم» را انتخاب کن؛ از روی نوبت دیگر حدس نزن. مشاهدهٔ شخصی و برگهٔ آماده را در یک گزارش ترکیب نکن.</p>
    <p>رقم فارسی یا انگلیسی بنویس. برای مقدار اعلام‌نشده، در متن پاسخ <code dir="ltr">null</code> و برای خط تیرهٔ صفحه <code dir="ltr">-</code> بنویس. در «دو شاهد» فقط همان اتاق را بررسی کن. برابری مقدارها با کافی بودن شاهد برای تحویل کل نوبت فرق دارد.</p>
    <p>رونویسی با نمونه سنجیده می‌شود، ولی مقایسه و تصمیم را از روی عددهای خودت می‌سنجیم. اگر عدد یا نشانه‌ای خواندنی نباشد، اول همان خانه را درست کن. این فرم موقت است. برنامه پاسخ‌ها را ذخیره یا ارسال نمی‌کند. با ترک این برگه، متن از دست می‌رود.</p>
    <form data-observations autocomplete="off" method="dialog">${shifts.map(shiftFields).join("")}
      <div class="actions"><button class="primary" type="submit">بررسی ردیف‌ها</button><button class="secondary" type="reset">پاک کردن برگه</button></div>
      <div data-observation-result role="status" aria-live="polite" aria-atomic="true"></div>
    </form></section>`;
}

export function bindRoomSheet(form) {
  const feedback = form.querySelector("[data-observation-result]");
  function clearFeedback() {
    feedback.replaceChildren();
    for (const field of form.querySelectorAll("[aria-invalid]")) field.removeAttribute("aria-invalid");
  }
  form.addEventListener("input", clearFeedback);
  form.addEventListener("change", (event) => {
    const round = event.target.closest("[data-round]");
    if (!round || event.target.name !== round.dataset.round + "-source") return;
    for (const fieldset of round.querySelectorAll("fieldset")) {
      fieldset.disabled = fieldset.hidden = event.target.value === "missing";
    }
  });
  form.addEventListener("reset", () => {
    clearFeedback();
    for (const fieldset of form.querySelectorAll("fieldset")) fieldset.disabled = fieldset.hidden = false;
  });
  feedback.addEventListener("click", (event) => {
    const field = event.target.closest("[data-cell]")?.dataset.cell;
    if (field) form.elements.namedItem(field).focus();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFeedback();
    const { issues, observed, provided, missing } = checkObservations(new FormData(form));
    if (issues.length) {
      for (const { field } of issues) form.elements.namedItem(field).setAttribute("aria-invalid", "true");
      const actions = issues.map(({ field, message }) => `<li><button type="button" data-cell="${field}">${esc(message)}</button></li>`);
      feedback.innerHTML = `<p>${num(issues.length)} مورد برای بررسی؛ برای برگشت به هر خانه، روی توضیح آن بزن.</p><ul>${actions.join("")}</ul>`;
      return;
    }
    const message = missing ? "برای نوبت بی‌شاهد توقف ثبت شد؛ آن نوبت هنوز بررسی نشده است. پس از دسترسی مجاز، از نو مشاهده کن."
      : "رونویسی و تصمیم دو نوبت با نمونه سازگارند. هنوز باید اختلاف را با دو توضیح ممکن تحلیل کنی و از تصمیمت دفاع کنی.";
    feedback.textContent = message + " طبق گفتهٔ تو: مشاهدهٔ شخصی «" + num(observed) + "» نوبت و برگهٔ آماده «" + num(provided) + "» نوبت. این بررسی جای اجرای مستقل یا داوری را نمی‌گیرد.";
  });
}
