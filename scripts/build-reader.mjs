import {
  mkdir,
  readdir,
  readFile,
  writeFile,
  cp,
  copyFile,
} from "node:fs/promises";
import { existsSync } from "node:fs";
import { projectApplications } from "./project-applications.mjs";
import { projectPlans } from "./curriculum-projects.mjs";
import { preparationFor } from "../src/reader/preparation.js";
import { loadAssessmentCases, verifyAssessmentCases } from "./assessment-cases.mjs";
import { copySources, integratedPaths, practicePaths } from "./practice-sources.mjs";
import { bundleExams } from "./exam-documents.mjs";
import { compileFieldwork } from "./fieldwork.mjs";
import { compileLedger } from "./foundation-ledger.mjs";
import { loadStudySteps, stepMetadata, studyGuide, paperGuide, firstChapterGuide } from "./study-steps.mjs";
import { createRequire } from "node:module";
import { z } from "zod";
import hljs from "highlight.js/lib/common";
import { loadCourseData, readJson } from "../src/course-checker/load.ts";
import {
  buildHardPrerequisiteGraph,
  buildLessonPrerequisiteGraph,
  findCycles,
} from "../src/course-checker/graph.ts";

const draft = process.argv.includes("--draft");
const icons = createRequire(import.meta.url)("lucide");
const data = await loadCourseData();
const { lessons, concepts, relations, projects, assessments } = data;
const byConcept = new Map(concepts.map((concept) => [concept.id, concept]));
const bySource = new Map(data.sources.map((source) => [source.id, source]));
const cases = await loadAssessmentCases();
verifyAssessmentCases(cases, assessments);
const assessmentByConcept = new Map(assessments.map((assessment) => [assessment.conceptId, assessment]));
for (const graph of [
  buildHardPrerequisiteGraph(concepts, relations),
  buildLessonPrerequisiteGraph(lessons),
]) {
  if (findCycles(graph).length) throw new Error("Cyclic prerequisites");
}
const text = z.string().trim().min(1);
const lessonTable = z.object({
  caption: text,
  columns: z.array(text).min(1),
  rows: z.array(z.array(text)).min(1),
}).refine(({ columns, rows }) => rows.every((row) => row.length === columns.length), "Uneven table");
const section = z.object({
  checkpoint: z.object({ task: text, answer: text }).optional(),
  table: lessonTable.optional(),
  demo: z.enum(["shelf", "selectors"]).optional(),
  title: text,
  body: text,
  code: z.string().optional(),
  output: z.string().optional(),
  run: z.union([z.boolean(), z.literal("ts")]).optional(),
});
const schema = z.object({
  id: text,
  lead: text,
  sections: z.array(section).min(3).refine((sections) => sections.some((part) => part.checkpoint), "Missing learning checkpoint"),
  exercise: text,
  hint: text,
  solution: text,
  solutionFormat: z.literal("code").optional(),
  solutionNotes: text.optional(),
  quiz: z.object({
    question: text,
    options: z.array(text).length(3),
    answer: z.number().int().min(0).max(2),
    why: text,
  }),
  terms: z.array(z.tuple([text, text])).min(1),
  sources: z.array(z.url({ protocol: /^https?$/ })).min(1),
});
const guide = z.object({
  id: text,
  title: text,
  task: text,
  hint: text,
  solution: text,
});
const json = async (path) =>
  JSON.parse((await readFile(path, "utf8")).replace(/^\uFEFF/, ""));
const applicationMap = projectApplications(await json("content/project-applications.json"), projectPlans);
for (const project of projects) {
  if (JSON.stringify(project.applications) !== JSON.stringify(applicationMap.get(project.id)))
    throw Error(`Outdated project: ${project.id}. Run npm run generate:curriculum.`);
}
const save = (path, value) => writeFile(path, JSON.stringify(value));
for (const dir of [
  "site/lessons",
  "site/examples",
  "site/fonts",
  "examples/generated",
  "reports/generated",
])
  await mkdir(dir, { recursive: true });
