import {
  $,
  icon,
  btn,
  num,
  esc,
  inline,
  prose,
  codeBlock,
  referenceGuide,
  recallAnswer,
  reviewLink,
  phases,
  groups,
  group,
  label,
  pill,
  pageHead,
} from "./ui.js";
import { load, save, validate, normalize, fresh, grade } from "./state.js";
import { fieldworkLabel, fieldworkSection, activateFieldwork } from "./fieldwork.js";
import { activateReport, examPage, reportPanel } from "./exam.js";
import { bindRoomSheet } from "./room-sheet.js";
import { lessonBlock } from "./lesson-block.js";
import { studyIndex, nextStudyKey, studyStatus } from "./study-state.js";
import { bindStep, bindStepFilter, stepMap, stepPage, stepSummary } from "./study.js";
import { bindDesk, deskPage, deskSummary } from "./desk.js";
import { workshop, activateWorkshop, about } from "./workshop.js";
import { roadmapSteps } from "./roadmap.js";
import { preparationPanel } from "./preparation.js";
import { assessmentSection, attemptLabel, evidenceReport } from "./assessment.js";

const main = $("main"),
  dialog = $("dialog");
async function get(file) {
  const res = await fetch(file + ".json", { signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw Error("دریافت فایل ناموفق بود.");
  return res.json();
}
const catalog = await get("index");
const stepEntries = studyIndex(catalog);
const ledgerEntries = new Map(catalog.ledgers.map((item) => [item.id, item]));
const { lessons } = catalog,
  ids = new Set(lessons.map((l) => l.id));
const fieldworkIds = new Set(lessons.filter((lesson) => lesson.fieldwork).map((lesson) => lesson.id));
const caseIds = new Set(lessons.flatMap((lesson) => lesson.cases.map((card) => card.id)));
const lookup = (id) => lessons.find((l) => l.id === id);
let state,
  blocked = false,
  timer,
  epoch = 0,
  current,
  body,
  searchIndex;
function notify(message) {
  clearTimeout(timer);
  $("#toast").textContent = message;
  timer = setTimeout(() => ($("#toast").textContent = ""), 3600);
}
try {
  state = load(ids, caseIds, fieldworkIds, stepEntries, ledgerEntries);
} catch {
  state = fresh();
  blocked = true;
  notify("ذخیرهٔ محلی خوانده نشد. از داده‌های فعلی خروجی بگیرید.");
}
function persist() {
  try {
    if (blocked) {
      notify("ذخیرهٔ محلی غیرفعال است؛ برای نگه داشتن تغییرات خروجی بگیرید.");
      return;
    }
    save(state);
  } catch {
    notify("ذخیره انجام نشد؛ از پیشرفت خود خروجی بگیرید.");
  }
}
function appearance() {
  document.documentElement.classList.toggle("dark", state.dark);
  document.body.dataset.size = state.size;
  document.body.dataset.space = state.space;
}
function toggle(k, id) {
  state[k] = state[k].includes(id)
    ? state[k].filter((x) => x !== id)
    : [...state[k], id];
  persist();
}
const due = () =>
  Object.keys(state.review).filter((id) => state.review[id].due <= Date.now());
const next = () =>
  state.last && !state.read.includes(state.last)
    ? lookup(state.last)
    : lessons.find((l) => !state.read.includes(l.id)) || lessons.at(-1);
const nav = [
  ["home", "Map", "مسیر یادگیری"],
  ["roadmap", "Route", "نقشهٔ راه"],
  ["labs", "FlaskConical", "آزمایشگاه"],
  ["projects", "FolderKanban", "پروژه‌ها"],
  ["glossary", "BookOpen", "واژه‌نامه"],
];
function header(type) {
  const route = type === "lesson" ? "home" : type === "workshop" ? "labs" : ["steps", "step", "desk"].includes(type) ? "roadmap" : type;
  $("#header").innerHTML =
    `<div class="wrap bar"><a href="#home" class="brand"><img src="mark.svg" width="39" height="39" alt="">وب‌کاو</a>
 <nav>${nav.map(([id, i, t]) => `<a href="#${id}" ${route === id ? 'aria-current="page"' : ""}>${icon(i, 18)}${t}</a>`).join("")}</nav>
 <div class="tools"><button class="search" aria-label="جست‌وجو در دوره" data-act="search">${icon("Search", 19)}<span>جست‌وجو در دوره</span><kbd>/</kbd></button>${btn(state.dark ? "Sun" : "Moon", state.dark ? "حالت روشن" : "حالت تاریک", "theme")}<a class="tool" href="#saved" title="نشان‌ها، یادداشت‌ها و کاربرگ‌ها" aria-label="نشان‌ها، یادداشت‌ها و کاربرگ‌ها">${icon("Bookmark")}</a>${btn("Settings2", "تنظیمات مطالعه", "settings")}</div></div>`;
}
function row(l) {
  const read = state.read.includes(l.id),
    active = l.id === next().id;
  return `<a class="lessonrow ${active ? "here" : ""}" href="#lesson/${l.id}"><span class="step">${icon(read ? "CircleCheck" : active ? "CirclePlay" : "Circle", active ? 22 : 17)}</span><span>${inline(l.title)}</span>${state.marks.includes(l.id) ? icon("Bookmark", 16) : ""}<small>${l.ready ? `${num(l.minutes)} دقیقه` : "در حال تألیف"}</small>${icon("ChevronLeft", 17)}</a>`;
}
function home() {
  const stepKey = nextStudyKey(stepEntries, state.study),
    start = next(),
    routeToStudy = state.study.last || !state.last ? "#step/" + stepKey : "#lesson/" + start.id,
    startLabel = routeToStudy === "#step/primer/1" ? "شروع از صفر" : state.study.last ? "ادامهٔ گام‌ها" : "ادامهٔ یادگیری",
    p = group(start),
    percent = Math.round((state.read.length / lessons.length) * 100);
  return `<section class="hero"><div><div class="eyebrow"><span></span> دورهٔ جامع وب اسکرپینگ</div>
 <h1>مهندسی <em>استخراج داده</em> از وب</h1>
 <p>از خواندن یک برگه روی کاغذ تا ساخت و نگهداری خزنده‌های حرفه‌ای</p>
 <div class="meta">${pill("BookOpen", num(lessons.length) + " درس")}${pill("FlaskConical", num(catalog.labs) + " آزمایشگاه")}${pill("FolderOpen", num(catalog.projects) + " پروژه")}</div>
 <div class="actions"><a class="primary" href="${routeToStudy}">${startLabel} ${icon("ArrowLeft", 19)}</a><a href="#steps" class="secondary">${icon("Route", 18)}گام‌های دوره</a>${routeToStudy === "#step/primer/1" ? "" : '<a href="#step/primer/1" class="quiet">شروع از صفر</a>'}<a href="#about" class="secondary">${icon("Info", 18)}راهنمای دوره</a></div></div><img class="art" src="hero.svg" alt="استخراج داده از یک صفحه و انتقال آن به پایگاه داده"></section>
 <div class="dashboard"><section><div class="between sectionhead"><h2>سرفصل‌های دوره</h2><button class="quiet" data-act="expand">${icon("ChevronsUpDown", 16)} باز کردن همه</button></div>
 <div class="chapters">${groups
   .map((g, k) => {
     const list = lessons.filter((l) => group(l) === g),
       [name, i] = phases[g];
     return `<details class="chapter panel c${k % 5}" ${p === g ? "open" : ""}><summary><span class="tile">${icon(i, 25)}</span><div><small>${label(g)}</small><h3>${inline(name)}</h3></div><span class="count">${num(list.length)} درس</span>${icon("ChevronDown", 19)}</summary><div class="rows">${list.map(row).join("")}</div></details>`;
   })
   .join("")}</div></section>
 <aside class="side"><section class="panel stats"><div class="between"><h3>${icon("ChartNoAxesColumnIncreasing", 22)}پیشرفت من</h3><strong>${num(percent)}٪</strong></div><progress max="${lessons.length}" value="${state.read.length}" aria-label="پیشرفت مطالعه"></progress>
 <p>${num(state.read.length)} از ${num(lessons.length)} درس خوانده شده</p>
 <p><a class="quiet" href="#steps">${num([...stepEntries].filter(([key, step]) => studyStatus(step, state.study.records[key]) === "practised").length)} از ${num(stepEntries.size)} گام تمرین‌شده ${icon("ArrowLeft", 15)}</a></p>
 ${state.last ? `<p><a class="quiet" href="#lesson/${start.id}">ادامهٔ متن درس: ${inline(start.title)}</a></p>` : ""}<div class="statsline"><a href="#review">${pill("History", "مرور امروز")}<b>${num(due().length)}</b></a><a href="#saved">${pill("Bookmark", "نشان‌شده‌ها")}<b>${num(state.marks.length)}</b></a></div></section>
 <section class="panel try"><div class="miniart" aria-hidden="true"><div><i></i><i></i><i></i><br><span>&lt;<b>h1</b>&gt;</span>Web<span>&lt;/<b>h1</b>&gt;</span></div>${icon("MousePointer2", 33)}</div><h3>اولین استخراج را امتحان کن</h3><p>با انتخاب یک عنصر، دادهٔ آن را روی همین صفحه ببین.</p><a class="quiet" href="#workshop">ورود به کارگاه ${icon("ArrowLeft", 17)}</a></section></aside></div>`;
}
function roadmap() {
  const items = roadmapSteps.map((step, index) => {
    const [title, iconName, summary] = phases[step.phase];
    const phaseLessons = lessons.filter((lesson) => group(lesson) === step.phase);
    const challenge = phaseLessons.find((lesson) => lesson.fieldwork)?.fieldwork;
    const exercise = challenge ? `<p class="chapter-exercise"><a href="#lesson/${challenge.lessonId}/fieldwork">تمرین با بازخورد: ${inline(challenge.title)}</a> · ${fieldworkLabel(challenge, state.fieldwork[challenge.lessonId])}</p>` : "";
    const readCount = phaseLessons.filter((lesson) =>
      state.read.includes(lesson.id),
    ).length;
    const nextLesson =
      phaseLessons.find((lesson) => !state.read.includes(lesson.id)) ||
      phaseLessons.at(-1);
    return `<li class="roadmap-step panel"><div class="roadmap-index" aria-hidden="true">${num(index + 1)}</div><div class="roadmap-content"><div class="roadmap-meta"><span>${label(step.phase)}</span><span>${num(readCount)} از ${num(phaseLessons.length)} درس علامت‌خورده</span></div><h2>${icon(iconName, 22)}${inline(title)}</h2><p class="roadmap-summary">${inline(summary)}</p><div class="roadmap-details"><section><h3>توانایی این ایستگاه</h3><p>${inline(step.outcome)}</p></section><section><h3>خروجی پیشنهادی</h3><p>${inline(step.artifact)}</p></section><section><h3>خودسنجی پیش از ادامه</h3><p>${inline(step.check)}</p></section></div>${exercise}${step.phase === 0 ? '<a class="quiet" href="#desk/price">کارگاه تحویل با سه پروندهٔ مستقل</a> · <a class="quiet" href="#exam/first">آزمون عملی اتاق مطالعه</a>' : ""}<div class="roadmap-action"><a class="quiet" href="#steps/finish-${step.phase}">تحویل و دفاع</a><a class="quiet" href="#steps/${phaseLessons[0].id}">${num(phaseLessons.length)} درس · ${num(phaseLessons.reduce((total, lesson) => total + lesson.steps.length, 0))} گام</a><a class="quiet" href="#lesson/${nextLesson.id}">${readCount === phaseLessons.length ? "بازبینی این مرحله" : "ورود به این مرحله"}${icon("ArrowLeft", 17)}</a></div></div></li>`;
  });
  return `${pageHead("Route", "نقشهٔ راه دوره", `${num(roadmapSteps.length)} ایستگاه از آشنایی و پیش‌نیازها تا طراحی و دفاع از یک پروژهٔ حرفه‌ای.`)}<section class="roadmap-intro panel"><h2>چطور از این نقشه استفاده کنی</h2><p>ترتیب درس‌ها و پیوندهای پیش‌نیاز را در خود دوره دنبال کن. برای هر ایستگاه، خروجی پیشنهادی بساز و معیار خودسنجی را با یک ورودی تازه امتحان کن. شمار درس‌های علامت‌خورده فقط سابقهٔ مطالعه است و به‌تنهایی تسلط را نشان نمی‌دهد؛ این معیارها هم راهنمای تمرین‌اند، نه تأیید مستقل مهارت.</p>  <div class="actions"><a class="primary" href="#steps">گام‌های دوره</a><a class="quiet" href="#exam/diagnostic">تعیین سطح پیش از دوره · ۹۰ دقیقه</a><a class="quiet" href="#exam/final">آزمون پایانی · سه سرویس محلی</a></div><div class="roadmap-rhythm"><span>${icon("BookOpen", 18)} مفهوم و نمونه را بخوان</span><span>${icon("FlaskConical", 18)} روی نمونهٔ محلی تمرین کن</span><span>${icon("CheckCheck", 18)} نتیجه و محدودیت را ثبت کن</span></div></section><ol role="list" class="roadmap-list">${items.join("")}</ol>`;
}
const details = (title, value, anchor = "") =>
  `<details class="fold"${anchor ? ` id="s${esc(anchor)}"` : ""}><summary>${title}${icon("ChevronDown", 17)}</summary>${value}</details>`;
const link = (id) =>
  `<a class="tag" href="#lesson/${id}">${inline(lookup(id).title)}</a>`;
function caseLinks(lesson, cards, showStatus = false) {
  return cards.map((card) => {
    const status = showStatus ? " · " + attemptLabel(card, state.attempts[card.id]) : "";
    return `<a class="tag" href="#lesson/${lesson.id}/${card.id}">${inline(card.title)}${esc(status)}</a>`;
  }).join("");
}
function practicePreparation(prerequisites) {
  if (!prerequisites?.length) return "";
  const entries = prerequisites.map((id) => {
    const lesson = lookup(id);
    return details(inline(lesson.title), link(id) + `<h3>سنجش مهارت‌های این درس</h3>${caseLinks(lesson, lesson.cases)}`);
  });
  return `<h2>آمادگی برای اجرا</h2><p>اگر در بخشی از کار تردید داری، درس مرتبط را مرور کن یا پیش از دیدن راه‌حل یکی از سنجش‌هایش را انجام بده.</p>${entries.join("")}`;
}
function projectChanges(item) {
  if (!item.applications?.length) return "";
  const tasks = item.applications.map(({ lessonId, task, check }) => {
    const lesson = lookup(lessonId);
    return details(inline(lesson.title),
      `${prose(task)}${details("معیار تحویل این تغییر", prose(check))}${link(lessonId)}<h3>تمرین مهارت‌های همین درس</h3>${caseLinks(lesson, lesson.cases)}`,
      lessonId);
  });
  return `<section id="schanges"><h2>از نمونه تا کار مستقل</h2><p>از یک درس شروع کن. در نسخه‌ای جدا، تغییر خواسته‌شده را پیاده کن یا اگر مسئله دستی است رد تصمیم‌ها را بنویس. ابتدا پیش‌بینی و نتیجهٔ خودت را ثبت کن؛ سپس معیار تحویل را باز کن. فرمان اجرای نمونه این تغییرها را نمی‌آزماید.</p>${tasks.join("")}</section>`;
}
function reading(l, b) {
  const index = lessons.indexOf(l),
    g = group(l),
    marked = state.marks.includes(l.id),
    read = state.read.includes(l.id);
  const jump = (i, t) => `<a href="#lesson/${l.id}/${i}">${inline(t)}</a>`;
  const clinic = b.clinic;
  const entry = clinic ? `<section id="sentry"><h2>${jump("entry", "پیش از شروع")}</h2>${prose(clinic.readiness)}${details("پاسخ و راه مرور", recallAnswer(clinic, lookup))}</section>` : "";
  const incident = clinic ? `<section id="sclinic"><h2>${jump("clinic", clinic.title)}</h2>${prose(clinic.case)}${details("تحلیل گام‌به‌گام و اصلاح", prose(clinic.walkthrough))}</section>` : "";
  const transfer = clinic ? `<section id="stransfer"><h2>${jump("transfer", "آزمون انتقال به مسئلهٔ تازه")}</h2>${prose(clinic.transfer)}${details("پس از حل، با این معیارها بسنج", `<ol>${clinic.criteria.map((criterion) => `<li>${inline(criterion)}</li>`).join("")}</ol>`)}</section>` : "";
  const block = (part, position) => lessonBlock(l.id, part, position);
  const answer = b.solutionFormat === "code" ? codeBlock({ code: b.solution }, "JavaScript") : prose(b.solution);
  const reasoning = b.solutionNotes ? "<h3>چرا این نتیجه را می‌گیریم؟</h3>" + prose(b.solutionNotes) : "";
  const exercise = `<section id="spractice" class="practice"><h2>${icon("PencilLine")} تمرین مستقل</h2>${prose(b.exercise)}${details("یک راهنمایی", prose(b.hint))}${details("پاسخ تشریحی", answer + reasoning)}<button class="secondary" data-act="done">${state.done.includes(l.id) ? "تمرین انجام شد ✓" : "تمرین را انجام دادم"}</button></section>`;
  return `<div class="crumb"><a href="#home">مسیر یادگیری</a>${icon("ChevronLeft", 16)}${label(g)} <span></span>${btn(marked ? "BookmarkCheck" : "Bookmark", marked ? "حذف نشان" : "نشان کردن", "mark")}${btn("NotebookPen", "یادداشت من", "note")}${btn("Printer", "چاپ درس", "print")}${btn("Settings2", "تنظیم متن", "settings")}</div>
 <div class="reading ${state.studio ? "studio" : ""}"><aside class="toc panel"><div class="switch"><button data-act="book" aria-pressed="${!state.studio}">${icon("BookOpen", 16)} مطالعه</button><button data-act="studio" aria-pressed="${state.studio}">${icon("Columns2", 16)} کارگاه</button></div>
 <details open><summary>در این درس ${icon("ChevronDown", 16)}</summary>${b.preparation.length ? jump("preparation", "پیش‌نیازها و راه مرور") : ""}${clinic ? jump("entry", "پیش از شروع") : ""}${b.sections.map((s, i) => jump(i, s.title)).join("")}${clinic ? jump("clinic", clinic.title) : ""}${jump("drills", "تمرین‌های موضوعی")}${jump("practice", "تمرین مستقل")}${l.fieldwork ? jump("fieldwork", "تمرین با بازخورد") : ""}${clinic ? jump("transfer", "آزمون انتقال") : ""}${jump("assessments", "سنجش عملی هر مفهوم")}${jump("quiz", "سنجش و مرور")}${jump("ref", "واژه‌ها و منابع")}</details></aside>
 <article class="panel paper" data-lesson="${l.id}"><div class="kicker">درس ${num(index + 1)} از ${num(lessons.length)} · حدود ${num(l.minutes)} دقیقه مطالعه</div><h1>${inline(l.title)}</h1><p class="lead">${inline(b.lead)}</p>
 ${l.id === "L-orientation" ? '<p>اولین بار است جدول می‌خوانی؟ از <a href="#step/primer/1">پیش‌درآمد کاغذی</a> شروع کن. اگر می‌خواهی پیش از آموزش سطح خودت را بسنجی، <a href="#exam/diagnostic">آزمون اختیاریِ کارگاه کاغذ</a> را انجام بده. برای شروع از صفر به قبولی در آن نیازی نداری.</p>' : ""}
 ${["L-orientation", "L-local-versions"].includes(l.id) ? '<a class="tag" href="#desk/price">کارگاه تحویل فصل اول</a>' : ""}
 ${l.id === "L-local-versions" ? '<a class="tag" href="#exam/first">تحویل عملی فصل اول: اتاق مطالعه</a>' : ""}
 ${stepSummary(l, state.study)}
 ${l.id === "L-capstone" ? '<a class="tag" href="#exam/final">آزمون پایانی مستقل: گزارش ایستگاه‌های بارش</a>' : ""}
 ${preparationPanel(b.preparation)}
 ${entry}${b.sections.map(block).join("")}${incident}
 <section id="sdrills"><h2>تمرین‌های موضوعی</h2><p>اول خودت پاسخ بده. بعد نتیجه و دلیل آن را با راه‌حل مقایسه کن و ورودی دوم را هم بیازما.</p>
 ${b.drills.map((d) => details(inline(d.title), reviewLink(l.id, b.steps, d.id) + prose(d.explain) + `<h3>مسئله</h3>` + prose(d.task) + details("پاسخ و تغییر ورودی", prose(d.solution) + `<h3>حالا چه عوض می‌شود؟</h3>` + prose(d.check)), "drill-" + d.id)).join("")}
 ${b.labIds.map((id) => `<a class="tag" href="#labs/${id}">${icon("FlaskConical", 17)} آزمایشگاه <bdi>${id}</bdi></a>`).join("")}</section>${exercise}${fieldworkSection(l.fieldwork, state.fieldwork[l.id])}${transfer}${assessmentSection(l.id, b.assessments, state.attempts, b.steps)}
 <section id="squiz"><h2>خودت را بسنج</h2><p>${inline(b.quiz.question)}</p><div class="answers">${b.quiz.options.map((o, i) => `<button data-answer="${i}">${num(i + 1)}. ${inline(o)}</button>`).join("")}</div><p role="status" id="result"></p></section>
 <section id="sref"><h2>واژه‌ها و منابع</h2>${b.terms.map(([term, desc]) => `<p><bdi dir="ltr">${esc(term)}</bdi> · ${inline(desc)}</p>`).join("")}
 ${details("راهنمای مراجعه به مستندات", referenceGuide(b.references, b.sources))}
 ${l.id === "L-capstone" ? '<a class="tag" href="#projects/P-A/integrated">تمرین پیوستهٔ قیمت: از دریافت تا بازیابی</a>' : ""}
 ${b.projects.length ? details("پروژه‌های مرتبط", b.projects.map((id) => `<a class="tag" href="#projects/${id}/${l.id}">کاربرد این درس در <bdi>${id}</bdi></a>`).join("")) : ""}</section>
 <button class="primary" data-act="read">${icon("CheckCheck")} ${read ? "خوانده شد · لغو ثبت" : "درس را خواندم"}</button>
 <div class="between pager">${index ? `<a href="#lesson/${lessons[index - 1].id}">درس قبلی</a>` : ""}<a href="${index === lessons.length - 1 ? "#review" : "#lesson/" + lessons[index + 1]?.id}">${index === lessons.length - 1 ? "مرور آموخته‌ها" : "درس بعدی"} ${icon("ArrowLeft", 17)}</a></div></article>
 ${state.studio ? `<aside class="bench panel"><h3>میز تمرین</h3><p>صورت تمرین را کنار درس نگه دار و پاسخ خود را بنویس. نوشته‌ها در همین مرورگر می‌مانند.</p>${prose(b.exercise)}<textarea aria-label="پاسخ و یادداشت درس" data-note maxlength="8000" placeholder="پاسخ و یادداشت من…">${esc(state.notes[l.id] || "")}</textarea>${details("راهنمای حل", prose(b.hint))}<a class="quiet" href="#workshop">کارگاه انتخابگرها ${icon("ArrowLeft", 17)}</a></aside>` : ""}</div>`;
}
function glossary() {
  return (
    pageHead(
      "BookOpen",
      "واژه‌نامه",
      "معنی هر اصطلاح را در درس مرتبط با آن بخوان.",
    ) +
    `<input class="field" type="search" id="filter" placeholder="واژهٔ فارسی یا انگلیسی" aria-label="جست‌وجوی واژه"><div class="grid">${lessons
      .flatMap((l) => l.terms.map(([word, text]) => ({ l, word, text })))
      .sort((a, b) => a.word.localeCompare(b.word))
      .map(
        ({ l, word, text }) =>
          `<a class="panel card" href="#lesson/${l.id}/ref"><bdi dir="ltr">${esc(word)}</bdi><p>${inline(text)}</p><small>${inline(l.title)}</small></a>`,
      )
      .join("")}</div><p id="empty" hidden>واژه‌ای پیدا نشد.</p>`
  );
}
function savedCases() {
  const entries = lessons.flatMap((lesson) => {
    const cards = lesson.cases.filter((card) => state.attempts[card.id]);
    return cards.length ? [`<div><h3>${inline(lesson.title)}</h3>${caseLinks(lesson, cards, true)}</div>`] : [];
  });
  if (!entries.length) return "";
  return `<section class="panel library"><h2>کاربرگ‌های من</h2><p>برای ادامهٔ حل یا دریافت شواهد، مسئله را انتخاب کن. این وضعیت‌ها خوداظهاری‌اند و در درصد مطالعه حساب نمی‌شوند.</p>${entries.join("")}</section>`;
}
function library(type) {
  const review = type === "review",
    list = review
      ? Object.keys(state.review).sort(
          (a, b) => state.review[a].due - state.review[b].due,
        )
      : [...new Set([...state.marks, ...Object.keys(state.notes)])];
  return (
    pageHead(
      review ? "History" : "Bookmark",
      review ? "مرور آموخته‌ها" : "نشان‌ها، یادداشت‌ها و کاربرگ‌ها",
      review
        ? "پس از پاسخ درست، مرور بعدی به‌ترتیب برای ۱، ۳، ۷ و ۲۱ روز بعد پیشنهاد می‌شود. پاسخ نادرست به مرور امروز برمی‌گردد."
        : "برای بازگشت به یک درس از نشان بالای آن استفاده کن.",
    ) +
    (review ? "" : deskSummary(catalog.ledgers, state.ledgers) + savedCases() + `<section class="panel library"><h2>گام‌های من</h2><p>برای دیدن یادداشت و سابقهٔ هر تمرین، گام را باز کن.</p><a class="quiet" href="#steps">فهرست گام‌ها</a>${[...stepEntries].filter(([key, step]) => studyStatus(step, state.study.records[key]) !== "empty").map(([key, step]) => `<div><a class="tag" href="#step/${key}">${inline(step.title)}</a></div>`).join("")}</section>`) +
    `<section class="panel library">${list.map((id) => `<div>${row(lookup(id))}${review ? `<a class="tag" href="#lesson/${id}/quiz">${due().includes(id) ? "مرور امروز" : new Date(state.review[id].due).toLocaleDateString("fa-IR")}</a>` : state.notes[id] ? `<p>${esc(state.notes[id])}</p>` : ""}</div>`).join("") || "<p>فعلاً درسی در این فهرست نیست.</p>"}<a class="quiet" href="#home">بازگشت به مسیر ${icon("ArrowLeft", 16)}</a></section>`
  );
}
function practiceFiles(sources) {
  return sources.map(({ file, path }) =>
    `<a class="source" target="_blank" rel="noopener" href="examples/${esc(file)}" dir="ltr">${esc(path)}</a>`).join("");
}
function integratedLesson(guide) {
  if (!guide) return "";
  const walkthrough = guide.steps.map(({ title, task, answer }, index) =>
    `<section><h3>${num(index + 1)}. ${inline(title)}</h3>${prose(task)}${details("مشاهده و دلیل", prose(answer))}</section>`).join("");
  return details(inline(guide.title), `
    ${prose(guide.intro)}<h3>مرور پیش از اجرا</h3>${guide.pre.map(link).join("")}
    <h3>فایل‌های همراه</h3><p>پیوندها فقط متن فایل‌ها را باز می‌کنند. از روی کد مسیر تصمیم را دنبال کن؛ برای اجرا از پوشهٔ کامل دوره استفاده کن.</p>
    ${practiceFiles(guide.sources)}${walkthrough}
    <h3>آزمایش روی همین رایانه</h3><p>پس از <a href="#about">آماده‌سازی محیط</a>، این دو فرمان را به‌ترتیب از پوشهٔ اصلی اجرا کن. در ویندوز می‌توانی به‌جای <bdi>npm</bdi> از <bdi>npm.cmd</bdi> استفاده کنی. پایگاه داده موقتی است و در پایان اجرا پاک می‌شود.</p>
    ${codeBlock({ code: "npm run practice:integrated" }, "Terminal")}
    ${details("خروجی مورد انتظار برنامهٔ نمایشی", codeBlock({ code: guide.output }, "stdout") + "<p>بنر فرمانِ npm و هشدار آزمایشی بودن SQLite در بعضی نسخه‌های Node جزو این خروجی نیستند. در صورت شکست یک بررسی، نخستین پیام خطا را پیدا کن.</p>")}
    ${codeBlock({ code: "npm run test:integrated" }, "Terminal")}
    <p>فرمان دوم کد مرجع را با تغییر قالب، پاسخ نامعتبر، قطع و بازپخش می‌آزماید. همهٔ آزمون‌ها باید موفق شوند؛ این نتیجه آزمون تغییر مستقلی نیست که هنوز ننوشته‌ای.</p>
    <h3>حد نتیجه‌گیری</h3>${prose(guide.limits)}
    <h3>حالا تو: تغییر قرارداد</h3>${prose(guide.variation.task)}${details("معیار پذیرش تغییر", prose(guide.variation.answer))}${reportPanel("price")}`, "integrated");
}
function referencePractice(item) {
  if (!item.command) return "";
  return `<h2>اجرا و مقایسه</h2><p>پس از <a href="#about">آماده‌سازی پروژه</a>، این فرمان را در پوشهٔ اصلی دوره در ترمینال اجرا کن. این فرمان نمونهٔ مرجع را اجرا می‌کند، نه کد نوشته‌شده توسط شما.</p>
    ${codeBlock({ code: item.command }, "Terminal")}${details("راهنمایی", prose(item.hint))}
    ${details("راه‌حل مرجع", prose(item.solution) + "<h3>فایل‌های این نمونه</h3><p>این پیوندها متن کد یا داده را باز می‌کنند. برای اجرا از پوشهٔ کامل دوره و فرمان بالا استفاده کن.</p>" + practiceFiles(item.sources))}`;
}
async function practice(type, id) {
  const labs = type === "labs",
    all = await get(type),
    item = all.find((x) => x.id === id);
  if (!item)
    return (
      pageHead(
        labs ? "FlaskConical" : "FolderKanban",
        labs ? "آزمایشگاه" : "پروژه‌ها",
        labs
          ? "در محیط محلی، خروجی را پیش‌بینی کن و شکست‌ها را بررسی کن."
          : "پیش از خواندن راه‌حل، مسئله را مستقل حل کن و خروجی را با معیارها بسنج.",
      ) +
      (labs
        ? '<a class="primary" href="#workshop">کارگاه تعاملی انتخابگرها ←</a>'
        : '<a class="primary" href="#projects/P-A/integrated">کارگاه قیمت، از دریافت تا بازیابی ←</a>') +
      `<div class="grid">${all.map((x, i) => `<a class="panel card" href="#${type}/${x.id}"><small dir="ltr">${esc(x.id)}</small><h3>${inline(x.title)}</h3><p>${inline(x.goal)}</p>${icon("ArrowLeft", 18)}</a>`).join("")}</div>`
    );
  const simulated = item.id.startsWith("BROWSER-") || item.id.startsWith("SESSION-");
  return `<article class="paper panel single"><a class="quiet" href="#${type}">بازگشت به فهرست</a><h1>${inline(item.title)}</h1>
    ${simulated ? '<p class="lead">این آزمایشگاه از مدل حافظه‌ای استفاده می‌کند. برای اجرای مرورگر واقعی به <a href="#lesson/L-pw-lifecycle">درس چرخهٔ مرورگر</a> برو.</p>' : ""}
    ${item.integrated ? '<a class="tag" href="#projects/P-A/integrated">رفتن به بخش تکمیلی: دو صفحه و یک پایگاه داده</a>' : ""}
    ${prose(item.task || item.goal)}${practicePreparation(item.pre)}<h2>معیارهای تحویل</h2>${item.criteria.map((criterion) => prose(criterion)).join("")}
    ${projectChanges(item)}${referencePractice(item)}${integratedLesson(item.integrated)}</article>`;
}
function modal(title, html) {
  dialog.innerHTML = `<div class="between"><h2 id="dialog-title">${title}</h2>${btn("X", "بستن", "close")}</div>${html}`;
  dialog.showModal();
}
async function search() {
  modal(
    "جست‌وجو در دوره",
    '<input autofocus type="search" class="field" id="q" placeholder="عنوان درس، واژه یا بخشی از متن…" aria-label="عبارت جست‌وجو"><div id="matches"></div>',
  );
  const q = $("#q");
  q.focus();
  const render = () => {
    const query = normalize(q.value);
    const results = lessons
      .filter(
        (l) =>
          !query ||
          normalize(l.title + " " + l.en).includes(query) ||
          searchIndex?.get(l.id)?.includes(query),
      )
      .sort(
        (a, b) =>
          Number(normalize(b.title).includes(query)) -
          Number(normalize(a.title).includes(query)),
      );
    $("#matches").innerHTML =
      results.map(row).join("") || "<p>نتیجه‌ای پیدا نشد.</p>";
  };
  q.oninput = render;
  render();
  searchIndex ??= new Map(await get("search"));
  if ($("#q") === q) render();
}
function settings() {
  modal(
    "تنظیمات مطالعه",
    `<label>اندازهٔ متن<select id="size">${[16, 18, 20, 22, 24].map((n) => `<option value="${n}" ${state.size === n ? "selected" : ""}>${num(n)} پیکسل</option>`).join("")}</select></label><label>فاصلهٔ سطرها<select id="space">${[1.8, 2, 2.3].map((n) => `<option value="${n}" ${state.space === n ? "selected" : ""}>${num(n)}</option>`).join("")}</select></label><h3>پیشرفت و یادداشت‌ها</h3><p>${num(state.read.length)} درس خوانده‌شده · ${num(state.done.length)} تمرین خوداظهاری · ${num(Object.values(state.review).filter((r) => r.step).length)} پاسخ درست در آخرین سنجش</p><p>یادداشت‌ها، کار گام‌ها، ${num(Object.keys(state.fieldwork).length)} تمرین با بازخورد و ${num(Object.keys(state.attempts).length)} کاربرگ سنجش هم در فایل خروجی هستند. این داده‌ها فقط در این مرورگر ذخیره می‌شوند. برای انتقال یا پشتیبان‌گیری، خروجی بگیر. پاسخ درست به یک سؤال نشان‌دهندهٔ تسلط مستقل نیست.</p><div class="actions"><button class="secondary" data-act="export">دریافت خروجی</button><button class="secondary" data-act="import">بارگذاری پیشرفت</button><input type="file" accept=".json" id="upload" hidden></div><p id="feedback" role="status"></p>`,
  );
  for (const k of ["size", "space"])
    $("#" + k).onchange = (e) => {
      state[k] = Number(e.target.value);
      appearance();
      persist();
    };
  $("#upload").onchange = async (e) => {
    try {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 9e6) throw Error("حجم فایل بیش از حد مجاز است.");
      const value = validate(JSON.parse(await file.text()), ids, caseIds, fieldworkIds, stepEntries, ledgerEntries);
      if (
        confirm("پیشرفت، یادداشت‌ها و کاربرگ‌های فعلی با محتوای این فایل جایگزین شوند؟")
      ) {
        save(value);
        state = value;
        blocked = false;
        current = null;
        dialog.close();
        route(true);
      }
    } catch {
      $("#feedback").textContent =
        "فایل معتبر نیست یا فضای ذخیره کافی نیست. اطلاعات قبلی تغییر نکرد.";
    }
  };
}
function download(value = state, name = "webkav-progress.json") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(value, null, 2)], { type: "application/json" }),
  );
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function revealAnchor(anchor) {
  const destination = document.getElementById("s" + anchor);
  if (!destination || !main.contains(destination)) return;
  if (destination.matches("details")) {
    destination.open = true;
    destination.querySelector("summary").focus({ preventScroll: true });
  }
  destination.scrollIntoView();
}
function bindFieldwork() {
  const form = main.querySelector("[data-fieldwork]");
  const challenge = current?.fieldwork;
  if (form && challenge) activateFieldwork(form, challenge, (attempt) => {
    state.fieldwork[challenge.lessonId] = attempt;
    persist();
  });
}
function routeKey() {
  return location.hash.slice(1).split("/")[0] || "home";
}
async function route(force = false) {
  const ticket = ++epoch,
    type = routeKey(),
    [, id, anchor, segment] = location.hash.split("/"),
    stepKey = id + "/" + anchor;
  if (dialog.open) dialog.close();
  appearance();
  header(type);
  if (force !== true && type === "step" && main.querySelector("[data-step]")?.dataset.step === stepKey) {
    if (segment) revealAnchor(segment);
    else window.scrollTo(0, 0);
    return;
  }
  if (type === "lesson" && current?.id === id && body && anchor) {
    revealAnchor(anchor);
    return;
  }
  current = null;
  body = null;
  let html, studyStep, deskItem;
  try {
    if (type === "lesson" && lookup(id)?.ready) {
      const b = await get("lessons/" + id);
      if (ticket !== epoch) return;
      body = b;
      current = lookup(id);
      state.last = id;
      persist();
      html = reading(current, body);
    } else if (type === "step" && stepEntries.has(stepKey)) {
      const book = await get(id === "primer" ? "primer" : "lessons/" + id);
      if (ticket !== epoch) return;
      studyStep = book.steps[stepEntries.get(stepKey).index];
      if (studyStep.revision !== stepEntries.get(stepKey).revision) throw Error("Step version changed; reload the catalog.");
      html = stepPage(stepEntries, stepKey, book, state.study);
      state.study.last = stepKey;
      persist();
    } else if (type === "steps" || type === "step") {
      html = stepMap(catalog, stepEntries, state.study, id);
    } else if (type === "desk") {
      deskItem = ledgerEntries.get(id) ?? catalog.ledgers[0];
      html = deskPage(catalog.ledgers, deskItem, state.ledgers[deskItem.id]);
    } else if (type === "exam" && ["diagnostic", "first", "final"].includes(id)) {
      html = examPage(id, anchor, await get("assessment/" + id));
    } else if (type === "labs" || type === "projects")
      html = await practice(type, id);
    else if (type === "glossary") html = glossary();
    else if (type === "workshop") html = workshop();
    else if (type === "roadmap") html = roadmap();
    else if (type === "about") html = about();
    else if (type === "saved" || type === "review") html = library(type);
    else html = home();
    if (ticket !== epoch) return;
    main.innerHTML = html;
    bindFieldwork();
    if (deskItem) bindDesk(main, deskItem, state.ledgers, persist, download, () => route(true));
    if (studyStep) bindStep(main, studyStep, state.study, persist, download);
    if (main.querySelector("#step-filter")) bindStepFilter(main);
    document.title =
      (main.querySelector("h1")?.textContent || "مسیر یادگیری") + " | وب‌کاو";
    if (type === "workshop") activateWorkshop();
    const panel = main.querySelector("[data-report]");
    if (panel) activateReport(panel);
    const observations = main.querySelector("[data-observations]");
    if (observations) bindRoomSheet(observations);
    if ($("#filter"))
      $("#filter").oninput = (e) => {
        let matches = 0;
        for (const el of document.querySelectorAll(".card")) {
          el.hidden = !normalize(el.textContent).includes(
            normalize(e.target.value),
          );
          if (!el.hidden) matches++;
        }
        $("#empty").hidden = matches > 0;
      };
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    if (type === "step") {
      if (segment) revealAnchor(segment);
    } else if (type === "steps" && id) revealAnchor(id);
    else if (anchor) revealAnchor(anchor);
  } catch (e) {
    console.error(e);
    main.innerHTML =
      '<p>نمایش محتوا ممکن نشد. اتصال به سرور محلی را بررسی کنید.</p><a href="#home">مسیر یادگیری</a>';
  }
}
document.addEventListener("input", (e) => {
  const panel = e.target.closest("[data-case]");
  if (panel && current && e.target.matches("[data-evidence], [data-check], [data-critical]")) {
    const card = body.assessments.find((item) => item.id === panel.dataset.case);
    const attempt = {
      revision: card.revision,
      evidence: panel.querySelector("[data-evidence]").value,
      checks: [...panel.querySelectorAll("[data-check]")].map((check) => check.checked),
      critical: panel.querySelector("[data-critical]").value,
    };
    if (attempt.evidence || attempt.checks.some(Boolean) || attempt.critical !== "unknown")
      state.attempts[card.id] = attempt;
    else delete state.attempts[card.id];
    const status = attemptLabel(card, state.attempts[card.id]);
    for (const label of panel.querySelectorAll("[data-status]")) {
      if (label.textContent !== status) label.textContent = status;
    }
    persist();
  }
  if (e.target.matches("[data-note]") && current) {
    const value = e.target.value;
    if (value) state.notes[current.id] = value;
    else delete state.notes[current.id];
    persist();
    document.querySelectorAll("[data-note]").forEach((el) => {
      if (el !== e.target) el.value = value;
    });
  }
});
document.addEventListener("click", async (e) => {
  const target = e.target.closest("button,a");
  if (!target) return;
  if (target.matches("dialog a")) dialog.close();
  if (target.matches("a") && target.hash && target.hash === location.hash) {
    const parts = target.hash.split("/");
    const anchor = parts[0] === "#step" ? parts[3] : parts[0] === "#steps" ? parts[1] : parts[2];
    if (anchor) revealAnchor(anchor);
  }
  const act = target.dataset.act;
  if (act === "skip") {
    e.preventDefault();
    main.focus();
    main.scrollIntoView();
    return;
  }
  if (act === "close") dialog.close();
  if (act === "settings") settings();
  if (act === "search") await search();
  if (act === "theme") {
    state.dark = !state.dark;
    persist();
    appearance();
    header(current ? "home" : routeKey());
    $("#header [data-act=theme]").focus();
  }
  if (act === "expand") {
    const list = [...document.querySelectorAll(".chapter")],
      open = list.some((el) => !el.open);
    list.forEach((el) => (el.open = open));
    target.innerHTML =
      icon("ChevronsUpDown", 16) + (open ? " بستن همه" : " باز کردن همه");
  }
  if (act === "export") download();
  if (act === "import") $("#upload").click();
  if (act === "print") window.print();
  if (act === "copy") {
    try {
      await navigator.clipboard.writeText(
        target.closest(".code").querySelector("code").textContent,
      );
      notify("کپی شد");
    } catch {
      notify("کد را انتخاب و دستی کپی کن.");
    }
  }
  if (!current) return;
  const id = current.id;
  if (act === "evidence") {
    const caseId = target.closest("[data-case]").dataset.case;
    const card = body.assessments.find((item) => item.id === caseId);
    download(evidenceReport(id, card, state.attempts[caseId]), `webkav-${caseId}.json`);
  }
  if (act === "mark") {
    toggle("marks", id);
    const marked = state.marks.includes(id);
    target.innerHTML = icon(marked ? "BookmarkCheck" : "Bookmark");
    target.title = marked ? "حذف نشان" : "نشان کردن";
    target.setAttribute("aria-label", target.title);
    notify(marked ? "نشان ذخیره شد" : "نشان برداشته شد");
  }
  if (act === "done") {
    toggle("done", id);
    target.textContent = state.done.includes(id)
      ? "تمرین انجام شد ✓"
      : "تمرین را انجام دادم";
  }
  if (act === "read") {
    toggle("read", id);
    target.textContent = state.read.includes(id)
      ? "خوانده شد · لغو ثبت"
      : "درس را خواندم";
    notify("وضعیت مطالعه تغییر کرد");
  }
  if (act === "book" || act === "studio") {
    state.studio = act === "studio";
    persist();
    main.innerHTML = reading(current, body);
    bindFieldwork();
    main.querySelector(`[data-act=${act}]`).focus();
  }
  if (act === "note")
    modal(
      "یادداشت من",
      `<textarea autofocus data-note maxlength="8000" aria-label="متن یادداشت">${esc(state.notes[id] || "")}</textarea><small>ذخیرهٔ خودکار در همین مرورگر</small>`,
    );
  if (target.hasAttribute("data-answer")) {
    const correct = Number(target.dataset.answer) === body.quiz.answer;
    grade(state, id, correct);
    persist();
    for (const el of document.querySelectorAll("[data-answer]"))
      el.classList.remove("yes", "no");
    target.classList.add(correct ? "yes" : "no");
    $("#result").innerHTML = correct
      ? "درست است. " + inline(body.quiz.why)
      : "این انتخاب درست نیست. " + inline(body.quiz.why) + " دوباره تلاش کن.";
  }
});
document.addEventListener("keydown", (e) => {
  if (
    (e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key === "k")) &&
    !e.target.closest("input,textarea,select") &&
    !dialog.open
  ) {
    e.preventDefault();
    search();
  }
});
window.addEventListener("hashchange", route);
route();
