import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { group, groups } from "../src/reader/ui.js";

export async function checkStudyRoutes(page, catalog, go, fit) {
  const summary = { pages: 0, sections: 0, exercises: 0, answers: 0, chapters: 0, reviews: 0 };
  const lessons = [catalog.primer, ...catalog.lessons];
  const routes = lessons.flatMap((lesson) => lesson.steps.map((step, index) => "#step/" + lesson.id + "/" + (index + 1)));
  for (const [position, lesson] of lessons.entries()) {
    const path = position === 0 ? "site/primer.json" : "site/lessons/" + lesson.id + ".json";
    const book = JSON.parse(await readFile(path, "utf8"));
    const nextLesson = lessons[position + 1];
    const closes = position > 0 && (!nextLesson || group(nextLesson) !== group(lesson));
    let section = 0;
    for (const [index, step] of book.steps.entries()) {
      const current = lesson.id + "/" + (index + 1);
      await go("step/" + current, '[data-step="' + current + '"]');
      const observed = await page.locator("[data-step]").evaluate((article, questions) => {
        const link = (selector) => article.querySelector(selector)?.getAttribute("href") ?? null;
        const ids = [...article.querySelectorAll("[id]")].map((item) => item.id);
        const form = article.querySelector("form[data-fieldwork]");
        if (form && questions) {
          for (const [order, question] of questions.entries()) {
            const input = form.elements.namedItem("response-" + order);
            input.value = question.options ? question.answer : question.answer.replace(/[0-9]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[digit]);
          }
          form.requestSubmit();
        }
        const result = {
          heading: article.querySelector("h1").textContent,
          active: link('[aria-current="step"]'), previous: link("[data-step-back]"), next: link("[data-step-next]"),
          sections: [...article.querySelectorAll("[data-step-text] > section")].map((part) => part.id),
          hiddenKeys: article.querySelectorAll("details[data-guidance][open], #sreviews[open]").length,
          links: [...article.querySelectorAll("#sreviews a")].map((item) => item.getAttribute("href")),
          questions: article.querySelectorAll("[data-fieldwork] fieldset, [data-fieldwork] .field-number").length,
          correct: [...article.querySelectorAll("[data-field-result] li")].filter((item) => item.textContent.endsWith("درست است.")).length,
          handoff: article.querySelector("[data-chapter-handoff]")?.dataset.chapterHandoff ?? null,
          unique: new Set(ids).size === ids.length,
        };
        for (const fold of article.querySelectorAll("details")) fold.open = true;
        return result;
      }, step.challenge?.questions);
      const closesHere = closes && index === lesson.steps.length - 1;
      const count = lesson.steps[index].questions ?? 0;
      const links = (step.reviews ?? []).flatMap(({ id }) => {
        assert.ok(book.drills.some((item) => item.id === id) && book.assessments.some((item) => item.id === id), id);
        return ["#lesson/" + lesson.id + "/drill-" + id, "#lesson/" + lesson.id + "/" + id];
      });
      assert.equal(step.start, section, current + " continuous sections");
      assert.deepEqual(observed, {
        heading: lesson.steps[index].title.replaceAll("`", ""), active: routes[summary.pages],
        previous: routes[summary.pages - 1] ?? null, next: routes[summary.pages + 1] ?? null,
        sections: book.sections.slice(section, step.stop).map((part, offset) => "s" + (section + offset)),
        hiddenKeys: 0, links, questions: count, correct: count,
        handoff: closesHere ? String(group(lesson)) : null, unique: true,
      }, current);
      await fit("step " + current);
      summary.pages++;
      summary.sections += observed.sections.length;
      if (closesHere) summary.chapters++;
      if (count) summary.exercises++;
      summary.answers += count;
      summary.reviews += links.length / 2;
      section = step.stop;
    }
    assert.equal(section, book.sections.length, lesson.id + " last section");
  }
  assert.equal(summary.pages, catalog.stepCounts.total);
  assert.equal(summary.exercises, catalog.stepCounts.exercises);
  assert.equal(summary.answers, catalog.stepCounts.questions);
  assert.equal(summary.chapters, groups.length);
  assert.equal(summary.reviews, catalog.stepCounts.reviews);
  return summary;
}
