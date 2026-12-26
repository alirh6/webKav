import { esc, icon, inline, num, prose, reviewLink } from "./ui.js";
import { evidenceLimit } from "./state.js";

const types = {
  conceptual: "تحلیل مفهومی",
  "code-reading": "خواندن و پیش‌بینی کد",
  implementation: "پیاده‌سازی",
  debugging: "عیب‌یابی",
  transfer: "انتقال به مسئلهٔ تازه",
  architecture: "طراحی و دفاع",
  browser: "رفتار مرورگر",
  security: "تصمیم ایمن",
};
const labels = {
  "not-started": "هنوز پاسخی ثبت نشده",
  "needs-evidence": "نیازمند تکمیل شواهد",
  "self-reported": "خودسنجی تکمیل شد؛ نیازمند بررسی مستقل",
  stopped: "توقف و اصلاح خطای تعیین‌کننده",
  outdated: "صورت مسئله تغییر کرده؛ یادداشت قبلی باقی است. معیارها را دوباره بسنج.",
};
export function attemptStatus(card, saved) {
  if (!saved) return "not-started";
  if (saved.revision !== card.revision) return "outdated";
  if (saved.critical === "present") return "stopped";
  return saved.critical === "absent" && saved.evidence.trim() && saved.checks.every(Boolean)
    ? "self-reported" : "needs-evidence";
}
export const attemptLabel = (card, saved) => labels[attemptStatus(card, saved)];

export function attemptFor(card, saved) {
  if (saved?.revision === card.revision) return saved;
  return { revision: card.revision, evidence: saved?.evidence ?? "", checks: [false, false, false], critical: "unknown" };
}

export function evidenceReport(lessonId, card, saved) {
  const attempt = attemptFor(card, saved);
  return {
    format: "webkav-evidence/1",
    exportedAt: new Date().toISOString(),
    lessonId,
    conceptId: card.id,
    assessmentId: card.assessmentId,
    title: card.title,
    revision: card.revision,
    targetLevel: card.targetLevel,
    type: card.type,
    input: card.input,
    task: card.task,
    artifact: card.artifact,
    evidence: attempt.evidence,
    evidenceRevision: saved?.revision ?? null,
    criteria: card.criteria.map((criterion, index) => ({ criterion, selfReported: attempt.checks[index] })),
    stop: card.stop,
    critical: attempt.critical,
    result: attemptStatus(card, saved),
    source: card.source,
    independentReview: "not-performed",
    localExecution: "not-verified",
    identityGuarantee: false,
  };
}

export function assessmentCard(lessonId, card, saved, steps) {
  const attempt = attemptFor(card, saved);
  const id = esc(card.id);
  const criteria = card.criteria.map((criterion, index) =>
    `<label class="criterion"><input type="checkbox" data-check ${attempt.checks[index] ? "checked" : ""}><span>${inline(criterion)}</span></label>`,
  ).join("");
  const options = [["unknown", "هنوز بررسی نکرده‌ام"], ["present", "این خطا را دارم"], ["absent", "بررسی کردم و این خطا را ندارم"]]
    .map(([value, title]) => `<option value="${value}" ${attempt.critical === value ? "selected" : ""}>${title}</option>`).join("");
  return `<details class="fold assessment" id="s${id}" data-case="${id}">
  <summary><span>${inline(card.title)}<small data-status>${attemptLabel(card, saved)}</small></span>${icon("ChevronDown", 17)}</summary>
  <div class="kicker">${types[card.type]} · سطح هدف <bdi>${esc(card.targetLevel)}</bdi> · <a href="#lesson/${esc(lessonId)}/${id}">پیوند این سنجش</a></div>
  ${reviewLink(lessonId, steps, card.id)}
  <h3>ورودی</h3>${prose(card.input)}<h3>مسئله</h3>${prose(card.task)}<h3>چه تحویل بدهم؟</h3>${prose(card.artifact)}
  <label>پاسخ یا نشانی شواهد محلی من<textarea data-evidence maxlength="${evidenceLimit}" rows="4" placeholder="پیش‌بینی، نتیجهٔ واقعی، دلیل تصمیم و آزمون مرزی…">${esc(attempt.evidence)}</textarea></label>
  <details class="fold rubric"><summary>پس از حل: ارزیابی با سه معیار ${icon("ChevronDown", 17)}</summary>
  <p>برای هر مورد فقط وقتی علامت بزن که بتوانی شاهدش را نشان بدهی.</p>${criteria}
  <h3>خطای تعیین‌کننده</h3>${prose(card.stop)}<label>وضعیت این خطا در پاسخ من<select data-critical>${options}</select></label>
  <p role="status" data-status>${attemptLabel(card, saved)}</p>
  <button class="secondary" data-act="evidence">${icon("Download", 17)} دریافت کاربرگ و شواهد</button>
  <a class="source" target="_blank" rel="noopener noreferrer" dir="ltr" href="${esc(card.source)}">${esc(card.source)}</a></details></details>`;
}

export function assessmentSection(lessonId, cards, attempts, steps) {
  if (!cards.length) return "";
  return `<section id="sassessments"><h2>سنجش عملی هر مفهوم</h2>
  <p>${num(cards.length)} مسئلهٔ مستقل داری. ابتدا بدون دیدن معیارها حل کن. اگر کد اجرا کردی، فرمان، نسخه، خروجی و زمان را ثبت کن. برای کار دستی مسیر تصمیم را بنویس. چیزی را که اجرا نکرده‌ای، نتیجهٔ اجرا ننام.</p>
  <p>پاسخ‌ها روی همین مرورگر و در خروجی پیشرفت ذخیره می‌شوند؛ اطلاعات خصوصی ننویس. تکمیل خودسنجی به معنی تأیید تسلط نیست. برای سطح پنجم، دفاع از طرح و بازبینی مستقل هم لازم است.</p>
  ${cards.map((card) => assessmentCard(lessonId, card, attempts[card.id], steps)).join("")}</section>`;
}
