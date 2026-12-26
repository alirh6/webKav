import { codeBlock, esc, icon, inline, lessonTable, prose } from "./ui.js";
import { diagram } from "./diagrams.js";

const demos = {
  shelf: '<a class="tag" target="_blank" rel="noopener" href="shelf.html">باز کردن ویترین آزمایشی در برگهٔ تازه</a>',
  selectors: '<a class="tag" target="_blank" rel="noopener" href="selectors.html">آزمودن انتخابگر روی سه کارت در برگهٔ تازه</a>',
};

function example(section, predict) {
  if (!predict || section.output === undefined) {
    return section.code ? codeBlock(section) : section.output ? prose(section.output) : "";
  }
  const input = section.code ? codeBlock({ ...section, output: undefined }) : "";
  const result = section.code ? `<div class="code"><pre tabindex="0" dir="ltr"><samp>${esc(section.output)}</samp></pre></div>` : prose(section.output);
  return `${input}<details class="fold" data-prediction><summary>اول پیش‌بینی کن، بعد نتیجهٔ نمونه را ببین ${icon("ChevronDown", 17)}</summary>${result}</details>`;
}

export function lessonBlock(lessonId, section, index, { primer = false, predict = false } = {}) {
  const heading = primer ? "" : `<h2><a href="#lesson/${lessonId}/${index}">${inline(section.title)}</a></h2>`;
  const checkpoint = section.checkpoint
    ? `<h3>پیش از ادامه فکر کن</h3>${prose(section.checkpoint.task)}
      <details class="fold"><summary>پاسخ و دلیل${icon("ChevronDown", 17)}</summary>${prose(section.checkpoint.answer)}</details>`
    : "";
  return `<section id="s${index}">${heading}${!primer && index === 1 ? diagram(lessonId) : ""}${prose(section.body)}
    ${example(section, predict)}
    ${section.table ? lessonTable(section.table) : ""}${demos[section.demo] || ""}${checkpoint}</section>`;
}
