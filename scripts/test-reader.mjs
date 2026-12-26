import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readFile, writeFile } from "node:fs/promises";
import { createInterface } from "node:readline";
import { startAssessment } from "../fixtures/assessment/final-v1/service.mjs";
import { solveExam } from "../fixtures/assessment/final-v1/reference.mjs";
import { setTimeout as pauseFor } from "node:timers/promises";
import { chromium } from "playwright";
import { checkStudyRoutes } from "./check-study-routes.mjs";
import { roadmapSteps } from "../src/reader/roadmap.js";

const catalog = JSON.parse(await readFile("site/index.json", "utf8"));
const projects = JSON.parse(await readFile("site/projects.json", "utf8"));
const labs = JSON.parse(await readFile("site/labs.json", "utf8"));
const diagnostics = [];
const report = { date: new Date().toISOString(), lessons: 0, drills: 0, cases: 0, projects: 0, applications: 0, reviewLinks: 0, labs: 0, chapterChallenges: 0, chapterQuestions: 0, examDocuments: 0, workflows: [] };
const server = spawn(process.execPath, ["scripts/serve-reader.mjs"], {
  env: { ...process.env, PORT: "0" }, stdio: ["ignore", "pipe", "inherit"], windowsHide: true,
});
const lines = createInterface({ input: server.stdout });
let browser;
try {
  const [origin] = await Promise.race([
    once(lines, "line", { signal: AbortSignal.timeout(10000) }),
    once(server, "exit").then(() => { throw Error("Reader server closed before it was ready"); }),
  ]);
  assert.match(origin, /^http:\/\/127\.0\.0\.1:\d+$/);
  const channel = process.env.WEBKAV_BROWSER || "chrome";
  browser = await chromium.launch(channel === "chromium" ? {} : { channel });
  report.browser = browser.version();
  const context = await browser.newContext({
    viewport: { width: 1360, height: 900 }, locale: "fa-IR", serviceWorkers: "block", reducedMotion: "reduce",
  });
  await context.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin === origin) return route.continue();
    diagnostics.push("Non-local request: " + url.origin);
    return route.abort();
  });
  for (const resource of ["fieldwork.js", "index.json"]) {
    const recovery = await context.newPage();
    try {
      recovery.setDefaultTimeout(5000);
      await recovery.route(origin + "/" + resource, (request) => request.fulfill({ status: 404 }), { times: 1 });
      const lessonUrl = origin + "/#lesson/L-orientation";
      await recovery.goto(lessonUrl);
      await recovery.locator("#load-error").waitFor({ state: "visible" });
      assert.equal(await recovery.locator("#loading").isVisible(), false);
      await recovery.locator("#retry").click();
      await recovery.locator("#sC-orientation-319").waitFor({ state: "attached" });
      assert.equal(recovery.url(), lessonUrl);
    } finally {
      await recovery.close();
    }
  }
  report.workflows.push("missing module and missing catalog: visible recovery and retry on original lesson");
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  page.on("pageerror", (error) => diagnostics.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400 && !response.url().includes("/fonts/")) diagnostics.push(response.url() + " " + response.status());
  });
  const visible = (selector) => page.locator(selector).first().waitFor({ state: "visible" });
  const go = async (hash, selector) => {
    await page.goto(origin + "/#" + hash);
    await visible(selector);
  };
  const fit = async (view) => {
    const size = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    assert.ok(size[0] <= size[1] + 1, view + ": horizontal overflow " + size.join("/"));
  };
  const snapshot = async (view) => {
    if (process.argv.includes("--screenshots")) await page.screenshot({ path: "reports/generated/reader-" + view + ".png" });
  };
  const exported = async (selector) => {
    const pending = page.waitForEvent("download");
    await page.locator(selector).click();
    const file = await pending;
    const stream = await file.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  };
  const upload = (value) => page.locator("#upload").setInputFiles({
    name: "progress.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(value)),
  });
  await go("home", ".chapter");
  assert.equal(await page.locator(".chapter").count(), roadmapSteps.length);
  assert.equal(await page.locator(".chapter .lessonrow").count(), catalog.lessons.length);
  await page.evaluate(() => document.fonts.ready);
  report.loadedFonts = await page.evaluate(() => [...new Set([...document.fonts].filter((font) => font.status === "loaded").map((font) => font.family))]);
  await fit("home");
  await snapshot("home");
  await go("roadmap", ".roadmap-step");
  assert.equal(await page.locator(".roadmap-step").count(), roadmapSteps.length);
  await fit("roadmap");
  report.workflows.push("chapters and roadmap");

  await go("steps", "[data-step-lesson]");
  assert.equal(await page.locator("[data-step-link]").count(), catalog.stepCounts.total);
  assert.equal(await page.locator("[data-step-lesson]").count(), catalog.lessons.length + 1);
  assert.equal(await page.locator("[data-chapter-handoff]").count(), roadmapSteps.length);
  await page.locator('[data-chapter-handoff="15"] > summary').click();
  await visible('[data-chapter-handoff="15"][open]');
  await page.locator('[data-chapter-handoff="15"] > summary').click();
  await page.evaluate(() => window.scrollTo(0, 0));
  const expectedLinks = [catalog.primer, ...catalog.lessons].flatMap((lesson) => lesson.steps.map((step, index) => "#step/" + lesson.id + "/" + (index + 1)));
  assert.deepEqual(await page.locator("[data-step-link]").evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href"))), expectedLinks);
  await page.locator("#step-filter").fill("چنین گامی وجود ندارد 9999");
  assert.equal(await page.locator("[data-step-link]:visible").count(), 0);
  assert.equal(await page.locator("[data-chapter-handoff]:visible").count(), 0);
  await page.locator("#step-filter").fill(catalog.primer.steps[0].title);
  assert.equal(await page.locator("[data-step-link]:visible").count(), 1);
  await page.locator("#step-filter").fill("");
  await fit("steps");
  await snapshot("steps");
  await page.locator('[data-step-link][href="#step/primer/1"]').click();
  await visible('[data-step="primer/1"]');
  await fit("primer");
  await snapshot("primer");
  const paper = await fetch(origin + "/zero-start.txt");
  assert.equal(await paper.text(), await readFile("docs/curriculum/zero-start.txt", "utf8"));
  const workbook = await fetch(origin + "/first-chapter.txt");
  assert.equal(workbook.status, 200);
  assert.equal(await workbook.text(), await readFile("docs/curriculum/first-chapter.txt", "utf8"));
  const stepNote = 'کلاس سفال، ساعت ۱۰ <img src=x> &';
  await page.locator("#step-note").fill(stepNote);
  await page.locator('[name="response-0"]').fill("۷");
  await page.locator('[name="response-1"]').fill("۸");
  await page.locator('[name="response-2"][value="ذکر نشده"]').check();
  await page.locator("[data-fieldwork] button").click();
  assert.match(await page.locator("[data-field-result]").textContent(), /۲ از ۳/);
  await page.locator("[data-field-result] a").click();
  await page.waitForURL("**/#step/primer/1/text");
  await page.locator("#sfieldwork [data-guidance] > summary").first().click();
  await page.locator('[name="response-0"]').fill("١٠");
  await page.locator("[data-fieldwork] button").click();
  assert.match(await page.locator("[data-field-result]").textContent(), /۳ از ۳/);
  await page.locator("[data-practised]").click();
  const work = await exported("[data-step-export]");
  assert.equal(work.firstResult, "retry");
  assert.equal(work.result, "complete");
  assert.equal(work.evidence.first.assisted, false);
  assert.equal(work.evidence.latest.assisted, true);
  assert.equal(work.review, "not-reviewed");
  assert.equal(work.evidence.note, stepNote);
  assert.equal(work.questions.length, 3);
  assert.equal(work.changedCondition.length > 0, true);
  await page.locator("[data-comparison] summary").click();
  const compared = page.locator("[data-comparison] li");
  assert.equal(await compared.count(), 3);
  assert.match(await compared.first().textContent(), /۷.*نیاز به اصلاح.*١٠.*درست/s);
  await page.reload();
  await visible("#step-note");
  assert.equal(await page.locator("#step-note").inputValue(), stepNote);
  assert.equal(await page.locator("[data-practised]").getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator("[data-step] img").count(), 0);
  await go("home", ".chapter");
  assert.equal(await page.locator(".stats progress").getAttribute("value"), "0");
  await page.locator('main a[href="#step/primer/2"]').first().click();
  await visible('[data-step="primer/2"]');
  await page.locator("[data-step-next]").click();
  await visible('[data-step="primer/3"]');
  await go("step/primer/10", '[data-step="primer/10"]');
  await page.locator("[data-step-next]").click();
  await visible('[data-step="L-orientation/1"]');
  await page.locator("[data-step-next]").click();
  await visible('[data-step="L-orientation/2"]');
  assert.equal(await page.locator(".lesson-table").count(), 2);
  await page.locator("#sreviews > summary").click();
  for (const anchor of ["drill-C-orientation-319", "C-orientation-319"]) {
    await page.locator('#sreviews a[href="#lesson/L-orientation/' + anchor + '"]').click();
    const target = "#s" + anchor;
    await visible(target + "[open] [data-review-return]");
    assert.equal(await page.locator(target + " > summary").evaluate((item) => item === document.activeElement), true);
    assert.equal(await page.locator(target + " details[open]").count(), 0);
    await page.locator(target + " [data-review-return]").click();
    await visible("#sreviews[open]");
  }
  report.workflows.push("skill-specific drill and independent worksheet, focused anchors and return to step");
  await go("step/invalid/1", "[data-step-lesson]");
  report.workflows.push("step coverage, guided retry, help disclosure, export, no auto-completion and resumption");

  await go("step/primer/1", '[data-step="primer/1"]');
  await page.locator("#header [data-act=settings]").click();
  const backup = await exported("[data-act=export]");
  backup.study.records["primer/1"].note = "یادداشت واردشده";
  page.once("dialog", (dialog) => dialog.accept());
  await upload(backup);
  await page.waitForFunction(() => document.querySelector("#step-note")?.value === "یادداشت واردشده");
  await go("step/L-local-versions/4", '[data-step="L-local-versions/4"]');
  await page.locator('[data-chapter-handoff="0"] > summary').click();
  await page.locator('main [href="#desk/price"]').click();
  await visible('[data-desk="price"]');
  await fit("handoff");
  await snapshot("desk");
  assert.equal(await page.locator("[data-ledger-row]").count(), 5);
  const fillSheet = async (name, text) => page.locator(`[data-ledger] [name="${name}"]`).fill(text);
  const choose = async (name, value) => page.locator(`[data-ledger] [name="${name}"]`).selectOption(value);
  const submitSheet = () => page.locator('[data-ledger] [type="submit"]').click();
  await fillSheet("rows-0-id", "۰۷");
  await page.reload();
  await visible('[data-desk="price"]');
  assert.equal(await page.locator('[name="rows-0-id"]').inputValue(), "۰۷");
  await submitSheet();
  await visible('[data-outcome="retry"]');
  await page.locator('[data-return-field="rows-0-refs"]').click();
  assert.equal(await page.locator('[name="rows-0-refs"]').evaluate((field) => field === document.activeElement), true);
  await page.locator("[data-ledger-review] summary").click();
  await page.waitForFunction(() => document.querySelector("[data-ledger-result]")?.textContent.includes("باز کرده‌ای"));
  await page.reload();
  await visible('[data-outcome="retry"]');
  const answerRows = [["۰۷", "٢", "known", "۹٬۰۰۰"], ["7", "3", "unknown", ""], ["۲۳", "۵، ۱", "known", "۰"], ["56", "6", "unit", ""], ["40", "", "absent", ""]];
  for (const [index, [id, refs, state, value]] of answerRows.entries()) {
    await fillSheet(`rows-${index}-id`, id);
    await fillSheet(`rows-${index}-refs`, refs);
    await choose(`rows-${index}-state`, state);
    await fillSheet(`rows-${index}-value`, value);
  }
  await fillSheet("known", "۲");
  await fillSheet("winners", "۲۳");
  await choose("decision", "partial");
  await submitSheet();
  await visible('[data-outcome="needs-reasoning"]');
  const rationale = "صفر در ۱ و ۵ معلوم است. این گزارش دربارهٔ همهٔ بازار نیست. <img src=x>";
  await fillSheet("why", rationale);
  await fillSheet("changed", "سه معلوم؛ ۲۳ هنوز کمینه است ولی تحویل کامل مجاز نیست.");
  await submitSheet();
  await visible('[data-outcome="ready-for-review"]');
  const handoff = await exported("[data-ledger-export]");
  assert.equal(handoff.first.result, "retry");
  assert.equal(handoff.latest.result, "ready-for-review");
  assert.equal(handoff.first.assisted, false);
  assert.equal(handoff.latest.assisted, true);
  assert.equal(handoff.latest.sheet.why, rationale);
  assert.equal(handoff.count, 3);
  assert.equal(handoff.review, "not-reviewed");
  await go("saved", '.library [href="#desk/price"]');
  await page.locator('.library [href="#desk/price"]').click();
  await visible('[data-outcome="ready-for-review"]');
  assert.equal(await page.locator('[name="why"]').inputValue(), rationale);
  assert.equal(await page.locator("[data-desk] img").count(), 0);
  page.once("dialog", (dialog) => dialog.accept());
  await page.locator("[data-ledger-clear]").click();
  assert.equal(await page.locator('[name="rows-0-id"]').inputValue(), "");
  assert.deepEqual(await exported("[data-ledger-export]"), handoff);
  await page.locator("#header [data-act=settings]").click();
  const deskBackup = await exported("[data-act=export]");
  assert.equal(deskBackup.ledgers.price.count, 3);
  assert.equal(deskBackup.read.length, 0);
  assert.equal(deskBackup.done.length, 0);
  deskBackup.ledgers.price.revision = "0".repeat(16);
  page.once("dialog", (dialog) => dialog.accept());
  await upload(deskBackup);
  await visible("[data-ledger-stale]");
  assert.deepEqual(await exported("[data-ledger-old]"), deskBackup.ledgers.price);
  page.once("dialog", (dialog) => dialog.accept());
  await page.locator("[data-ledger-restart]").click();
  await visible('[data-desk="price"]');
  assert.equal(await page.locator("[data-ledger-export]").count(), 0);
  report.workflows.push("same-step restore, real learner table, auto-saved draft, stale recovery, manual review and reset");

  const first = "L-orientation";
  const concept = "C-orientation-319";
  const firstHash = "lesson/" + first + "/" + concept;
  const assessment = "#s" + concept;
  await go(firstHash, assessment + "[open]");
  const panel = page.locator(assessment);
  assert.equal(await panel.locator(".rubric[open]").count(), 0);
  const evidence = "سنجش دستی <نمونه> & شاهد یک";
  await panel.locator("[data-evidence]").fill(evidence);
  await panel.locator(".rubric > summary").click();
  for (const check of await panel.locator("[data-check]").all()) await check.check();
  await panel.locator("[data-critical]").selectOption("present");
  assert.match(await panel.locator("[data-status]").first().textContent(), /توقف/);
  await panel.locator("[data-critical]").selectOption("absent");
  const worksheet = await exported(assessment + " [data-act=evidence]");
  assert.equal(worksheet.evidence, evidence);
  assert.equal(worksheet.result, "self-reported");
  assert.equal(worksheet.independentReview, "not-performed");
  assert.equal(worksheet.localExecution, "not-verified");
  await page.reload();
  await visible(assessment + "[open]");
  assert.equal(await panel.locator("[data-evidence]").inputValue(), evidence);
  assert.equal(await panel.locator("[data-check]:checked").count(), 3);
  await page.locator("#header [data-act=settings]").click();
  const progress = await exported("[data-act=export]");
  assert.equal(progress.read.length, 0);
  assert.equal(progress.done.length, 0);
  assert.equal(progress.attempts[concept].evidence, evidence);
  await upload({ ...progress, attempts: { [concept]: { ...progress.attempts[concept], checks: [false] } } });
  await visible("#feedback:not(:empty)");
  assert.equal(await panel.locator("[data-evidence]").inputValue(), evidence);
  progress.attempts[concept].evidence = "پاسخ بازیابی شده";
  progress.attempts[concept].revision = "0000000000000000";
  page.once("dialog", (dialog) => dialog.accept());
  await upload(progress);
  await page.locator("dialog").waitFor({ state: "hidden" });
  await page.waitForFunction((selector) => document.querySelector(selector)?.value === "پاسخ بازیابی شده", assessment + " [data-evidence]");
  assert.equal(await panel.locator("[data-check]:checked").count(), 0);
  assert.match(await panel.locator("[data-status]").first().textContent(), /تغییر کرده/);
  await page.locator("#header a[href='#saved']").click();
  const savedLink = "main a[href='#" + firstHash + "']";
  await visible(savedLink);
  await page.locator(savedLink).first().click();
  await visible(assessment + "[open]");
  report.workflows.push("case evidence, critical stop, reload, worksheet, invalid and stale imports, saved work");

  await go("lesson/L-rights/entry", "#sentry");
  await page.locator("#sentry summary").click();
  const review = page.locator("#sentry details a");
  assert.equal(await review.getAttribute("href"), "#lesson/L-orientation/1");
  await review.click();
  await visible('article[data-lesson="L-orientation"] #s1');
  assert.equal(new URL(page.url()).hash, "#lesson/L-orientation/1");
  await go("lesson/L-orientation/quiz", "#squiz");
  const firstBody = JSON.parse(await readFile("site/lessons/L-orientation.json", "utf8"));
  const right = firstBody.quiz.answer;
  await page.locator('[data-answer="' + ((right + 1) % 3) + '"]').click();
  await visible(".answers .no");
  await go("review", 'a[href="#lesson/L-orientation/quiz"]');
  assert.match(await page.locator('main a[href="#lesson/L-orientation/quiz"]').first().textContent(), /مرور امروز/);
  await page.locator('main a[href="#lesson/L-orientation/quiz"]').first().click();
  await visible("#squiz");
  await page.locator('[data-answer="' + right + '"]').click();
  await visible(".answers .yes");
  await go("roadmap", ".chapter-exercise a");
  assert.equal(await page.locator(".chapter-exercise a").count(), roadmapSteps.length);
  await page.locator('.chapter-exercise a[href="#lesson/L-orientation/fieldwork"]').click();
  await visible("#sfieldwork");
  const check = page.locator("[data-fieldwork]");
  const result = check.locator("[data-field-result]");
  await check.locator('[name="response-0"]').fill("۲");
  await check.locator('[name="response-1"]').fill("۳");
  await check.locator('[name="response-2"]').fill("١");
  await check.getByRole("radio", { name: "هنوز اعلام نشده" }).check();
  await check.getByRole("button").click();
  assert.match(await result.innerText(), /۳ از ۴/);
  assert.equal(await result.locator("a").getAttribute("href"), "#lesson/L-orientation/3");
  await check.locator('[name="response-1"]').fill("۴");
  assert.match(await result.innerText(), /دوباره بررسی/);
  await check.getByRole("button").click();
  await page.reload();
  await visible("[data-field-result] strong");
  assert.match(await result.innerText(), /۴ از ۴/);
  await page.locator("#header [data-act=settings]").click();
  const submitted = await exported("[data-act=export]");
  assert.equal(submitted.review[first].step, 1);
  assert.equal(submitted.fieldwork[first].answers[1], "۴");
  assert.equal(submitted.done.length, 0);
  const outdated = structuredClone(submitted);
  outdated.fieldwork[first].revision = "0".repeat(16);
  page.once("dialog", (dialog) => dialog.accept());
  await upload(outdated);
  await visible("[data-field-result] details");
  assert.match(await result.innerText(), /تغییر/);
  assert.equal(await check.locator('[name="response-0"]').inputValue(), "");
  await page.locator("#header [data-act=settings]").click();
  const legacy = { ...submitted };
  delete legacy.fieldwork;
  delete legacy.attempts;
  page.once("dialog", (dialog) => dialog.accept());
  await upload(legacy);
  await page.locator("dialog").waitFor({ state: "hidden" });
  await page.waitForFunction(() => document.querySelector("[data-field-result]")?.textContent === "");
  report.workflows.push("review link, quiz timing, Persian numeric input, chapter feedback, stale and legacy backups");

  await go("lesson/L-http-session/preparation", "#spreparation[open]");
  await page.locator('#spreparation a[href="#lesson/L-http-url/drill-C-http-url-460"]').first().click();
  await visible("#sdrill-C-http-url-460[open]");
  await page.locator("#header [data-act=search]").click();
  await page.locator("#q").fill("GraphQL");
  await visible('#matches a[href="#lesson/L-graphql-pages"]');
  await page.keyboard.press("Escape");
  await go("projects/P-001/L-orientation", "#sL-orientation[open]");
  assert.equal(await page.locator("#sL-orientation details[open]").count(), 0);
  await page.locator("#sL-orientation a[href='#" + firstHash + "']").click();
  await visible(assessment + "[open]");
  report.workflows.push("prerequisite-to-drill, search, project-to-case");

  await page.goto(origin + "/selectors.html");
  await page.locator("#check").click();
  assert.equal(await page.locator("#matches li").count(), 1);
  await page.locator("#wrapper").check();
  await page.locator("#check").click();
  assert.equal(await page.locator("#matches li").count(), 0);
  await page.locator('[data-example="article .price"]').click();
  await page.locator("#query").press("Enter");
  assert.equal(await page.locator("#matches li").count(), 2);
  await page.locator("#query").fill("[");
  await page.locator("#check").click();
  assert.match(await page.locator("#result").textContent(), /معتبر نیست/);
  assert.equal(await page.locator("#matches li").count(), 0);
  await page.goto(origin + "/shelf.html");
  assert.equal(await page.locator("#amount-a").textContent(), "۹");
  for (const [view, display] of [["one", "۰"], ["two", "—"]]) {
    const pending = page.waitForResponse(origin + "/stock.json");
    await page.locator("[data-view=" + view + "]").click();
    assert.equal((await (await pending).json()).price, 0);
    await visible("#restart:enabled");
    assert.equal(await page.locator("#amount-b").textContent(), display);
    await page.locator("#restart").click();
    assert.equal(await page.locator("#amount-b").textContent(), "—");
  }
  await page.route(origin + "/stock.json", (route) => route.fulfill({ json: { id: "B", price: "0", unit: "تومان" } }));
  await page.locator("[data-view=one]").click();
  await visible("#restart:enabled");
  assert.match(await page.locator("#result").textContent(), /قابل استفاده نرسید/);
  report.workflows.push("selector syntax and wrapper, zero versus missing, rejected type");

  await page.setViewportSize({ width: 360, height: 800 });
  await fit("shelf");
  await page.goto(origin + "/selectors.html");
  await fit("selectors");
  await go("home", ".chapter");
  await fit("home mobile");
  await snapshot("mobile");
  await go("steps/L-local-versions", "#sL-local-versions[open]");
  await fit("step map mobile");
  await go("step/L-local-versions/3", '[data-step="L-local-versions/3"]');
  await fit("step with table and code");
  const prediction = page.locator("[data-prediction]").first();
  assert.equal(await prediction.locator("samp").isVisible(), false);
  await prediction.locator("summary").click();
  await visible("[data-prediction] samp");
  await prediction.locator("summary").click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await snapshot("step-mobile");
  for (const item of catalog.ledgers) {
    await go("desk/" + item.id, '[data-desk="' + item.id + '"]');
    await fit("handoff mobile " + item.id);
    if (item.id === "seats") await snapshot("desk-mobile");
    await submitSheet();
    await fit("feedback mobile " + item.id);
  }
  await go("roadmap", ".roadmap-step");
  await fit("roadmap mobile");
  report.study = await checkStudyRoutes(page, catalog, go, fit);
  report.workflows.push("all study routes, section ranges, local links, guided answers and chapter handoffs on mobile");
  for (const lesson of catalog.lessons) {
    await go("lesson/" + lesson.id, 'article[data-lesson="' + lesson.id + '"]');
    const info = await page.locator("article[data-lesson]").evaluate((article) => {
      const ids = [...article.querySelectorAll("[id]")].map((node) => node.id);
      const result = {
        drills: [...article.querySelectorAll('[id^="sdrill-C-"]')].map((node) => node.id.slice(7)),
        cases: [...article.querySelectorAll("[data-case]")].map((node) => node.dataset.case),
        rubrics: article.querySelectorAll("details.rubric:not([open])").length,
        sections: ["entry", "clinic", "transfer", "practice", "quiz", "ref"].every((key) => ids.includes("s" + key)),
        review: article.querySelector("#sentry details a")?.getAttribute("href") ?? null,
        questions: article.querySelectorAll("#sfieldwork .field-number, #sfieldwork fieldset").length,
        idsUnique: new Set(ids).size === ids.length,
        references: article.querySelectorAll(".references li").length,
      };
      for (const fold of article.querySelectorAll("details")) fold.open = true;
      return result;
    });
    const expected = lesson.cases.map(({ id }) => id);
    assert.deepEqual(info.drills, expected, lesson.id + " drills");
    assert.deepEqual(info.cases, expected, lesson.id + " cases");
    assert.equal(info.rubrics, expected.length, lesson.id + " hidden rubrics");
    assert.ok(info.idsUnique && info.sections && info.references > 0, lesson.id + " sections");
    if (lesson.id === first) assert.equal(info.review, null);
    else {
      const { clinic } = JSON.parse(await readFile("site/lessons/" + lesson.id + ".json", "utf8"));
      assert.equal(info.review, "#lesson/" + clinic.review.lessonId + "/" + clinic.review.index);
      report.reviewLinks++;
    }
    assert.equal(info.questions, lesson.fieldwork?.questions.length ?? 0);
    if (info.questions) report.chapterChallenges++;
    report.chapterQuestions += info.questions;
    await fit(lesson.id);
    report.lessons++;
    report.cases += expected.length;
    report.drills += info.drills.length;
    if (lesson.id === first) await snapshot("first-lesson");
  }
  const resources = new Map();
  const checkLinks = async (items, selector) => {
    const links = await page.locator(selector).evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href")));
    assert.deepEqual(links, items.map(({ file }) => "examples/" + file));
    for (const { file, path } of items) {
      if (resources.has(file)) assert.equal(resources.get(file), path);
      resources.set(file, path);
    }
  };
  for (const lab of labs) {
    await go("labs/" + lab.id, "main article.single");
    await page.waitForFunction((command) => document.querySelector("main .code pre code")?.textContent === command, lab.command);
    await checkLinks(lab.sources, "main .source");
    await fit(lab.id);
    report.labs++;
  }
  const integrated = projects.find((project) => project.id === "P-A").integrated;
  await go("projects/P-A/integrated", "#sintegrated[open]");
  await checkLinks(integrated.sources, "#sintegrated .source");
  assert.equal(await page.locator("#sintegrated > section:not([data-report])").count(), integrated.steps.length);
  assert.equal(await page.locator("#sintegrated .code pre code").nth(1).textContent(), integrated.output);
  await page.locator("#sintegrated details").evaluateAll((nodes) => nodes.forEach((node) => { node.open = true; }));
  await fit("integrated project");
  for (const project of projects) {
    const lesson = project.applications[0].lessonId;
    await go("projects/" + project.id + "/" + lesson, '#schanges > details[open]#s' + lesson);
    await page.waitForFunction((command) => document.querySelector("main .code pre code")?.textContent === command, project.command);
    assert.equal(await page.locator("#schanges > details").count(), project.applications.length);
    await checkLinks(project.sources, "main .source:not(#sintegrated .source)");
    await fit(project.id);
    report.projects++;
    report.applications += project.applications.length;
  }
  for (const [file, path] of resources) {
    const response = await fetch(origin + "/examples/" + file, { signal: AbortSignal.timeout(8000) });
    assert.equal(response.status, 200, file);
    assert.match(response.headers.get("content-type"), /^text\/plain; charset=utf-8/);
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), await readFile(path), file);
  }
  report.practiceFiles = resources.size;
  assert.equal(report.reviewLinks, catalog.lessons.length - 1);
  assert.equal(report.chapterChallenges, roadmapSteps.length);
  await go("lesson/L-orientation/fieldwork", "#sfieldwork");
  await page.locator("#header [data-act=settings]").click();
  await page.locator("#size").selectOption("24");
  await page.locator("#space").selectOption("2.3");
  await page.keyboard.press("Escape");
  await fit("large text on mobile");
  await page.locator("#sfieldwork").evaluate((node) => node.scrollIntoView({ block: "start", behavior: "instant" }));
  await snapshot("fieldwork");
  await go("roadmap", ".chapter-exercise");
  await fit("roadmap with large text");
  assert.equal(await page.locator('a[href="#exam/diagnostic"]').count(), 1);
  assert.equal(await page.locator('a[href="#exam/final"]').count(), 1);
  await page.locator('a[href="#exam/diagnostic"]').click();
  await visible('article[data-document="guide.md"]');
  await page.locator('td a[href="#exam/diagnostic/manifest.json"]').first().click();
  await visible('article[data-document="manifest.json"]');
  for (const kind of ["diagnostic", "first", "final"]) {
    const documents = JSON.parse(await readFile("site/assessment/" + kind + ".json", "utf8"));
    assert.equal(documents.length, kind === "diagnostic" ? 10 : kind === "first" ? 9 : 8);
    for (const document of documents) {
      if (kind === "first") assert.equal(document.hidden, ["answer.md", "labels-key.md"].includes(document.name));
      const path = "exam/" + kind + "/" + document.name;
      await go(path, 'article[data-document="' + document.name + '"]');
      assert.equal(await page.locator("main h1").count(), 1);
      if (document.hidden) {
        assert.equal(await page.locator(".exam-key[open]").count(), 0);
        await page.locator(".exam-key > summary").click();
        await visible(".exam-key[open]");
      }
      await fit(path);
      const link = page.locator('main a[download="' + document.name + '"]');
      const relative = await link.getAttribute("href");
      assert.equal(relative, "assessment/" + document.file);
      const response = await fetch(origin + "/" + relative, { signal: AbortSignal.timeout(5000) });
      assert.equal(response.status, 200);
      assert.match(response.headers.get("content-type"), /^text\/plain/);
      const source = await readFile("fixtures/assessment/" + kind + "-v1/" + document.name, "utf8");
      assert.equal(await response.text(), source);
      if (document.name === "catalog.html") {
        assert.equal(await page.locator("main table").count(), 0);
        assert.equal(await page.locator("main pre code").textContent(), source);
      }
      report.examDocuments++;
    }
  }
  await go("exam/first", 'article[data-document="brief.md"] a[href="halls.html"]');
  const hallTab = page.waitForEvent("popup");
  await page.locator('a[href="halls.html"]').click();
  const hall = await hallTab;
  const observedShifts = new Map();
  hall.on("pageerror", (error) => diagnostics.push(error.message));
  try {
    await hall.waitForLoadState("load");
    const seats = () => hall.locator("[data-free]").allTextContents();
    assert.deepEqual(await seats(), ["—", "—", "—"]);
    assert.equal(await hall.locator("[data-hall]").evaluateAll((rows) => rows.map((row) => row.dataset.hall)).then((list) => list.join(",")), "03,3,18");
    const observe = async (shift, expected) => {
      const response = hall.waitForResponse(origin + "/halls-" + shift + ".json");
      await hall.locator('[data-shift="' + shift + '"]').click();
      const reply = await response;
      assert.equal(reply.status(), 200);
      await hall.waitForFunction(() => document.querySelector("#result").textContent.startsWith("پایان نمایش"));
      const payload = await reply.json();
      assert.deepEqual(payload, JSON.parse(await readFile("src/reader/halls-" + shift + ".json", "utf8")));
      observedShifts.set(shift, { rows: payload.rows, values: await seats() });
      assert.deepEqual(await seats(), expected);
    };
    await observe("morning", ["۰", "۲", "۷"]);
    await hall.locator("#restart").click();
    assert.deepEqual(await seats(), ["—", "—", "—"]);
    await observe("evening", ["—", "۴", "۵"]);
    await hall.route("**/halls-morning.json", (request) => request.fulfill({ status: 503 }), { times: 1 });
    await hall.locator('[data-shift="morning"]').click();
    await hall.waitForFunction(() => document.querySelector("#result").textContent.includes("نرسید"));
    assert.deepEqual(await seats(), ["—", "—", "—"]);
    await observe("morning", ["۰", "۲", "۷"]);
    await hall.setViewportSize({ width: 360, height: 780 });
    assert.ok(await hall.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
    if (process.argv.includes("--screenshots")) await hall.screenshot({ path: "reports/generated/reader-halls-mobile.png" });
  } finally {
    await hall.close();
  }
  await go("exam/first/worksheet.md", "[data-observations]");
  const sheet = page.locator("[data-observations]");
  const sheetResult = sheet.locator("[data-observation-result]");
  const submitObservations = () => sheet.locator('button[type="submit"]').click();
  const control = (name) => sheet.locator('[name="' + name + '"]');
  const beforeSheet = await page.evaluate(() => localStorage.getItem("webkav/1"));
  await submitObservations();
  assert.equal(await sheetResult.locator("[data-cell]").count(), 2);
  await sheetResult.locator("[data-cell]").first().click();
  assert.equal(await page.locator(":focus").getAttribute("name"), "morning-source");
  for (const [shift, { rows, values }] of observedShifts) {
    await control(shift + "-source").selectOption("observed");
    for (const [order, id] of ["03", "3", "18"].entries()) {
      const slot = rows.findIndex((row) => row.id === id);
      const key = shift + "-" + id + "-";
      await control(key + "position").fill(String(slot + 1));
      await control(key + "raw").fill(String(rows[slot].free));
      await control(key + "shown").fill(values[order]);
      await control(key + "agreement").selectOption(shift === "morning" ? "same" : "different");
    }
    await control(shift + "-decision").selectOption(shift === "morning" ? "deliver" : "hold");
  }
  await control("evening-3-raw").fill("۰");
  await submitObservations();
  assert.equal(await sheetResult.locator("[data-cell]").count(), 1);
  assert.equal(await control("evening-3-raw").getAttribute("aria-invalid"), "true");
  await fit("row-specific feedback on mobile");
  await control("evening-3-raw").fill("null");
  assert.equal(await sheetResult.textContent(), "");
  await submitObservations();
  assert.match(await sheetResult.textContent(), /دو نوبت با نمونه سازگارند/);
  await control("evening-source").selectOption("provided");
  await submitObservations();
  assert.equal(await sheetResult.locator("[data-cell]").count(), 1);
  assert.match(await sheetResult.textContent(), /مخلوط نکن/);
  await control("evening-source").selectOption("observed");
  await control("morning-03-shown").fill("۲");
  await control("morning-03-agreement").selectOption("different");
  await control("morning-decision").selectOption("hold");
  await submitObservations();
  assert.deepEqual(await sheet.locator('[aria-invalid="true"]').evaluateAll((items) => items.map((item) => item.name)), ["morning-03-shown"]);
  await control("morning-03-shown").fill("۰");
  await control("morning-03-agreement").selectOption("same");
  await control("morning-decision").selectOption("deliver");
  await control("evening-source").selectOption("missing");
  assert.equal(await sheet.locator("fieldset:visible").count(), 3);
  await submitObservations();
  assert.match(await sheetResult.textContent(), /هنوز بررسی نشده/);
  assert.equal(await page.evaluate(() => localStorage.getItem("webkav/1")), beforeSheet);
  await sheet.locator('button[type="reset"]').click();
  assert.equal(await sheet.locator("fieldset:visible").count(), 6);
  assert.equal(await control("evening-3-raw").inputValue(), "");
  await sheet.locator("fieldset").first().evaluate((field) => field.scrollIntoView({ block: "start", behavior: "instant" }));
  await snapshot("first-worksheet-mobile");
  report.workflows.push("six keyed observations from actual responses and screen, unobserved shift, in-memory feedback only");
  await go("exam/first/delivery.md", '[data-report="first"]');
  const messages = page.locator('[data-report="first"]');
  await messages.locator("textarea").fill("morning 18 7\nevening 03 5");
  await messages.locator("[data-compare]").click();
  await visible("[data-report-result] li");
  assert.equal(await messages.locator("[data-report-result] code").first().textContent(), "evening");
  await messages.locator("textarea").fill("morning 18 7\nevening HOLD");
  await messages.locator("[data-compare]").click();
  await visible("[data-report-result]:not(:empty)");
  assert.match(await messages.locator("[data-report-result]").textContent(), /مطابقت دارد/);
  report.workflows.push("chapter 1 handoff: real local replies, intentional mismatched rows, HTTP failure, reset, output-only feedback");
  await go("exam/final", '[data-report="final"]');
  const finalPanel = page.locator('[data-report="final"]');
  const answer = await solveExam({ run: 1 });
  await finalPanel.locator("textarea").fill(JSON.stringify(answer.report));
  await finalPanel.locator("[data-compare]").click();
  await visible("[data-report-result]:not(:empty)");
  assert.match(await finalPanel.locator("[data-report-result]").textContent(), /مطابقت دارد/);
  answer.report.rounds[0].stations[2].mm = null;
  await finalPanel.locator("textarea").fill(JSON.stringify(answer.report));
  await finalPanel.locator("[data-compare]").click();
  await visible("[data-report-result] li");
  assert.match(await finalPanel.locator("[data-report-result] code").first().textContent(), /EA-03\]\.mm/);
  await finalPanel.locator("[data-clear]").click();
  assert.equal(await finalPanel.locator("textarea").inputValue(), "");
  await go("projects/P-A/integrated", '[data-report="price"]');
  const pricePanel = page.locator('[data-report="price"]');
  await pricePanel.locator("textarea").fill("{}");
  await pricePanel.locator("[data-compare]").click();
  await visible("[data-report-result] li");
  assert.equal(await pricePanel.locator("[data-report-result] li").count(), 5);
  await pricePanel.locator("[data-clear]").click();
  report.workflows.push("entry and final papers, hidden keys, exact file downloads, price and station report checks");
  const exam = await startAssessment({ run: 7 });
  const trial = await browser.newContext({ serviceWorkers: "block", locale: "fa-IR", viewport: { width: 360, height: 800 } });
  try {
    const site = exam.manifest.origins.catalog;
    await trial.route("**/*", (route) => {
      if (new URL(route.request().url()).origin === site) return route.continue();
      diagnostics.push("Unexpected request in local exam");
      return route.abort();
    });
    const tab = await trial.newPage();
    tab.setDefaultTimeout(8000);
    tab.on("pageerror", (error) => diagnostics.push(error.message));
    const phases = [];
    for (const round of exam.manifest.rounds) {
      await tab.goto(round.catalog);
      const main = tab.locator("main");
      assert.equal(await main.getAttribute("data-phase"), "idle");
      const cells = main.locator(".state");
      assert.equal(await cells.count(), round.round === 1 ? 4 : 5);
      assert.ok((await cells.allTextContents()).every((value) => value === "نامعلوم"));
      const fetchStates = async () => {
        const next = tab.waitForResponse(round.states);
        await tab.getByRole("button", { name: "بارگذاری وضعیت" }).click();
        const response = await next;
        phases.push(response.status());
        return response;
      };
      let response = await fetchStates();
      if (round.round === 2) {
        assert.equal(response.status(), 503);
        await tab.locator('main[data-phase="busy"]').waitFor();
        assert.ok((await cells.allTextContents()).every((value) => value === "نامعلوم"));
        const delay = Number(response.headers()["retry-after"]) * 1000;
        assert.equal(delay, 1000);
        await pauseFor(delay + 25);
        response = await fetchStates();
      }
      assert.equal(response.status(), 200);
      await tab.locator('main[data-phase="ready"]').waitFor();
      for (const { id, state } of (await response.json()).items) {
        const card = main.locator('[data-station="' + id + '"], [data-sensor="' + id + '"]');
        assert.equal(await card.locator(".state").textContent(), state);
      }
      assert.ok(await tab.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
    }
    assert.deepEqual(phases, [200, 503, 200]);
    report.workflows.push("F-001 real browser: cards and table, busy transition, retry and keyed display");
  } finally {
    await trial.close();
    await exam.close();
  }
  report.workflows.push("all labs, integrated project outputs, exact practice source bytes and mobile large text");
  report.workflows.push("mobile all lessons with answers open and all project briefs");
  assert.deepEqual(diagnostics, []);
  console.log(report);
  await writeFile("reports/generated/reader-browser.json", JSON.stringify(report, null, 2) + "\n");
} catch (error) {
  if (diagnostics.length) console.error(diagnostics);
  throw error;
} finally {
  lines.close();
  if (server.exitCode === null) server.kill();
  await browser?.close();
}
