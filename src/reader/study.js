import { esc, group, groups, icon, inline, label, num, pageHead, phases, prose, recallAnswer } from "./ui.js";
import { roadmapSteps } from "./roadmap.js";
import { normalize } from "./state.js";
import { activateFieldwork, checkFieldwork, fieldworkLabel, fieldworkSection } from "./fieldwork.js";
import { lessonBlock } from "./lesson-block.js";
import {
  nextStudyKey, recordStepCheck, stepReport, studyNoteLimit, studyRecord, studyStatus,
} from "./study-state.js";

const statusLabels = {
  outdated: "نیاز به بازبینی", draft: "در حال کار", attempted: "پاسخ ثبت شد",
  practised: "تمرین کردم", empty: "",
};

function stepList(lesson, study, activeKey) {
  const items = lesson.steps.map((step, index) => {
    const key = lesson.id + "/" + (index + 1);
    const status = studyStatus(step, study.records[key]);
    return `<li><a href="#step/${key}" data-step-link ${activeKey === key ? 'aria-current="step"' : ""}>
      <span>${num(index + 1)}. ${inline(step.title)}</span><small>${statusLabels[status]}</small></a></li>`;
  });
  return `<ol class="step-list">${items.join("")}</ol>`;
}

export function stepSummary(lesson, study) {
  if (!lesson.steps.length) return "";
  return `<details class="fold step-summary"><summary>مطالعه در ${num(lesson.steps.length)} گام کوتاه ${icon("ChevronDown", 17)}</summary>
    ${stepList(lesson, study)}<a class="quiet" href="#steps/${lesson.id}">همهٔ گام‌های دوره</a></details>`;
}

export function chapterHandoff(phase) {
  const { delivery } = roadmapSteps.find((stage) => stage.phase === phase);
  const links = phase === 0 ? '<div class="actions"><a class="tag" href="#desk/price">ساخت جدول با بازخورد</a><a class="tag" href="#exam/first">آزمون عملی: اتاق مطالعه</a><a class="tag" href="#exam/first/labels.md">مسئلهٔ دوم: سفارش برچسب</a></div>' :
    phase === 16 ? '<a class="tag" href="#exam/final">دریافت صورت آزمون پایانی</a>' : "";
  return `<details class="fold chapter-handoff" id="sfinish-${phase}" data-chapter-handoff="${phase}">
    <summary>تحویل ${label(phase)} · مسئلهٔ مستقل و دفاع ${icon("ChevronDown", 17)}</summary>
    <h3>از نو بساز</h3>${prose(delivery.trial)}${links}
    <details class="fold"><summary>بعد از ثبت پیش‌بینی: شرط تازه ${icon("ChevronDown", 17)}</summary>${prose(delivery.change)}</details>
    <h3>چه چیزی تحویل را متوقف می‌کند؟</h3>${prose(delivery.reject)}
    <h3>سؤال بازبین</h3>${prose(delivery.defense)}
    <p class="step-caption">ورودی، پیش‌بینی، نتیجهٔ واقعی، کمک دریافتی و اصلاح را جدا ثبت کن. بازبین در نوبتی دیگر ورودیِ ندیده بدهد و نتیجه را بدون کمک تو بازسازی کند. این تمرینِ علنی جای آن بازبینی نیست.</p>
  </details>`;
}

