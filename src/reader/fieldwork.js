import { esc, inline, num, prose } from "./ui.js";

export function latinDigits(input) {
  return input.replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));
}

export function integerText(input) {
  const value = latinDigits(input.trim()).replace(/^−/, "-");
  if (!/^[+-]?(?:[0-9]+|[1-9][0-9]{0,2}(?:,[0-9]{3})+|[1-9][0-9]{0,2}(?:٬[0-9]{3})+)$/.test(value)) return null;
  const amount = Number(value.replaceAll(",", "").replaceAll("٬", ""));
  return Number.isSafeInteger(amount) ? String(amount) : null;
}

export function checkFieldwork(item, attempt) {
  if (!attempt) return { status: "empty", count: 0, results: [] };
  if (attempt.revision !== item.revision || attempt.answers.length !== item.questions.length) {
    return { status: "outdated", count: 0, results: [] };
  }
  const results = item.questions.map(({ answer, options }, index) => {
    const raw = attempt.answers[index];
    if (!raw.trim()) return "missing";
    const value = options ? raw : integerText(raw);
    return value === null ? "format" : value === answer ? "correct" : "retry";
  });
  const count = results.filter((status) => status === "correct").length;
  return { status: count === item.questions.length ? "complete" : "retry", count, results };
}

export function fieldworkLabel(item, attempt) {
  const { status, count } = checkFieldwork(item, attempt);
  if (status === "empty") return "هنوز پاسخ نداده‌ای";
  if (status === "outdated") return "مسئله تغییر کرده؛ دوباره بررسی کن";
  return num(count) + " از " + num(item.questions.length) + " پاسخ درست";
}

function feedback(item, attempt) {
  const { results, status } = checkFieldwork(item, attempt);
  if (status === "empty") return "";
  if (status === "outdated") return `<p>مسئله تغییر کرده است. پاسخ‌های پیشین در ارزیابی جدید حساب نمی‌شوند و با بررسی بعدی جایگزین می‌شوند.</p><details class="fold"><summary>پاسخ‌های نسخهٔ قبل</summary><ol>${attempt.answers.map((value) => `<li>${esc(value) || "بدون پاسخ"}</li>`).join("")}</ol></details>`;
  const list = results.map((result, index) => {
    const message = result === "correct" ? "درست است." : result === "missing" ? "هنوز پاسخ نداده‌ای."
      : result === "format" ? "یک عدد صحیح بدون واحد بنویس؛ مثلاً ۱۲ یا ۱٬۲۰۰." : inline(item.questions[index].hint);
    return `<li>${num(index + 1)}. ${message}</li>`;
  });
  const review = item.step ? `#step/${item.lessonId}/${item.step}/text` : `#lesson/${item.lessonId}/${item.sectionIndex}`;
  const next = status === "complete" ? "حالا با تغییر شرط، استدلالت را هم بیازما."
    : `<a href="${review}">مرور: ${inline(item.section)}</a>`;
  return `<p><strong>${fieldworkLabel(item, attempt)}</strong> · ${next}</p><ul>${list.join("")}</ul>`;
}

export function fieldworkSection(item, attempt) {
  if (!item) return "";
  const current = checkFieldwork(item, attempt).status === "outdated" ? [] : attempt?.answers ?? [];
  const fields = item.questions.map(({ prompt, options }, index) => {
    const saved = current[index] ?? "";
    const label = num(index + 1) + ". " + inline(prompt);
    const name = "response-" + index;
    if (!options) return `<label class="field-number">${label}<input name="${name}" class="field" dir="ltr" inputmode="${item.questions[index].answer.startsWith("-") ? "text" : "numeric"}" maxlength="24" autocomplete="off" value="${esc(saved)}"></label>`;
    const choices = options.map((option) => `<label><input type="radio" name="${name}" value="${esc(option)}"${saved === option ? " checked" : ""}>${inline(option)}</label>`);
    return `<fieldset><legend>${label}</legend>${choices.join("")} </fieldset>`;
  });
  return `<section id="sfieldwork" class="practice fieldwork"><h2>${inline(item.title)}</h2>
    ${prose(item.scenario)}<p>فقط عدد یا گزینه را وارد کن. رقم‌های فارسی و انگلیسی پذیرفته می‌شوند. ${item.step ? "اولین و آخرین بررسی" : "آخرین بررسی"} در پیشرفت همین مرورگر می‌ماند و تسلط مستقل را تأیید نمی‌کند.</p>
    <form data-fieldwork>${fields.join("")}<button class="primary" type="submit">بررسی پاسخ‌ها</button>
    <div data-field-result role="status" aria-live="polite" aria-atomic="true">${feedback(item, attempt)}</div></form>
    <details class="fold" data-guidance><summary>روش حل و دلیل نتیجه</summary>${prose(item.explanation)}</details>
    <h3>اگر شرط عوض شود چه؟</h3>${prose(item.followup)}<details class="fold" data-guidance><summary>پاسخ به تغییر شرط</summary>${prose(item.followupAnswer)}</details></section>`;
}

export function activateFieldwork(form, item, onCheck) {
  const result = form.querySelector("[data-field-result]");
  form.addEventListener("input", () => {
    result.textContent = "پاسخ‌ها عوض شده‌اند؛ برای ثبت این نسخه دوباره بررسی کن.";
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = new FormData(form);
    const answers = item.questions.map((question, index) => input.get("response-" + index) ?? "");
    const attempt = { revision: item.revision, answers };
    result.innerHTML = feedback(item, attempt);
    onCheck(attempt);
  });
}