const bodies = new Map();
if (existsSync("content/lessons"))
  for (const file of await readdir("content/lessons")) {
    if (!file.endsWith(".json")) continue;
    const raw = await json(`content/lessons/${file}`).catch((error) => {
      if (!draft) throw error;
      return [];
    });
    const parsed = z
      .array(schema)
      .safeParse(draft ? raw.filter((x) => schema.safeParse(x).success) : raw);
    if (!parsed.success && draft) {
      console.warn(`Still drafting: ${file}`);
      continue;
    }
    if (!parsed.success)
      throw Error(
        `${file}: ${JSON.stringify(parsed.error.issues.slice(0, 3))}`,
      );
    for (const item of parsed.data) {
      if (draft && bodies.has(item.id)) continue;
      if (bodies.has(item.id) || !lessons.some((l) => l.id === item.id))
        throw Error(`Unexpected lesson ${item.id}`);
      if (
        new Set(item.quiz.options).size !== 3 ||
        new Set(item.sections.map((s) => s.body)).size !== item.sections.length
      )
        throw Error(`Repetition: ${item.id}`);
      bodies.set(item.id, item);
    }
  }
import { loadClinics, recallTarget, loadDrills, labMap, writeCoverage } from "./reader-coverage.mjs";
const drills = await loadDrills(concepts, draft);
const clinics = await loadClinics(lessons, draft);
const earlierLessons = new Map();
const fieldwork = compileFieldwork(await json("content/fieldwork.json"), lessons, bodies, draft);
const { primer, plan } = await loadStudySteps(lessons, bodies, draft);
const primerSteps = plan.get(primer.id);
const ledgers = compileLedger(await json("content/foundation/ledger.json"));
const allSteps = [...plan.values()].flat();
const stepCounts = {
  total: allSteps.length,
  primer: primerSteps.length,
  handoffs: ledgers.length,
  reviews: allSteps.reduce((count, step) => count + (step.reviews?.length ?? 0), 0),
  exercises: allSteps.filter((step) => step.challenge).length,
  questions: allSteps.reduce((count, step) => count + (step.challenge?.questions.length ?? 0), 0),
};
const manifest = [],
  search = [],
  examples = [],
  metrics = [];
const norm = (s) =>
  s
    .replaceAll("ي", "ی")
    .replaceAll("ك", "ک")
    .replace(/[\u200c\s]+/g, " ")
    .toLowerCase();