export function stepMap(catalog, entries, study, selected) {
  const target = nextStudyKey(entries, study);
  const selectedId = entries.has(selected + "/1") ? selected : entries.get(target)?.lesson.id;
  function lessonRow(lesson) {
    const practised = lesson.steps.filter((step, index) => studyStatus(step, study.records[lesson.id + "/" + (index + 1)]) === "practised").length;
    const summary = num(practised) + " از " + num(lesson.steps.length) + " تمرین‌شده";
    const qualifier = lesson.steps[0].guided ? " · با بازخورد" : "";
    const number = lesson.id === "primer" ? "پیش‌درآمد" : "درس " + num(catalog.lessons.indexOf(lesson) + 1);
    return `<details class="step-lesson" id="s${lesson.id}" data-step-lesson="${lesson.id}" ${selectedId === lesson.id ? "open" : ""}>
      <summary><span>${number} · ${inline(lesson.title)}</span><small>${summary}${qualifier}</small>${icon("ChevronDown", 16)}</summary>
      ${stepList(lesson, study, target)}
    </details>`;
  }
  const chapters = groups.map((phase) => {
    const lessons = catalog.lessons.filter((lesson) => group(lesson) === phase && lesson.steps.length);
    if (!lessons.length) return "";
    return `<section class="panel step-chapter" data-step-chapter>
      <h2>${label(phase)} · ${inline(phases[phase][0])}</h2>${lessons.map(lessonRow).join("")}${chapterHandoff(phase)}</section>`;
  });
  return `${pageHead("Route", "گام‌های دوره", num(entries.size) + " گام از خواندن یک برگه تا دفاع از پروژه")}
    <div class="step-map">
    <section class="panel step-intro"><p>هر بار یک گام را بخوان و پیش از دیدن معیار، کارش را روی کاغذ یا رایانه انجام بده. «تمرین کردم» یادآور خودت است، نه نمره. پیش از رفتن به درس بعد، تمرین مستقل و مسئلهٔ تازهٔ درس را هم حل کن.</p>
    <div class="actions"><a class="primary" href="#step/${target}">${study.last ? "ادامهٔ گام‌ها" : "شروع از صفر"} ${icon("ArrowLeft", 18)}</a>
    <a class="secondary" href="zero-start.txt" download="zero-start.txt">پیش‌درآمد برای چاپ</a>${catalog.firstPaper ? '<a class="quiet" href="first-chapter.txt" download="first-chapter.txt">دفتر کار فصل اول</a>' : ""}<a class="quiet" href="#roadmap">هدف‌های هر فصل</a><a class="quiet" href="#desk/price">کارگاه تحویل فصل اول</a><a class="quiet" href="#exam/first">آزمون عملی فصل اول</a></div>
    <label for="step-filter">پیدا کردن درس یا گام</label><input class="field" id="step-filter" type="search" placeholder="مثلاً ردیف، زمان یا SQL" autocomplete="off">
    <div role="status" id="step-filter-result"></div></section>
    <section class="panel step-chapter" data-step-chapter>${lessonRow(catalog.primer)}</section>${chapters.join("")}</div>`;
}

export function bindStepFilter(main) {
  const field = main.querySelector("#step-filter");
  const feedback = main.querySelector("#step-filter-result");
  const chapters = [...main.querySelectorAll("[data-step-chapter]")];
  const lessons = [...main.querySelectorAll("[data-step-lesson]")].map((row) => ({
    row, open: row.open, title: normalize(row.querySelector("summary span").textContent),
    items: [...row.querySelectorAll("li")].map((item) => ({ item, text: normalize(item.querySelector("span").textContent) })),
  }));
  field.addEventListener("input", () => {
    const query = normalize(field.value);
    let count = 0;
    for (const { row, open, title, items } of lessons) {
      const whole = title.includes(query);
      let visible = 0;
      for (const { item, text } of items) {
        item.hidden = !whole && !text.includes(query);
        if (!item.hidden) visible++;
      }
      row.hidden = visible === 0;
      row.open = query ? !row.hidden : open;
      count += visible;
    }
    for (const chapter of chapters) {
      chapter.hidden = !chapter.querySelector("[data-step-lesson]:not([hidden])");
      const task = chapter.querySelector("[data-chapter-handoff]");
      if (task) task.hidden = Boolean(query);
    }
    feedback.textContent = !query ? "" : count ? num(count) + " گام پیدا شد." : "گامی پیدا نشد. عبارت کوتاه‌تری بنویس.";
  });
}

function attemptLabel(step, record) {
  const help = record.assisted ? "معیار یا راه‌حل تمرین این گام را باز کرده‌ای." : "";
  if (!record.first) return help;
  const first = fieldworkLabel(step.challenge, { revision: step.revision, answers: record.first.answers });
  return `بررسی اول: ${first}${record.first.assisted ? " (پس از باز کردن راهنما)" : ""} · تعداد بررسی: ${num(record.count)}. ${help}`;
}

function answerComparison(step, record) {
  if (!step.challenge || record.count < 2) return "";
  const descriptions = { correct: "درست", retry: "نیاز به اصلاح", format: "قالب نادرست", missing: "بی‌پاسخ" };
  function answersOf(attempt) {
    const { results } = checkFieldwork(step.challenge, { revision: record.revision, answers: attempt.answers });
    return results.map((result, index) => {
      const value = attempt.answers[index];
      const text = step.challenge.questions[index].options?.includes(value) ? inline(value) : esc(value);
      return result === "missing" ? descriptions.missing : `<bdi>${text}</bdi> (${descriptions[result]})`;
    });
  }
  const before = answersOf(record.first);
  const after = answersOf(record.latest);
  const rows = step.challenge.questions.map(({ prompt }, index) =>
    `<li>${inline(prompt)}<br>بار اول: ${before[index]}<br>بار آخر: ${after[index]}</li>`);
  return `<details class="fold"><summary>مقایسهٔ اولین و آخرین پاسخ من ${icon("ChevronDown", 17)}</summary>
    <ol>${rows.join("")}</ol><p>یک پاسخ عوض‌شده را انتخاب کن. در «شاهد من» توضیح بده کدام مشاهده نظرت را تغییر داد. پیش از ادامه یک مورد شبیه آن بساز.</p></details>`;
}

