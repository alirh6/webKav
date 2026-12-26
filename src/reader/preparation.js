import { esc, icon, inline } from "./ui.js";

export function preparationFor(lesson, byId, relations) {
  const entries = new Map();
  for (const { from, to, type, rationale } of relations) {
    if (!["hard-prerequisite", "recommended-prerequisite"].includes(type) || !lesson.conceptIds.includes(to)) continue;
    const source = byId.get(from);
    if (source.lessonId === lesson.id) continue;
    const key = [from, type, rationale].join("/");
    if (!entries.has(key)) entries.set(key, {
      id: from, lessonId: source.lessonId, title: source.titleFa,
      recommended: type === "recommended-prerequisite", reason: rationale, targets: [],
    });
    entries.get(key).targets.push({ id: to, lessonId: lesson.id, title: byId.get(to).titleFa });
  }
  return [...entries.values()];
}

export function preparationPanel(entries) {
  if (!entries.length) return "";
  const parts = [false, true].map((recommended) => {
    const subset = entries.filter((entry) => entry.recommended === recommended);
    if (!subset.length) return "";
    const title = recommended ? "مرور پیشنهادی، نه شرط ورود" : "پیش‌نیازهای ضروری";
    const rows = subset.map((entry) => {
      const targets = entry.targets.map((target) =>
        `<a href="#lesson/${esc(target.lessonId)}/${esc(target.id)}">${inline(target.title)}</a>`).join("، ");
      const source = `#lesson/${esc(entry.lessonId)}`;
      return `<li><a href="${source}/drill-${esc(entry.id)}">${inline(entry.title)}</a> · <a href="${source}">متن درس</a>
        <p>${inline(entry.reason)}</p><small>کاربرد در این سنجش: ${targets}</small></li>`;
    });
    return `<h3>${title}</h3><ul class="preparation">${rows.join("")}</ul>`;
  });
  return `<details class="fold" id="spreparation"><summary>پیش‌نیازها و راه مرور ${icon("ChevronDown", 17)}</summary>
  <p>روی نام هر مهارت بزن تا تمرینش در درس قبلی باز شود. اگر نمی‌توانی دلیل پاسخ را توضیح بدهی، اول متن همان درس را بخوان.</p>${parts.join("")}</details>`;
}
