# Projects and laboratories

Mission 01 · Phase E · WebKav at `1b32393e3466e9d3f9b3f55e18de72795e871631` on `audit/webkav-master-curriculum`

**The reference exercises work on their supplied fixtures. No named runner certifies that a learner can implement a new scraper.** The strongest sequence combines a local HTTP client, a changed response, independent validation, a durable store and a real writer exit. The integrated price history already joins these operations and is worth retaining. The largest gaps are candidate verification, real contention and operating an unfamiliar service through a breaking change.

## Scope and interpretation

All 30 named projects, the additional integrated implementation and all 27 named labs have separate entries below. P-026 through P-030 are aliases for P-A through P-E. The integrated guide belongs under P-A in the Reader and has its own code and tests. Optional document reading is a P-D extension. The additional practice section distinguishes Reader activities and assessment fixtures from those counts. The inventory follows the guide IDs and covers all 61 tracked files under `projects/`, all 10 under `labs/`, their supporting tests and planned contracts, and 130 project application prompts. Titles below are concise English descriptions. The linked source ranges carry the Persian wording.

| Primary classification | Named projects | Integrated | Labs | What the classification credits |
|---|---:|---:|---:|---|
| Conceptual demonstration | 3 | 0 | 8 | A model exposes an invariant while simulating the central system behavior. |
| Guided exercise | 1 | 0 | 15 | A constrained procedure teaches an operation through supplied steps and cases. |
| Independently solvable project | 7 | 0 | 0 | A bounded brief and expected outputs permit a separate implementation before reading the answer. The runner still executes the supplied version. |
| Realistic engineering implementation | 12 | 1 | 4 | Meaningful parsing, transport, browser, persistence or process behavior is exercised with consequential failure checks. |
| Production-oriented exercise | 7 | 0 | 0 | The primary decision concerns operating policy, publication, recovery or resource budgets. An entry can earn this classification while simulating deployment. |
| **Total** | **30** | **1** | **27** | One primary classification per item. |

Difficulty estimates describe the reasoning and code a learner would need to reproduce. The L3, L4 and L5 labels reproduce the plan, which assigns eight, twenty and two named projects respectively. The LO links are audit judgments about the skills exercised or targeted. A link can refer to one part of an outcome. For example, a runtime guard supports LO-04 only partially without a TypeScript comparison. The repository asks for an inspectable artifact, a local execution, a new problem and an architecture defense where applicable. Independent attainment remains **unverified for every item**. A proposed acceptance condition is a future check. P0 blocks a claim of mastery or safe release, P1 addresses a core independence gap and P2 deepens practice. See `docs/curriculum/learning-outcomes.md:5-32` and `scripts/curriculum-projects.mjs:1-32`.

**Find a review**