for (const [i, lesson] of lessons.entries()) {
  const { id, titleFa, titleEn, phase, prerequisiteLessonIds, conceptIds } =
    lesson;
  if (
    !/^L-[a-z0-9-]+$/.test(id) ||
    prerequisiteLessonIds.some((pre) => !manifest.find((x) => x.id === pre))
  )
    throw Error(`Check order of ${id}`);
  const body = bodies.get(id);
  if (!body && !draft) throw Error(`Missing lesson: ${id}`);
  const topics = conceptIds.map((cid) => byConcept.get(cid));
  if (body) {
    body.steps = plan.get(id) || [];
    body.preparation = preparationFor(lesson, byConcept, relations);
    body.clinic = clinics.get(id);
    if (body.clinic && !draft) body.clinic.review = recallTarget(body.clinic, earlierLessons);
    earlierLessons.set(id, body);
    body.references = [...new Set(topics.flatMap((topic) => topic.sourceIds))].map((sourceId) => {
      const reference = bySource.get(sourceId);
      if (!reference || !/^https:\/\//.test(reference.url)) throw Error('Invalid lesson reference: ' + sourceId);
      return reference;
    });
    body.assessments = topics.map((concept) => {
      const record = assessmentByConcept.get(concept.id);
      return {
        ...cases.get(concept.id), title: concept.titleFa, assessmentId: record.id,
        revision: record.practiceCase.revision, type: record.type, targetLevel: record.targetLevel,
      };
    });
    if (body.clinic && !body.sources.includes(body.clinic.source)) body.sources.push(body.clinic.source);
  }
  const paragraphs =
    body?.sections.map((section) => [section.title, section.body, section.checkpoint?.task,
      section.checkpoint?.answer, section.table?.caption, ...(section.table?.columns || []),
      ...(section.table?.rows.flat() || []),
    ].filter(Boolean).join(" ")).join(" ") || "";
  const clinicText = body?.clinic ? [body.clinic.readiness, body.clinic.recall, body.clinic.title,
    body.clinic.case, body.clinic.walkthrough, body.clinic.transfer, ...body.clinic.criteria].join(" ") : "";
  const readingText = [paragraphs, clinicText].filter(Boolean).join(" ");
  manifest.push({
    id,
    title: titleFa,
    en: titleEn,
    phase,
    pre: prerequisiteLessonIds,
    steps: stepMetadata(body?.steps),
    cases: body?.assessments.map(({ id, title, revision }) => ({ id, title, revision })) || [],
    fieldwork: fieldwork.get(id),
    ready: !!body,
    lead: body?.lead,
    minutes: Math.max(1, Math.ceil(readingText.split(/\s+/).length / 135)),
    terms: body?.terms || [],
  });
  if (!body) continue;
  body.drills = topics
    .filter((c) => drills.has(c.id))
    .map((c) => ({ title: c.titleFa, ...drills.get(c.id) }));
  body.labIds = Object.keys(labMap).filter((key) => labMap[key] === id);
  search.push([
    id,
    norm(
      [
        titleFa,
        titleEn,
        ...topics.map((c) => c.titleFa),
        body.lead,
        ...body.terms.flat(),
        readingText,
        body.exercise,
        ...body.steps.flatMap((step) => [step.title, step.task, step.challenge?.title, ...(step.reviews ?? []).map((item) => item.focus)]),
        fieldwork.get(id)?.title,
        fieldwork.get(id)?.scenario,
        ...body.drills.map((d) => d.explain),
        ...body.preparation.map((entry) => entry.reason),
        ...body.assessments.flatMap((card) => [card.input, card.task, card.artifact]),
      ].join(" "),
    ),
  ]);
  for (const [j, s] of body.sections.entries()) {
    if (s.run) {
      if (!s.code || s.output === undefined)
        throw Error(`Missing example I/O ${id} ${j}`);
      const extension =
        s.run === "ts" ? "ts" : /\brequire\s*\(/.test(s.code) ? "cjs" : "mjs";
      s.file = `${id}-${j + 1}.${extension}`;
      await writeFile("examples/generated/" + s.file, s.code + "\n");
      await copyFile(
        "examples/generated/" + s.file,
        "site/examples/" + s.file + ".txt",
      );
      examples.push({ file: s.file, stdout: s.output });
    }
    if (s.code)
      s.highlight = hljs.highlight(s.code, {
        language: /^\s*<(?:!|[a-z])/i.test(s.code) ? "xml" : "typescript",
      }).value;
  }
  metrics.push({
    id,
    index: i + 1,
    sections: body.sections.length,
    checkpoints: body.sections.filter((section) => section.checkpoint).length,
    caseStudy: !!body.clinic,
    assessments: body.assessments.length,
    words: readingText.split(/\s+/).length,
    code: body.sections.filter((x) => x.code).length,
    examples: body.sections.filter((x) => x.run).length,
    terms: body.terms.length,
    sources: body.sources.length,
  });
  await save(`site/lessons/${id}.json`, {
    ...body,
    projects: [...new Set(topics.flatMap((t) => t.projectIds))],
  });
}
const labs = (await readJson("lab-catalog.json")).labs;
const challenge = z.strictObject({ task: text, answer: text });
const integrated = z.strictObject({
  title: text, intro: text,
  pre: z.array(text).min(1).refine((ids) => ids.every((id) => lessons.some((lesson) => lesson.id === id))),
  steps: z.array(challenge.extend({ title: text })).min(1),
  output: text, variation: challenge, limits: text,
}).parse(await json("projects/integrated/guide.json"));
integrated.sources = await copySources(integratedPaths);
for (const [name, items, folders] of [
  ["labs", labs, ["labs"]],
  ["projects", projects, ["projects/01", "projects/11", "projects/21"]],
]) {
  const all = new Map();
  for (const dir of folders) {
    if (draft && !existsSync(dir + "/guide.json")) continue;
    for (const item of z.array(guide).parse(await json(dir + "/guide.json"))) {
      if (all.has(item.id) || !items.some((x) => x.id === item.id))
        throw Error(`Unexpected ${item.id}`);
      const sources = await copySources(practicePaths(dir, item));
      all.set(item.id, {
        ...item,
        ...(item.id === "P-A" ? { integrated } : {}),
        sources,
        command: `node ${dir}/run.mjs ${item.id}`,
      });
    }
  }
  const guides = items.map((x) => {
    if (!all.has(x.id) && !draft) throw Error("Missing guide " + x.id);
    return {
      id: x.id,
      title: x.title,
      goal: x.learningObjective || x.problemStatement,
      criteria: x.acceptanceCriteria || [x.expectedOutput],
      pre: name === "labs" ? [labMap[x.id]] : x.starterLessonIds,
      applications: x.applications,
      ...all.get(x.id),
    };
  });
  await save(`site/${name}.json`, guides);
}
await save("site/primer.json", { ...primer, steps: primerSteps });
const startText = paperGuide(primer, primerSteps);
await writeFile("site/zero-start.txt", startText);
const firstPaper = firstChapterGuide(lessons, bodies, plan, clinics);
if (!draft && !firstPaper) throw Error("First chapter workbook is incomplete");
if (firstPaper) await writeFile("site/first-chapter.txt", firstPaper);
await save("site/index.json", {
  stepCounts,
  ledgers,
  firstPaper: Boolean(firstPaper),
  primer: { id: primer.id, title: primer.title, steps: stepMetadata(primerSteps) },
  lessons: manifest,
  labs: labs.length,
  projects: projects.length,
});
await save("site/search.json", search);
await save("examples/generated/index.json", examples);
await save("reports/generated/reader.json", {
  draft,
  stepCounts,
  metrics,
  exampleCount: examples.length,
  assessmentCount: cases.size,
  chapterChallenges: fieldwork.size,
  chapterQuestions: [...fieldwork.values()].reduce((sum, item) => sum + item.questions.length, 0),
});
await bundleExams();
await cp("src/reader", "site", { recursive: true });
const iconNames = new Set(["X"]);
for (const f of await readdir("src/reader"))
  if (/\.(html|js)$/.test(f)) {
    const source = await readFile("src/reader/" + f, "utf8");
    for (const [, name] of source.matchAll(/['"]([A-Z][A-Za-z0-9]+)['"]/g))
      if (Array.isArray(icons[name])) iconNames.add(name);
  }
const sprite = [...iconNames]
  .map(
    (name) =>
      `<symbol id="${name}" viewBox="0 0 24 24">${icons[name][2]
        .map(
          ([tag, attrs]) =>
            `<${tag} ${Object.entries(attrs)
              .map(([key, val]) => `${key}="${val}"`)
              .join(" ")}/>`,
        )
        .join("")}</symbol>`,
  )
  .join("");
await writeFile(
  "site/icons.svg",
  `<svg xmlns="http://www.w3.org/2000/svg">${sprite}</svg>`,
);
await copyFile("node_modules/lucide/LICENSE", "site/icons-license.txt");
if (!draft) {
  if (labs.some((l) => !bodies.has(labMap[l.id]))) throw Error("Unmapped lab");
  await writeFile("docs/curriculum/zero-start.txt", startText);
  await writeFile("docs/curriculum/first-chapter.txt", firstPaper);
  await writeFile("docs/curriculum/study-steps.md", studyGuide(lessons, primer, plan));
  await writeCoverage(
    data,
    bodies,
    drills,
    metrics,
    (await readJson("requirement-teaching-bindings.json")).bindings,
    fieldwork,
  );
}
console.log({
  lessons: bodies.size,
  stepCounts,
  drills: drills.size,
  assessments: cases.size,
  chapterChallenges: fieldwork.size,
  projectApplications: projects.reduce((count, project) => count + project.applications.length, 0),
  examples: examples.length,
  icons: iconNames.size,
  draft,
});
