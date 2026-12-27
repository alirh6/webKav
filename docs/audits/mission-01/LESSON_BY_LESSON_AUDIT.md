# Lesson-by-lesson audit

This review follows the reader’s order at `1b32393e3466e9d3f9b3f55e18de72795e871631`. Persian titles identify the learner-facing units. The primer is a separate entry experience and is reviewed with the workshop and assessments. The 108 numbered units are the lesson denominator. The planning records establish intended prerequisites and targets. Credit for teaching comes from the actual lesson and its attached practice. A project link identifies an opportunity to apply a skill. The projects report checks what its implementation and tests actually demonstrate.

## Find a lesson

Numbers follow the current Reader. Each lesson links to its concept records, assessment contracts and project assignments. Begin with [046](#lesson-046) for the incorrect clinic answer, [025](#lesson-025) for the numeric edge case or [108](#lesson-108) for the limits of the final assessment.

| Topic | Lesson numbers |
|---|---|
| Source and workspace | [001](#lesson-001) · [002](#lesson-002) · [003](#lesson-003) · [004](#lesson-004) · [005](#lesson-005) |
| JavaScript and records | [006](#lesson-006) · [007](#lesson-007) · [008](#lesson-008) · [009](#lesson-009) · [010](#lesson-010) · [011](#lesson-011) · [012](#lesson-012) |
| Modules, data and iteration | [013](#lesson-013) · [014](#lesson-014) · [015](#lesson-015) · [016](#lesson-016) · [017](#lesson-017) |
| Asynchronous work | [018](#lesson-018) · [019](#lesson-019) · [020](#lesson-020) · [021](#lesson-021) · [022](#lesson-022) |
| TypeScript and validation | [023](#lesson-023) · [024](#lesson-024) · [025](#lesson-025) · [026](#lesson-026) · [027](#lesson-027) |
| Node runtime | [028](#lesson-028) · [029](#lesson-029) · [030](#lesson-030) · [031](#lesson-031) · [032](#lesson-032) · [033](#lesson-033) |
| Transport, HTTP and representation | [034](#lesson-034) · [035](#lesson-035) · [036](#lesson-036) · [037](#lesson-037) · [038](#lesson-038) · [039](#lesson-039) |
| Time, metadata, APIs and GraphQL | [040](#lesson-040) · [041](#lesson-041) · [042](#lesson-042) · [043](#lesson-043) · [044](#lesson-044) · [045](#lesson-045) · [046](#lesson-046) |
| Documents and rendering | [047](#lesson-047) · [048](#lesson-048) · [049](#lesson-049) · [050](#lesson-050) · [051](#lesson-051) |
| Parsing and HTTP extraction | [052](#lesson-052) · [053](#lesson-053) · [054](#lesson-054) · [055](#lesson-055) · [056](#lesson-056) · [057](#lesson-057) · [058](#lesson-058) |
| Storage and tests | [059](#lesson-059) · [060](#lesson-060) · [061](#lesson-061) · [062](#lesson-062) · [063](#lesson-063) |
| Playwright and streams | [064](#lesson-064) · [065](#lesson-065) · [066](#lesson-066) · [067](#lesson-067) · [068](#lesson-068) · [069](#lesson-069) · [070](#lesson-070) · [071](#lesson-071) |
| Crawlee | [072](#lesson-072) · [073](#lesson-073) · [074](#lesson-074) · [075](#lesson-075) |
| Crawl design and discovery | [076](#lesson-076) · [077](#lesson-077) · [078](#lesson-078) · [079](#lesson-079) · [080](#lesson-080) · [081](#lesson-081) |
| Records, identity and pipelines | [082](#lesson-082) · [083](#lesson-083) · [084](#lesson-084) · [085](#lesson-085) · [086](#lesson-086) · [087](#lesson-087) |
| Testing, recovery and safe operation | [088](#lesson-088) · [089](#lesson-089) · [090](#lesson-090) · [091](#lesson-091) · [092](#lesson-092) · [093](#lesson-093) · [094](#lesson-094) |
| Operations | [095](#lesson-095) · [096](#lesson-096) · [097](#lesson-097) · [098](#lesson-098) |
| Distributed execution | [099](#lesson-099) · [100](#lesson-100) · [101](#lesson-101) · [102](#lesson-102) |
| Documents, archives and capstone | [103](#lesson-103) · [104](#lesson-104) · [105](#lesson-105) · [106](#lesson-106) · [107](#lesson-107) · [108](#lesson-108) |

## How to read each table

Read the two score rows left to right. The number immediately above a status identifies its criterion. Priority is the urgency of the proposed change. Overall is an audit judgment on readiness for the intended use. A lesson can be worth retaining even when it needs changes. This review awards no overall PASS when critical work is missing or when independent mastery remains unverified.

| # | Criterion | # | Criterion |
|---|---|---|---|
| 1 | Correctness of the explanation | 11 | Examples and counterexamples |
| 2 | Completeness for the stated goal | 12 | Common mistakes |
| 3 | Conceptual depth | 13 | Debugging guidance |
| 4 | Explanation quality | 14 | Exercises |
| 5 | Beginner accessibility at this stage | 15 | Feedback quality |
| 6 | Technical prerequisites and order | 16 | Assessment quality |
| 7 | JS/TS relevance to scraping | 17 | References and version accuracy |
| 8 | Code correctness for stated inputs | 18 | Connection to subsequent lessons |
| 9 | Executability of registered examples | 19 | Connection to projects |
| 10 | Practical relevance | 20 | Evidence of actual mastery |

- **PASS** means the local criterion is met within the stated example or task. **PARTIAL** records bounded coverage, insufficient depth, or a material qualification. **FAIL** indicates a demonstrated contradiction or missing required capability. **UNVERIFIED** means the evidence does not support a decision. **NOT APPLICABLE** means the criterion has no role in this lesson, for example execution of a paper exercise.
- **P0** blocks acceptance or safe use. **P1** affects a prerequisite, a core decision, or independent transfer. **P2** deepens or sharpens a bounded skill. Each change includes a test for later review. These proposals do not change the course.
- Criterion 8 separates code inspection from criterion 9. A passing run covers only the registered snippets and expected observations exercised by the named validation run in [the evidence register](EVIDENCE_AND_UNCERTAINTY_REGISTER.md). Commands printed for the learner, deliberate failure examples, new inputs and environment-dependent advice require separate evidence. Criterion 17 rates the fit and traceability of the cited material. Consult [reference verification](REFERENCE_VERIFICATION.md) for the subset of claims checked externally. Neither a URL nor a catalog status establishes that every claim is current.
- Criteria 14–16 credit tasks, worked explanations, checks, and assessment design. Criterion 20 requires an independently reviewed learner artifact on a sufficiently fresh task. The repository evidence examined here contains no such per-lesson record. A rating of UNVERIFIED does not predict how an actual learner would perform.
- Evidence locations are one-based physical lines in the audited checkout. Each JSON record can contain multiple paragraphs or a complete program on one line. The source spans cover the lesson, debugging clinic, steps, concept drills, worksheets, prerequisite contract and application prompts. Where a claim turns on one smaller part, its location is given in the finding. For the first eight lessons, the early step cases provide extra feedback. Later steps still have tasks and self-checks. The recommendation to add or test a new case includes withholding the answer until the first attempt is recorded and using only local or explicitly authorized material.

## Results across the 108 lessons

There are **107 PARTIAL and one FAIL** overall. Priority counts are 2 P0 (046 and 108), 79 P1 and 27 P2. The 2,160 individual judgments describe different kinds of evidence. They are not combined into a score. Lesson 039 fails the project link and 068 fails full coverage of its target. Both retain useful, bounded teaching. Lesson 046 fails overall because the central debugging answer contradicts the supplied program. Lesson 108 contains useful exercises but cannot certify the stated outcome. See [the project review](PROJECTS_AND_LABS_AUDIT.md) for separate decisions about the projects.

For criterion 9, the 105 lessons with a registered run were exercised through the example harness. Lesson 003 earns its execution rating through the local shelf in the Reader browser test. Lessons 001 and 002 use paper tasks. This explains the one-unit difference between 106 execution passes and 105 lessons with automated snippets. See M03 and M06 in the [evidence register](EVIDENCE_AND_UNCERTAINTY_REGISTER.md).

| Criterion | PASS | PARTIAL | FAIL | UNVERIFIED | NOT APPLICABLE |
|---|---:|---:|---:|---:|---:|
| 1 · Correctness of the explanation | 102 | 6 | 0 | 0 | 0 |
| 2 · Completeness for the stated goal | 25 | 82 | 1 | 0 | 0 |
| 3 · Conceptual depth | 107 | 1 | 0 | 0 | 0 |
| 4 · Explanation quality | 106 | 2 | 0 | 0 | 0 |
| 5 · Beginner accessibility at this stage | 69 | 39 | 0 | 0 | 0 |
| 6 · Technical prerequisites and order | 97 | 11 | 0 | 0 | 0 |
| 7 · JS/TS relevance to scraping | 98 | 7 | 0 | 0 | 3 |
| 8 · Code correctness for stated inputs | 103 | 3 | 0 | 0 | 2 |
| 9 · Executability of registered examples | 106 | 0 | 0 | 0 | 2 |
| 10 · Practical relevance | 108 | 0 | 0 | 0 | 0 |
| 11 · Examples and counterexamples | 107 | 1 | 0 | 0 | 0 |
| 12 · Common mistakes | 108 | 0 | 0 | 0 | 0 |
| 13 · Debugging guidance | 106 | 2 | 0 | 0 | 0 |
| 14 · Exercises | 105 | 3 | 0 | 0 | 0 |
| 15 · Feedback quality | 98 | 9 | 1 | 0 | 0 |
| 16 · Assessment quality | 40 | 68 | 0 | 0 | 0 |
| 17 · References and version accuracy | 85 | 23 | 0 | 0 | 0 |
| 18 · Connection to subsequent lessons | 92 | 13 | 0 | 0 | 3 |
| 19 · Connection to projects | 24 | 83 | 1 | 0 | 0 |
| 20 · Evidence of actual mastery | 0 | 0 | 0 | 108 | 0 |
| **All criteria** | 1686 | 353 | 3 | 108 | 10 |

## Lessons 001–054

<a name="lesson-001"></a>

### 001 · L-orientation · تحلیل مسئله و منبع مجاز

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#001--l-orientation) · [P-001](PROJECTS_AND_LABS_AUDIT.md#p-001--book-offers-and-integer-prices) · [Index](#find-a-lesson)

**PARTIAL · P2** Choose the unit of observation, constrain a claim to the available evidence, and separate collection, extraction, indexing and delivery.

- **Entry and handoff** Reading a short table and adding small counts suffice. The product and seller tables prepare `L-rights` and `L-web-evidence`. P-001 asks which parts of a book card to exclude.
- **Observed** Three products yield four offers. A fifth free offer keeps the missing B9 price distinct from zero. The delivery check catches an omitted seller hidden by a duplicate. The clinic changes pack size and forces a new decision.
- **Gap and claim check** The library exercise uses K1 and K2, yet the fieldwork drops those identifiers and tells learners to count each name once (`content/fieldwork.json:5-10`). Two is correct on this input. The hint cannot distinguish two books with the same name, despite the warning in `content/lessons/start.json:19-23`.
- **Change and acceptance** Make the identity assumption testable. With two distinct codes sharing a title, a repeat session and an undisclosed time, a learner must recover both books, count sessions separately, mark the unknown, and explain why the title alone cannot identify a book.
- **Evidence** `content/lessons/start.json:2-229`, `content/clinics/start.json:2-16`, `content/steps/01-start.json:2-97`, `content/step-cases/L-orientation.json:1-250`, `content/fieldwork.json:2-37`, `content/drills/01.json:2-71`, `content/assessments/orientation.json:2-131`, `docs/curriculum/data/lessons.json:4-87`, `content/project-applications.json:15-19`, `projects/01/P-001/fixture.html:2-7`, `projects/01/P-001/solution.mjs:7-23`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | NOT APPLICABLE | NOT APPLICABLE | NOT APPLICABLE | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PASS | PASS | PASS | UNVERIFIED |

<a name="lesson-002"></a>

### 002 · L-rights · مجوز، حریم خصوصی و نگهداری

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#002--l-rights) · [P-003](PROJECTS_AND_LABS_AUDIT.md#p-003--rail-link-scope-and-identity) · [Index](#find-a-lesson)

**PARTIAL · P1** Resolve authority, purpose, permitted action, rights per asset, deletion evidence, robots rules and overlapping request limits on paper.

- **Entry and handoff** Requires `L-orientation`. A learner must separate a visible field from a permitted use. This feeds `L-http-session` and `L-discovery-protocols`. P-003 applies the stop decision to same-origin detail links.
- **Observed** The BookBot example combines named groups and examines a more specific path. The clinic makes a rate slot reopen after permission expires. Distinct use and deletion deadlines and the backup worksheet support accountable decisions.
- **Gap and claim check** The examples label their time limits as fictional. The concept registry nevertheless gives ownership and exact rate-window reasoning only the robots and privacy source IDs (`docs/curriculum/data/concepts.json:425-454`, `docs/curriculum/data/concepts.json:575-603`). The worksheets use WIPO and Microsoft instead. An implementation guide cannot set this exercise’s exact quota policy.
- **Change and acceptance** Tie each rule to its actual authority or synthetic contract. Given a revoked letter, a permitted path, an excluded image, and a rate slot after revocation, require a decision for every action, its supporting clause, and a separate list of outstanding deletion receipts. Verify that the source IDs distinguish those decisions.
- **Evidence** `content/lessons/start.json:230-487`, `content/clinics/start.json:17-31`, `content/steps/01-start.json:98-201`, `content/step-cases/L-rights.json:1-266`, `content/drills/01.json:72-127`, `content/drills/01.json:135-141`, `content/drills/01.json:128-134`, `content/assessments/rights.json:2-131`, `docs/curriculum/data/lessons.json:88-193`, `content/project-applications.json:70-74`, `projects/01/P-003/fixture.html:2-9`, `projects/01/P-003/solution.mjs:7-27`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | NOT APPLICABLE | NOT APPLICABLE | NOT APPLICABLE | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-003"></a>

### 003 · L-web-evidence · صفحه از کجا داده می‌گیرد؟ آزمایش مرورگر

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#003--l-web-evidence) · [P-015](PROJECTS_AND_LABS_AUDIT.md#p-015--rendered-train-departures) · [Index](#find-a-lesson)

**PARTIAL · P1** Match the initial document, user action, network response and changed display by identifier and time on the local shelf.

- **Entry and handoff** Requires `L-orientation`, `L-rights`. The task needs row identity and permission checks. A ready local reader is needed for direct observation. A paper route explicitly permits returning after `L-workbench`. P-015 and `L-pw-network` reuse the comparison with browser automation.
- **Observed** The shelf starts with A at nine and a placeholder for B. Both choices fetch B at zero, and only the second suppresses it. The reset changes the display. The clinic distinguishes a successful image from the relevant payload. The exercise avoids inferring a missing response from a late recording.
- **Gap and claim check** The worksheet asks learners to sort out two responses arriving in reverse order. The interactive case disables both choices until completion and only ever requests B (`src/reader/shelf.js:14-31`). The paper solution cannot demonstrate successful correlation in a live overlapping run.
- **Change and acceptance** Keep the guided shelf. Require an observed follow-up on an authorized two-row fixture with reversed completion. Pass when the learner matches both replies by ID, identifies the display mismatch, and marks a separate late-start observation unknown without retaining a network dump.
- **Evidence** `content/lessons/expansion-start.json:2-158`, `content/clinics/start.json:32-46`, `content/steps/01-start.json:202-233`, `content/step-cases/L-web-evidence.json:1-136`, `content/drills/expansion-start.json:2-8`, `content/assessments/start.json:2-14`, `docs/curriculum/data/lessons.json:194-234`, `content/project-applications.json:415-419`, `src/reader/shelf.html:17-34`, `src/reader/shelf.js:7-36`, `src/reader/stock.json:1-1`, `scripts/test-reader.mjs:395-413`, `projects/11/P-015.mjs:5-25`, `projects/11/P-015.mjs:54-62`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | NOT APPLICABLE | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PASS | UNVERIFIED |

<a name="lesson-004"></a>

### 004 · L-workbench · کارگاه فایل، ترمینال و اجرای برنامه

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#004--l-workbench) · [P-001](PROJECTS_AND_LABS_AUDIT.md#p-001--book-offers-and-integer-prices) · [Index](#find-a-lesson)

**PARTIAL · P1** Locate and save a UTF-8 file, check the runtime, launch from two working directories and distinguish path, syntax and stale-output errors.

- **Entry and handoff** Requires `L-orientation`. The learner must select the right fields on paper. The version checks agree with `package.json:36-40`. P-001 asks for a reproducible relative path. `L-js-values` and `L-node-packages` need the same shell discipline.
- **Observed** The unsaved-edit experiment addresses auto-save and the east/west clinic provides a control file. The two-line report makes explicit that printing a constant does not read a changing source. The deliberately broken parenthesis is labeled as a fault.
- **Gap and claim check** The step accepts an auto-saved observation (`content/steps/01-start.json:289-294`), while the clinic and worksheet specify exact old-then-new prints. That is valid only if the editor keeps the second version unsaved during the first run. The registered console examples bypass the file, rename and directory tasks.
- **Change and acceptance** Score predictions separately from observations. On an auto-saving editor and a manual-save editor, require two correctly quoted relative paths to the same synthetic file, a verified disk state per run, and a corrected wrong-filename error. Accept a documented early save without asking learners to change preferences.
- **Evidence** `content/lessons/start.json:488-698`, `content/clinics/start.json:47-61`, `content/steps/01-start.json:234-313`, `content/step-cases/L-workbench.json:1-420`, `content/drills/01.json:142-148`, `content/assessments/start.json:15-27`, `docs/curriculum/data/lessons.json:235-270`, `content/prerequisites/start.json:2-13`, `content/project-applications.json:20-24`, `package.json:36-40`, `projects/01/P-001/fixture.html:1-8`, `projects/01/P-001/solution.mjs:27-29`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PASS | PASS | PASS | UNVERIFIED |

<a name="lesson-005"></a>

### 005 · L-local-versions · ثبت تغییر و بازسازی آزمایش با Git

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#005--l-local-versions) · [P-009](PROJECTS_AND_LABS_AUDIT.md#p-009--reservoir-http-pipeline) · [Index](#find-a-lesson)

**PARTIAL · P2** Compare the Git baseline, index and working file, keep untracked notes separate, and record exactly which version produced an output.

- **Entry and handoff** Requires `L-workbench`. The learner must already distinguish a saved file from an editor buffer. P-009 supplies a 100 percent cutoff. Its tests reject 101 and accept zero. The application asks for an independently recorded change to that cutoff. Reproducibility is relevant to `L-node-packages` and `L-http-tests`, but neither declares this lesson as a dependency.
- **Observed** The 2/3/5 example gives a distinct answer to each diff. The 8/6/8 reversal and the two-file clinic defeat the inference that an empty comparison means the proposed submission was tested. The guide checks the location before initializing anything.
- **Gap and claim check** Only the constant print is a registered program. The worksheet explicitly uses a paper repository and recycles the same equal-outer-states pattern. Correct predictions alone cannot establish that another person reproduced the staged version with the same input and dependency set.
- **Change and acceptance** Connect a later fixture revision to the version record. Given two changed files and one untracked note in a disposable local exercise, require a reviewer to reproduce the stated staged result and a differing working result from the submitted version, input and command record, with the note excluded.
- **Evidence** `content/lessons/expansion-start.json:159-308`, `content/clinics/start.json:62-76`, `content/steps/01-start.json:314-345`, `content/step-cases/L-local-versions.json:1-132`, `content/drills/expansion-start.json:9-15`, `content/assessments/start.json:28-40`, `docs/curriculum/data/lessons.json:271-306`, `content/project-applications.json:230-234`, `docs/curriculum/data/lessons.json:692-736`, `docs/curriculum/data/lessons.json:3010-3055`, `projects/01/P-009/solution.mjs:26-31`, `projects/01/P-009/acceptance.mjs:13-15`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PARTIAL | PASS | UNVERIFIED |

<a name="lesson-006"></a>

### 006 · L-js-values · دستور زبان، مقدار و تبدیل نوع

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#006--l-js-values) · [P-001](PROJECTS_AND_LABS_AUDIT.md#p-001--book-offers-and-integer-prices) · [Index](#find-a-lesson)

**PARTIAL · P1** Keep identifiers as strings, distinguish aliases and values, and validate numbers, missing fields, Boolean conditions and arithmetic results.

- **Entry and handoff** Requires `L-workbench`. A saved, runnable file is sufficient. The comparisons support `L-js-control-flow` and `L-js-text`. P-001 asks for pence derived from displayed currency.
- **Observed** The receipt catches a finite unit price whose product overflows, an empty string coerced to zero and a valid zero. The clinic exposes long identifiers collapsing under numeric conversion. The lesson explicitly limits numeric conversion as a test of written form.
- **Gap and claim check** The application expects `0.00`, `1.05` and a blank to become 0, 105 and missing. P-001 actually reads a digits-only attribute already in pence (`projects/01/P-001/solution.mjs:13-22`). Its assertions omit the decimal conversion. Passing the project leaves the unit change untested.
- **Change and acceptance** Define two separate input contracts and verify both. A learner must preserve the text identifier, distinguish missing from zero, derive exactly 105 pence for the display variant and decline an unexplained disagreement between representations.
- **Evidence** `content/lessons/js.json:2-208`, `content/clinics/js.json:2-16`, `content/steps/02-language.json:2-79`, `content/step-cases/L-js-values.json:1-355`, `content/drills/01.json:149-183`, `content/assessments/js.json:2-66`, `docs/curriculum/data/lessons.json:307-349`, `content/prerequisites/start.json:14-29`, `content/project-applications.json:25-29`, `projects/01/P-001/fixture.html:3-7`, `projects/01/P-001/solution.mjs:13-22`, `projects/01/P-001/acceptance.mjs:4-14`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-007"></a>

### 007 · L-js-control-flow · شرط، حلقه و پایان اجرای محدود

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#007--l-js-control-flow) · [P-010](PROJECTS_AND_LABS_AUDIT.md#p-010--bounded-breadth-first-atlas) · [Index](#find-a-lesson)

**PARTIAL · P1** Choose a branch, bound iteration, distinguish a rejection from a stop and reconcile work performed with records accepted.

- **Entry and handoff** Requires `L-js-values`. The controls rely on typed comparisons and lexical bindings. They prepare `L-js-functions` and `L-js-iteration`. P-010 is the explicit link to a bounded crawl.
- **Observed** The loop advances before a skip. A sentinel consumes an inspection. A cap reached at the sentinel tests reason precedence. The chained comparison and the off-by-one table both require locating the first bad decision. The worksheet asks for two implementations and a trace.
- **Gap and claim check** The lesson counts inspected positions. The application counts two accepted children. P-010 counts the root toward its global limit, skips over-budget children and keeps scanning links. Its limit-of-two test visits the root and one child. Without a budget definition these valid traces appear to disagree.
- **Change and acceptance** Put the three counters side by side. Given outside, fresh, duplicate and fresh links, require four inspections and two children under the application rule. Under a two-page total limit require only the root and first new child, with skipped links classified and no extra fetch.
- **Evidence** `content/lessons/js.json:209-418`, `content/clinics/js.json:17-31`, `content/steps/02-language.json:80-129`, `content/step-cases/L-js-control-flow.json:1-283`, `content/drills/01.json:184-190`, `content/assessments/start.json:41-53`, `docs/curriculum/data/lessons.json:350-393`, `content/prerequisites/start.json:30-55`, `content/project-applications.json:275-279`, `projects/01/P-010/solution.mjs:14-20`, `projects/01/P-010/solution.mjs:35-50`, `projects/01/P-010/acceptance.mjs:15-23`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-008"></a>

### 008 · L-js-functions · توابع و دامنهٔ لغوی

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#008--l-js-functions) · [P-005](PROJECTS_AND_LABS_AUDIT.md#p-005--flight-pagination-and-progress) · [Index](#find-a-lesson)

**PARTIAL · P2** Separate return values from prints, trace lexical scope and active calls, and keep mutable state private to a function factory.

- **Entry and handoff** Requires `L-js-control-flow`. The learner must reason about early exits and failed guards. The model feeds `L-js-records`, `L-js-runtime` and `L-http-client`. P-005 asks for two independent traversal cursors.
- **Observed** Aliases of one counter share state. A second factory call starts fresh. The intentionally faulty room example resets availability on each call, and the corrective check requests two interleavings. The grade-book task tests that invalid additions leave the previous total intact.
- **Gap and claim check** The corrected room behavior is explained separately from the registered failing demonstration (`content/lessons/js.json:549-559`). P-005 keeps a key local to an entire async traversal, and its tests invoke whole traversals. They do not check the application’s stepwise A, A, B factory behavior.
- **Change and acceptance** Use a learner-built pair of synchronous cursors over local pages before introducing asynchronous pagination. Require independent A/A/B and B/A sequences, a shared alias that advances A, and a trace showing why a returned function retains state after its factory call ends.
- **Evidence** `content/lessons/js.json:419-611`, `content/clinics/js.json:32-46`, `content/steps/02-language.json:130-203`, `content/step-cases/L-js-functions.json:1-305`, `content/drills/01.json:191-225`, `content/assessments/js.json:67-131`, `docs/curriculum/data/lessons.json:394-436`, `content/prerequisites/start.json:56-68`, `content/project-applications.json:135-139`, `projects/01/P-005/solution.mjs:22-36`, `projects/01/P-005/acceptance.mjs:4-16`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-009"></a>

### 009 · L-js-objects · اشیا، آرایه‌ها و زنجیرهٔ prototype

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#009--l-js-objects) · [P-002](PROJECTS_AND_LABS_AUDIT.md#p-002--inventory-tables-with-spans) · [Index](#find-a-lesson)

**PARTIAL · P1** Construct records and arrays, trace field ownership and property descriptors, and compare methods inherited from classes with plain data.

- **Entry and handoff** Requires `L-js-functions`. Reading a function call and its receiver enables the class examples. `L-js-records` and `L-js-collections` immediately need distinct row objects. P-002 uses freshly created records for repeated cities.
- **Observed** A shadowing property with an explicit `undefined` value stops the prototype search. The descriptor example separates writability from enumeration. The numbered-platform clinic demonstrates correct totals under incorrect header alignment. The first worksheet explicitly tests the identity of copied rows.
- **Gap and claim check** The first lesson without dedicated step questions combines basic array construction with non-configurable descriptors, overriding and method identity. Separate class and inheritance worksheets demand implementations, while P-002 only needs reliable field access and independent rows (`projects/01/P-002/solution.mjs:50-56`). The claim that a class alone cannot validate price is sound.
- **Change and acceptance** Retain property ownership, null handling, column order and copy isolation as the first checkpoint. Move subclass construction to a justified extension. Require two independent copies of a repeated row, one missing position, and a mutation test that leaves the source and second copy untouched. Ask for a reason to introduce a class.
- **Evidence** `content/lessons/js.json:612-727`, `content/clinics/js.json:47-61`, `content/steps/02-language.json:204-241`, `content/drills/01.json:226-260`, `content/assessments/js.json:132-196`, `docs/curriculum/data/lessons.json:437-479`, `content/prerequisites/start.json:69-88`, `content/project-applications.json:45-49`, `projects/01/P-002/solution.mjs:50-56`, `projects/01/P-002/acceptance.mjs:4-15`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PARTIAL | PARTIAL | PASS | PARTIAL | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-010"></a>

### 010 · L-js-records · تبدیل و پالایش ردیف‌ها با توابع آرایه

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#010--l-js-records) · [P-002](PROJECTS_AND_LABS_AUDIT.md#p-002--inventory-tables-with-spans) · [Index](#find-a-lesson)

**PARTIAL · P2** Use synchronous callbacks and array transformations to preserve row provenance, partition outcomes and summarize a bounded data set.

- **Entry and handoff** Requires `L-js-functions`, `L-js-objects`. Learners must recognize references and function values. The callback model supports `L-async-promise`. P-002 ties row numbers to source positions before rejection.
- **Observed** The examples distinguish array length from callback visits, `find` from a uniqueness check, and a sum of zero from no observations. The clinic shows why dropping a valid zero escapes a totals check. The worksheet calls for a second path with an independent loop.
- **Gap and claim check** The sample reads `.id` directly from a known successful `find` (`content/lessons/expansion-bridges.json:80-90`). A miss is shown separately. The first use of `every` in the worked answer checks only the absence of a new `line` field. Its stated caveat is correct, yet changing an existing quantity would still pass this check.
- **Change and acceptance** Require a no-match lookup and a mutation that preserves the total. The submission must report no match without a property access error, detect changed source fields even when no line field was added, and reconcile accepted and rejected source positions after a reorder.
- **Evidence** `content/lessons/expansion-bridges.json:2-163`, `content/clinics/expansion-bridges.json:2-16`, `content/steps/02-language.json:242-285`, `content/fieldwork.json:38-68`, `content/drills/expansion-bridges.json:2-8`, `content/assessments/expansion-bridges.json:2-14`, `docs/curriculum/data/lessons.json:480-520`, `content/project-applications.json:50-54`, `content/lessons/expansion-bridges.json:121-124`, `projects/01/P-002/solution.mjs:50-56`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | UNVERIFIED |

<a name="lesson-011"></a>

### 011 · L-js-collections · مجموعهٔ یکتا و نگاشت کلید به مقدار

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#011--l-js-collections) · [P-010](PROJECTS_AND_LABS_AUDIT.md#p-010--bounded-breadth-first-atlas) · [Index](#find-a-lesson)

**PARTIAL · P2** Choose arrays for visits, sets for membership and maps for associated state while preserving the identity of source keys.

- **Entry and handoff** Requires `L-js-objects`. Object identity and ordered traversal support `L-async-budget` and `L-http-pages`. P-010 applies first discovery to queue membership and parent choice.
- **Observed** Deleting and reinserting a key changes its position. The examples keep counts through a separate membership change, distinguish absent keys from zero and preserve `07` beside `7`. The clinic exposes collisions in slash-joined keys. The worksheet asks for counts, last values and an object-identity comparison.
- **Gap and claim check** The project prompt asks which of two siblings first discovered a new child. The atlas instead links back to an existing first-level page. The queue correctly marks discovery on insertion and stores a parent on the item, but the supplied assertions cannot distinguish competing parents for a newly discovered second-level child.
- **Change and acceptance** Give both siblings a link to a fresh child and reverse their order in a second run. Each run must enqueue and request that child once, report the first sibling as its parent and count the later link as a duplicate.
- **Evidence** `content/lessons/js.json:728-829`, `content/clinics/js.json:62-76`, `content/steps/02-language.json:286-323`, `content/drills/01.json:261-267`, `content/assessments/start.json:54-66`, `docs/curriculum/data/lessons.json:521-564`, `content/prerequisites/start.json:89-100`, `content/project-applications.json:280-284`, `projects/01/P-010/solution.mjs:4-9`, `projects/01/P-010/solution.mjs:35-48`, `projects/01/P-010/acceptance.mjs:4-23`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-012"></a>

### 012 · L-js-text · خواندن متن و الگوی منظم در یک فیلد

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#012--l-js-text) · [P-006](PROJECTS_AND_LABS_AUDIT.md#p-006--persian-price-normalization) · [Index](#find-a-lesson)

**PARTIAL · P2** Validate an entire price field, convert a bounded set of digits and units, and retain raw text and rejection reasons.

- **Entry and handoff** Requires `L-js-values`, `L-js-records`. String and array work carries into `L-js-json`, `L-ts-foundation` and `L-time-basics`. P-006 uses a different price contract, including Arabic digits and optional toman labels.
- **Observed** Separate checks for grouping and unit precede conversion. Repeated global-regex probes expose state carried between calls. Changing the exercise to weight labels tests zero, malformed separators and duplicate observations under reversed input order.
- **Gap and claim check** The outer-whitespace invariant is too broad. The 60-code-unit raw limit applies before trimming, so padding can turn a valid field into an input error (`content/lessons/expansion-bridges.json:244-254`, `content/lessons/expansion-bridges.json:266-273`). A learner also needs to reconcile the contract switch in P-006, which rejects a rial label the lesson accepts.
- **Change and acceptance** Qualify the invariant and require a two-contract prediction table. A padded valid price of length 60 must retain raw text and value. One more space must trigger the lesson’s input error. Test both units together, zero and a malformed group against each stated contract.
- **Evidence** `content/lessons/expansion-bridges.json:164-316`, `content/clinics/expansion-bridges.json:17-31`, `content/steps/02-language.json:324-361`, `content/drills/expansion-bridges.json:9-15`, `content/assessments/expansion-bridges.json:15-27`, `docs/curriculum/data/lessons.json:565-605`, `content/project-applications.json:170-174`, `projects/01/P-006/solution.mjs:10-18`, `projects/01/P-006/acceptance.mjs:4-16`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PARTIAL | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-013"></a>

### 013 · L-js-modules · ماژول و مدیریت خطا

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#013--l-js-modules) · [P-009](PROJECTS_AND_LABS_AUDIT.md#p-009--reservoir-http-pipeline) · [Index](#find-a-lesson)

**PARTIAL · P1** Separate parsing, formatting and policy across ES modules. Preserve a row number and a typed cause while allowing unexpected errors to escape.

- **Entry and handoff** Requires `L-js-functions`, `L-js-objects`. Function returns and object identity support both the import exercise and `L-js-json`. P-009 asks for discrete client, parser and publication modules.
- **Observed** The two registered examples contrast malformed JSON, a bad field and zero. The three-file walkthrough separates link failure from per-row recovery. The clinic traces a return masked by `finally`, and the worksheets test aliases and original error identity.
- **Gap and claim check** The principal three-file exercise is printed for manual execution (`content/lessons/js.json:852-871`). Its end-to-end run is unverified here. P-009 exports separable functions in one file, returns null for a bad schema and records a path. Its no-call test injects an HTTP error. It does not establish the three-module, source-number and cause requirements for a malformed document.
- **Change and acceptance** Check an independently assembled three-file submission. Importing helpers must be silent, a wrong named import must fail before the loop, a bad second row must retain line and cause without publication, and a formatter defect must abort without increasing the rejected-row count.
- **Evidence** `content/lessons/js.json:830-924`, `content/clinics/js.json:77-91`, `content/steps/02-language.json:362-393`, `content/drills/01.json:268-281`, `content/assessments/js.json:197-222`, `docs/curriculum/data/lessons.json:606-650`, `content/prerequisites/start.json:101-126`, `content/project-applications.json:235-239`, `projects/01/P-009/solution.mjs:15-57`, `projects/01/P-009/acceptance.mjs:13-18`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-014"></a>

### 014 · L-js-json · از متن JSON تا آزمون قرارداد داده

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#014--l-js-json) · [P-004](PROJECTS_AND_LABS_AUDIT.md#p-004--air-sensor-api-boundaries) · [Index](#find-a-lesson)

**PARTIAL · P1** Separate JSON syntax, shape, precision and round-trip loss. Build strict assertions from an independently specified result.

- **Entry and handoff** Requires `L-js-modules`, `L-js-text`. Exception handling and field grammar support `L-js-iteration`, `L-ts-validation` and `L-node-io`. P-004 asks for a zero-prefixed identifier to survive storage and retrieval.
- **Observed** The lesson demonstrates adjacent unsafe integers collapsing, a duplicate member disappearing, and array positions surviving as null. The clinic exposes an expected value generated by the function under test. The worksheet requires a failed order comparison even when both names remain present.
- **Gap and claim check** The lesson’s warning that a parsed object cannot attest to unique source keys is well supported. The unresolved boundary is the transfer exercise. P-004 accepts only three uppercase station letters and projects a fixed set of fields, with no independent textual identifier or storage round trip. Replacing the station with digits or adding a field cannot satisfy that prompt unchanged.
- **Change and acceptance** Specify an explicit contract extension and test its saved output. A quoted `0009` must survive reopening as text. Numeric `9` must fail schema validation and an unfinished object must fail syntax. Reversing two valid records must fail a separate order check.
- **Evidence** `content/lessons/expansion-bridges.json:317-467`, `content/clinics/expansion-bridges.json:32-46`, `content/steps/02-language.json:394-431`, `content/drills/expansion-bridges.json:16-22`, `content/assessments/expansion-bridges.json:28-40`, `docs/curriculum/data/lessons.json:651-691`, `content/project-applications.json:115-119`, `projects/01/P-004/solution.mjs:19-37`, `projects/01/P-004/acceptance.mjs:4-16`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-015"></a>

### 015 · L-node-packages · بسته‌ها و نصب بازتولیدپذیر

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#015--l-node-packages) · [P-009](PROJECTS_AND_LABS_AUDIT.md#p-009--reservoir-http-pipeline) · [Index](#find-a-lesson)

**PARTIAL · P1** Use a local package manifest, exact dependency choices, a lockfile, npm scripts, CLI arguments and a small Git history to reproduce a decimal report.

- **Entry and handoff** Requires `L-workbench`, `L-js-modules`. Working-directory and ES module skills support `L-html-basics` and `L-pw-lifecycle`. P-009 asks for observed runtime and test dependencies versus locked versions.
- **Observed** The learner gets an isolated directory, a warning about install scripts, an intentional lock disagreement and a recovery path. The clinic contrasts omitted development packages with an explicit inclusion. The worksheets catch transitive version drift and test argument forwarding with a fixed script.
- **Gap and claim check** Three registered examples cover arithmetic, simulated version equality and the default CLI branch. The actual clean install, decimal import and local compiler provenance are unverified. The arithmetic package is separate from this repository’s dependency list. Seeing the expected compiler version in a shell does not identify which executable provided it.
- **Change and acceptance** Keep the network requirement explicit. Require an isolated, approved reconstruction record with tool versions, resolved local compiler path, lock comparison and observed `4.00`. A mismatched lock must fail clean installation. A runtime-only copy must produce the report and expose absence of the local development compiler.
- **Evidence** `content/lessons/js.json:925-1047`, `content/clinics/js.json:92-106`, `content/steps/02-language.json:432-469`, `content/drills/01.json:282-295`, `content/assessments/js.json:223-248`, `docs/curriculum/data/lessons.json:692-736`, `content/prerequisites/node-crawl.json:2-21`, `content/project-applications.json:240-244`, `content/lessons/js.json:941-968`, `package.json:36-57`, `projects/01/P-009/solution.mjs:1-5`, `projects/01/P-009/acceptance.mjs:1-3`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-016"></a>

### 016 · L-js-iteration · تکرارگر و تولیدکننده

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#016--l-js-iteration) · [P-005](PROJECTS_AND_LABS_AUDIT.md#p-005--flight-pagination-and-progress) · [Index](#find-a-lesson)

**PARTIAL · P1** Distinguish a reusable iterable from a consumed iterator. Trace `next`, `done`, generator suspension, early return and cleanup on local pages.

- **Entry and handoff** Requires `L-js-modules`, `L-js-control-flow`, `L-js-json`. Loops, JSON and `finally` suffice for this synchronous task. `L-async-budget` recommends it and `L-node-io` later uses asynchronous iteration. P-005 introduces a request boundary.
- **Observed** A malformed third page detects unwanted eager parsing. The text correctly limits the savings to work on already resident strings. The clinic compares closing a generator with continuing an array iterator. The worksheet checks that a decline stops reading before the next count.
- **Gap and claim check** P-005 asks for two pages of three rows and one page request before stopping. Its supplied paginator is asynchronous, rejects more than two items per page and accumulates all rows. The transfer needs both a different fixture and a bridge from local `yield` to awaiting a page. Neither assumption follows from the synchronous example.
- **Change and acceptance** Separate the synchronous page-opener exercise from the later asynchronous variant. Use a declared page size and compare a two-row prefix with a full run. Require matching first rows, one versus two page requests, a single cleanup per started iterator and no request after early exit.
- **Evidence** `content/lessons/js.json:1048-1149`, `content/clinics/js.json:107-121`, `content/steps/02-language.json:470-513`, `content/drills/01.json:296-302`, `content/assessments/js.json:249-261`, `docs/curriculum/data/lessons.json:737-785`, `content/prerequisites/start.json:127-152`, `content/project-applications.json:130-134`, `docs/curriculum/data/lessons.json:1021-1070`, `content/lessons/node.json:118-128`, `projects/01/P-005/solution.mjs:8-19`, `projects/01/P-005/solution.mjs:22-54`, `projects/01/P-005/acceptance.mjs:4-16`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | UNVERIFIED |

<a name="lesson-017"></a>

### 017 · L-js-runtime · حافظه و مدل اجرای زبان

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#017--l-js-runtime) · [P-017](PROJECTS_AND_LABS_AUDIT.md#p-017--browser-recovery-and-attempt-accounting) · [Index](#find-a-lesson)

**PARTIAL · P2** Read a Node stack trace, map reachability through aliases and closures, release listeners, and distinguish a captured value from a method receiver.

- **Entry and handoff** Requires `L-js-functions`, `L-js-modules`, `L-js-collections`. Callback identity and collection membership both matter here. The event-loop introduction prepares `L-async-promise` and `L-browser-render`. P-017 asks for four page lifecycles against a shared observer.
- **Observed** A distinct function with the same name fails to unregister the original listener. Repeated open and close cycles return to baseline. The lesson explicitly limits stack parsing to the example environment and avoids claiming an exact collection time. The worksheets test shared arrays, cycles, cancellation and detached methods.
- **Gap and claim check** A zero context count in P-017 is useful cleanup evidence. A callback retained by a separate shared observer could survive that check. The clinic tests microtask order, while the runtime-behavior drill tests short-circuiting. Neither supplies the requested listener trace across actual page failures.
- **Change and acceptance** Instrument one shared observer through four closes including a lost page. Record baseline and final listener counts, calls after closing and remaining references. A control that omits one removal must leave one extra callback. Releasing it must restore baseline without a claim about collection timing.
- **Evidence** `content/lessons/js.json:1150-1262`, `content/clinics/js.json:122-136`, `content/steps/02-language.json:514-551`, `content/drills/01.json:303-330`, `content/assessments/js.json:262-313`, `docs/curriculum/data/lessons.json:786-837`, `content/prerequisites/start.json:153-187`, `content/project-applications.json:470-474`, `content/lessons/js.json:1158-1164`, `projects/11/P-017.mjs:15-36`, `projects/11/P-017.mjs:70-84`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-018"></a>

### 018 · L-async-promise · از callback تا Promise

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#018--l-async-promise) · [P-010](PROJECTS_AND_LABS_AUDIT.md#p-010--bounded-breadth-first-atlas) · [Index](#find-a-lesson)

**PARTIAL · P1** Adapt a multi-message callback to a single result, follow adoption and rejection through a chain, and recover only at the intended stage.

- **Entry and handoff** Requires `L-js-runtime`, `L-js-records`. Callback and microtask reasoning feeds `L-async-composition` and `L-async-order`. P-010 awaits a request and distinguishes failure from an empty page.
- **Observed** Two actual callbacks produce one outcome. The adoption worksheet tests delegated failure and zero. A second worksheet checks mutation after completion. The clinic catches a validated branch that failed to control a sibling save. The last example reuses one error object across two stages to expose an overly broad catch.
- **Gap and claim check** The `titleOf` example returns bare strings for successful titles and for two failure states (`content/lessons/async-ts.json:32-38`). A legitimate title of `متن ناقص` is indistinguishable downstream from malformed JSON. The Persian callback label can also suggest recursion, though the drill correctly disambiguates it.
- **Change and acceptance** Clarify the label and require distinct result states. Submit a literal title matching each error phrase, malformed text, missing title and a reader-thrown `SyntaxError`. The first two must remain publishable titles. The last must propagate by identity, with no successful empty result or duplicate save.
- **Evidence** `content/lessons/async-ts.json:2-61`, `content/clinics/async-ts.json:2-16`, `content/steps/02-language.json:552-589`, `content/drills/02.json:2-29`, `content/assessments/async.json:2-53`, `docs/curriculum/data/lessons.json:838-884`, `content/prerequisites/async-types.json:2-22`, `content/project-applications.json:285-289`, `docs/curriculum/data/concepts.json:1580-1609`, `projects/01/P-010/solution.mjs:20-35`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PASS | UNVERIFIED |

<a name="lesson-019"></a>

### 019 · L-async-composition · ترکیب نتیجه‌های ناهمگام

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#019--l-async-composition) · [P-010](PROJECTS_AND_LABS_AUDIT.md#p-010--bounded-breadth-first-atlas) · [Index](#find-a-lesson)

**PARTIAL · P1** Choose `all`, `allSettled`, `race` or `any` from the delivery contract, distinguish input order from completion and track work left running.

- **Entry and handoff** Requires `L-async-promise`, `L-js-records`. The examples rely on Promise chaining and array positions. `L-async-cancel` and `L-frontier-recovery` depend on accounting for the remaining work. P-010 asks for two siblings to run concurrently.
- **Observed** Controlled resolvers avoid clock races. The text addresses empty inputs and validates before first success. Reracing settled reports changes the winner with array order. The clinic preserves nested groups, and the race worksheet explicitly stages the second response after the next observer is ready.
- **Gap and claim check** The four-way display waits for the combined report, so its print order cannot prove when each decision was available. The step warns about this. P-010 then awaits a single request before examining the next queued path, leaving the concurrent sibling and partial-success claim unchecked.
- **Change and acceptance** Use two manually released sibling requests and record each start, completion and aggregate decision separately. Both must start before either ends. Release the second first, then fail the first. Preserve the second under its actual parent, account for the failure and distinguish early notification from the final report.
- **Evidence** `content/lessons/async-ts.json:62-121`, `content/clinics/async-ts.json:17-31`, `content/steps/02-language.json:590-627`, `content/drills/02.json:30-57`, `content/assessments/async.json:54-105`, `docs/curriculum/data/lessons.json:885-931`, `content/prerequisites/async-types.json:23-58`, `content/project-applications.json:290-294`, `content/lessons/async-ts.json:70-84`, `content/steps/02-language.json:597-602`, `projects/01/P-010/solution.mjs:20-48`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-020"></a>

### 020 · L-async-order · ترتیب صف‌ها و انتشار خطا

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#020--l-async-order) · [P-011](PROJECTS_AND_LABS_AUDIT.md#p-011--deadline-and-retry-engine) · [Index](#find-a-lesson)

**PARTIAL · P2** Predict reactions as they become ready, trace rejected chains through cleanup and locate a lost update across an `await`.

- **Entry and handoff** Requires `L-async-promise`. The core uses `L-async-promise`. The clinic presumes `Promise.all` from recommended `L-async-composition`. Leads to `L-node-runtime`, `L-async-cancel` and the P-011 timeout scenario.
- **Observed** The nested microtask and timer trace is precise. The lesson correctly avoids an unconditional timer-versus-immediate ordering. Reversing two arrivals reveals why preserving both appends still permits the wrong order. The worksheet makes cleanup replace an earlier rejection, and the clinic tests a shrinking quota.
- **Gap and claim check** The worked recovery and its step deliberately print zero after either a parse error or failed cleanup (`content/lessons/async-ts.json:148-154`, `content/steps/02-language.json:641-646`). That trace is correct, but there is no consumer check distinguishing those states from a legitimate empty result. P-011 uses a virtual schedule and cannot establish host timer timing.
- **Change and acceptance** Require three traces for a valid empty array, invalid JSON and a cleanup error after parse failure. Only the first may publish a successful zero. Report both causes in the third case and assert dependencies without fixing unrelated timer order.
- **Evidence** `content/lessons/async-ts.json:122-181`, `content/clinics/async-ts.json:32-46`, `content/steps/02-language.json:628-665`, `content/drills/02.json:58-78`, `content/assessments/async.json:106-144`, `docs/curriculum/data/lessons.json:932-974`, `content/prerequisites/async-types.json:59-86`, `content/project-applications.json:310-314`, `projects/11/P-011.mjs:45-77`, `projects/11/P-011.mjs:80-94`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-021"></a>

### 021 · L-async-cancel · لغو و مهلت زمانی

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#021--l-async-cancel) · [P-011](PROJECTS_AND_LABS_AUDIT.md#p-011--deadline-and-retry-engine) · [Index](#find-a-lesson)

**PARTIAL · P1** Propagate cancellation through timers and listeners, distinguish pre-abort from later notification, and check permission to publish after a wait.

- **Entry and handoff** Requires `L-async-composition`, `L-async-order`. Promise competition and queue order underpin `L-time-basics`, `L-http-client` and `L-pw-lifecycle`. P-011 asks for cancellation at tick six before a response at nine, with no further attempt.
- **Observed** `readRow` handles pre-abort and removes its listener on success. A shared and a private signal prevent stale publication. The clinic checks pre-aborted input order. The worksheet explicitly rejects results at the deadline even when the timer callback runs late.
- **Gap and claim check** The example timer is correctly described as cooperative. The stricter delivery check remains a paper rule (`content/lessons/async-ts.json:208-218`). P-011 creates a controller per attempt, retries timeouts and accepts a winning 200 without a fresh deadline comparison. It has no caller stop input. Its scheduled timeout cannot serve as evidence of user cancellation.
- **Change and acceptance** Exercise the project with a caller stop at six and a scheduled reply at nine. Assert one cancellation, no later attempt, publication or live timer. Delay a separate deadline callback to 53 and check that only a reply reviewed before 50 can publish.
- **Evidence** `content/lessons/async-ts.json:182-241`, `content/clinics/async-ts.json:47-61`, `content/steps/02-language.json:666-697`, `content/drills/02.json:79-99`, `content/assessments/async.json:145-183`, `docs/curriculum/data/lessons.json:975-1020`, `content/prerequisites/async-types.json:87-119`, `content/project-applications.json:315-319`, `projects/11/P-011.mjs:7-42`, `projects/11/P-011.mjs:58-77`, `projects/11/P-011.mjs:80-94`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-022"></a>

### 022 · L-async-budget · هم‌زمانی محدود و فشار برگشتی

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#022--l-async-budget) · [P-011](PROJECTS_AND_LABS_AUDIT.md#p-011--deadline-and-retry-engine) · [Index](#find-a-lesson)

**PARTIAL · P1** Bound work before starting it, measure active keys and ready rows, and distinguish stream backpressure from a hard byte budget held until acknowledgment.

- **Entry and handoff** Requires `L-async-cancel`, `L-js-collections`. Uses cancellation, sets and maps. Iterators are recommended for a rolling pool. This feeds `L-node-io` and `L-crawlee-policy`. P-011 asks for a separate timeline of two execution slots.
- **Observed** The registered hundred-row batch tracks peaks and cleans counts in `finally`. The clinic shows why resending an accepted chunk duplicates bytes. The fieldwork adds inter-start spacing. The capacity worksheet counts the chunk still being written and rejects an oversized arrival.
- **Gap and claim check** The registered loop counts every rejected task as a bad label (`content/lessons/async-ts.json:261-267`). In the suggested invariant exercise, an accounting defect could follow the same branch. The answer asks for separate reporting but supplies no failing check. The P-011 retry loop runs one attempt at a time, so it cannot validate the two-slot timeline.
- **Change and acceptance** Inject a known bad label, an accounting mismatch and a delayed writer separately. Only the first may increase the ordinary reject count. The mismatch must fail the run. Track pending bytes through acknowledgment, reconcile all IDs and return active counts to zero in every terminal path.
- **Evidence** `content/lessons/async-ts.json:242-298`, `content/clinics/async-ts.json:62-76`, `content/steps/02-language.json:698-735`, `content/fieldwork.json:69-94`, `content/drills/02.json:100-134`, `content/assessments/async.json:184-248`, `docs/curriculum/data/lessons.json:1021-1070`, `content/prerequisites/async-types.json:120-153`, `content/project-applications.json:305-309`, `projects/11/P-011.mjs:13-42`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PARTIAL | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-023"></a>

### 023 · L-ts-foundation · مدل نوع و استنتاج

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#023--l-ts-foundation) · [P-004](PROJECTS_AND_LABS_AUDIT.md#p-004--air-sensor-api-boundaries) · [Index](#find-a-lesson)

**PARTIAL · P1** Infer types, compare structural assignment and excess-property checks, and narrow unions without turning a type annotation into a data conversion.

- **Entry and handoff** Requires `L-js-values`, `L-js-functions`, `L-js-objects`, `L-js-text`. The text also assumes an installed checkout for `ts-lab/single`. Modules and packages are recommended. `L-ts-generics` and `L-ts-boundary` extend these contracts. P-004 asks for a typed success and rejection pair.
- **Observed** The same object keeps its shelf key behind a narrower view. The heading example preserves an empty string, zero and absence. The clinic explains mutable literal widening. Worksheets require negative assignments, emitted JavaScript and a direct-run comparison.
- **Gap and claim check** The setup illustrates an exact Node patch while the manifest allows a range. The local strict configuration omits the repository’s `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`. The registered type check compiles successful generated files. It does not establish the advertised diagnostics on the edited student variants or type safety of the JavaScript P-004 implementation.
- **Change and acceptance** State both configuration profiles and record actual tool versions. Under the stated local profile, require a successful typed measurement, a reported diagnostic for unconditional value access on the failure branch, and runtime evidence that legitimate zero and rejection remain distinct.
- **Evidence** `content/lessons/async-ts.json:299-362`, `content/clinics/async-ts.json:77-91`, `content/steps/02-language.json:736-773`, `content/drills/02.json:135-169`, `content/assessments/typescript.json:2-66`, `docs/curriculum/data/lessons.json:1071-1131`, `content/prerequisites/async-types.json:154-203`, `content/project-applications.json:110-114`, `content/lessons/async-ts.json:303-306`, `package.json:36-46`, `tsconfig.json:8-18`, `scripts/check-example-types.mjs:6-18`, `projects/01/P-004/solution.mjs:10-25`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PARTIAL | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-024"></a>

### 024 · L-ts-generics · عمومیت و محدودیت نوع

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#024--l-ts-generics) · [P-006](PROJECTS_AND_LABS_AUDIT.md#p-006--persian-price-normalization) · [Index](#find-a-lesson)

**PARTIAL · P1** Preserve types across projections, constrain keys and derive updates and field formatters from a model. The lesson also teaches distributive conditional types.

- **Entry and handoff** Requires `L-ts-foundation`. The examples additionally use Map membership and duplicate detection. `L-ts-toolchain` cites utility types as the next concrete dependency. P-006 asks for a generic wrapper that retains raw input.
- **Observed** A duplicate textual ID passes the type constraint and fails at runtime. The update example selects editable fields explicitly. The clinic connects each column name to its own value type and separately checks length. A worksheet tests a read-only alias against mutation through its original.
- **Gap and claim check** The conditional editor and stamp exercises teach valid type relationships. Their status as core preparation is weakly supported. The next dependency names `C-ts-generics-396` and the project wrapper needs a constraint, while P-006 itself is JavaScript. There is no comparable extraction decision requiring distributive type authoring here.
- **Change and acceptance** Gate on a typed projection over two differently shaped source rows. Require exact field types, a compile failure for a missing raw field, and a runtime duplicate test. Make conditional authoring an extension unless a second real consumer demonstrably benefits from the derived contract.
- **Evidence** `content/lessons/async-ts.json:363-428`, `content/clinics/async-ts.json:92-106`, `content/steps/02-language.json:774-817`, `content/drills/02.json:170-204`, `content/assessments/typescript.json:67-131`, `docs/curriculum/data/lessons.json:1132-1177`, `content/prerequisites/async-types.json:204-237`, `content/project-applications.json:160-164`, `content/lessons/async-ts.json:392-409`, `content/prerequisites/async-types.json:275-281`, `projects/01/P-006/solution.mjs:21-33`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PARTIAL | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | UNVERIFIED |

<a name="lesson-025"></a>

### 025 · L-ts-boundary · مرز ناشناخته، guards و overload

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#025--l-ts-boundary) · [P-006](PROJECTS_AND_LABS_AUDIT.md#p-006--persian-price-normalization) · [Index](#find-a-lesson)

**PARTIAL · P1** Guard unknown values, discriminate outcomes, check exhaustiveness, reason about overloads and preserve historical values despite mutable aliases.

- **Entry and handoff** Requires `L-ts-foundation`. The boundary depends on narrowing and structural typing. `L-ts-toolchain` and `L-ts-validation` use these distinctions. P-006 proposes a fourth case as a check on the completeness of a typed cleaner.
- **Observed** The clinic tests an unsound false branch in a predicate. An assertion leaves a numeric string unchanged. The worksheets contrast unchecked property access with `unknown` and exercise the exhaustiveness guard from JavaScript. Sorting a copied array still exposes changes to shared row objects.
- **Gap and claim check** `accept` checks that kilograms are positive and finite, then the consumer multiplies by 1,000 (`content/lessons/async-ts.json:437-443`). The additional probe in evidence record M07b supplied finite `1e308` and observed `ok Infinity`. A check at input alone cannot guarantee a finite converted measurement. The alias exercise correctly acknowledges the risk of retaining a mutable input.
- **Change and acceptance** Define the output range and require a separate rejection for an unrepresentable conversion. Exercise ordinary, zero, textual and finite-overflow weights. Adding the new state must first break the exhaustive switch, then produce a distinct rejection without a published nonfinite value.
- **Evidence** `content/lessons/async-ts.json:429-495`, `content/clinics/async-ts.json:107-121`, `content/steps/02-language.json:818-861`, `content/drills/02.json:205-253`, `content/assessments/typescript.json:132-222`, `docs/curriculum/data/lessons.json:1178-1225`, `content/prerequisites/async-types.json:238-271`, `content/project-applications.json:165-169`, `projects/01/P-006/solution.mjs:10-33`, `projects/01/P-006/acceptance.mjs:11-16`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PARTIAL | PARTIAL | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-026"></a>

### 026 · L-ts-toolchain · پیکربندی strict و ماژول‌ها

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#026--l-ts-toolchain) · [P-009](PROJECTS_AND_LABS_AUDIT.md#p-009--reservoir-http-pipeline) · [Index](#find-a-lesson)

**PARTIAL · P1** Build an ESM inventory module, read its declarations, isolate resolution, static and runtime failures, and compare compiler strictness and update contracts.

- **Entry and handoff** Requires `L-ts-generics`, `L-ts-boundary`. The first lab assumes `ts-lab/single`, local compiler paths and package-script skills from earlier units. `L-ts-validation` follows. P-009 proposes a TypeScript variant of its JavaScript parser.
- **Observed** The walkthrough separates stale output, a missing import, a mismatched field and a missing runtime file. The clinic distinguishes omission, undefined and explicit clearing. The tiles worksheet tests an output tree missing one JavaScript file. The function-variance task demonstrates a real runtime consequence of a permissible method assignment.
- **Gap and claim check** The first two drills switch to a CommonJS environment. The text explains the distinction, but the supplied local setup is ESM and the drills assume a compatible build. A learner copying the drills’ extensionless imports into the stock lab would change the resolution rules. Three registered standalone examples cannot verify the multi-file build or negative diagnostics.
- **Change and acceptance** Keep the CommonJS comparison explicitly separate. Require a clean ESM submission with the effective configuration, emitted module and declaration inventory, and a typed lookup that distinguishes zero from absence. A missing runtime module must fail loading after a successful source check. Reject evidence from an old build.
- **Evidence** `content/lessons/async-ts.json:496-568`, `content/clinics/async-ts.json:122-136`, `content/steps/02-language.json:862-905`, `content/drills/02.json:254-288`, `content/assessments/typescript.json:223-287`, `docs/curriculum/data/lessons.json:1226-1276`, `content/prerequisites/async-types.json:272-297`, `content/project-applications.json:255-259`, `content/lessons/async-ts.json:504-523`, `scripts/check-example-types.mjs:6-18`, `projects/01/P-009/solution.mjs:26-32`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PARTIAL | PARTIAL | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-027"></a>

### 027 · L-ts-validation · اعتبارسنجی زمان اجرا و Zod

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#027--l-ts-validation) · [P-006](PROJECTS_AND_LABS_AUDIT.md#p-006--persian-price-normalization) · [Index](#find-a-lesson)

**PARTIAL · P2** Enforce a Zod 4.6.7 schema at a data boundary, interpret issue paths and decide whether row validity permits publication of an entire batch.

- **Entry and handoff** Requires `L-ts-toolchain`, `L-js-json`, `L-ts-boundary`. Builds on parsing, narrowing and compiler setup. `L-http-api` and `L-cheerio-select` consume this boundary. P-006 separates numeric validation from converting source text.
- **Observed** A typed assignment still concatenates a numeric string. Strict and stripping schemas are compared explicitly. The clinic tests exact true and false spellings. Fieldwork requires separating syntax failures from contract failures, and the batch worksheet rejects duplicate identifiers even after every individual row qualifies.
- **Gap and claim check** The invoice example states a safe-total assumption (`content/lessons/async-ts.json:602-608`). Its row checks cannot ensure the assumption holds after summing or multiplication. The project checks the range of each amount only. The wording about nonfinite values should also separate invalid JSON literals from a syntactically valid exponent outside the destination number range.
- **Change and acceptance** Add a source-text overflow control and a batch of individually safe integers whose sum exceeds the safe range. Require a numeric-range rejection after parsing the former, a distinct total failure for the latter, no invoice for either and ordinary acceptance of a zero price.
- **Evidence** `content/lessons/async-ts.json:569-631`, `content/clinics/async-ts.json:137-151`, `content/steps/02-language.json:906-949`, `content/fieldwork.json:95-129`, `content/drills/02.json:289-302`, `content/assessments/typescript.json:288-313`, `docs/curriculum/data/lessons.json:1277-1326`, `content/prerequisites/async-types.json:298-331`, `content/project-applications.json:150-154`, `content/lessons/async-ts.json:584-590`, `package.json:48-56`, `projects/01/P-006/solution.mjs:10-18`, `projects/01/P-006/acceptance.mjs:11-16`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | UNVERIFIED |

<a name="lesson-028"></a>

### 028 · L-node-runtime · V8، libuv و زمان‌بندی Node

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#028--l-node-runtime) · [P-013](PROJECTS_AND_LABS_AUDIT.md#p-013--inventory-snapshot-and-resume) · [Index](#find-a-lesson)

**PARTIAL · P2** Trace synchronous work, file callbacks, Promise jobs, Node scheduling, cached module identity and a CommonJS cycle.

- **Entry and handoff** Requires `L-async-order`. Uses the difference between issuing work and running its continuation. `L-node-io` and `L-node-workers` need that distinction. P-013 asks how yielding during computation changes the wait for unrelated work.
- **Observed** The callback trace confines the immediate versus timer claim to I/O and qualifies top-level ESM scheduling. The exercise compares equal sums with two different yields. The clinic explains why two one-shot listeners can consume the same event. A cycle worksheet tests which export is ready when a dependency reads it.
- **Gap and claim check** The V8 drill can be answered using string coercion alone. For the latency claim, P-013 already awaits a commit after each synchronous extraction. Its recovery assertions cannot separate pauses due to those writes from deliberate CPU yields. Neither a callback timestamp nor a single run establishes when I/O completed.
- **Change and acceptance** Supply the same immutable pages and checkpoint schedule to both variants. Require equal ordered rows and totals, a trace of when the independent observer ran, and several latency observations. Reject a universal timer-order claim inferred from the sample.
- **Evidence** `content/lessons/node.json:2-70`, `content/clinics/node.json:2-16`, `content/steps/03-runtime-web.json:2-39`, `content/drills/03.json:2-43`, `content/assessments/node.json:2-79`, `docs/curriculum/data/lessons.json:1327-1372`, `content/prerequisites/node-crawl.json:22-48`, `content/project-applications.json:380-384`, `content/lessons/node.json:25-31`, `projects/11/P-013.mjs:13-48`, `projects/11/P-013.mjs:51-70`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PARTIAL | PASS | PARTIAL | PASS | PARTIAL | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-029"></a>

### 029 · L-node-io · فایل، Buffer و جریان

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#029--l-node-io) · [P-007](PROJECTS_AND_LABS_AUDIT.md#p-007--three-shipment-exports) · [Index](#find-a-lesson)

**PARTIAL · P1** Decode split UTF-8, frame NDJSON, bound records, respect backpressure, observe finalization and close a file even on failure.

- **Entry and handoff** Requires `L-node-runtime`, `L-async-budget`, `L-js-json`. Combines scheduling, memory budgets and per-record JSON parsing. `L-http-body` reuses streaming limits. P-007 changes the completion rule for a shipment to an explicit LF.
- **Observed** The split Persian letter and the three-byte file reader expose separate character and record boundaries. The clinic contrasts stale bytes in a reused buffer with prompt copies. Fieldwork checks an incomplete final character. The file worksheet requires an exact inclusive range and close before return. The sink fails after an earlier write has already taken effect.
- **Gap and claim check** The lesson explicitly limits the 8,192-character guard to unfinished tails. It can miss a large complete line. The small file reader accepts a final row at EOF, while P-007 holds it until LF. The project splits a complete string, so its passing round trip cannot verify chunk-independent bounds, memory use or recovery after a partial write.
- **Change and acceptance** Require both end policies on the same UTF-8 bytes at limit minus one, limit and limit plus one. Vary chunks between one byte and the whole input. Require identical decisions within each policy, no over-limit delivery, no repeated writes after drain and a closed handle on sink failure.
- **Evidence** `content/lessons/node.json:71-141`, `content/clinics/node.json:17-31`, `content/steps/03-runtime-web.json:40-83`, `content/fieldwork.json:130-160`, `content/drills/03.json:44-64`, `content/assessments/node.json:80-118`, `docs/curriculum/data/lessons.json:1373-1423`, `content/prerequisites/node-crawl.json:49-74`, `content/project-applications.json:190-194`, `content/lessons/node.json:93-99`, `content/lessons/node.json:114-117`, `projects/01/P-007/solution.mjs:12-31`, `projects/01/P-007/acceptance.mjs:10-17`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-030"></a>

### 030 · L-node-workers · پردازه و Worker Thread

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#030--l-node-workers) · [P-C](PROJECTS_AND_LABS_AUDIT.md#p-c--distributed-ready-crawling-platform) · [Index](#find-a-lesson)

**PARTIAL · P1** Choose bounded I/O, worker threads or a child process. Track byte ownership, result validation, stream closure and worker exit.

- **Entry and handoff** Requires `L-node-runtime`, `L-async-budget`, `L-node-io`, `L-js-text`. Uses typed data, bounded memory, scheduling and text validation. `L-node-debug` and `L-distributed-lease` reuse attribution of work. P-C asks for a comparison of one process with two local executors.
- **Observed** The worker detaches its dedicated input, reports a histogram and also demonstrates failure before a message. The clinic contrasts a cloned Buffer with its received byte array. The transfer worksheet constrains the copy to four bytes, and the child-process worksheet budgets stdout and stderr independently.
- **Gap and claim check** The result check accepts a matching total even with a negative bucket. The prose gives this exact warning for the trusted five-byte sample. The larger gap is evidence of the comparison. P-C assigns worker names to a single local broker and advances a logical clock. It cannot establish the startup cost, message behavior or throughput of two real workers.
- **Change and acceptance** Have learners run the same local workload serially and through two actual workers. Reject a malformed histogram, duplicate reply or nonzero exit after a valid message. Require equal accepted output before comparing elapsed time including startup and transfer. Record the parent’s recovery input.
- **Evidence** `content/lessons/node.json:142-199`, `content/clinics/node.json:32-46`, `content/steps/03-runtime-web.json:84-121`, `content/drills/03.json:65-78`, `content/assessments/node.json:119-144`, `docs/curriculum/data/lessons.json:1424-1478`, `content/prerequisites/node-crawl.json:75-114`, `content/project-applications.json:730-734`, `content/lessons/node.json:154-160`, `projects/21/P-C.mjs:9-20`, `projects/21/P-C.mjs:32-46`, `projects/21/P-C.mjs:70-98`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PARTIAL | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-031"></a>

### 031 · L-node-lifecycle · پیکربندی و خاموشی امن

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#031--l-node-lifecycle) · [P-023](PROJECTS_AND_LABS_AUDIT.md#p-023--ledger-before-cursor) · [Index](#find-a-lesson)

**PARTIAL · P1** Validate process configuration, request a graceful stop during a write, close resources and recover only committed contiguous journal entries.

- **Entry and handoff** Requires `L-node-io`, `L-async-cancel`, `L-js-text`. Extends cancellation, handle ownership and text contracts. `L-frontier-recovery` and `L-ops-deploy` depend on knowing the durable restart point. P-023 asks for graceful and abrupt paths.
- **Observed** A duplicate SIGINT during append leaves the previous confirmation visible until the promise settles. The lesson marks the event as simulated and qualifies power-loss guarantees. The clinic exposes repeated beforeExit work. The signal worksheet tests two one-shot handlers entering cleanup, and the error worksheet preserves both a failed write and a failed close.
- **Gap and claim check** The rejected-write exercise replaces the write completely. The project throws only after ledger replacement, ahead of cursor advancement. Neither case demonstrates the project’s graceful stop while a write is unresolved. The distinction matters when a stop arrives and the outstanding operation later fails or never settles.
- **Change and acceptance** Gate a local write on a controllable promise and send both stop events. Require no new admission, exactly one cleanup attempt, a redacted report and restart from the last verified effect on success, failure and expiry of a bounded wait. Treat the unresolved effect as unknown pending verification.
- **Evidence** `content/lessons/node.json:200-257`, `content/clinics/node.json:47-61`, `content/steps/03-runtime-web.json:122-153`, `content/drills/03.json:79-106`, `content/assessments/node.json:145-196`, `docs/curriculum/data/lessons.json:1479-1530`, `content/prerequisites/node-crawl.json:115-147`, `content/project-applications.json:600-604`, `content/lessons/node.json:219-232`, `content/lessons/node.json:245-256`, `projects/21/P-023.mjs:49-79`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-032"></a>

### 032 · L-node-network · سرور و کلاینت محلی

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#032--l-node-network) · [P-022](PROJECTS_AND_LABS_AUDIT.md#p-022--per-source-scheduling) · [Index](#find-a-lesson)

**PARTIAL · P1** Use loopback TCP and HTTP to separate binding, framing, receipt, status, JSON syntax and application-level errors.

- **Entry and handoff** Requires `L-node-runtime`, `L-async-promise`, `L-node-io`. Builds on event handling, buffered reads and promise rejection. `L-net-transport` names the stages. P-022 asks when to release a slot after a timeout before the response or a close during receipt.
- **Observed** Real local listeners cover a missing terminator, an occupied port and four distinct HTTP results. The exercise separates a zero sum from negative stock and an unterminated zero. The clinic counts UTF-8 bytes including CRLF. The socket worksheet requires one terminal result across several event sequences.
- **Gap and claim check** The text warns that the sample assumes a Content-Type and that an interrupted read can throw before the completeness check. The runnable HTTP paths all end normally. P-022 models positive page durations and a rejected duration, with no distinction between a timeout and early body close. The interface-filtering drill alone gives little preparation for the socket worksheet.
- **Change and acceptance** Add controlled receiver failures before headers and during a body, plus a complete malformed JSON control. Require distinct labels, zero parser calls on incomplete responses, one result per attempt and proof of socket and listener release before the next job.
- **Evidence** `content/lessons/node.json:258-315`, `content/clinics/node.json:62-76`, `content/steps/03-runtime-web.json:154-191`, `content/drills/03.json:107-120`, `content/assessments/node.json:197-222`, `docs/curriculum/data/lessons.json:1531-1580`, `content/prerequisites/node-crawl.json:148-187`, `content/project-applications.json:580-584`, `content/lessons/node.json:277-283`, `content/lessons/node.json:291-298`, `projects/21/P-022.mjs:11-45`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PARTIAL | PASS | PASS | PASS | PARTIAL | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-033"></a>

### 033 · L-node-debug · اشکال‌زدایی و profiling

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#033--l-node-debug) · [P-017](PROJECTS_AND_LABS_AUDIT.md#p-017--browser-recovery-and-attempt-accounting) · [Index](#find-a-lesson)

**PARTIAL · P1** Find the first incorrect value, separate wall and CPU time, interpret a sampled profile and identify the retaining path of an old object.

- **Entry and handoff** Requires `L-node-io`, `L-node-workers`. Needs stream queues and workers to distinguish waiting from CPU work. `L-pw-debug` and `L-ops-performance` build on this. P-017 asks for phase timings around browser attempts.
- **Observed** A bad price identifies a concrete stack frame. Equal sums precede work comparisons. The clinic calculates CPU across cores, and the worksheet separates direct hits from child hits and finds an old object despite a stable count. The exercise requires comparable heap snapshots and a second run after the change.
- **Gap and claim check** The prose correctly allows a missed sample, yet the 180 ms profiler example requires the literal output `sampled true`. The runner compares normalized stdout. This is a reproducibility risk despite a passing run. P-017 saves a trace archive and checks its size and attempt outcomes. Those assertions do not check which phase was slow.
- **Change and acceptance** Make the deterministic sample tree carry the exact percentage checks. Treat a live miss as inconclusive and require a repeat with recorded workload. In P-017 delay only page creation and require per-phase evidence locating the delay while preserving accepted rows.
- **Evidence** `content/lessons/node.json:316-380`, `content/clinics/node.json:77-91`, `content/steps/03-runtime-web.json:192-229`, `content/drills/03.json:121-134`, `content/assessments/node.json:223-248`, `docs/curriculum/data/lessons.json:1581-1625`, `content/prerequisites/node-crawl.json:188-206`, `content/project-applications.json:465-469`, `content/lessons/node.json:342-352`, `scripts/build-reader.mjs:237-249`, `scripts/test-examples.mjs:8-25`, `projects/11/P-017.mjs:15-35`, `projects/11/P-017.mjs:56-81`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PARTIAL | PASS | PARTIAL | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-034"></a>

### 034 · L-net-transport · DNS، IP، TCP و TLS

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#034--l-net-transport) · [P-022](PROJECTS_AND_LABS_AUDIT.md#p-022--per-source-scheduling) · [Index](#find-a-lesson)

**PARTIAL · P2** Read offline evidence for name resolution, IP address families, TCP framing, certificate checks and the first HTTP response.

- **Entry and handoff** Requires `L-rights`, `L-node-network`. Carries forward the distinction between permission and technical reachability. `L-http-message` and `L-security-network` need it. P-022 compares a fresh connection with a ready one.
- **Observed** The worked trace leaves missing evidence unknown and stops on a trust failure. The DNS worksheet preserves a positive A record alongside absent AAAA data. The TLS worksheet tests both time endpoints and a missing chain result. The clinic uses overlapping attempts to expose errors in summing durations.
- **Gap and claim check** The classifier assumes every stage was required. Its null branch cannot represent the later numeric-address example where name lookup was unnecessary. The text also qualifies connection reuse. P-022 gives the student 16 versus 7 time units but its implementation accepts only a total duration. The phase-by-phase accounting is a paper model.
- **Change and acceptance** Add an explicit “not needed” state to the exercise. On a fresh name, a numeric destination and a reused connection, require different evidence for skipped and missing phases. A missing trust result must never produce success. Reconcile the two durations without inferring access permission.
- **Evidence** `content/lessons/http.json:2-49`, `content/clinics/http.json:2-16`, `content/steps/03-runtime-web.json:230-255`, `content/drills/03.json:135-162`, `content/assessments/http.json:2-53`, `docs/curriculum/data/lessons.json:1626-1672`, `content/prerequisites/http-ops.json:2-20`, `content/project-applications.json:575-579`, `content/lessons/http.json:22-36`, `projects/21/P-022.mjs:4-23`, `projects/21/P-022.mjs:25-36`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-035"></a>

### 035 · L-http-message · درخواست، پاسخ، method و header

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#035--l-http-message) · [P-004](PROJECTS_AND_LABS_AUDIT.md#p-004--air-sensor-api-boundaries) · [Index](#find-a-lesson)

**PARTIAL · P1** Annotate a request and response, distinguish methods, status and body, and explain why an HTTP 500 can arrive as a fulfilled response.

- **Entry and handoff** Requires `L-net-transport`. Uses the transport trace to locate the first available HTTP evidence. `L-http-session` and `L-http-representation` split identity from content. P-004 asks how to handle a 204 air-quality reading.
- **Observed** The seat-count example identifies both speakers, ten content bytes and the blank line. The exercise adds a bodyless 204. The clinic tests two partial ranges, and the worksheets distinguish an interim job receipt, HEAD metadata and repeated Allow lines. The text clearly discloses the constructed Response.
- **Gap and claim check** The key fetch claim is explained but the demo’s own async function creates the fulfilled promise. P-004 implements node:http and resolves after the body ends. It maps all request rejections to NETWORK and groups 204 with other non-200 cases. The existing tests cannot show what happens when fetch resolves and the body fails later.
- **Change and acceptance** Use a controlled local comparison with four observations. Record whether a response exists, its status and which operation fails for a pre-header close, 500, 204 and truncated 200. Require no JSON attempt for 204, no fabricated measurement, and separate receipt from consumption.
- **Evidence** `content/lessons/http.json:50-99`, `content/clinics/http.json:17-31`, `content/steps/03-runtime-web.json:256-281`, `content/drills/03.json:163-190`, `content/assessments/http.json:54-105`, `docs/curriculum/data/lessons.json:1673-1714`, `content/prerequisites/http-ops.json:21-33`, `content/project-applications.json:95-99`, `content/lessons/http.json:68-82`, `projects/01/http.mjs:17-33`, `projects/01/P-004/solution.mjs:10-21`, `projects/01/P-004/acceptance.mjs:4-16`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-036"></a>

### 036 · L-http-versions · نسخه‌های HTTP و مرز client

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#036--l-http-versions) · [P-022](PROJECTS_AND_LABS_AUDIT.md#p-022--per-source-scheduling) · [Index](#find-a-lesson)

**PARTIAL · P2** Reconstruct ordered HTTP/1.1 and interleaved HTTP/2 responses. Separate transport stalls, flow control and evidence of HTTP/3 negotiation.

- **Entry and handoff** Requires `L-http-message`. Uses message framing and response status. `L-capstone` recommends this lesson. A practical earlier handoff is `L-http-capacity`, where transport parallelism must respect a rate policy. P-022 asks learners to compare one and several streams.
- **Observed** The replay leaves a cut stream incomplete. A Persian byte example locates the next message. The clinic debits two flow-control windows. Separate worksheets test a 103 response, reused stream numbers across connections and the limits of an Alt-Svc advertisement as evidence. The lesson avoids inferring fetch capabilities from timing.
- **Gap and claim check** The replay key is adequate for its single connection. The two-connection correction remains on paper. P-022 has one slot per origin, and the suggested one-unit job with a five-unit gap gives the same starts under either concurrency model. It cannot reveal a learner who mistakes the start gap for an in-flight cap.
- **Change and acceptance** Keep the short jobs as a control and add two jobs lasting eight units with a five-unit gap. Require starts 0 and 8 for one slot, 0 and 5 for two. Reconstruct two streams numbered 1 on distinct connections and reset only one.
- **Evidence** `content/lessons/http.json:100-154`, `content/clinics/http.json:32-46`, `content/steps/03-runtime-web.json:282-313`, `content/drills/03.json:191-211`, `content/assessments/http.json:106-144`, `docs/curriculum/data/lessons.json:1715-1755`, `content/prerequisites/http-ops.json:34-53`, `content/project-applications.json:585-589`, `content/lessons/http.json:112-122`, `content/lessons/http.json:131-134`, `docs/curriculum/data/lessons.json:5269-5316`, `projects/21/P-022.mjs:25-47`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PARTIAL | PASS | PARTIAL | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | UNVERIFIED |

<a name="lesson-037"></a>

### 037 · L-http-url · ساختار URL و query

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#037--l-http-url) · [P-003](PROJECTS_AND_LABS_AUDIT.md#p-003--rail-link-scope-and-identity) · [P-012](PROJECTS_AND_LABS_AUDIT.md#p-012--source-specific-url-equivalence) · [Index](#find-a-lesson)

**PARTIAL · P2** Resolve relative references and preserve the distinction between raw URL spelling, ordered query pairs, a display fragment and the HTTP target.

- **Entry and handoff** Requires `L-http-message`. Extends the request line into `L-cheerio-structure` and `L-frontier-scope`. P-003 checks ordered via stops. P-012 keeps repeated tag priority while collapsing tracking and fragment differences within its defined contract.
- **Observed** The runnable copy leaves the source page and fragment intact. The clinic shows that sorting one parameter can change its spelling. The path worksheet distinguishes an encoded slash from a segment boundary. The query worksheet edits only the second ink value and preserves an intervening pause, a duplicate and an empty note.
- **Gap and claim check** The quantity drill uses direct numeric conversion on a known digit. On an absent or empty quantity the same conversion would yield zero before addition. The prose warns about validating page numbers but the drill lacks this control. P-012’s name sort would also lose the worksheet’s cross-key order if applied outside the book contract.
- **Change and acceptance** Test missing, empty, zero and repeated quantities under an explicit single-value rule. Require four distinguishable inputs, no arithmetic on invalid cases, and a justification for grouping the book URLs while preserving the full order of the print commands.
- **Evidence** `content/lessons/http.json:251-298`, `content/clinics/http.json:77-91`, `content/steps/03-runtime-web.json:314-345`, `content/drills/03.json:261-274`, `content/assessments/http.json:236-261`, `docs/curriculum/data/lessons.json:1756-1795`, `content/prerequisites/http-ops.json:54-65`, `content/project-applications.json:65-69`, `content/project-applications.json:340-344`, `content/lessons/http.json:263-266`, `projects/01/P-003/solution.mjs:13-25`, `projects/01/P-003/acceptance.mjs:4-12`, `projects/11/P-012.mjs:12-23`, `projects/11/P-012.mjs:39-52`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | UNVERIFIED |

<a name="lesson-038"></a>

### 038 · L-http-session · cookie، نشست و redirect مجاز

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#038--l-http-session) · [P-018](PROJECTS_AND_LABS_AUDIT.md#p-018--isolated-synthetic-reader-preferences) · [Index](#find-a-lesson)

**PARTIAL · P1** Model independent display preferences, expiry, cookie scope and hop-by-hop decisions for hypothetical public redirects.

- **Entry and handoff** Requires `L-http-message`, `L-http-url`, `L-rights`. Combines HTTP fields, URL resolution and authorization boundaries. `L-http-client` and `L-pw-storage` reuse these distinctions. P-018 checks two isolated synthetic browser contexts and deliberately fails a shared-context control.
- **Observed** The nested-object exercise exposes accidental sharing. The clinic distinguishes two nearly identical preference paths. Worksheets vary the idle clock independently of connection identity and resolve the second Location from the updated base. The code stops on loops and disallowed destinations without sending a request.
- **Gap and claim check** The planning target mentions maintaining credential validity. The actual work deliberately uses display preferences and fictional expiry. P-018 confirms rendered preferences only. The assertion about no cookie values in the examples also needs a narrower scope because the companion drill supplies a synthetic theme on paper. No live authorization behavior is established.
- **Change and acceptance** Define the assessed outcome as defensive isolation and stopping when permission is absent or withdrawn. Give two fictional readers independent clocks and expire one between two approved destinations. Require a stop before its second operation, no change to the other reader, and an event-only report with no private values.
- **Evidence** `content/lessons/http.json:155-202`, `content/clinics/http.json:47-61`, `content/steps/03-runtime-web.json:346-377`, `content/drills/03.json:212-232`, `content/assessments/http.json:145-183`, `docs/curriculum/data/lessons.json:1796-1846`, `content/prerequisites/http-ops.json:66-98`, `content/project-applications.json:485-489`, `content/lessons/http.json:163-170`, `content/lessons/http.json:179-185`, `projects/11/P-018.mjs:16-35`, `projects/11/P-018.mjs:38-48`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-039"></a>

### 039 · L-http-representation · نمایش، فشرده‌سازی و encoding

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#039--l-http-representation) · [P-004](PROJECTS_AND_LABS_AUDIT.md#p-004--air-sensor-api-boundaries) · [Index](#find-a-lesson)

**PARTIAL · P1** Identify the representation, undo content coding within a limit, then decode the correct bytes with a documented character set.

- **Entry and handoff** Requires `L-http-message`, `L-node-io`. Combines HTTP fields and incremental I/O before `L-http-body` and `L-html-basics`. The P-004 application asks for two decoding strategies on the Persian station name «پل».
- **Observed** The gzip round trip checks byte equality. The same legacy bytes fail strict UTF-8 and decode as Windows-1252. The clinic tests media-range specificity. The compression worksheet distinguishes a truncated stream from an output-limit breach, and the endian comparison shows that two successful decodings can disagree.
- **Gap and claim check** The project lab concatenates all chunks and returns a UTF-8 string. Its only station field requires three uppercase ASCII letters. The name in the transfer prompt cannot satisfy that contract, and the original chunk boundaries are already lost. The section on automatic content decoding is a tool-dependent warning, outside what the local gzip sample observes.
- **Change and acceptance** Keep a separate machine code and display name. Supply the display bytes before conversion, split inside the first Persian character and compare with contiguous input. Require the same complete text with final flush, an explicit failure for truncation and no second decompression when bytes are already decoded.
- **Evidence** `content/lessons/http.json:203-250`, `content/clinics/http.json:62-76`, `content/steps/03-runtime-web.json:378-409`, `content/drills/03.json:233-260`, `content/assessments/http.json:184-235`, `docs/curriculum/data/lessons.json:1847-1893`, `content/prerequisites/http-ops.json:99-119`, `content/project-applications.json:105-109`, `content/lessons/http.json:219-233`, `projects/01/http.mjs:20-30`, `projects/01/P-004/solution.mjs:18-25`, `projects/01/P-004/acceptance.mjs:11-16`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | FAIL | UNVERIFIED |

<a name="lesson-040"></a>

### 040 · L-time-basics · لحظه، مدت و ساعت مشترک در دادهٔ وب

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#040--l-time-basics) · [P-011](PROJECTS_AND_LABS_AUDIT.md#p-011--deadline-and-retry-engine) · [Index](#find-a-lesson)

**PARTIAL · P1** Separate instants, calendar dates, durations and clock origins. Validate a restricted timestamp profile and reason about a retry budget.

- **Entry and handoff** Requires `L-http-message`, `L-js-text`, `L-async-cancel`. Uses HTTP dates, whole-string checks and cancellation budgets. `L-http-cache` and `L-http-capacity` depend on consistent clocks. P-011 asks for a wait across midnight plus the cost of another attempt.
- **Observed** Examples demonstrate a day rollover, leap-day rejection and a backward wall-clock correction. The clinic uses overlapping uncertainty intervals. The worksheet deducts 800 ms exactly once and distinguishes minimum feasibility from a guarantee. The exercise leaves conflicting observations at the same second unresolved.
- **Gap and claim check** The final comparison explicitly assumes validated inputs. Its finite Date.parse result alone cannot enforce that assumption. Earlier code validates a narrow UTC profile, while the final task also needs offsets. P-011 schedules exponential waits on a single relative clock and has no absolute eligibility time or minimum execution cost.
- **Change and acceptance** Require a validated offset-bearing input and the original text in the retry trace. For the worksheet, ask for 3,200 ms still to wait and 700 ms to execute. The 4,500 ms budget must stop and 5,000 ms may proceed. An ambiguous local timestamp or cross-process relative reading must remain unresolved.
- **Evidence** `content/lessons/expansion-bridges.json:468-607`, `content/clinics/expansion-bridges.json:47-61`, `content/steps/03-runtime-web.json:410-447`, `content/drills/expansion-bridges.json:23-29`, `content/assessments/expansion-bridges.json:41-53`, `docs/curriculum/data/lessons.json:1894-1939`, `content/project-applications.json:330-334`, `content/lessons/expansion-bridges.json:521-542`, `content/lessons/expansion-bridges.json:554-564`, `projects/11/P-011.mjs:7-15`, `projects/11/P-011.mjs:37-41`, `projects/11/P-011.mjs:80-94`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-041"></a>

### 041 · L-http-cache · اعتبارسنجی cache و درخواست شرطی

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#041--l-http-cache) · [P-024](PROJECTS_AND_LABS_AUDIT.md#p-024--change-events-from-accepted-snapshots) · [Index](#find-a-lesson)

**PARTIAL · P1** Separate storage permission, variant selection, freshness and conditional revalidation. Preserve the prior items when a matching response has status 304.

- **Entry and handoff** Requires `L-http-message`, `L-time-basics`. Uses the clock model and HTTP status. `L-data-incremental` needs the distinction between unchanged and empty before computing removals. P-024 asks for both cases.
- **Observed** The demonstration distinguishes two retained items from a fresh empty array. The clinic applies separate limits for personal and shared caches. Fieldwork keeps a 600-byte Persian variant separate from English. Worksheets distinguish missing and empty Vary fields, weak tag matches and two edits within one second.
- **Gap and claim check** The example discloses its single-tag scope and returns the old object unchanged on 304. The metadata update mentioned in prose is unexercised. P-024 accepts revision, completeness, expected count and items. Its empty-snapshot test verifies removal but no input carries a validator or 304 status. A missing body cannot safely default to an empty snapshot.
- **Change and acceptance** Add a local revalidation decision before diffing. A matched 304 must retain the exact prior items and refresh the applicable metadata. A missing or mismatched copy must stop the diff. A complete empty 200 may remove prior items only in its own variant.
- **Evidence** `content/lessons/http.json:299-346`, `content/clinics/http.json:92-106`, `content/steps/03-runtime-web.json:448-473`, `content/fieldwork.json:161-196`, `content/drills/03.json:275-302`, `content/assessments/http.json:262-313`, `docs/curriculum/data/lessons.json:1940-1986`, `content/prerequisites/http-ops.json:120-156`, `content/project-applications.json:615-619`, `content/lessons/http.json:319-329`, `projects/21/P-024.mjs:12-28`, `projects/21/P-024.mjs:34-59`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-042"></a>

### 042 · L-http-capacity · اتصال، مهلت و نرخ

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#042--l-http-capacity) · [P-011](PROJECTS_AND_LABS_AUDIT.md#p-011--deadline-and-retry-engine) · [Index](#find-a-lesson)

**PARTIAL · P1** Combine start rate, concurrent occupancy, retry count and remaining time. Interpret Retry-After and identify operations with unsafe repeat effects.

- **Entry and handoff** Requires `L-http-message`, `L-async-cancel`, `L-time-basics`. Uses cancellation, HTTP semantics and clock arithmetic before `L-api-contracts` and `L-http-policy`. P-011 asks how two retries compete with three prior starts for a shared quota of four.
- **Observed** Fixed and sliding windows have explicit endpoints. The clock exercise changes the decision by one millisecond. The clinic delays a job until rate capacity opens and then rejects it for insufficient time. Separate worksheets cover a blocked queue head, rounding across midnight and identical receipts with different effects.
- **Gap and claim check** The code gives a wait recommendation only. P-011’s single request loop uses exponential delays and its acceptance expects a retry after 429 without any header field. That is a different policy from the lesson’s stop on unknown delay. Neither gate integrates a shared quota, server minimum and confirmed release. The mixed title «تلاش مجدد-After» obscures the header name.
- **Change and acceptance** Name the policies explicitly and exercise a shared virtual queue. With three starts already charged, admit only one of two eligible retries. Recheck the other at dispatch, reject a one-millisecond deficit, and prove that late completion cannot release a slot twice.
- **Evidence** `content/lessons/http.json:347-394`, `content/clinics/http.json:107-121`, `content/steps/03-runtime-web.json:474-511`, `content/drills/04.json:2-43`, `content/assessments/http.json:314-391`, `docs/curriculum/data/lessons.json:1987-2042`, `content/prerequisites/http-ops.json:157-198`, `content/project-applications.json:320-324`, `content/lessons/http.json:359-377`, `docs/curriculum/data/concepts.json:4331-4362`, `projects/11/P-011.mjs:11-41`, `projects/11/P-011.mjs:80-94`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-043"></a>

### 043 · L-http-body · stream، فرم و multipart

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#043--l-http-body) · [P-004](PROJECTS_AND_LABS_AUDIT.md#p-004--air-sensor-api-boundaries) · [Index](#find-a-lesson)

**PARTIAL · P1** Count raw body bytes, finish a strict streaming decoder, handle writable backpressure and parse small bounded multipart forms.

- **Entry and handoff** Requires `L-http-representation`, `L-node-io`. Uses codec layers and file streams. `L-http-api` recommends this lesson for incomplete input. P-004 asks for a two-chunk comparison against a 12-byte limit.
- **Observed** The row counter separates short, long, over-limit and unfinished-row results. A real Writable fails on the second accepted chunk. The clinic distinguishes a locked body from a consumed one. The multipart worksheet’s 76-byte length and closing marker at offset 66 agree with its literal CRLF sequence.
- **Gap and claim check** The form example explicitly buffers the whole bounded input and checks the attachment after parsing. It gives no evidence for large-form streaming. The project helper fixes a 64 KiB ceiling, then the client collapses the size failure into NETWORK. Its default path cannot distinguish the prompt’s 12- and 13-byte bodies by size.
- **Change and acceptance** Require a controlled byte limit and a distinct oversize outcome. At 12 bytes proceed only to validation. At 13 stop ingestion without publication. For a larger multipart transfer, split the boundary across reads and reject an oversized second attachment before buffering its remainder. Record peak retained bytes.
- **Evidence** `content/lessons/http.json:395-456`, `content/clinics/http.json:122-136`, `content/steps/03-runtime-web.json:512-549`, `content/drills/04.json:44-71`, `content/assessments/http.json:392-443`, `docs/curriculum/data/lessons.json:2043-2089`, `content/prerequisites/http-ops.json:199-225`, `content/project-applications.json:100-104`, `content/lessons/http.json:422-432`, `docs/curriculum/data/lessons.json:2090-2133`, `projects/01/http.mjs:17-33`, `projects/01/P-004/solution.mjs:10-18`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-044"></a>

### 044 · L-http-api · احراز هویت آزمایشگاهی و API

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#044--l-http-api) · [P-004](PROJECTS_AND_LABS_AUDIT.md#p-004--air-sensor-api-boundaries) · [Index](#find-a-lesson)

**PARTIAL · P1** Classify access decisions on saved API responses, validate rows and stop on cursor, identity or schema failures before publishing a list.

- **Entry and handoff** Requires `L-ts-validation`. The hard prerequisite covers runtime validation. Session and body handling are recommended for already-parsed fixtures. `L-api-contracts` and `L-http-client` extend this work. P-004 tests a denied response separately from a bad measurement.
- **Observed** The collector distinguishes an empty continuing page, a repeated cursor and a duplicate ID. The clinic classifies problem types independently of titles. The access worksheet prevents a late apparent success from reviving a stopped job, while the GraphQL worksheet preserves a valid title after a field error.
- **Gap and claim check** The planning criterion promises a local API read with a synthetic credential. The lesson explicitly performs no such exchange. Its required route can also omit HTTP messages and `L-js-collections` even though the code uses Map and two Sets. P-004 has four independent paths and no cursor chain. This evidence supports offline classification only.
- **Change and acceptance** Align the goal with the safe simulation. Require a diagnostic for Map, Set and status interpretation before entry. On unfamiliar pages, distinguish denial, invalid cursor and bad schema, retain the first stopping page and withhold every incomplete collection. Preserve an unrelated successful job.
- **Evidence** `content/lessons/http.json:457-508`, `content/clinics/http.json:137-151`, `content/steps/03-runtime-web.json:550-581`, `content/drills/04.json:72-92`, `content/assessments/http.json:444-482`, `docs/curriculum/data/lessons.json:2090-2133`, `content/prerequisites/http-ops.json:226-253`, `content/project-applications.json:85-89`, `content/lessons/http.json:461-468`, `content/lessons/http.json:481-487`, `docs/curriculum/data/lessons.json:521-564`, `docs/curriculum/data/lessons.json:1277-1326`, `projects/01/P-004/solution.mjs:3-25`, `projects/01/P-004/acceptance.mjs:4-16`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PARTIAL | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-045"></a>

### 045 · L-api-contracts · قرارداد API، OpenAPI و صفحه‌بندی

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#045--l-api-contracts) · [P-004](PROJECTS_AND_LABS_AUDIT.md#p-004--air-sensor-api-boundaries) · [Index](#find-a-lesson)

**PARTIAL · P1** Derive request parameters, validation, continuation and retry rules from an authorized API contract.

- **Entry and handoff** Requires `L-http-api`, `L-http-url`, `L-http-capacity`, `L-js-collections`. The URL and collection work supports opaque cursors and duplicate detection. `L-graphql-pages` changes the response envelope. P-004 applies the distinction between a missing measurement and zero.
- **Observed** The OpenAPI 3.1.1 book example declares a bounded integer limit. A rolling window pushes the third start to second 10. The Zod example separates syntax from field paths and expressly limits its byte check to text already in memory. The clinic changes the end marker. The rooms worksheet preserves `/7+` through a 429 and rejects an HTML “end”.
- **Gap and claim check** The worksheet supplies the rules in prose. It does not establish that a learner can find them in a fresh operation. All registered cases for this function supply a media string. Passing an absent value as `null` would throw at `media.split` in `content/lessons/expansion-api.json:86-92`. P-004 tests numeric zero and a numeric string but omits the absent field.
- **Change and acceptance** Give a second operation as an unannotated document. Require learners to cite the fields and implement a missing-media decision. On three starts with a 429 second, absent media must withhold the first row without throwing. Replacing the final response with valid terminal JSON must release it exactly once.
- **Evidence** `content/lessons/expansion-api.json:2-208`, `content/clinics/expansion-core.json:2-16`, `content/steps/03-runtime-web.json:582-631`, `content/drills/expansion-api.json:2-8`, `content/assessments/extensions.json:2-14`, `docs/curriculum/data/lessons.json:2134-2184`, `content/project-applications.json:90-94`, `content/lessons/expansion-api.json:93-132`, `projects/01/P-004/solution.mjs:10-25`, `projects/01/P-004/acceptance.mjs:4-16`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PASS | UNVERIFIED |

<a name="lesson-046"></a>

### 046 · L-graphql-pages · خواندن GraphQL و تشخیص صفحهٔ ناقص

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#046--l-graphql-pages) · [P-B](PROJECTS_AND_LABS_AUDIT.md#p-b--research-monitor) · [Index](#find-a-lesson)

**FAIL · P0** Read a GraphQL schema, trace partial errors and decide whether a paged result may publish.

- **Entry and handoff** Requires `L-api-contracts`, `L-js-collections`. Two Sets track identities and positions independently. No later lesson declares this branch as a prerequisite. P-B asks for error attribution and a repeated cursor, while its monitor reads single-item metadata and has no connection traversal.
- **Observed** The schema walkthrough explains aliases and nullable boundaries. The author identifies the three simulations as JavaScript fixtures. RainPage transfers the reasoning to zero rainfall. The drill isolates an end-cursor mismatch. Fieldwork distinguishes four observed edges from three unique IDs.
- **Gap and claim check** The clinic in `content/clinics/expansion-graphql.json:7-8` asks why one title is published and calls `COMPLETE` the actual result. In `content/lessons/expansion-graphql.json:82-84`, an empty page after a non-null continuation returns `EMPTY_CONTINUATION` and publishes nothing. The exact clinic probe in evidence record M07a returned two reads, one staged title and none published, consistent with step seven and the worksheet. Restoring D2 published both titles. The clinic eventually recommends the check that already exists.
- **Change and acceptance** Correct the prediction or supply a distinctly labeled broken implementation. Test the clinic’s exact size-one fixture for two reads, one staged row and zero published. An initially empty shelf must complete. Replacing page two with the promised book must publish both. Require the P-B extension to preserve the prior complete report.
- **Evidence** `content/lessons/expansion-graphql.json:2-198`, `content/clinics/expansion-graphql.json:2-16`, `content/steps/03-runtime-web.json:632-681`, `content/fieldwork.json:197-232`, `content/drills/expansion-graphql.json:2-8`, `content/assessments/extensions.json:15-27`, `docs/curriculum/data/lessons.json:2185-2225`, `content/project-applications.json:685-689`, `content/steps/03-runtime-web.json:669-674`, `projects/21/P-B.mjs:15-28`, `projects/21/P-B.mjs:38-76`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PARTIAL | PASS | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PARTIAL | PASS | FAIL | PARTIAL | PASS | NOT APPLICABLE | PARTIAL | UNVERIFIED |

<a name="lesson-047"></a>

### 047 · L-html-basics · زبان صفحه و دستور انتخابگرها از پایه

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#047--l-html-basics) · [P-001](PROJECTS_AND_LABS_AUDIT.md#p-001--book-offers-and-integer-prices) · [Index](#find-a-lesson)

**PARTIAL · P2** Draw a card tree and predict how sibling, child and descendant queries change the chosen records.

- **Entry and handoff** Requires `L-http-representation`, `L-node-packages`, `L-js-objects`. Decoded markup, package imports and object access precede `L-dom-parsing`. The P-001 fixture already pairs `&amp;` with an inline title. Its extractor quarantines a missing price whereas this exercise records `null`.
- **Observed** A free item reads as the attribute string `0` even without digits in its label. Inserting an emphasis element changes only the immediate-sibling count. The clinic catches prices owned by an aside, the drill exposes duplicate `02` and the worksheet checks six counts plus two intact identities.
- **Gap and claim check** The explanation at `content/lessons/expansion-html-basics.json:95-105` says the first part keeps identifiers as strings, but `counts` returns only match counts. Identity assertions arrive later. A wrong discount and a missed book can cancel numerically. The worksheet changes a sibling and leaves the wrapper challenge to guided work.
- **Change and acceptance** Add one blind wrapper change with a same-count replacement. Require the learner to list the matched owners and roles, retain `002` as text and its price as zero, exclude shipping and discount, and state why the missing-price policy changes in P-001.
- **Evidence** `content/lessons/expansion-html-basics.json:2-221`, `content/clinics/expansion-core.json:17-31`, `content/steps/04-extraction.json:2-51`, `content/drills/expansion-html-basics.json:2-8`, `content/assessments/extensions.json:28-40`, `docs/curriculum/data/lessons.json:2226-2271`, `content/project-applications.json:10-14`, `content/lessons/expansion-html-basics.json:114-124`, `projects/01/P-001/fixture.html:2-7`, `projects/01/P-001/solution.mjs:7-24`, `projects/01/P-001/acceptance.mjs:4-14`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PASS | UNVERIFIED |

<a name="lesson-048"></a>

### 048 · L-dom-parsing · HTML، DOM و انتخابگر

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#048--l-dom-parsing) · [P-001](PROJECTS_AND_LABS_AUDIT.md#p-001--book-offers-and-integer-prices) · [Index](#find-a-lesson)

**PARTIAL · P1** Distinguish parser repair from optional markup and choose CSS or XPath for an owned table cell.

- **Entry and handoff** Requires `L-js-objects`, `L-http-representation`, `L-html-basics`. DOM objects and a decoded HTML string lead into `L-browser-render`, `L-browser-origin`, `L-cheerio-select` and `L-pw-locators`. P-001 proposes the premature paragraph closure experiment separately. Its default fixture uses headings and data elements.
- **Observed** The two Cheerio runs move a misplaced note outside a table and expose a stray text node next to an empty paragraph. The clinic separates an unquoted trailing slash from an unclosed div. Four worksheets change paragraph content, isolate direct text, check class tokens and test nonbreaking space under XPath.
- **Gap and claim check** The lesson explains the correct engine and relative scope, yet `content/lessons/dom.json:44-47` assumes a ready `group` for `document.evaluate`. Both XPath steps are on paper. The drill and assessment call for evaluation, with neither a complete browser setup nor a registered XPath comparison here. Passing Cheerio output leaves that transition unverified.
- **Change and acceptance** Add a local browser example that parses the same two lists, binds the second list and enumerates the snapshot. Require two first items globally by group, one first item overall and only موج relative to list two. Preserve the worksheet’s `r4` then empty result after the space change.
- **Evidence** `content/lessons/dom.json:2-103`, `content/clinics/dom.json:2-16`, `content/steps/04-extraction.json:52-89`, `content/drills/04.json:93-120`, `content/assessments/dom.json:2-53`, `docs/curriculum/data/lessons.json:2272-2323`, `content/prerequisites/browser-dom.json:2-30`, `content/project-applications.json:30-34`, `content/steps/04-extraction.json:65-70`, `content/steps/04-extraction.json:83-88`, `projects/01/P-001/fixture.html:3-8`, `projects/01/P-001/solution.mjs:9-19`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | UNVERIFIED |

<a name="lesson-049"></a>

### 049 · L-browser-render · رندر، پردازه و هزینهٔ مرورگر

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#049--l-browser-render) · [P-015](PROJECTS_AND_LABS_AUDIT.md#p-015--rendered-train-departures) · [Index](#find-a-lesson)

**PARTIAL · P2** Choose a sufficient observation for static text, a changed value or a claim about pixels.

- **Entry and handoff** Requires `L-dom-parsing`, `L-js-runtime`. An initial tree and the JavaScript call stack ground the path to `L-browser-state`. P-015 actually waits for the train list to become ready and tests a missing final signal. All rows are appended within one callback.
- **Observed** The Cheerio run finds both hidden and base prices while `#due` is empty. A CSSOM drill contrasts rule count with computed width. The clinic separates a reserved gap from 40 pixels of transformed overlap. Fieldwork tracks B’s zero through response and display. The timing worksheet changes the slower raster branch and meets the modeled deadline.
- **Gap and claim check** The author correctly labels the timeline as synthetic. The sole registered run (`content/lessons/dom.json:120-126`) measures neither layout nor visibility. P-015 does not record the three phases required by its application or demonstrate the effect of reading between frames. The proposed cost comparison has no measurement record here.
- **Change and acceptance** Supply a local two-width check. At 360 and 900 CSS pixels require identical static text, no base-price box only at 360, and an empty due slot before any interaction. Separate delivery of the first row and the final signal in P-015 and reject a read between them.
- **Evidence** `content/lessons/dom.json:104-202`, `content/clinics/dom.json:17-31`, `content/steps/04-extraction.json:90-133`, `content/fieldwork.json:233-268`, `content/drills/04.json:121-162`, `content/assessments/dom.json:54-131`, `docs/curriculum/data/lessons.json:2324-2372`, `content/prerequisites/browser-dom.json:31-56`, `content/project-applications.json:420-424`, `content/lessons/dom.json:131-146`, `projects/11/P-015.mjs:9-25`, `projects/11/P-015.mjs:27-41`, `projects/11/P-015.mjs:54-64`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-050"></a>

### 050 · L-browser-origin · origin، CORS، frame و shadow

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#050--l-browser-origin) · [P-016](PROJECTS_AND_LABS_AUDIT.md#p-016--joining-frame-and-shadow-inventory) · [Index](#find-a-lesson)

**PARTIAL · P1** Record each field’s origin, search root, permitted use and evidence of freshness.

- **Entry and handoff** Requires `L-dom-parsing`. DOM ownership provides the core skill. The optional redirect review explains why a declared source may differ from a final document. `L-browser-state` and `L-pw-interaction` need this distinction. P-016 adds a local stock component.
- **Observed** The static run correctly limits its conclusion to declared URLs. CORS, service acceptance and consent are separate decisions. The slot clinic shows why a space can affect fallback content. Drills compare parent and child headings. Worksheets withhold a wrong-round total and reject an English cache entry for a Persian query.
- **Gap and claim check** `content/project-applications.json:445-449` calls for identically titled frames on different ports, only one authorized. The project uses separate titles and same-origin relative paths, then requires exactly one title match. The helper deliberately confines fixtures to one origin. Success here leaves the required scope decision untested. No live worker behavior is claimed.
- **Change and acceptance** Keep the isolated browser setup. Add a paper manifest with identical titles, two ports and explicit scope. Require a pre-read decision independent of order, no inferred value for the excluded frame and no freshness claim without a dated version. Keep P-016’s existing valid-zero case.
- **Evidence** `content/lessons/dom.json:203-293`, `content/clinics/dom.json:32-46`, `content/steps/04-extraction.json:134-165`, `content/drills/04.json:163-197`, `content/assessments/dom.json:132-196`, `docs/curriculum/data/lessons.json:2373-2417`, `content/prerequisites/browser-dom.json:57-77`, `content/project-applications.json:445-449`, `content/lessons/dom.json:219-233`, `projects/11/P-016.mjs:5-25`, `projects/11/P-016.mjs:46-60`, `projects/11/browser.mjs:1-4`, `projects/11/browser.mjs:11-29`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-051"></a>

### 051 · L-browser-state · context، lifecycle و storage

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#051--l-browser-state) · [P-015](PROJECTS_AND_LABS_AUDIT.md#p-015--rendered-train-departures) · [Index](#find-a-lesson)

**PARTIAL · P1** Compare isolated browser contexts and connect dynamic rows to the right observation and version.

- **Entry and handoff** Requires `L-browser-origin`, `L-browser-render`, `L-async-order`. Origins, rendering and microtask order support interpretation. `L-pw-lifecycle` later shows actual context creation. P-015 asks the observer to distinguish waiting, successful emptiness and error with the same row count.
- **Observed** The registered trace separates B’s real empty array from an absent response and discards A’s unrelated late reply. The author notes the confounded preferences and database versions. The clinic reconstructs two notifications from three writes. The ten worksheets include rollback, history restoration and a detached node that retains an old score.
- **Gap and claim check** `content/drills/04.json:198-204` already calls for two contexts and `content/drills/04.json:247-253` assumes a keyed IndexedDB store. The supplied arrays create neither. `browser.newContext()` is demonstrated later at `content/lessons/browser.json:15-23`. P-015 handles missing readiness by timeout and bad rows separately, with no explicit failed-empty response state.
- **Change and acceptance** Place setup beside the drills or defer hands-on execution to lifecycle. Use two clean contexts, a synthetic preference and a local notes store. Hold all but one setting fixed, prove a canceled write leaves both counts intact, and score three zero-row traces separately as waiting, complete and explicit failure.
- **Evidence** `content/lessons/dom.json:294-400`, `content/clinics/dom.json:47-61`, `content/steps/04-extraction.json:166-203`, `content/drills/04.json:198-267`, `content/assessments/dom.json:197-326`, `docs/curriculum/data/lessons.json:2418-2475`, `content/prerequisites/browser-dom.json:78-105`, `content/project-applications.json:425-429`, `content/lessons/dom.json:310-320`, `content/lessons/browser.json:15-23`, `projects/11/P-015.mjs:9-24`, `projects/11/P-015.mjs:33-50`, `projects/11/P-015.mjs:54-63`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PARTIAL | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PARTIAL | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-052"></a>

### 052 · L-cheerio-select · شناسایی منبع و Cheerio

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#052--l-cheerio-select) · [P-001](PROJECTS_AND_LABS_AUDIT.md#p-001--book-offers-and-integer-prices) · [Index](#find-a-lesson)

**PARTIAL · P2** Read text and attributes within a card and validate a separate offer source by identity.

- **Entry and handoff** Requires `L-dom-parsing`, `L-ts-validation`. DOM scope and runtime validation meet here before `L-cheerio-structure` and `L-crawlee-tools`. P-001 includes an old price and a missing current one, then checks that a duplicate price is rejected.
- **Observed** Four printed cards separate missing, blank, ambiguous and usable text. A second run joins an embedded JSON offer by SKU. A third refuses to borrow a later definition. The clinic’s keyed `.data()` conversion and cache explanation agrees with `readData` and `parseDataValue` in the installed Cheerio 1.2.0 source. Worksheets test a stale edition and reordered abbreviation labels.
- **Gap and claim check** The lesson expressly assumes one link per title. In `content/lessons/dom.json:413-419` two links would combine their text but return only the first href. A single article is also implicit in the offer join. Existing controls on price multiplicity do not establish safe generalization to those fields.
- **Change and acceptance** Introduce two title links with different destinations and reorder two articles independently of their embedded offers. A learner must reject the ambiguous title, preserve the other card’s ID and amount, and report absent and explicitly empty href values distinctly.
- **Evidence** `content/lessons/dom.json:401-494`, `content/clinics/dom.json:62-76`, `content/steps/04-extraction.json:204-235`, `content/drills/05.json:2-29`, `content/assessments/dom.json:327-378`, `docs/curriculum/data/lessons.json:2476-2524`, `content/prerequisites/browser-dom.json:106-140`, `content/project-applications.json:5-9`, `content/lessons/dom.json:424-430`, `package.json:47-50`, `package-lock.json:2298-2304`, `projects/01/P-001/fixture.html:3-7`, `projects/01/P-001/solution.mjs:10-23`, `projects/01/P-001/acceptance.mjs:4-14`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | UNVERIFIED |

<a name="lesson-053"></a>

### 053 · L-cheerio-structure · جدول، فرم و ساختار تو در تو

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#053--l-cheerio-structure) · [P-002](PROJECTS_AND_LABS_AUDIT.md#p-002--inventory-tables-with-spans) · [P-003](PROJECTS_AND_LABS_AUDIT.md#p-003--rail-link-scope-and-identity) · [Index](#find-a-lesson)

**PARTIAL · P1** Reconstruct rows, ordered form pairs, nested ownership and versioned relative links.

- **Entry and handoff** Requires `L-cheerio-select`, `L-http-url`. Scoped selection and URL resolution feed `L-cheerio-quality`, `L-http-pages` and `L-discovery-protocols`. P-002 demonstrates spans and header aliases. P-003 resolves links and counts repeated destinations.
- **Observed** The two B7 records preserve branch, zero stock and an empty slot list. One form retains repeated days, another skips a disabled option group. The clinic distinguishes a control’s owner from its parent. Fieldwork maps eight physical cells to nine positions. Worksheets require span boundaries, version keys, duplicate options, nested packages and an orphan duration.
- **Gap and claim check** The elementary parser explicitly rejects merged body cells. The worksheet then requires `rowspan="0"` within a row group. P-002’s documented one-body solution rejects zero and passes all bodies to one grid, so a reused positive span can carry a city across groups outside its scope. P-003 retains an anchor number and rejection reason but drops the duplicate’s target association.
- **Change and acceptance** Add a worked transition between parsers. Reject multiple groups under the narrow contract or reset the grid per group. In the kiln worksheet retain totals 10 and 3, then flag the nameless row without changing 10. For two equal links require two source positions linked to one resolved destination.
- **Evidence** `content/lessons/dom.json:495-605`, `content/clinics/dom.json:77-91`, `content/steps/04-extraction.json:236-285`, `content/fieldwork.json:269-304`, `content/drills/05.json:30-64`, `content/assessments/dom.json:379-443`, `docs/curriculum/data/lessons.json:2525-2572`, `content/prerequisites/browser-dom.json:141-182`, `content/project-applications.json:40-44`, `content/project-applications.json:60-64`, `content/lessons/dom.json:507-521`, `content/assessments/dom.json:379-391`, `projects/01/guide.json:10-21`, `projects/01/P-002/solution.mjs:4-24`, `projects/01/P-002/solution.mjs:35-45`, `projects/01/P-002/acceptance.mjs:4-15`, `projects/01/P-003/solution.mjs:11-26`, `projects/01/P-003/acceptance.mjs:4-12`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-054"></a>

### 054 · L-cheerio-quality · HTML خراب و کیفیت داده

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#054--l-cheerio-quality) · [P-006](PROJECTS_AND_LABS_AUDIT.md#p-006--persian-price-normalization) · [P-014](PROJECTS_AND_LABS_AUDIT.md#p-014--field-level-drift-alarms) · [Index](#find-a-lesson)

**PARTIAL · P1** Detect truncated input, structural drift, ambiguous roles, invalid values and conflicting observations.

- **Entry and handoff** Requires `L-cheerio-structure`, `L-http-representation`. The inherited table and decoding rules lead to `L-structured-data` and `L-data-model`. P-006 cleans amounts and preserves raw values. P-014 compares independent field failure rates, including an alert exactly at its configured threshold.
- **Observed** Five runs distinguish a cut UTF-8 character from a valid short prefix, validate Persian prices, compare shape and footer independently, and separate repeated zero from a price conflict. The clinic preserves circled digits with NFC. Worksheets catch composite-key collisions, missing expected IDs and opposite role defects hidden by equal totals.
- **Gap and claim check** `content/steps/04-extraction.json:293-298` rejects `۱٬۲۳۴,۵۶۷ تومان`. P-006 unifies both separators before validation, so the same string fits its grammar. That policy change needs explicit labeling. The departure drill in `content/drills/05.json:121-127` says to take the first current match whenever present, leaving duplicate current times unresolved despite the ambiguity warning in `content/lessons/dom.json:653-656`.
- **Change and acceptance** Publish a side-by-side grammar test for the mixed price. Require two current departure times to yield ambiguity even with one usable legacy time. Four cards with one missing and one doubled price must trigger only the price alert at 2/4, while the two valid cards remain attributable.
- **Evidence** `content/lessons/dom.json:606-728`, `content/clinics/dom.json:92-106`, `content/steps/04-extraction.json:286-329`, `content/drills/05.json:65-127`, `content/assessments/dom.json:444-560`, `docs/curriculum/data/lessons.json:2573-2624`, `content/prerequisites/browser-dom.json:183-202`, `content/project-applications.json:145-149`, `content/project-applications.json:390-394`, `content/lessons/dom.json:621-641`, `content/assessments/dom.json:548-560`, `projects/01/guide.json:38-42`, `projects/01/P-006/solution.mjs:10-31`, `projects/01/P-006/acceptance.mjs:4-16`, `projects/11/P-014.mjs:25-38`, `projects/11/P-014.mjs:41-56`, `projects/11/P-014.mjs:59-70`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PARTIAL | PARTIAL | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

## Lessons 055–108

<a name="lesson-055"></a>

### 055 · L-structured-data · دادهٔ ساخت‌یافته و payload صفحه

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#055--l-structured-data) · [P-006](PROJECTS_AND_LABS_AUDIT.md#p-006--persian-price-normalization) · [P-A](PROJECTS_AND_LABS_AUDIT.md#p-a--price-intelligence) · [Index](#find-a-lesson)

**PARTIAL · P1** Reconcile local card prices, scoped Microdata, RDFa, a known JSON-LD vocabulary and a bounded hydration payload.

- **Entry and handoff** `L-cheerio-quality`, `L-ts-validation`. Cardinality checks and runtime guards feed the comparison. Reuse the evidence key in `L-data-lineage` and `L-entity-resolution`. P-006 and P-A propose cross-source comparisons.
- **Observed** A nested add-on creates three price matches for two sellers. The clinic reorders referenced offers and retains unresolved IDs. The drill distinguishes pack from unit price, and the worksheet isolates a currency change from a broken block.
- **Gap and claim check** The stated subset is defensible. Its JSON-LD reader preserves B’s price as a string, but `rial` accepts only integers and the comparison starts with hand-built numbers. P-A checks changes within each source. Neither its checks nor the worksheet table verifies this handoff.
- **Change and acceptance** Require one adapter-to-report test. Reorder two sellers, retain the raw string for B, normalize it once, isolate a malformed block and withhold only the unresolved or conflicting price. Show the outcome without consulting the solution.
- **Evidence** `content/lessons/expansion-structured-data.json:16-38`, `content/lessons/expansion-structured-data.json:41-52`, `content/lessons/expansion-structured-data.json:94-113`, `content/lessons/expansion-structured-data.json:153-161`, `content/clinics/expansion-core.json:32-46`, `content/drills/expansion-structured-data.json:2-8`, `content/assessments/extensions.json:41-53`, `content/steps/04-extraction.json:330-373`, `docs/curriculum/data/lessons.json:2625-2665`, `content/fieldwork.json:305-340`, `content/project-applications.json:155-159`, `content/project-applications.json:660-664`, `projects/01/P-006/solution.mjs:10-32`, `projects/21/P-A.mjs:28-65`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | UNVERIFIED |

<a name="lesson-056"></a>

### 056 · L-http-client · Fetch و Undici مستقل

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#056--l-http-client) · [P-009](PROJECTS_AND_LABS_AUDIT.md#p-009--reservoir-http-pipeline) · [Index](#find-a-lesson)

**PARTIAL · P1** Build an injectable Fetch client that separates transport failure, response status, content type, shape and per-request state.

- **Entry and handoff** `L-http-api`, `L-async-cancel`, `L-http-session`, `L-js-functions`. Use closures, cancellation and session boundaries before `L-http-policy`. P-009 separates an interrupted request from an HTTP error before parsing.
- **Observed** The one-read demonstration exposes `bodyUsed`. Fresh headers prevent state leakage. The clinic catches incomplete 206 responses and the four worksheets require pending versus final counts, header isolation, path boundaries and independent state.
- **Gap and claim check** The header drill describes Content-Type as the actual format, stronger than the lesson’s declared-type check. The standalone Undici import is described as conditional but marked runnable. The lock supplies it transitively and the package manifest does not declare it directly.
- **Change and acceptance** Align the drill and the dependency contract. In a clean locked environment require the mock example to resolve by design or be explicitly optional. Reject malformed JSON with the expected media type, cancel a 202 body and prove the next request inherits no language.
- **Evidence** `content/lessons/fetch.json:7-19`, `content/lessons/fetch.json:22-37`, `content/lessons/fetch.json:55-66`, `content/lessons/fetch.json:98-108`, `content/clinics/fetch.json:2-16`, `content/drills/05.json:128-155`, `content/assessments/fetch-data.json:2-53`, `content/steps/04-extraction.json:374-417`, `docs/curriculum/data/lessons.json:2666-2724`, `content/project-applications.json:245-249`, `package.json:40-56`, `package-lock.json:2300-2317`, `package-lock.json:5461-5469`, `scripts/build-reader.mjs:238-249`, `projects/01/P-009/solution.mjs:15-23`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PARTIAL | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | UNVERIFIED |

<a name="lesson-057"></a>

### 057 · L-http-policy · retry و بودجهٔ request

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#057--l-http-policy) · [P-011](PROJECTS_AND_LABS_AUDIT.md#p-011--deadline-and-retry-engine) · [Index](#find-a-lesson)

**PARTIAL · P1** Decide whether a read may start again under a deadline, an attempt cap, minimum spacing and a server delay.

- **Entry and handoff** `L-http-client`, `L-http-capacity`. Apply response and cancellation semantics to `L-http-pages`, `L-crawlee-policy` and `L-reliability-policy`. P-011 models a virtual clock.
- **Observed** Separate examples expose the timer ceiling, a strict completion boundary and sliding-window admission. The clinic recalculates the wait after late wakeups. The worksheets test an abort during body consumption, a long deferral and shared retry accounting.
- **Gap and claim check** The `Retry-After` parser deliberately accepts a limited date form. The project application assumes a 49 ms wait after a 12 ms response. P-011 computes a first wait of 5 ms and exposes no header input, so its 429 test cannot validate that decision.
- **Change and acceptance** Require a configurable response delay and one shared clock trace. With 12 ms elapsed and a 49 ms minimum against 60 ms total, record one start and no pending work. Show that a short delay permits a second start and caller cancellation ends the read.
- **Evidence** `content/lessons/fetch.json:120-142`, `content/lessons/fetch.json:145-160`, `content/lessons/fetch.json:164-175`, `content/lessons/fetch.json:207-214`, `content/clinics/fetch.json:17-31`, `content/drills/05.json:156-176`, `content/assessments/fetch-data.json:54-92`, `content/steps/04-extraction.json:418-461`, `docs/curriculum/data/lessons.json:2725-2770`, `content/fieldwork.json:341-376`, `content/project-applications.json:300-304`, `projects/11/P-011.mjs:7-42`, `projects/11/P-011.mjs:80-95`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-058"></a>

### 058 · L-http-pages · pagination و مرز URL

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#058--l-http-pages) · [P-005](PROJECTS_AND_LABS_AUDIT.md#p-005--flight-pagination-and-progress) · [P-010](PROJECTS_AND_LABS_AUDIT.md#p-010--bounded-breadth-first-atlas) · [P-012](PROJECTS_AND_LABS_AUDIT.md#p-012--source-specific-url-equivalence) · [Index](#find-a-lesson)

**PARTIAL · P1** Walk offsets, opaque cursors and HTML links while accounting for scope, record identity, incomplete results and traversal cost.

- **Entry and handoff** `L-http-policy`, `L-http-url`, `L-js-collections`, `L-cheerio-structure`. Apply URL resolution, sets, nested selectors and retry budgets. P-005 exercises sequence termination, P-010 bounded discovery and P-012 normalized keys. Carry these into `L-frontier-scope`.
- **Observed** Inserting X repeats B while losing X. A drill keeps going across an empty page, and worksheets separate received from accepted offsets, preserve ordered tags and detect body reuse. The clinic changes only the document base and produces a different valid-looking destination.
- **Gap and claim check** The HTML walk resolves against the current URL. That works on its base-free maps, while the clinic’s first-base rule remains untested by that walk. P-010 also resolves against the current path. F-001 requires C-http-pages-544 even though no later lesson directly requires this unit in the lesson graph.
- **Change and acceptance** Require an unfamiliar three-page traversal with and without a permitted base. Assert exact ordered keys and finish reason, no read outside scope, separate page and retry counts, and no completeness claim after a cycle or budget stop.
- **Evidence** `content/lessons/fetch.json:226-245`, `content/lessons/fetch.json:248-266`, `content/lessons/fetch.json:270-281`, `content/lessons/fetch.json:309-317`, `content/clinics/fetch.json:32-46`, `content/drills/05.json:177-211`, `content/assessments/fetch-data.json:93-157`, `content/steps/04-extraction.json:462-493`, `docs/curriculum/data/lessons.json:2771-2828`, `content/project-applications.json:125-129`, `content/project-applications.json:270-274`, `content/project-applications.json:345-349`, `projects/01/P-005/solution.mjs:22-54`, `projects/01/P-010/solution.mjs:35-50`, `projects/11/P-012.mjs:12-23`, `fixtures/assessment/final-v1/worksheet.json:104-112`, `docs/curriculum/data/lessons.json:5277-5284`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PARTIAL | PASS | UNVERIFIED |

<a name="lesson-059"></a>

### 059 · L-data-export-basic · خروجی امن CSV، JSON و NDJSON

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#059--l-data-export-basic) · [P-007](PROJECTS_AND_LABS_AUDIT.md#p-007--three-shipment-exports) · [Index](#find-a-lesson)

**PARTIAL · P2** Choose JSON, line-delimited records or a CSV display and verify encoding, field boundaries and consumers’ treatment of text.

- **Entry and handoff** `L-node-io`, `L-ts-validation`. Combine stream decoding with runtime validation before `L-sql-foundations`, `L-http-output` and `L-data-storage`. P-007 writes each format.
- **Observed** An incomplete NDJSON tail, a split Persian character and a quoted multiline field expose distinct failure boundaries. The clinic’s two numerals concatenate into a valid, wrong value. The worksheet requires withholding a table when the reader cannot enforce text import.
- **Gap and claim check** The spreadsheet caveat is explicit. The lesson reader requires two quoted columns and CRLF. The drill uses another dialect and P-007 emits a four-column table with an unquoted header. Its exact-string test does not demonstrate parsing in the intended consumer.
- **Change and acceptance** Specify a dialect and target per task. Round-trip the project CSV through an independent compatible reader, verify multiline text and leading zeros against raw JSON, document text-only import or refusal, and quarantine a valid-looking final record lacking LF.
- **Evidence** `content/lessons/fetch.json:325-348`, `content/lessons/fetch.json:351-373`, `content/lessons/fetch.json:377-388`, `content/lessons/fetch.json:420-427`, `content/clinics/fetch.json:47-61`, `content/drills/05.json:212-218`, `content/assessments/fetch-data.json:158-170`, `content/steps/04-extraction.json:494-537`, `docs/curriculum/data/lessons.json:2829-2869`, `content/project-applications.json:185-189`, `projects/01/P-007/solution.mjs:34-58`, `projects/01/P-007/acceptance.mjs:4-18`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-060"></a>

### 060 · L-sql-foundations · SQL از صفر: ردیف، کلید و پرس‌وجو

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#060--l-sql-foundations) · [P-008](PROJECTS_AND_LABS_AUDIT.md#p-008--transactional-warehouse-receipts) · [Index](#find-a-lesson)

**PARTIAL · P2** Model books and observations in strict SQLite tables, bind values, count missing observations and interpret index plans.

- **Entry and handoff** `L-data-export-basic`, `L-js-collections`. Build on stable keys and typed complete rows. The last case hands partial batches to `L-sql-recovery`. P-008 uses event identity.
- **Observed** The code checks three distinct constraint failures and counts zero, NULL and an absent child correctly. The multiplication drill and NULL-sensitive clinic extend the joins. The hall worksheet tests filter placement. The lesson maps individual claims to dated documentation and explicitly limits its speed claim.
- **Gap and claim check** The runner compares exact plan wording even though the lesson warns it can change. A different supported Node 24 build may select or print another plan. P-008 tests one receipts table and cannot independently verify the two-table coverage report.
- **Change and acceptance** Separate semantic assertions from plan observations. On a second supported engine build retain both plans for inspection, accept unchanged ordered rows, and require the learner’s two-table query to preserve an unobserved branch and reject cross-branch joins.
- **Evidence** `content/lessons/expansion-sql.json:15-46`, `content/lessons/expansion-sql.json:49-79`, `content/lessons/expansion-sql.json:83-102`, `content/lessons/expansion-sql.json:158-171`, `content/clinics/expansion-sql.json:2-16`, `content/drills/expansion-sql.json:2-8`, `content/assessments/extensions.json:54-66`, `content/steps/04-extraction.json:538-587`, `docs/curriculum/data/lessons.json:2870-2910`, `content/project-applications.json:205-209`, `scripts/test-examples.mjs:8-25`, `package.json:36-39`, `projects/01/P-008/solution.mjs:11-22`, `projects/01/P-008/acceptance.mjs:5-24`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-061"></a>

### 061 · L-sql-recovery · ذخیرهٔ قابل بازیابی در SQLite

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#061--l-sql-recovery) · [P-008](PROJECTS_AND_LABS_AUDIT.md#p-008--transactional-warehouse-receipts) · [Index](#find-a-lesson)

**PARTIAL · P1** Keep page history, changed stock and a checkpoint consistent across failed and replayed SQLite batches.

- **Entry and handoff** `L-sql-foundations`, `L-ts-validation`. Carry bound parameters and runtime validation into `L-http-output` and `L-distributed-guarantees`. P-008 introduces recovery by event key.
- **Observed** The three executable cases compare rejected, stale, unchanged, conflicting and accepted inputs. A gap cannot advance progress. The clinic distinguishes a released savepoint from the outer commit. The drill moves a fault across that commit and the worksheet separates receipt order from source version.
- **Gap and claim check** The lesson correctly limits its in-memory exception to one connection. P-008 also reads the interrupted transaction on the same connection and reopens after success. Its one receipts table gives no evidence that a learner can recover the lesson’s coupled history, checkpoint and records after termination.
- **Change and acceptance** Transfer the bicycle-station brief to an isolated file-backed exercise. Restart a fresh worker on each side of commit, compare all three persisted states, then require unchanged replay to have zero additional effects and altered replay to halt.
- **Evidence** `content/lessons/expansion-sql.json:183-218`, `content/lessons/expansion-sql.json:221-245`, `content/lessons/expansion-sql.json:248-263`, `content/lessons/expansion-sql.json:307-317`, `content/clinics/expansion-sql.json:17-31`, `content/drills/expansion-sql.json:9-15`, `content/assessments/extensions.json:67-79`, `content/steps/04-extraction.json:588-637`, `docs/curriculum/data/lessons.json:2911-2951`, `content/fieldwork.json:377-412`, `content/project-applications.json:210-214`, `projects/01/P-008/solution.mjs:11-22`, `projects/01/P-008/solution.mjs:49-65`, `projects/01/P-008/acceptance.mjs:5-24`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-062"></a>

### 062 · L-http-output · اعتبارسنجی، ذخیره و log پایه

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#062--l-http-output) · [P-007](PROJECTS_AND_LABS_AUDIT.md#p-007--three-shipment-exports) · [P-008](PROJECTS_AND_LABS_AUDIT.md#p-008--transactional-warehouse-receipts) · [Index](#find-a-lesson)

**PARTIAL · P1** Distinguish received, valid, committed and published rows, then produce SQLite, NDJSON and correlated Pino events.

- **Entry and handoff** `L-ts-validation`, `L-node-io`, `L-data-export-basic`, `L-sql-recovery`. Connect validation and transactional recovery to `L-http-tests` and `L-data-storage`. P-007 asks about partial publication and P-008 about counting durable inserts.
- **Observed** The stock example preserves zero and rejects duplicate normalized IDs. The lamp worksheet catches a successful update affecting no destination. The clinic explains how deferred references can fail at commit. A second worksheet reconstructs interleaved jobs and excludes a synthetic note.
- **Gap and claim check** The console example deliberately mixes diagnostic and data output. The separate `publish` and child-logger snippets lack the runnable marker, so the example check does not cover the two together. A reference to Pino’s moving main branch leaves the installed behavior to confirm.
- **Change and acceptance** Register a local integration case. Fail replacement after a committed batch, recover the same version without reinserting, parse each data line and reconcile the correlation ID and all counts. Reject any extra log field, diagnostic in the data file or copied note.
- **Evidence** `content/lessons/fetch.json:435-458`, `content/lessons/fetch.json:461-468`, `content/lessons/fetch.json:475-497`, `content/lessons/fetch.json:525-534`, `content/clinics/fetch.json:62-76`, `content/drills/05.json:219-239`, `content/assessments/fetch-data.json:171-209`, `content/steps/04-extraction.json:638-681`, `docs/curriculum/data/lessons.json:2952-3009`, `content/project-applications.json:180-184`, `content/project-applications.json:200-204`, `scripts/build-reader.mjs:238-249`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PASS | PASS | UNVERIFIED |

<a name="lesson-063"></a>

### 063 · L-http-tests · آزمون و معماری scraper مستقل

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#063--l-http-tests) · [P-009](PROJECTS_AND_LABS_AUDIT.md#p-009--reservoir-http-pipeline) · [P-010](PROJECTS_AND_LABS_AUDIT.md#p-010--bounded-breadth-first-atlas) · [P-A](PROJECTS_AND_LABS_AUDIT.md#p-a--price-intelligence) · [Index](#find-a-lesson)

**PARTIAL · P1** Split acquisition, parsing, state and orchestration. Test schema failure, cancellation, restart logic and cleanup with local fixtures.

- **Entry and handoff** `L-http-output`, `L-node-lifecycle`. Use durable-state expectations and process cleanup in `L-browser-replay`, `L-crawlee-core` and `L-test-layers`. P-009, P-010 and P-A each require a counterexample to a passing count or value.
- **Observed** The registered model records `a,b,b` and three closes. The manual Vitest pair distinguishes cancellation at 49 and 50 ms. The clinic exposes reused mock arguments and the cover worksheet catches an own key set to `undefined`. The exercise asks which mutation survives an ordinary timeout test.
- **Gap and claim check** Vitest examples require extracting a separate module and test file. The registered programs exercise in-memory coordination and reader cancellation. Real restart and simultaneous processing and close errors are discussed but left outside this executable contract.
- **Change and acceptance** Bundle the Vitest exercise with an isolated persistent store. Require a new process to request only `b` after a fault, both causes to survive a second cleanup error, and tests to fail if the post-read abort guard or unconditional close disappears.
- **Evidence** `content/lessons/fetch.json:542-558`, `content/lessons/fetch.json:561-572`, `content/lessons/fetch.json:575-586`, `content/lessons/fetch.json:590-601`, `content/lessons/fetch.json:637-646`, `content/clinics/fetch.json:77-91`, `content/drills/05.json:240-260`, `content/assessments/fetch-data.json:210-248`, `content/steps/04-extraction.json:682-725`, `docs/curriculum/data/lessons.json:3010-3055`, `content/project-applications.json:225-229`, `content/project-applications.json:265-269`, `content/project-applications.json:635-639`, `scripts/build-reader.mjs:238-249`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | UNVERIFIED |

<a name="lesson-064"></a>

### 064 · L-pw-lifecycle · نصب و عمر Browser/Context/Page

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#064--l-pw-lifecycle) · [P-015](PROJECTS_AND_LABS_AUDIT.md#p-015--rendered-train-departures) · [Index](#find-a-lesson)

**PARTIAL · P2** Diagnose package, launch, navigation and extraction failures while preserving browser, context and page ownership.

- **Entry and handoff** `L-browser-state`, `L-async-cancel`, `L-node-lifecycle`, `L-node-packages`. Use cancellation, package setup and cleanup before `L-pw-locators` and `L-pw-storage`. P-015 borrows a shared Chrome process and owns each context.
- **Observed** The pinned Playwright version matches the manifest. A local data URL exposes a real page, duplicate counts and unsafe integers. The clinic contrasts an implicit context with an explicitly owned one. The environment worksheet isolates a missing system library.
- **Gap and claim check** The short example can label a close error as extraction or replace the first cause. The prose explicitly flags this. The setup drill calls default `launch()` while the example and project select Chrome. Only the selected channel was exercised by that example.
- **Change and acceptance** Record the channel and browser version on the offline readiness check. Combine an invalid count and a controlled close failure, retain both operation names, and prove a second job can still use the shared browser before its owner closes it once.
- **Evidence** `content/lessons/browser.json:7-23`, `content/lessons/browser.json:26-38`, `content/lessons/browser.json:42-53`, `content/lessons/browser.json:81-90`, `content/clinics/browser.json:2-16`, `content/drills/06.json:2-29`, `content/assessments/browser.json:2-53`, `content/steps/04-extraction.json:726-757`, `docs/curriculum/data/lessons.json:3056-3112`, `content/project-applications.json:430-434`, `package.json:48-56`, `projects/11/browser.mjs:5-33`, `projects/11/P-015.mjs:54-64`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PASS | UNVERIFIED |

<a name="lesson-065"></a>

### 065 · L-pw-locators · Locator، navigation و انتظار

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#065--l-pw-locators) · [P-015](PROJECTS_AND_LABS_AUDIT.md#p-015--rendered-train-departures) · [Index](#find-a-lesson)

**PARTIAL · P2** Use scoped locators, actionability, URL predicates and revision-specific terminal states to decide when to read rendered data.

- **Entry and handoff** `L-pw-lifecycle`, `L-dom-parsing`. Move from DOM structure and page ownership to `L-pw-network`, `L-pw-interaction` and `L-crawlee-tools`. P-015 asks for an unambiguous timetable button.
- **Observed** A live locator survives replacing the entire list. A delay change and malformed `B2` separate timing from content. The clinic isolates R7 from R70. Worksheets distinguish an early `all()` array, a read-only field, rejection and missing response.
- **Gap and claim check** The prose correctly limits the runnable handler to one click because it captures the original list. P-015’s application describes another button, yet its fixture has one button and the solution searches the entire page. Its successful cases leave repeated revision and competing controls untested.
- **Change and acceptance** Add a repeatable offline case with reordered controls. Make the first result stale but visible, then return an empty revision with its own confirmation. Require only the target region to change, no stale row to escape and a missing confirmation to remain unresolved.
- **Evidence** `content/lessons/browser.json:98-114`, `content/lessons/browser.json:117-129`, `content/lessons/browser.json:133-144`, `content/lessons/browser.json:176-185`, `content/clinics/browser.json:17-31`, `content/drills/06.json:30-64`, `content/assessments/browser.json:54-118`, `content/steps/04-extraction.json:758-789`, `docs/curriculum/data/lessons.json:3113-3160`, `content/project-applications.json:410-414`, `projects/11/P-015.mjs:9-25`, `projects/11/P-015.mjs:27-41`, `projects/11/P-015.mjs:54-64`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-066"></a>

### 066 · L-pw-network · رویداد، response و interception

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#066--l-pw-network) · [P-019](PROJECTS_AND_LABS_AUDIT.md#p-019--confirmed-sales-download) · [Index](#find-a-lesson)

**PARTIAL · P1** Observe and locally fulfill selected requests, match responses before clicks and separate transport, status, body and display evidence.

- **Entry and handoff** `L-pw-locators`, `L-http-message`, `L-web-evidence`. Combine locator and HTTP reasoning for `L-pw-debug` and `L-event-streams`. P-019 proposes a late branch response.
- **Observed** The route permits two exact local GETs and blocks service workers. Matching excludes status so a 503 remains observable. The clinic ties a redirect to the initiating request, the worksheet reverses same-path conversions and fieldwork counts events independently of display.
- **Gap and claim check** The lesson correctly limits the global text check to a single output and warns that routing changes cache behavior. P-019 serves only the west data path and waits for a download, leaving the same-path concurrent scenario in its application prompt untested.
- **Change and acceptance** Add paired offline responses with the same path and different synthetic run IDs. Reverse arrival order, keep another card at the expected value and require the current card alone to match. Classify a complete 503, broken transfer and missing event separately.
- **Evidence** `content/lessons/browser.json:193-209`, `content/lessons/browser.json:212-228`, `content/lessons/browser.json:232-243`, `content/lessons/browser.json:275-283`, `content/clinics/browser.json:32-46`, `content/drills/06.json:65-85`, `content/assessments/browser.json:119-157`, `content/steps/04-extraction.json:790-821`, `docs/curriculum/data/lessons.json:3161-3211`, `content/fieldwork.json:413-448`, `content/project-applications.json:515-519`, `projects/11/P-019.mjs:18-29`, `projects/11/P-019.mjs:44-62`, `projects/11/P-019.mjs:78-94`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-067"></a>

### 067 · L-pw-interaction · Frame، shadow، dialog و download

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#067--l-pw-interaction) · [P-016](PROJECTS_AND_LABS_AUDIT.md#p-016--joining-frame-and-shadow-inventory) · [P-019](PROJECTS_AND_LABS_AUDIT.md#p-019--confirmed-sales-download) · [Index](#find-a-lesson)

**PARTIAL · P1** Select nested frames and open shadow components, handle dialogs, verify downloaded bytes and manipulate synthetic file selections.

- **Entry and handoff** `L-pw-locators`, `L-browser-origin`, `L-node-io`. Apply scoped locators, document boundaries and buffers to P-016 and P-019. No later lesson lists this one as required. Popup selection appears in the clinic.
- **Observed** The eleven-byte fixture detects equal-length corruption and uses a controlled destination. The clinic separates two openers from one opener with two children. The worksheets distinguish a late cancellation from successful cancellation and test exact UTF-8 file totals.
- **Gap and claim check** The changed prompt path is explained as a download timeout. In P-019 the wait is chosen by the requested approval before the actual dialog is checked. An unexpected prompt with approval requested is dismissed while the combined wait still expects a download. Its cancellation test sets approval false in advance.
- **Change and acceptance** Exercise a changed prompt with approval requested. Record explicit refusal before timeout, publish no file, and settle outstanding waits. In a separate two-popup case reverse opening and readiness order and accept only the verified child under one deadline.
- **Evidence** `content/lessons/browser.json:291-307`, `content/lessons/browser.json:310-322`, `content/lessons/browser.json:326-337`, `content/lessons/browser.json:369-380`, `content/clinics/browser.json:47-61`, `content/drills/06.json:86-120`, `content/assessments/browser.json:158-222`, `content/steps/04-extraction.json:822-859`, `docs/curriculum/data/lessons.json:3212-3264`, `content/project-applications.json:440-444`, `content/project-applications.json:505-509`, `projects/11/P-016.mjs:17-42`, `projects/11/P-019.mjs:53-74`, `projects/11/P-019.mjs:78-94`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PARTIAL | PASS | UNVERIFIED |

<a name="lesson-068"></a>

### 068 · L-pw-storage · احراز هویت مجاز و جداسازی نشست

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#068--l-pw-storage) · [P-018](PROJECTS_AND_LABS_AUDIT.md#p-018--isolated-synthetic-reader-preferences) · [Index](#find-a-lesson)

**PARTIAL · P1** Check synthetic preference isolation on a fixed origin, stop on a denied or unrecognized panel, and minimize retained evidence.

- **Entry and handoff** `L-pw-lifecycle`, `L-http-session`, `L-rights`, `L-pw-locators`, `L-pw-network`. Bring browser state, rights and response checks into `L-security-data`. P-018 includes parallel isolated contexts and a shared-context negative control.
- **Observed** A selected color must be absent before writing. The clinic separates a writer’s storage change from notifications to other pages. The worksheets limit collection to a single comparison and distinguish expiry, role and a stale greeting. The lesson correctly bounds the meaning of 401.
- **Gap and claim check** The level-four plan asks for two synthetic credentials with separate storage state. The lesson explicitly models declared decisions and avoids full snapshots. P-018 uses display preferences only. Passing either case cannot support a claim of implementing identity verification.
- **Change and acceptance** Align the objective with the safe exercise. Require two distinct synthetic decision records, reversed completion order, 401, 403 and an invalid 200. Denials must stop before data processing, with zero extra reads or retries and only labeled outcomes retained.
- **Evidence** `content/lessons/browser.json:388-404`, `content/lessons/browser.json:407-419`, `content/lessons/browser.json:423-434`, `content/lessons/browser.json:462-472`, `content/clinics/browser.json:62-76`, `content/drills/06.json:121-141`, `content/assessments/browser.json:223-261`, `content/steps/04-extraction.json:860-891`, `docs/curriculum/data/lessons.json:3265-3325`, `content/project-applications.json:480-484`, `projects/11/P-018.mjs:16-35`, `projects/11/P-018.mjs:38-49`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | FAIL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-069"></a>

### 069 · L-pw-debug · evaluation، trace و شکست مرورگر

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#069--l-pw-debug) · [P-017](PROJECTS_AND_LABS_AUDIT.md#p-017--browser-recovery-and-attempt-accounting) · [P-019](PROJECTS_AND_LABS_AUDIT.md#p-019--confirmed-sales-download) · [P-A](PROJECTS_AND_LABS_AUDIT.md#p-a--price-intelligence) · [Index](#find-a-lesson)

**PARTIAL · P1** Transfer serializable values from a page, capture traces and screenshots, distinguish failure domains and set resource budgets.

- **Entry and handoff** `L-pw-network`, `L-node-debug`. Use event histories and Node debugging for `L-browser-replay` and `L-test-layers`. P-017 exercises page replacement. P-019 and P-A ask for the first discrepancy between inputs and display.
- **Observed** The registered case checks safe multiplication at both boundaries and captures temporary evidence. The clinic locates the loss of NaN during JSON conversion. Worksheets separate crashes from script errors, image area from bytes and live handles from measured memory.
- **Gap and claim check** The lesson warns about the limits of nonempty files. Both it and P-017 test trace size. P-017 deliberately closes a page and asserts zero remaining contexts. Neither check establishes that a learner can interpret a new trace, budget browser process memory or recover an unexpected disconnect.
- **Change and acceptance** Give an unseen synthetic trace and separate host log. Require the first divergent action, a bounded fresh-context rerun, and peak and post-cleanup measurements for equal batches. Decline a second recovery or an operation whose prior effect remains unknown.
- **Evidence** `content/lessons/browser.json:480-496`, `content/lessons/browser.json:499-515`, `content/lessons/browser.json:519-530`, `content/lessons/browser.json:562-575`, `content/clinics/browser.json:77-91`, `content/drills/06.json:142-197`, `content/assessments/browser.json:262-365`, `content/steps/04-extraction.json:892-935`, `docs/curriculum/data/lessons.json:3326-3379`, `content/project-applications.json:455-459`, `content/project-applications.json:500-504`, `content/project-applications.json:640-644`, `projects/11/P-017.mjs:15-36`, `projects/11/P-017.mjs:70-85`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PASS | PASS | UNVERIFIED |

<a name="lesson-070"></a>

### 070 · L-browser-replay · آزمون مرورگر با پاسخ محلی و بازپخش HAR

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#070--l-browser-replay) · [P-017](PROJECTS_AND_LABS_AUDIT.md#p-017--browser-recovery-and-attempt-accounting) · [Index](#find-a-lesson)

**PARTIAL · P2** Replay synthetic requests via a function and two read-only HAR files, then separate display defects from extraction failures.

- **Entry and handoff** `L-pw-debug`, `L-http-tests`. Use host-versus-page debugging and independently specified assertions. P-017 extends the error cases on paper. No required downstream lesson consumes this work.
- **Observed** The six-case matrix includes zero, wrong type, malformed JSON, 503 and no response. Both archives run twice in fresh offline contexts. Failed request plus rejected fetch is a stronger witness than unchanged text. The clinic exposes that false positive with a changed POST body.
- **Gap and claim check** The examples bound their claims to synthetic traffic. P-017 uses a function route and page loss, leaving HAR matching outside its checks. The English concept label is truncated to “and HAR”, obscuring retrieval of the named skill.
- **Change and acceptance** Repair the index label and add an unseen archive pair to P-017. Count a matching zero response, a rejected changed body and a visible stale zero separately. A deliberately wrong multiplier must fail the fixed reference without any external request.
- **Evidence** `content/lessons/expansion-replay.json:7-31`, `content/lessons/expansion-replay.json:69-85`, `content/lessons/expansion-replay.json:88-107`, `content/lessons/expansion-replay.json:139-144`, `content/clinics/expansion-core.json:47-61`, `content/drills/expansion-replay.json:2-8`, `content/assessments/extensions.json:80-92`, `content/steps/04-extraction.json:936-985`, `docs/curriculum/data/lessons.json:3380-3420`, `content/project-applications.json:460-464`, `projects/11/P-017.mjs:15-35`, `projects/11/browser.mjs:13-33`, `docs/curriculum/data/concepts.json:7608-7617`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PARTIAL | UNVERIFIED |

<a name="lesson-071"></a>

### 071 · L-event-streams · دادهٔ زنده: مرز پیام در SSE و WebSocket

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#071--l-event-streams) · [P-019](PROJECTS_AND_LABS_AUDIT.md#p-019--confirmed-sales-download) · [Index](#find-a-lesson)

**PARTIAL · P1** Reconstruct UTF-8 and multiline SSE, inspect browser WebSocket messages from a simulated peer and model bounded queues, gaps and receipts.

- **Entry and handoff** `L-node-io`, `L-pw-network`, `L-async-budget`. Combine byte handling, network events and budgets. P-019 adds a paper sequence. No required downstream lesson integrates this stream with a durable store.
- **Observed** One parser checks every two-part split of a bounded fixture. The LF-only generator delivers before reading the tail. The clinic shows two orders sharing one event ID. The worksheet changes queue-drain timing. The browser example explicitly limits evidence to the message layer.
- **Gap and claim check** The slow-consumer simulation accepts validated IDs and drains after input. It does not exercise changed payloads, a failed durable save, reconnection or a sustained producer. The fieldwork key needs its own explicit uniqueness assumption in light of the inherited-ID case. P-019 downloads a single file.
- **Change and acceptance** Use a local replay log with inherited transport IDs and distinct business keys. Force overflow and failure between receipt and commit. Resume after the last contiguous durable write, retain both orders, stop on changed content and report any unrecoverable interval.
- **Evidence** `content/lessons/expansion-event-streams.json:36-63`, `content/lessons/expansion-event-streams.json:67-79`, `content/lessons/expansion-event-streams.json:112-134`, `content/lessons/expansion-event-streams.json:138-149`, `content/lessons/expansion-event-streams.json:185-191`, `content/clinics/expansion-core.json:62-76`, `content/drills/expansion-event-streams.json:2-8`, `content/assessments/extensions.json:93-105`, `content/steps/04-extraction.json:986-1035`, `docs/curriculum/data/lessons.json:3421-3466`, `content/fieldwork.json:449-484`, `content/project-applications.json:510-514`, `projects/11/P-019.mjs:18-29`, `projects/11/P-019.mjs:78-94`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PARTIAL | PARTIAL | UNVERIFIED |

<a name="lesson-072"></a>

### 072 · L-crawlee-core · RequestQueue، handler و router

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#072--l-crawlee-core) · [P-020](PROJECTS_AND_LABS_AUDIT.md#p-020--crawlee-routing-by-evidence) · [Index](#find-a-lesson)

**PARTIAL · P1** Use Crawlee’s queue, router and dataset to distinguish discovery, unique work, retries, output effects and a last-value store.

- **Entry and handoff** `L-http-tests`. Start with testable module boundaries. `L-crawlee-tools`, `L-crawlee-policy` and `L-crawlee-ops` reuse this model. P-020 gives each extraction stage its own key.
- **Observed** A real BasicCrawler retries B before writing and suppresses the second A. The router preserves evidence before trimming. The clinic diagnoses a correction discarded under the old key. Worksheets test prefix recovery, an in-flight job and swallowed write failure. The version matches the manifest.
- **Gap and claim check** The standalone comparison is a design discussion. P-020 disallows duplicate input paths, sets retries to zero and collects arrays. Its acceptance cannot validate equivalent retry behavior, repeated proposals for each stage or the effect of a failure after appending.
- **Change and acceptance** Require paired implementations on the same saved inputs. Inject failure on both sides of a write, compare attempts and persisted business keys, detect an accidental shared stage key and withhold a report when the stored prefix diverges.
- **Evidence** `content/lessons/browser.json:583-603`, `content/lessons/browser.json:606-626`, `content/lessons/browser.json:629-640`, `content/lessons/browser.json:676-688`, `content/clinics/browser.json:92-106`, `content/drills/06.json:198-246`, `content/assessments/crawling.json:2-92`, `content/steps/05-engineering.json:2-45`, `docs/curriculum/data/lessons.json:3467-3513`, `content/fieldwork.json:485-520`, `content/project-applications.json:530-534`, `package.json:48-55`, `projects/11/P-020.mjs:35-48`, `projects/11/P-020.mjs:53-85`, `projects/11/P-020.mjs:89-107`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-073"></a>

### 073 · L-crawlee-tools · انتخاب نوع crawler

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#073--l-crawlee-tools) · [P-020](PROJECTS_AND_LABS_AUDIT.md#p-020--crawlee-routing-by-evidence) · [Index](#find-a-lesson)

**PARTIAL · P1** Choose the lightest reader that satisfies the field contract and reason about the cost of a conditional browser fallback.

- **Entry and handoff** `L-crawlee-core`, `L-cheerio-select`, `L-pw-locators`. Compare queue stages using Cheerio selection and Playwright readiness. This is a terminal tool-choice branch. P-020 implements a rule on a BasicCrawler router.
- **Observed** The local server feeds both real crawler classes the same static and computed documents. The clinic catches equal totals assigned to the wrong halls. Worksheets preserve leading zeros and reject the previous ticket’s ready number. The cost calculation is explicitly synthetic.
- **Gap and claim check** No measured cost per valid row is produced. P-020 performs an explicit handoff and does not run the adaptive class. It also calls a delivered 503 a transport failure, conflicting with the earlier HTTP distinctions and baking the discrepancy into the assertion.
- **Change and acceptance** Separate received 503 from an absent response in the shared contract. On an unseen mixture of stale, static and rendered prices compare cold and warm cost, peak memory, incorrect acceptances and unnecessary browser runs. Permit fallback only with quality preserved.
- **Evidence** `content/lessons/browser.json:696-712`, `content/lessons/browser.json:715-727`, `content/lessons/browser.json:731-742`, `content/lessons/browser.json:770-779`, `content/clinics/browser.json:107-121`, `content/drills/06.json:247-267`, `content/assessments/crawling.json:93-131`, `content/steps/05-engineering.json:46-71`, `docs/curriculum/data/lessons.json:3514-3564`, `content/project-applications.json:525-529`, `projects/11/P-020.mjs:7-19`, `projects/11/P-020.mjs:53-81`, `projects/11/P-020.mjs:89-106`, `content/lessons/expansion-replay.json:23-31`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PARTIAL | PARTIAL | UNVERIFIED |

<a name="lesson-074"></a>

### 074 · L-crawlee-policy · نشست، concurrency و شکست

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#074--l-crawlee-policy) · [P-020](PROJECTS_AND_LABS_AUDIT.md#p-020--crawlee-routing-by-evidence) · [Index](#find-a-lesson)

**PARTIAL · P1** Account separately for handler retries, parallel work, temporary state and committed effects.

- **Entry and handoff** `L-http-policy`, `L-async-budget`, `L-crawlee-core`. Combine the HTTP budget and queue model before `L-crawlee-ops`. P-020 asks how a single budget follows a book into its rendering stage.
- **Observed** Four real handler calls expose an append total of 19 against 12 by key. The permanent missing field ends without retry. The clinic shows how an explicit zero is lost to `||`. Worksheets distinguish state by batch, count hidden reads and test premature repair tickets.
- **Gap and claim check** The lesson explicitly disables the session pool and limits the Map to a single process. Per-batch state isolation and cross-stage accounting remain paper demonstrations. P-020 configures zero retries, leaving its proposed shared budget untested.
- **Change and acceptance** Instrument a local queue with two independent display-unit records, a transient read and a rejected render. Spend at most three actual attempts across both stages, reset units between batches, retain each current price once and issue exactly one final repair ticket.
- **Evidence** `content/lessons/browser.json:787-803`, `content/lessons/browser.json:806-822`, `content/lessons/browser.json:826-837`, `content/lessons/browser.json:869-878`, `content/clinics/browser.json:122-136`, `content/drills/06.json:268-295`, `content/assessments/crawling.json:132-183`, `content/steps/05-engineering.json:72-109`, `docs/curriculum/data/lessons.json:3565-3618`, `content/project-applications.json:535-539`, `projects/11/P-020.mjs:53-85`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-075"></a>

### 075 · L-crawlee-ops · strategy، persistence و lifecycle

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#075--l-crawlee-ops) · [P-021](PROJECTS_AND_LABS_AUDIT.md#p-021--fair-priority-scheduling) · [Index](#find-a-lesson)

**PARTIAL · P2** Reopen a named queue and result store after a controlled stop and reconcile pending, handled, failed and successful work.

- **Entry and handoff** `L-crawlee-policy`, `L-http-output`, `L-crawlee-core`. Use explicit write completion and retry counts in `L-frontier-scope`. P-021 asks learners to place a reserved job outside the waiting set.
- **Observed** The second phase reopens storage without reseeding. Three handled items include a format failure. A separate histogram example distinguishes four retried jobs from five retries. The clinic shows why competing workers can overspend a nominal start limit and the worksheet tests delayed closure.
- **Gap and claim check** The text correctly confines the experiment to two clients in one process. Successful reopening leaves a cut between result, child admission and acknowledgement untested. P-021 dispatches jobs on a virtual clock with no durable queue or active-write state.
- **Change and acceptance** Supply three saved snapshots taken after the parent write, after the first child and after acknowledgement. Require the learner to recover identical final keys, show which child was pending in each case and identify an inconsistent acknowledged parent with a missing outcome.
- **Evidence** `content/lessons/browser.json:886-902`, `content/lessons/browser.json:905-924`, `content/lessons/browser.json:928-939`, `content/lessons/browser.json:975-986`, `content/clinics/browser.json:137-151`, `content/drills/06.json:296-330`, `content/assessments/crawling.json:184-248`, `content/steps/05-engineering.json:110-153`, `docs/curriculum/data/lessons.json:3619-3671`, `content/project-applications.json:550-554`, `projects/21/P-021.mjs:12-41`, `projects/21/P-021.mjs:44-53`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-076"></a>

### 076 · L-frontier-scope · Frontier، normalization و دامنه

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#076--l-frontier-scope) · [P-003](PROJECTS_AND_LABS_AUDIT.md#p-003--rail-link-scope-and-identity) · [Index](#find-a-lesson)

**PARTIAL · P2** Preserve original references and fetch URLs while deciding equivalence, scope and depth independently.

- **Entry and handoff** `L-crawlee-ops`, `L-http-url`. URL resolution and admission history lead to `L-frontier-discovery`. P-003 verifies the rail branch and both ordered stops.
- **Observed** The first program mutates a copy for comparison, preserving the source tag in the fetch URL. A second program revisits saved edges when a shallower path exposes a brush. The clinic contrasts ordered stops with unordered tags. Worksheets vary the document base, redirect base and admission capacity.
- **Gap and claim check** The examples carefully condition equivalence on the fixture. P-003 fixes one base, uses the complete resolved URL for deduplication and records later anchors as errors. The project cannot show a separate normalization rule, multiple discoverers and improved depth cooperating.
- **Change and acceptance** Add two saved parents and two views of a single trip. Preserve both edges, fetch one representative, discover a new permitted child on the shorter path and create a separate trip only when the ordered stops change.
- **Evidence** `content/lessons/data.json:7-23`, `content/lessons/data.json:26-41`, `content/lessons/data.json:45-56`, `content/lessons/data.json:84-93`, `content/clinics/data.json:2-16`, `content/drills/07.json:2-43`, `content/assessments/crawling.json:249-326`, `content/steps/05-engineering.json:154-185`, `docs/curriculum/data/lessons.json:3672-3720`, `content/project-applications.json:75-79`, `projects/01/P-003/solution.mjs:4-27`, `projects/01/P-003/acceptance.mjs:4-12`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-077"></a>

### 077 · L-frontier-discovery · کشف لینک، sitemap و پایان crawl

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#077--l-frontier-discovery) · [P-022](PROJECTS_AND_LABS_AUDIT.md#p-022--per-source-scheduling) · [Index](#find-a-lesson)

**PARTIAL · P1** Bound sitemap discovery, pagination and recorded scrolling while distinguishing a loop, a reused page and a protective stop.

- **Entry and handoff** `L-frontier-scope`. `L-frontier-schedule` and `L-discovery-protocols` inherit page identity. P-022 asks for all discovery witnesses, including a rejected candidate.
- **Observed** Three programs count new products, reveal two unseen products after a quiet stop, and distinguish an open path from a completed branch. The clinic isolates the same token in two regions. Worksheets vary an omitted date, a deletion before an offset and an observer that remains inside.
- **Gap and claim check** The clinic explicitly refers to `L-http-pages` for opaque cursors. The plan and concept edges require only scope. P-022 accepts already listed jobs, so scheduling can pass with no discovery ledger. The scroll example starts after successful loads, leaving trigger and timeout handling to paper.
- **Change and acceptance** Route the cursor prerequisite into this lesson. Give two saved regions sharing one token, an empty page with continuation and one stalled load. Require all valid IDs, independent stop reasons, a retained continuation and an explicit unknown-coverage flag for the stall.
- **Evidence** `content/lessons/data.json:101-117`, `content/lessons/data.json:120-138`, `content/lessons/data.json:142-153`, `content/lessons/data.json:173-179`, `content/clinics/data.json:17-31`, `content/drills/07.json:44-78`, `content/assessments/crawling.json:327-391`, `content/steps/05-engineering.json:186-211`, `docs/curriculum/data/lessons.json:3721-3763`, `content/project-applications.json:570-574`, `content/prerequisites/node-crawl.json:370-389`, `projects/21/P-022.mjs:11-49`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PARTIAL | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-078"></a>

### 078 · L-frontier-schedule · fingerprint، priority و queue

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#078--l-frontier-schedule) · [P-021](PROJECTS_AND_LABS_AUDIT.md#p-021--fair-priority-scheduling) · [Index](#find-a-lesson)

**PARTIAL · P2** Separate address, content and event identity, then measure starvation, group dependencies and deadline costs.

- **Entry and handoff** `L-frontier-discovery`. Take the current-run URL set into `L-frontier-recovery` and `L-crawl-traps`. P-021 implements a finite burst policy with explicit arrival times.
- **Observed** The program compares exact text within each candidate bucket and keeps source references. Equal throughput hides a waiting normal job. A second scheduler skips blocked work. The clinic demonstrates the cost of last-in-first-out ties. Worksheets reverse conflicting counts and contrast deadline and duration ordering.
- **Gap and claim check** The lesson counts every urgent selection, whereas P-021 accumulates a streak only while a routine job waits. Both match the provided initial backlog. Their behavior can diverge on a late arrival. The concept metadata for fingerprinting lists rate-control and crawler sources despite a better Node citation in the body.
- **Change and acceptance** State when the quota clock starts. With burst two, offer two urgent jobs before a routine job joins continuing urgent work. Assert whether routine starts at tick two or four under each rule. Check that shared text retains both source IDs.
- **Evidence** `content/lessons/data.json:187-199`, `content/lessons/data.json:202-214`, `content/lessons/data.json:217-234`, `content/lessons/data.json:267-273`, `content/clinics/data.json:32-46`, `content/drills/07.json:79-113`, `content/assessments/crawling.json:392-456`, `content/steps/05-engineering.json:212-243`, `docs/curriculum/data/lessons.json:3764-3806`, `content/project-applications.json:545-549`, `projects/21/P-021.mjs:26-40`, `projects/21/P-021.mjs:44-52`, `docs/curriculum/data/concepts.json:8579-8597`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-079"></a>

### 079 · L-frontier-recovery · فشار برگشتی، state و بودجه

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#079--l-frontier-recovery) · [P-022](PROJECTS_AND_LABS_AUDIT.md#p-022--per-source-scheduling) · [Index](#find-a-lesson)

**PARTIAL · P1** Combine pressure from a slow writer, per-source start limits, memory accounting and recovery across a gap in acknowledgements.

- **Entry and handoff** `L-frontier-schedule`, `L-async-budget`, `L-node-lifecycle`, `L-async-composition`. Apply async composition and lifecycle control in `L-discovery-protocols`, `L-reliability-recovery` and `L-distributed-lease`. P-022 correctly separates each source’s availability and next permitted start.
- **Observed** The virtual clock reveals five blocked observations of one waiting job. The clinic explains three duplicate bytes after an unnecessary resend. Worksheets test a rolling window, stale completion and overlapping memory totals. Fieldwork advances from 2 to 5 only with receipts for the intervening jobs.
- **Gap and claim check** Separate demonstrations preserve a Map across a thrown exception and simulate fixed-size work. The text limits that evidence explicitly. P-022 has no shared writer, byte accounting or restart, so it cannot expose a recovered rate window or a queue that fits by count and overflows by size.
- **Change and acceptance** Combine the two aliases with a local slow writer. Stop after a write before acknowledgement, reopen from saved state and compare against a clean run. Require no lost keys, no early starts, an explicit oversized-item decision and separate queued, retained and active byte peaks.
- **Evidence** `content/lessons/data.json:281-297`, `content/lessons/data.json:300-318`, `content/lessons/data.json:322-340`, `content/lessons/data.json:360-369`, `content/clinics/data.json:47-61`, `content/drills/07.json:114-155`, `content/assessments/crawling.json:457-534`, `content/steps/05-engineering.json:244-281`, `docs/curriculum/data/lessons.json:3807-3865`, `content/fieldwork.json:521-555`, `content/project-applications.json:560-564`, `projects/21/P-022.mjs:11-49`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-080"></a>

### 080 · L-discovery-protocols · کشف منبع، Sitemap و سیاست ادب

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#080--l-discovery-protocols) · [P-022](PROJECTS_AND_LABS_AUDIT.md#p-022--per-source-scheduling) · [Index](#find-a-lesson)

**PARTIAL · P1** Reconcile sitemap, feed and link evidence with permission, crawler rules, scheduling limits and incomplete coverage.

- **Entry and handoff** `L-rights`, `L-http-policy`, `L-cheerio-structure`, `L-frontier-discovery`, `L-frontier-recovery`, `L-time-basics`. Combine authorization, HTTP timing, XML selection and frontier state for `L-crawl-traps`. P-022 separately checks start and completion times.
- **Observed** The examples retain two sitemap witnesses, two feed identities for one URL and all nine final proposals. The clinic reverses update and arrival order. The drill budgets control files separately. The 429 worksheet correctly distinguishes a permitted retry from a successful response.
- **Gap and claim check** The decision code receives the robots verdict and the feed code uses fragments. The restored schedule is printed while the original map still controls starts, a limitation the steps disclose. One L4 worksheet cannot test these integrations. The English index label ends at “Sitemap and”.
- **Change and acceptance** Repair the label and supply separate local policy records, feed fragments and a saved scheduler state. Resume in a fresh process with the original state unavailable. Require all witnesses, zero dispatches for unresolved permission, the original retry count and no start before the stored deadline.
- **Evidence** `content/lessons/expansion-discovery-protocols.json:7-35`, `content/lessons/expansion-discovery-protocols.json:41-59`, `content/lessons/expansion-discovery-protocols.json:63-88`, `content/lessons/expansion-discovery-protocols.json:126-144`, `content/lessons/expansion-discovery-protocols.json:176-185`, `content/clinics/expansion-core.json:77-91`, `content/drills/expansion-discovery-protocols.json:2-8`, `content/assessments/extensions.json:106-118`, `content/steps/05-engineering.json:282-319`, `docs/curriculum/data/lessons.json:3866-3926`, `content/project-applications.json:565-569`, `docs/curriculum/data/concepts.json:8911-8919`, `projects/21/P-022.mjs:11-49`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-081"></a>

### 081 · L-crawl-traps · دام‌های خزش و اندازه‌گیری پوشش

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#081--l-crawl-traps) · [P-012](PROJECTS_AND_LABS_AUDIT.md#p-012--source-specific-url-equivalence) · [Index](#find-a-lesson)

**PARTIAL · P1** Estimate facet growth, cap calendar expansion and distinguish unique coverage, observed freshness and fresh coverage.

- **Entry and handoff** `L-discovery-protocols`, `L-frontier-schedule`. Apply priority and source policy. This branch ends here. P-012 checks canonical keys, repeated tags and preserved sort values.
- **Observed** The BigInt estimate stops at a stated lower bound. The edition comparison keeps two versions and an unresolved target separate. The clinic exposes misleading averages across unequal halls. The assessment compares two policies under 16 attempts. Fieldwork gives 50%, 80% and 40% with different denominators.
- **Gap and claim check** Line 77 credits the attempt cap with preventing repeated execution. In the program `seen` rejects duplicate proposals and the cap limits total starts, including distinct ones. The fixture never fills all five waiting slots. P-012 groups supplied URLs without measuring queue expansion or coverage.
- **Change and acceptance** Correct the attribution. Offer a repeated book below budget and six distinct candidates before any dispatch. Require separate duplicate and capacity decisions, a peak queue of five or fewer, a count of deferred items and unknown reference coverage when the target list is withdrawn.
- **Evidence** `content/lessons/expansion-crawl-traps.json:7-22`, `content/lessons/expansion-crawl-traps.json:65-83`, `content/lessons/expansion-crawl-traps.json:87-110`, `content/lessons/expansion-crawl-traps.json:114-125`, `content/lessons/expansion-crawl-traps.json:157-163`, `content/clinics/expansion-core.json:92-106`, `content/drills/expansion-crawl-traps.json:2-8`, `content/assessments/extensions.json:119-131`, `content/steps/05-engineering.json:320-357`, `docs/curriculum/data/lessons.json:3927-3967`, `content/fieldwork.json:556-591`, `content/project-applications.json:350-354`, `projects/11/P-012.mjs:12-36`, `projects/11/P-012.mjs:39-53`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PARTIAL | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PARTIAL | PARTIAL | UNVERIFIED |

<a name="lesson-082"></a>

### 082 · L-data-model · مدل، schema و پاک‌سازی

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#082--l-data-model) · [P-013](PROJECTS_AND_LABS_AUDIT.md#p-013--inventory-snapshot-and-resume) · [Index](#find-a-lesson)

**PARTIAL · P1** Model observations at the right level, validate units and relationships, normalize Persian digits and preserve contradictory prices.

- **Entry and handoff** `L-cheerio-quality`, `L-http-output`. Use extracted fields and file validation in `L-data-lineage`, `L-data-storage`, `L-entity-resolution` and `L-documents-text`. P-013 uses inventory counts.
- **Observed** The converter validates grouping before removing separators, checks precision after conversion and preserves leading zeros. A separate search key illustrates Unicode equivalence. The clinic exposes a one-way field dependency. Worksheets test order reversal and an inflated six-of-six coverage claim.
- **Gap and claim check** The code assumes text tuples and stops at individual prices. P-013 explicitly keeps the first valid SKU and leaves disagreement to a challenge. Its required SKU shape excludes both numeric identifiers in the project application. These are distinct local contracts with no assessed conversion between them.
- **Change and acceptance** Specify the two identifier contracts and require a mapping or reasoned rejection. Add conflicting quantities to a valid SKU. Under the review policy, reversing pages must preserve both witnesses and withhold the disputed quantity while a separate zero remains publishable.
- **Evidence** `content/lessons/data.json:377-389`, `content/lessons/data.json:392-411`, `content/lessons/data.json:415-426`, `content/lessons/data.json:446-453`, `content/clinics/data.json:62-76`, `content/drills/07.json:156-204`, `content/assessments/fetch-data.json:249-339`, `content/steps/05-engineering.json:358-395`, `docs/curriculum/data/lessons.json:3968-4017`, `content/project-applications.json:370-374`, `projects/11/guide.json:17-21`, `projects/11/P-013.mjs:13-30`, `projects/11/P-013.mjs:51-69`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-083"></a>

### 083 · L-data-lineage · lineage، provenance و نسخهٔ داده

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#083--l-data-lineage) · [P-013](PROJECTS_AND_LABS_AUDIT.md#p-013--inventory-snapshot-and-resume) · [Index](#find-a-lesson)

**PARTIAL · P1** Link a report field to specific input bytes, timestamps, extractor and schema versions, then trace downstream effects of corrections.

- **Entry and handoff** `L-data-model`. Carry observation identity into `L-data-incremental`, `L-entity-resolution` and `L-documents-formats`. P-013 requests page, row and conversion version for both witnesses.
- **Observed** An added newline changes the archive comparison while preserving the parsed value. A dependency walk limits recomputation to affected outputs. The clinic resolves two plausible fields by unescaping the pointer in the right order. Worksheets reconstruct a lossy change from seconds to whole minutes.
- **Gap and claim check** The example prints the raw ID and tests only value equality in its final comparison. It explicitly limits pointer splitting to simple fields. P-013 records coordinates and a fixture version for restart, yet lacks a stable per-run extractor reference and a direct link from a duplicate failure to the winning record.
- **Change and acceptance** Supply two editions with equal page counts and reverse their array order in a new artifact. Reject an old pointer that names the wrong edition. From the saved release, reproduce both contributing records, name the extractor and list only affected reports after a correction.
- **Evidence** `content/lessons/data.json:461-477`, `content/lessons/data.json:480-495`, `content/lessons/data.json:499-510`, `content/lessons/data.json:530-538`, `content/clinics/data.json:77-91`, `content/drills/07.json:205-225`, `content/assessments/fetch-data.json:340-378`, `content/steps/05-engineering.json:396-421`, `docs/curriculum/data/lessons.json:4018-4058`, `content/project-applications.json:375-379`, `projects/11/P-013.mjs:13-30`, `projects/11/P-013.mjs:34-48`, `projects/11/lab.mjs:11-15`, `projects/11/lab.mjs:34-50`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-084"></a>

### 084 · L-data-incremental · تغییر، snapshot و تاریخچه

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#084--l-data-incremental) · [P-014](PROJECTS_AND_LABS_AUDIT.md#p-014--field-level-drift-alarms) · [P-024](PROJECTS_AND_LABS_AUDIT.md#p-024--change-events-from-accepted-snapshots) · [Index](#find-a-lesson)

**PARTIAL · P1** Distinguish absent items, failed details, new values and removals across comparable snapshots, then query a dated history.

- **Entry and handoff** `L-data-lineage`, `L-http-cache`, `L-sql-foundations`. Provenance, cache selection and SQL feed `L-entity-resolution`, `L-data-pipeline` and `L-documents-change`. P-014 measures invalid fields. P-024 compares complete revisions.
- **Observed** Switching only completeness changes C from unknown to removed. The SQL example selects the latest status before testing visibility. The clinic shows how a 304 paired with the wrong language invents a deletion. Worksheets reconstruct an inconsistent snapshot and a retrospective correction.
- **Gap and claim check** The two-absence rule is clearly a policy option. P-024 legitimately rejects an entire malformed revision and removes on one complete absence. Its supplied completeness flag and expected count cannot independently establish identical scope or reconstruct the two-witness rule. The SQL example expressly uses one time dimension.
- **Change and acceptance** Require a five-day replay with one incomplete day, two confirmed absences and a return. Verify the scope and page receipts, preserve both absence references and the old report, then replay the same input with no new removal. A changed branch must start a separate baseline.
- **Evidence** `content/lessons/data.json:546-562`, `content/lessons/data.json:565-585`, `content/lessons/data.json:589-607`, `content/lessons/data.json:627-637`, `content/clinics/data.json:92-106`, `content/drills/07.json:226-260`, `content/assessments/fetch-data.json:379-443`, `content/steps/05-engineering.json:422-465`, `docs/curriculum/data/lessons.json:4059-4111`, `content/project-applications.json:395-399`, `content/project-applications.json:610-614`, `projects/11/P-014.mjs:41-55`, `projects/21/P-024.mjs:12-44`, `projects/21/P-024.mjs:47-60`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PASS | UNVERIFIED |

<a name="lesson-085"></a>

### 085 · L-entity-resolution · تطبیق هویت و داوری تعارض میان منابع

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#085--l-entity-resolution) · [P-A](PROJECTS_AND_LABS_AUDIT.md#p-a--price-intelligence) · [Index](#find-a-lesson)

**PARTIAL · P1** Measure candidate loss, score shared evidence, reverse bad identity decisions and separate pair quality from group quality.

- **Entry and handoff** `L-data-incremental`, `L-data-lineage`, `L-data-model`. Apply versioned evidence to competing offers. This branch has no required successor. P-A asks about two package weights and a renamed product.
- **Observed** A second candidate pass recovers a spelling variant. The score is explicitly local. The clinic shows six incorrect pairs created by a single link. The drill and fieldwork price false merges and misses. The assessment keeps the fifth true pair in the denominator even when blocking excludes it.
- **Gap and claim check** The examples assume supplied labels and separate the scorer, votes and group replay. Generalization to held-out product families remains unmeasured. P-A tracks source and SKU separately, with package handling as a challenge. Its tests exercise no cross-source match, rejection or withdrawal.
- **Change and acceptance** Give a development catalog and a withheld family with the same display name across two weights. Freeze the rule before release. Require candidate recall, automatic and reviewed precision and recall, the cost table, and a reversible withdrawal that updates the affected price report without losing either offer.
- **Evidence** `content/lessons/expansion-entity-resolution.json:7-30`, `content/lessons/expansion-entity-resolution.json:36-69`, `content/lessons/expansion-entity-resolution.json:73-119`, `content/lessons/expansion-entity-resolution.json:123-144`, `content/lessons/expansion-entity-resolution.json:185-189`, `content/clinics/expansion-core.json:107-121`, `content/drills/expansion-entity-resolution.json:2-8`, `content/assessments/extensions.json:132-144`, `content/steps/05-engineering.json:466-509`, `docs/curriculum/data/lessons.json:4112-4157`, `content/fieldwork.json:592-626`, `content/project-applications.json:655-659`, `projects/21/guide.json:38-42`, `projects/21/P-A.mjs:4-10`, `projects/21/P-A.mjs:28-65`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PARTIAL | PARTIAL | UNVERIFIED |

<a name="lesson-086"></a>

### 086 · L-data-storage · SQLite، PostgreSQL و قالب‌ها

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#086--l-data-storage) · [P-008](PROJECTS_AND_LABS_AUDIT.md#p-008--transactional-warehouse-receipts) · [Index](#find-a-lesson)

**PARTIAL · P1** Compare transactional writes, isolation and export safety in SQLite, PostgreSQL, CSV and NDJSON.

- **Entry and handoff** `L-data-model`, `L-http-output`, `L-data-export-basic`. Connect a sale and a receipt to `L-data-pipeline`. P-008 asks what survives reopening a store.
- **Observed** The in-memory SQLite example rolls back a decrement, completes one sale and returns empty on the next. The clinic explains how two PostgreSQL 18 reads can report 14 open and 9 closed out of 20. Worksheets contrast conditional writes and NULL aggregates. The stream exercise counts bytes across split characters and retains a partial line.
- **Gap and claim check** The isolation explanation clearly scopes the database and mode. PostgreSQL conflicts are paper exercises. P-008 reopens a file and checks duplicate and conflicting events. Neither that check nor the in-memory sale establishes concurrent behavior. Quoting and flagging a suspect field leave its actual spreadsheet interpretation untested.
- **Change and acceptance** Run a local two-connection reservation exercise for the last unit. Require one durable sale and a reconciled rollback. Interrupt export on the second write, resume from byte 17, and verify one intact copy of each complete record. Check reviewed text in the intended import mode.
- **Evidence** `content/lessons/data.json:645-657`, `content/lessons/data.json:660-676`, `content/lessons/data.json:679-692`, `content/lessons/data.json:729-745`, `content/clinics/data.json:107-121`, `content/drills/07.json:261-302`, `content/assessments/fetch-data.json:444-521`, `content/steps/05-engineering.json:510-541`, `docs/curriculum/data/lessons.json:4158-4211`, `content/project-applications.json:215-219`, `projects/01/P-008/solution.mjs:11-42`, `projects/01/P-008/solution.mjs:49-65`, `projects/01/P-008/acceptance.mjs:5-23`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-087"></a>

### 087 · L-data-pipeline · transaction، consistency و migration

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#087--l-data-pipeline) · [P-013](PROJECTS_AND_LABS_AUDIT.md#p-013--inventory-snapshot-and-resume) · [P-A](PROJECTS_AND_LABS_AUDIT.md#p-a--price-intelligence) · [P-B](PROJECTS_AND_LABS_AUDIT.md#p-b--research-monitor) · [Index](#find-a-lesson)

**PARTIAL · P1** Migrate prices, replay an upsert using batch receipts and distinguish rollback, lost acknowledgment, structural integrity and business correctness.

- **Entry and handoff** `L-data-storage`, `L-data-incremental`. Storage and revision history lead to `L-test-layers`, `L-reliability-recovery` and `L-ops-recovery`. P-013 applies checkpoints, P-A freshness and P-B a separate observation ledger.
- **Observed** Versioned SQLite examples distinguish two receipts from one effective price change. The savepoint exercise detects partial previews. The clinic explains why two NULL receipts produce 17 kilos. A worksheet stops a migration whose normalized codes collide despite retaining 200 grams.
- **Gap and claim check** The stated single-row preconditions matter. A new batch carrying a conflicting value at the same revision becomes stale, an ambiguity the text flags. The lesson models both sides of commit in memory. P-013 replaces a JSON file. The integrated project actually exits a child around SQLite publication, yet starts with the current schema.
- **Change and acceptance** Give a file with old rows, a delayed revision and an equal-revision conflict. Require a fresh process to reopen after each migration boundary, check schema and original rows, classify each receipt, and match the clean export byte for byte after replay.
- **Evidence** `content/lessons/data.json:753-768`, `content/lessons/data.json:772-791`, `content/lessons/data.json:795-810`, `content/lessons/data.json:830-843`, `content/clinics/data.json:122-136`, `content/drills/07.json:303-337`, `content/assessments/fetch-data.json:522-586`, `content/steps/05-engineering.json:542-585`, `docs/curriculum/data/lessons.json:4212-4259`, `content/project-applications.json:365-369`, `content/project-applications.json:645-649`, `content/project-applications.json:675-679`, `projects/11/P-013.mjs:34-56`, `projects/11/lab.mjs:34-50`, `projects/integrated/storage.mjs:32-66`, `projects/integrated/interrupt.mjs:5-26`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-088"></a>

### 088 · L-test-layers · لایه‌های آزمون و fixture

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#088--l-test-layers) · [P-009](PROJECTS_AND_LABS_AUDIT.md#p-009--reservoir-http-pipeline) · [Index](#find-a-lesson)

**PARTIAL · P1** Choose unit, integration, browser and end-to-end checks, and expose a misleading stub with an independent input contract.

- **Entry and handoff** `L-http-tests`, `L-pw-debug`, `L-data-pipeline`. Use the earlier HTTP tests, browser diagnostics and persistence path in `L-test-failure`. P-009 asks for both a 100% parser case and a full write failure.
- **Observed** A flat stub passes while both real nested titles become undefined. An asymmetric pair exposes reversed fields. The clinic explains why serializing NaN hides a defect. The browser worksheet requires separate region counts after a layout swap.
- **Gap and claim check** The stated book contract explicitly requires a nonblank identifier but only a textual title. The extractor also rejects titles empty after cleanup. That stricter rule appears implicitly. Browser and reopen steps are designed on paper. P-009 checks 0 and 101 and interrupts the store separately, leaving the exact 100% route unproved.
- **Change and acceptance** Specify cleaned-title emptiness explicitly. Require a student test that distinguishes spaces from a valid title and detects an early publish. Run the 100% page through the file boundary, fail only the write, preserve the prior file and verify the restored result in both interface orders.
- **Evidence** `content/lessons/reliability.json:7-23`, `content/lessons/reliability.json:26-45`, `content/lessons/reliability.json:49-59`, `content/clinics/reliability.json:2-16`, `content/drills/08.json:2-57`, `content/assessments/reliability.json:2-105`, `content/steps/05-engineering.json:586-623`, `docs/curriculum/data/lessons.json:4260-4315`, `content/project-applications.json:250-254`, `projects/01/P-009/solution.mjs:26-58`, `projects/01/P-009/acceptance.mjs:5-27`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PARTIAL | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-089"></a>

### 089 · L-test-failure · property، regression و تزریق خرابی

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#089--l-test-failure) · [P-014](PROJECTS_AND_LABS_AUDIT.md#p-014--field-level-drift-alarms) · [Index](#find-a-lesson)

**PARTIAL · P2** Derive a property, shrink and replay a failure, retain a fixed regression case and inject a local write failure.

- **Entry and handoff** `L-test-layers`. The distinction between independent expectations and shared mistakes carries into `L-reliability-policy` and the security lessons. P-014 asks for an alert boundary mutation.
- **Observed** A constant empty string defeats idempotence alone. A runnable fast-check case reproduces three spaces with seed 7. Exhaustive binary inputs show seven failures missed by counting ones. The clinic exposes unequal page weighting, and the isolation worksheet traces a nested reference across test order.
- **Gap and claim check** The replay caveat is sound and the manifest pins fast-check 4.11.1. The printed artifact omits its version and generator. The generator varies one gap between fixed words. The P-014 task asks for four cards, while the shipped three-card test exercises equality at one third. Neither requires generating a second family of scraper inputs.
- **Change and acceptance** Have a learner vary page partitions, labels and duplicates. Require a saved generator, version, seed, path and reduced fixture. A fresh run must reject the old aggregate and a strict-threshold mutation at two of four, then pass the repaired cases in reversed order.
- **Evidence** `content/lessons/reliability.json:66-85`, `content/lessons/reliability.json:88-100`, `content/lessons/reliability.json:103-121`, `content/lessons/reliability.json:125-135`, `content/clinics/reliability.json:17-31`, `content/drills/08.json:58-92`, `content/assessments/reliability.json:106-170`, `content/steps/05-engineering.json:624-661`, `docs/curriculum/data/lessons.json:4316-4358`, `content/project-applications.json:400-404`, `package.json:41-56`, `projects/11/P-014.mjs:5-14`, `projects/11/P-014.mjs:48-70`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-090"></a>

### 090 · L-reliability-policy · backoff، circuit breaker و bulkhead

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#090--l-reliability-policy) · [P-011](PROJECTS_AND_LABS_AUDIT.md#p-011--deadline-and-retry-engine) · [Index](#find-a-lesson)

**PARTIAL · P1** Set a job budget, replay seeded backoff and distinguish an open circuit, a full worker pool and cancellation still in progress.

- **Entry and handoff** `L-http-policy`, `L-test-failure`. HTTP policy and deliberate fault injection support `L-reliability-recovery`. P-011 asks the learner to stop on invalid data despite an unused attempt.
- **Observed** The virtual clock accepts 65 and rejects 64 for identical events. The second snippet exposes clustering caused by clipping after drawing. The clinic counts Retry-After from receipt and rechecks capacity. The separate-circuit worksheet blocks the second probe until the first returns.
- **Gap and claim check** The stated jitter range and educational seed are bounded appropriately. P-011 uses fixed exponential waits and a cooperative fake that cancels its pending event immediately. Its acceptance traces cannot expose delayed release, two simultaneous probes or starvation behind a full class.
- **Change and acceptance** Assign a deterministic scheduler with two classes and independent circuits. Log requests, queue waits and confirmed stops. Verify one eligible probe at reopening, zero overlap during delayed abort, no starts before a declared wait, progress for the other class and no third attempt after a schema failure.
- **Evidence** `content/lessons/reliability.json:142-158`, `content/lessons/reliability.json:161-180`, `content/lessons/reliability.json:184-194`, `content/clinics/reliability.json:32-46`, `content/drills/08.json:93-134`, `content/assessments/reliability.json:171-248`, `content/steps/05-engineering.json:662-699`, `docs/curriculum/data/lessons.json:4359-4407`, `content/project-applications.json:325-329`, `projects/11/P-011.mjs:7-42`, `projects/11/P-011.mjs:58-76`, `projects/11/P-011.mjs:80-94`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-091"></a>

### 091 · L-reliability-recovery · idempotency، checkpoint و crash

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#091--l-reliability-recovery) · [P-023](PROJECTS_AND_LABS_AUDIT.md#p-023--ledger-before-cursor) · [Index](#find-a-lesson)

**PARTIAL · P1** Reconcile a durable effect with a lagging cursor and reason about interruption during recovery and graceful shutdown.

- **Entry and handoff** `L-reliability-policy`, `L-data-pipeline`, `L-frontier-recovery`. Combine retry, transactional and frontier decisions before `L-ops-observe` and `L-distributed-effects`. P-023 records the ledger and cursor separately.
- **Observed** The first simulation revisits B once, compares its payload and finishes at nine. The clinic identifies a duplicate effect caused by NULL in a composite key. Fieldwork stops progress at the unresolved fourth event. The worksheet separates the next positions of two journals.
- **Gap and claim check** The lesson appropriately limits its guarantee to a single observable effect. The drill stores the last committed row while the code stores the next zero-based index. Their equal numbers can hide the change in meaning. P-023 checks real files, missing evidence and conflicts using exceptions within one process.
- **Change and acceptance** Have learners annotate both cursor conventions for nonconsecutive event IDs. Stop a local writer after saving the ledger, restart in a new process and interrupt recovery again. Require identical final receipts, zero skipped unresolved events and explicit refusal when a required ledger is missing.
- **Evidence** `content/lessons/reliability.json:201-217`, `content/lessons/reliability.json:220-239`, `content/lessons/reliability.json:243-253`, `content/clinics/reliability.json:47-61`, `content/drills/08.json:135-176`, `content/assessments/reliability.json:249-326`, `content/steps/05-engineering.json:700-737`, `docs/curriculum/data/lessons.json:4408-4461`, `content/fieldwork.json:627-662`, `content/project-applications.json:595-599`, `projects/21/P-023.mjs:39-70`, `projects/21/P-023.mjs:77-101`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PASS | UNVERIFIED |

<a name="lesson-092"></a>

### 092 · L-security-network · SSRF، redirect و DNS rebinding

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#092--l-security-network) · [P-012](PROJECTS_AND_LABS_AUDIT.md#p-012--source-specific-url-equivalence) · [Index](#find-a-lesson)

**PARTIAL · P1** Make offline authorization decisions for exact documents, both address families, redirect steps and current evidence of destination enforcement.

- **Entry and handoff** `L-http-url`, `L-http-session`, `L-net-transport`, `L-test-failure`. Combine URL, session, transport and failure testing. This branch has no required successor. P-012 asks for a local policy decision table.
- **Observed** The lesson distinguishes address validity, permission and enforcement. The local function checks supplied claims for every step. The clinic correctly separates an authorization expiry at 45 from a DNS record valid until 70. Worksheets require a stop when evidence or policy is missing and forbid network activity.
- **Gap and claim check** The text explicitly makes classification and binding assumptions. P-012 computes local URL keys and groups duplicates. Its tests establish canonicalization within a narrow contract. They cannot attest to an approved operation, evidence freshness or a network control. Transfer into subsequent release review is optional.
- **Change and acceptance** Keep evaluation offline. Supply independent synthetic receipts for scope, enforcement, policy version and expiry. Require a per-step decision, rejection of known mismatches, suspension on missing evidence, a minimal audit record and zero connection attempts. Require review of that record before final sign-off.
- **Evidence** `content/lessons/reliability.json:260-277`, `content/lessons/reliability.json:280-295`, `content/lessons/reliability.json:297-328`, `content/lessons/reliability.json:334-344`, `content/clinics/reliability.json:62-76`, `content/drills/08.json:177-211`, `content/assessments/security.json:2-66`, `content/steps/06-operations.json:2-27`, `docs/curriculum/data/lessons.json:4462-4519`, `content/project-applications.json:355-359`, `projects/11/P-012.mjs:12-36`, `projects/11/P-012.mjs:39-54`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PARTIAL | PARTIAL | UNVERIFIED |

<a name="lesson-093"></a>

### 093 · L-security-secrets · secret، credential و supply chain

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#093--l-security-secrets) · [P-E](PROJECTS_AND_LABS_AUDIT.md#p-e--production-web-data-platform) · [Index](#find-a-lesson)

**PARTIAL · P1** Minimize operational outputs, separate privileges and evaluate dependency selection, provenance and dated maintenance evidence.

- **Entry and handoff** `L-node-packages`, `L-http-output`, `L-test-failure`. Package metadata, output contracts and injected failures transfer into `L-security-data`. P-E asks for a safe startup record and a missing-configuration stop.
- **Observed** Two serialized outputs retain zero and distinguish unknown counts. The Node 24.13 clinic shows why checking JSON alone misses a nested cause in diagnostic formatting. Worksheets remove nine excess permissions and reject a genuine provenance report for a different build.
- **Gap and claim check** The text explicitly limits what marker absence proves. npm references specify v11, while the redaction source tracks Pino main. P-E tests station counts, versions and promotion in memory. It does not verify startup messages, error text or dependency provenance.
- **Change and acceptance** Provide an offline release bundle with fictitious settings, a lock comparison and conflicting build receipts. Require exact public fields for success, error and shutdown, zero synthetic markers in saved output, and withheld release until the evidence matches the same build and date.
- **Evidence** `content/lessons/reliability.json:351-367`, `content/lessons/reliability.json:370-379`, `content/lessons/reliability.json:382-395`, `content/lessons/reliability.json:396-403`, `content/clinics/reliability.json:77-91`, `content/drills/08.json:212-246`, `content/assessments/security.json:67-131`, `content/steps/06-operations.json:28-59`, `docs/curriculum/data/lessons.json:4520-4572`, `content/project-applications.json:795-799`, `package.json:36-40`, `package.json:48-56`, `projects/21/P-E.mjs:32-45`, `projects/21/P-E.mjs:62-90`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-094"></a>

### 094 · L-security-data · جداسازی browser، ورودی و privacy

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#094--l-security-data) · [P-018](PROJECTS_AND_LABS_AUDIT.md#p-018--isolated-synthetic-reader-preferences) · [Index](#find-a-lesson)

**PARTIAL · P1** Model the data boundary from input through release, independent browser state, expiry and removal evidence.

- **Entry and handoff** `L-pw-storage`, `L-rights`, `L-security-secrets`, `L-http-output`. Combine storage, use permissions and redaction before `L-ops-observe` and `L-documents-formats`. P-018 uses harmless display preferences in two browser contexts.
- **Observed** The code blocks a draft containing two rejects, publishes six for the other branch and stops at the expiry boundary. The clinic reconstructs a suppressed count from published totals. A worksheet distinguishes an expired backup from a copy with deletion evidence. P-018 includes a shared-context counterexample.
- **Gap and claim check** The 24-hour period is explicitly illustrative. The filter retains references elsewhere, as explained. P-018 closes contexts in a finally block and checks the normal final count. The project does not demonstrate an interrupted run with a saved artifact or reconcile a restored copy with its original expiry.
- **Change and acceptance** Give two isolated local readers different preferences. Interrupt one after producing an authorized synthetic file. Require zero open contexts, no cross-reader state, blocked use at expiry and a per-copy receipt or pending status even after restoring an older fixture.
- **Evidence** `content/lessons/reliability.json:410-430`, `content/lessons/reliability.json:433-448`, `content/lessons/reliability.json:452-462`, `content/clinics/reliability.json:92-106`, `content/drills/08.json:247-281`, `content/assessments/security.json:132-196`, `content/steps/06-operations.json:60-91`, `docs/curriculum/data/lessons.json:4573-4630`, `content/project-applications.json:490-494`, `projects/11/P-018.mjs:16-48`, `projects/11/browser.mjs:13-33`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PASS | UNVERIFIED |

<a name="lesson-095"></a>

### 095 · L-ops-observe · log، metric، trace و alert

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#095--l-ops-observe) · [P-E](PROJECTS_AND_LABS_AUDIT.md#p-e--production-web-data-platform) · [Index](#find-a-lesson)

**PARTIAL · P1** Separate attempts, complete jobs, field quality and freshness. Relate log events to trace spans, error budgets and alerts.

- **Entry and handoff** `L-reliability-recovery`, `L-security-data`. Read receipts and validated outputs before `L-ops-deploy` and `L-distributed-guarantees`. P-E applies a five-minute freshness threshold.
- **Observed** The same sample yields 75% HTTP success, 25% retries and 66.7% completed jobs. The clinic corrects a reset-induced underestimate from 1.7 to 6.2 per minute. Worksheets reveal a wrong parent span, sampling bias and an alert timer reset by changing labels.
- **Gap and claim check** The calculations assume complete input histories. Trace propagation and alert lifecycles remain design exercises. P-E asks for checks at 10:05:00 and 10:05:01, but its clock accepts only integer minutes and tests age against five. Its six-minute stale case cannot demonstrate the requested one-second transition.
- **Change and acceptance** Choose one explicit time unit throughout the task. Capture local correlated spans for queue, read, validate and save, with bounded metric labels. Verify exactly one stale alert after 301 seconds, none at 300, and no reset from a received but invalid batch.
- **Evidence** `content/lessons/ops.json:7-23`, `content/lessons/ops.json:26-41`, `content/lessons/ops.json:45-56`, `content/lessons/ops.json:96-103`, `content/clinics/ops.json:2-16`, `content/drills/09.json:2-43`, `content/assessments/operations-documents.json:2-79`, `content/steps/06-operations.json:92-117`, `docs/curriculum/data/lessons.json:4631-4679`, `content/project-applications.json:780-784`, `projects/21/P-E.mjs:32-45`, `projects/21/P-E.mjs:62-86`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-096"></a>

### 096 · L-ops-deploy · Docker، تنظیمات و محدودیت منابع

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#096--l-ops-deploy) · [P-E](PROJECTS_AND_LABS_AUDIT.md#p-e--production-web-data-platform) · [Index](#find-a-lesson)

**PARTIAL · P1** Separate image, runtime settings and persistence. Calculate capacity and distinguish worker readiness, liveness and completion.

- **Entry and handoff** `L-ops-observe`, `L-node-lifecycle`. Combine monitoring with the Node lifecycle for `L-ops-performance`. P-E asks about deploying and reverting two data adapters.
- **Observed** The runnable Node model rejects invalid slots and exposes an unfinished drain. The clinic explains how mounting a whole rules directory hides an image file. Worksheets vary a build input, a CPU quota and the number of ready replicas.
- **Gap and claim check** The Dockerfile and command are conditional on a local base image. Their execution is unverified here. Changing to process settings still leaves a scripted lifecycle with four active jobs hard-coded even if fewer slots are configured. P-E swaps an in-memory pointer and supplies no container rollout evidence.
- **Change and acceptance** Require a separately scored offline packaging exercise where supported. Record the approved image identity, nonprivileged user and effective limits. Compare two and four slots, reject overcommit before work starts, verify a retained report after replacement and rehearse a rollback with compatible data. Score the Node-only route separately.
- **Evidence** `content/lessons/ops.json:111-123`, `content/lessons/ops.json:126-143`, `content/lessons/ops.json:147-158`, `content/lessons/ops.json:186-192`, `content/clinics/ops.json:17-31`, `content/drills/09.json:44-78`, `content/assessments/operations-documents.json:80-144`, `content/steps/06-operations.json:118-143`, `docs/curriculum/data/lessons.json:4680-4729`, `content/project-applications.json:785-789`, `projects/21/P-E.mjs:21-45`, `projects/21/P-E.mjs:62-88`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PARTIAL | PASS | PARTIAL | PARTIAL | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-097"></a>

### 097 · L-ops-performance · profiling، capacity و worker

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#097--l-ops-performance) · [P-E](PROJECTS_AND_LABS_AUDIT.md#p-e--production-web-data-platform) · [Index](#find-a-lesson)

**PARTIAL · P1** Measure extraction cost, interpret percentile ranks and sampled memory, and size a pool using arrival rates and queue drainage.

- **Entry and handoff** `L-ops-deploy`, `L-node-debug`, `L-async-budget`. Resource budgets, Node diagnostics and queue limits support `L-ops-recovery`. P-E asks for separate received, valid and published rates.
- **Observed** The runnable benchmark does measure 2,000-row transforms, checking 900,000 per trial. The clinic shows a median of 4 rising to 18 with scheduled arrivals. Fieldwork flags missing failure latencies. A worksheet detects two replacement attempts for one worker generation.
- **Gap and claim check** The historical Windows values are explicitly machine-specific. Normal snippet output suppresses timings. All five trials share one process, and the benchmark omits queue wait and disk. The project runner reports the mean of two demos and RSS after tests. A measured worker-pool comparison is missing.
- **Change and acceptance** Deliver a baseline from fresh processes and the same local workload scheduled independently of completion. Compare one, two and four workers. Report p50, p95, p99, failures, sampled RSS and backlog by stage. Accept the smallest pool meeting a stated target only after reconciling identical records and drainage.
- **Evidence** `content/lessons/ops.json:200-216`, `content/lessons/ops.json:219-241`, `content/lessons/ops.json:245-256`, `content/lessons/ops.json:288-295`, `content/clinics/ops.json:32-46`, `content/drills/09.json:79-120`, `content/assessments/operations-documents.json:145-222`, `content/steps/06-operations.json:144-181`, `docs/curriculum/data/lessons.json:4730-4783`, `content/fieldwork.json:663-698`, `content/project-applications.json:790-794`, `projects/21/lab.mjs:20-41`, `projects/21/P-E.mjs:62-81`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-098"></a>

### 098 · L-ops-recovery · shutdown، backup و runbook

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#098--l-ops-recovery) · [P-A](PROJECTS_AND_LABS_AUDIT.md#p-a--price-intelligence) · [P-B](PROJECTS_AND_LABS_AUDIT.md#p-b--research-monitor) · [P-D](PROJECTS_AND_LABS_AUDIT.md#p-d--media-and-document-pipeline) · [Index](#find-a-lesson)

**PARTIAL · P1** Drain once, restore a consistent snapshot and journal, measure time to a validated read and write a runbook.

- **Entry and handoff** `L-ops-performance`, `L-data-pipeline`. Connect throughput and commit boundaries to `L-distributed-lease` and `L-capstone`. P-A and P-B ask about interrupted publication. P-D truncates a file to its last receipt.
- **Observed** The lesson distinguishes the simulated 80-second service recovery from a measured in-memory rebuild of 9,500 records plus 500 events. A drill stops at a missing event. The clinic catches valid foreign keys assigned to the wrong seats. A worksheet handles receipts arriving after a backup.
- **Gap and claim check** The runbook asks for three titles from the example above, immediately after a 10,000-title example. Its intended input is ambiguous. P-A and P-B rebuild maps in one pass. Even the real file checkpoint in P-D leaves full service restoration and its timing untested.
- **Change and acceptance** Name the exact starting file. Have a second learner follow only the runbook on disposable storage. Require a single drain on repeated signals, rejection of a journal gap before publication, reconciliation of post-backup receipts and separate recovery-time and data-loss results against stated targets.
- **Evidence** `content/lessons/ops.json:303-319`, `content/lessons/ops.json:322-334`, `content/lessons/ops.json:337-350`, `content/lessons/ops.json:387-393`, `content/clinics/ops.json:47-61`, `content/drills/09.json:121-148`, `content/assessments/operations-documents.json:223-274`, `content/steps/06-operations.json:182-213`, `docs/curriculum/data/lessons.json:4784-4830`, `content/project-applications.json:650-654`, `content/project-applications.json:680-684`, `content/project-applications.json:745-749`, `projects/21/P-A.mjs:28-64`, `projects/21/P-B.mjs:38-75`, `projects/21/P-D.mjs:26-60`, `projects/21/P-D.mjs:63-83`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-099"></a>

### 099 · L-distributed-lease · Worker، صف، coordination و lease

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#099--l-distributed-lease) · [P-C](PROJECTS_AND_LABS_AUDIT.md#p-c--distributed-ready-crawling-platform) · [Index](#find-a-lesson)

**PARTIAL · P2** Model temporary ownership, renewal, fencing and conditional handoff under paused workers.

- **Entry and handoff** `L-frontier-recovery`, `L-ops-recovery`, `L-node-workers`. Apply queue recovery, draining and worker exit accounting before `L-distributed-effects`. P-C exercises expiry and stale commits, even under a reused worker name.
- **Observed** The ledger rejects a write at expiry and late renewal or release. A second program races two decisions at revision four. The clinic adds a three-lock cycle. The worksheet reverses arrival order to show why the highest generation already seen can still admit an expired write.
- **Gap and claim check** The distinction between an independent sink and a shared authority is unusually precise. Only the shared model runs. P-C advances a virtual clock and reads owner, attempt and expiry from the same object. It cannot demonstrate a separate destination checking current entitlement or generation continuity after rebuilding state.
- **Change and acceptance** Add a second local sink retaining only its highest observed generation. Make generation 21 arrive after 22 is issued but before its first write, then reverse the order. Record the different outcomes and require a fresh process to retain the last generation and reject delayed releases.
- **Evidence** `content/lessons/ops.json:401-417`, `content/lessons/ops.json:420-435`, `content/lessons/ops.json:439-450`, `content/lessons/ops.json:482-488`, `content/clinics/ops.json:62-76`, `content/drills/09.json:149-183`, `content/assessments/distributed.json:2-66`, `content/steps/06-operations.json:214-245`, `docs/curriculum/data/lessons.json:4831-4883`, `content/fieldwork.json:699-733`, `content/project-applications.json:715-719`, `projects/21/P-C.mjs:32-68`, `projects/21/P-C.mjs:112-120`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PASS | UNVERIFIED |

<a name="lesson-100"></a>

### 100 · L-distributed-effects · تکرار پردازش و اثر idempotent

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#100--l-distributed-effects) · [P-C](PROJECTS_AND_LABS_AUDIT.md#p-c--distributed-ready-crawling-platform) · [Index](#find-a-lesson)

**PARTIAL · P1** Count logical jobs, deliveries and lasting effects separately. Recover a continuous checkpoint after a lost acknowledgement.

- **Entry and handoff** `L-distributed-lease`, `L-reliability-recovery`. Use leases and replay rules for `L-distributed-failure` and `L-distributed-guarantees`. P-C asks for two document revisions and one repeat.
- **Observed** A zero-vote page closes a real gap in the map. The SQLite example rolls back a receipt and its increment together, then correctly reaches 11. The clinic identifies two nullable whole-film keys and distinguishes part zero. Worksheets vary replay order across streams.
- **Gap and claim check** The lesson explicitly limits SQLite evidence to one in-memory connection. P-C checks page counts and deduplicates by a single ID during broker creation. A separate revision field has no effect. Equal pages collapse both revisions and different counts conflict unless the caller separately constructs a versioned ID.
- **Change and acceptance** Require an adapter that separates delivery ID, document, revision and effect key. Drive three deliveries for two same-length revisions, reopen after commit before acknowledgement, and verify two durable effects, one repeat and a continuous checkpoint. Alter the second payload under the same key and require a retained conflict.
- **Evidence** `content/lessons/ops.json:496-512`, `content/lessons/ops.json:515-530`, `content/lessons/ops.json:534-545`, `content/lessons/ops.json:573-580`, `content/clinics/ops.json:77-91`, `content/drills/09.json:184-218`, `content/assessments/distributed.json:67-131`, `content/steps/06-operations.json:246-271`, `docs/curriculum/data/lessons.json:4884-4931`, `content/project-applications.json:720-724`, `projects/21/P-C.mjs:9-20`, `projects/21/P-C.mjs:53-87`, `projects/21/P-C.mjs:112-121`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-101"></a>

### 101 · L-distributed-failure · retry، DLQ و دامنهٔ خرابی

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#101--l-distributed-failure) · [P-C](PROJECTS_AND_LABS_AUDIT.md#p-c--distributed-ready-crawling-platform) · [Index](#find-a-lesson)

**PARTIAL · P1** Budget retries across workers, isolate permanent failures and redrive a limited sample through a revised handler.

- **Entry and handoff** `L-distributed-effects`. Use stable effect keys before `L-distributed-guarantees`. P-C asks for one human-approved replay without delaying healthy work.
- **Observed** A model alternates workers, schedules attempts at 0, 50 and 200, keeps a legitimate zero and recovers the string 17. A second model finds the nine-write ceiling. The clinic distinguishes message age from time in the failure queue. The worksheet tests two workers competing for a final attempt.
- **Gap and claim check** The fixed jitter fractions and serial loop illustrate scheduling only. Selecting one candidate per pass leaves a failed replay under the old version with no persisted reservation or outcome. P-C checks terminal failures and attempt limits, but its failure record omits handler versions and its API has no redrive operation.
- **Change and acceptance** Persist the authorized replay token, handler version and result. Interrupt after reservation, then reopen twice. Require the same token, at most one downstream effect and no automatic redrive on a repeated format error. Measure healthy throughput while preserving two spare writes per minute.
- **Evidence** `content/lessons/ops.json:588-604`, `content/lessons/ops.json:607-622`, `content/lessons/ops.json:626-637`, `content/lessons/ops.json:669-674`, `content/clinics/ops.json:92-106`, `content/drills/09.json:219-246`, `content/assessments/distributed.json:132-183`, `content/steps/06-operations.json:272-303`, `docs/curriculum/data/lessons.json:4932-4973`, `content/project-applications.json:725-729`, `projects/21/P-C.mjs:22-37`, `projects/21/P-C.mjs:53-68`, `projects/21/P-C.mjs:89-121`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-102"></a>

### 102 · L-distributed-guarantees · consistency و مرز تضمین

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#102--l-distributed-guarantees) · [P-C](PROJECTS_AND_LABS_AUDIT.md#p-c--distributed-ready-crawling-platform) · [Index](#find-a-lesson)

**PARTIAL · P1** Separate consistency from freshness, local commitment from delivery, and buffer slots from in-flight bytes.

- **Entry and handoff** `L-distributed-failure`, `L-ops-observe`, `L-sql-recovery`, `L-distributed-effects`. Apply failure domains, metrics, SQL recovery and duplicate detection to the guarantee defense in `L-capstone`. P-C asks for indistinguishable sender histories.
- **Observed** The outbox program holds sender state constant while receiver effects vary from one to two. The snapshot model derives a total of eight that never existed. The clinic demonstrates write skew. The worksheet uses a unique but stale version to defeat receipt-only logic.
- **Gap and claim check** The PostgreSQL 18 trace explicitly simulates two views. P-C serializes broker and effects together. Neither its acceptance checks nor the single-owner capacity function tests an independently recovering receiver, actual in-flight bytes or competing producers. Those limits matter for the three L5 judgments.
- **Change and acceptance** Give a reviewer control of two local stores and a delayed consumer. Drop the request and then only the reply in separate trials. Require identical pending sender state, bounded buffers, receiver counts with and without retained keys, and a defense stating exactly when the guarantee expires.
- **Evidence** `content/lessons/ops.json:682-698`, `content/lessons/ops.json:701-716`, `content/lessons/ops.json:720-733`, `content/lessons/ops.json:782-789`, `content/clinics/ops.json:107-121`, `content/drills/09.json:247-267`, `content/assessments/distributed.json:184-222`, `content/steps/06-operations.json:304-335`, `docs/curriculum/data/lessons.json:4974-5029`, `content/project-applications.json:710-714`, `projects/21/P-C.mjs:53-87`, `projects/21/P-C.mjs:89-121`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-103"></a>

### 103 · L-documents-formats · PDF، Office، XML، RSS و media

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#103--l-documents-formats) · [P-025](PROJECTS_AND_LABS_AUDIT.md#p-025--constrained-receipt-intake) · [P-B](PROJECTS_AND_LABS_AUDIT.md#p-b--research-monitor) · [P-D](PROJECTS_AND_LABS_AUDIT.md#p-d--media-and-document-pipeline) · [Index](#find-a-lesson)

**PARTIAL · P1** Route bounded files, separate extraction from validation and preserve evidence across PDF, Office, XML, feeds, JSON and images.

- **Entry and handoff** `L-node-io`, `L-data-lineage`, `L-security-data`. Bring byte limits, lineage and privacy rules to `L-documents-change` and `L-document-ocr`. P-025 handles receipt grammars, P-B handles excerpts and P-D handles two known files.
- **Observed** An excellent namespace clinic explains why 12 becomes 14. Worksheets cover missing page labels, workbook date bases and conflicting Atom times. The optional Poppler run distinguished raw order, layout and metadata. The frame example exercises the cumulative pixel limit.
- **Gap and claim check** Six L4 targets share one lesson. `stock` accepts a closed grammar and feed code starts with triples. P-D recognizes exact bytes before parsing WordML and expressly marks its default PDF body unread. F-001 requests L4 PDF extraction and RSS/Atom evidence while checking length and digest plus an RSS channel.
- **Change and acceptance** Split the assessment by format. Give learners new authorized files including a sparse workbook, a damaged package, a page with ambiguous labels and reordered Atom entries. Require traceable cells and page references, bounded rejection, zero external resolution, explicit ties and separate RSS and Atom results.
- **Evidence** `content/lessons/documents.json:7-20`, `content/lessons/documents.json:23-38`, `content/lessons/documents.json:41-56`, `content/lessons/documents.json:63-70`, `content/lessons/documents.json:81-81`, `content/clinics/documents.json:2-16`, `content/drills/10.json:2-43`, `content/assessments/operations-documents.json:275-352`, `content/steps/06-operations.json:336-379`, `docs/curriculum/data/lessons.json:5030-5083`, `content/fieldwork.json:734-773`, `content/project-applications.json:625-629`, `content/project-applications.json:695-699`, `content/project-applications.json:760-764`, `projects/21/P-025.mjs:15-38`, `projects/21/P-B.mjs:4-28`, `projects/21/document-samples.mjs:51-67`, `projects/21/document-reading.mjs:18-36`, `projects/21/P-D.mjs:80-95`, `fixtures/assessment/final-v1/worksheet.json:113-129`, `fixtures/assessment/final-v1/reference.mjs:101-112`, `fixtures/assessment/final-v1/reference.mjs:164-169`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-104"></a>

### 104 · L-documents-text · Unicode، چندزبانه، تاریخ و timezone

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#104--l-documents-text) · [P-B](PROJECTS_AND_LABS_AUDIT.md#p-b--research-monitor) · [P-D](PROJECTS_AND_LABS_AUDIT.md#p-d--media-and-document-pipeline) · [Index](#find-a-lesson)

**PARTIAL · P2** Build language-specific search keys and printable labels without changing source IDs. Preserve local times until evidence resolves them.

- **Entry and handoff** `L-data-model`, `L-http-representation`. Apply raw-field modeling and byte decoding to `L-documents-change` and `L-document-ocr`. P-B orders offset dates and P-D asks for canonically equivalent titles.
- **Observed** The code distinguishes four length measures and tests two UTC candidates for one New York time. The clinic reconstructs a Persian combining mark split across chunks. Worksheets test empty language attributes, grapheme-safe byte limits and an invented half-hour clock jump.
- **Gap and claim check** The lesson explicitly supplies both candidate instants. It does not derive the candidate set for an unseen zone. P-B rejects dates lacking offsets and trims titles. P-D compares trimmed literal titles on known bytes. Neither project demonstrates rebuilding search keys from retained raw titles.
- **Change and acceptance** Add a versioned search index over an unseen bilingual fixture. Move chunk boundaries around a combining mark and require invariant hits, two distinct IDs and reversible access to the raw observations. Present a gap, a repeated time and an incompatible receipt and require three distinct outcomes.
- **Evidence** `content/lessons/documents.json:88-103`, `content/lessons/documents.json:106-117`, `content/lessons/documents.json:120-135`, `content/lessons/documents.json:138-156`, `content/lessons/documents.json:168-168`, `content/clinics/documents.json:17-31`, `content/drills/10.json:44-64`, `content/assessments/operations-documents.json:353-391`, `content/steps/06-operations.json:380-429`, `docs/curriculum/data/lessons.json:5084-5129`, `content/project-applications.json:700-704`, `content/project-applications.json:765-769`, `projects/21/P-B.mjs:31-60`, `projects/21/document-samples.mjs:45-66`, `projects/21/P-D.mjs:80-95`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-105"></a>

### 105 · L-documents-change · تغییر ساختار، آرشیو و نگهداری

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#105--l-documents-change) · [P-B](PROJECTS_AND_LABS_AUDIT.md#p-b--research-monitor) · [P-D](PROJECTS_AND_LABS_AUDIT.md#p-d--media-and-document-pipeline) · [Index](#find-a-lesson)

**PARTIAL · P1** Diagnose structural drift, separate extractor revisions from source changes and retain a reproducible, time-limited archive.

- **Entry and handoff** `L-documents-formats`, `L-documents-text`, `L-data-incremental`. Use file semantics, normalized text and incremental keys in `L-web-archives` and `L-capstone`. P-B asks for a renamed title field and P-D for changed bytes mid-transfer.
- **Observed** The two-by-two comparison isolates when a discount matters. Other programs distinguish absence, null, zero, conflict and stale revisions. The clinic exposes a missing merge patch even though the page count still matches. Worksheets vary BagIt completeness, expiration and valid coverage.
- **Gap and claim check** The restore check compares a buffer with its immediate copy. P-D does verify files and version boundaries but has no timed archive policy. P-B retains observation dates without earlier title values or an extractor version. Neither application demonstrates rebuilding historical output from an expiring manifest.
- **Change and acceptance** Write two observations with one shared payload, versioned parser settings and separate expiry times. Have a peer reconstruct both published results, stop before parsing altered bytes, suppress deletion on incomplete coverage and deny replay at each expiry without extending the other record.
- **Evidence** `content/lessons/documents.json:175-190`, `content/lessons/documents.json:193-211`, `content/lessons/documents.json:214-229`, `content/lessons/documents.json:233-240`, `content/lessons/documents.json:251-251`, `content/clinics/documents.json:32-46`, `content/drills/10.json:65-127`, `content/assessments/operations-documents.json:392-508`, `content/steps/06-operations.json:430-479`, `docs/curriculum/data/lessons.json:5130-5186`, `content/project-applications.json:670-674`, `content/project-applications.json:740-744`, `projects/21/P-B.mjs:38-57`, `projects/21/P-D.mjs:26-60`, `projects/21/P-D.mjs:96-111`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-106"></a>

### 106 · L-document-ocr · خواندن اسکن، ترتیب متن و سنجش خطای OCR

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#106--l-document-ocr) · [P-D](PROJECTS_AND_LABS_AUDIT.md#p-d--media-and-document-pipeline) · [Index](#find-a-lesson)

**PARTIAL · P1** Decide which region needs OCR, reconstruct Persian reading order and calculate character, word and exact-field errors.

- **Entry and handoff** `L-documents-formats`, `L-documents-text`. The introduction also invokes `L-documents-change`, outside the direct prerequisite list. `L-web-archives` reuses the image-evidence problem. P-D asks for separate transcription and assignment scores.
- **Observed** The parser preserves an empty TSV column and rejects a displaced value. The clinic reverses rotation, the drill preserves a leading zero, and the edit-distance program handles an empty prediction and insertions exceeding 100%. The lesson clearly distinguishes reference-length and alternative normalized rates.
- **Gap and claim check** The examples use manufactured observations. P-D checks titles without scan recognition. The independent exercise requests coordinates but its specification gives no numeric boxes. Its eight-character reference differs legitimately from the six-character practice case. The English concept title is truncated to `and OCR`.
- **Change and acceptance** Supply paired authorized scans, blind transcriptions, transforms and archived engine output. Hide references until scoring. Require recalculation of per-region and pooled errors, correct box inversion and withheld publication for two correctly transcribed but swapped IDs. Label engine execution separately and repair the catalog title.
- **Evidence** `content/lessons/expansion-archives.json:7-22`, `content/lessons/expansion-archives.json:26-34`, `content/lessons/expansion-archives.json:37-48`, `content/lessons/expansion-archives.json:52-71`, `content/lessons/expansion-archives.json:107-117`, `content/clinics/expansion-archives.json:2-16`, `content/drills/expansion-archives.json:2-8`, `content/assessments/extensions.json:145-157`, `content/steps/06-operations.json:480-517`, `docs/curriculum/data/lessons.json:5187-5227`, `content/project-applications.json:750-754`, `docs/curriculum/data/concepts.json:12862-12890`, `docs/curriculum/data/exercises.json:5415-5425`, `content/lessons/expansion-archives.json:125-126`, `projects/21/P-D.mjs:80-95`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PARTIAL | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | PASS | PARTIAL | UNVERIFIED |

<a name="lesson-107"></a>

### 107 · L-web-archives · بایگانی وب، زمان ثبت و رکورد WARC

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#107--l-web-archives) · [P-B](PROJECTS_AND_LABS_AUDIT.md#p-b--research-monitor) · [P-D](PROJECTS_AND_LABS_AUDIT.md#p-d--media-and-document-pipeline) · [Index](#find-a-lesson)

**PARTIAL · P1** Check WARC block and body lengths, trace revisits and separate capture time, represented time, request time and analysis time.

- **Entry and handoff** `L-documents-change`, `L-node-io`. Combine archive policy with byte-oriented I/O in a terminal specialization. P-B distinguishes article identity from observations and P-D asks which version can be replayed.
- **Observed** The parser accounts for a blank line inside a 14-byte payload. Variants fail at different length boundaries. A second program distinguishes missing and inconsistent references and a third tests expiry to the millisecond. The clinic reassembles a Persian letter across segments and checks origin.
- **Gap and claim check** The fixed header template explicitly rejects valid variants. The revisit function consumes summaries separately from the byte reader. Neither linked project exercises a WARC index or a segmented record. The independent exercise uses a four-byte word, distinct from the five-byte practice case. Catalog metadata says `and WARC`.
- **Change and acceptance** Give a new bounded local archive with two captures, an internal blank line, a split character and an unresolved revisit. Require exact byte offsets, an evidence chain, no guessed content or outbound requests and access ending at the earliest dependency expiry. Correct the English title.
- **Evidence** `content/lessons/expansion-archives.json:125-141`, `content/lessons/expansion-archives.json:145-164`, `content/lessons/expansion-archives.json:167-183`, `content/lessons/expansion-archives.json:186-197`, `content/lessons/expansion-archives.json:241-250`, `content/clinics/expansion-archives.json:17-31`, `content/drills/expansion-archives.json:9-15`, `content/assessments/extensions.json:158-170`, `content/steps/06-operations.json:518-561`, `docs/curriculum/data/lessons.json:5228-5268`, `content/project-applications.json:690-694`, `content/project-applications.json:755-759`, `docs/curriculum/data/concepts.json:12894-12924`, `docs/curriculum/data/exercises.json:5428-5438`, `projects/21/P-B.mjs:38-61`, `projects/21/P-D.mjs:26-60`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PASS | NOT APPLICABLE | PARTIAL | UNVERIFIED |

<a name="lesson-108"></a>

### 108 · L-capstone · پروژهٔ دیده‌نشده و دفاع معماری

[Concepts and assessment lines](COMPETENCY_COVERAGE_MATRIX.md#108--l-capstone) · [P-E](PROJECTS_AND_LABS_AUDIT.md#p-e--production-web-data-platform) · [Index](#find-a-lesson)

**PARTIAL · P0** Design, deploy and defend a local pipeline for an unseen source, including evidence of completeness, safe publication and recovery.

- **Entry and handoff** `L-distributed-guarantees`, `L-documents-change`, `L-ops-recovery`. Apply version alignment, conflict handling and recovery at the terminal lesson. P-E rehearses changed station semantics in memory. F-001 joins a catalog, station states, paged readings and notices.
- **Observed** The receipt ledger blocks a conflicting 2,500 g total. A SQLite exception rolls both progress and sum back to zero. The clinic diagnoses inflated joins, the meter exercise splits an interval after a late reading, and the worksheet preserves the previous hall report. F-001 explicitly requires a second submission and separate review.
- **Gap and claim check** The SQLite example ends in memory and deployment commands are proposals. F-001 requires C-http-pages-544 outside the compulsory lesson path. Its L4 PDF extraction and RSS/Atom rows overreach a digest check and RSS input. All five sampled runs, spanning four fault positions, yield the same control totals. The checker leaves implementation and review unverified.
- **Change and acceptance** Require pagination readiness and align the document rows with observed tasks. Have a reviewer reproduce a clean deployment, check the four first-round station records after pre-commit interruption and all nine round/key records after replay of the committed second round in F-001, then independently judge a new hidden contract and architecture defense before awarding L5.
- **Evidence** `content/lessons/documents.json:258-266`, `content/lessons/documents.json:269-284`, `content/lessons/documents.json:287-306`, `content/lessons/documents.json:310-317`, `content/lessons/documents.json:330-330`, `content/clinics/documents.json:47-61`, `content/drills/10.json:128-134`, `content/assessments/distributed.json:223-235`, `content/steps/06-operations.json:562-611`, `docs/curriculum/data/lessons.json:5269-5316`, `content/fieldwork.json:774-804`, `content/project-applications.json:775-779`, `content/prerequisites/advanced.json:262-309`, `projects/21/P-E.mjs:21-70`, `projects/21/P-E.mjs:73-89`, `fixtures/assessment/final-v1/brief.md:3-7`, `fixtures/assessment/final-v1/brief.md:21-31`, `fixtures/assessment/final-v1/brief.md:76-88`, `fixtures/assessment/final-v1/resources.mjs:7-20`, `fixtures/assessment/final-v1/worksheet.json:104-129`, `fixtures/assessment/final-v1/worksheet.json:265-289`, `fixtures/assessment/final-v1/rubric.md:15-28`, `tests/final-assessment.test.mjs:24-35`.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| PASS | PARTIAL | PASS | PASS | PARTIAL | PARTIAL | PASS | PASS | PASS | PASS |
| **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** | **19** | **20** |
| PASS | PASS | PASS | PASS | PASS | PARTIAL | PARTIAL | NOT APPLICABLE | PASS | UNVERIFIED |
