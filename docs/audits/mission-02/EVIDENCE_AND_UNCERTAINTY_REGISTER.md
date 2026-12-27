# Evidence and uncertainty register

Mission 02 · Observations on 26 December 2026 · [Executive report](EXECUTIVE_DECISION_REPORT.md) · [Finding judgments](MISSION_01_INDEPENDENT_VERIFICATION.md) · [Decisions](DECISION_REGISTER.md)

**Evidence boundary.** The object of review is an existing Persian academy and a local audit packet. This record separates observations of the checkout, technical probes on known code, reports of earlier runs, judgments about educational risks and proposed future tests. No candidates, teachers, deployed systems or independent production operators were studied. All new content in this directory is a proposal or review record.

## Snapshot and custody

| Property | Observed fact or method |
|---|---|
| Repository | [alirh6/webKav](https://github.com/alirh6/webKav), local origin ending in `alirh6/webKav.git`. [Reviewed commit](https://github.com/alirh6/webKav/commit/1b32393e3466e9d3f9b3f55e18de72795e871631) `1b32393e3466e9d3f9b3f55e18de72795e871631`. GitHub main lookup returned the same commit at inspection. The working audit branch is local. |
| History | `audit/webkav-master-curriculum`, `main` and `origin/main` point to that commit. One reachable commit, non-shallow checkout. Commit date 26 December 2026 at 05:16:47 +03:30. No earlier project history is available through those tips. Git cannot date or authenticate the untracked audits. |
| Initial state | Normal short status showed the branch and `?? docs/audits/`. Expanded status isolated the 13 Mission 01 reports and their ZIP. No tracked or staged difference. The final scope check must use `-uall` because the directory-level summary hides new files. |
| Tools | Windows NT 10.0.19045, PowerShell 7.7.0, Git 2.54.0.windows.1, Python 3.14.2 with bytecode writing disabled, Node 24.13.0, npm 11.6.2, installed TypeScript 5.9.3. [12](TECHNICAL_REFERENCE_STANDARD.md) distinguishes present dependencies, primary sources and future support. |
| Read-only checks | Git status with branch and all untracked paths, branch listing, HEAD and log, history count, shallow flag, tracked names and index objects, raw checkout bytes, SHA-256 and ZIP member comparison. The raw Git blob computation differs only on `Start-WebKav.cmd`. Converting CRLF to LF gives the exact commit bytes. Preserve checkout line endings. |
| Baseline content digest | SHA-256 `32999b8f4ecd2a1cfaf088e919dffd9557766ef1d05f15cb81e6725210530133` over the 369 tracked paths and 14 prior audit files. Sort repository-relative paths with forward slashes by Unicode code point. For each append UTF-8 path, NUL, lowercase hex SHA-256 of raw bytes, LF. Hash the concatenation. No ignored outputs, timestamps, absolute user path, Git metadata or Mission 02 files enter this value. |

### Mission 01 inputs

Read the 13 reports in the supplied directory. They contain 7,305 lines and 1,061,069 bytes in total. All 13 members of the local ZIP have the corresponding file names and bytes. The ZIP is a second copy of the same review. The following full-file SHA-256 values identify the examined revision even though Git does not track it.

| Local input | SHA-256 |
|---|---|
| [ASSESSMENT_AND_MASTERY_AUDIT.md](../mission-01/ASSESSMENT_AND_MASTERY_AUDIT.md) | `fc391f4845b6336956881b2ba9ad124e258ddbecc96e58f61d7cb047312cc2cc` |
| [COMPETENCY_COVERAGE_MATRIX.md](../mission-01/COMPETENCY_COVERAGE_MATRIX.md) | `16db2ba8e57cf239e930c5ff75d836775992e5cc8fce41d334770c5188d23a9b` |
| [EVIDENCE_AND_UNCERTAINTY_REGISTER.md](../mission-01/EVIDENCE_AND_UNCERTAINTY_REGISTER.md) | `96809caf3c395a1c27e29fd66eb57ca7cc2ff580eb0f9898c7e0f21e833393c7` |
| [EXECUTIVE_REPORT.md](../mission-01/EXECUTIVE_REPORT.md) | `37fbe7c26b90133e3c1811550a5f64c43769c400e344b02070755aca0e442755` |
| [GAPS_AND_RISKS.md](../mission-01/GAPS_AND_RISKS.md) | `953f9eb41bb9c80d7e821836166db81eea52fca0dccb3e2600f4a40f3b058c47` |
| [JAVASCRIPT_TYPESCRIPT_SCOPE.md](../mission-01/JAVASCRIPT_TYPESCRIPT_SCOPE.md) | `d49288a0f57b5c9b41da81904255c1366fc97b5fdc674d47de5718c0b3452b9c` |
| [LESSON_BY_LESSON_AUDIT.md](../mission-01/LESSON_BY_LESSON_AUDIT.md) | `f3ec031435757922ab8c51213e8594c04711fab0dfb062058325c4f1ebff1d57` |
| [PRIORITIZED_IMPLEMENTATION_ROADMAP.md](../mission-01/PRIORITIZED_IMPLEMENTATION_ROADMAP.md) | `1127fb8b94536e08abe203a004146af52b52bd09f026777ae3f956cd77838b60` |
| [PROJECTS_AND_LABS_AUDIT.md](../mission-01/PROJECTS_AND_LABS_AUDIT.md) | `9e0f918c8bb5e4d2b8b4fc54e83c9b9929bbb5394c661b2acb718d1f58d09934` |
| [PROPOSED_FINAL_CURRICULUM_ARCHITECTURE.md](../mission-01/PROPOSED_FINAL_CURRICULUM_ARCHITECTURE.md) | `2595236d5cb57bcce5bdbade6c7ae302c5928721b81b4f807bed7c1b04874f80` |
| [REFERENCE_VERIFICATION.md](../mission-01/REFERENCE_VERIFICATION.md) | `aad9e94331311250bf682efffff81545c0b7598cff7c817425ef585a34e1c5d4` |
| [REPOSITORY_INVENTORY.md](../mission-01/REPOSITORY_INVENTORY.md) | `fc5ed6b292ce38ff6f995809b8fde027108d7eee4559582f08fb066adbdb0193` |
| [WORKSHOP_ARCHITECTURE_RECOMMENDATION.md](../mission-01/WORKSHOP_ARCHITECTURE_RECOMMENDATION.md) | `2e2a047e97a8ebb5b25370f43d12890585c16bb774ea3f0cd985976603c5c007` |
| [mission-01.zip](../mission-01/mission-01.zip) | `41f4b73ba1cd7d772107667ae1896df0bca19f76071c4c314f23bc3be9c7ac55` |

### File coverage and locator convention

The prior [inventory](../mission-01/REPOSITORY_INVENTORY.md) is the per-path manifest. Set comparison, lengths and 12-hex SHA-256 prefixes matched for all 369. All tracked bytes were read for verification. Substantive inspection concentrated on the following records, contracts, implementations and counterexamples. A byte check, parser pass or search of a file is weaker than semantic review of a decision in it. This is not a claim of line-by-line acceptance of the entire repository.

| Tracked area | Files | What was compared and where the results are used |
|---|---:|---|
| Root and workflow | 9 + 1 | README, contribution and launch files, attributes, ignores, package, lock, compiler settings and CI workflow. Compare engine, command coverage and declared execution environment with K25 and K29. |
| `docs/` | 50 | Eight project-control files and three preserved sources. The curriculum documents, first-pilot, outcomes, reference policy, requirements and 12 data files provide current IDs and obligations. Historical plans and images are context only. |
| `content/` | 109 | All 25 lesson, 17 clinic, 18 assessment, 23 drill, seven prerequisite, six step, nine step-case, two foundation and two top-level files. Use Reader order from [lessons](../../curriculum/data/lessons.json). Body and clinic basenames resolve under their corresponding folders. Card lines in 02 refer to assessments. |
| `src/` | 37 | Six course-checker and 31 Reader sources. Decisions rely in particular on loading and validation, graph, progress, assessment, report comparison, selector and workshop paths. |
| `scripts/` | 32 | Builders, overrides, bindings, example harvesting, case resolution, planning and link checks, launcher service, verification orchestration and browser assertions. Distinguish emitted data from authoring sources. |
| `projects/` | 61 | 01/P-001 through P-010, 11/P-011 through P-020, 21/P-021 through P-025 and P-A through P-E, integration, helpers and sample inputs. [09](PROJECT_AND_LAB_PROGRESSION.md#applications) identifies relevant implementation and test spans. |
| `labs/` and `fixtures/` | 10 + 27 | Guide and nine scripts, diagnostic-v1, first-v1 and final-v1. Distinguish provided solutions, prompt contracts, service observations, public comparators, rubrics and learner authorship. |
| `tests/` | 20 | Test corpus including planning, checker, Reader, fieldwork, progress, links, first handoff, projects, integrated failures and final. Test text is evidence about assertions. A fresh complete run remains outside this review. |
| `reports/` | 13 | Historical semantic and prerequisite records, their validations, Reader snapshot and guard, provenance note, source access and environment evidence. Ignored local artifacts are a separate population below. |

Filenames given without a path in 02 use `docs/curriculum/data` for the planning tables, `docs/project-control` for control records, `docs/curriculum` for teaching guidance, `content/lessons` or `content/clinics` for the named teaching surface, `src/reader` for Reader modules and `scripts` for tooling. A short ID such as 058.544 is the three-digit Reader ordinal and last concept-ID segment, unique here. Source line numbers are one-based. G row numbers index the entire relation array. Q, W, B, SC and D in this proposal are separate local namespaces. The original K, J, M, R, T, P, LO and A–I matrix identifiers retain their provenance.

## Replication ledger

Use the M numbers from [Mission 01’s evidence](../mission-01/EVIDENCE_AND_UNCERTAINTY_REGISTER.md). PASS affirms the bounded claim, FAIL disputes a claim or key, PARTIAL preserves the observed portion, and UNVERIFIED marks missing direct evidence. H and M indicate high and medium confidence in the stated result. The [risk-by-risk table](MISSION_01_INDEPENDENT_VERIFICATION.md#all-risk-findings) separates prior claim, independent observation, confidence and recommended action. Review of the prior audit is independent of future acceptance of this one.

| Prior claim | Recheck and decision | Consequence |
|---|---|---|
| M01 · Snapshot and preservation | PASS · H for the current identity and inputs above. Prior clean state before the first audit and remote state over time are historical. | Reconcile the untracked packet separately at handoff. Rebase the audit evidence on any changed input before reuse. |
| M02 · Mission and trace | PASS · H. Original is 83,918 bytes, 2,144 CRLF separators, no final newline, SHA-256 `f9c2901be088a8b0d485c6c0d2f005c9318189ea92010d4c006a1d936483d438`. Joining its 2,145 lines by LF gives `9dacff537eb56ab5572cb5db1c0014f5566d34a3d312811ab1e16f0f01777d56`. Manifest, escaped numbered copy after decoding and charter annex match line by line. | All 1,455 distinct quoted requirements match, all planned, no acceptance evidence. By applicability 1,253 required, 47 context, 28 technology candidates, 70 conditional, 24 project examples and 33 proposals. All 395 detailed teaching bindings join. Decide applicability before claiming coverage. |
| M03 · Instruction | PASS · H for structure. Rejoin ID sets and count 108 lesson bodies, 108 clinics, 883 body sections, 379 sections with code, 332 marked to run across 105 homes, 419 drills and 419 cards. Count 658 study steps plus ten primer sections, 67 step cases with 234 questions and 23 fieldwork cases with 90. | 108 lessons have 972 teaching-plan strings, 227 literal distinct. Counted opportunities establish where to inspect [teaching](SELF_CONTAINED_LEARNING_STANDARD.md), not whether every explanation works. |
| M04 · Dependencies | PASS · H for arithmetic. Join hard edges by ordered endpoints to inverse prerequisites, project to distinct unequal homes, compare lesson lists, remove each edge and search transitively. Verify 447, 249, 15 and 100 respectively for the two pair counts and two alternate-path counts. | [06](LESSON_PLACEMENT_AND_DISPOSITION.md) retains per-input reasoning. [05](FINAL_CURRICULUM_ARCHITECTURE.md#dependency-and-load-control) supplies fragment positions. Acyclicity cannot decide educational necessity. |
| M05 · Contracts | PASS · H for exact matches, PARTIAL · M for equivalence. All 419 cards joined. Of 66 variants, 43 need supplementary evidence and 23 look close. All require separate scoring tests. Plan populations are 108 lessons, 419 concepts, 419 exercises, 419 assessments, 30 projects and 27 labs. Status or reviewStatus is planned. | 30 projects have two literal architectures and one value each for security, targets and documentation plan. Labs have nine fault sequences, two delay schedules and one initial state, parameter set and performance-assertion set each. Verify actual case variation. See [02](MISSION_01_INDEPENDENT_VERIFICATION.md#the-66-worksheet-differences). |
| M06 · Isolated verification | PARTIAL · H on components below. Full isolated build, reported 509 tests, whole practice and browser run, integrated system and document tool results remain historical and UNVERIFIED anew. | Keep the original run identity. Do not sum repeated subsets or merge runs. No reinstall, generator, project build, bulk example harness or report-writing command was run here. |
| M07a–e · Teaching and reference failures | PASS · H for the demonstrated counterexamples. M07c on P-020 used the actual captured branch, with no new full browser run. M07d tests a logical model. | The [controls](MISSION_01_INDEPENDENT_VERIFICATION.md#reproduced-corrections-and-technical-boundaries) give inputs, outcomes and narrower propositions. The three failed T families concern GraphQL, converted-value admission and complete 503 labels. Separately the P-E model cannot express the required 301-second case. |
| M08 · Historical results | PASS · H for the recomputed historical bounds below. Prior incident circumstances and earlier deployments cannot be reconstructed from a current snapshot. | Separate incident history, screening results, current plan and acceptance. |
| M09 · Source use | PASS · H for the URL joins. PARTIAL · M for universal relevance or continuing applicability. All 109 registry URLs reached in the initial pass, six redirected or canonicalized. A later direct check of R027 returned 403 despite earlier successful access. | [12](TECHNICAL_REFERENCE_STANDARD.md) identifies sections, versions, changing behavior and provenance of the T judgments. The other literal URLs and every teaching proposition have no blanket approval. |
| M10 · Additional coverage | Mixed. The project syntax row FAILS · H. Other parser rows and the separately controlled 24 TS cases PASS · H in the specified scope. The earlier manual selector session is UNVERIFIED anew. | Use the corrected inventory below. Keep distinct the 23 registered examples, 24 worksheets, browser UI and independently authored TS service. |
| M11 · Project timing | PASS · H for 60 starter memberships, 130 fuller links and eight later maximum ordinals. Rejoin lesson sets, projected concept applications and contract pairs. | Count a single changed operation in its actual mode. Full use often needs later work. All 120 planned project path entries and 27 lab inputs fail as literal checkout paths. [09](PROJECT_AND_LAB_PROGRESSION.md) identifies real sources and replacements. |
| M12 · Audit integrity | PASS · H for checked structure. Rejoined the 108 labels and 2,160 ratings, 226 × 419 matrix in both directions with 548 distinct pairs, 66 variants, 130 associations and R/T numbering. Found 3,058 path and line citations to 305 files including two installed Crawlee sources. All ranges within bounds. | In-memory copies of the link checker with only the traversal scope filtered gave 4,919 local links in 54 files without audits and 6,419 in 67 with Mission 01. Zero issues in both. A valid location does not prove its interpretation. |

## Separate run histories

These pre-existing ignored files are **local observations**, liable to disappear on a clean checkout. Compare to [M06](../mission-01/EVIDENCE_AND_UNCERTAINTY_REGISTER.md) lines 88–104. Prefixes are the first 16 hex digits of SHA-256. Times are UTC. The later column reports Mission 01's stated separate scratch run, whose files were unavailable for direct rehashing.

| Artifact | Saved in this workspace | Mission 01 scratch evidence, 26 December 2026 |
|---|---|---|
| `reports/verification-latest.json` | 26 Dec 01:45:07, `b6f208a84bfd7470`, five zero exits | 02:30:11, `0e3e3e1dbe7a6023`, five zero exits |
| `reports/generated/example-results.json` | 25 Dec 21:59:52, `09b657a3767dd300`, 331 positive results | 02:34:20, `800d1e627c64e3a9`, 332 positives reported |
| `reports/generated/reader-browser.json` | 25 Dec 22:24:51, `9fc532b4e44abf70`, 16 groups, 24 exam documents and three loaded fonts | 02:35:12, `e65280dbaa207d38`, 16 groups, 27 exam documents and no custom fonts |
| Reader, coverage and example type reports | `be10d6282fb09901`, `47982e35720d976e`, `0eeef990545c9ce8` respectively | All three prefixes agree. Matching bytes alone cannot tie the other artifacts to the same invocation. |

Reconstruct [build-reader](../../../scripts/build-reader.mjs) lines 237–249 in registry order using one-based section index and the actual extension rules. All 332 names and expected outputs match the local index, with 300 MJS, nine CJS and 23 TS. All 332 code strings plus LF match both generated files and the corresponding site text. Eight extra MJS files duplicate indexed CJS content. The [runner](../../../scripts/test-examples.mjs) iterates only the index. The 331 saved results match its order except for entry 23, `L-js-functions-7.mjs`. A fresh direct execution of that intentional faulty example from [js.json](../../../content/lessons/js.json) lines 549–554 exited zero with the expected three lines `1 1 1 2`, `1 1 2 1` and `null`. The missing historical row was not a recorded failure. The fresh run does not retroactively turn the earlier result file into a 332-row report.

## Language inventory correction

The claim under review is [the earlier parser table](../mission-01/JAVASCRIPT_TYPESCRIPT_SCOPE.md) lines 18–30. Two reviewers independently traversed TypeScript 5.9.3 syntax trees with `createSourceFile` and `forEachChild`. Count a file once for each matching syntax kind anywhere in that file. Use tracked scripts including harnesses, plus registered TS samples. No syntax diagnostics occurred. Cross-check the project files with inferred, JS and TS parser modes. Results agree.

| Corpus | Files | Type aliases | Interfaces | Type parameters | Conditional types | Mapped types | Classes | Await expressions | Try statements |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Registered TS | 23 | 14 | 0 | 5 | 1 | 2 | 0 | 0 | 3 |
| Tracked projects | 54 | 0 | 0 | 0 | 0 | 0 | 0 | **44** | **27** |
| Tracked labs | 9 | 0 | 0 | 0 | 0 | 0 | 1 | 3 | 5 |
| Assessment fixture scripts | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 4 | 3 |
| TS under src | 6 | 2 | 2 | 2 | 0 | 1 | 1 | 1 | 2 |

The project breakdown by directory, as files / with await / with try, is `01` 23/16/10, `11` 13/13/8, `21` 14/12/6 and `integrated` 4/3/3. Twenty-five contain both, 19 await alone, two try alone, eight neither. The old 29/18 happens to equal the first two directories together. There is no evidence of how that undercount occurred. This correction strengthens the case for sustained async TS ownership without claiming that syntax frequency prescribes pedagogy.

## Checks performed without a build

| Method | Actual result and scope limit |
|---|---|
| `node scripts/check-planning.mjs` | Exit 0. Reconciled 419 concept and independent-case records, 108 lessons, 30 projects, 395 scope topics and 395 teaching bindings, 27 labs. This checks planning data. |
| `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.json` | Exit 0, no diagnostics. Applies to the configured inputs only. |
| Validator controls | Read [loader](../../../src/course-checker/load.ts) and [validator](../../../src/course-checker/validate.ts) via a process-local resolver mapping internal relative JS specifiers to the corresponding TS sources. The unchanged object passed with 0 errors and warnings. On separate in-memory clones a duplicate concept gave DUPLICATE_ID, a missing lesson BROKEN_REFERENCE and an inverse first hard edge PREREQUISITE_CYCLE. Substitution of unrelated rainfall prose for `C-local-versions-01` scope and an unrelated source section for `SRC-JS-ARRAY` each still passed. These are semantics outside the structural check. No data was written. |
| Registered TS | Read project compiler settings with no emit, Node types and forced module detection. All 23 indexed TS examples had zero pre-emit diagnostics together. Separately transpile each to ES2022 ESM in memory and run with Node module input, then compare trimmed stdout with line endings normalized. All 23 exited zero and matched. This execution differs from the original harness. |
| Technical and teaching controls | [02](MISSION_01_INDEPENDENT_VERIFICATION.md) records the inputs and results for GraphQL, post-conversion Infinity, completed 503 and late faults, permissions, extraction ownership, TS worksheets, drift, publication and replay. [12](TECHNICAL_REFERENCE_STANDARD.md#application-findings) records T01–T27. Distinguish exact function evaluation, branch probes, in-memory SQLite, actual loopback and modeled state. No arbitrary submission was executed. |
| First and final | Read first-v1, rubric and pilot separately from the comparator. Seven local F-001 reference runs used distinct specified seeds covering four deterministic fault locations and an injected pause. A separate run used normal time. Read the manifest in a separate direct test. Test seven changed reports and self-report, stop and stale-revision outcomes. No claim of a complete candidate run. |

### Historical reconciliation

- Recount the four [historical screens](../../../reports/semantic-audit-validation.json). The files contain 109, 127, 125 and 39 records. Their 400 distinct IDs remain in today's 419. They contain 1,263 findings, 375 defect, 23 adequate-plan and two needs-review **records**. Three original digests agree. The operations digest agrees with the documented published redaction in [reports/README](../../../reports/README.md) line 8. Do not transfer old verdicts to today's 419 records.
- Of 3,632 older prerequisite tuples, 331 survive exactly. All four generated and all four source hashes in the phase-zero validation differ now. The [Reader snapshot](../../../reports/reader-architecture.json) describes 89 lessons, 400 concepts and 4,181 relations. Seven of nine recorded files differ. Recomputing its [manual guard](../../../reports/reader-architecture.mjs) in memory produced `35d13937f2a2e12e51b15d98adb6d78a84d6f2cb147711b04fd18da1c3cb5142` versus its required `f9f483d0f4f71a438d4748781cc2cab88a14f0242924eeea9749bde0be8bade2`. Preserve the guard and historical scope. Do not regenerate history to manufacture agreement.

## Uncertainty and claim boundaries

Every item is open pending the indicated evidence. Roles below are proposed decision owners. The identifiers route follow-up to [14](IMPLEMENTATION_PHASES_AND_ACCEPTANCE_CRITERIA.md). An unknown never counts as a successful observation.

| ID | Unknown or assumption | Evidence to resolve it and responsible role | Consequence until then |
|---|---|---|---|
| U01 | Exact decision revision and applicability of conditional scope | Owner and director record dispositions on the same baseline, resolve exclusions and name the authorized next work. | No implementation. No gate change. |
| U02 | Whether early independent extraction is achievable and better placed | Learning lead observes absolute beginners on both routes under the [novice protocol](IMPLEMENTATION_PHASES_AND_ACCEPTANCE_CRITERIA.md#novice-trial-and-later-replications), including a delayed changed question and all attrition. Add a comparable later-placement cohort before claiming superiority. | Plausible sequence only. No efficacy or duration promise. |
| U03 | True necessity of proposed edges and adequacy of local bridges | Curriculum editor inspects every target and new split ID. Independently withhold the disputed operation on a safe case, test a changed result and check descendant obligations. | No new enforced enrollment rules. |
| U04 | Equivalence and accessibility of rubric and worksheet decisions | Two calibrated reviewers inspect all affected stops and evidence demands. Test correct alternative, convincing failure and missing evidence including assistive access. | Keep affected cases formative. |
| U05 | Technical correctness beyond the targeted controls | Subject editors execute and explain each worked case, shipped task and negative path on supported versions. Retest the earliest disputed proposition. | No exhaustive scientific acceptance. |
| U06 | Fresh install and complete run, hosted checks and platform coverage | Release lead records a clean reviewed build, lock provenance, full suites and exact environment for each profile in a separately authorized mission. | A green prior file cannot qualify this release. |
| U07 | Isolation and availability at the proposed ceilings | Platform and security reviewers observe actual guest, browser, service, observer, denial, termination, reset and absence of cross-attempt state on every supported path. | No learner execution on an unproved path. |
| U08 | Offline rights, language, equipment and no-fee fallback | Delivery lead supplies a lawful inventory and verifies disconnected entry to final operation, accessible recovery and replacement equipment. | No claim of universal independent access. |
| U09 | Continued authority of sources, tools and real-world permission | Technical editor rechecks versions and claim-specific sections. Responsible owner verifies actual grant, purpose, retention and jurisdiction with competent review when needed. | Teach refusal and uncertainty. No universal legal permission. |
| U10 | Specialist and deployment evidence | Operations reviewers witness real events, databases, documents, OCR, restoration, measured workloads and actual overlapping local processes. | Models and templates give no live credit. |
| U11 | Assessment reliability and capacity | Assessment lead supplies unused forms, adversarial controls, qualified independent review, operator, accommodations, appeal access and no-fee capacity. | Self-study and a portfolio remain possible. Verified certification stays on hold. |
| U12 | Generalization and field claims | Independent evaluators follow a full cohort through changed work. Separate evidence and authorization are necessary for real multi-host or production operation. | No distributed, field-tested, employability or population claim. |

## Deliverable checks

The closing comparison used the 16 requested filenames in brief order, read each saved document as UTF-8 and counted columns within each Markdown table. The repository link checker examined local paths and Markdown anchors. A separate range check extracted explicit repository file-and-line locators containing a filename extension, including the program witnesses in 09. It found 310 in 85 files and no missing path or out-of-range interval. Short-form references such as an ordinal with a basename need the context given above.

| Comparison | Result from the saved reports |
|---|---|
| Judgments and learning outcomes | K01–K29 match the prior priorities. Recomputed all four worksheet comparisons by ID. Matched the 66 variant keys, card and planning lines, prior C or S judgments, counts and literal stop flags. Expanded 285 operation links in W01–W50 to all 226 prior operations. The 98 W-to-LO links match the reverse index for all 18 outcomes. Each W has its primary block and commission in 09. |
| Placement and graph | Rejoined every lesson ID, body line, home and ordinal. All 419 concepts occur once as either one of 98 roots or one of 321 distinct targets. All 447 numbered hard inputs match both endpoints. Removing only the 15 marked alternate-path edges preserves reachability. Replaying the fragment placements in 05 eliminated the two initial inversions among 467 directed dependencies. |
| Activities and decisions | Matched 27 lab IDs to their script lines, 30 project starter and prerequisite sets, and all 130 ordered application pairs to both the task and check in the source and the prior A, R or P judgment. Reconciled all 524 projected applications. Verified 66 J decisions, 22 teaching elements, 15 briefs, 57 gaps each assigned once across six phases, 109 R identifiers with six changed URLs, 27 T verdicts, 14 challenges, 25 decisions and 12 uncertainties. |
| File preservation | Recomputed the baseline digest in the snapshot table, compared each prior input digest and ZIP member again, checked expanded Git status and both diffs. The original 383 files agree. The only additional paths are the 16 requested documents. |

These comparisons test the trace and internal consistency. Independent scoring, learner transfer, isolation and actual operating performance require the future observations listed under uncertainty and claim boundaries.

## Independent review and limits

The lead reconstructed the evidence, decided placements and wrote the proposal. A separate inventory reviewer checked content, graph, variants, project joins and material from 09 and 11. A second reviewer independently tested Mission 01 findings, TS controls, progression and phase contracts, then verified the local artifact exception and parser discrepancy. A source reviewer checked authorities and the repaired fragment links. A separate non-author challenged and re-read the proposed design. [13](ARCHITECTURE_RED_TEAM_REPORT.md) records objections, design changes and remaining validation. This separation is an additional check on inferences, not an independent human study or a substitute for later expert review.

The [handoff](EXECUTIVE_DECISION_REPORT.md) identifies the final deliverable set, verification results and Git scope. No release, modification of the prior evidence, installation, commit, push or gate acceptance is part of this review.
