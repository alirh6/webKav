# Repository inventory and reproduction boundary

Mission 01 · 26 December 2026 · All paths below are relative to the repository root. Line numbers are one-based physical lines in the audited checkout. Code-form paths are locators, not web links.

## Identity and scope

| Observation | Result |
|---|---|
| Repository | [alirh6/webKav](https://github.com/alirh6/webKav), local directory `WSC-zcode`. Package identity is recorded at `package.json:1-10`. |
| Audited commit | [`1b32393e3466e9d3f9b3f55e18de72795e871631`](https://github.com/alirh6/webKav/commit/1b32393e3466e9d3f9b3f55e18de72795e871631) · tree `eb9be47a90364ae90288857bce7a905c733e2dac` · committed 26 December 2026 at 01:46:47 UTC. One reachable commit in this checkout. |
| Branches at inspection | Checked out `audit/webkav-master-curriculum`. Local `main` and tracking reference `origin/main` point to the same commit. GitHub's branch listing returned `main` at that SHA. No comparison against uncommitted changes from another machine is possible. |
| Working state | Initial `git status --short --branch` contained only the branch header. The audit adds thirteen untracked reports under `docs/audits/mission-01/`. The [evidence register](EVIDENCE_AND_UNCERTAINTY_REGISTER.md) gives the final integrity check. |
| Issues | GitHub's open issue listing returned zero at inspection. The distinct editorial register `docs/project-control/OPEN_ISSUES.md:7-29` contains 23 IDs in mixed states, including historical and partially addressed items. The tracker count says nothing about resolution of those issues. |
| Coverage | 369 tracked files, 25,111,157 checkout bytes, 337,687 physical text lines and one binary PNG. 148 JSON files were decoded. The per-file register below accounts for every tracked path. Existing generated folders, environment packages and VCS metadata are excluded from this denominator. |

All tracked files were read for content identity. Structured data was parsed and cross-joined, source and documentation inspected by role, and the PNG viewed. All 108 lessons and all project and lab units received individual review. Long generated tables were checked by row/ID, source reconstruction or regeneration as appropriate. These are different levels of inspection. In particular this is not a claim that every character of an old generated report was manually proofread, every historical finding still holds, every dependency was reviewed internally or every external link was opened.

### Physical inventory by root

| Root | Files | Text lines | Checkout bytes | Main question |
|---|---:|---:|---:|---|
| Top-level files | 9 | 6,675 | 242,813 | What is shipped, pinned and documented for setup? |
| `.github` | 1 | 47 | 1,453 | What is checked on a hosted runner? |
| `content` | 109 | 33,176 | 5,888,926 | What does a learner actually encounter? |
| `docs` | 50 | 187,252 | 11,550,157 | What is promised, planned, mapped and preserved? |
| `fixtures` | 27 | 1,667 | 152,873 | What inputs, exams, rubrics and keys exist? |
| `labs` | 10 | 1,268 | 78,401 | Which exercises execute, and in what kind of environment? |
| `projects` | 61 | 3,233 | 232,702 | Which named projects and integrated behaviors are implemented? |
| `reports` | 13 | 89,813 | 5,892,986 | Which claims belong to an older snapshot? |
| `scripts` | 32 | 5,860 | 621,466 | What generates, serves, joins and verifies the material? |
| `src` | 37 | 5,776 | 279,370 | Which Reader and validation behaviors exist? |
| `tests` | 20 | 2,920 | 170,010 | What has an executable local oracle? |

### How to read the repository

1. **Start with the source and the gate definitions.** `docs/project-control/sources/mission-original.txt:1-2145` feeds the traceability generator. The line index, numbered Markdown copy, charter annex and both traceability views can be independently reconciled. `docs/project-control/DECISIONS.md:50-70`, `docs/project-control/ROADMAP.md:20-32` and `docs/curriculum/completion-criteria.md:3-17` separate architectural review, infrastructure, instructional pilots, controlled production, projects and final acceptance. No gate has been closed by this mission.
2. **Distinguish generated plans from teaching.** `scripts/build-curriculum.mjs:217-236` and `scripts/build-curriculum.mjs:318-328` construct concept, exercise, lesson, project, source and relationship records and human-readable views. `scripts/build-lab-catalog.mjs:6-72` produces a planning catalog. The teaching text, drills, worksheets, chapter problems, step boundaries, prerequisites and application prompts live under `content/`. A `planned` row can coexist with a runnable reference. It is not an empty lesson. A runnable reference alone cannot change approval status.
3. **Follow the build to the student.** `scripts/build-reader.mjs:169-191` joins cases, `scripts/build-reader.mjs:229-251` exports selected examples, and `scripts/build-reader.mjs:318-381` emits the Reader, guides and metrics. `scripts/reader-coverage.mjs:116-179` constructs the current map. `src/reader/roadmap.js:1-278` defines the visible route across 23 chapter groups. `src/reader/study.js:1-237` and `src/reader/app.js:1-637` join navigation, activities and saved state. The static `docs/reader-home.png` shows a Persian right-to-left home page with 108 lessons, 27 labs and 30 projects. It is one illustration, not accessibility or execution evidence.
4. **Follow the code to its oracle.** Check the guide, actual program, assertions, changed inputs, and project-application prompt separately. `scripts/practice-sources.mjs:1-55` handles published sources. The 68 practice files identified in the browser run and the 71 tracked lab/project files use different inclusion rules. The integrated price exercise is counted separately from the 30 named projects. Normal study, the first handoff, the price extension and F-001 are also distinct. See [project and lab findings](PROJECTS_AND_LABS_AUDIT.md) and [assessment boundaries](ASSESSMENT_AND_MASTERY_AUDIT.md).
5. **Read fresh checks before historical reports.** `src/course-checker/load.ts:7-73`, `src/course-checker/schema.ts:1-79` and `src/course-checker/validate.ts:6-153` cover data shape, references and graph constraints. `scripts/check-planning.mjs:7-207` checks topic, lab, application and policy structure. `scripts/check-document-links.mjs:1-120` is a local link check. `reports/README.md:3-9` explains generated and historical evidence. None of these tools establishes that a beginner can solve a new task independently.

## Environment, reproducibility and CI

- The ESM package requires Node ≥24.13.0 and <25 and npm ≥11 and <12. `package.json:36-57` declares npm 11.6.2, eight runtime and five development dependencies. The root declaration, lockfile resolution and local installed version agreed for all thirteen. `package-lock.json` contains 454 non-root package entries. The number includes resolution entries and is not a count of packages executed. `tsconfig.json:2-19` selects ES2022, NodeNext, strict checking, unchecked index and exact optional property checks for TypeScript under source, scripts and tests. Reader JS, lesson strings and candidate projects are not automatically covered by that include list.
- Direct runtime pins are Cheerio 1.2.0, Crawlee 3.18.4, fast-check 4.11.1, highlight.js 11.13.0, Lucide 0.468.0, Pino 10.4.0, Playwright 1.66.1 and Zod 4.6.7. Development pins are @types/node 24.10.0, Prettier 3.10.3, tsx 4.20.6, TypeScript 5.9.3 and Vitest 4.1.12. The review used Windows 10 build 19045, PowerShell 7.7.0, Node 24.13.0, npm 11.6.2, system Chrome reporting 159.0.8154.113 and Python 3.14.2 only for the existing archival generator. There is no Python teaching track.
- **Portability caveat.** A runnable example at `content/lessons/fetch.json:34-37` imports `undici`. The locked package 7.30.5 is available through the dependency tree (`package-lock.json:2313-2313` and `package-lock.json:5461-5469`). This is distinct from Node's bundled Undici 7.18.2. The package is absent from the thirteen root pins. The example passed here. Before relying on it as a clean learner contract, either explicitly own that import or use a documented built-in alternative meeting the lesson's intent. Acceptance requires a clean supported build without assuming dependency hoisting and an exact version entry for any direct import.
- **Checkout boundary.** `.gitattributes:1-4` explains the CMD checkout conversion and two byte-preserved historical files. `.gitignore:1-29` excludes dependencies, generated examples, build output, Reader output, local reports, private state and tool folders. Existing `node_modules/`, `site/`, `examples/generated/`, `dist/`, ignored report files and `.zcode/` were not taken as current proof. Dependencies were copied for local validation. No install or dependency update was made. Unrelated private settings were not examined.
- **Validation boundary.** `Start-WebKav.cmd:3-13` and `package.json:11-35` show that ordinary startup can regenerate documentation. To preserve the checkout, the full non-draft review ran in a private copy of the tracked files and pre-existing packages. In a second isolated directory the original traceability, curriculum and lab generators reproduced all 23 of their output paths, including the preserved source copy. No original tracked file was rewritten in the working directory. The older architecture script has a version guard and stops on current data. See [the execution ledger](EVIDENCE_AND_UNCERTAINTY_REGISTER.md).
- **Hosted review.** `.github/workflows/review.yml:3-21` triggers on main pushes, PRs targeting main and manual dispatch, with read-only repository contents, same-ref cancellation and a 30-minute Ubuntu 24.04 job. Lines 23–47 pin checkout/setup actions, select Node 24.13.0, print tool versions, run a locked install with lifecycle scripts disabled, regenerate records, run the review and check tracked documentation/report differences. GitHub's read-only Actions API returned [run 51879582211](https://github.com/alirh6/webKav/actions/runs/51879582211) for this exact commit, attempt 1, completed successfully at 01:49:42 UTC. The job listing marked the install, source, catalogs, technical review and diff steps successful. This is remote status evidence. No rerun was triggered and no detailed runner log or browser version was inferred.

## Per-file register

Each entry below records the original path, physical line count, checkout byte count, first 12 hexadecimal characters of the checkout SHA-256 and inspection role. The commit and tree identify the full Git objects. Calculate a full local hash from bytes with `Get-FileHash -Algorithm SHA256 -LiteralPath <path>`. On a different Git checkout policy compare the Git blob first. The binary image has no line count. Multi-record ranges in the content descriptions are first/last identifiers in file order and do not imply intermediate numeric continuity.

### Repository root

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `.gitattributes` | 4 | 185 | `7ac365bb0571` | Line-ending policies and exact-byte exceptions |

### `.github/workflows/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `.github/workflows/review.yml` | 47 | 1453 | `a4eaabcb1b31` | Hosted job triggers, permissions, regenerated documents and verification |

### Repository root

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `.gitignore` | 29 | 313 | `39bd9ae68fbb` | Build, dependency, local report, state and editor exclusions |
| `CONTRIBUTING.md` | 16 | 2220 | `eec9dff473df` | Change discipline, review and evidence expectations |
| `README.md` | 52 | 7613 | `1ec494f33634` | Persian product overview, startup, progression and release boundary |
| `Start-Here.txt` | 34 | 5888 | `ff0301fb264d` | Plain-text first run, prerequisites and recovery guidance |
| `Start-WebKav.cmd` | 13 | 523 | `6572c77af296` | Windows setup checks, build and server entry point |

### `content/assessments/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `content/assessments/async.json` | 249 | 38505 | `a332b7b3e18f` | 19 practice worksheets (C-async-promise-363 to C-async-budget-381) |
| `content/assessments/browser.json` | 366 | 60698 | `1dcc04453947` | 28 practice worksheets (C-pw-lifecycle-560 to C-pw-debug-587) |
| `content/assessments/crawling.json` | 535 | 86501 | `93bb7ca4770a` | 41 practice worksheets (C-crawlee-core-591 to C-frontier-recovery-636) |
| `content/assessments/distributed.json` | 236 | 38788 | `d8cdc177f13a` | 18 practice worksheets (C-distributed-lease-746 to C-capstone-01) |
| `content/assessments/dom.json` | 561 | 92112 | `e4d127b8cd26` | 43 practice worksheets (C-dom-parsing-484 to C-cheerio-quality-529) |
| `content/assessments/expansion-bridges.json` | 54 | 7654 | `5bb53c2dee09` | 4 practice worksheets (C-js-records-01 to C-time-basics-01) |
| `content/assessments/extensions.json` | 171 | 26326 | `43a696568c24` | 13 practice worksheets (C-api-contracts-01 to C-web-archives-01) |
| `content/assessments/fetch-data.json` | 587 | 95498 | `a997307ee4c4` | 45 practice worksheets (C-http-client-537 to C-data-pipeline-665) |
| `content/assessments/http.json` | 483 | 78332 | `ae77ecbe341b` | 37 practice worksheets (C-net-transport-442 to C-http-api-478) |
| `content/assessments/js.json` | 314 | 51516 | `8ef783ef5b7e` | 24 practice worksheets (C-js-values-336 to C-js-runtime-357) |
| `content/assessments/node.json` | 249 | 41088 | `efc0d2f2e918` | 19 practice worksheets (C-node-runtime-416 to C-node-debug-436) |
| `content/assessments/operations-documents.json` | 509 | 85382 | `d5ff84b7d5a2` | 39 practice worksheets (C-ops-observe-720 to C-documents-change-793) |
| `content/assessments/orientation.json` | 132 | 20107 | `497a0d02cee5` | 10 practice worksheets (C-orientation-319 to C-orientation-328) |
| `content/assessments/reliability.json` | 327 | 55976 | `05450f3681d2` | 25 practice worksheets (C-test-layers-671 to C-reliability-recovery-698) |
| `content/assessments/rights.json` | 132 | 20016 | `0d2b4cca7ee4` | 10 practice worksheets (C-rights-807 to C-rights-815) |
| `content/assessments/security.json` | 197 | 27030 | `fbff489c14b8` | 15 practice worksheets (C-security-network-702 to C-security-data-716) |
| `content/assessments/start.json` | 67 | 10589 | `8a062d643e1e` | 5 practice worksheets (C-web-evidence-01 to C-js-collections-01) |
| `content/assessments/typescript.json` | 314 | 60195 | `b6e6938cee88` | 24 practice worksheets (C-ts-foundation-387 to C-ts-validation-410) |

### `content/clinics/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `content/clinics/async-ts.json` | 152 | 38056 | `bf5ae35acfa3` | 10 diagnostic walkthroughs (L-async-promise to L-ts-validation) |
| `content/clinics/browser.json` | 152 | 37201 | `f33fd73bd376` | 10 diagnostic walkthroughs (L-pw-lifecycle to L-crawlee-ops) |
| `content/clinics/data.json` | 137 | 34519 | `c2963e416269` | 9 diagnostic walkthroughs (L-frontier-scope to L-data-pipeline) |
| `content/clinics/documents.json` | 62 | 15204 | `f3e83f38b338` | 4 diagnostic walkthroughs (L-documents-formats to L-capstone) |
| `content/clinics/dom.json` | 107 | 27825 | `cacacd1e1ab8` | 7 diagnostic walkthroughs (L-dom-parsing to L-cheerio-quality) |
| `content/clinics/expansion-archives.json` | 32 | 7572 | `a43cf6eeffab` | 2 diagnostic walkthroughs (L-document-ocr to L-web-archives) |
| `content/clinics/expansion-bridges.json` | 62 | 10935 | `58fbcfeeaf0d` | 4 diagnostic walkthroughs (L-js-records to L-time-basics) |
| `content/clinics/expansion-core.json` | 122 | 31754 | `81184ab2d11b` | 8 diagnostic walkthroughs (L-api-contracts to L-entity-resolution) |
| `content/clinics/expansion-graphql.json` | 17 | 3891 | `e9245ac18c28` | 1 diagnostic walkthroughs (L-graphql-pages) |
| `content/clinics/expansion-sql.json` | 32 | 7797 | `065e43561e81` | 2 diagnostic walkthroughs (L-sql-foundations to L-sql-recovery) |
| `content/clinics/fetch.json` | 92 | 23074 | `95a7bb24631a` | 6 diagnostic walkthroughs (L-http-client to L-http-tests) |
| `content/clinics/http.json` | 152 | 37590 | `7676a89fa19d` | 10 diagnostic walkthroughs (L-net-transport to L-http-api) |
| `content/clinics/js.json` | 137 | 33414 | `8621cdcf2bcf` | 9 diagnostic walkthroughs (L-js-values to L-js-runtime) |
| `content/clinics/node.json` | 92 | 23443 | `8d72f2c3004d` | 6 diagnostic walkthroughs (L-node-runtime to L-node-debug) |
| `content/clinics/ops.json` | 122 | 29872 | `361ef6d74124` | 8 diagnostic walkthroughs (L-ops-observe to L-distributed-guarantees) |
| `content/clinics/reliability.json` | 107 | 26362 | `ddab7c920495` | 7 diagnostic walkthroughs (L-test-layers to L-security-data) |
| `content/clinics/start.json` | 77 | 17667 | `27af077508a3` | 5 diagnostic walkthroughs (L-orientation to L-local-versions) |

### `content/drills/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `content/drills/01.json` | 331 | 66807 | `63bf5ddddd31` | 47 worked drills (C-orientation-319 to C-js-runtime-357) |
| `content/drills/02.json` | 303 | 64593 | `72dcab1c5f2a` | 43 worked drills (C-async-promise-363 to C-ts-validation-410) |
| `content/drills/03.json` | 303 | 68166 | `37100e4404d5` | 43 worked drills (C-node-runtime-416 to C-http-cache-465) |
| `content/drills/04.json` | 268 | 51503 | `5e6ded58e6be` | 38 worked drills (C-http-capacity-466 to C-browser-state-508) |
| `content/drills/05.json` | 261 | 54045 | `f6158ef2cde1` | 37 worked drills (C-cheerio-select-512 to C-http-tests-554) |
| `content/drills/06.json` | 331 | 67186 | `4987fde5db7e` | 47 worked drills (C-pw-lifecycle-560 to C-crawlee-ops-609) |
| `content/drills/07.json` | 338 | 63354 | `f4e5e375f5df` | 48 worked drills (C-frontier-scope-615 to C-data-pipeline-665) |
| `content/drills/08.json` | 282 | 54848 | `506c1f84dcbf` | 40 worked drills (C-test-layers-671 to C-security-data-716) |
| `content/drills/09.json` | 268 | 56970 | `e65d11123331` | 38 worked drills (C-ops-observe-720 to C-distributed-guarantees-762) |
| `content/drills/10.json` | 135 | 31719 | `2f4a9720d79a` | 19 worked drills (C-documents-formats-776 to C-capstone-01) |
| `content/drills/expansion-api.json` | 9 | 1785 | `6bb695e2d55a` | 1 worked drills (C-api-contracts-01) |
| `content/drills/expansion-archives.json` | 16 | 5181 | `59edef7b5467` | 2 worked drills (C-document-ocr-01 to C-web-archives-01) |
| `content/drills/expansion-bridges.json` | 30 | 4849 | `ce6906881286` | 4 worked drills (C-js-records-01 to C-time-basics-01) |
| `content/drills/expansion-crawl-traps.json` | 9 | 1718 | `150c6a4a05b9` | 1 worked drills (C-crawl-traps-01) |
| `content/drills/expansion-discovery-protocols.json` | 9 | 1758 | `5f195f608090` | 1 worked drills (C-discovery-protocols-01) |
| `content/drills/expansion-entity-resolution.json` | 9 | 1840 | `cb54350068bf` | 1 worked drills (C-entity-resolution-01) |
| `content/drills/expansion-event-streams.json` | 9 | 1352 | `9daef101776e` | 1 worked drills (C-event-streams-01) |
| `content/drills/expansion-graphql.json` | 9 | 3013 | `2cf8af3afa66` | 1 worked drills (C-graphql-pages-01) |
| `content/drills/expansion-html-basics.json` | 9 | 1555 | `21aad1edd7d8` | 1 worked drills (C-html-basics-01) |
| `content/drills/expansion-replay.json` | 9 | 1695 | `cc651bd9f15a` | 1 worked drills (C-browser-replay-01) |
| `content/drills/expansion-sql.json` | 16 | 5821 | `ce48fe3de411` | 2 worked drills (C-sql-foundations-01 to C-sql-recovery-01) |
| `content/drills/expansion-start.json` | 16 | 3329 | `4e33b9b0b9fd` | 2 worked drills (C-web-evidence-01 to C-local-versions-01) |
| `content/drills/expansion-structured-data.json` | 9 | 1701 | `2cf49ecc0326` | 1 worked drills (C-structured-data-01) |

### `content/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `content/fieldwork.json` | 805 | 70622 | `67e293d8e5f8` | Chapter cases, 23 scenarios with 90 answers and follow-ups |

### `content/foundation/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `content/foundation/ledger.json` | 189 | 9557 | `4a2986320e77` | Three guided tables for price, seats and weight |
| `content/foundation/primer.json` | 236 | 35526 | `61704e56da5f` | Pre-course reading and observation in ten sections |

### `content/lessons/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `content/lessons/async-ts.json` | 632 | 250432 | `db91bb2b780c` | 10 lesson bodies (L-async-promise to L-ts-validation), 42 runnable |
| `content/lessons/browser.json` | 989 | 217540 | `15e56bf62de6` | 10 lesson bodies (L-pw-lifecycle to L-crawlee-ops), 12 runnable |
| `content/lessons/data.json` | 846 | 200015 | `e6e311bd6a43` | 9 lesson bodies (L-frontier-scope to L-data-pipeline), 23 runnable |
| `content/lessons/documents.json` | 332 | 124393 | `cfb8381a7356` | 4 lesson bodies (L-documents-formats to L-capstone), 22 runnable |
| `content/lessons/dom.json` | 729 | 168034 | `17ddf43eec20` | 7 lesson bodies (L-dom-parsing to L-cheerio-quality), 16 runnable |
| `content/lessons/expansion-api.json` | 209 | 38060 | `d60a74a10b10` | 1 lesson bodies (L-api-contracts), 5 runnable |
| `content/lessons/expansion-archives.json` | 253 | 78766 | `400ddf9cdff2` | 2 lesson bodies (L-document-ocr to L-web-archives), 6 runnable |
| `content/lessons/expansion-bridges.json` | 608 | 85189 | `6b94186e5220` | 4 lesson bodies (L-js-records to L-time-basics), 22 runnable |
| `content/lessons/expansion-crawl-traps.json` | 166 | 31027 | `a889c18a752c` | 1 lesson bodies (L-crawl-traps), 4 runnable |
| `content/lessons/expansion-discovery-protocols.json` | 189 | 40867 | `3130bcd642db` | 1 lesson bodies (L-discovery-protocols), 6 runnable |
| `content/lessons/expansion-entity-resolution.json` | 192 | 24494 | `884ff684d753` | 1 lesson bodies (L-entity-resolution), 5 runnable |
| `content/lessons/expansion-event-streams.json` | 194 | 36854 | `f205c30fb835` | 1 lesson bodies (L-event-streams), 5 runnable |
| `content/lessons/expansion-graphql.json` | 199 | 60572 | `288ec5221c7c` | 1 lesson bodies (L-graphql-pages), 3 runnable |
| `content/lessons/expansion-html-basics.json` | 222 | 33814 | `e93a52d3ed95` | 1 lesson bodies (L-html-basics), 3 runnable |
| `content/lessons/expansion-replay.json` | 147 | 32665 | `f261b0099909` | 1 lesson bodies (L-browser-replay), 2 runnable |
| `content/lessons/expansion-sql.json` | 320 | 79944 | `0d031b78e696` | 2 lesson bodies (L-sql-foundations to L-sql-recovery), 7 runnable |
| `content/lessons/expansion-start.json` | 309 | 48247 | `0f1864e44ebc` | 2 lesson bodies (L-web-evidence to L-local-versions), 1 runnable |
| `content/lessons/expansion-structured-data.json` | 164 | 35849 | `ca9f53f7e555` | 1 lesson bodies (L-structured-data), 5 runnable |
| `content/lessons/fetch.json` | 649 | 154549 | `fe2400c0292b` | 6 lesson bodies (L-http-client to L-http-tests), 21 runnable |
| `content/lessons/http.json` | 509 | 209905 | `a13ef32fd160` | 10 lesson bodies (L-net-transport to L-http-api), 13 runnable |
| `content/lessons/js.json` | 1263 | 244609 | `8271344bab2b` | 9 lesson bodies (L-js-values to L-js-runtime), 50 runnable |
| `content/lessons/node.json` | 381 | 191267 | `a3d03d8f1ffb` | 6 lesson bodies (L-node-runtime to L-node-debug), 23 runnable |
| `content/lessons/ops.json` | 792 | 168501 | `ba00d2b797fd` | 8 lesson bodies (L-ops-observe to L-distributed-guarantees), 18 runnable |
| `content/lessons/reliability.json` | 464 | 147142 | `531bd4cc7a0a` | 7 lesson bodies (L-test-layers to L-security-data), 16 runnable |
| `content/lessons/start.json` | 699 | 145662 | `e142cb3ba83f` | 3 lesson bodies (L-orientation to L-workbench), 2 runnable |

### `content/prerequisites/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `content/prerequisites/advanced.json` | 310 | 16021 | `df3fe0be8efe` | 8 entry maps (L-security-network to L-capstone) |
| `content/prerequisites/async-types.json` | 476 | 26602 | `a5dfd33355ba` | 14 entry maps (L-async-promise to L-reliability-recovery) |
| `content/prerequisites/browser-dom.json` | 435 | 25605 | `c9e70a35dfbc` | 13 entry maps (L-dom-parsing to L-pw-debug) |
| `content/prerequisites/fetch-data.json` | 403 | 23945 | `5c653ef663c7` | 11 entry maps (L-http-client to L-data-pipeline) |
| `content/prerequisites/http-ops.json` | 481 | 25773 | `3ac9ee9b578f` | 17 entry maps (L-net-transport to L-documents-change) |
| `content/prerequisites/node-crawl.json` | 449 | 25909 | `ab65ffde408b` | 15 entry maps (L-node-packages to L-frontier-recovery) |
| `content/prerequisites/start.json` | 188 | 8674 | `f95089c2d871` | 9 entry maps (L-workbench to L-js-runtime) |

### `content/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `content/project-applications.json` | 802 | 73153 | `1b58d4da0fb7` | 130 lesson transfer prompts across 30 project IDs |

### `content/step-cases/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `content/step-cases/L-js-control-flow.json` | 283 | 34668 | `015c997d9cc0` | 7 focused cases, 30 answers |
| `content/step-cases/L-js-functions.json` | 305 | 35731 | `b39495b8c189` | 7 focused cases, 30 answers |
| `content/step-cases/L-js-values.json` | 355 | 32584 | `d1ed8d3ea65c` | 8 focused cases, 34 answers |
| `content/step-cases/L-local-versions.json` | 132 | 9648 | `6c7aea9748b2` | 4 focused cases, 13 answers |
| `content/step-cases/L-orientation.json` | 250 | 17922 | `55dcf594d1ba` | 7 focused cases, 23 answers |
| `content/step-cases/L-rights.json` | 266 | 19819 | `a563a95eec7a` | 8 focused cases, 24 answers |
| `content/step-cases/L-web-evidence.json` | 136 | 9407 | `056846e914a1` | 4 focused cases, 12 answers |
| `content/step-cases/L-workbench.json` | 420 | 30907 | `645ebaf40f51` | 12 focused cases, 36 answers |
| `content/step-cases/primer.json` | 318 | 21544 | `9abc75b3b5a5` | 10 focused cases, 32 answers |

### `content/steps/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `content/steps/01-start.json` | 346 | 30357 | `0c0189c87fb8` | 5 lessons, 35 step boundaries |
| `content/steps/02-language.json` | 950 | 118555 | `814eb02c4770` | 22 lessons, 140 step boundaries |
| `content/steps/03-runtime-web.json` | 682 | 92776 | `4a53a8a6d010` | 19 lessons, 107 step boundaries |
| `content/steps/04-extraction.json` | 1036 | 136452 | `28c995623899` | 25 lessons, 164 step boundaries |
| `content/steps/05-engineering.json` | 738 | 103929 | `27c27079ff31` | 20 lessons, 116 step boundaries |
| `content/steps/06-operations.json` | 612 | 87566 | `c486c7f0276b` | 17 lessons, 96 step boundaries |

### `docs/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `docs/REVIEW.md` | 67 | 8076 | `3cf85a177ae5` | Fresh checkout and bounded validation instructions |

### `docs/curriculum/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `docs/curriculum/assessment-strategy.md` | 33 | 2312 | `5e6999b3baee` | Diagnostic path, evidence fields and level policy |
| `docs/curriculum/completion-criteria.md` | 17 | 1412 | `0976c60c9fc4` | Eleven completion conditions and checker limitations |
| `docs/curriculum/concept-registry.md` | 425 | 49510 | `f4a32fa7b033` | Generated human-readable concept list |
| `docs/curriculum/course-blueprint.md` | 40 | 4945 | `1b179cd72c04` | Planned sequence, depth, language and scope |
| `docs/curriculum/coverage-matrix.md` | 425 | 136849 | `42c7a41b4e81` | Generated concept, dependencies and acceptance links |
| `docs/curriculum/curriculum-audit.md` | 50 | 7753 | `1d85b791bb2e` | Earlier scope review and explicit unresolved coverage |

### `docs/curriculum/data/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `docs/curriculum/data/assessments.json` | 16975 | 934562 | `61c37c82387c` | 419 planned assessment tasks, targets, rubrics and worksheet fingerprints |
| `docs/curriculum/data/concept-relations.json` | 5963 | 400415 | `77e45e01c72c` | 993 directed or associative links and rationales |
| `docs/curriculum/data/concepts.json` | 12963 | 767921 | `746e07630890` | 419 scoped concepts, references, prerequisites, target artifacts and levels |
| `docs/curriculum/data/exercises.json` | 5454 | 768745 | `7e9b200e1ccf` | 419 planned exercises with input and output contracts |
| `docs/curriculum/data/lab-catalog.json` | 1781 | 59202 | `8f4380a4d98c` | 27 planned scenario contracts, separate from executable lab programs |
| `docs/curriculum/data/legacy-id-map.json` | 626 | 17201 | `a9bda5216628` | 18 legacy navigation aliases with split replacement records |
| `docs/curriculum/data/lessons.json` | 5318 | 477897 | `929d72fa7482` | 108 planned lesson memberships, entry conditions and goals |
| `docs/curriculum/data/planning-policy.json` | 179 | 18287 | `a2e502bf7af2` | Measurement, assessment, Reader and evidence policies |
| `docs/curriculum/data/projects.json` | 3499 | 201672 | `ae3a81366859` | 30 planned projects, dependencies, acceptance and application coverage |
| `docs/curriculum/data/requirement-teaching-bindings.json` | 8013 | 441250 | `be20d536671d` | 395 named bullets joined to proposed delivery and evidence IDs |
| `docs/curriculum/data/scope-coverage.json` | 3959 | 111443 | `3731b635b70a` | Exact topic list, source digest and coverage mapping |
| `docs/curriculum/data/sources.json` | 1095 | 60898 | `400dc2389259` | 109 source records with declared checks and versions |

### `docs/curriculum/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `docs/curriculum/diagnostic-and-final-assessment.md` | 41 | 8016 | `93bbb129a932` | Placement and exit rules, local rehearsal limits |
| `docs/curriculum/expansion-audit.md` | 57 | 16268 | `f1eefad496dc` | Extension rationale, transfer expectations and review boundary |
| `docs/curriculum/first-chapter.txt` | 1829 | 293373 | `0a77f8f0560c` | Generated offline chapter workbook |
| `docs/curriculum/first-pilot.md` | 84 | 16211 | `45d52cd2bd3a` | First independent handoff observation and aid protocol |
| `docs/curriculum/foundation-edge-review.md` | 184 | 51634 | `1eaab97da480` | Pair-level orientation and permission prerequisite adjudication |
| `docs/curriculum/lab-catalog.md` | 33 | 7645 | `86e523ba5349` | Generated 27-scenario planning table |
| `docs/curriculum/learning-outcomes.md` | 32 | 3189 | `e73bd5a75630` | Eighteen high-level intended outcomes |
| `docs/curriculum/lesson-dependency-map.md` | 116 | 32971 | `4494de616dd8` | Generated lesson ordering and rationale view |
| `docs/curriculum/mastery-audit.md` | 60 | 13257 | `6fc8839cdb4e` | Existing outcome-to-practice analysis and limits |
| `docs/curriculum/mastery-rubric.md` | 21 | 1468 | `617335fe9516` | Behavioral evidence anchors for L0 through L5 |
| `docs/curriculum/performance-contract.md` | 35 | 5986 | `21339d76dec8` | Workload, measurement variables and baseline policy |
| `docs/curriculum/project-roadmap.md` | 390 | 76521 | `00e67499598e` | Generated project mapping, launch and acceptance expectations |
| `docs/curriculum/reader-course-map.md` | 4633 | 732685 | `6ae238757c9e` | Generated 108-lesson teaching and application map |
| `docs/curriculum/requirements-traceability.json` | 72425 | 3176926 | `84269e79fc43` | 1,455 line-level units, source quotes, applicability and output routes |
| `docs/curriculum/requirements-traceability.md` | 1496 | 783048 | `0580cf4b4e5f` | Human-readable unit and plan crosswalk |
| `docs/curriculum/study-steps.md` | 4429 | 594006 | `066e7d4ec63d` | Generated sequence of primer and lesson steps |
| `docs/curriculum/technical-reference-policy.md` | 26 | 1708 | `ddb0b7b312a2` | Source authority, version and verification status vocabulary |
| `docs/curriculum/zero-start.txt` | 351 | 49413 | `224a8f2fba4a` | Generated pre-code offline start text |

### `docs/project-control/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `docs/project-control/DECISIONS.md` | 107 | 14053 | `d9218e0a9df4` | Architecture decisions, gate boundaries and review release |
| `docs/project-control/EVIDENCE.md` | 196 | 39441 | `8a0c6c7c4bd7` | Dated evidence E-000 through E-020 and stated limitations |
| `docs/project-control/HANDOFF.md` | 83 | 10438 | `449e3ded0812` | Resumption context, prior results and unresolved items |
| `docs/project-control/NEXT_AGENT_PROMPT.md` | 25 | 4077 | `7c1aa79ddee0` | Historical continuation brief, subordinate to this mission |
| `docs/project-control/OPEN_ISSUES.md` | 31 | 10750 | `feb047442c7d` | Twenty-three editorial issue records in mixed states |
| `docs/project-control/PROJECT_CHARTER.md` | 9908 | 205799 | `294d5dfcd8f1` | Governing requirements with full normalized source annex |
| `docs/project-control/PROJECT_STATE.md` | 65 | 11161 | `88712951b187` | Current and historical status assertions |
| `docs/project-control/ROADMAP.md` | 52 | 8660 | `43f366782105` | Ordered gates, acceptance requirements and history |

### `docs/project-control/sources/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `docs/project-control/sources/mission-original.lines.md` | 8586 | 189394 | `10be6b86a996` | Numbered and escaped representation of the entire source |
| `docs/project-control/sources/mission-original.manifest.json` | 12913 | 333422 | `5c11d67852ca` | Full physical line index, encoding and digests |
| `docs/project-control/sources/mission-original.txt` | 2145 | 83918 | `f9c2901be088` | Byte-preserved original governing text, 2,145 lines |

### `docs/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `docs/reader-home.png` | image | 300230 | `1cfdea4c581b` | Inspected static Persian home screenshot, 1360 × 900 |

### `docs/superpowers/plans/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `docs/superpowers/plans/2026-12-25-small-steps.md` | 17 | 4139 | `287e4cf7b7e8` | Historical small-step implementation plan |

### `fixtures/assessment/diagnostic-v1/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `fixtures/assessment/diagnostic-v1/answers.md` | 117 | 17005 | `52ed6c2a042a` | Placement worked answers and transfer reasoning |
| `fixtures/assessment/diagnostic-v1/api.json` | 9 | 151 | `3d25d667235a` | Placement first JSON reply |
| `fixtures/assessment/diagnostic-v1/catalog.html` | 21 | 864 | `fde4be4d1b94` | Placement local listing |
| `fixtures/assessment/diagnostic-v1/exam.md` | 83 | 12712 | `8b1d4d06d000` | Placement questions and constraints |
| `fixtures/assessment/diagnostic-v1/guide.md` | 21 | 2821 | `8742be1b1a58` | Placement setup and instructions |
| `fixtures/assessment/diagnostic-v1/manifest.json` | 38 | 2153 | `d5b849889cdb` | Placement scope and local inputs |
| `fixtures/assessment/diagnostic-v1/next.json` | 10 | 180 | `879540e1afdd` | Placement continuation response |
| `fixtures/assessment/diagnostic-v1/rubric.md` | 53 | 8858 | `69ae11d8c178` | Placement evaluation rules |
| `fixtures/assessment/diagnostic-v1/transfer.json` | 18 | 284 | `0dcd3ac34548` | Placement changed warehouse case |
| `fixtures/assessment/diagnostic-v1/worksheet.md` | 149 | 8106 | `1bd6a29a16e6` | Placement learner evidence form |

### `fixtures/assessment/final-v1/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `fixtures/assessment/final-v1/answer.md` | 47 | 9189 | `08a4e21c807f` | F-001 worked solution and limits |
| `fixtures/assessment/final-v1/brief.md` | 88 | 15260 | `3d6110253f1b` | F-001 assignment and boundaries |
| `fixtures/assessment/final-v1/reference.mjs` | 180 | 8390 | `45164ccab4cd` | F-001 local reference solver |
| `fixtures/assessment/final-v1/resources.mjs` | 90 | 5939 | `8301d00dcaed` | F-001 simulated sources and transient failure selection |
| `fixtures/assessment/final-v1/rubric.md` | 28 | 6220 | `12c642641b02` | F-001 evaluation rules |
| `fixtures/assessment/final-v1/service.mjs` | 83 | 3647 | `2826165a9797` | F-001 three loopback services and event collection |
| `fixtures/assessment/final-v1/station-page.js` | 38 | 1874 | `5e96954953a5` | F-001 dynamic display script |
| `fixtures/assessment/final-v1/worksheet.json` | 290 | 7993 | `8521a34e8d83` | F-001 machine-readable rubric references and unreviewed record |

### `fixtures/assessment/first-v1/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `fixtures/assessment/first-v1/answer.md` | 37 | 4379 | `fbc2bf22cd0d` | First handoff worked solution and limits |
| `fixtures/assessment/first-v1/brief.md` | 24 | 4885 | `6a138da61a0d` | First handoff assignment and boundaries |
| `fixtures/assessment/first-v1/change.md` | 27 | 4120 | `be5d6863af24` | First handoff changed task requirements |
| `fixtures/assessment/first-v1/delivery.md` | 38 | 6642 | `7e40dd48f0d3` | First handoff delivery contract |
| `fixtures/assessment/first-v1/labels-key.md` | 36 | 5454 | `c47164b2b40c` | First handoff label exercise key |
| `fixtures/assessment/first-v1/labels.md` | 36 | 4330 | `f15dad2aa605` | First handoff label exercise |
| `fixtures/assessment/first-v1/paper.md` | 35 | 1860 | `cc2c49e10f5b` | First handoff paper equivalent |
| `fixtures/assessment/first-v1/rubric.md` | 33 | 5778 | `9fcfba4e777d` | First handoff evaluation rules |
| `fixtures/assessment/first-v1/worksheet.md` | 38 | 3779 | `e8f0c85ee9a5` | First handoff learner evidence form |

### `labs/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `labs/browser.mjs` | 145 | 7188 | `6597f62f4609` | Five browser behavior models, no browser automation |
| `labs/clock.mjs` | 24 | 796 | `30aaae68af24` | Logical time and scripted scheduling |
| `labs/data.mjs` | 123 | 6367 | `2792744654ae` | Data, API and change-detection cases |
| `labs/documents.mjs` | 175 | 8151 | `12463508b06b` | Structured document exercise logic |
| `labs/guide.json` | 191 | 28754 | `6f7a70d64ec5` | All 27 lab briefs, hints and reference solutions |
| `labs/markup.mjs` | 71 | 3167 | `70f7f2693bf1` | Local markup helpers |
| `labs/recovery.mjs` | 79 | 3550 | `8f0790a438cf` | Restart and persistent work exercise |
| `labs/run.mjs` | 36 | 1646 | `9a6ce2f38bb1` | Exercise selection, execution and result printing |
| `labs/timing.mjs` | 194 | 8289 | `3c49b91acff0` | Timing, retry and fault scenarios |
| `labs/transport.mjs` | 230 | 10493 | `5831534ff0ca` | Loopback HTTP, API and file response cases |

### Repository root

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `package-lock.json` | 6449 | 223088 | `78a3faa1a64b` | Locked dependency graph, resolved versions and integrity metadata |
| `package.json` | 58 | 2409 | `97ccb734bd25` | ESM package, engines, direct pins, scripts and review chain |

### `projects/01/P-001/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `projects/01/P-001/acceptance.mjs` | 15 | 818 | `da90d7bc3d38` | P-001 reference assertions |
| `projects/01/P-001/fixture.html` | 8 | 649 | `50e112570ca1` | P-001 HTML input |
| `projects/01/P-001/solution.mjs` | 29 | 1107 | `28f99b7ab673` | P-001 reference program |

### `projects/01/P-002/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `projects/01/P-002/acceptance.mjs` | 16 | 971 | `35f82b0ee94f` | P-002 reference assertions |
| `projects/01/P-002/fixture.html` | 14 | 676 | `b5ab86550aca` | P-002 HTML input |
| `projects/01/P-002/solution.mjs` | 63 | 2338 | `2b3d4a50aadc` | P-002 reference program |

### `projects/01/P-003/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `projects/01/P-003/acceptance.mjs` | 13 | 829 | `38ce263297f9` | P-003 reference assertions |
| `projects/01/P-003/fixture.html` | 10 | 508 | `3d15d1e750d1` | P-003 HTML input |
| `projects/01/P-003/solution.mjs` | 32 | 1221 | `301749fb299d` | P-003 reference program |

### `projects/01/P-004/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `projects/01/P-004/acceptance.mjs` | 17 | 988 | `7ec325815677` | P-004 reference assertions |
| `projects/01/P-004/solution.mjs` | 38 | 1598 | `952affd22eb1` | P-004 reference program |

### `projects/01/P-005/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `projects/01/P-005/acceptance.mjs` | 17 | 1065 | `703905030f2b` | P-005 reference assertions |
| `projects/01/P-005/solution.mjs` | 67 | 3112 | `8f9f6685a114` | P-005 reference program |

### `projects/01/P-006/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `projects/01/P-006/acceptance.mjs` | 17 | 1000 | `64c10861392b` | P-006 reference assertions |
| `projects/01/P-006/solution.mjs` | 37 | 1645 | `55a57f1f7739` | P-006 reference program |

### `projects/01/P-007/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `projects/01/P-007/acceptance.mjs` | 18 | 972 | `f2e00f289de4` | P-007 reference assertions |
| `projects/01/P-007/solution.mjs` | 59 | 2276 | `ababab9fe36c` | P-007 reference program |

### `projects/01/P-008/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `projects/01/P-008/acceptance.mjs` | 25 | 1014 | `22e2aa457785` | P-008 reference assertions |
| `projects/01/P-008/solution.mjs` | 67 | 2303 | `93d3f2cd3322` | P-008 reference program |

### `projects/01/P-009/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `projects/01/P-009/acceptance.mjs` | 28 | 1391 | `645fae0acdc6` | P-009 reference assertions |
| `projects/01/P-009/solution.mjs` | 63 | 2601 | `d314e4d05283` | P-009 reference program |

### `projects/01/P-010/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `projects/01/P-010/acceptance.mjs` | 24 | 1194 | `9549226e03a5` | P-010 reference assertions |
| `projects/01/P-010/solution.mjs` | 56 | 2650 | `959c1537485a` | P-010 reference program |

### `projects/01/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `projects/01/files.mjs` | 18 | 624 | `532c931459a9` | Practice file access and temporary file utilities |
| `projects/01/guide.json` | 72 | 24651 | `0a13c714d92b` | P-001 to P-010 briefs, hints and transfer tasks |
| `projects/01/http.mjs` | 44 | 1682 | `016a10174ba7` | Local HTTP fixture and reading utilities |
| `projects/01/run.mjs` | 34 | 1608 | `0b4f94c03908` | First ten project checks |

### `projects/11/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `projects/11/P-011.mjs` | 98 | 3859 | `68ef96cdf1a2` | P-011 program and assertions |
| `projects/11/P-012.mjs` | 57 | 2407 | `b262dceb364d` | P-012 program and assertions |
| `projects/11/P-013.mjs` | 74 | 3236 | `f03a4735e63a` | P-013 program and assertions |
| `projects/11/P-014.mjs` | 74 | 3268 | `072dd0ce7810` | P-014 program and assertions |
| `projects/11/P-015.mjs` | 67 | 2898 | `d0b406f96cce` | P-015 program and assertions |
| `projects/11/P-016.mjs` | 64 | 3280 | `6daade36fa46` | P-016 program and assertions |
| `projects/11/P-017.mjs` | 88 | 3990 | `5e6ccd6eb2ef` | P-017 program and assertions |
| `projects/11/P-018.mjs` | 53 | 2610 | `637d3696f040` | P-018 program and assertions |
| `projects/11/P-019.mjs` | 98 | 4305 | `442580d990b2` | P-019 program and assertions |
| `projects/11/P-020.mjs` | 110 | 5552 | `be3363ccc986` | P-020 program and assertions |
| `projects/11/browser.mjs` | 34 | 1338 | `a77b3a3dff72` | Isolated browser context and local route fixtures |
| `projects/11/guide.json` | 72 | 26285 | `4e66056f5159` | P-011 to P-020 briefs, hints and transfer tasks |
| `projects/11/lab.mjs` | 53 | 2201 | `2558b206c978` | Shared second-batch test and run utilities |
| `projects/11/run.mjs` | 18 | 632 | `cd91e4180ec4` | Middle ten project checks |

### `projects/21/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `projects/21/P-021.mjs` | 55 | 2484 | `1054927a44f8` | P-021 program and assertions |
| `projects/21/P-022.mjs` | 52 | 2532 | `e95a880ab5cc` | P-022 program and assertions |
| `projects/21/P-023.mjs` | 104 | 5033 | `4c76a8d3d743` | P-023 program and assertions |
| `projects/21/P-024.mjs` | 62 | 2941 | `6b9fdec82b32` | P-024 program and assertions |
| `projects/21/P-025.mjs` | 65 | 3156 | `8e107c012369` | P-025 program and assertions |
| `projects/21/P-A.mjs` | 67 | 2999 | `2707cb75af84` | P-A program and assertions |
| `projects/21/P-B.mjs` | 78 | 4389 | `4a574d3df2a2` | P-B program and assertions |
| `projects/21/P-C.mjs` | 124 | 5387 | `6dd18857cf0d` | P-C program and assertions |
| `projects/21/P-D.mjs` | 114 | 5522 | `b58ac4eb7d42` | P-D program and assertions |
| `projects/21/P-E.mjs` | 92 | 4787 | `befe26c8f80d` | P-E program and assertions |
| `projects/21/document-reading.mjs` | 37 | 1866 | `5c792c029866` | Optional Poppler text and metadata experiment |
| `projects/21/document-samples.mjs` | 68 | 3018 | `788cf2f7cae8` | Local generated PDF and title comparison |
| `projects/21/guide.json` | 72 | 33479 | `42eeedacc269` | P-021 to P-025 and P-A to P-E briefs, hints and transfer tasks |
| `projects/21/lab.mjs` | 42 | 2006 | `9d330a5561e3` | Shared advanced exercise helpers |
| `projects/21/run.mjs` | 19 | 811 | `b2a176caca1a` | Advanced project checks |

### `projects/integrated/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `projects/integrated/catalog.mjs` | 122 | 5237 | `aaba9586742a` | Two-page fixture and price normalization logic |
| `projects/integrated/guide.json` | 60 | 14200 | `e19640c5a7e5` | Integrated price demonstration brief and extension |
| `projects/integrated/interrupt.mjs` | 26 | 928 | `1ded18ab0f00` | SQLite writer process interruption orchestrator |
| `projects/integrated/run.mjs` | 39 | 1628 | `9906c01f30d4` | Publish, fail, interrupt, replay and compare demonstration |
| `projects/integrated/storage.mjs` | 74 | 2947 | `a93cf1039f19` | Durable SQLite version and active-head transactions |

### `reports/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `reports/README.md` | 9 | 2104 | `226e85720e09` | Historical and generated evidence boundaries and redaction note |
| `reports/environment-baseline.md` | 57 | 2359 | `8d0e7b24d275` | Historical machine, versions, connectivity and limitations |
| `reports/mission-reconciliation.md` | 86 | 11099 | `0305f43171f8` | Generated original counts, qualifications and reconciliation |
| `reports/reader-architecture.json` | 41209 | 1211897 | `3141926e76e2` | December 23 snapshot of 89 lessons and 400 concepts |
| `reports/reader-architecture.mjs` | 335 | 34675 | `ef06f645a837` | Historical snapshot-specific validation with a frozen-input guard |
| `reports/reference-access.json` | 295 | 9673 | `91e2aeb4eb86` | Historical availability observations for 32 URLs |
| `reports/semantic-audit-engineering.json` | 4658 | 691733 | `960557cfa288` | Historical engineering screening records |
| `reports/semantic-audit-foundations.json` | 9602 | 908793 | `440f7955c46f` | Historical foundation judgments and findings |
| `reports/semantic-audit-operations.json` | 303 | 74881 | `5d304e4bd053` | Historical operations judgments, published path redaction |
| `reports/semantic-audit-phase0-validation.json` | 67 | 4439 | `9edd34b14bfe` | Bounded validation of historical early contracts and hashes |
| `reports/semantic-audit-prerequisites.json` | 29133 | 2261975 | `0237619282fb` | Historical hard-link observations, 3,632 rows |
| `reports/semantic-audit-validation.json` | 215 | 8597 | `93f559322fa4` | Historical aggregate coverage and limitations |
| `reports/semantic-audit-web.json` | 3844 | 670761 | `3f809df2a54b` | Historical web screening records, CRLF preserved |

### `scripts/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `scripts/assessment-cases.mjs` | 75 | 3161 | `0129a02c35f9` | Worksheet validation, version fingerprints and default contract selection |
| `scripts/build-curriculum.mjs` | 329 | 52322 | `54f1cb1c6d66` | Plan generator, specialist overrides and human-readable tables |
| `scripts/build-lab-catalog.mjs` | 72 | 11484 | `e3f915d1d7c0` | Lab scenario generator and planned acceptance contracts |
| `scripts/build-reader.mjs` | 393 | 14996 | `b2366ee74b42` | Reader assembly, content joins, exported examples, metrics and guides |
| `scripts/build-traceability.py` | 806 | 75344 | `a008728609cc` | Isolated source archival generator and integrity assertions |
| `scripts/check-document-links.mjs` | 120 | 5353 | `b35c5ab411c6` | Local Markdown and HTML targets and fragment resolution |
| `scripts/check-example-types.mjs` | 39 | 1878 | `835c9bc95707` | Strict TypeScript program over generated samples and diagnostic report |
| `scripts/check-planning.mjs` | 207 | 19325 | `f1e6483da13a` | Catalog, binding, prerequisite and policy checks |
| `scripts/check-reference-access.mjs` | 41 | 2177 | `d68467b73e5f` | Network availability tool read only, not invoked for this audit |
| `scripts/check-study-routes.mjs` | 74 | 4476 | `8de9ef95399e` | Browser navigation, ranges and chapter handoffs |
| `scripts/check-submission.mjs` | 35 | 1607 | `608fef45dd54` | Local price and final report comparison CLI |
| `scripts/course-checker.ts` | 49 | 2354 | `4524b9e0d004` | Structural validation command and report mode |
| `scripts/curriculum-extensions.mjs` | 230 | 31309 | `1d63833698ae` | Additional outcomes, contracts and preparation logic |
| `scripts/curriculum-foundation-contracts.mjs` | 295 | 70016 | `5db11d249830` | Orientation decisions, teaching and assessment descriptors |
| `scripts/curriculum-operational-contracts.mjs` | 28 | 6076 | `c5b5a8140173` | Operational stop and recovery task detail |
| `scripts/curriculum-projects.mjs` | 32 | 8179 | `8632502cdb75` | Named project planning inputs |
| `scripts/curriculum-references.mjs` | 425 | 49914 | `4db997fe7b8d` | Registry source definitions and lesson binding inputs |
| `scripts/curriculum-rights-contracts.mjs` | 312 | 59953 | `53a27c766126` | Permission and privacy contracts and preparation |
| `scripts/curriculum-task-contracts.mjs` | 467 | 73925 | `78f74f2d996e` | Special-case task specifications and rubric data |
| `scripts/curriculum-units.mjs` | 112 | 35723 | `d0378204f391` | Lesson units, intended ordering and concept grouping |
| `scripts/exam-documents.mjs` | 94 | 4416 | `40ccaf0fde7c` | Installed examination documents, presentation and keys |
| `scripts/fieldwork.mjs` | 51 | 2233 | `a9c7d900cf03` | Chapter case schema, binding and coverage |
| `scripts/foundation-ledger.mjs` | 34 | 1639 | `693c7b127b30` | Desk data checks and prepared scenario representation |
| `scripts/practice-sources.mjs` | 55 | 2295 | `479eee367876` | Per-exercise source file selection and inclusion |
| `scripts/prerequisites.mjs` | 70 | 2823 | `26c875e2c710` | Explicit and derived preparation paths |
| `scripts/project-applications.mjs` | 32 | 1218 | `b10f21275ef9` | Direct lesson application prompt validation |
| `scripts/reader-coverage.mjs` | 179 | 9114 | `f44ec31eac19` | Drill, clinic and lab joins and generated coverage view |
| `scripts/run-verification.mjs` | 53 | 2465 | `9a62b5ac1b36` | Five verification commands, outputs, status and snapshots |
| `scripts/serve-reader.mjs` | 131 | 4969 | `93728aec5b28` | Loopback launcher, static serving and reuse policy |
| `scripts/study-steps.mjs` | 227 | 15880 | `c65a34b47934` | Step boundaries, cases, revisions and study document generation |
| `scripts/test-examples.mjs` | 39 | 1695 | `6ebf8a77d27e` | Example subprocess time limits and normalized stdout oracle |
| `scripts/test-reader.mjs` | 754 | 43147 | `96343b91d2ee` | Chromium exercises, navigation, interaction, comparison and result capture |

### `src/course-checker/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `src/course-checker/graph.ts` | 62 | 2642 | `f16161d5dec4` | Dependency graph construction and cycle detection |
| `src/course-checker/load.ts` | 73 | 3572 | `fdf8de1a7832` | JSON loading and collection-level error handling |
| `src/course-checker/model.ts` | 144 | 3123 | `fbb62a87cc13` | Typed plan objects and validation reports |
| `src/course-checker/report.ts` | 30 | 1238 | `f1ef22ba983b` | Output formatting and issue summary |
| `src/course-checker/schema.ts` | 79 | 5460 | `3a90994a6057` | Runtime input shape validation |
| `src/course-checker/validate.ts` | 153 | 9679 | `a82afabeff73` | Identity, references, association consistency and cycles |

### `src/reader/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `src/reader/app.js` | 637 | 43478 | `53f742766ec1` | Startup, routes, interaction and persistence orchestration |
| `src/reader/assessment.js` | 91 | 5650 | `5cf6bc29fe64` | Self-evidence UI, revision, stop status and export |
| `src/reader/desk.js` | 183 | 15745 | `40f9ed945971` | Table editor, draft feedback and manual review view |
| `src/reader/diagrams.js` | 71 | 3590 | `738407ba5108` | Embedded explanatory diagrams and visual models |
| `src/reader/exam.js` | 94 | 8977 | `998779fd57bd` | Exam documents, answer reveal and file-check interface |
| `src/reader/fieldwork.js` | 84 | 5617 | `bc970162f43d` | Choice and numeric grading, explanation and follow-up view |
| `src/reader/halls-evening.json` | 17 | 184 | `da213aad64bc` | Changed first-handoff records |
| `src/reader/halls-morning.json` | 17 | 181 | `ce46f1589333` | Baseline first-handoff records |
| `src/reader/halls.html` | 39 | 2565 | `349e32cdc909` | Local observation page markup |
| `src/reader/halls.js` | 47 | 2142 | `5e72d1932031` | Local data loading, selection and presentation |
| `src/reader/hero.svg` | 39 | 4637 | `382a315f2f3b` | Home illustration |
| `src/reader/index.html` | 45 | 1973 | `5185939370f9` | Reader shell and initial fallback |
| `src/reader/ledger.js` | 135 | 7239 | `445796e3b460` | Input normalization and scenario result logic |
| `src/reader/lesson-block.js` | 27 | 1816 | `8fc4a950c7fd` | Section markup, code, examples and demonstrations |
| `src/reader/mark.svg` | 1 | 305 | `4a5f2748b7c6` | Brand mark |
| `src/reader/preparation.js` | 36 | 2134 | `d517877832dc` | Prerequisite and review links |
| `src/reader/report-checker.js` | 143 | 8796 | `503d651db8d5` | First, price and final output-only oracles |
| `src/reader/roadmap.js` | 278 | 34270 | `7559c7dd1b5d` | Visible chapter grouping and learning route |
| `src/reader/room-sheet.js` | 139 | 9452 | `eaab9d2791e4` | Guided room observations and keyed feedback |
| `src/reader/selectors.html` | 50 | 2922 | `d2138379c612` | Fixed selector exercise document |
| `src/reader/selectors.js` | 70 | 2513 | `1f450c481c3c` | Scoped extraction and typed validation exercise |
| `src/reader/shelf.html` | 38 | 2604 | `ce6efc88a8d0` | Dynamic local shelf markup |
| `src/reader/shelf.js` | 36 | 1668 | `19375f6495eb` | Local stock response and DOM update |
| `src/reader/startup.js` | 17 | 642 | `b23ea3ae048f` | Initial load and failure-recovery behavior |
| `src/reader/state.js` | 124 | 4546 | `59c8586a93ef` | Local progress validation, persistence and review schedule |
| `src/reader/stock.json` | 1 | 41 | `0c4a3eefcfd1` | Synthetic shelf response |
| `src/reader/study-state.js` | 94 | 4645 | `7d71306220eb` | Versioned step answers, assistance and exports |
| `src/reader/study.js` | 237 | 18432 | `7cdc5d6740f9` | Step views, navigation and assessment links |
| `src/reader/style.css` | 2224 | 36689 | `765bf163002c` | Typography, BiDi, color themes, responsive and print presentation |
| `src/reader/ui.js` | 104 | 7333 | `9ee1f0f9316f` | Shared markup, escaping, localized numbers, icons and navigation |
| `src/reader/workshop.js` | 117 | 12870 | `0a8ae14b26a7` | Guided laboratory and project presentation and source links |

### `tests/`

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `tests/assessment-cases.test.mjs` | 116 | 7157 | `1d791022e07b` | Worksheet uniqueness, revisions and evidence state |
| `tests/course-checker.test.ts` | 333 | 20537 | `c1253eae89ad` | Type boundary, malformed records, missing references and graph failures |
| `tests/curriculum-expansion.test.mjs` | 99 | 6052 | `94cbf55d1daa` | Reader order, changed cases and extended coverage |
| `tests/diagnostic-fixture.test.mjs` | 269 | 12485 | `230c53f8afc5` | D-001 fixtures, constrained inputs and answer consistency |
| `tests/document-links.test.mjs` | 64 | 2930 | `ecf103e3fd92` | Local target and anchor normalization and rejection |
| `tests/fieldwork.test.mjs` | 113 | 6427 | `a11e45272079` | Chapter coverage, answers and feedback |
| `tests/final-assessment.test.mjs` | 148 | 8588 | `f7a7f28e7f05` | Local service, reference runs and output-only checks |
| `tests/first-handoff.test.mjs` | 168 | 9507 | `936a06099d15` | Local bulletin, first paper, observations and label results |
| `tests/foundation-desk.test.mjs` | 53 | 3212 | `91adda29fd1e` | Draft display, stale answers and escaping |
| `tests/foundation-ledger.test.mjs` | 152 | 8357 | `94bb6c62add6` | Three tables, source identity and partial results |
| `tests/foundation-programs.test.mjs` | 80 | 4647 | `fb073ea53084` | Early worked programs and modified inputs |
| `tests/integrated-project.test.mjs` | 133 | 6586 | `ea1cb7360b0e` | Price source validation, publication and interruption |
| `tests/planning.test.mjs` | 343 | 28450 | `b56d817e14d1` | Generated contracts, source lines, roles and policy integration |
| `tests/prerequisites.test.mjs` | 86 | 5272 | `237c7e88f181` | Necessary and recommended links, coverage and rationales |
| `tests/project-applications.test.mjs` | 45 | 2267 | `b7510060e79e` | Direct project lesson alignment and prompt structure |
| `tests/reader-server.test.mjs` | 87 | 4010 | `06616fc2d17d` | Local Reader launch, reuse and serving behavior |
| `tests/reader.test.mjs` | 279 | 13383 | `33816533bc67` | Progress transfer, state, examples, rendering and references |
| `tests/study-state.test.mjs` | 98 | 5869 | `fbc19a365f8d` | Evidence boundaries, backup compatibility and retry |
| `tests/study-steps.test.mjs` | 136 | 7437 | `7ef30ea5bfe7` | Consecutive sections, revisions and step membership |
| `tests/study-view.test.mjs` | 118 | 6837 | `a27a3bceca85` | Links, routes, text and primer separation |

### Repository root

| Path | Lines | Bytes | SHA-256 prefix | Role |
|---|---:|---:|---|---|
| `tsconfig.json` | 20 | 574 | `bae2f1b22275` | Compiler target, strict options, module mode and included sources |