| Group | Item |
|---|---|
| Extraction and storage | [P-001](#p-001--book-offers-and-integer-prices) · [P-002](#p-002--inventory-tables-with-spans) · [P-003](#p-003--rail-link-scope-and-identity) · [P-004](#p-004--air-sensor-api-boundaries) · [P-005](#p-005--flight-pagination-and-progress) · [P-006](#p-006--persian-price-normalization) · [P-007](#p-007--three-shipment-exports) · [P-008](#p-008--transactional-warehouse-receipts) · [P-009](#p-009--reservoir-http-pipeline) · [P-010](#p-010--bounded-breadth-first-atlas) |
| Reliability and browser work | [P-011](#p-011--deadline-and-retry-engine) · [P-012](#p-012--source-specific-url-equivalence) · [P-013](#p-013--inventory-snapshot-and-resume) · [P-014](#p-014--field-level-drift-alarms) · [P-015](#p-015--rendered-train-departures) · [P-016](#p-016--joining-frame-and-shadow-inventory) · [P-017](#p-017--browser-recovery-and-attempt-accounting) · [P-018](#p-018--isolated-synthetic-reader-preferences) · [P-019](#p-019--confirmed-sales-download) · [P-020](#p-020--crawlee-routing-by-evidence) |
| Scheduling and publication | [P-021](#p-021--fair-priority-scheduling) · [P-022](#p-022--per-source-scheduling) · [P-023](#p-023--ledger-before-cursor) · [P-024](#p-024--change-events-from-accepted-snapshots) · [P-025](#p-025--constrained-receipt-intake) |
| Larger projects | [P-A](#p-a--price-intelligence) · [P-B](#p-b--research-monitor) · [P-C](#p-c--distributed-ready-crawling-platform) · [P-D](#p-d--media-and-document-pipeline) · [P-E](#p-e--production-web-data-platform) · [INTEGRATED](#integrated--two-web-pages-to-a-recoverable-price-history) |
| Labs in catalog order | [HTML-001](#html-001--one-book-card-with-source-location) · [HTML-002](#html-002--nested-inventory-tables) · [PAGE-001](#page-001--ordered-fragment-assembly) · [PAGE-002](#page-002--cursor-and-offset-termination) · [BROWSER-001](#browser-001--readiness-after-response-and-mount) · [BROWSER-002](#browser-002--bounded-infinite-scrolling) · [BROWSER-003](#browser-003--scoped-frame-selection) · [BROWSER-004](#browser-004--open-shadow-tree-and-named-slot) · [BROWSER-005](#browser-005--browser-storage-isolation-model) |
| Labs continued | [API-001](#api-001--response-type-and-body-agreement) · [API-002](#api-002--runtime-validation-of-json-values) · [FILE-001](#file-001--verified-csv-download) · [TEXT-001](#text-001--multilingual-search-keys) · [HTML-003](#html-003--recovery-from-incomplete-markup) · [DATA-001](#data-001--canonical-records-and-observation-origins) · [DATA-002](#data-002--conflicting-observations) · [DRIFT-001](#drift-001--field-loss-on-a-successful-page) · [HTTP-001](#http-001--status-families-and-next-decisions) |
| Labs continued | [HTTP-002](#http-002--checked-redirect-traversal) · [FAULT-001](#fault-001--deadline-and-cancellation) · [FAULT-002](#fault-002--connection-loss-by-stage) · [FAULT-003](#fault-003--logical-latency-percentiles) · [FAULT-004](#fault-004--incomplete-bodies-and-records) · [FAULT-005](#fault-005--retry-schedule-and-attempt-budget) · [FAULT-006](#fault-006--permanent-failures-and-scope-stops) · [SESSION-001](#session-001--synthetic-expiry-and-permission-states) · [PROCESS-001](#process-001--process-exit-and-file-recovery) |

## Reproduction and limits of the evidence

The Mission 01 isolated review run exited successfully. It included 20 test suites with 509 passing tests, all 27 lab checks, 30 named project acceptance reports and the Reader checks. Twenty projects explicitly reported identical replay, corresponding to the first and third groups of ten. The middle group has its own acceptance logic. The dedicated integrated suite also passed 26 of 26 on a separate invocation. These 26 are included in the broader suite. The standalone demonstration retained revision 1 after the failed page, first-row exit and head exit, showed revision 2 after commit and added no effects on replay. The SQLite experimental warning was visible. Optional document reading also passed with pdfinfo 26.11.0 and pdftotext 26.10.0. The observed first raw line was South 9, the layout began with Station readings, and Water Report was the metadata title. See the [evidence register](EVIDENCE_AND_UNCERTAINTY_REGISTER.md) for the run environment and limitations.

Use a complete local copy with the declared Node 24.13 or later 24.x runtime, npm 11 and dependencies already present. Commands in each entry run from the repository root. The broad practice command is `npm run test:practice`. Separate commands are `npm run practice:integrated`, `npm run test:integrated` and optional `npm run practice:documents`. Full review includes a build, so it belongs in an isolated working copy for this audit. Reader source links open plain text. The application clearly labels the reference command and lets learners selectively open hints and answers. Its browser test visits each guide, checks the command, enumerates linked texts and compares downloaded bytes. Guide visibility and correct reference outputs do not establish authorship. See `package.json:11-40`, `src/reader/workshop.js:87-97`, `src/reader/app.js:265-315`, `scripts/practice-sources.mjs:4-54`, `tests/reader.test.mjs:203-240` and `scripts/test-reader.mjs:479-518`.

| Execution path | Actual inputs, reset and observations | Limits relevant to every entry in the group |
|---|---|---|
| P-001 through P-010 | The runner imports the supplied solution and acceptance module, compares two fresh demonstrations and checks the replay. The fixture reader caps HTML at 64 KiB. File work uses private directories with cleanup. P-004, P-005, P-009 and P-010 use real Node HTTP on loopback with a 64 KiB response cap and a three-second inactivity setting. | Identical demos do not simulate an abrupt process loss. The optional timing covers two demos before acceptance. RSS is sampled after checks. `projects/01/run.mjs:4-33` · `projects/01/files.mjs:4-18` · `projects/01/http.mjs:4-44` |
| P-011 through P-020 | One supplied acceptance routine per ID. Shared helpers provide temporary directories and a single-writer versioned JSON checkpoint where used. P-015 through P-020 use Playwright with real headless Chrome and responses supplied by registered in-memory routes. The context blocks service workers, bounds fixture strings and closes in a finally block. | The browser requires local Chrome. Page interactions are real. The routed requests do not exercise a live application server. The optional timing includes negative cases and cleanup in one acceptance run. `projects/11/run.mjs:3-18` · `projects/11/lab.mjs:5-53` · `projects/11/browser.mjs:5-34` |
| P-021 through P-E | The runner calls each bundled main function. Two complete demos must agree before acceptance. The helper bounds arrays and supports fresh private workspaces with cleanup. | The alternate numeric IDs select the same implementations. Optional measurements count two demonstrations, excluding imports and subsequent acceptance. `projects/21/run.mjs:1-19` · `projects/21/lab.mjs:6-42` |
| 27 labs | The guide IDs are compared to the registered solvers. Each receives a clone of its fixture, followed by a check and printed output. An individual command prints the task, hint and full solution before solving. A fresh invocation recreates state. | One process hosts the loop, with the explicit child-process exception in PROCESS-001. There is no candidate argument, general fault selector, persisted event stream or separate reset command. `labs/run.mjs:1-36` · `labs/recovery.mjs:33-62` |

**Planning remains separate from implementation.** All 30 project plans and all 27 lab records say `planned`. A literal existence check across every project’s four folder paths found 0 of 120, and across every lab’s inputData value found 0 of 27. The grouped runners and inline fixtures above explain this discrepancy. Per-lab seeds, event files and run/reset names in the catalog are design commitments. A cloned input or a deleted temporary directory supplies narrower reset behavior. The Reader build joins the plan to the actual guide, including the planned criterion, starter lessons and command. It displays a simulation warning for BROWSER and SESSION IDs. The file download lab links to a browser interaction lesson while its implementation uses Node HTTP. FAULT-003 links to HTTP body handling while measuring a logical clock. See `docs/curriculum/data/projects.json:35-84`, `docs/curriculum/lab-catalog.md:3-15`, `docs/curriculum/data/lab-catalog.json:3-65`, `scripts/reader-coverage.mjs:86-114`, `scripts/build-reader.mjs:274-315` and `src/reader/app.js:309-314`. Each entry gives its own plan range.

**Applications are assignment prompts.** See [all 130 comparisons with the default project checks](#project-application-checks). Five directly assert the result, 79 rehearse related behavior and 46 leave the defining operation to the assignment. The 130 task/check pairs span 108 unique lesson IDs. The 524 applied-in relationships cover 419 distinct concepts. The mapping test checks every concept from each linked lesson against a project relationship using the task text. Validation checks ID order, text length, uniqueness and consistency between the source and plan. The Reader offers the task and self-check as expandable text. None of those comparisons executes 130 learner changes. In the entries, “Starts with” records the Reader’s preparation links. Project application ranges include both starter topics and extensions. See `scripts/project-applications.mjs:3-32`, `tests/project-applications.test.mjs:12-45`, `scripts/build-reader.mjs:87-91` and `src/reader/app.js:166-181`.

**Decisions for the roadmap after approval**

| Priority | Decision and acceptance condition |
|---|---|
| P0 | Separate reference completion from independent qualification. Before a competence claim, a reviewer must reproduce a learner-owned submission on a changed fixture without consulting an answer, observe a failure diagnosis and review the learner’s decision record. A matching printed report alone must never satisfy that gate. |
| P1 | Resolve catalog drift with one verifiable record per item. Every listed executable, input, prerequisite, reset action and expected artifact must resolve to a tested implementation or be explicitly marked as a proposal. Test two fresh runs and a failed run followed by reset. |
| P1 | Attach evidence at the level of an actual skill. For each application, record the specific capability, learner artifact, checking method and changed case. A linked concept without that evidence must stay at assigned or practiced. |
| P1 | Use one performance protocol before comparing variants. The present flags measure different work, and FAULT-003 measures a logical schedule. Require paired local runs with fixed data, identical success criteria, named time boundaries, declared warmup and repetitions, raw samples, failure population, memory scope and reproduction of the reported statistics. No capacity claim follows from these defaults. See `docs/curriculum/performance-contract.md:3-19` and `docs/curriculum/performance-contract.md:21-35`. |

## Project findings

Use these conditions to specify future work at the relevant [roadmap gate](PRIORITIZED_IMPLEMENTATION_ROADMAP.md). Test results above refer to checked-in cases. The [additional in-memory checks](#additional-in-memory-checks) and [application comparisons](#project-application-checks) cover work outside those assertions.

### P-001 · Book offers and integer prices

**Guided exercise** · Introductory · LO-08 · Planned L3

Starts with `L-cheerio-select`, `L-html-basics` · `node projects/01/run.mjs P-001`

Four book cards become two publishable ISBN, title and pence records plus two card-specific errors. The advertisement, old price, nested title text, blank title and absent amount give a novice visible checkpoints. Separate assertions cover a free book, duplicate prices and no cards.

The guide accurately limits ISBN checks to shape. Its transfer task asks for a discount rule, and the values assignment changes to decimal text. The supplied solution reads an integer attribute only. A reader who follows the displayed answer has yet to resolve either change.

**P1 · Retain and validate transfer**

Withhold the field layout of a second shop. Require the learner to identify the source of truth, preserve zero, reject ambiguous discounts, convert a decimal amount exactly and point every result back to its card.

*Evidence* `projects/01/guide.json:2-8` · `content/project-applications.json:2-36` · `docs/curriculum/data/projects.json:4-137` · `projects/01/P-001/fixture.html:1-8` · `projects/01/P-001/solution.mjs:4-28` · `projects/01/P-001/acceptance.mjs:4-14`

### P-002 · Inventory tables with spans

**Realistic engineering implementation** · Intermediate · LO-08 · Planned L3

Starts with `L-cheerio-structure` · `node projects/01/run.mjs P-002`

Two tables with swapped columns, header aliases and a carried city produce three normalized rows and one table/row diagnostic. The bounded grid rejects overlaps and excessive spans. Acceptance also checks a different ordering, repeated header and oversized width.

The drawing hint makes expansion debuggable and states the one-body, three-column limit. The audit check below produced the same empty records and errors for an absent table and an empty one. The optional unit exercise lies outside the tested header contract.

**P1 · Expand the contract**

On a new branch layout, distinguish an absent table from a valid empty table, identify a spanning-cell conflict and keep a zero quantity when an optional unit is missing. Require coordinates after reordering.

*Evidence* `projects/01/guide.json:9-15` · `content/project-applications.json:37-56` · `docs/curriculum/data/projects.json:138-238` · `projects/01/P-002/fixture.html:1-14` · `projects/01/P-002/solution.mjs:4-27` · `projects/01/P-002/solution.mjs:32-59` · `projects/01/P-002/acceptance.mjs:4-15`

### P-003 · Rail link scope and identity

**Independently solvable project** · Introductory · LO-01, LO-12 · Planned L3

Starts with `L-cheerio-structure`, `L-http-url` · `node projects/01/run.mjs P-003`

The brief is separable from the answer and forbids requests. Seven anchors yield two queued URLs and five reasoned exclusions. The implementation resolves relative paths, retains repeated stop order and removes fragments. Tests include an invalid URL, adjacent path prefix, unknown query and self-link.

Anchor numbers support diagnosis. The rights assignment narrows permission further than the implemented path prefix, while the guide adds a departure-time variant. Neither decision is evaluated by the reference run.

**P1 · Add a policy variant**

Give the learner a changed permission sheet and duplicate travel times. Require an offline ledger for every anchor, distinct keys for distinct allowed times and no queue entry for disallowed detail links even on the same origin.

*Evidence* `projects/01/guide.json:16-22` · `content/project-applications.json:57-81` · `docs/curriculum/data/projects.json:239-358` · `projects/01/P-003/fixture.html:1-10` · `projects/01/P-003/solution.mjs:4-27` · `projects/01/P-003/acceptance.mjs:4-12`

### P-004 · Air sensor API boundaries

**Realistic engineering implementation** · Intermediate · LO-04, LO-06 · Planned L3

Starts with `L-http-api`, `L-api-contracts` · `node projects/01/run.mjs P-004`

A loopback server emits four responses. The result isolates one valid measurement from denial, broken JSON and a string where a number is due. Tests inject zero, a new version, HTML and a thrown transport error. The guide gives a useful status-to-schema debugging order.

All request exceptions collapse into NETWORK, including a local size-budget failure. The application asks for a TypeScript result union and split UTF-8 handling. The JavaScript suite checks neither submission.

**P1 · Separate failure boundaries**

Have a candidate classify a denied request, a valid zero, a split multibyte field, an oversized response and an actual disconnect. Require explicit units and an exhaustive typed result. Only the approved complete reading may publish.

*Evidence* `projects/01/guide.json:23-29` · `content/project-applications.json:82-121` · `docs/curriculum/data/projects.json:359-495` · `projects/01/P-004/solution.mjs:3-37` · `projects/01/P-004/acceptance.mjs:4-16` · `projects/01/http.mjs:17-33`

### P-005 · Flight pagination and progress

**Realistic engineering implementation** · Intermediate · LO-09, LO-12 · Planned L3

Starts with `L-http-pages` · `node projects/01/run.mjs P-005`

Cursor and offset routes each return five departures across three real local requests. The demo keeps only completed runs. A cyclic route discards four rows after two requests. Tests count calls against an endless cursor and distinguish an early empty offset page from a legitimate empty set.

The guide states the fixed-data assumption and invites an empty intermediate cursor. The eager accumulator never exercises the assigned generator’s early exit or two interleaved consumers. A rejected second request in the audit check below escaped the structured stop reasons.

**P1 · Expand the exercise**

Give two independent cursors, an empty but continuing page and a dropped reply. A learner must show each request sequence, stop a partial consumer without more reads and prevent incomplete publication under either pagination contract.

*Evidence* `projects/01/guide.json:30-36` · `content/project-applications.json:122-141` · `docs/curriculum/data/projects.json:496-596` · `projects/01/P-005/solution.mjs:3-20` · `projects/01/P-005/solution.mjs:22-66` · `projects/01/P-005/acceptance.mjs:4-16`

### P-006 · Persian price normalization

**Independently solvable project** · Intermediate · LO-04, LO-08, LO-13 · Planned L3

Starts with `L-cheerio-quality`, `L-ts-validation`, `L-structured-data` · `node projects/01/run.mjs P-006`

Six rows exercise Persian and Arabic digits, thousands separators and title normalization. Success and rejection preserve raw input and row numbers. Assertions distinguish two kinds of zero, nulls, malformed groups, overflow and a post-run mutation. The guide limits raw retention to synthetic data.

The TypeScript generic and exhaustive guard assignments, plus reconciliation by offer ID, exceed what the single-source JavaScript tests check. The guide’s 15-rial transfer usefully forces a fractional policy.

**P1 · Assess the boundary**

Require a learner-owned typed adapter for two same-title, different-ID offers. A new unit and 15 rials must give an explicit exact conversion or a reasoned rejection. Verify raw independence and compile-time handling of a new result variant.

*Evidence* `projects/01/guide.json:37-43` · `content/project-applications.json:142-176` · `docs/curriculum/data/projects.json:597-731` · `projects/01/P-006/solution.mjs:1-36` · `projects/01/P-006/acceptance.mjs:4-16`

### P-007 · Three shipment exports

**Realistic engineering implementation** · Intermediate · LO-05, LO-09, LO-13 · Planned L3

Starts with `L-http-output` · `node projects/01/run.mjs P-007`

A shipment with a torn tail, multiline label, formula-like text and zero quantity produces three disk formats. Tests compare exact CSV, parse NDJSON and check rejected lines. The guide separates quoting from spreadsheet display policy and explicitly limits multi-file atomicity.

The round trip starts with three consecutive valid rows. importLines assigns a new line index and ignores any saved origin index. With an interior rejected row, the audit check below renumbered the surviving third row to line two on reimport. The partial-publication application has no executable oracle.

**P1 · Preserve provenance**

Round-trip valid, rejected, valid rows through all formats. Keep the original source line distinct from export position. Interrupt after the second file and demonstrate one complete generation remains visible. Use a CSV reader for the multiline field.

*Evidence* `projects/01/guide.json:44-50` · `content/project-applications.json:177-196` · `docs/curriculum/data/projects.json:732-828` · `projects/01/P-007/solution.mjs:12-31` · `projects/01/P-007/solution.mjs:34-58` · `projects/01/P-007/acceptance.mjs:4-17`

### P-008 · Transactional warehouse receipts

**Production-oriented exercise** · Intermediate · LO-09, LO-13, LO-14 · Planned L3

Starts with `L-http-output`, `L-sql-foundations`, `L-sql-recovery` · `node projects/01/run.mjs P-008`

A disk-backed STRICT SQLite table distinguishes repeated events from different receipts for one SKU. An injected exception after two writes rolls back. Tests check three committed rows, no inserts on reopen and rollback of an earlier insertion when a later event conflicts or fails validation.

The guide accurately bounds the claim to an exception and connection reopen. The immediate zero-row observation uses the same connection, whereas the SQL recovery assignment asks for a new one. The proposed corrective event has no stock-balance oracle.

**P1 · Extend recovery evidence**

Show the zero, three, three sequence through fresh connections, then replay a separately identified correction twice and reconcile the balance. Use the integrated writer-exit exercise for the process boundary.

*Evidence* `projects/01/guide.json:51-57` · `content/project-applications.json:197-221` · `docs/curriculum/data/projects.json:829-937` · `projects/01/P-008/solution.mjs:11-43` · `projects/01/P-008/solution.mjs:49-66` · `projects/01/P-008/acceptance.mjs:5-24`

### P-009 · Reservoir HTTP pipeline

**Realistic engineering implementation** · Intermediate · LO-06, LO-09, LO-14 · Planned L4

Starts with `L-http-tests`, `L-local-versions` · `node projects/01/run.mjs P-009`

Five loopback cases isolate transport, transient status, permanent status and schema failures from a single valid percentage. A useful test fails if a 429 reaches parsing or storage. A staged-file test shows the earlier file survives a pre-rename exception.

The guide offers a parser-only layout change. The single-writer implementation saves any nonempty valid subset. That satisfies a valid-row export but could silently shrink a complete snapshot. Split modules, package reconstruction and the strict TypeScript variant are assignments only.

**P1 · Clarify the publication decision**

Require the learner to defend partial versus complete publication against a prior five-station file. On a second layout preserve two equal percentages with distinct IDs, show parser isolation and verify the chosen policy after interruption.

*Evidence* `projects/01/guide.json:58-64` · `content/project-applications.json:222-261` · `docs/curriculum/data/projects.json:938-1077` · `projects/01/P-009/solution.mjs:7-32` · `projects/01/P-009/solution.mjs:34-62` · `projects/01/P-009/acceptance.mjs:5-27`

### P-010 · Bounded breadth-first atlas

**Realistic engineering implementation** · Intermediate · LO-09, LO-12 · Planned L4

Starts with `L-http-tests`, `L-http-pages` · `node projects/01/run.mjs P-010`

The local atlas admits scoped links at enqueue, records the first parent and drains the queue. Tests require four titles from five attempts, a 404, duplicate and scope counts, a capped second graph and rejection of a zero budget. Drawing the queue helps diagnose ordering.

EXHAUSTED describes queue state even when one page failed. The guide asks for depth control and the assignments ask for remaining destinations and overlapping children. The serial walk reports counts of skipped links, without identities of unvisited destinations.

**P1 · Make coverage explicit**

On a diamond graph with a failed child and distinct depth and request limits, report the first shortest parent, skipped identities, failures and completeness. Reversing sibling completion must preserve documented parent selection and bounds.

*Evidence* `projects/01/guide.json:65-71` · `content/project-applications.json:262-296` · `docs/curriculum/data/projects.json:1078-1204` · `projects/01/P-010/solution.mjs:4-28` · `projects/01/P-010/solution.mjs:29-55` · `projects/01/P-010/acceptance.mjs:4-23`

### P-011 · Deadline and retry engine

**Production-oriented exercise** · Intermediate · LO-03, LO-06, LO-14 · Planned L4

Starts with `L-http-policy`, `L-async-budget` · `node projects/11/run.mjs P-011`

An injected clock and cooperative transport combine three attempts, a per-attempt timeout and an overall budget. The virtual trace discriminates delay, expiration and a valid zero. Tests cover clipped time, invalid data, permanent failure and exhaustion. The guide explains cancellation separately from winning a race.

Backoff is fixed per attempt. An upstream wait instruction is a transfer prompt only. The single-service replay omits the assigned cross-job rate budget and does not classify a transport rejection occurring independently of the timer.

**P1 · Exercise joint limits**

Give two jobs a shared quota, a proposed delay beyond the deadline and a failed transport. Verify no late start, no pending event, one terminal result per job and a trace accounting for every attempt including retries.

*Evidence* `projects/11/guide.json:2-8` · `content/project-applications.json:297-336` · `docs/curriculum/data/projects.json:1205-1346` · `projects/11/P-011.mjs:4-43` · `projects/11/P-011.mjs:45-77` · `projects/11/P-011.mjs:80-95`

### P-012 · Source-specific URL equivalence

**Independently solvable project** · Intermediate · LO-01, LO-12 · Planned L4

Starts with `L-http-url`, `L-http-pages`, `L-crawl-traps` · `node projects/11/run.mjs P-012`

Eight book links become three canonical groups with original indexes and three exclusions. The no-network brief defines which fields matter. Tests require idempotence on the fixture, order-sensitive repeated tags, space equivalence, rejection of invalid destinations and deterministic regrouping.

The guide makes a useful distinction between tag priority and key order. Generic outside-contract failures cannot diagnose which policy decision failed. The application’s twelve required topics under a ten-page budget is a separate coverage problem.

**P2 · Validate the equivalence policy**

Withhold a revised filter contract. Require a written equivalence table, counterexamples for range endpoints and reversed tags, and separate tallies for equivalent, disallowed and budget-deferred items.

*Evidence* `projects/11/guide.json:9-15` · `content/project-applications.json:337-361` · `docs/curriculum/data/projects.json:1347-1457` · `projects/11/P-012.mjs:4-37` · `projects/11/P-012.mjs:39-54`

### P-013 · Inventory snapshot and resume

**Production-oriented exercise** · Advanced · LO-12, LO-13, LO-14 · Planned L4

Starts with `L-data-pipeline` · `node projects/11/run.mjs P-013`

Three local HTML pages feed a single-writer JSON snapshot. Tests interrupt before replacing page two, reject changed input, resume only pages two and three, compare to clean processing and verify a completed rerun has no work. Page and row pinpoint data errors.

The guide reasonably bounds rename durability. The model assignment requires distinct text keys 007 and 7. The implementation requires an uppercase letter plus two digits, so both keys would be rejected unchanged. Duplicate and conflicting quantities share a single reason.

**P1 · Align the transfer contract**

State explicitly that the new key grammar is a variant. Require separate results for 007 and 7, identical versus conflicting observations with both origins, a transformation version and equivalent outcomes on clean and resumed runs.

*Evidence* `projects/11/guide.json:16-22` · `content/project-applications.json:362-386` · `docs/curriculum/data/projects.json:1458-1574` · `projects/11/P-013.mjs:5-32` · `projects/11/P-013.mjs:34-71` · `projects/11/lab.mjs:34-52`

### P-014 · Field-level drift alarms

**Independently solvable project** · Intermediate · LO-13, LO-14, LO-16 · Planned L4

Starts with `L-cheerio-quality`, `L-data-incremental` · `node projects/11/run.mjs P-014`

Two recorded pages with status 200 yield field-level rates and deltas, one valid row and a price alert at two of three. Tests separate healthy value changes, transport problems, empty pages and a threshold equality case. The guide teaches why all cards form the denominator.

A three-card page reduced to one complete card produced no alert in the audit check below. The code returns previousTotal but alerts only on current field ratios. Learners can diagnose the smaller denominator, yet no acceptance case demands a decision about it.

**P1 · Test coverage loss**

Compare one surviving complete card to a three-card baseline and separately compare two bad prices out of four. Require distinct inventory loss and field drift decisions plus a control where a legitimate price change passes.

*Evidence* `projects/11/guide.json:23-29` · `content/project-applications.json:387-406` · `docs/curriculum/data/projects.json:1575-1684` · `projects/11/P-014.mjs:5-38` · `projects/11/P-014.mjs:41-56` · `projects/11/P-014.mjs:59-71`

### P-015 · Rendered train departures

**Realistic engineering implementation** · Intermediate · LO-07, LO-10 · Planned L4

Starts with `L-pw-locators`, `L-web-evidence` · `node projects/11/run.mjs P-015`

A real Chrome click fetches routed JSON and replaces a loading row. Waiting for an attached list with the completion signal supports a genuinely empty result. Tests cover incomplete rendering, malformed capacity, a valid zero and two correct trains.

The guide names the contractual readiness signal. Rows appear in one batch under a single button. The application requiring a scoped choice between lookalike controls and the guide’s two-batch transfer have no corresponding check.

**P1 · Introduce an unseen timing change**

Supply a second button and delayed batch. Require the correct control, all final IDs once, no early result and distinct outcomes for complete-empty, delayed, terminal-error and expired cases.

*Evidence* `projects/11/guide.json:30-36` · `content/project-applications.json:407-436` · `docs/curriculum/data/projects.json:1685-1813` · `projects/11/P-015.mjs:5-25` · `projects/11/P-015.mjs:27-51` · `projects/11/P-015.mjs:54-64`

### P-016 · Joining frame and shadow inventory

**Realistic engineering implementation** · Advanced · LO-08, LO-10 · Planned L4

Starts with `L-pw-interaction` · `node projects/11/run.mjs P-016`

Chrome reads a host table and a reversed table inside an open shadow root in a frame. Tests preserve zero, reject a decoy branch and duplicate keys, and retain a correctly joined row when another SKU is missing. Frame, branch and match checks give clear debugging stages.

The guide acknowledges synchronous creation and open roots. The origin exercise describes two ports and the same title. The running fixture uses one routed origin and distinct titles, so it cannot validate that decision or handling of late attachment.

**P1 · Test the branch boundary**

On locally approved, differently timed branch fixtures, require an origin and permission map before extraction. Join repeated SKU values by branch and SKU, leave unresolved rows explicit and never source missing values from the decoy.

*Evidence* `projects/11/guide.json:37-43` · `content/project-applications.json:437-451` · `docs/curriculum/data/projects.json:1814-1907` · `projects/11/P-016.mjs:5-15` · `projects/11/P-016.mjs:17-43` · `projects/11/P-016.mjs:46-61` · `projects/11/browser.mjs:13-32`

### P-017 · Browser recovery and attempt accounting

**Production-oriented exercise** · Advanced · LO-10, LO-14, LO-16 · Planned L4

Starts with `L-pw-debug`, `L-browser-replay` · `node projects/11/run.mjs P-017`

A disk reservation precedes each Chrome read. Acceptance covers a lost page, interrupted snapshot, capped retries, invalid price, resource cleanup and zero additional work on replay. The guide distinguishes deliberate page closure from a browser process crash.

A nonempty trace archive is checked and then removed. That demonstrates capture but leaves no artifact for a learner to diagnose after the run. Stage timing and listener counts in the applications also lack a graded artifact.

**P1 · Require evidence interpretation**

On synthetic input interrupt the last attempt and require a minimal sanitized trace excerpt tied to a specific stage. A reviewer must reconstruct the two-attempt ceiling, distinguish invalid data and show complete cleanup without a third attempt.

*Evidence* `projects/11/guide.json:44-50` · `content/project-applications.json:452-476` · `docs/curriculum/data/projects.json:1908-2019` · `projects/11/P-017.mjs:15-36` · `projects/11/P-017.mjs:39-67` · `projects/11/P-017.mjs:70-85` · `projects/11/lab.mjs:27-31`

### P-018 · Isolated synthetic reader preferences

**Realistic engineering implementation** · Intermediate · LO-10, LO-15 · Planned L4

Starts with `L-pw-storage` · `node projects/11/run.mjs P-018`

Two real Chrome contexts write harmless themes and shelf choices concurrently, then reload after a barrier. The paired negative control shares a context and checks both mismatch and residual state. Successful output is limited to synthetic labels and verification flags.

The guide limits the claim to preferences. Two fixed profiles differ in both fields, so a one-field comparison can look convincing. The proposed third profile and interrupted cleanup are useful untested discriminators.

**P1 · Strengthen the negative control**

Give three synthetic profiles sharing one preference at a time. Require a two-field verdict, a failing shared-context control and zero open contexts after an injected interruption. Retain only outcome labels.

*Evidence* `projects/11/guide.json:51-57` · `content/project-applications.json:477-496` · `docs/curriculum/data/projects.json:2020-2120` · `projects/11/P-018.mjs:5-35` · `projects/11/P-018.mjs:38-50` · `projects/11/browser.mjs:21-33`

### P-019 · Confirmed sales download

**Production-oriented exercise** · Advanced · LO-10, LO-13, LO-14 · Planned L4

Starts with `L-pw-debug`, `L-pw-interaction`, `L-event-streams` · `node projects/11/run.mjs P-019`

The browser persists branch selection, waits for confirmation and stages a Blob download before validating IDs, count and total. Tests withhold the final file after truncation, omission, wrong total or cancellation. The guide correctly distinguishes bad content from a broken transfer.

In the assigned changed-prompt case with approval enabled, a mismatched dialog is dismissed but the previously selected completion promise still awaits a download. The timeout can precede the explicit cancellation return. No test changes the prompt. The sequence-gap exercise is on paper.

**P1 · Resolve the event order**

Change confirmation text while approval is enabled. Require prompt dismissal, a bounded explicit outcome without a download timeout and an unchanged prior publication. Also reject duplicate orders with a correct total. Assess stream ordering separately.

*Evidence* `projects/11/guide.json:58-64` · `content/project-applications.json:497-521` · `docs/curriculum/data/projects.json:2121-2235` · `projects/11/P-019.mjs:11-41` · `projects/11/P-019.mjs:44-75` · `projects/11/P-019.mjs:78-95`

### P-020 · Crawlee routing by evidence

**Realistic engineering implementation** · Advanced · LO-07, LO-10, LO-11 · Planned L4

Starts with `L-crawlee-tools` · `node projects/11/run.mjs P-020`

A real BasicCrawler router reads fixture HTML with Cheerio. A pending-price marker can schedule a separate real Chrome read. Tests distinguish eight completed requests from two valid books, two escalations and four failed data outcomes. A valid zero suppresses escalation.

The guide accurately limits the queue claim. Storage is ephemeral, concurrency is one and retries are disabled. The assigned shared attempt budget and duplicate proposals are stronger than the current tests. The exercise does not compare against the learner’s own crawler.

**P1 · Require a measured comparison**

Run the same changed catalog through a learner’s standalone and framework routes. Preserve identical record and rejection sets, enforce one escalation per book and one total attempt ceiling, and defend the browser cost using observed counts.

*Evidence* `projects/11/guide.json:65-71` · `content/project-applications.json:522-541` · `docs/curriculum/data/projects.json:2236-2339` · `projects/11/P-020.mjs:7-33` · `projects/11/P-020.mjs:35-85` · `projects/11/P-020.mjs:89-107`

### P-021 · Fair priority scheduling

**Conceptual demonstration** · Intermediate · LO-12 · Planned L4

Starts with `L-frontier-schedule` · `node projects/21/run.mjs P-021`

A deterministic scheduler turns arrival ticks and lanes into starts, waits and input diagnostics. Tests check order, a shorter burst, late arrival, duplicates and an invalid burst. The guide correctly bounds the head routine job’s wait in dispatches.

All work takes one tick. There are no fetches, reservations or completion callbacks. The queue-state assignment distinguishes pending, running and complete, which cannot be inferred from a trace of starts only.

**P2 · Keep the model and test its limit**

Give a learner three routine jobs and unequal service times. Require a dispatch-count bound, a counterexample to the equivalent wall-time claim and a trace reconciling accepted jobs with pending, active and terminal totals.

*Evidence* `projects/21/guide.json:2-8` · `content/project-applications.json:542-556` · `docs/curriculum/data/projects.json:2340-2433` · `projects/21/P-021.mjs:4-41` · `projects/21/P-021.mjs:44-54`

### P-022 · Per-source scheduling

**Conceptual demonstration** · Advanced · LO-03, LO-12 · Planned L4

Starts with `L-frontier-recovery`, `L-discovery-protocols` · `node projects/21/run.mjs P-022`

A serial calculation produces overlapping virtual timelines for museum and library. Tests verify five timings, a bad page, duplicate policy, invalid gap and that adding a third source leaves prior timing unchanged. The guide distinguishes occupancy from minimum start gap.

Origin names and durations are input facts. No connection, DNS lookup, feed discovery or concurrent task exists in this implementation. The assigned sitemap reconciliation, network-stage timing and cleanup cases are separate reasoning tasks.

**P1 · Add an execution counterpart**

Keep the model as a prediction. On two local fixture servers, compare actual event order against per-source invariants. One delayed or disconnected source must free its slot and leave the other able to progress without exceeding either budget.

*Evidence* `projects/21/guide.json:9-15` · `content/project-applications.json:557-591` · `docs/curriculum/data/projects.json:2434-2563` · `projects/21/P-022.mjs:4-37` · `projects/21/P-022.mjs:40-51`

### P-023 · Ledger before cursor

**Production-oriented exercise** · Advanced · LO-12, LO-13, LO-14 · Planned L4

Starts with `L-reliability-recovery` · `node projects/21/run.mjs P-023`

A file ledger records inventory deltas before a separate cursor. Tests interrupt after an effect, resume with two duplicates skipped, reject an absent or inconsistent ledger, detect source change and hold the cursor at an unresolved key conflict. Both files support precise diagnosis.

A thrown exception drives recovery in one process. The guide identifies the single-writer limit. The lifecycle task asks for graceful and abrupt termination, neither of which the file-error injection observes directly.

**P1 · Connect to process recovery**

Use a disposable writer for a new return event. Compare planned shutdown and unexpected exit at the ledger and cursor boundaries. Require clean-run balances after replay, deduplicated failures and no progress past a conflict.

*Evidence* `projects/21/guide.json:16-22` · `content/project-applications.json:592-606` · `docs/curriculum/data/projects.json:2564-2657` · `projects/21/P-023.mjs:7-47` · `projects/21/P-023.mjs:49-76` · `projects/21/P-023.mjs:77-103`

### P-024 · Change events from accepted snapshots

**Independently solvable project** · Advanced · LO-06, LO-13 · Planned L4

Starts with `L-data-incremental` · `node projects/21/run.mjs P-024`

Four in-memory inventory revisions yield additions, removals and updates with before, after and revision IDs. Tests ensure malformed or incomplete batches cannot become the baseline, distinguish zero from absence and handle a fully empty inventory, stale input and duplicate keys.

The guide explicitly trusts the supplied count and completeness flag. There is no request validator or HTTP cache in extract. The 304 versus complete-empty task still needs a separate decision upstream of this function.

**P1 · Verify the acquisition-to-diff handoff**

Mix a matched conditional response, a missing cached representation, an incomplete partition and an independently confirmed empty partition. Require exact change events and a trace showing why only confirmed absences can delete prior values.

*Evidence* `projects/21/guide.json:23-29` · `content/project-applications.json:607-621` · `docs/curriculum/data/projects.json:2658-2750` · `projects/21/P-024.mjs:4-44` · `projects/21/P-024.mjs:47-61`

### P-025 · Constrained receipt intake

**Realistic engineering implementation** · Intermediate · LO-13, LO-15 · Planned L4

Starts with `L-documents-formats` · `node projects/21/run.mjs P-025`

A bounded byte intake accepts two receipt formats with metadata. Tests distinguish malformed structure, excluded XML features, size, type, filename, encoding and value problems and check the exact 512-byte boundary. Failure records omit raw content.

The guide correctly limits XML to one grammar and quarantine to a label. Inputs arrive as buffers, so the separate assignment to diagnose read failure and the proposed currency migration lie outside the current path.

**P1 · Expand the format boundary**

Require an independent adapter to classify acquisition failure, decoding failure and schema mismatch separately. A versioned currency change must preserve the original units or reject explicitly. Keep the restricted XML grammar and byte cap in this exercise.

*Evidence* `projects/21/guide.json:30-36` · `content/project-applications.json:622-631` · `docs/curriculum/data/projects.json:2751-2834` · `projects/21/P-025.mjs:4-38` · `projects/21/P-025.mjs:41-64`

### P-A · Price intelligence

**Independently solvable project** · Intermediate · LO-08, LO-13, LO-14 · Planned L4

Starts with `L-http-tests`, `L-pw-debug`, `L-data-pipeline`, `L-ops-recovery`, `L-entity-resolution`, `L-structured-data` · `node projects/21/run.mjs P-A`

Eight tea observations use a strict span format or a cooperative record. Conversion to positive integer rials and comparison within seller and SKU leave five observations, three failures and two signed changes, −6,000 and +3,000. The assertions also separate stale days, grouping errors, equivalent units and overflow. Tracing the last good day explains a skipped change.

The guide gives a tractable two-adapter brief, the algorithm and the exact totals. Browser diagnosis, structured-offer conflicts, package identity and publication recovery are assignments. No browser or durable history runs here. The integrated case below reuses the prices with a different unit of publication.

**P1 · Expand identity and transfer**

Require an independently written adapter for 250 g, 500 g and multipack offers. A test must prevent a false alert at constant unit price, flag disagreeing representations and preserve separate vendor histories after one adapter fails.

*Evidence* `projects/21/guide.json:37-43` · `content/project-applications.json:632-666` · `docs/curriculum/data/projects.json:2835-2969` · `projects/21/P-A.mjs:4-26` · `projects/21/P-A.mjs:28-51` · `projects/21/P-A.mjs:54-66`

### P-B · Research monitor

**Independently solvable project** · Intermediate · LO-08, LO-13, LO-14 · Planned L4

Starts with `L-documents-change`, `L-data-pipeline`, `L-ops-recovery`, `L-graphql-pages`, `L-web-archives` · `node projects/21/run.mjs P-B`

Single-item HTML, RSS and Atom fragments, JSON and a PDF metadata sidecar yield five valid observations, four works, three water matches and one date failure. Tests cover equal instants, a newer title arriving first, an impossible day and truncated PDF markers. Raw DOI and zoned timestamp help explain merges.

The guide states the size and parsing limits and proposes a tie challenge. Reversing two equal-time inputs with different titles changed search membership in the audit check below. The observation list omits titles. The dated index and preserved evidence for an invalid-date report, multi-entry feeds, GraphQL, archive replay and persistent restart require additional work.

**P1 · Validate source reconciliation**

Give a fresh multi-entry feed with conflicting titles, a broken date and one later revision. Require the same index and matches under permutation, recoverable evidence for every title and rejection, and identical rebuilt output after interruption.

*Evidence* `projects/21/guide.json:44-50` · `content/project-applications.json:667-706` · `docs/curriculum/data/projects.json:2970-3116` · `projects/21/P-B.mjs:4-29` · `projects/21/P-B.mjs:31-61` · `projects/21/P-B.mjs:64-77`

### P-C · Distributed-ready crawling platform

**Conceptual demonstration** · Advanced reasoning · LO-14, LO-17 · Planned L5

Starts with `L-distributed-guarantees` · `node projects/21/run.mjs P-C`

A synchronous object models four envelopes, three tasks, two committed effects and one permanent rejection. Claims carry a worker label and attempt number. A virtual clock expires leases, and a JSON round trip models restart. Assertions cover conflicting payloads, expiry, an old generation under the same name, delayed retry, exhausted budget and an effect recorded before acknowledgement.

The guide accurately limits this to one process and asks for last-attempt reconciliation. In the check below one effect coexists with a dead-letter entry. That is a valuable diagnostic state. The runner assesses neither resolving it nor a real claim race, competing writers or the two-executor application.

**P0 · Replace the final distributed qualification and retain this model**

Require two independently scheduled local workers against shared durable state. Record competing claims, reject stale writes at the sink, stop before and after an effect, reconcile the final-attempt dead letter and prove one logical effect. Require a separate multi-host fault experiment before granting credit for cross-host operation.

*Evidence* `projects/21/guide.json:51-57` · `content/project-applications.json:707-736` · `docs/curriculum/data/projects.json:3117-3237` · `projects/21/P-C.mjs:4-37` · `projects/21/P-C.mjs:39-68` · `projects/21/P-C.mjs:70-87` · `projects/21/P-C.mjs:89-123`

### P-D · Media and document pipeline

**Realistic engineering implementation** · Advanced · LO-05, LO-08, LO-13, LO-14 · Planned L4

Starts with `L-documents-change`, `L-ops-recovery`, `L-document-ocr`, `L-web-archives` · `node projects/21/run.mjs P-D`

A real single-writer file transfer over two known byte arrays resumes the 745-byte PDF at a 32-byte receipt, discards an uncommitted tail and checks the whole file before rename. Assertions exercise revision, corrupt prefix, size, format, digest and replay. The 404-byte Word XML yields Station log in properties and Field notes in the body. The base PDF title comes from the manifest.

The guide separates manual ordering from optional Poppler execution. The latter checks one actual page, metadata and raw versus layout order. The base test accepts only the two exact known samples. Inspection of receipts and title sources is meaningful. DOCX, OCR associations and archive replay have no such implementation here.

**P1 · Separate transfer and extraction assessment**

Change the chunk size to 17 and interrupt on either side of receipt publication. Require exact bytes and visible resume offsets. Independently grade extraction on a second approved fixture with different reading order, and score character recognition and label association separately for any OCR claim.

*Evidence* `projects/21/guide.json:58-64` · `content/project-applications.json:737-771` · `docs/curriculum/data/projects.json:3238-3372` · `projects/21/P-D.mjs:7-16` · `projects/21/P-D.mjs:26-61` · `projects/21/P-D.mjs:63-79` · `projects/21/P-D.mjs:80-113` · `projects/21/document-samples.mjs:6-43` · `projects/21/document-samples.mjs:51-67` · `projects/21/document-reading.mjs:5-36`

### P-E · Production web data platform

**Production-oriented exercise** · Advanced reasoning · LO-13, LO-16, LO-18 · Planned L5

Starts with `L-capstone` · `node projects/21/run.mjs P-E`

The bike-station model adapts counts and free docks, validates a registry, stages each batch and swaps an in-memory reference only on complete coverage. Assertions show publications at 100 and 104, rejections at 102 and 107, and a stale view at 110. Failure and audit arrays expose duplicate keys, regression, scope, impossible values, no service and the five-minute boundary.

The guide discloses in-memory replay and proposes a peer-supplied surprise. The observation application distinguishes 300 from 301 seconds. The executable clock requires whole minutes, confirmed below. The fixed exercise supplies the design, data and solution. It runs no deployed service, independent maintenance incident, rollback or defense.

**P0 · Replace as sole capstone proof and retain the rehearsal**

Require an unseen local source and a learner-owned release. Demonstrate 300 versus 301 seconds, controlled promotion, detection of an incompatible change, restoration of the previous good view, measured throughput and a reviewed incident record. A reviewer must reproduce and challenge the decisions.

*Evidence* `projects/21/guide.json:65-71` · `content/project-applications.json:772-801` · `docs/curriculum/data/projects.json:3373-3497` · `projects/21/P-E.mjs:4-30` · `projects/21/P-E.mjs:32-70` · `projects/21/P-E.mjs:73-92`

## Integrated implementation

### INTEGRATED · Two web pages to a recoverable price history

**Realistic engineering implementation** · Advanced · LO-05, LO-06, LO-08, LO-09, LO-13, LO-14

Starts with `L-http-client`, `L-cheerio-structure`, `L-ts-validation`, `L-sql-recovery`, `L-data-incremental`, `L-test-failure` · `npm run practice:integrated`

The eight-step guide links six prerequisites to a real two-page loopback client, strict response and byte checks, Cheerio scoping, Zod validation and a required three-offer set. A SQLite transaction replaces the active revision only after full validation. The test suite compares guide output, mutates eleven parser cases and six HTTP cases and verifies rollback, stale writes, conflicts and replay under row permutation.

This is the strongest end-to-end reference. A forked writer actually exits with code 74 at first row, head update and after commit. Independent tests reopen SQLite and count three, three and six historical rows, then replay each case to six. Execution is sequential on one host. Power failure, simultaneous workers, variable coverage, backup restore and outbound effects remain unproven. The fourth-offer variation has a disclosed answer and a Reader checker for the submitted JSON. The separate checker test parses a fourth key in both revisions, supplies the history counts as literals and mutates the resulting report. The interrupted SQLite runner still uses three keys. The checker marks execution and independent review as outstanding.

**P1 · Preserve as the bridge to independent delivery**

Use the disclosed fourth key for guided practice. Require a failing test first, full or rejected four-key snapshots, retention on a missing fourth key and four or eight historical rows across the three stops. For transfer, change the roster again without disclosing the expected result. A second person must reconstruct the expected identities, history size and signed deltas independently and reproduce the result.

*Evidence* `projects/integrated/guide.json:2-12` · `projects/integrated/guide.json:13-52` · `projects/integrated/guide.json:54-59` · `projects/integrated/catalog.mjs:6-39` · `projects/integrated/catalog.mjs:45-82` · `projects/integrated/catalog.mjs:84-122` · `projects/integrated/storage.mjs:4-30` · `projects/integrated/storage.mjs:32-74` · `projects/integrated/interrupt.mjs:5-26` · `projects/integrated/run.mjs:9-39` · `tests/integrated-project.test.mjs:31-52` · `tests/integrated-project.test.mjs:53-81` · `tests/integrated-project.test.mjs:82-118` · `tests/integrated-project.test.mjs:119-132` · `src/reader/app.js:269-284` · `src/reader/report-checker.js:1-10` · `src/reader/report-checker.js:131-143` · `scripts/test-reader.mjs:683-689` · `tests/final-assessment.test.mjs:121-141`

## Laboratory findings

The following entries follow the registry order. The six document cases use a small inert parser where markup is needed. It tokenizes a restricted grammar and implements a few entities, a stack, locations and text collection. Its diagnostics are specific to these teaching fixtures. The five BROWSER cases use the same tree or four Maps. Their operation names describe a model. Only the BROWSER-001 readiness case uses a logical clock in that group. The other corresponding clock users are in timing.mjs. See `labs/markup.mjs:1-18`, `labs/markup.mjs:27-71`, `labs/browser.mjs:5-87` and `labs/clock.mjs:1-24`.

Five labs use the real temporary HTTP server on loopback, namely API-001, FILE-001, HTTP-001, HTTP-002 and FAULT-002. Its client accepts registered paths, accumulates chunks, reports message completion, uses a five-second inactivity timeout and closes connections in cleanup. Fixtures are small. Unlike the early project client, this helper has no byte counter that stops receipt at a configured cap. PROCESS-001 uses the local filesystem and sequential child processes. All other labs operate on in-memory inputs. The actual transport boundary matters when interpreting a successful result. See `labs/transport.mjs:8-52` and `labs/recovery.mjs:11-57`.

### HTML-001 · One book card with source location

**Guided exercise** · Introductory · LO-08, LO-13

Starts with `L-cheerio-select` · `node labs/run.mjs HTML-001`

The local tree builder reads an inline article and returns numeric ID 17, a decoded nested Persian heading, the relative link and a one-based file location. The check compares all fields and rejects a nonnumeric ID. The hint gives a useful place to trace heading text versus anchor text.

The filename is an input label. There is no file cursor. The guide exposes the answer and the test leaves duplicate fields, alternative numeric spellings and disagreement between ID and link unresolved.

**P2 · Add an ambiguous card**

Have the learner state the accepted ID grammar and link rule. On a new card, preserve source coordinates and report a per-card reason for each duplicate or inconsistent field.

*Evidence* `labs/guide.json:2-8` · `docs/curriculum/data/lab-catalog.json:5-65` · `labs/documents.mjs:4-14` · `labs/documents.mjs:105-112` · `labs/markup.mjs:38-51` · `labs/markup.mjs:54-71`

### HTML-002 · Nested inventory tables

**Guided exercise** · Introductory · LO-08, LO-14

Starts with `L-cheerio-structure` · `node labs/run.mjs HTML-002`

The direct-child walk isolates the inventory table, omits nested table text, retains a list of colors and reports one short row out of three. A single exact comparison checks the two good products and the row diagnostic. The guide explains how to trace accidental descendant selection.

Only the first header and body are consumed. Duplicate header text can overwrite a cell when building the object. Multiple bodies, repeated headers and spans have no independent trials here. P-002 is the next step for spans.

**P2 · Validate table shape first**

On an unseen table with reordered, duplicate or absent headers, preserve both legitimate columns or report an explicit shape error. A nested table must leave the outer row count unchanged.

*Evidence* `labs/guide.json:9-15` · `docs/curriculum/data/lab-catalog.json:66-126` · `labs/documents.mjs:16-33` · `labs/documents.mjs:113-123` · `labs/markup.mjs:54-71`

### PAGE-001 · Ordered fragment assembly

**Guided exercise** · Introductory · LO-08, LO-12, LO-13

Starts with `L-http-pages` · `node labs/run.mjs PAGE-001`

Three out-of-order section strings form four paragraphs with section and file provenance. The check validates exact traversal and a self-cycle. The guide suggests tracing the section map as visited entries disappear. The implementation also rejects inaccessible, duplicated and disconnected sections.

Following the first matching continuation leaves ambiguity when two next links disagree. Unknown and consumed destinations share a diagnostic. The instance is a fixed fragment graph with no page requests or durable checkpoint.

**P2 · Require a traversal explanation**

Withhold a reordered graph with a fork, a cycle and an orphan as separate cases. The submitted trace must preserve paragraph origins and explain each failure at the responsible edge.

*Evidence* `labs/guide.json:16-22` · `docs/curriculum/data/lab-catalog.json:127-187` · `labs/documents.mjs:44-66` · `labs/documents.mjs:135-149`

### PAGE-002 · Cursor and offset termination

**Guided exercise** · Intermediate · LO-09, LO-12

Starts with `L-http-pages` · `node labs/run.mjs PAGE-002`

Two in-memory page maps yield unique IDs, visited keys and stop reasons. Checks cover cursor repetition, duplicate items, an empty offset page and a null next cursor. The hint explains why offsets advance by raw page length. The visited-key trace makes that rule inspectable.

The empty-page stop rule also fires on an intermediate cursor with a continuation. That policy needs an explicit source contract. The supplied maps do not exercise a remote call, a restart or the catalog’s checkpoint reset.

**P1 · Validate termination against a changed source**

Give one legal empty intermediate cursor and one infinite sequence of novel keys. Require exact visited order, a finite request budget, a reason for stopping and no false claim of completeness. Compare with P-005.

*Evidence* `labs/guide.json:23-29` · `docs/curriculum/data/lab-catalog.json:188-248` · `labs/documents.mjs:68-82` · `labs/documents.mjs:150-161`

### BROWSER-001 · Readiness after response and mount

**Conceptual demonstration** · Introductory · LO-03, LO-07, LO-10

Starts with `L-pw-locators` · `node labs/run.mjs BROWSER-001`

Two callbacks update an inert output node. The primary check records a mount at 25 and visible ID 8 at 100 logical milliseconds. An early second response waits for the mount at 500. The guide encourages tracing both event orders and intermediate visible text.

No application script, rendered page, network or locator is involved. The response enters through JSON.parse. A never-ready state, malformed data and a resource deadline are outside the two schedules. P-015 provides an actual browser step.

**P1 · Pair prediction with observation**

On a routed Chrome fixture require the learner to predict both event orders, then capture the ready condition and distinguish delayed, complete-empty and never-ready outcomes without fixed pauses.

*Evidence* `labs/guide.json:30-36` · `docs/curriculum/data/lab-catalog.json:249-309` · `labs/browser.mjs:5-24` · `labs/browser.mjs:89-101` · `labs/clock.mjs:1-23` · `projects/11/P-015.mjs:27-51`

### BROWSER-002 · Bounded infinite scrolling

**Conceptual demonstration** · Introductory · LO-10, LO-12

Starts with `L-pw-network` · `node labs/run.mjs BROWSER-002`

The model appends literal list fragments until a flag or batch cap is reached. Tests compare a two-batch partial list with three items and an end-marker list with four items after three batches. The guide distinguishes batches from items, and the stop reason supports debugging.

No viewport moves and no request fires. The script accumulates every list item. Duplicate batches, recycled nodes and a stalled visible marker would need separate rules. The fixed caps are given with their answers.

**P1 · Validate progress in a real page**

Provide a local scrolling list that recycles rows and repeats a batch. Require unique captured IDs, an observed progress trace, a bounded stall decision and no extra request after the final marker.

*Evidence* `labs/guide.json:37-43` · `docs/curriculum/data/lab-catalog.json:310-370` · `labs/browser.mjs:26-39` · `labs/browser.mjs:102-111`

### BROWSER-003 · Scoped frame selection

**Conceptual demonstration** · Introductory · LO-01, LO-10, LO-15

Starts with `L-pw-interaction` · `node labs/run.mjs BROWSER-003`

A host string and two document strings model same-origin frames. Reading the detail entry returns the frame ID, logical origin and its own output. A changed port is rejected in a negative assertion. The guide explains why an outer or help value is wrong.

A dictionary lookup replaces an actual frame lifecycle. It cannot establish readiness after frame replacement, the behavior of browser permissions or correct locator scoping when several approved frames share a title. P-016 adds a real frame.

**P1 · Pair with a delayed frame**

Require a learner to select the approved branch on a local fixture after frame replacement. A duplicate title must leave the result tied to the correct frame identity and a policy refusal must produce a clear stop.

*Evidence* `labs/guide.json:44-50` · `docs/curriculum/data/lab-catalog.json:371-431` · `labs/browser.mjs:41-47` · `labs/browser.mjs:112-121` · `projects/11/P-016.mjs:17-43`

### BROWSER-004 · Open shadow tree and named slot

**Conceptual demonstration** · Intermediate · LO-08, LO-10

Starts with `L-pw-interaction` · `node labs/run.mjs BROWSER-004`

The tree model detaches a template, assigns a direct child to a named slot and reports the composed label and an explanatory path. Assertions cover a decoy, a missing assignment using fallback and refusal of a closed template. The hint describes the slot-name match.

The path is explanatory text. The exercise neither registers a custom element nor waits for real distribution or later slot changes. P-016 reads an actual open root but does not establish this entire slot scenario.

**P1 · Validate the actual component**

Use an approved local custom element with a late assignment and a same-text decoy. Require the learner to distinguish fallback from assigned content, report the visible change and stop when the component lacks an accessible contract.

*Evidence* `labs/guide.json:51-57` · `docs/curriculum/data/lab-catalog.json:432-492` · `labs/browser.mjs:49-62` · `labs/browser.mjs:122-131` · `projects/11/P-016.mjs:5-15`

### BROWSER-005 · Browser storage isolation model

**Conceptual demonstration** · Intermediate · LO-10, LO-15

Starts with `L-pw-storage` · `node labs/run.mjs BROWSER-005`

Two synthetic profiles each contain four Maps labeled cookie, local, session and IndexedDB. Exact snapshots before and after clearing the left profile verify that the right remains unchanged. The guide explicitly calls these in-memory stores and asks for shared and unique preference keys.

The four maps share a simple lifecycle. The exercise cannot demonstrate actual context, tab, origin or persistent-store behavior. P-018 exercises real contexts with benign preferences and a useful shared-context negative control.

**P1 · Validate the storage boundary**

Using only synthetic preferences and disposable local contexts, require predictions and observations across tabs, reload, independent contexts and closure. Record pass or fail by store, preserve the negative control and verify cleanup without real user data.

*Evidence* `labs/guide.json:58-64` · `docs/curriculum/data/lab-catalog.json:493-553` · `labs/browser.mjs:64-87` · `labs/browser.mjs:132-144` · `projects/11/P-018.mjs:5-50`

### API-001 · Response type and body agreement

**Guided exercise** · Introductory · LO-06, LO-07

Starts with `L-http-api` · `node labs/run.mjs API-001`

Four actual loopback replies are classified by status, declared type, JSON parseability and agreement. Assertions check both valid replies, unreadable JSON at 400 and a JSON array labeled as text at 200. Comparing the four fields is an effective first debugging exercise.

The guide explicitly partitions parseable JSON and plain text for this fixture. The type lookup assumes a header and the valid flag measures format agreement only. A well-formed error body, a missing type and a text value that looks numeric are absent.

**P1 · Clarify the decision boundary**

Ask for three separate answers on new local replies, covering transport success, type agreement and schema validity. Include a parseable 400, no type and a numeric text field. Each must yield an explainable outcome without accidental publication.

*Evidence* `labs/guide.json:65-71` · `docs/curriculum/data/lab-catalog.json:554-614` · `labs/transport.mjs:8-52` · `labs/transport.mjs:54-62` · `labs/transport.mjs:76-86` · `labs/transport.mjs:168-182`

### API-002 · Runtime validation of JSON values

**Guided exercise** · Introductory · LO-04, LO-08

Starts with `L-http-output` · `node labs/run.mjs API-002`

Five JSON strings yield one trimmed record and four errors with a first failing path. Tests distinguish null, missing title, numeric string, null title and zero ID. The guide makes the first invalid property easy to trace.

JSON.parse precedes validation. One syntactically invalid string interrupted the mapping in the check below. All supplied strings are parseable. No static type check, queued error stream or learner-defined schema runs.

**P1 · Separate syntax and schema**

Give a fresh mixed batch and require the learner to explain a static type limitation. The artifact must account for every body, separate parse from field errors and preserve valid neighbors under a documented row-level policy.

*Evidence* `labs/guide.json:72-78` · `docs/curriculum/data/lab-catalog.json:615-675` · `labs/data.mjs:3-12` · `labs/data.mjs:61-69`

### FILE-001 · Verified CSV download

**Realistic engineering implementation** · Intermediate · LO-05, LO-06, LO-14

Starts with `L-pw-interaction` · `node labs/run.mjs FILE-001`

A private loopback server sends a complete 17-byte CSV, an interrupted eight-byte version and a same-size changed body. The receiver checks status, metadata, length and digest, writes one exclusive file, reads it back and removes the directory. Tests compare the directory, digest and both failures. The guide explains why byte and character counts differ.

The client buffers the small body. Metadata and digest share a failure code. A controlled interruption before any headers, a growing file and an already-present output have no separate trial. The reported directory is a snapshot taken before cleanup.

**P1 · Extend the file contract**

Ask the learner to classify absent headers, wrong media type, over-budget bytes and an occupied destination in separate local trials. Preserve the prior file and show a bounded receiver, no surviving incomplete artifact and a specific reason for each refusal.

*Evidence* `labs/guide.json:79-85` · `docs/curriculum/data/lab-catalog.json:676-736` · `labs/transport.mjs:27-51` · `labs/transport.mjs:121-145` · `labs/transport.mjs:166-167` · `labs/transport.mjs:207-218`

### TEXT-001 · Multilingual search keys

**Guided exercise** · Introductory · LO-08, LO-13

Starts with `L-documents-text` · `node labs/run.mjs TEXT-001`

Four inline texts produce search keys after NFC, Persian letter folding, directional-mark and space handling and lowercasing. Tests check keys, technical IDs, selected raw texts and idempotence. The guide explains how two visually related strings can share a search form.

The policy is fixed for this exercise. The answer supplies the transformations. There is no changed language profile, decision on false equivalence or assessment of whether the key is safe for identity.

**P2 · Add a collision review**

On unseen composed and decomposed text and a meaningful spacing difference, require raw preservation, a repeatable key and a written decision on which collisions may affect search and which must never merge identities.

*Evidence* `labs/guide.json:86-92` · `docs/curriculum/data/lab-catalog.json:737-797` · `labs/data.mjs:14-18` · `labs/data.mjs:70-81`

### HTML-003 · Recovery from incomplete markup

**Guided exercise** · Intermediate · LO-05, LO-08, LO-14

Starts with `L-cheerio-quality` · `node labs/run.mjs HTML-003`

A fixed byte array ends mid-character. Strict decoding fails, fallback adds a replacement marker and the course parser records a bare attribute and two open tags. Tests check the recovered ID, text, four diagnostics, review flag and high confidence on a clean control. The guide helps trace decoder and stack separately.

The parser flags every bare attribute as a course policy. Its diagnostics and whole-record confidence describe this small grammar. They do not predict the behavior of a general HTML parser or identify which fields remain trustworthy.

**P1 · Contrast recovery policies**

Give separate bad-byte, bare-attribute and missing-close samples. Require a learner to compare the course output with the actual project parser, isolate the affected field and justify publication or quarantine for each sample.

*Evidence* `labs/guide.json:93-99` · `docs/curriculum/data/lab-catalog.json:798-858` · `labs/documents.mjs:35-42` · `labs/documents.mjs:124-134` · `labs/markup.mjs:1-18` · `labs/markup.mjs:27-51`

### DATA-001 · Canonical records and observation origins

**Guided exercise** · Intermediate · LO-08, LO-12, LO-13

Starts with `L-data-model` · `node labs/run.mjs DATA-001`

The two local links differ in field order, tracking and fragment. Sorting query keys and flat payload entries yields one record with observations at 25 and 100. A negative assertion keeps unlike data or paths separate. The hint identifies each contribution to the key.

Origin is absent from the canonical string, which suits the single local source. The equality rule assumes flat objects. Nested values, multiple sellers and source-specific repeated parameters need new decisions.

**P1 · Require an equivalence table**

Provide two local source labels with identical paths and reversed repeatable filters. The learner must preserve origin when relevant, distinguish order-sensitive filters, and account for every observation under input permutation.

*Evidence* `labs/guide.json:100-106` · `docs/curriculum/data/lab-catalog.json:859-919` · `labs/data.mjs:20-33` · `labs/data.mjs:82-93`

### DATA-002 · Conflicting observations

**Guided exercise** · Intermediate · LO-13, LO-14

Starts with `L-data-pipeline` · `node labs/run.mjs DATA-002`

Grouping by snapshot and ID quarantines the two conflicting title and price variants and accepts a later price. The check compares all submitted variants, their sources and the later good record. The guide explains why the snapshot boundary changes the decision.

The single fixture changes both fields. The agreement path keeps only the first item, confirmed with two agreeing sources below. Source retention therefore differs from DATA-001. There is no reviewer decision or replay phase.

**P1 · Preserve agreement as evidence**

Vary order and change exactly one field in a fresh group. Require all agreeing sources in provenance, a precise conflict field for disagreement, and a reproducible resolution that leaves the later snapshot intact.

*Evidence* `labs/guide.json:107-113` · `docs/curriculum/data/lab-catalog.json:920-980` · `labs/data.mjs:35-45` · `labs/data.mjs:94-106`

### DRIFT-001 · Field loss on a successful page

**Guided exercise** · Intermediate · LO-13, LO-14, LO-16

Starts with `L-documents-change` · `node labs/run.mjs DRIFT-001`

Two recorded 200 responses raise the missing-price rate from zero to one half. The exact check identifies card a, its lost value and a stop at the threshold. An unchanged page containing a zero price continues. The guide appropriately asks for a before-and-after example.

The denominator consists of surviving articles. Removing one complete article in the local check below produced stable and continue alongside a sample showing the loss. This gap also appears in P-014. No release system consumes the decision.

**P1 · Distinguish shrinkage from field drift**

Have the learner supply an independent roster or volume baseline. One deleted card must be visible as coverage loss, a renamed field as selector drift and a genuine zero as valid, with explicit publication decisions.

*Evidence* `labs/guide.json:114-120` · `docs/curriculum/data/lab-catalog.json:981-1041` · `labs/documents.mjs:84-102` · `labs/documents.mjs:162-174`

### HTTP-001 · Status families and next decisions

**Guided exercise** · Introductory · LO-06

Starts with `L-http-message` · `node labs/run.mjs HTTP-001`

Seven fixture routes return real 200, 204, 301, 304, 404, 429 and 500 responses. The check compares all status, family and policy triples. The guide asks for a single read and explicitly separates classification from following a redirect or making another attempt.

The fixed labels give a clear diagnostic table. A 304 decision has no stored representation to check, and the 429 branch inspects header presence only. No automatic cache or retry implementation is exercised.

**P2 · Validate preconditions**

Give unseen 304 responses with and without a matching cached version, plus a 429 without scheduling information. Require a reason and a bounded action for each, and confirm the classifier alone issues no follow-up.

*Evidence* `labs/guide.json:121-127` · `docs/curriculum/data/lab-catalog.json:1042-1102` · `labs/transport.mjs:64-86` · `labs/transport.mjs:183-193`

### HTTP-002 · Checked redirect traversal

**Realistic engineering implementation** · Intermediate · LO-01, LO-06, LO-15

Starts with `L-http-session` · `node labs/run.mjs HTTP-002`

An actual loopback request follows an allowed relative chain. The client checks each logical target before dispatch. Tests compare the final body, a scope stop, a two-node cycle, and the six real route hits. The guide makes the trail versus server history comparison explicit.

The origin is a fixed logical namespace mapped to fixture routes. No arbitrary client is assessed. The implemented limit and missing-location branch are outside the three cases, so the learner has no tested boundary example for either.

**P1 · Validate stopping behavior**

Supply a fresh registered chain exactly at the request cap and one step longer, plus a redirect missing its destination. Require a diagnostic, a bounded hit list and no dispatch after the stopping decision.

*Evidence* `labs/guide.json:128-134` · `docs/curriculum/data/lab-catalog.json:1103-1163` · `labs/transport.mjs:8-52` · `labs/transport.mjs:88-119` · `labs/transport.mjs:194-206`

### FAULT-001 · Deadline and cancellation

**Conceptual demonstration** · Intermediate · LO-03, LO-05, LO-14

Starts with `L-http-capacity` · `node labs/run.mjs FAULT-001`

The real AbortController operates on a logical event set. Scripted delays 500, 25 and 100 compete against 100 logical milliseconds. The check compares timeout type, elapsed value, cancellation, zero timers and zero active entries. The guide states the insertion-order tie break.

The slots are processed serially. Cleanup means removal from the model. No delayed HTTP body, pending socket or external cancellation is involved. The successful exact tie is specific to this clock.

**P1 · Verify cleanup against real work**

Use a local delayed response with an external cancellation and a separate deadline. The submitted event trace must distinguish reasons, suppress late publication and show closed resources without asserting an exact wall-clock tie.

*Evidence* `labs/guide.json:135-141` · `docs/curriculum/data/lab-catalog.json:1164-1233` · `labs/clock.mjs:1-23` · `labs/timing.mjs:5-27` · `labs/timing.mjs:128-138`

### FAULT-002 · Connection loss by stage

**Realistic engineering implementation** · Intermediate · LO-05, LO-06, LO-14

Starts with `L-http-client` · `node labs/run.mjs FAULT-002`

The loopback server closes before the response or after three bytes. Each trial classifies the stage, discards the partial body and uses one full replacement. Assertions compare both event sequences and the committed string. The guide uses the byte counts to locate the failure.

The replacement is a distinct fixed route. There is no same-resource version check, durable effect or trial in which both attempts fail. The decision to accept the replacement depends on message completion alone in this exercise.

**P1 · Test failed recovery**

In a new local two-attempt sequence, distinguish a second reset from a changed or unsuccessful replacement. Require an exact request trace, no mixed bytes, no output on exhaustion and one commit only on verified success.

*Evidence* `labs/guide.json:142-148` · `docs/curriculum/data/lab-catalog.json:1234-1303` · `labs/transport.mjs:8-52` · `labs/transport.mjs:147-164` · `labs/transport.mjs:219-229`

### FAULT-003 · Logical latency percentiles

**Conceptual demonstration** · Intermediate · LO-14, LO-16

Starts with `L-http-body` · `node labs/run.mjs FAULT-003`

Four scheduled delays repeat three times. The check compares 12 received and unique pairs, all samples, nearest-rank p50 of 25 and p95 of 500 logical milliseconds, plus an alternate median. The guide distinguishes these figures from computer speed.

The task requests separate start and end observations. The output retains elapsed samples only, with counts instead of individual run and ID observations. The same scheduled values are consumed serially. There is no measured I/O or load.

**P1 · Separate statistics from measurement**

Have a learner derive percentiles from a fresh trace, then capture run, ID, start, end, outcome and bytes in a separate local experiment. An independent calculation must reproduce counts and percentiles, with the clock and environment identified.

*Evidence* `labs/guide.json:149-155` · `docs/curriculum/data/lab-catalog.json:1304-1373` · `labs/clock.mjs:6-23` · `labs/timing.mjs:29-43` · `labs/timing.mjs:139-149`

### FAULT-004 · Incomplete bodies and records

**Guided exercise** · Intermediate · LO-05, LO-06, LO-14

Starts with `L-http-tests` · `node labs/run.mjs FAULT-004`

Fixed chunk arrays yield an eight-byte short JSON body, an unfinished 15-byte NDJSON response and a four-byte short file, all without committed output. An 18-byte stream yields two records. The check also rejects a bad later line. The guide states the terminal newline and batch-atomic policy.

All bytes are concatenated before validation. The receipt counts help locate a truncation, but the test has no socket interruption, cancellation, strict decoding failure, file stage or backpressure. No second recovery attempt consumes the catalog fault plan.

**P1 · Test a bounded receiver**

On a local stream split a multibyte character across chunks, then separately end during the next line. Require a peak buffered-byte bound, exact decoded text, no partial publication on failure and one verified recovery.

*Evidence* `labs/guide.json:156-162` · `docs/curriculum/data/lab-catalog.json:1374-1443` · `labs/data.mjs:47-58` · `labs/data.mjs:107-122`

### FAULT-005 · Retry schedule and attempt budget

**Guided exercise** · Intermediate · LO-03, LO-06, LO-14

Starts with `L-http-policy` · `node labs/run.mjs FAULT-005`

A virtual schedule applies three one-second Retry-After values and commits a single valid fourth reply. Checks assert times 0, 1000, 2000 and 3000, no pending work, a separate seeded exponential fallback ending at 805, budget exhaustion and invalid success data. The trace distinguishes attempts from retries.

The guide accurately separates directed waits from jitter. The input grammar covers digit seconds and a 503 branch. Other statuses terminate in this model, and there is no elapsed-time ceiling or pending transport to cancel.

**P1 · Validate retry policy transfer**

Give an unseen local sequence with an absolute retry date, invalid delay, 429 and a request whose next opportunity exceeds the remaining total budget. Require deterministic simulated times, an explicit defer or stop decision, and no fifth attempt or duplicate effect.

*Evidence* `labs/guide.json:163-169` · `docs/curriculum/data/lab-catalog.json:1444-1569` · `labs/timing.mjs:45-77` · `labs/timing.mjs:150-170` · `labs/clock.mjs:1-23`

### FAULT-006 · Permanent failures and scope stops

**Guided exercise** · Introductory · LO-01, LO-06, LO-14

Starts with `L-reliability-policy` · `node labs/run.mjs FAULT-006`

An in-memory route table yields one denied request, one missing-title schema error and one unregistered path. The check compares all reasons, the field path, exactly two model dispatches and no accepted records. A separate good record verifies the success path. The hint uses the dispatch list to explain non-retry.

No actual HTTP call or backoff occurs. All non-200 statuses take a terminal path here. This rule needs a clearly scoped contrast with the temporary failures in FAULT-005 before a learner combines the two procedures.

**P1 · Reconcile terminal and temporary policy**

Give a mixed local queue with one temporary failure and one later valid item. Require a bounded retry solely for the temporary case, no dispatch for the unregistered item and one terminal outcome per original item.

*Evidence* `labs/guide.json:170-176` · `docs/curriculum/data/lab-catalog.json:1570-1639` · `labs/timing.mjs:79-99` · `labs/timing.mjs:171-180` · `labs/data.mjs:3-12`

### SESSION-001 · Synthetic expiry and permission states

**Conceptual demonstration** · Introductory · LO-01, LO-06, LO-15

Starts with `L-pw-storage` · `node labs/run.mjs SESSION-001`

Three synthetic profiles at logical times 25, 100 and 125 produce active, expired, renewed or invalid events. The check captures the exact expiry boundary, one permitted extension to 200, a stop without permission and an immediate invalid state. The guide correctly restricts inputs to flags.

This is a policy decision exercise. Its clock and flags do not implement the catalog endpoint or persistent browser state. The fixture ends before a second expiry, leaving the one-renewal guard untested at that boundary.

**P2 · Validate the stop rule**

Keep inputs entirely synthetic. Extend the timeline to 200 and later and require a learner to explain the state transitions. A second expiry or denied permission must terminate with no extra transition or sensitive data in the report.

*Evidence* `labs/guide.json:177-183` · `docs/curriculum/data/lab-catalog.json:1640-1709` · `labs/timing.mjs:101-125` · `labs/timing.mjs:181-193` · `labs/clock.mjs:1-23`

### PROCESS-001 · Process exit and file recovery

**Realistic engineering implementation** · Advanced · LO-05, LO-13, LO-14, LO-17

Starts with `L-reliability-recovery` · `node labs/run.mjs PROCESS-001`

Three disposable Node children independently exit with code 77 after reading a queued record, before its effect rename or just after it. Fresh processes resume. Tests verify cursor 1, one, one or two visible effects, a staged file only before commit, then cursor 3 and all three records. Cleanup is asserted.

The guide directs inspection of the staged file and cursor. Fetch means a queue-file read. A single writer runs at a time. Identity uses the record ID alone. There is no shared database, simultaneous claim, changed payload policy or power-failure trial.

**P1 · Expand recovery boundaries**

Vary the interruption index and include a repeated ID with changed content. Require separate handling for an exact replay and a conflict, evidence of cursor and effect state after each restart and an explicit statement of which failures the local test covers.

*Evidence* `labs/guide.json:184-190` · `docs/curriculum/data/lab-catalog.json:1710-1779` · `labs/recovery.mjs:8-31` · `labs/recovery.mjs:33-62` · `labs/recovery.mjs:64-78`

## Progression and execution boundaries

The plan names the first ten projects as the route to a standalone HTTP crawler, followed by policy, browser and framework work, then frontier, recovery and platform problems. Its own roadmap warns that samples cover part of each contract. P-008 already requires transaction reasoning. P-003, P-012 and P-024 are smaller exercises in identity, so the numbers alone are a poor difficulty guide. P-A and P-B reduce the amount of infrastructure in use after the real browser sequence. P-C and P-E then demand a substantial jump from understanding a reference to running and defending a system. See `docs/curriculum/project-roadmap.md:7-20`, `docs/curriculum/project-roadmap.md:21-36` and `docs/curriculum/project-roadmap.md:38-45`.

**P1 · Suggested order for proving progress**

| Stage | Work to connect | Evidence required before increasing difficulty |
|---|---|---|
| Observation to extraction | Reader desk and selectors, HTML-001, P-001 through P-003, P-006 and P-012 | On reordered records the learner supplies their own parser, states the record identity and traces each zero, missing field and rejection back to its owner. |
| Standalone collection | API and HTTP labs, P-004 through P-005, P-007 through P-011 | An independently built local client handles a failed second page within one attempt budget. It exports complete evidence and retains the last usable view. |
| Publication and repair | P-013, P-014, P-023, P-024, PROCESS-001 and the integrated implementation | The learner distinguishes missing records from field failures, reopens the store after interruption and proves identical effects on replay. |
| Browser and framework choices | BROWSER-001 through BROWSER-005, P-015 through P-020 | Show a real page that disproves a prediction, diagnose it from a trace, then compare equivalent outputs and costs with the standalone path. |
| Specialization and operations | P-021 and P-022 with P-C, P-025 with P-D, P-A or P-B as a sustained domain, then P-E | Observe a changed source over two releases. Report coverage, failed runs and recovery. Require separate evidence of competing workers for the distributed outcome and a defense for the final outcome. |

**What actually runs concurrently**

| Boundary | Evidence and limit |
|---|---|
| Logical work | P-021 and P-022 calculate schedules. P-C advances one shared object through explicitly ordered calls. The same JavaScript process chooses the winner and records its effect. These exercises establish properties of a particular sequence. `projects/21/P-021.mjs:12-44` · `projects/21/P-022.mjs:11-40` · `projects/21/P-C.mjs:39-68` |
| Real local asynchronous work | P-010 awaits each request in its loop. P-020 sets maximum concurrency to one. P-018 actually overlaps page operations in two contexts. Real web-engine activity establishes browser isolation under the selected schedule. No pair of crawler workers competes for the same durable task here. `projects/01/P-010/solution.mjs:15-34` · `projects/11/P-020.mjs:75-82` · `projects/11/P-018.mjs:18-46` |
| Distinct failure scopes | P-017 closes a page. P-023 raises an error between file writes. PROCESS-001 and the integrated project run and lose actual child processes, followed by sequential recovery. The Node lesson separately creates worker threads, transfers bytes and spawns a converter. These are useful foundations for coordination. `projects/11/P-017.mjs:19-34` · `projects/21/P-023.mjs:58-76` · `labs/recovery.mjs:33-57` · `projects/integrated/interrupt.mjs:5-26` · `content/lessons/node.json:155-159` · `content/lessons/node.json:170-181` |
| Shared and distributed work | No inspected project or lab demonstrated overlapping queue consumers, a distinct durable sink rejecting a stale generation, broker loss or hosts separated by a network failure. P-C sets out the first missing local test. Cross-host claims need independently observed host and communication failures with a reconciled effect history. |

## Additional practice surfaces

These are useful ways to rehearse the same skills outside the project and lab registries. Counts describe different units and overlap by lesson. In particular the 419 records under `docs/curriculum/data/exercises.json` are planned specifications with expected artifacts and criteria. The Reader also contains worked text, code examples, drills, incidents and assessment cards. See `docs/curriculum/data/exercises.json:1-16`, `src/reader/app.js:188-219`, the [lesson audit](LESSON_BY_LESSON_AUDIT.md) and the [mastery audit](ASSESSMENT_AND_MASTERY_AUDIT.md). The checks in the last column of each table below are proposed acceptance conditions.

**Reader browser activities**

Use the local Reader server and the indicated route or file. The browser smoke test targets the separate selector and shelf pages. The bundled smoke test does not exercise the workshop’s flat and scoped buttons. A separate isolated browser check of those controls is recorded in [M10](EVIDENCE_AND_UNCERTAINTY_REGISTER.md). The study-room page is assessed under the first handoff below. See `src/reader/app.js:301-315`, `src/reader/app.js:450-471` and `scripts/test-reader.mjs:382-410`.

| Guided exercise | Existing contract, diagnosis and verification | P1 transfer check |
|---|---|---|
| `#workshop` · LO-08 | Actual browser selection on three cards, preset buttons and a limited 80-character field. Invalid expressions clear the highlights. The flat join assigns C’s zero to B. Card scope restores the unknown B and zero C. `src/reader/workshop.js:3-27` · `src/reader/workshop.js:30-83` | Ask for a prediction before each comparison. Reorder the cards and insert another missing amount. Assert the mapping and button state in both modes. |
| `selectors.html` · LO-08 | Each check creates a fresh detached DOM. An optional wrapper changes the direct-child count from one to zero while a descendant query finds two. Results expose the owning card or an outside match. The smoke test covers the wrapper and malformed syntax. `src/reader/selectors.html:12-47` · `src/reader/selectors.js:13-52` · `src/reader/selectors.js:54-70` · `scripts/test-reader.mjs:382-394` | Give two prices on one card and a delivery charge outside it. Require one current amount per owner, with an explicit ambiguity when no current label exists. |
| `shelf.html` · LO-07, LO-10 | A same-origin request returns a numeric zero for B. One view shows it and the other deliberately suppresses it. Reset and the rejection of a string zero are exercised. `src/reader/shelf.html:12-34` · `src/reader/shelf.js:7-36` · `src/reader/stock.json:1-1` · `scripts/test-reader.mjs:395-410` | Record the request, raw value, DOM and reader value on an unfamiliar card. Distinguish an invalid response from a display error and a reader error. |

**Foundation desk and guided steps**

The desk checks learner-entered rows against current-day cards, units, source numbers, exact identities, coverage, winners and the delivery decision. It keeps the first and latest attempts, marks assistance and exports an unreviewed artifact. Reasoning and the changed condition are checked for nonempty writing only. Unit tests cover all three records, order, missing reasoning, numeral variants and evidence retention. The browser test works through price, help, export and a stale revision. See `src/reader/ledger.js:15-66`, `src/reader/ledger.js:68-88`, `src/reader/desk.js:53-77`, `tests/foundation-ledger.test.mjs:14-52`, `tests/foundation-ledger.test.mjs:69-92`, `tests/foundation-desk.test.mjs:12-50`, `scripts/test-reader.mjs:194-231` and `scripts/test-reader.mjs:239-261`.

| Guided exercise · LO-08 and LO-13 | Current evidence | P1 check of the written change |
|---|---|---|
| `#desk/price` · `content/foundation/ledger.json:2-66` | Preserve 07 versus 7. Two of five values are known. Two witnesses support a single zero for 23, which wins under partial delivery. | Correct the unit for 56 and require full delivery. The second sheet must show three known, 23 as minimum and delivery held. |
| `#desk/seats` · `content/foundation/ledger.json:67-124` | Conflicting values for 11 block publication. Three values are known. Both 12 and 13 have eight seats. | Require both original witnesses and the authorized correction to six. Both winners remain and all four records now permit publication. |
| `#desk/weight` · `content/foundation/ledger.json:125-188` | Four known quantities after conversion. The minimum is 04 at 900 g. | Remove the reliable unit for 04 and add the matching witness for 03. Require three known, 02 at 1,800 g as minimum and delivery held. |

The ten-part primer and first chapter have paper exports. Nine step-case files supply 67 guided cases with 234 questions. They cover the primer, orientation, rights, workbench, web evidence, local versions, JavaScript values, control flow and functions. The step compiler attaches them to section boundaries. Tests replay the supplied keys and change each response in isolation. This is meaningful feedback on small decisions. **P1** requires one unassisted file or trace at the end of each supported sequence, with a reviewer able to recreate how the learner got the result. See `content/foundation/primer.json:1-236`, `scripts/build-reader.mjs:316-321`, `scripts/study-steps.mjs:31-53`, `scripts/study-steps.mjs:81-106`, `tests/study-steps.test.mjs:109-133` and `content/step-cases/L-js-functions.json:1-42`.

**Chapter fieldwork**

The 23 authored scenarios below contain 90 numeric or option responses. Each is a guided reasoning exercise. Open `#lesson/<lesson ID>/fieldwork`. The checker handles localized digits, distinguishes missing and ill-formatted responses, reports the incorrect field and invalidates stale revisions. The text discloses the worked reasoning and answer for the changed condition. The changed condition has no separate submission field. Tests replay all supplied keys, mutate or omit each answer and independently calculate selected numbers in seven scenarios. The browser test includes a first-chapter retry and restored attempt. See `scripts/fieldwork.mjs:5-24`, `scripts/fieldwork.mjs:28-51`, `src/reader/fieldwork.js:8-28`, `src/reader/fieldwork.js:37-69`, `src/reader/fieldwork.js:71-84`, `tests/fieldwork.test.mjs:24-56`, `tests/fieldwork.test.mjs:57-89` and `scripts/test-reader.mjs:330-361`.

| Lesson and source | Current problem and answer boundary | P1 evidence of transfer still required |
|---|---|---|
| `L-orientation` · `content/fieldwork.json:2-37` | Two books, four slots, one timed western slot. The missing time stays unknown. | A dated correction changes one matching slot. A different day leaves the old slot intact. |
| `L-js-records` · `content/fieldwork.json:38-68` | Valid numeric zero and eight give two rows totaling eight. A truthiness filter drops zero and keeps a string. | Report a count of zero on all-invalid input. Show the reduction with and without a starting value. |
| `L-async-budget` · `content/fieldwork.json:69-94` | The third and fourth jobs start at seconds two and five. The last job finishes at nine. | Add a two-second minimum start gap. A trace must finish at ten with at most two active jobs. |
| `L-ts-validation` · `content/fieldwork.json:95-129` | One syntax failure and one schema failure. Row four is valid. A static annotation cannot validate the input. | Keep both accepted rows staged. The active version must stay unchanged under the complete-batch rule. |
| `L-node-io` · `content/fieldwork.json:130-160` | No complete letter after the first chunk. One complete line after the second. Five bytes yield two lines. | End on byte D8. A strict decoder must report the incomplete character on final flush. |
| `L-http-cache` · `content/fieldwork.json:161-196` | One request through second 45. A 304 supplies zero body bytes and the stored body supplies 600. English needs separate acquisition. | Remove the stored bytes. The learner must account for a new permitted request or mark the result unusable. |
| `L-graphql-pages` · `content/fieldwork.json:197-232` | Four edge observations, three IDs, two requests. Repeated m7 stops publication. | Allow cursor progress and add a partial error. Require its path, affected key and decision under a required-price contract. |
| `L-browser-render` · `content/fieldwork.json:233-268` | Two initial cards, one visible number, then two. Response and rendered card are distinct observations. | Reproduce the missing zero on the shelf and identify the first layer where the value diverges. |
| `L-cheerio-structure` · `content/fieldwork.json:269-304` | Eight cells occupy nine logical positions. North totals eleven. The next row starts with the product. | Insert a cell into the spanned row. The reader must identify its excess width and retain the source coordinates. |
| `L-structured-data` · `content/fieldwork.json:305-340` | Three witnesses and a 1,000-rial discrepancy against the 125,000-rial card require review. | Separate yesterday’s effective date from today’s. Require distinct versions or unresolved timing with all witnesses. |
| `L-http-policy` · `content/fieldwork.json:341-376` | Retry at five. A possible start at nine cannot fit two seconds before ten. Two actual attempts. | Relax the deadline and cap permission at two. Require the same dispatch count with a different stop reason. |
| `L-sql-recovery` · `content/fieldwork.json:377-412` | Reopening shows five receipts and cursor five. Replay brings the count to seven. A key conflict stops progress. | Demonstrate the two missing effects in the cursor-first control and reopen an atomic implementation without loss. |
| `L-pw-network` · `content/fieldwork.json:413-448` | Two responses, two completed transfers and one transport failure. Correct content must reach the matching card. | Change the 503 to incompatible content with status 200. Preserve event counts and reject the record. |
| `L-event-streams` · `content/fieldwork.json:449-484` | One complete message, three data characters and last ID 1. The trailing fragment stays incomplete. | Replay a matching event, then a conflicting payload under that ID. Require one effect and a visible conflict. |
| `L-crawlee-core` · `content/fieldwork.json:485-520` | Three queue keys, three observations and two business items. A successful request can still fail the data contract. | Add a new queue key for the same effect. Retain both observations and one effect per version. |
| `L-frontier-recovery` · `content/fieldwork.json:521-555` | The gap is at two, two later effects already exist, and filling the gap moves the cursor to five. | Withhold the acknowledgement. A receipt with matching identity and content must prevent a duplicate effect. |
| `L-crawl-traps` · `content/fieldwork.json:556-591` | Coverage is 50%, freshness among seen items 80%, fresh coverage across the reference 40%. | Remove the reference population. The learner must withdraw both global proportions and retain the measured counts. |
| `L-entity-resolution` · `content/fieldwork.json:592-626` | Precision 75%, recall 60%, weighted error cost 18. Misses stay in the recall denominator. | Recalculate the alternative cost of ten. Require a disjoint labeled set before accepting an improved threshold. |
| `L-reliability-recovery` · `content/fieldwork.json:627-662` | Two harmless replays, balance eight and cursor three. The conflict prevents C from running. | Remove the ledger under an advanced cursor. Require a safe stop and a recovery record with reconciled balances. |
| `L-ops-performance` · `content/fieldwork.json:663-698` | 80% success, successful p95 of 300 ms and four successes per second. Latency for five failures is missing. | Measure failed and successful durations over the same window. Reproduce both counts and the reported percentile. |
| `L-distributed-lease` · `content/fieldwork.json:699-733` | Generation four expires at tick eight. Generation five can obtain the job. Only one logical effect is allowed. | Observe the sink rejecting a stale generation and reconciling a matching receipt after lost acknowledgement. |
| `L-documents-formats` · `content/fieldwork.json:734-773` | The second source snippet is highest visually. Readings total 21. Metadata and the displayed title differ. | Show the actual PDF reader output and reconstruct the first XML paragraph while retaining its internal space. |
| `L-capstone` · `content/fieldwork.json:774-804` | Revision one survives. The extra offer falls 1,000 rials. History contains four rows before commit and eight after replay. | Open a separate reader at each stop and show all four identities and values. A supplied count alone is insufficient. |

**Assessment fixtures that also function as practice**

These packages are outside the numbered project and lab counts. See the [mastery audit](ASSESSMENT_AND_MASTERY_AUDIT.md) for grading. The Reader distinguishes matching text from execution and independent review in `src/reader/report-checker.js:122-143`.

| Activity and difficulty | What is actually checked | Proposed acceptance condition |
|---|---|---|
| First handoff · guided exercise · introductory · LO-01, LO-07, LO-08 | `#exam/first` opens `halls.html` with two real local responses. The page intentionally assigns by position. ID 03 first has zero and later has five in response position three. ID 3 later has a null. The six-row sheet checks response position, raw and displayed values, agreement, decision and whether evidence was observed or supplied. Browser tests include reset and 503. The print check uses two fixed messages. `fixtures/assessment/first-v1/brief.md:5-22` · `src/reader/halls.js:13-47` · `src/reader/halls-morning.json:1-17` · `src/reader/halls-evening.json:1-17` · `src/reader/room-sheet.js:4-69` · `tests/first-handoff.test.mjs:79-119` · `scripts/test-reader.mjs:566-602` | P1. Give another row order and a tie. Require the learner to label the evidence source, reconcile every identity and demonstrate when a shift must be held. |
| Label order · independently solvable project on paper · introductory · LO-08, LO-13 | Join 09, 9 and 12 across differently ordered tables. Stock, whole packs and freight determine the unique minimum. The tests calculate the base costs, inspect changes to fee and stock and locate the expected messages in the key. `fixtures/assessment/first-v1/labels.md:3-21` · `fixtures/assessment/first-v1/change.md:3-11` · `tests/first-handoff.test.mjs:53-77` | P1. Require separate calculations for the three independent changes. Under missing freight, demonstrate two possible decisions while withholding the real recommendation. |
| D-001 · independently solvable project · diagnostic · LO-01, LO-08, LO-13 | `#exam/diagnostic` offers local documents. Two pages give five observations, one repeat, a conflict and a zero. Valid pack total is twelve. The second problem joins room and tag, retaining 04 and 4 separately for a known total of eight. Tests independently traverse and reconcile the fixtures, including a page limit. `fixtures/assessment/diagnostic-v1/exam.md:43-56` · `fixtures/assessment/diagnostic-v1/exam.md:71-81` · `tests/diagnostic-fixture.test.mjs:161-179` · `tests/diagnostic-fixture.test.mjs:241-268` | P1. Before opening the key, submit both ledgers and diagnose the positive-only overwrite. Preserve the first attempt and compare a new room and tag permutation under the same identity policy. |
| F-001 · realistic engineering implementation · advanced · LO-06, LO-09, LO-13, LO-14, LO-18 | `npm run exam:final` starts three loopback origins. `npm run exam:sample` returned two rounds and one 503 in 12 attempts in the isolated run. The reference obtains the manifest directly from the session. A learner must retrieve it and count it, so 12 is an inappropriate fixed target for their full ledger. Tests check totals of 21 and 13, the scheduled retry, report mutations and CLI errors. The reference returns a report and attempts. The requested persistence, interrupted publication and defense are additional learner work. `fixtures/assessment/final-v1/brief.md:9-19` · `fixtures/assessment/final-v1/brief.md:80-84` · `fixtures/assessment/final-v1/service.mjs:12-63` · `fixtures/assessment/final-v1/reference.mjs:21-38` · `fixtures/assessment/final-v1/reference.mjs:154-180` · `tests/final-assessment.test.mjs:24-61` · `tests/final-assessment.test.mjs:90-116` | P0. Reconcile the candidate’s ledger with service observations including manifest and any browser work. Require changed inputs, a reviewed implementation, a separately reopened store at each interruption and a decision defense before granting independent credit. |

The [workshop recommendation](WORKSHOP_ARCHITECTURE_RECOMMENDATION.md) covers how these activities can share local fixtures, feedback and evidence. The WebKav commands above operate on bundled data. None of these checks required an external collection target.

## Additional in-memory checks

These bounded observations exercise ten existing exports or registered solvers on local synthetic inputs. The supplied checks still pass. Some observations describe deliberately unimplemented transfer questions, especially P-B and P-C. In P-007 the serialized third-line value is intact. It is the second call to importLines that replaces it with the position in the exported file. In P-E the additional second is intentionally outside the reference clock’s integer-minute domain. The output below is from one combined execution in the audit environment. For reproduction, pass this block as UTF-8 standard input to `node --input-type=module -` from the repository root, with the dependencies already present. It uses no listener, credentials or persistent files.

```js
import { combine } from './projects/01/P-002/solution.mjs';
import { paginate } from './projects/01/P-005/solution.mjs';
import { importLines } from './projects/01/P-007/solution.mjs';
import { compare } from './projects/11/P-014.mjs';
import { monitor, fixture as papers } from './projects/21/P-B.mjs';
import { broker, advance, claim, commit } from './projects/21/P-C.mjs';
import { operate, fixture as bikes } from './projects/21/P-E.mjs';
import docs from './labs/documents.mjs';
import data from './labs/data.mjs';

const out = (name, value) => console.log(name, JSON.stringify(value));
const headers = '<th>شهر</th><th>کالا</th><th>تعداد</th>';
const empty = '<table data-stock><thead><tr>'+headers+'</tr></thead><tbody></tbody></table>';
out('P-002', [combine('<main></main>'), combine(empty)]);
let calls = 0;
const request = async () => {
  if (++calls === 2) throw new Error('local-drop');
  return {status:200,body:JSON.stringify({items:[{id:'a',destination:'A'}],next:'two'})};
};
try { out('P-005', await paginate(request,'cursor')); }
catch (e) { out('P-005', [calls,e.message]); }
const a = {sku:'AA',label:'one',units:1}, b = {sku:'BB',label:'two',units:2};
const lines = rows => rows.map(x => JSON.stringify(x)+'\n').join('');
const first = importLines(lines([a,{},b]));
const next = importLines(lines(first.records));
out('P-007', [first.records.map(x=>x.line),first.errors,next.records.map(x=>x.line),next.errors]);
const card = '<article><h2>A</h2><b class="price">1</b></article>';
const only = compare({status:200,html:card.repeat(3)}, {status:200,html:card});
out('P-014', [only.previousTotal,only.total,only.rates.map(r=>r.delta),only.alerts]);
const pair = [papers[0], { ...papers[1], body: papers[1].body.replace('Water in lakes','Revised') }];
for (const rows of [pair, [...pair].reverse()]) {
  const { records, matches } = monitor(rows);
  out('P-B', [records[0].title,records[0].observations.length,matches]);
}
const state = broker([{id:'one',pages:1}],1);
const result = commit(state,claim(state,'a'),true);
advance(state,3);
out('P-C', [result,state.queue[0].status,state.records.length,state.failures[0].action]);
for (const minute of [105,105+1/60]) {
  try { out('P-E',operate([bikes[0]],undefined,minute).alert); }
  catch (e) { out('P-E',e.message); }
}
const x = docs['DRIFT-001'].fixture;
const oneCard = x.baseline.html.split('</article>')[0]+'</article>';
out('DRIFT-001', docs['DRIFT-001'].solve({...x,candidate:{status:200,html:oneCard}}));
const item = data['DATA-002'].fixture[0];
const agreed = data['DATA-002'].solve([item,{...item,source:'b'}]);
out('DATA-002',[agreed.accepted.map(x=>x.source),agreed.conflicts]);
try { out('API-002',data['API-002'].solve(['{"id":3,"title":"One"}', '{', '{}'])); }
catch(e) { out('API-002',e.name); }
```

Observed output

```text
P-002 [{"records":[],"errors":[]},{"records":[],"errors":[]}]
P-005 [2,"local-drop"]
P-007 [[1,3],[{"line":2,"code":"SCHEMA"}],[1,2],[]]
P-014 [3,1,[0,0],[]]
P-B ["Water in lakes",2,["10.1234/lake"]]
P-B ["Revised",2,[]]
P-C ["unacknowledged","dead",1,"DLQ"]
P-E "ok"
P-E "clock"
DRIFT-001 {"rates":[0,0],"event":"stable","sample":{"id":"b","from":"30","to":null},"policy":"continue"}
DATA-002 [["a"],[]]
API-002 "SyntaxError"
```

These observations distinguish a bounded exercise from the next contract it would need to satisfy. They give no estimate of failure frequency on real sources or of learner success.

## Project application checks

The Reader presents 130 Persian task and self-check pairs across 30 projects and 108 lesson IDs. The rows below follow `content/project-applications.json` in source order. Each range includes the lesson ID, task and check. The last column proposes a small test or observation for a learner-owned submission on permitted local material. A written decision can be sufficient when the assignment asks for one.

**Five pairs have direct assertions, 79 have a narrower or different rehearsal and 46 remain prompts within the named project.** These are judgments about the supplied project’s default executable checks. They do not measure learner success or the usefulness of an extension. A lesson, lab, optional utility or the separate integrated project may cover more. Its evidence is identified separately where relevant.

- **A · Direct assertion.** The named project explicitly checks the distinguishing observable results under the assigned conditions. Independent cases may appear in separate calls, as with the four routing decisions in P-020. Explanations and authorship remain unverified.
- **R · Related rehearsal.** The path exercises at least one material part of the operation. A required combination, changed input, observation, failure condition or comparison remains untested.
- **P · Prompt only in this project.** The nearest code provides context. The defining operation, such as a compiler check, handoff, actual worker comparison or publication switch, has no corresponding exercise in this runner.

Each code range identifies the nearest relevant implementation, fixture or assertion. The project entries above supply the complete runner and acceptance context. The judgments use the same reviewed revision and execution evidence. Extensions can be legitimate assignments even when the baseline leaves them untested.

**P-001 to P-010** · 49 pairs · 2 A · 32 R · 15 P

| No. | Project | Lesson and source lines | Operation | Grade | Reference behavior and remaining limit | Distinguishing check |
|---:|---|---|---|:---:|---|---|
| 001 | P-001 | `L-cheerio-select` · `content/project-applications.json:6-8` | Compare global and card-scoped prices | R | Checks old, missing and duplicate prices within cards. There is no global comparison. `projects/01/P-001/acceptance.mjs:4-14` · `projects/01/P-001/fixture.html:2-7` | Removing the middle price must not shift its neighbor’s amount. |
| 002 | P-001 | `L-html-basics` · `content/project-applications.json:11-13` | Predict nested title text | R | Checks a decoded ampersand and one emphasis element. Two sibling wrappers are untested. `projects/01/P-001/fixture.html:4-4` · `projects/01/P-001/acceptance.mjs:5-8` | Split the title across siblings. Preserve order and one literal ampersand. |
| 003 | P-001 | `L-orientation` · `content/project-applications.json:16-18` | Define a publishable book row | A | Exact output excludes the ad, old price and incomplete cards. The learner must still justify that scope. `projects/01/P-001/fixture.html:2-7` · `projects/01/P-001/acceptance.mjs:4-9` | Publish cards 1 and 4 at 799 and 650 pence. Never invent card 2’s price. |
| 004 | P-001 | `L-workbench` · `content/project-applications.json:21-23` | Record a reproducible launch | P | The runner prints the fixture path, command and Node version. A peer’s reproduction is unverified. `projects/01/P-001/solution.mjs:27-28` · `projects/01/run.mjs:11-24` | A peer opens the unchanged relative path and separately reproduces the run with the recorded Node version. |
| 005 | P-001 | `L-js-values` · `content/project-applications.json:26-28` | Convert decimal text to pence | R | Zero and absence are checked on integer attributes. Decimal text has no conversion path. `projects/01/P-001/solution.mjs:13-22` · `projects/01/P-001/acceptance.mjs:9-13` | Expect 0, 105 and missing for 0.00, 1.05 and blank respectively. |
| 006 | P-001 | `L-dom-parsing` · `content/project-applications.json:31-33` | Diagnose parser repair | P | Card extraction checks descendants. No malformed paragraph or repaired parent is inspected. `projects/01/P-001/solution.mjs:7-19` · `projects/01/P-001/acceptance.mjs:5-14` | A following div falls outside the paragraph. Its amount remains discoverable within the card. |
| 007 | P-002 | `L-cheerio-structure` · `content/project-applications.json:41-43` | Reconstruct a reordered spanning table | R | Checks a carried city and a separate reordered table. No test combines the two changes. `projects/01/P-002/fixture.html:4-13` · `projects/01/P-002/acceptance.mjs:4-13` | Both rows retain the city and source coordinates. Read counts by header without inventing a cell. |
| 008 | P-002 | `L-js-objects` · `content/project-applications.json:46-48` | Prevent shared-record mutation | R | Distinct counts are asserted. No identity or post-edit comparison is made. `projects/01/P-002/solution.mjs:50-55` · `projects/01/P-002/acceptance.mjs:5-9` | Changing the second count leaves the first intact and the two objects distinct. |
| 009 | P-002 | `L-js-records` · `content/project-applications.json:51-53` | Preserve source ordinals through filtering | R | Checks zero and a bad row’s coordinates. No repeated header or second algorithm. `projects/01/P-002/acceptance.mjs:4-13` | Both implementations keep zero and original row numbers through rejection and reordering. |
| 010 | P-003 | `L-cheerio-structure` · `content/project-applications.json:61-63` | Retain evidence for duplicate anchors | R | Checks a duplicate destination. The rejection keeps an ordinal without its target or image-only evidence. `projects/01/P-003/solution.mjs:11-25` · `projects/01/P-003/acceptance.mjs:4-12` | Record both anchor witnesses and enqueue their shared URL once, even with empty text. |
| 011 | P-003 | `L-http-url` · `content/project-applications.json:66-68` | Resolve a relative rail link | R | Checks parent resolution, fragment removal and repeated parameters on separate links with a different base. `projects/01/P-003/fixture.html:3-5` · `projects/01/P-003/acceptance.mjs:4-9` | Derive /rail/list with via values Q then P. Omit the fragment only from the fetch identity. |
| 012 | P-003 | `L-rights` · `content/project-applications.json:71-73` | Apply a list-only permission | P | The path filter admits trip details. The narrower license decision is a separate exercise. `projects/01/P-003/solution.mjs:16-25` · `projects/01/P-003/acceptance.mjs:5-8` | Classify permitted list links locally. Leave same-origin details and images untouched. |
| 013 | P-003 | `L-frontier-scope` · `content/project-applications.json:76-78` | Test the path boundary | R | Rejects /railway/ and admits deeper rail links. No assertion covers the root and all four paths together. `projects/01/P-003/solution.mjs:16-21` · `projects/01/P-003/acceptance.mjs:5-12` | Admit /rail/ and /rail/map only. Exclude /railway/map and /news/ before enqueue. |
| 014 | P-004 | `L-http-api` · `content/project-applications.json:86-88` | Prioritize denial over payload | R | Checks 403 and wrong-typed 200. No valid-looking denial or missing measurement in the fixture. `projects/01/P-004/solution.mjs:3-7` · `projects/01/P-004/acceptance.mjs:4-10` | Refuse the first for status and the second for schema. Publish neither and do not retry. |
| 015 | P-004 | `L-api-contracts` · `content/project-applications.json:91-93` | Validate required numeric data | R | Checks zero and a numeric string on different samples. Absence has no separate test. `projects/01/P-004/acceptance.mjs:4-14` | Accept numeric zero. Independently reject a string zero and a missing measurement. |
| 016 | P-004 | `L-http-message` · `content/project-applications.json:96-98` | Interpret a bodyless response | R | Non-200 status precedes parsing. No empty 204 is asserted. `projects/01/P-004/solution.mjs:14-23` · `projects/01/P-004/acceptance.mjs:4-16` | Classify 204 without parsing or emitting a measurement. |
| 017 | P-004 | `L-http-body` · `content/project-applications.json:101-103` | Enforce a cumulative byte limit | R | The helper limits the combined body to 64 KiB. Project checks omit the small boundary and its failure reason. `projects/01/http.mjs:20-30` · `projects/01/P-004/acceptance.mjs:4-16` | At a 12-byte cap stop 5 + 8 without publication. Still validate 5 + 7. |
| 018 | P-004 | `L-http-representation` · `content/project-applications.json:106-108` | Compare incremental UTF-8 decoding | P | Normal JSON parsing is checked after byte concatenation. The project receives text and cannot inspect the split. `projects/01/http.mjs:20-30` · `projects/01/P-004/solution.mjs:10-21` · `projects/01/P-004/acceptance.mjs:4-16` | After the final flush recover both Persian letters exactly. Isolated chunk failure cannot condemn the document. |
| 019 | P-004 | `L-ts-foundation` · `content/project-applications.json:111-113` | Narrow a typed result union | P | JavaScript separates records and errors. No compile-time access test runs. `projects/01/P-004/solution.mjs:10-25` · `projects/01/P-004/acceptance.mjs:4-16` | Reject unguarded numeric access. Preserve the failure reason without inventing zero. |
| 020 | P-004 | `L-js-json` · `content/project-applications.json:116-118` | Separate JSON syntax and identity | R | Checks truncation and field type. The station schema allows only three uppercase letters. `projects/01/P-004/solution.mjs:19-25` · `projects/01/P-004/acceptance.mjs:4-10` | Under the revised identifier contract preserve leading zeros, reject numbers by type and reject truncation by syntax. |
| 021 | P-005 | `L-http-pages` · `content/project-applications.json:126-128` | Continue past an empty cursor page | R | Tests empty pages to a budget stop and nonempty pages to completion. No empty middle page precedes a final record. `projects/01/P-005/acceptance.mjs:4-16` | Read three pages. Retain the last departure and stop at the terminal cursor. |
| 022 | P-005 | `L-js-iteration` · `content/project-applications.json:131-133` | Stop a lazy iterator early | P | The eager reader accumulates rows and caps each page at two. No generator closes early. `projects/01/P-005/solution.mjs:22-41` · `projects/01/P-005/solution.mjs:48-54` · `projects/01/P-005/acceptance.mjs:4-13` | Use the separate three-item fixture. Two consumed items trigger one fetch and cleanup, versus two eager fetches. |
| 023 | P-005 | `L-js-functions` · `content/project-applications.json:136-138` | Isolate cursor state per traversal | R | Each call owns its cursor. Acceptance does not interleave two independently resumable readers. `projects/01/P-005/solution.mjs:22-36` · `projects/01/P-005/acceptance.mjs:4-15` | Advance one reader twice. Its peer still starts on page one, unlike a shared-cursor control. |
| 024 | P-006 | `L-cheerio-quality` · `content/project-applications.json:146-148` | Keep zero separate from absence | R | Checks raw input, a null price and zero on same-title rows. No paired DOM cards are extracted. `projects/01/P-006/acceptance.mjs:4-16` | A free card yields zero. Its same-title neighbor keeps its own missing-price evidence. |
| 025 | P-006 | `L-ts-validation` · `content/project-applications.json:151-153` | Validate a nonnegative safe integer | R | Tests zero, negatives and malformed prices through a mixed text and number cleaner. No field-path assertion. `projects/01/P-006/solution.mjs:10-18` · `projects/01/P-006/acceptance.mjs:11-16` | Accept only numeric zero among the four cases. Identify the price field on all three rejections. |
| 026 | P-006 | `L-structured-data` · `content/project-applications.json:156-158` | Align structured offers by ID | P | The cleaner processes one row at a time. No source join runs. `projects/01/P-006/solution.mjs:21-32` · `projects/01/P-006/acceptance.mjs:5-11` | Keep two same-title offers distinct and trace each price to its own ID and evidence type. |
| 027 | P-006 | `L-ts-generics` · `content/project-applications.json:161-163` | Preserve generic input types | P | JavaScript clones raw rows. No constrained generic or negative compilation case exists here. `projects/01/P-006/solution.mjs:21-31` · `projects/01/P-006/acceptance.mjs:11-15` | Retain both product-specific fields in fresh wrappers. Reject a type lacking raw. |
| 028 | P-006 | `L-ts-boundary` · `content/project-applications.json:166-168` | Require exhaustive result handling | P | Runtime error codes are tested. No type checker verifies narrowing or branch coverage. `projects/01/P-006/acceptance.mjs:8-16` | Reject direct access on unknown data. A fourth variant must break the incomplete decision at compile time. |
| 029 | P-006 | `L-js-text` · `content/project-applications.json:171-173` | Check grouping before stripping units | R | Tests bad grouping, an unsupported unit and zero. No double-unit fixture is asserted. `projects/01/P-006/solution.mjs:14-18` · `projects/01/P-006/acceptance.mjs:4-16` | Reject malformed thousands and two units with original strings and reasons. Preserve zero. |
| 030 | P-007 | `L-http-output` · `content/project-applications.json:181-183` | Publish three formats as one revision | P | Three sequential writes are read back. No shared release decision protects a previous revision. `projects/01/P-007/solution.mjs:40-57` · `projects/01/P-007/acceptance.mjs:5-13` | After two formats succeed and the third fails, expose only the previous complete set. |
| 031 | P-007 | `L-data-export-basic` · `content/project-applications.json:186-188` | Round-trip multilingual labels | R | JSON and NDJSON are read. CSV is compared as text and lacks the requested reader check. `projects/01/P-007/acceptance.mjs:4-17` · `projects/01/P-007/solution.mjs:51-57` | Each quoted multiline or Persian label remains one record. Spreadsheet escaping stays out of JSON. |
| 032 | P-007 | `L-node-io` · `content/project-applications.json:191-193` | Commit only complete NDJSON lines | R | Tests a parseable final row without LF. The reader splits a full string without a live progress marker. `projects/01/P-007/solution.mjs:12-31` · `projects/01/P-007/acceptance.mjs:11-17` | Interrupt before the final LF. Advance once only after the delimiter arrives. |
| 033 | P-008 | `L-http-output` · `content/project-applications.json:201-203` | Separate attempted writes from commits | A | An interruption at two writes and zero rows after rollback are asserted. A learner must still explain the stages. `projects/01/P-008/solution.mjs:54-60` · `projects/01/P-008/acceptance.mjs:5-13` | Report two tentative inserts and zero new commits. Distinguish input reads from both. |
| 034 | P-008 | `L-sql-foundations` · `content/project-applications.json:206-208` | Aggregate by receipt identity | R | Checks two receipts for one SKU and replay by event. No aggregate query runs. `projects/01/P-008/acceptance.mjs:5-20` | N1, N2 and a repeat of N1 produce two receipts totaling six units. |
| 035 | P-008 | `L-sql-recovery` · `content/project-applications.json:211-213` | Verify rollback on a new connection | R | Checks replay and conflicting IDs. The zero-row read precedes reopening the connection. `projects/01/P-008/solution.mjs:52-64` · `projects/01/P-008/acceptance.mjs:5-20` | Before any successful retry, reopen to observe zero. Then observe 3 and 3. Reject conflicting reuse of an event ID. |
| 036 | P-008 | `L-data-storage` · `content/project-applications.json:216-218` | Compare memory and file lifetimes | R | Checks file-backed records after reopen and replay. No independent memory database or read-only comparison. `projects/01/P-008/solution.mjs:11-16` · `projects/01/P-008/solution.mjs:60-65` · `projects/01/P-008/acceptance.mjs:5-13` | Read the original IDs from disk before any retry. A new private memory connection has no prior receipts. |
| 037 | P-009 | `L-http-tests` · `content/project-applications.json:226-228` | Expose a percentage-key merge | P | One valid source survives. No equal-value pair or deliberately faulty merger is exercised. `projects/01/P-009/acceptance.mjs:5-12` | Retain both source IDs at equal percentages. The same test must fail on a percentage-keyed merge. |
| 038 | P-009 | `L-local-versions` · `content/project-applications.json:231-233` | Reproduce an earlier contract revision | P | Only one revision is tested at 0 and 101. No version-control comparison runs. `projects/01/P-009/acceptance.mjs:13-15` | Identify the exact changed bound in the diff and replay its test against the recorded revision. |
| 039 | P-009 | `L-js-modules` · `content/project-applications.json:236-238` | Separate acquisition, parsing and storage | R | Functions share one module. A 429 blocks parsing and saving, while the bad-document case has valid peers. `projects/01/P-009/solution.mjs:47-57` · `projects/01/P-009/acceptance.mjs:5-18` | A lone incomplete page gives its source ID and error with zero calls to the separate publisher. |
| 040 | P-009 | `L-node-packages` · `content/project-applications.json:241-243` | Classify and verify dependencies | P | Parser checks use an imported dependency. No package-role or resolved-version comparison runs. `projects/01/P-009/solution.mjs:1-5` · `projects/01/P-009/acceptance.mjs:5-15` | Separate runtime and test dependencies. Reconcile requested, locked and installed versions. |
| 041 | P-009 | `L-http-client` · `content/project-applications.json:246-248` | Count parses after transport and HTTP failures | R | Checks 410 and network classifications. Only the 429 test directly forbids parser calls. `projects/01/P-009/acceptance.mjs:7-18` | Observe zero parses on both a dropped exchange and a 410 while retaining distinct causes. |
| 042 | P-009 | `L-test-layers` · `content/project-applications.json:251-253` | Contrast parser and full-chain failures | R | Zero and 101 test the parser. A separate cut occurs after staging and before rename. `projects/01/P-009/acceptance.mjs:13-26` | At 100 the unit check succeeds while a write fault prevents end-to-end publication. State one untested guarantee. |
| 043 | P-009 | `L-ts-toolchain` · `content/project-applications.json:256-258` | Compare TypeScript null checking | P | The reference parser returns JavaScript data or null. No compiler options are compared. `projects/01/P-009/solution.mjs:26-32` · `projects/01/P-009/acceptance.mjs:13-15` | Record the strict-mode diagnostic for an unguarded optional percentage. A permissive build cannot validate input. |
| 044 | P-010 | `L-http-tests` · `content/project-applications.json:266-268` | Prove self-link suppression | R | Checks duplicate counts on a larger graph and a two-fetch cap. One self-loop is not isolated. `projects/01/P-010/acceptance.mjs:4-22` | At limit one require one fetch, one title and a duplicate decision without a budget refusal. |
| 045 | P-010 | `L-http-pages` · `content/project-applications.json:271-273` | Expose unfinished destinations | R | Checks two calls and a budget stop. Only a skipped count survives for excess links. `projects/01/P-010/solution.mjs:42-50` · `projects/01/P-010/acceptance.mjs:15-22` | Show root and first child, identify the outstanding second destination and mark coverage incomplete. |
| 046 | P-010 | `L-js-control-flow` · `content/project-applications.json:276-278` | Separate link rejection from loop termination | R | Counts rejected and repeated links on other sequences. The budget includes the root. `projects/01/P-010/solution.mjs:36-50` · `projects/01/P-010/acceptance.mjs:14-22` | Inspect all four children and admit two new URLs. An exclusion or duplicate consumes no child slot. |
| 047 | P-010 | `L-js-collections` · `content/project-applications.json:281-283` | Keep the first parent of a shared child | R | Checks first parents and repeated links. No two sibling pages discover the same new grandchild. `projects/01/P-010/solution.mjs:4-9` · `projects/01/P-010/acceptance.mjs:4-14` | A diamond graph queues the shared destination once with its first parent. |
| 048 | P-010 | `L-async-promise` · `content/project-applications.json:286-288` | Account for an unsettled request | R | A serial await catches request failures. The asserted failure is a 404 and active work has no counter. `projects/01/P-010/solution.mjs:20-28` · `projects/01/P-010/acceptance.mjs:11-14` | While the queue is empty and a read is pending, keep one active job. Preserve its later rejection. |
| 049 | P-010 | `L-async-composition` · `content/project-applications.json:291-293` | Compose concurrent sibling results | P | The queue waits for one page at a time. No reversed completion order is exercised. `projects/01/P-010/solution.mjs:20-35` · `projects/01/P-010/acceptance.mjs:5-14` | Retain input-to-parent mapping despite reversed finishes. Keep the successful child when its peer fails. |

**P-011 to P-020** · 39 pairs · 2 A · 24 R · 13 P

| No. | Project | Lesson and source lines | Operation | Grade | Reference behavior and remaining limit | Distinguishing check |
|---:|---|---|---|:---:|---|---|
| 050 | P-011 | `L-http-policy` · `content/project-applications.json:301-303` | Refuse a wait beyond the deadline | R | Checks clipped attempts and budget stops. The first backoff is fixed at 5 ms. `projects/11/P-011.mjs:37-42` · `projects/11/P-011.mjs:81-90` | After 12 ms only 48 of 60 remain. A 49 ms wait ends the job after one attempt. |
| 051 | P-011 | `L-async-budget` · `content/project-applications.json:306-308` | Compare serial and bounded schedules | P | Replay checks the timing of one job’s attempts. No pool admits independent jobs. `projects/11/P-011.mjs:7-16` · `projects/11/P-011.mjs:80-85` | Three 12 ms jobs finish in 24 ms with two slots and 36 ms with one under the stated assumptions. |
| 052 | P-011 | `L-async-order` · `content/project-applications.json:311-313` | Order promise and timer callbacks | P | Virtual events and promise draining are tested. No native zero-delay ordering experiment runs. `projects/11/P-011.mjs:66-84` | Observe start, promise continuation, then timer. Cancellation removes the last message. |
| 053 | P-011 | `L-async-cancel` · `content/project-applications.json:316-318` | Cancel a pending reply | R | Timeout aborts the scheduled response. Cancellation by a caller has no separate terminal result. `projects/11/P-011.mjs:20-28` · `projects/11/P-011.mjs:58-65` · `projects/11/P-011.mjs:85-90` | Cancel at 6 ms, release the 9 ms callback and finish once without retry or storage. |
| 054 | P-011 | `L-http-capacity` · `content/project-applications.json:321-323` | Count retries in a shared rate window | P | The counter belongs to one job. No fixed-window authority spans jobs. `projects/11/P-011.mjs:7-15` · `projects/11/P-011.mjs:85-93` | After three sends allow one of two retries in the four-attempt window. Check the other’s deadline. |
| 055 | P-011 | `L-reliability-policy` · `content/project-applications.json:326-328` | Stop after a permanent data error | R | Transient and invalid outcomes are checked separately. No test combines them in the assigned order. `projects/11/P-011.mjs:30-42` · `projects/11/P-011.mjs:81-93` | After a transient reply and invalid seats, stop at attempt two. Leave the third response unused. |
| 056 | P-011 | `L-time-basics` · `content/project-applications.json:331-333` | Compute a retry delay across midnight | P | The virtual clock tracks elapsed ticks only. No dated clock comparison runs. `projects/11/P-011.mjs:11-16` · `projects/11/P-011.mjs:38-42` · `projects/11/P-011.mjs:80-93` | The wait is four seconds. A four-second budget cannot also fund one second of work. |
| 057 | P-012 | `L-http-url` · `content/project-applications.json:341-343` | Preserve repeated-value order | R | Checks reversed tags and fragment equivalence separately. The combined color case is untested. `projects/11/P-012.mjs:5-9` · `projects/11/P-012.mjs:39-50` | Reversing colors gives two keys. Fragment-only changes add none. |
| 058 | P-012 | `L-http-pages` · `content/project-applications.json:346-348` | Explain a return to a seen page | R | Static grouping retains input indexes after tracking removal. No traversal ledger records a cycle. `projects/11/P-012.mjs:12-23` · `projects/11/P-012.mjs:39-46` | Identify two unique pages and one return. Link the raw return reference to the prior key. |
| 059 | P-012 | `L-crawl-traps` · `content/project-applications.json:351-353` | Separate combinations, targets and budget | P | Groups supplied URLs. No combinations are generated and no coverage target is evaluated. `projects/11/P-012.mjs:26-36` · `projects/11/P-012.mjs:39-49` | Account for 60 possible, 12 required and 10 admitted. Mark two required targets outstanding. |
| 060 | P-012 | `L-security-network` · `content/project-applications.json:356-358` | Classify permission offline | R | Origin, path and query checks run locally. Failures share one reason and lack distinct authority states. `projects/11/P-012.mjs:12-20` · `projects/11/P-012.mjs:30-36` · `projects/11/P-012.mjs:39-52` | Only explicitly permitted entries advance. Keep unregistered and undecided cases separate without accessing them. |
| 061 | P-013 | `L-data-pipeline` · `content/project-applications.json:366-368` | Observe a cut before publication | R | The page-two interruption and pages 2–3 on resume are asserted. Draft and live cursor values are not compared directly. `projects/11/P-013.mjs:51-68` · `projects/11/lab.mjs:35-50` | While page two is staged, the live cursor stays at one. Resume once without republishing page one. |
| 062 | P-013 | `L-data-model` · `content/project-applications.json:371-373` | Model textual keys and missing counts | R | Zero, invalid count text and duplicates are checked. The letter-plus-two-digits grammar excludes both proposed keys. `projects/11/P-013.mjs:18-29` · `projects/11/P-013.mjs:57-65` | With the revised contract retain 007 and 7 separately. Record an absent count independently of zero. |
| 063 | P-013 | `L-data-lineage` · `content/project-applications.json:376-378` | Trace merged observations | R | The duplicate failure carries page and row. It lacks a retained SKU link and transformation version. `projects/11/P-013.mjs:17-30` · `projects/11/P-013.mjs:57-65` | Recover page, row and transform version for both witnesses to one product. |
| 064 | P-013 | `L-node-runtime` · `content/project-applications.json:381-383` | Measure yielding between batches | P | Sequential page commits run. There is no paired CPU workload or lightweight latency probe. `projects/11/P-013.mjs:38-48` · `projects/11/P-013.mjs:51-68` | Compare equal output, elapsed time and small-task delay across both schedules. Avoid generalizing one run. |
| 065 | P-014 | `L-cheerio-quality` · `content/project-applications.json:391-393` | Count missing and duplicate prices | R | Checks missing and blank prices, plus ambiguity at a different threshold. The four-card combination is absent. `projects/11/P-014.mjs:10-13` · `projects/11/P-014.mjs:59-70` | At 2/4 invalid prices alert on price only. Name failures remain 0/4. |
| 066 | P-014 | `L-data-incremental` · `content/project-applications.json:396-398` | Compare rates across changing totals | R | Checks a delta on equal-size samples. No unequal-denominator result is asserted. `projects/11/P-014.mjs:48-55` · `projects/11/P-014.mjs:61-65` | Moving from 2/10 to 4/8 adds 30 percentage points and triggers the inclusive half threshold. |
| 067 | P-014 | `L-test-failure` · `content/project-applications.json:401-403` | Detect a changed threshold operator | R | An equality check at one third protects the boundary. No paired faulty implementation runs. `projects/11/P-014.mjs:53-55` · `projects/11/P-014.mjs:66-70` | At 0, 1 and 2 failures out of four expect off, off, on. Strict comparison differs only at two. |
| 068 | P-015 | `L-pw-locators` · `content/project-applications.json:411-413` | Disambiguate a scoped action | P | One global button drives the checked results. No competing section tests ownership. `projects/11/P-015.mjs:9-13` · `projects/11/P-015.mjs:27-33` · `projects/11/P-015.mjs:54-62` | After swapping the sections, resolve exactly one target inside the timetable and click it. |
| 069 | P-015 | `L-web-evidence` · `content/project-applications.json:416-418` | Compare response and displayed rows | R | A real page fetches data. Acceptance compares final rows to the fixture without observing the reply separately. `projects/11/P-015.mjs:9-23` · `projects/11/P-015.mjs:54-62` | Exclude loading text. Flag two returned trains but one displayed train as incomplete rendering. |
| 070 | P-015 | `L-browser-render` · `content/project-applications.json:421-423` | Separate rendering milestones | R | Rows are appended in one handler before a completion marker. No three-event trace is checked. `projects/11/P-015.mjs:12-24` · `projects/11/P-015.mjs:32-42` | Record reply, first row and completion separately. Read only the completed generation. |
| 071 | P-015 | `L-browser-state` · `content/project-applications.json:426-428` | Distinguish three empty states | R | Checks a completed empty list and a nonempty unfinished list. No explicit error state is rendered. `projects/11/P-015.mjs:33-39` · `projects/11/P-015.mjs:54-62` | For identical zero counts wait on pending, accept complete and report failure on error. |
| 072 | P-015 | `L-pw-lifecycle` · `content/project-applications.json:431-433` | Release resources after a missing signal | R | A bounded timeout differs from valid empty output. Context cleanup runs without a post-run count assertion. `projects/11/P-015.mjs:54-62` · `projects/11/browser.mjs:21-33` | Observe success and timeout separately. Both must return owned pages and contexts to baseline. |
| 073 | P-016 | `L-pw-interaction` · `content/project-applications.json:441-443` | Join reordered tables by SKU | A | Checks reordered rows, a decoy branch and an unmatched SKU. Independent reconstruction remains unverified. `projects/11/P-016.mjs:5-15` · `projects/11/P-016.mjs:46-59` | Keep L02 at zero. Flag unmatched B19 without borrowing a count from the decoy. |
| 074 | P-016 | `L-browser-origin` · `content/project-applications.json:446-448` | Authorize frames by origin | P | Distinct frame titles and branch labels are checked at a single origin. The two-port authority decision is absent. `projects/11/P-016.mjs:5-15` · `projects/11/P-016.mjs:20-25` · `projects/11/browser.mjs:11-27` · `projects/11/P-016.mjs:46-59` | Document both origins before reading. A shared title cannot admit the unapproved frame. |
| 075 | P-017 | `L-pw-debug` · `content/project-applications.json:456-458` | Classify a closed page, absence and zero | R | Checks page loss and invalid placeholder text. A missing element and zero are untested here. `projects/11/P-017.mjs:15-31` · `projects/11/P-017.mjs:70-83` | Retry only page loss within budget. Preserve zero and report missing data separately. |
| 076 | P-017 | `L-browser-replay` · `content/project-applications.json:461-463` | Distinguish replay outcomes | R | The helper aborts unknown routes. Acceptance omits the route miss and the zero versus missing-field comparison. `projects/11/P-017.mjs:15-30` · `projects/11/P-017.mjs:70-83` · `projects/11/browser.mjs:21-28` | Return zero, missing field and absent recording separately. Permit no external fallback. |
| 077 | P-017 | `L-node-debug` · `content/project-applications.json:466-468` | Locate latency by stage | P | Checks trace size and attempt outcomes. No phase timing or selective slowdown is asserted. `projects/11/P-017.mjs:18-35` · `projects/11/P-017.mjs:74-81` | Delay page creation alone. Its interval must grow independently of the measured read interval. |
| 078 | P-017 | `L-js-runtime` · `content/project-applications.json:471-473` | Measure listener retention | P | A zero-context assertion checks one resource class. It never counts shared listeners. `projects/11/P-017.mjs:76-83` | Over four cycles return to baseline. Omitting removal must reveal growth without implying when garbage collection occurred. |
| 079 | P-018 | `L-pw-storage` · `content/project-applications.json:481-483` | Check a shelf across tabs | R | Both original tabs reload. No new same-origin tab opens after selection. `projects/11/P-018.mjs:17-35` · `projects/11/P-018.mjs:38-48` | A new tab in context one sees shelf one. Reloading context two reveals only shelf two. |
| 080 | P-018 | `L-http-session` · `content/project-applications.json:486-488` | Attribute synthetic display choices | R | The page combines a cookie theme and local shelf. Acceptance checks the pair after reload without a per-load attribution record. `projects/11/P-018.mjs:9-14` · `projects/11/P-018.mjs:24-35` | Vary one preference at a time and report only its visible effect. |
| 081 | P-018 | `L-security-data` · `content/project-applications.json:491-493` | Close isolated contexts on interruption | R | Separate and shared contexts are checked and closed. No mid-task exception is injected. `projects/11/P-018.mjs:38-48` · `projects/11/browser.mjs:29-33` | Interrupt one reader. Close both owned environments and retain only minimal outcome information. |
| 082 | P-019 | `L-pw-debug` · `content/project-applications.json:501-503` | Locate the first wrong export stage | R | Checks selection after reload and file contents. No wrong second run with three recorded checkpoints. `projects/11/P-019.mjs:44-51` · `projects/11/P-019.mjs:82-93` | Compare before reload, after reload and at delivery. Attribute the first divergence to selection or content. |
| 083 | P-019 | `L-pw-interaction` · `content/project-applications.json:506-508` | Cancel an unexpected confirmation | R | Tests explicit cancellation and truncation. Changed wording can dismiss the dialog while leaving a download wait pending. `projects/11/P-019.mjs:53-73` · `projects/11/P-019.mjs:82-90` | Arm observation before clicking. Unexpected wording must finish as cancellation and a truncated file must stay unpublished. |
| 084 | P-019 | `L-event-streams` · `content/project-applications.json:511-513` | Enforce a local event sequence | P | One downloaded file is validated. No ordered event ledger is maintained. `projects/11/P-019.mjs:18-29` · `projects/11/P-019.mjs:82-93` | For 7, 7, 9 apply 7 once and withhold publication until 8 is resolved under the local rule. |
| 085 | P-019 | `L-pw-network` · `content/project-applications.json:516-518` | Correlate same-path responses | P | The test checks a west download on one branch-specific path. No competing replies or request generation are matched. `projects/11/P-019.mjs:24-28` · `projects/11/P-019.mjs:44-60` · `projects/11/P-019.mjs:82-93` | Exclude a late east response even with equal path and status. Accept only the current west generation. |
| 086 | P-020 | `L-crawlee-tools` · `content/project-applications.json:526-528` | Choose when to render | A | Checks escalation decisions for zero, pending, unmarked absence and malformed prices. A learner must still justify the extra browser work. `projects/11/P-020.mjs:7-19` · `projects/11/P-020.mjs:89-106` | Of the four cases, only a missing price with a pending marker justifies the additional browser pass. |
| 087 | P-020 | `L-crawlee-core` · `content/project-applications.json:531-533` | Separate stage and effect identity | R | Stage labels and paths distinguish jobs. Repeated input paths are rejected before crawling. `projects/11/P-020.mjs:35-47` · `projects/11/P-020.mjs:76-83` | Offer each stage twice. Require two distinct stage jobs and at most one final book effect. |
| 088 | P-020 | `L-crawlee-policy` · `content/project-applications.json:536-538` | Share attempts across route changes | P | Routing runs with retries disabled. A global request cap does not track a three-attempt book budget. `projects/11/P-020.mjs:53-60` · `projects/11/P-020.mjs:76-83` · `projects/11/P-020.mjs:95-103` | Two document attempts and one rendering consume all three. Stop on the permanent data error. |

**P-021 to P-025 and P-A to P-E** · 42 pairs · 1 A · 23 R · 18 P

| No. | Project | Lesson and source lines | Operation | Grade | Reference behavior and remaining limit | Distinguishing check |
|---:|---|---|---|:---:|---|---|
| 089 | P-021 | `L-frontier-schedule` · `content/project-applications.json:546-548` | Bound priority bursts | R | Checks urgent dispatch order on staggered arrivals. The all-ready fixture and wait assertion are missing. `projects/21/P-021.mjs:5-9` · `projects/21/P-021.mjs:35-50` | With four urgent jobs ready, start routine work at tick 3 after waiting three ticks. Start urgent four at 4. |
| 090 | P-021 | `L-crawlee-ops` · `content/project-applications.json:551-553` | Reconcile queue and work states | P | Records dispatch and wait time. No reservation or completion state is tracked. `projects/21/P-021.mjs:26-47` | After two departures from five show three waiting, one active, one successful and zero failed. |
| 091 | P-022 | `L-frontier-recovery` · `content/project-applications.json:561-563` | Apply slot and spacing constraints | R | The virtual schedule tests both limits with different durations and gaps. `projects/21/P-022.mjs:5-8` · `projects/21/P-022.mjs:32-47` | Museum starts at 0 and 8, library at 0 and 4. Explain which constraint binds each second start. |
| 092 | P-022 | `L-discovery-protocols` · `content/project-applications.json:566-568` | Merge discovery evidence | P | The model receives prepared page queues. It does not join sitemap and feed observations. `projects/21/P-022.mjs:11-23` · `projects/21/P-022.mjs:40-47` | Keep both discovery witnesses and one reading job per edition. A feed timestamp alone cannot establish change. |
| 093 | P-022 | `L-frontier-discovery` · `content/project-applications.json:571-573` | Separate discovery from admission | P | Invalid page durations are rejected. No ledger records observed links and scope decisions. `projects/21/P-022.mjs:13-23` · `projects/21/P-022.mjs:40-48` | Keep all three observations, including the refused one. Count accepted destinations separately. |
| 094 | P-022 | `L-net-transport` · `content/project-applications.json:576-578` | Decompose transport duration | P | One supplied duration drives each job. No transport stages are modeled. `projects/21/P-022.mjs:25-36` · `projects/21/P-022.mjs:40-48` | Sum sequential costs to 16. Reuse leaves 7 in the hypothetical model. Label both as estimates. |
| 095 | P-022 | `L-node-network` · `content/project-applications.json:581-583` | Release slots on failed reads | P | The simulator uses fixed finish times and input validation. It has no failed response lifecycle. `projects/21/P-022.mjs:17-23` · `projects/21/P-022.mjs:25-36` · `projects/21/P-022.mjs:40-44` | Release the slot after either an early timeout or a truncated body. Publish neither as a page. |
| 096 | P-022 | `L-http-versions` · `content/project-applications.json:586-588` | Separate start rate from stream capacity | R | The single-slot model enforces spacing. No multi-stream comparison runs. `projects/21/P-022.mjs:25-36` · `projects/21/P-022.mjs:40-47` | Keep starts at 0 and 5 for either capacity under the same policy. Claim no negotiated protocol. |
| 097 | P-023 | `L-reliability-recovery` · `content/project-applications.json:596-598` | Replay a sale and detect conflict | R | Checks duplicate effects and a stopped cursor on conflicting deltas. There is no final stock calculation. `projects/21/P-023.mjs:7-10` · `projects/21/P-023.mjs:73-79` · `projects/21/P-023.mjs:91-100` | Apply the three-unit debit for sale ID 4 once. Stock falls from 10 to 7. A changed quantity must leave the conflict unresolved at the cursor. |
| 098 | P-023 | `L-node-lifecycle` · `content/project-applications.json:601-603` | Contrast planned and abrupt stops | R | A single-process exception exercises ledger recovery. The runner tests no graceful drain or forced process loss. `projects/21/P-023.mjs:61-79` | Block new intake on a planned stop. On abrupt exit recover the recorded effect without cleanup. |
| 099 | P-024 | `L-data-incremental` · `content/project-applications.json:611-613` | Diff only complete snapshots | R | Checks incomplete and invalid batches, a change to zero and later removals. The requested before-values differ. `projects/21/P-024.mjs:4-10` · `projects/21/P-024.mjs:47-59` | Ignore the partial batch. Then report A moving from 2 to 1 and B removed from zero. |
| 100 | P-024 | `L-http-cache` · `content/project-applications.json:616-618` | Separate 304 from empty success | R | A complete empty batch removes prior items. There is no HTTP validator or 304 branch. `projects/21/P-024.mjs:15-22` · `projects/21/P-024.mjs:55-59` | Reuse the matching stored representation on 304. Only a validated empty 200 can remove all items. |
| 101 | P-025 | `L-documents-formats` · `content/project-applications.json:626-628` | Classify type and read failures | R | Checks matching and mislabeled receipt bytes. Inputs are already buffered, so an independent read error is absent. `projects/21/P-025.mjs:5-22` · `projects/21/P-025.mjs:51-62` | Only the valid receipt reaches accounting. Give distinct minimal reasons for mismatch and unreadable input without inventing zero. |
| 102 | P-A | `L-http-tests` · `content/project-applications.json:636-638` | Reject a missing currency unit | R | Checks unsupported currency and changed layout. Removing the shop unit fails the markup pattern before currency validation. `projects/21/P-A.mjs:13-25` · `projects/21/P-A.mjs:54-64` | At an unchanged amount accept the first reading and flag the missing unit on the second. Preserve the baseline. |
| 103 | P-A | `L-pw-debug` · `content/project-applications.json:641-643` | Distinguish a missing source from a broken selector | P | The adapter matches a supplied span. No browser or response timeline runs. `projects/21/P-A.mjs:13-23` · `projects/21/P-A.mjs:54-64` | For one offer and generation compare response time, readiness and match count. A returned but unmatched price points to display extraction. |
| 104 | P-A | `L-data-pipeline` · `content/project-applications.json:646-648` | Keep independent source freshness | R | Tests seller-specific histories with invalid shop rows. No freshness report covers the opposite failure. `projects/21/P-A.mjs:7-11` · `projects/21/P-A.mjs:41-60` | With a broken cooperative feed retain each last good time. Label the stale side before comparing prices. |
| 105 | P-A | `L-ops-recovery` · `content/project-applications.json:651-653` | Recover a price-history publication | P | P-A builds in-memory changes. The separate integrated suite checks durable replay and writer exits without testing P-A alerts. `projects/21/P-A.mjs:28-51` · `tests/integrated-project.test.mjs:119-131` · `projects/21/P-A.mjs:54-64` | Stop before the switch. Expose only a complete view on rollback or completion. Replaying adds no change or alert. |
| 106 | P-A | `L-entity-resolution` · `content/project-applications.json:656-658` | Match pack identity despite name changes | P | Source and SKU drive history. No name, weight or packaging comparison runs. `projects/21/P-A.mjs:4-11` · `projects/21/P-A.mjs:41-49` · `projects/21/P-A.mjs:54-64` | Keep 250 g and 500 g separate. Join the renamed 250 g pack only with matching ID, weight and unit evidence. |
| 107 | P-A | `L-structured-data` · `content/project-applications.json:661-663` | Reconcile card and structured offer | R | Equivalent currency values are tested across days. No simultaneous evidence conflict is classified. `projects/21/P-A.mjs:22-25` · `projects/21/P-A.mjs:54-64` | 45,000 toman agrees with 450,000 rials. Treat 440,000 as a conflict without inferring a price drop. |
| 108 | P-B | `L-documents-change` · `content/project-applications.json:671-673` | Migrate a renamed title field | P | Fixed adapters use one title mapping. A newer title is tested without a schema rename. `projects/21/P-B.mjs:15-28` · `projects/21/P-B.mjs:64-75` | Keep the DOI and both field locations. Compare searchable counts before and after the mapping fix without inferring deletion. |
| 109 | P-B | `L-data-pipeline` · `content/project-applications.json:676-678` | Retain undated observations | R | Valid reports merge under one DOI. A date rejection retains only row and reason outside the observation list. `projects/21/P-B.mjs:48-60` · `projects/21/P-B.mjs:64-70` | Produce one searchable paper and three traceable witnesses. The undated witness cannot become latest by arrival order. |
| 110 | P-B | `L-ops-recovery` · `content/project-applications.json:681-683` | Resume index construction | P | The index is built afresh in memory. No two-source checkpoint supports partial recovery. `projects/21/P-B.mjs:38-61` · `projects/21/P-B.mjs:64-75` | Resume after source two of five. Match exact IDs, observation counts and selected timestamps to a clean build. |
| 111 | P-B | `L-graphql-pages` · `content/project-applications.json:686-688` | Preserve partial GraphQL errors | P | The API adapter parses flat paper data. There is no GraphQL error-path or continuation handler. `projects/21/P-B.mjs:15-20` · `projects/21/P-B.mjs:38-51` · `projects/21/P-B.mjs:64-75` | Attach the title fault to its observation and stop as incomplete on the repeated cursor. |
| 112 | P-B | `L-web-archives` · `content/project-applications.json:691-693` | Separate publication and archival capture | P | The DOI index retains original and normalized times for one date per witness. Capture and publication time have no separate roles. `projects/21/P-B.mjs:48-61` · `projects/21/P-B.mjs:64-70` | Keep one work with its publication date and two separately identified, dated captures. |
| 113 | P-B | `L-documents-formats` · `content/project-applications.json:696-698` | Check feed title cardinality | R | Single-item patterns require one title. Acceptance has no duplicate or missing feed title with a matching file witness. `projects/21/P-B.mjs:20-28` · `projects/21/P-B.mjs:64-75` | Reject both feed shapes with entry locations. Any title from the file keeps its own provenance. |
| 114 | P-B | `L-documents-text` · `content/project-applications.json:701-703` | Compare offset timestamps across years | R | Checks equal instants, an older revision and an absent zone. No test compares these New Year observations. `projects/21/P-B.mjs:31-36` · `projects/21/P-B.mjs:64-75` | The first instant is 20:45 UTC on 31 December 2024, 15 minutes earlier. Leave the unzoned value unranked. |
| 115 | P-C | `L-distributed-guarantees` · `content/project-applications.json:711-713` | Reason about a missing acknowledgment | R | Checks loss after an in-memory effect and recognition on replay. No indistinguishable pre-delivery history is tested. `projects/21/P-C.mjs:63-79` · `projects/21/P-C.mjs:89-93` | Construct the same sender observation with zero or one effect. Check the receipt before treating retry as safe. |
| 116 | P-C | `L-distributed-lease` · `content/project-applications.json:716-718` | Fence a stale writer | R | Checks expired leases and a replacement even with the same worker name. No shared atomic store is exercised. `projects/21/P-C.mjs:39-54` · `projects/21/P-C.mjs:112-120` | In the proposed timeline grant generation two at tick 5. Reject generation one’s write at 6 without altering the effect. |
| 117 | P-C | `L-distributed-effects` · `content/project-applications.json:721-723` | Key effects by document revision | R | The broker collapses matching job IDs and rejects changed page counts. A revision key is missing. `projects/21/P-C.mjs:10-20` · `projects/21/P-C.mjs:89-98` · `projects/21/P-C.mjs:121-121` | Two editions plus one repeat yield three deliveries and two effects. Retain separate message, effect and progress identifiers. |
| 118 | P-C | `L-distributed-failure` · `content/project-applications.json:726-728` | Limit replay of a corrected job | R | Checks two successful jobs and permanent rejection. No operation returns a corrected item from the dead-letter queue. `projects/21/P-C.mjs:22-30` · `projects/21/P-C.mjs:89-98` | Finish both healthy jobs. Allow one reviewed correction only after checking revision and prior receipt. |
| 119 | P-C | `L-node-workers` · `content/project-applications.json:731-733` | Compare actual worker execution | P | Worker names drive synchronous calls on one object. No parallel transformation is timed. `projects/21/P-C.mjs:70-87` · `projects/21/P-C.mjs:89-98` | Match index contents, input ownership and acknowledgments before comparing elapsed time including startup and transfer. |
| 120 | P-D | `L-documents-change` · `content/project-applications.json:741-743` | Bind resume to the same revision | R | Checks a valid resume, a change of document type and a corrupt prefix. Equal-length replacement under the same name is untested. `projects/21/P-D.mjs:38-44` · `projects/21/P-D.mjs:67-73` · `projects/21/P-D.mjs:96-106` | Resume the proven revision only. Refuse a changed or unverified version even when name and length match. |
| 121 | P-D | `L-ops-recovery` · `content/project-applications.json:746-748` | Calculate trusted and uncommitted bytes | R | A real file resumes at byte 32 with a different tail and document length. The proposed arithmetic is separate. `projects/21/P-D.mjs:38-52` · `projects/21/P-D.mjs:63-81` · `projects/21/P-D.mjs:80-81` | For total 70 and draft 37 trust 32 bytes, discard five and acquire 38 from the trusted boundary. |
| 122 | P-D | `L-document-ocr` · `content/project-applications.json:751-753` | Score OCR and field ownership separately | P | The default PDF test checks a manifest title. Optional text extraction compares reading order. Neither scores OCR. `projects/21/document-reading.mjs:18-35` · `projects/21/P-D.mjs:80-89` | Two correct numbers under swapped headings can have perfect character accuracy and zero of two correct links. |
| 123 | P-D | `L-web-archives` · `content/project-applications.json:756-758` | Choose an archive replay baseline | P | A transfer receipt governs one local file. No archive catalog selects among dated captures. `projects/21/P-D.mjs:26-44` · `projects/21/P-D.mjs:95-101` | Replay the older complete capture with its date. Mark the newer one incomplete with a reason and leave current status unresolved. |
| 124 | P-D | `L-documents-formats` · `content/project-applications.json:761-763` | Compare body and metadata titles | A | Word XML checks both sources, disagreement and unavailable fields. Default PDF reading stops at the manifest. Real PDF text is optional. `projects/21/P-D.mjs:80-89` · `projects/21/document-reading.mjs:18-35` · `projects/21/document-samples.mjs:45-67` | Keep Station log and Field notes with distinct origins and a review decision. Missing metadata requires a different status. |
| 125 | P-D | `L-documents-text` · `content/project-applications.json:766-768` | Separate search normalization from originals | P | The reader compares titles and raw file integrity. It builds no normalized search index. `projects/21/P-D.mjs:54-60` · `projects/21/P-D.mjs:80-89` | Precomposed and decomposed accented titles share an NFC key. Preserve both raw sequences and separate file identities. |
| 126 | P-E | `L-capstone` · `content/project-applications.json:776-778` | Preserve bike counts through migration | R | Checks conversion, rejection and retention. The old rail count is zero, and the second rejection follows promotion. `projects/21/P-E.mjs:5-19` · `projects/21/P-E.mjs:73-81` | Both valid versions show five bikes out of twelve. Intervening rejections preserve the count while the valid view ages. |
| 127 | P-E | `L-ops-observe` · `content/project-applications.json:781-783` | Test the exact freshness boundary | R | Checks five and six minutes. Integer-minute inputs cannot express the next second. `projects/21/P-E.mjs:32-35` · `projects/21/P-E.mjs:68-70` · `projects/21/P-E.mjs:73-87` | At age 300 seconds stay current. At 301 alert despite an intervening invalid retrieval. |
| 128 | P-E | `L-ops-deploy` · `content/project-applications.json:786-788` | Prove rollback compatibility | R | One adapter handles two versions and the model rejects a version downgrade. Separate program revisions are untested. `projects/21/P-E.mjs:21-29` · `projects/21/P-E.mjs:73-87` | Both readers agree on old data. The old reader must reject incompatible new data. Roll back program and data together. |
| 129 | P-E | `L-ops-performance` · `content/project-applications.json:791-793` | Calculate stage-specific throughput | P | Checks valid row counts. Optional timing covers two demos without these three stage rates. `projects/21/P-E.mjs:62-70` · `projects/21/lab.mjs:20-41` · `projects/21/P-E.mjs:73-81` | Report 4 received, 3.5 valid and 3 published per second. Investigate validation loss and publication lag independently. |
| 130 | P-E | `L-security-secrets` · `content/project-applications.json:796-798` | Check configuration before publishing | P | Checks the station registry and bounds batch sizes. No required private setting or startup disclosure rule is exercised. `projects/21/P-E.mjs:32-45` · `projects/21/P-E.mjs:80-89` | Record version and permitted batch size only. A required missing setting stops publication without exposing its value. |