function practiceLinks(lesson, step) {
  if (!step.reviews) return "";
  return `<details class="fold" id="sreviews"><summary>تمرین بیشتر و کاربرگ همین گام ${icon("ChevronDown", 17)}</summary>
    <p>اگر هنوز به مثال نیاز داری، تمرین را باز کن. اگر می‌خواهی مستقل امتحان کنی، مستقیم سراغ کاربرگ برو و پیش از دیدن معیار، شاهدت را بنویس.</p>
    ${step.reviews.map(({ id, focus }, index) => `<p>${num(index + 1)}. ${inline(focus)}</p>
    <div class="actions"><a class="tag" href="#lesson/${lesson.id}/drill-${id}">تمرین ${num(index + 1)} با راه‌حل</a>
    <a class="tag" href="#lesson/${lesson.id}/${id}">کاربرگ مستقل ${num(index + 1)}</a></div>`).join("")}</details>`;
}

function handoff(lesson, index, upcoming) {
  if (index !== lesson.steps.length - 1) return "";
  if (lesson.id === "primer") return `<section><h2>پیش از درس اول</h2><p>از کسی بخواه روی یک برگهٔ ساختگی قیمت یکی از دو کالا را خط بزند و جای دو کارت را عوض کند. از روی نام، نه جای کارت، گزارش را دوباره بساز و توضیح بده کدام مبلغ دیگر معلوم نیست.</p><a href="#desk/price">برگهٔ تمرینی برای ساخت جدول</a></section>`;
  const chapterEnd = !upcoming || group(lesson) !== group(upcoming);
  return `<section><h2>حالا بدون الگو امتحان کن</h2><p>قبل از رفتن به درس بعد، راه‌حل خودت را بساز. در مسئلهٔ دوم یک شرط تغییر می‌کند. نشان بده کدام تصمیم قبلی را باید عوض کنی و چرا.</p>
    <div class="actions"><a class="tag" href="#lesson/${lesson.id}/clinic">تحلیل یک شکست</a><a class="tag" href="#lesson/${lesson.id}/practice">تمرین مستقل درس</a><a class="tag" href="#lesson/${lesson.id}/transfer">مسئلهٔ تازه</a>
    <a class="tag" href="#lesson/${lesson.id}/assessments">سنجش عملی مفاهیم</a>
    ${lesson.fieldwork ? `<a class="tag" href="#lesson/${lesson.id}/fieldwork">تمرین فصل با بازخورد</a>` : ""}</div>
    ${chapterEnd ? chapterHandoff(group(lesson)) : ""}</section>`;
}

export function stepPage(entries, key, book, study) {
  const { lesson, index } = entries.get(key);
  const step = book.steps[index];
  const primer = lesson.id === "primer";
  const previous = study.records[key];
  const outdated = studyStatus(step, previous) === "outdated";
  const record = studyRecord(step, previous);
  const attempt = record.latest ? { revision: record.revision, answers: record.latest.answers } : undefined;
  const keys = [...entries.keys()];
  const position = keys.indexOf(key);
  const before = keys[position - 1];
  const after = keys[position + 1];
  const navigation = `<div class="between pager">
    ${before ? `<a data-step-back href="#step/${before}">${icon("ArrowRight", 17)} گام قبلی</a>` : ""}
    ${after ? `<a class="primary" data-step-next href="#step/${after}">${index + 1 < lesson.steps.length ? "گام بعدی" : primer ? "شروع درس اول" : "ورود به درس بعد"} ${icon("ArrowLeft", 17)}</a>` : '<a class="primary" href="#exam/final">آزمون پایانی</a>'}</div>`;
  const context = primer ? '<a href="zero-start.txt" download="zero-start.txt">نسخهٔ کاغذی</a>' :
    `<a href="#lesson/${lesson.id}">درس کامل</a><a href="#lesson/${lesson.id}/ref">واژه‌ها و منابع</a>`;
  const material = book.sections.slice(step.start, step.stop).map((part, offset) => lessonBlock(lesson.id, part, step.start + offset, { primer, predict: true })).join("");
  const pre = !primer && lesson.pre.length ? `<a href="#lesson/${lesson.id}/preparation">پیش‌نیازهای درس</a>` : "";
  const recall = index === 0 && book.clinic ? `<h2>قبل از خواندن، از حافظه امتحان کن</h2>${prose(book.clinic.readiness)}
    <details class="fold"><summary>بررسی پیش‌نیاز و راه مرور ${icon("ChevronDown", 17)}</summary>
    ${recallAnswer(book.clinic, (id) => entries.get(id + "/1").lesson)}</details>` : "";
  const previousWork = index > 0 && !primer ? `<details class="fold"><summary>از گام قبل چه لازم دارم؟ ${icon("ChevronDown", 17)}</summary>
    ${prose(book.steps[index - 1].task)}<a href="#lesson/${lesson.id}/${book.steps[index - 1].start}">دیدن مثال‌ها در متنِ پیوسته</a></details>` : "";
  const location = primer ? "پیش‌درآمد" : label(group(lesson)) + " · " + inline(lesson.title);
  return `<article class="panel paper single study" data-step="${key}">
    <div class="actions step-links"><a href="#steps/${lesson.id}">گام‌های دوره</a>${context}${pre}</div>
    <div class="kicker">${location} · گام ${num(index + 1)} از ${num(lesson.steps.length)}</div>
    <h1>${inline(step.title)}</h1>
    ${!index ? `<p class="lead">${inline(book.lead)}</p>` : ""}
    <details class="fold"><summary>گام‌های همین ${primer ? "پیش‌درآمد" : "درس"} ${icon("ChevronDown", 17)}</summary>${stepList(lesson, study, key)}</details>
    ${recall}${previousWork}
    <div id="stext" data-step-text>${material}</div>
    <section class="step-assignment"><h2>کاری که انجام می‌دهی</h2>${prose(step.task)}
      <label for="step-note">شاهد من · اختیاری</label><textarea class="field" id="step-note" maxlength="${studyNoteLimit}" placeholder="چه پیش‌بینی کردم؟ چه دیدم؟ چه چیزی را تغییر دادم؟">${esc(record.note)}</textarea>
      <p class="step-caption">فقط از داده‌های ساختگی استفاده کن. یادداشت در همین مرورگر می‌ماند و در خروجی پیشرفت هم می‌آید.</p>
      <details class="fold" data-guidance><summary>بعد از انجام کار، معیار را ببین ${icon("ChevronDown", 17)}</summary>${prose(step.check)}</details></section>
    ${outdated ? `<details class="fold" data-stale><summary>این گام تغییر کرده؛ کار قبلی را ببین</summary><p>ثبت تازه جای نسخهٔ قبلی را می‌گیرد. پیش از تغییر، در صورت نیاز از تنظیمات خروجی بگیر.</p>${prose(previous.note)}<p>${esc(previous.latest?.answers.join(" · ") ?? "")}</p></details>` : ""}
    ${fieldworkSection(step.challenge, attempt)}
    <p class="step-caption" data-attempt-label>${attemptLabel(step, record)}</p>
    <div data-comparison>${answerComparison(step, record)}</div>
    <div class="actions"><button class="secondary" data-practised aria-pressed="${Boolean(record.practisedAt)}">${record.practisedAt ? "تمرین کردم · لغو ثبت" : "این گام را تمرین کردم"}</button>
      <button class="quiet" data-step-export>دریافت کاربرگ این گام ${icon("Download", 17)}</button></div>
    <p class="step-caption">این علامت برای پیگیری تمرین است. درس را خوانده‌شده نمی‌کند و جای داوری کار را نمی‌گیرد.</p>
    ${practiceLinks(lesson, step)}${handoff(lesson, index, entries.get(after)?.lesson)}${navigation}</article>`;
}

export function bindStep(main, step, study, persist, download) {
  const panel = main.querySelector("[data-step]");
  const key = panel.dataset.step;
  let record = studyRecord(step, study.records[key]);
  const mark = panel.querySelector("[data-practised]");
  const label = panel.querySelector("[data-attempt-label]");
  function update() {
    panel.querySelector("[data-stale]")?.remove();
    study.records[key] = record;
    mark.setAttribute("aria-pressed", String(Boolean(record.practisedAt)));
    mark.textContent = record.practisedAt ? "تمرین کردم · لغو ثبت" : "این گام را تمرین کردم";
    label.textContent = attemptLabel(step, record);
    panel.querySelector('[aria-current="step"] small').textContent = statusLabels[studyStatus(step, record)];
    persist();
  }
  panel.querySelector("#step-note").addEventListener("input", (event) => {
    record.note = event.target.value;
    update();
  });
  for (const hint of panel.querySelectorAll("[data-guidance]")) {
    hint.addEventListener("toggle", () => {
      if (hint.open && !record.assisted) {
        record.assisted = true;
        if (!panel.querySelector("[data-stale]")) update();
      }
    });
  }
  mark.addEventListener("click", () => {
    record.practisedAt = record.practisedAt ? 0 : Date.now();
    update();
  });
  panel.querySelector("[data-step-export]").addEventListener("click", () => {
    download(stepReport(key, step, record), "webkav-step-" + key.replace("/", "-") + ".json");
  });
  if (step.challenge) activateFieldwork(panel.querySelector("form[data-fieldwork]"), step.challenge, ({ answers }) => {
    record = recordStepCheck(step, record, answers);
    panel.querySelector("[data-comparison]").innerHTML = answerComparison(step, record);
    update();
  });
}
