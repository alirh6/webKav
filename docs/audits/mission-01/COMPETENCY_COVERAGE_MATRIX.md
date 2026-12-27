# Web extraction competency coverage matrix

Mission 01 · 26 December 2026 · `1b32393e3466e9d3f9b3f55e18de72795e871631`

[Summary](#what-the-map-shows) · [A · Foundations](#a--problem-framing-web-foundations-and-observation) · [B · Language](#b--essential-programming-and-runtime-decisions) · [C · HTTP](#c--http-acquisition-and-apis) · [D · Data](#d--parsing-modeling-quality-and-persistence) · [E · Browser](#e--browser-automation-and-investigation) · [F · Crawling](#f--crawl-design-frameworks-and-measurable-discovery) · [G · Sources](#g--specialized-sources-documents-search-and-feeds) · [H · Operations](#h--reliability-distributed-work-and-operation) · [I · Practice](#i--testing-policy-security-and-professional-independence) · [419 concept records](#trace-from-concept-to-evidence)

## How to use this map

The unit of analysis is **a decision or operation a professional must be able to perform**. Start with a permitted purpose and an observation unit. Choose and bound a source, extract and reconcile evidence, operate through change, then give another engineer the means to reproduce or challenge the result. The map deliberately splits responsibilities that share a lesson and joins lessons that contribute to a single operation. It includes needs beyond the catalog, for example search coverage, browser popups, cost allocation, and independent release handoff. It is an occupational analysis for this academy, with no claim to cover every industry specialty.

Every row distinguishes evidence available now from the last column's **proposed acceptance condition**. All implementation tasks use approved local or synthetic material. Official documentation is permitted and should be used. An exit requires the learner's own work plus the level-specific evidence below. A demonstration with an answer available cannot establish that outcome. The [language scope](JAVASCRIPT_TYPESCRIPT_SCOPE.md) further separates 66 language decisions. They overlap this map and are not additive.

- **W** means a working demonstration at the stated boundary, observed in a current run or in a tested supporting project. **G** means guided or model coverage, including worked decisions on supplied traces. **P** means the ability is partly addressed, with an important missing or inconsistent element. **N** means no dedicated treatment of the indicated operation was established in the reviewed corpus. For N a nearby unit supplies context only. No code is an award of learner mastery.
- The number immediately following a coverage code is the **proposed exit depth**. 3 requires independent use, tests and a limitation. 4 adds changed input, diagnosis and trade-off evidence. 5 requires design, defense and independent review. For policy decisions use observable actions and a reasoned record. Compare the current target for each concept in the trace below. Where different, keep existing higher obligations pending review.
- **Evidence** gives the Reader number and unique concept suffix, e.g. `037.461`. The trace at the end resolves these keys to exact body, plan, drill, worksheet, exercise and assessment spans, current level and project assignments. The [lesson audit](LESSON_BY_LESSON_AUDIT.md) adds clinics, step and project-application lines. Coverage judgments incorporate the actual scope and mismatches, even when all structural joins pass.
- **Entry or gap** gives the prerequisite that must be explicit, or the specific bridge still needed. A bare skill is an existing or required entry check. Text beginning with “Add” denotes preparation that the cited path does not adequately establish for the operation. **Practice** identifies a present task, model, exercise or limitation. A nearest exercise does not imply a dedicated one.
- **Project check** describes what the named demonstration validates, what is confined to a brief or what remains absent. Project and lab IDs resolve to the code, acceptance assertions and test spans in [projects and labs](PROJECTS_AND_LABS_AUDIT.md). **IP** denotes the additional integrated price project. “None” means no direct project validation of that operation was identified. Even a real check is on supplied work.
- **Final** means the F-001 rehearsal, not certified assessment. **Linked** names an explicit concept on the sheet, possibly overbroad. **Use** identifies an incidental demand, possible implementation choice or supporting prompt without a separate linked score for that operation. **None** means no specific final proof was found. Generic defense, project exposure and self-logging earn no automatic coverage. The area and line key below is authoritative. Do not read “Linked” as proof of an adequate test. The [assessment audit](ASSESSMENT_AND_MASTERY_AUDIT.md) evaluates sufficiency and the independent alternative.

### Final evidence key

| Area | Exact source | Scope limit |
|---|---|---|
| Permit | `fixtures/assessment/final-v1/worksheet.json:25-51` | Authority and rate. No comprehensive real policy ruling. |
| Design | `fixtures/assessment/final-v1/worksheet.json:52-87` | Schema, lineage and context. A justified direct client can leave independent browser engineering untested. |
| Data | `fixtures/assessment/final-v1/worksheet.json:88-132` | Drift, paging, PDF and RSS/Atom. Checking media type, length and digest and reading one RSS example cannot verify document text extraction or Atom processing. |
| Transfer | `fixtures/assessment/final-v1/worksheet.json:133-150` | Failure injection. The published perturbations disclose the exercise. |
| Resilience | `fixtures/assessment/final-v1/worksheet.json:151-195` | Idempotency, checkpoint, recovery and shutdown. Needs a separate execution review. |
| Safety | `fixtures/assessment/final-v1/worksheet.json:196-222` | Input validation and privacy. |
| Operations | `fixtures/assessment/final-v1/worksheet.json:223-249` | Metrics and performance testing. No universal performance threshold. |
| Defense | `fixtures/assessment/final-v1/worksheet.json:250-285` | Operating documentation, guarantees and capstone. Two L5 targets can clear the rehearsal at L4. |

Task references for the narrower **Use** entries are `fixtures/assessment/final-v1/brief.md:11-17` for permission and budgets, `fixtures/assessment/final-v1/brief.md:21-33` for acquisition, `fixtures/assessment/final-v1/brief.md:35-76` for correctness and `fixtures/assessment/final-v1/brief.md:78-88` for engineering, changed inputs and defense. The 21 explicit links are checked against the assessment ID, target and source concept in the trace. See [M04–M07](EVIDENCE_AND_UNCERTAINTY_REGISTER.md) for prerequisite, version and runtime checks.

## What the map shows

The **226 operations** below draw on 548 associations with all 419 concepts across 108 lessons. A key may serve more than one operation and an operation may need multiple keys. All 21 unique F-001 concepts appear on at least one Linked row. The 22 Linked rows are a many-to-many crosswalk. They are neither 22 assessment items nor a measured pass rate.

The practical bottleneck is proving the whole decision under change. A working bounded example may be paired with no independent test, a model may be entirely appropriate for a first explanation, and a production requirement may still need a separate practicum. Read across a row before drawing any conclusion about adequacy.

| Domain | Rows | W | G | P | N | Linked | Use | None |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A · Problem framing, web foundations and observation | 21 | 10 | 10 | 1 | 0 | 0 | 14 | 7 |
| B · Essential programming and runtime decisions | 30 | 25 | 1 | 4 | 0 | 0 | 20 | 10 |
| C · HTTP acquisition and APIs | 28 | 16 | 8 | 4 | 0 | 2 | 16 | 10 |
| D · Parsing, modeling, quality and persistence | 27 | 21 | 1 | 5 | 0 | 4 | 20 | 3 |
| E · Browser automation and investigation | 24 | 13 | 1 | 10 | 0 | 1 | 10 | 13 |
| F · Crawl design, frameworks and measurable discovery | 22 | 12 | 2 | 8 | 0 | 0 | 8 | 14 |
| G · Specialized sources, documents, search and feeds | 21 | 6 | 1 | 14 | 0 | 2 | 4 | 15 |
| H · Reliability, distributed work and operation | 29 | 9 | 12 | 8 | 0 | 8 | 16 | 5 |
| I · Testing, policy, security and professional independence | 24 | 9 | 6 | 8 | 1 | 5 | 15 | 4 |
| **Total** | 226 | 121 | 42 | 62 | 1 | 22 | 123 | 81 |

### Decisions supported by the map

1. Start with A01–A06 and a tiny local observation. Admit the novice to a second unfamiliar card only when they can identify the unit, evidence, uncertainty and stopping point unaided. Pair B01–B11 with the first runnable transformations.
2. Rejoin B20–B24 and B30 to C04, C19 and D12. Require an executable typed pipeline that handles a delayed invalid record, a canceled read and a second run. Preserve the separate JavaScript reasoning exercises.
3. Treat the browser, crawler and specialized sources as distinct performance tests. Require original artifacts for E08, F08, G02, G07 and G10 plus a defended decision to use or decline OCR. Keep the independent search and coverage problem in G19–G20.
4. Include a real durable two-worker run for H13–H18, a measured capacity decision for H23–H25 and an uninvolved operator for H28–H29. Mark small-process evidence as local only.
5. Require I09–I24 evidence throughout. A safety violation blocks progression. A new problem, private evaluation, technical review and an observed defense must support the final claim. See the [proposed architecture](PROPOSED_FINAL_CURRICULUM_ARCHITECTURE.md) for where the checkpoints belong.

## A · Problem framing, web foundations and observation

| ID and operation | Evidence | Coverage, exit and quality | Entry or gap | Practice | Project check | Final | Proposed acceptance |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **A01** Observation unit and use case | [001.319](#001--l-orientation), [001.321](#001--l-orientation), [001.328](#001--l-orientation) | **G3** · Offers versus products are concrete | Read table and unit | Rebuild seller ledger | P-001 scopes a card | Use · station per round | Preserve two offers for one product and one unknown |
| **A02** Scraping, crawling and indexing | [001.320](#001--l-orientation), [001.323](#001--l-orientation) | **G3** · Data flow separated on paper | Record identity | Classify capture and discovery | P-010 traverses only | None | Trace one input through fetch, discovery and index with distinct outputs |
| **A03** Authorized source selection | [001.322](#001--l-orientation), [001.324](#001--l-orientation), [001.325](#001--l-orientation) | **G4** · Evidence before tool choice | Purpose and field policy | Compare local response and display | P-015 reads a routed render | Use · choose source | Choose a permitted route and justify the cheaper equivalent |
| **A04** Lifecycle and production readiness | [001.326](#001--l-orientation), [001.327](#001--l-orientation) | **G4** · Prototype boundaries explicit | Failure and change vocabulary | Scope a second delivery | P-E in memory | Use · defense | State owner, release, failure and restore evidence for two revisions |
| **A05** Browser, origin, service and document | [003.01](#003--l-web-evidence), [035.449](#035--l-http-message), [050.494](#050--l-browser-origin) | **W3** · Shelf separates views and bytes | Read IDs and times | Observe B in two views (`scripts/test-reader.mjs:395-410`) | P-015 checks DOM against fixture | Use · page evidence | Reconcile one action, reply and DOM node by key |
| **A06** Request/response lifecycle | [032.431](#032--l-node-network), [032.432](#032--l-node-network), [035.449](#035--l-http-message) | **W4** · Constructed and actual exchanges | Request versus connection | Local four-response diagnosis | P-004 status and MIME | Use · collection | Locate the first failure over connect, response, body and parse |
| **A07** URI components and URL resolution | [037.460](#037--l-http-url), [076.617](#076--l-frontier-scope) | **W3** · Structured base and path reasoning | Scoping a reference | Resolve encoded path against base | P-003 relative links | Use · endpoint scope | Separate authority, path, query and fragment and preserve encoded slash |
| **A08** Queries, escaping and repeated parameters | [037.461](#037--l-http-url), [045.01](#045--l-api-contracts) | **W3** · Ordered keys and opaque tokens | String and byte encoding | Edit one repeated value | P-012 source-specific keys | Use · cursor | Round-trip plus, equals, duplicate and empty parameters without losing order |
| **A09** DNS and name resolution | [034.442](#034--l-net-transport) | **G3** · A and AAAA evidence kept separate | Name versus address | Classify recorded replies | P-022 no resolver | None | Explain a missing family, failed lookup and stale observation on a new trace |
| **A10** IP addresses and endpoint identity | [034.443](#034--l-net-transport), [092.704](#092--l-security-network), [092.705](#092--l-security-network) | **G4** · Text and policy differ | Byte groups and allowed origins | Normalize a supplied address list | P-012 URL scope only | Use · permitted origins | Match equivalent representations and stop when the approved endpoint is uncertain |
| **A11** TCP and byte streams | [034.444](#034--l-net-transport), [032.431](#032--l-node-network) | **W3** · Local socket and chunk separation | Buffer versus message | Reassemble bounded records | P-004 hides chunks | None | Recover split records and refuse an incomplete final unit |
| **A12** TLS and service trust | [034.445](#034--l-net-transport) | **G4** · Certificate-time decisions modeled | Validity period and issuer | Evaluate supplied trust results | None · local HTTP | None | Stop on expired or unconfirmed trust and identify the unresolved stage |
| **A13** HTTP versions and multiplexing | [036.446](#036--l-http-versions), [036.447](#036--l-http-versions), [036.448](#036--l-http-versions) | **G3** · Stream identity and limits of advertisements | Connection and request IDs | Replay two connections and interrupted stream | P-022 no protocol negotiation | None | Attribute an interim response and repeated stream ID without inferring protocol from speed |
| **A14** HTML anatomy and content ownership | [047.01](#047--l-html-basics), [048.484](#048--l-dom-parsing) | **W3** · Parsed element and source text compared | Basic string, attribute, nesting | Mark up a local record | P-001 card scope | Use · catalog | Reject a matching element outside its owning record |
| **A15** DOM tree and parser repair | [048.485](#048--l-dom-parsing), [054.521](#054--l-cheerio-quality), [054.522](#054--l-cheerio-quality) | **W4** · Malformed input can change structure | HTML nesting | HTML-003 recovery | P-002 constrained table | Use · two layouts | Explain one parser repair and its effect on cardinality |
| **A16** CSS selectors and specificity of scope | [048.486](#048--l-dom-parsing), [052.514](#052--l-cheerio-select) | **W3** · Two live selector surfaces differ in grammar | Parent, child, descendant | Workshop and wrapper switch | P-001 title/price | Use · catalog | Distinguish invalid, disabled, no match and ambiguous on changed markup |
| **A17** XPath when CSS is insufficient | [048.487](#048--l-dom-parsing) | **P3** · Prose and manual tasks, registered parser examples use Cheerio | Add evaluation context and result type | Manual path exercise | None directly | None | Evaluate a scoped expression locally and compare owner IDs against CSS |
| **A18** Browser processes, CSSOM and JS execution | [049.488](#049--l-browser-render), [049.489](#049--l-browser-render), [049.490](#049--l-browser-render), [049.491](#049--l-browser-render) | **G3** · Models separate display from source | Add a measured observation | Explain a supplied rendering sequence | P-015 observes effect only | None | Distinguish network, script and renderer events on a recorded timeline |
| **A19** Rendering, layout, paint and visibility | [049.492](#049--l-browser-render), [049.493](#049--l-browser-render) | **G4** · Pipeline vocabulary, no full engine timing proof | DOM changes and style | Compare display evidence | P-015 readiness only | Use · visual state | Show one stable data value and a later visual update with a browser trace |
| **A20** Server, client and mixed content | [051.507](#051--l-browser-state), [051.508](#051--l-browser-state), [052.512](#052--l-cheerio-select), [052.513](#052--l-cheerio-select) | **W4** · Local response differs from display | Correlate IDs and actions | Shelf and rooms comparison | P-015 real engine | Use · states | Choose between source, data reply and browser with equivalent records and cost |
| **A21** Time domains and timestamps | [040.01](#040--l-time-basics), [104.784](#104--l-documents-text) | **W4** · Wall and elapsed time treated separately | Units and offset arithmetic | Budget and clock exercises | P-E minute precision only | Use · retry timing | Handle clock change and ambiguous local time without a negative delay |

## B · Essential programming and runtime decisions

| ID and operation | Evidence | Coverage, exit and quality | Entry or gap | Practice | Project check | Final | Proposed acceptance |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **B01** Local files, editor and execution | [004.01](#004--l-workbench) | **W3** · Concrete Windows run and repair | Basic folder and keyboard access | Create and rerun a Persian report | P-001 setup assumed | Use · local launch | Repair wrong directory and syntax without guided steps |
| **B02** Reproducible local changes | [005.01](#005--l-local-versions) | **G3** · Working, selected and recorded states separated | Safe disposable folder | Reconstruct a change by revision | P-009 brief | Use · reproducibility | Recreate two versions and identify unrecorded work safely |
| **B03** Values, operators and safe conversion | [006.336](#006--l-js-values), [006.337](#006--l-js-values), [006.338](#006--l-js-values), [006.339](#006--l-js-values), [006.340](#006--l-js-values) | **W3** · Zero, mutation and coercion exposed | Read one named field | Predict and repair a price | P-001 numeric output | Use · zero | Keep zero, missing, blank and unsafe number distinct |
| **B04** Flow control and termination | [007.01](#007--l-js-control-flow) | **W3** · Bounded loops and early exits | Boolean and index | Trace accepted and skipped entries | P-010 bounded traversal | Use · stop rules | Prove a finite bound and reject a stalled loop |
| **B05** Functions, scope and stack | [008.341](#008--l-js-functions), [008.342](#008--l-js-functions), [008.343](#008--l-js-functions), [008.344](#008--l-js-functions), [008.345](#008--l-js-functions) | **W3** · Closures made observable | Variable lifetime | Independent counters and stack trace | P-005 brief | None | Trace a retained value, repair cross-run leakage and explain call order |
| **B06** Object identity and property lookup | [009.346](#009--l-js-objects), [009.347](#009--l-js-objects), [009.348](#009--l-js-objects), [009.349](#009--l-js-objects), [009.350](#009--l-js-objects) | **W3** · Useful ownership and prototype distinctions | Functions and references | Inspect own fields and copies | P-002 mutation brief | Use · record shape | Show why inherited defaults or shared nested objects corrupt evidence |
| **B07** Array transformations and source ordinals | [010.01](#010--l-js-records) | **W3** · Transformation explained, lineage must survive | Loops and rows | Filter and aggregate cards | P-007 reimport loses ordinal | Use · provenance | Remove a bad row and prove the next row keeps its source line |
| **B08** Collections and equality | [011.01](#011--l-js-collections) | **W3** · Set membership versus object identity | String IDs and key composition | Compare two equivalent cards | P-010 visited keys | Use · duplicate policy | Prove duplicate and conflict logic under reversed arrival |
| **B09** Text parsing and regular expressions | [012.01](#012--l-js-text) | **W3** · Anchors, digits and state practiced | Character versus number | Retest the same pattern | P-006 mixed-group policy differs | Use · numeral parsing | Match only the declared grammar and keep rejected text attributable |
| **B10** Modules and error causes | [013.351](#013--l-js-modules), [013.352](#013--l-js-modules) | **W3** · Three roles and row failures separated | Files, import and throw | Repair a multi-file report | P-009 internal functions only | Use · engineering | Package a separate parser and retain the original cause across the boundary |
| **B11** JSON syntax and representation loss | [014.01](#014--l-js-json) | **W3** · Large values and malformed input | Strings and missing fields | Serialize then parse an ID | P-004 status and schema | Use · data | Reject a syntactically valid out-of-range measurement after parsing |
| **B12** Dependency and package management | [015.433](#015--l-node-packages), [015.434](#015--l-node-packages) | **P3** · Manifest and lock taught, incidental dependency in 056 | Add direct versus transitive runtime check | Compare declared and installed roles | P-009 packaging brief | Use · reproduction | Run the required path in a prepared folder without an undeclared import |
| **B13** Iterators and generators | [016.353](#016--l-js-iteration) | **W3** · Good lazy consumption example | Termination and finally | End early and count reads | P-005 reference eager | None | Stop before page two, release resources and show no upstream read |
| **B14** Memory, GC and retained resources | [017.354](#017--l-js-runtime), [017.355](#017--l-js-runtime), [017.356](#017--l-js-runtime), [017.357](#017--l-js-runtime) | **W4** · Retention and listeners observable | Aliasing and callbacks | Find an unintended owner | P-017 reconstruction brief | Use · resource account | Compare bounded and retaining runs with equal accepted data |
| **B15** Callbacks, promises, chaining and async/await | [018.363](#018--l-async-promise), [018.364](#018--l-async-promise), [018.365](#018--l-async-promise), [018.366](#018--l-async-promise) | **W3** · Settlement versus mutation is practical | Functions and delayed calls | Ignore updates after terminal callback | P-010 application prompt | Use · service calls | Propagate a real rejection once and prevent a late write |
| **B16** Combining asynchronous results | [019.367](#019--l-async-composition), [019.368](#019--l-async-composition), [019.369](#019--l-async-composition), [019.370](#019--l-async-composition) | **W3** · Ordering and outcome choices explicit | Promise state | Reverse two completions | P-010 brief | None | Defend the aggregate policy for one failed and one slow job |
| **B17** Event loop, microtasks and propagated errors | [020.371](#020--l-async-order), [020.372](#020--l-async-order), [020.373](#020--l-async-order), [028.419](#028--l-node-runtime) | **W4** · Ordering examples bounded to runtime | Synchronous stack and timers | Predict trace after rejection | P-011 timing prompt | None | Separate guaranteed precedence from environment-sensitive scheduling |
| **B18** Cancellation and shared deadlines | [021.374](#021--l-async-cancel), [021.375](#021--l-async-cancel), [021.376](#021--l-async-cancel) | **W4** · Signals, timers and cleanup visible | Who owns unfinished work | FAULT-001 logical deadline | P-011 simulated deadlines | Use · budget | Cancel during read and backoff with no late commit or timer |
| **B19** Concurrency, parallelism and backpressure | [022.377](#022--l-async-budget), [022.378](#022--l-async-budget), [022.379](#022--l-async-budget), [022.380](#022--l-async-budget), [022.381](#022--l-async-budget) | **W4** · Bounded work illustrated | Queue, elapsed time and CPU | Vary sink and in-flight cap | P-022 modeled schedule | Use · in-flight ceiling | Show bounded memory under a slow sink and explain CPU versus I/O |
| **B20** Structural TypeScript and narrowing | [023.387](#023--l-ts-foundation), [023.388](#023--l-ts-foundation), [023.389](#023--l-ts-foundation), [023.390](#023--l-ts-foundation), [023.391](#023--l-ts-foundation) | **W3** · Aliases and structural compatibility taught | Add interface reading | Type a valid or rejected result | P-004 prompt only | None | Implement an interface and reject invalid access before narrowing |
| **B21** Generics and derived types | [024.392](#024--l-ts-generics), [024.393](#024--l-ts-generics), [024.394](#024--l-ts-generics), [024.395](#024--l-ts-generics), [024.396](#024--l-ts-generics) | **W3** · Derivations work, limited domain need | Object keys, inference | Typed field projection | P-006 JS reference | None | Preserve exact key and value types across two source shapes |
| **B22** Guard and result design | [025.397](#025--l-ts-boundary), [025.398](#025--l-ts-boundary), [025.399](#025--l-ts-boundary), [025.400](#025--l-ts-boundary), [025.401](#025--l-ts-boundary), [025.402](#025--l-ts-boundary), [025.403](#025--l-ts-boundary) | **P3** · Valid guard can precede overflow, M07b | Add post-conversion bounds | Test unit conversion and aliases | P-006 input checks | Use · validate | Handle the overflow case and exhaust all rejection states |
| **B23** Compiler, modules and declaration contracts | [026.404](#026--l-ts-toolchain), [026.405](#026--l-ts-toolchain), [026.406](#026--l-ts-toolchain), [026.407](#026--l-ts-toolchain), [026.408](#026--l-ts-toolchain) | **P4** · Standalone TS passes, multi-file transfer open | Add effective ESM and CJS setup | Read strict diagnostics | P-009 JS reference | None | Compile, inspect declarations, run and reproduce a resolution failure |
| **B24** Static versus runtime validation | [027.409](#027--l-ts-validation), [027.410](#027--l-ts-validation) | **W4** · Zod and malformed values demonstrated | Unknown and business rules | Add a required field to a batch | P-006 numeric guard | Use · reject data | Reject malformed syntax, out-of-policy shapes and a bad aggregate separately |
| **B25** Node architecture and module lifetime | [028.416](#028--l-node-runtime), [028.417](#028--l-node-runtime), [028.418](#028--l-node-runtime), [028.420](#028--l-node-runtime), [028.421](#028--l-node-runtime) | **W4** · CPU work delaying I/O is observable | Event loop and module state | Analyze a stalled local read | P-013 application only | None | Measure delayed completion and justify the selected boundary |
| **B26** Files, streams and buffers | [029.422](#029--l-node-io), [029.423](#029--l-node-io), [029.424](#029--l-node-io) | **W4** · Actual incremental decoding and slow sink | Byte, text and ownership | Split one Persian character | P-007 format checks, IP storage | Use · file bytes | Recover all split positions and reject a truncated or oversized unit |
| **B27** Subprocesses and worker threads | [030.425](#030--l-node-workers), [030.426](#030--l-node-workers) | **W4** · Real local child and worker exercises | Message ownership and exit status | Diagnose missing worker output | IP writer, P-C simulated | None | Recover from early exit and distinguish CPU parallelism from service replication |
| **B28** Node lifecycle, configuration and signals | [031.427](#031--l-node-lifecycle), [031.428](#031--l-node-lifecycle), [031.429](#031--l-node-lifecycle), [031.430](#031--l-node-lifecycle) | **W4** · Explicit configuration and shutdown work | Pending I/O and cleanup | Stop during a delayed write | P-023 exception, IP process | Use · shutdown | Drain or stop within budget and restart from verified state |
| **B29** Debugger, CPU and heap profiles | [033.435](#033--l-node-debug), [033.436](#033--l-node-debug) | **W4** · Real inspector sampling and ownership reasoning | Stack and live references | Localize a hot path | P-017 observation prompt | Use · measurements | Identify the responsible stage with matched outputs and explicit sampling limits |
| **B30** End-to-end typed asynchronous pipeline | [014.01](#014--l-js-json), [027.409](#027--l-ts-validation), [063.554](#063--l-http-tests) | **P4** · TS and asynchronous reference paths remain separate | Add typed async adapter across files | Separate snippets and tasks | P-009 and IP are MJS | None · no TS gate | Submit a strict TS local extractor with delayed read, rejection and clean rerun |

## C · HTTP acquisition and APIs

| ID and operation | Evidence | Coverage, exit and quality | Entry or gap | Practice | Project check | Final | Proposed acceptance |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **C01** Methods and operation semantics | [035.450](#035--l-http-message), [043.475](#043--l-http-body) | **G4** · Method and body assumptions challenged | Read a request line | Classify method/content cards | P-004 GET subset | Use · GET only | Distinguish safe read, metadata and a disallowed change without sending one |
| **C02** Headers and repeated fields | [035.452](#035--l-http-message), [056.538](#056--l-http-client) | **W3** · Field-aware selection | Arrays of pairs and casing | Recover repeated Allow values | P-004 checks media type | Use · response type | Preserve repeatable fields, reject inconsistent metadata and give evidence |
| **C03** Status, interim responses and empty bodies | [035.451](#035--l-http-message), [058.548](#058--l-http-pages) | **W4** · Status alone cannot identify business completion | Method and expected response | HTTP-001 and 204 case | P-004 bounded, P-014/020 mislabel 503 | Use · 503 | Explain receipt versus completed data and distinguish transport from status |
| **C04** HTTP client lifecycle | [056.537](#056--l-http-client), [063.553](#063--l-http-tests) | **W4** · Real client work alongside constructed responses | Promise cleanup, client ownership | Local client and disposal | P-009 and IP | Use · requests | Exercise success, bad status, cut body and cancellation with no leak |
| **C05** Cookies and scope | [038.453](#038--l-http-session), [051.503](#051--l-browser-state), [056.539](#056--l-http-client) | **G4** · Path and scope decisions on safe data | Origin, path, clock | Evaluate synthetic membership | P-018 preferences only | None | Explain which benign state is in scope and refuse unspecified sharing |
| **C06** Session lifecycle and isolation | [038.454](#038--l-http-session), [056.540](#056--l-http-client), [068.579](#068--l-pw-storage) | **P4** · Expiration and context models have limited integration | Add independent session evidence | SESSION-001 expiry and stop | P-018 contexts and colors | None | Run two isolated preference scopes, expire one and verify no state crosses |
| **C07** Authorized access and denial decisions | [044.476](#044--l-http-api), [068.578](#068--l-pw-storage), [002.816](#002--l-rights) | **P4** · Correct stopping concepts, objectives exceed demonstrations | Add identity versus permission distinction | Classify synthetic 401, 403 and invalid 200 | P-018 no identity proof | Use · permit | Require independent decision records with zero subsequent reads after denial. Restrict the claim to those decisions |
| **C08** Redirect chain and destination policy | [038.455](#038--l-http-session), [092.704](#092--l-security-network) | **W4** · Relative destination and finite traversal | URL resolution and per-hop scope | HTTP-002 redirect | P-003 links only | Use · destination limits | Check each hop before proceeding and stop on loop, ambiguity or disallowed destination |
| **C09** Content negotiation | [039.456](#039--l-http-representation) | **G3** · Preference and specificity modeled | Media range, weights | Select a representation on supplied choices | P-004 MIME check only | None | Explain exclusions, ties and unavailable alternatives from a new request |
| **C10** Content type versus body | [039.457](#039--l-http-representation), [044.477](#044--l-http-api) | **W4** · Contradictions detectable | Header parsing and representation | API-001 incompatible data | P-004 checks before publication | Use · PDF media type, length and digest | Reject a successful HTML error in place of JSON and explain why |
| **C11** Content encoding and compression | [039.458](#039--l-http-representation) | **W4** · Bounded gzip and truncation, tool-dependent decoding | Bytes before and after decoder | Compressed in-memory case | P-004 helper hides raw chunks | None | Show decoded-byte bounds and reject truncated content without double decoding |
| **C12** Charset and split decoding | [039.459](#039--l-http-representation), [054.523](#054--l-cheerio-quality) | **P4** · Byte decoding works, P-004 extension lacks the needed bytes | Add incremental decoder at input | Split-byte tasks in 029 and 039 | P-004 scope mismatch | Use · multilingual fields | Recover a split display label and separately validate the machine ID |
| **C13** Caching and Vary-aware reuse | [041.462](#041--l-http-cache) | **G4** · Representation selection on saved records | Age, variant identity, scope | Select usable stored copy | P-024 snapshot only | None | Separate two negotiated variants and refuse reuse when the matching context is absent |
| **C14** ETag comparison | [041.463](#041--l-http-cache) | **G4** · Strong versus weak rules modeled | Representation identity | Compare tag lists | P-024 extension only | None | Select the right comparison for a given precondition and retain the correct variant |
| **C15** Last-Modified and time precision | [041.464](#041--l-http-cache), [040.01](#040--l-time-basics) | **G4** · Same-second collision recognized | Clock domains | Create colliding dates | P-024 no HTTP verifier | None | Show a changed resource with the same visible date and choose a safer check |
| **C16** Conditional requests and 304 | [041.465](#041--l-http-cache) | **G4** · Precedence and prior evidence addressed | Stored body and validator | Evaluate both conditional fields | P-024 no cache service | None | Revalidate against a local service, reusing only the matching body and handling a missing one |
| **C17** Connections, keep-alive and pooling | [042.467](#042--l-http-capacity), [042.468](#042--l-http-capacity) | **G4** · Resource release and queue model | Body completion, socket and origin | Diagnose blocked pool | P-011 no pool proof | None | Measure bounded active connections, release a failed body and prevent head-of-line starvation in a fixed trace |
| **C18** Body length and byte accounting | [043.472](#043--l-http-body) | **W4** · Raw byte checks before reserialization | Bytes versus characters | Measure raw multilingual form | FILE-001 lab, P-004 partial | Use · PDF bytes | Distinguish absent length, declared length and observed content with correct exceptions |
| **C19** Streaming response and finite limits | [043.473](#043--l-http-body), [029.423](#029--l-node-io) | **W4** · Staged examples, full integration needed | Backpressure and cancellation | FAULT-004, slow stream | IP bounded local body | Use · budget | Stop a growing response within byte and elapsed budgets without publishing a prefix |
| **C20** Forms and multipart data | [043.474](#043--l-http-body), [043.475](#043--l-http-body), [053.518](#053--l-cheerio-structure) | **W3** · Field encoding on local fixtures | Controls, ordered pairs and media type | Build and inspect an in-memory form | None directly | None | Preserve repeated fields and filenames and omit ineligible controls on a supplied form |
| **C21** REST and authorized public API choice | [044.477](#044--l-http-api), [044.478](#044--l-http-api), [058.547](#058--l-http-pages) | **W4** · Shape and source selection practical | Use terms, status, schema | API-001 and API-002 | P-004, P-005 | Use · states and readings | Compare a documented API with a page and justify choice by scope, completeness and cost |
| **C22** API contracts, versions and error bodies | [045.01](#045--l-api-contracts), [044.478](#044--l-http-api) | **W4** · OpenAPI and local error interpretation | JSON shape, status, query | Validate changed limit and response | P-004 tests syntax, version and media type. Limit change is an extension | Use · manifest contract | Read the declared edition, detect incompatible payload drift and stop ambiguous pagination |
| **C23** Pagination by offset and cursor | [058.544](#058--l-http-pages), [077.622](#077--l-frontier-discovery) | **W4** · Progress and loops exercised, readiness edge missing | Opaque state and termination | PAGE-002 and 058 | P-005 two strategies | Linked · data | Handle repeated cursor, empty continuation and a legitimate empty result, accounting for all requests |
| **C24** Link and next-address management | [058.545](#058--l-http-pages), [053.517](#053--l-cheerio-structure) | **W4** · Address and provenance separated | URL base and origin | Resolve relative links in context | P-003 and P-012 | Use · first and cursor | Recompute the next authorized URL without interpreting a token as an address |
| **C25** Timeout phases and total budgets | [042.466](#042--l-http-capacity), [057.541](#057--l-http-policy), [090.687](#090--l-reliability-policy) | **W4** · Transfer between attempt and job incomplete | Shared clock, lifetime | FAULT-001 and retry plan | P-011 bounded subset | Use · expiry | Demonstrate deadline during body and during wait. No new attempt after budget exhaustion |
| **C26** Retry eligibility and idempotency | [042.471](#042--l-http-capacity), [057.542](#057--l-http-policy), [090.688](#090--l-reliability-policy) | **W4** · Eligibility and effect accounting practical | Method, failure class and read budget | FAULT-005 and FAULT-006 | P-011 | Use · transient 503 | Suppress permanent retries and resolve a lost acknowledgement without repeating an effect |
| **C27** Retry-After and rate control | [042.469](#042--l-http-capacity), [042.470](#042--l-http-capacity), [057.543](#057--l-http-policy), [002.815](#002--l-rights) | **W4** · Two kinds of limit distinguishable | Shared window, monotonic budget | FAULT-005 directed waits and delay cards | P-011 partial, P-022 model | Linked · permit for rate | Apply the agreed wait, count retries and browser starts, and stop if the next lawful start is too late |
| **C28** HTTP diagnostics and error taxonomy | [058.548](#058--l-http-pages), [070.01](#070--l-browser-replay) | **P4** · Replay distinguishes no response from status, M07c conflicts | Add one shared taxonomy | FAULT-002 and recorded traces | P-014 and P-020 assert wrong stage | Use · fault | Classify complete 503, connection loss, aborted body and schema failure distinctly across all layers |

## D · Parsing, modeling, quality and persistence

| ID and operation | Evidence | Coverage, exit and quality | Entry or gap | Practice | Project check | Final | Proposed acceptance |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **D01** HTML parser choice and fidelity | [048.484](#048--l-dom-parsing), [052.512](#052--l-cheerio-select), [058.546](#058--l-http-pages) | **W4** · Static parser and source choice tested | Bytes, decoding and DOM repair | HTML-001 and malformed HTML-003 | P-001, IP catalog | Use · catalog | Demonstrate what the parser cannot observe after scripts run |
| **D02** Selector stability and cardinality | [052.513](#052--l-cheerio-select), [052.514](#052--l-cheerio-select), [052.515](#052--l-cheerio-select) | **W4** · Missing, blank and duplicate values separated | Scoped matching and owner ID | Compare three card layouts | P-001, P-014 | Use · drift | Test a wrapper, added promotion and duplicate field with explicit rejection |
| **D03** Text, attribute and data-property semantics | [052.515](#052--l-cheerio-select), [047.01](#047--l-html-basics) | **W3** · Raw attribute versus cached conversion explained | DOM versus JS value | Data attribute clinic | P-001 bounded attributes | Use · station IDs | Preserve a leading zero through both a read and a change of source value |
| **D04** Table spans and section structure | [053.516](#053--l-cheerio-structure), [053.519](#053--l-cheerio-structure), [053.520](#053--l-cheerio-structure) | **P4** · Correct row-group reasoning exceeds the single-group project | Add grid and nested ownership | HTML-002 and grouped worksheet | P-002 one body only | Use · second layout | Refuse unsupported spans or reset at each group and prove no invented parent |
| **D05** Forms and link extraction | [053.517](#053--l-cheerio-structure), [053.518](#053--l-cheerio-structure) | **W3** · Control ownership and duplicates matter | Base URL and disabled controls | Build ordered name/value pairs | P-003 links only | Use · permitted URLs | Honor a form owner outside its parent, omit disabled fields and preserve repeated keys |
| **D06** Semistructured pages and nested lists | [053.519](#053--l-cheerio-structure), [053.520](#053--l-cheerio-structure) | **W4** · Section ownership and empty lists practiced | Containment and source order | PAGE-001 fragment assembly | P-002 constrained shape | Use · embedded rows | Retain distinct repeated items and an explicit empty section without cross-joins |
| **D07** Incomplete or malformed markup | [054.521](#054--l-cheerio-quality), [054.522](#054--l-cheerio-quality) | **W4** · Short valid prefix distinguished from invalid bytes | Add independent completeness witness | HTML-003 and footer check | P-014 missing field | Use · incomplete input | Withhold a valid-looking cut catalog and distinguish missing elements from parse repair |
| **D08** JSON extraction and record shape | [103.780](#103--l-documents-formats), [058.547](#058--l-http-pages), [014.01](#014--l-js-json) | **W3** · Parsing and schema separately exercised | Unknown, syntax, number bounds | API-002 bad root and values | P-004, P-005 | Use · states | Identify malformed text, missing field, null and a valid zero with source positions |
| **D09** Structured payload selection | [055.01](#055--l-structured-data), [052.512](#052--l-cheerio-select) | **W4** · Hydration and visible values can disagree | Source version, scope, item key | Compare card with embedded record | P-A prompt only | None | Join the right edition by ID and withhold a conflicting price |
| **D10** Normalization of values, currency and units | [054.524](#054--l-cheerio-quality), [082.643](#082--l-data-model), [104.784](#104--l-documents-text) | **P4** · Checks grouping, precision and units, separator policy varies | Add shared input grammar and output bounds | Persian price cases | P-006 versus 054 | Use · rainfall | Retain source display and typed unit, reject mixed grouping under the selected common rule |
| **D11** Cleaning versus loss of information | [082.645](#082--l-data-model), [104.783](#104--l-documents-text) | **W4** · Search key separated from source | Unicode and purpose of key | TEXT-001 search normalization | P-006 conversion subset | Use · raw readings | Generate a search key while preserving both source spellings and ID differences |
| **D12** Validation and schema design | [054.526](#054--l-cheerio-quality), [082.641](#082--l-data-model), [082.642](#082--l-data-model), [094.713](#094--l-security-data), [062.549](#062--l-http-output) | **W4** · Field and cross-row constraints represented | Presence, ranges and key semantics | API-002, typed guards | P-004, P-013, IP | Linked · design and safety | Show syntax, field, referential and batch checks, including valid rows with an invalid aggregate |
| **D13** Model and logical grain | [082.640](#082--l-data-model), [083.647](#083--l-data-lineage) | **W4** · Unit and provenance explicit | Composite identity and cardinality | Separate offer from observation | P-A, IP publication | Linked · design via lineage | Reconcile two sellers and two rounds without multiplying item facts |
| **D14** Missing, zero and conflicts | [054.527](#054--l-cheerio-quality), [054.528](#054--l-cheerio-quality), [105.785](#105--l-documents-change) | **W4** · Distinct local decisions | Declared expectation and precedence | DATA-002 conflict within one snapshot | P-001, P-013 and P-E | Use · station states | Keep unknown distinct from zero, expose contradicting evidence and withhold only as policy allows |
| **D15** Exact and record-level deduplication | [054.525](#054--l-cheerio-quality), [082.644](#082--l-data-model), [078.627](#078--l-frontier-schedule) | **W4** · Duplicate detection at different layers | Stable composite keys | DATA-001 and duplicate drill | P-005, P-A | Use · repeated readings | Collapse identical repeats, keep conflicting values and retain both witnesses |
| **D16** Entity resolution and blocking | [085.01](#085--l-entity-resolution) | **W4** · Two-pass matching and blocked false negatives on supplied labels | Add label selection and uncertainty | Score changed candidate pairs | P-A extension only | None | Report precision and recall including blocked misses, review ambiguous merges and reverse a false one |
| **D17** Quality, completeness and coverage | [082.646](#082--l-data-model), [105.792](#105--l-documents-change), [081.01](#081--l-crawl-traps) | **W4** · Distinct denominators teach a useful distinction | Define the population and expected keys | Reconcile an inflated perfect score | P-013, P-E | Use · coverage | Show why valid counts can hide wrong joins, unresolved targets or missing populations |
| **D18** Drift and source evolution | [054.529](#054--l-cheerio-quality), [105.787](#105--l-documents-change), [105.786](#105--l-documents-change) | **W4** · Structural and field changes at constant status | Stable controls and source versions | DRIFT-001 | P-014 classification caveat | Linked · data | Identify unchanged semantics under new markup and changed semantics under unchanged shape |
| **D19** Lineage, provenance and versioning | [083.647](#083--l-data-lineage), [083.648](#083--l-data-lineage), [083.649](#083--l-data-lineage) | **P4** · Dependencies illustrated, P-007 ordinal loss | Add durable source coordinates | Recompute only affected outputs | P-007 weak point, IP fixed keys | Linked · design | Trace each accepted and rejected output after filtering to the exact supplied input revision and position |
| **D20** Incremental extraction and deletion | [084.650](#084--l-data-incremental), [084.651](#084--l-data-incremental), [105.788](#105--l-documents-change), [105.789](#105--l-documents-change) | **W4** · Completeness changes removal semantics | High-water mark and gap policy | Compare two snapshots and a partial one | P-024 accepted changes | Use · second round | Handle a late correction and a partial source without inventing deletion |
| **D21** Snapshots and historical queries | [084.652](#084--l-data-incremental), [084.653](#084--l-data-incremental), [084.654](#084--l-data-incremental) | **W4** · Latest status selected before visibility | Version time versus event time | Correct a historical report | IP, P-024 | Use · publication history | Reconstruct the old view and the corrected view after one out-of-order update |
| **D22** CSV, JSON and NDJSON interchange | [059.01](#059--l-data-export-basic), [086.657](#086--l-data-storage), [086.658](#086--l-data-storage), [086.659](#086--l-data-storage), [086.660](#086--l-data-storage) | **P4** · Real serializations, identity can be lost on reimport | Add format, newline and provenance contract | Split records and round-trip | P-007 three exports | Use · JSON submission | Independently re-read quotes, embedded newlines, null, zero, large IDs and rejected-row references |
| **D23** Relational schema and SQL reasoning | [060.01](#060--l-sql-foundations), [082.641](#082--l-data-model) | **W3** · Keys, joins and aggregate risk visible | Rows, cardinality and nulls | Diagnose an inflated join | P-008, IP | Use · versioned output | Prove unique joins with a repeated child and preserve empty versus zero totals |
| **D24** SQLite persistence and constraints | [086.655](#086--l-data-storage), [061.01](#061--l-sql-recovery), [062.550](#062--l-http-output) | **W4** · Memory and real-file paths distinct | Connection, transaction and version | Reopen and inspect durable effects | P-008, IP file recovery | Use · storage choice | Use a new reader after each commit boundary and verify identities and values |
| **D25** PostgreSQL and concurrent transactions | [086.656](#086--l-data-storage), [102.760](#102--l-distributed-guarantees) | **G4** · Recorded concurrency schedules and decisions | Add actual competing transactions | Diagnose inconsistent snapshot | None · SQLite evidence differs | None | On an approved local installation reproduce a concurrent outcome and defend isolation and retry limits |
| **D26** Pipelines, transaction and consistency | [087.661](#087--l-data-pipeline), [087.662](#087--l-data-pipeline), [087.663](#087--l-data-pipeline) | **W4** · Multiple writes and savepoints explained | Batch identity and rollback | Interrupt a write and inspect | IP durable head swap | Use · commit boundary | Prove no reader sees an incomplete declared batch during failure and subsequent replay |
| **D27** Migration, export and downstream compatibility | [087.664](#087--l-data-pipeline), [087.665](#087--l-data-pipeline) | **P4** · Collision scenario, limited independent upgrade proof | Add previous reader and rollback fixture | Audit a normalization collision | P-B and P-E briefs | Use · contract change | Compare both readers across a staged migration and prove no silent key or unit loss |

## E · Browser automation and investigation

| ID and operation | Evidence | Coverage, exit and quality | Entry or gap | Practice | Project check | Final | Proposed acceptance |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **E01** Playwright setup and executable choice | [064.560](#064--l-pw-lifecycle), [064.561](#064--l-pw-lifecycle) | **P3** · Real Chrome run, differing launch assumptions | Add executable and channel preflight | Missing-library worksheet | P-015–020 use Chrome | Use · browser evidence | Diagnose a missing engine separately from a page error and reproduce the chosen version offline |
| **E02** Browser contexts and ownership | [051.499](#051--l-browser-state), [064.562](#064--l-pw-lifecycle) | **W4** · Real context isolation, implicit ownership examined | Process versus context versus page | Open two settings scopes | P-018 preference isolation | Linked · design | Demonstrate two independent contexts, a shared-context negative control and cleanup on failure |
| **E03** Page lifecycle and navigation | [051.500](#051--l-browser-state), [051.501](#051--l-browser-state), [064.563](#064--l-pw-lifecycle), [065.566](#065--l-pw-locators) | **W4** · Document replacement and readiness distinguished | Page, frame and response identity | Compare next URL with actual destination | P-015 bounded navigation | Use · station page | Handle new document and same-document change without accepting stale nodes |
| **E04** Locators, selectors and actionability | [065.564](#065--l-pw-locators), [065.565](#065--l-pw-locators), [065.568](#065--l-pw-locators) | **W4** · Live replacement and strict matching useful | DOM ownership, accessible name | Distinguish R7 from R70 | P-015 limited action set | Use · one action | Locate exactly one target after reorder and explain hidden, disabled and stale cases |
| **E05** Wait strategies and time budgets | [065.567](#065--l-pw-locators), [065.568](#065--l-pw-locators) | **W4** · Semantic readiness beyond page load | Causal signal and timeout | BROWSER-001 model, 065 engine | P-015, P-017 | Use · busy and ready | Separate no reply, failed reply, late mount and valid empty outcomes without a fixed sleep |
| **E06** Frames and permissions | [050.496](#050--l-browser-origin), [067.572](#067--l-pw-interaction) | **P4** · Real frame exercise different from assignment | Add frame identity and declared origin comparison | BROWSER-003 model | P-016 distinct titles on one origin | None | Resolve two identical titles on an approved fixture by stable owner and documented scope, or stop |
| **E07** Shadow DOM and slot ownership | [050.497](#050--l-browser-origin), [067.573](#067--l-pw-interaction) | **W4** · Open root and slot distinctions | DOM tree versus composed display | BROWSER-004 model | P-016 actual open component | None | Explain a fallback, avoid double counting assigned nodes and report an unobservable field honestly |
| **E08** Popups and opener correlation | [067.574](#067--l-pw-interaction), [064.563](#064--l-pw-lifecycle) | **P4** · Clinic reasons about two children, no dedicated project run | Add page event and opener lifecycle | 067 clinic, two timed children. Reader opens one popup (`scripts/test-reader.mjs:566-586`) | None directly | None | Register before a benign click, identify the correct child by opener and readiness, and close both |
| **E09** Dialog handling and cancellation | [067.574](#067--l-pw-interaction), [067.575](#067--l-pw-interaction) | **W4** · Lifecycle and approval path present | Event order, expected terminal state | Handle one prompt and unexpected result | P-019 coupled wait | None | Cancel an unexpected prompt without misreporting a download timeout or silently accepting a file |
| **E10** Downloads, uploads and file handling | [067.575](#067--l-pw-interaction), [067.576](#067--l-pw-interaction) | **W4** · Actual bounded file and form example | Destination, filename and byte count | FILE-001, in-memory selection | P-019 controlled file | None | Check exact bytes, reject corruption at equal length, handle cancellation and remove only temporary owned state |
| **E11** Network observation and correlation | [051.507](#051--l-browser-state), [066.569](#066--l-pw-network), [066.570](#066--l-pw-network) | **W4** · Matched status and event order | Action and request identity | Trace reversed same-path responses | P-019 checks a download. Correlation is a brief (`content/project-applications.json:515-519`) | Use · states | Pair two same-address replies to the right actions and keep a 503 visible |
| **E12** Interception, fixture routing and limitations | [066.571](#066--l-pw-network), [070.01](#070--l-browser-replay) | **W4** · Exact GET model and engine routing | Method, URL, cache behavior | Change one authorized fixture request | P-015 and P-019 data routes, P-017 HTML | None | Show a valid response, explicit miss and relevant route restrictions under an offline fixture |
| **E13** Dynamic rendering and reactive lists | [051.508](#051--l-browser-state), [065.564](#065--l-pw-locators), [065.567](#065--l-pw-locators) | **W4** · Late data and replacement observable | DOM identity and readiness | BROWSER-001 plus real list | P-015 | Use · ready state | Recreate a list with reused labels and prove correct values by key, including a legitimate empty response |
| **E14** SPA routing and stale data | [051.501](#051--l-browser-state), [051.508](#051--l-browser-state), [065.566](#065--l-pw-locators) | **P4** · Same-document navigation described, no end-to-end SPA project | Add route, state generation and late-response controls | 051 trace and navigation worksheet | P-015 adjacent only | None | Navigate within a local document, reorder two replies, then use back and prove displayed data belongs to the selected route |
| **E15** Infinite scroll and virtualization | [077.623](#077--l-frontier-discovery), [077.624](#077--l-frontier-discovery) | **P4** · Stopping models show false exhaustion | Add real scrolling and recycled nodes | BROWSER-002 model, 077 simulation | P-022 scheduling only | None | Separate a quiet period from completion, recover recycled IDs and stop incomplete at budget |
| **E16** Origin, CORS and permission | [050.494](#050--l-browser-origin), [050.495](#050--l-browser-origin) | **G4** · Static declared origins distinguished from authority | URL tuple, policy and method | Compare supplied access decisions | P-016 single origin | Use · approved origins | Separately justify technical visibility, permitted collection and the correct stop on a supplied case |
| **E17** Service worker, cache and stale response | [050.498](#050--l-browser-origin), [051.507](#051--l-browser-state) | **P4** · Cache reasoning on paper, blocked in project contexts | Add source-of-response trace | Wrong-language cache entry | P-015–020 block service workers | None | On a controlled trace distinguish cached application data from an observed server read and abstain when unclear |
| **E18** Local, tab and database storage | [051.502](#051--l-browser-state), [051.504](#051--l-browser-state), [051.505](#051--l-browser-state), [051.506](#051--l-browser-state), [068.577](#068--l-pw-storage) | **P4** · Strong isolation concept, early IndexedDB operations unsupported | Add store lifecycle and context setup before practice | State-change and rollback cards | P-018 preference subset | None | Predict scope for two pages, observe a controlled update and prove rollback on a synthetic store |
| **E19** Authorized state decisions and separation | [068.578](#068--l-pw-storage), [068.579](#068--l-pw-storage) | **P4** · Preference exercise does not prove identity verification | Add allowed-role and expiry evidence | 068 denial cases | P-018 only preferences | None | Stop denied or expired synthetic work and preserve only decision evidence, with the claim narrowed accordingly |
| **E20** Evaluation and serialization | [069.580](#069--l-pw-debug) | **W4** · Runtime boundary and lossy conversion visible | Function scope and transferable values | Investigate nonfinite output | P-015 `evaluateAll`, P-018 `evaluate` | None | Attribute an absent variable and a lost numeric value to their correct execution boundary |
| **E21** Browser debugging, errors, trace and screenshot | [069.581](#069--l-pw-debug), [069.582](#069--l-pw-debug), [069.583](#069--l-pw-debug) | **P4** · Trace captured, size alone is a weak postcondition | Add artifact content review and redaction | Classify script error versus crash | P-017 trace length | Use · evidence | Use the trace to locate the first causal event, retain a minimal redacted witness and show why a screenshot alone is inconclusive |
| **E22** Headed comparison, performance and resource release | [069.584](#069--l-pw-debug), [069.585](#069--l-pw-debug), [069.586](#069--l-pw-debug) | **P4** · Closures observed, comparative measurements small | Add paired load and process accounting | Compare image area and live handles | P-017 zero contexts | Use · tool cost | Compare equivalent configurations, record actual active resources and explain observed variability |
| **E23** Browser failure recovery | [069.587](#069--l-pw-debug) | **W4** · Controlled page closure and context counts | Replay eligibility and bounded attempts | Recover after page loss | P-017 actual page close | Use · fault | Reopen the correct unit, distinguish a page close from a process crash and avoid duplicated accepted output |
| **E24** HAR replay and record matching | [070.01](#070--l-browser-replay), [066.571](#066--l-pw-network) | **W4** · Local archives with negative controls | Method, query, body and missing reply | Replay two local archives twice | P-017 function routes only | None | Reproduce a match and a miss in fresh contexts with independent failure evidence and no external fallback |

## F · Crawl design, frameworks and measurable discovery

| ID and operation | Evidence | Coverage, exit and quality | Entry or gap | Practice | Project check | Final | Proposed acceptance |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **F01** Crawl strategy and operation boundaries | [075.605](#075--l-crawlee-ops), [076.615](#076--l-frontier-scope) | **W4** · Discovery distinct from admission and delivery | Page versus record | Plan a bounded run | P-010 traversal | Use · limited scope | Defend client, browser or framework under fixed source and queue budgets |
| **F02** Discovery, seeds and link provenance | [076.620](#076--l-frontier-scope), [053.517](#053--l-cheerio-structure) | **W4** · Base and observed link preserved | Relative resolution and policy | Track two parents of one child | P-003, P-010 | None | Store each witness while fetching the agreed key only once |
| **F03** Scope control and resource admission | [076.618](#076--l-frontier-scope), [079.636](#079--l-frontier-recovery) | **W4** · Explicit target checks, limited integrated accounting | Allowed destinations, operations and depth | Reject a new out-of-scope proposal | P-003 checks links | Use · manifest | Show refused proposals cause zero reads and account for discovery overhead |
| **F04** URL normalization | [076.616](#076--l-frontier-scope), [058.545](#058--l-http-pages) | **W4** · Fetch URL separated from comparison key | URL components and preserving order | Change one key ordering rule | P-012 equivalence | Use · opaque tokens | Keep meaningful order, preserve the request form and justify every transformation |
| **F05** Canonicalization and aliases | [076.617](#076--l-frontier-scope), [077.625](#077--l-frontier-discovery) | **W4** · Source-specific identity, limited disagreement testing | Add redirect and canonical-hint conflict | Review equivalent candidates | P-012 source policy | None | Handle two aliases and an unproven cross-source hint without discarding valid data |
| **F06** Crawl graph, reachability and cycles | [076.620](#076--l-frontier-scope), [077.624](#077--l-frontier-discovery) | **W4** · Active path distinguished from closed branch | Nodes, edges and identity | Detect a loop on a supplied graph | P-010 finite graph | None | Enumerate reachable keys, preserve the second parent and never expand a cycle indefinitely |
| **F07** Depth and breadth | [076.619](#076--l-frontier-scope), [076.615](#076--l-frontier-scope) | **W4** · Shallower path may unlock prior descendants | Frontier levels, FIFO and predecessor | Revisit cached outgoing edges | P-010 breadth first | None | Prove minimum admitted depth under changed completion order and record why deeper nodes were withheld |
| **F08** Frontier state and persistence | [076.615](#076--l-frontier-scope), [078.630](#078--l-frontier-schedule), [079.634](#079--l-frontier-recovery) | **P4** · In-memory decisions stronger than demonstrated durable frontier | Add durable state transitions | Account for waiting and completed jobs | P-010 memory, P-C model | Use · checkpoint only | Recover pending and interrupted work without reopening committed effects or losing a discovery |
| **F09** Page progress and duplicate URLs | [077.622](#077--l-frontier-discovery), [077.625](#077--l-frontier-discovery) | **W4** · Token identity needs source context | Opaque cursor and regional scope | Detect repeated token in one region | P-005, P-010 | Use · pagination | Separate identical tokens in different sources and bound a repeated page |
| **F10** Content fingerprinting and deduplication | [078.626](#078--l-frontier-schedule), [078.627](#078--l-frontier-schedule) | **W4** · Exact comparison protects a bucket decision | Bytes versus semantic normal form | Exercise candidate collisions | P-D checks a file digest. P-024 compares SKU values | Use · file integrity, no deduplication | Force two different fixtures into one candidate group and show no false merge |
| **F11** Priority and fairness | [078.628](#078--l-frontier-schedule), [078.629](#078--l-frontier-schedule) | **G4** · Equal throughput can hide waiting work | Job age and source budget | Change the tie-breaker | P-021 model | None | Show bounded wait for a normal job under the declared finite workload and state when the guarantee fails |
| **F12** Scheduling and per-source rate limits | [078.629](#078--l-frontier-schedule), [079.632](#079--l-frontier-recovery), [079.635](#079--l-frontier-recovery) | **G4** · Blocked work can be skipped, shared authority missing | Clock and quota versus concurrency | Compare two hosts and one blocked job | P-022 only a timeline | Use · aggregate limits | Reconcile starts across two sources including retries and a shared global ceiling |
| **F13** Trap handling and measurable coverage | [081.01](#081--l-crawl-traps), [077.624](#077--l-frontier-discovery) | **P4** · Quantifies unbounded paths, attempt cap and dedup roles blurred | Add saturated frontier counterexample | Compare policies at 16 starts | P-012 no expansion | None | Expose a full queue and a repeated proposal separately. Report lower bound, deferred keys and denominator |
| **F14** Sitemaps and site inventories | [077.621](#077--l-frontier-discovery), [080.01](#080--l-discovery-protocols) | **P4** · Multiple witnesses retained, controller partly supplied | Add sitemap index and budgeted retrieval | Compute admissions from saved maps | P-022 prompt only | None | Traverse a small nested index, handle duplicate and foreign records, and account for control fetches |
| **F15** Crawlee architecture and tool selection | [072.591](#072--l-crawlee-core), [073.598](#073--l-crawlee-tools), [073.599](#073--l-crawlee-tools) | **W4** · Real clients on local content, standalone comparison incomplete | Standalone extraction and rendering | Compare static and computed records | P-020 two paths | None | Reproduce the same output with a standalone and framework client, comparing failure behavior and measured cost |
| **F16** Request, RequestQueue and unique identity | [072.592](#072--l-crawlee-core), [072.593](#072--l-crawlee-core) | **W4** · Retries and duplicate keys visible | Queue order and revisions | Recover a discarded correction | P-020 excludes repeated input paths | None | Retain a revised payload under a justified key and show replay after interruption |
| **F17** Handlers, routers and failure propagation | [072.594](#072--l-crawlee-core), [072.595](#072--l-crawlee-core), [074.604](#074--l-crawlee-policy) | **P4** · Good handlers, conflicting 503 classification | Add unified terminal reason | Route a rejected write and retry | P-020 M07c | None | Keep original evidence before normalization and distinguish failed request, failed content and failed publication |
| **F18** Dataset, storage and lifecycle | [072.596](#072--l-crawlee-core), [072.597](#072--l-crawlee-core), [075.607](#075--l-crawlee-ops), [075.608](#075--l-crawlee-ops) | **W4** · Storage reopened in one process | Ack versus write and cleanup | Reopen a handled queue without reseeding | P-020 narrow run | None | Restart a new process after a write before acknowledgement and reconcile effects |
| **F19** Adaptive selection and fallback | [073.600](#073--l-crawlee-tools) | **P4** · Two classes compared, no measured adaptive policy | Add reliable equivalence oracle | Cost model and stale ticket task | P-020 explicit handoff | None | Escalate only unresolved cases on an approved fixture and compare equal-quality yield per resource |
| **F20** Session policy, concurrency and retries in a framework | [074.601](#074--l-crawlee-policy), [074.602](#074--l-crawlee-policy), [074.603](#074--l-crawlee-policy) | **P4** · Session pool disabled, per-batch logic separate | Add shared budget and attempt identity | Price a retry and a delegated read | P-020 bounded handoff | None | Count every attempt once across both engines and stop excluded or terminal work |
| **F21** Framework operations and scheduling | [075.606](#075--l-crawlee-ops), [075.609](#075--l-crawlee-ops) | **P4** · Reopening and retry histogram illustrated | Add end-to-end queue and sink correlation | Inspect delayed closure | P-021 schedule model | None | Derive per-source wait, terminal failures and accepted rows from one persisted run |
| **F22** Distributed crawling and effect ownership | [079.633](#079--l-frontier-recovery), [099.748](#099--l-distributed-lease), [100.751](#100--l-distributed-effects) | **P5** · Useful models lack real contention | Add independent participants and durable authority | Expiration and stale completion | P-C simulated, IP one writer | Use · limits only | Use two real workers with a bounded shared frontier. Reconcile lease loss and effects after one worker stops |

## G · Specialized sources, documents, search and feeds

| ID and operation | Evidence | Coverage, exit and quality | Entry or gap | Practice | Project check | Final | Proposed acceptance |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **G01** GraphQL schema and partial errors | [046.01](#046--l-graphql-pages), [044.478](#044--l-http-api) | **W4** · Schema walkthrough, JS fixtures instead of schema execution | Aliases and nullable boundaries | Attribute an error path on a new response | P-B has no GraphQL transport | None | Classify request rejection and field error, preserve valid siblings and justify publication |
| **G02** GraphQL connection traversal | [046.01](#046--l-graphql-pages) | **P4** · Clinic contradicts actual continuation policy, M07a | Add consistent stable-list invariant | Size-one continuation and cursor change | P-B extension unimplemented | None | Reproduce empty initial, false continuation, repeated marker and repaired two-row cases under one explicit contract |
| **G03** JSON-LD and reference resolution | [055.01](#055--l-structured-data) | **P4** · Narrow vocabulary, conversion handoff untested | Add context assumptions, typed currency and IDs | Reorder referenced offers and unresolved IDs | P-A no JSON-LD-to-price check | None | Resolve the supported graph, reject unknown context or ambiguous units and round-trip a string price |
| **G04** Microdata, RDFa and embedded offers | [055.01](#055--l-structured-data) | **W4** · Nested seller boundaries visible | Entity scope and vocabulary | Compare add-on, pack and unit | P-006 and P-A offer briefs leave syntax open | None | Attribute a nested add-on to its actual owner and identify a vocabulary outside the supported subset |
| **G05** Hydration and embedded application state | [055.01](#055--l-structured-data), [052.512](#052--l-cheerio-select) | **W4** · Bounded saved data recognized | Permission, syntax and document version | Separate broken block from changed currency | P-A compares offers without a hydration task | None | Extract a matching state object without executing untrusted content and reject stale or oversized evidence |
| **G06** XML processing and namespaces | [103.778](#103--l-documents-formats), [080.01](#080--l-discovery-protocols) | **P4** · Restricted grammar and namespace clinic | Add namespace-aware end-to-end parsing | Stock XML and false-local-name exercise | P-D known WordML only | Use · RSS | Resolve equivalent prefixes, reject an unexpected namespace and stop unsupported constructs under a size limit |
| **G07** RSS and Atom feed extraction | [103.779](#103--l-documents-formats), [080.01](#080--l-discovery-protocols) | **P4** · Triples, fragments and restricted samples | Add full feed context and ID/version precedence | Compare two identities at one URL | P-B single-item fragments | Linked · data, RSS only | Parse two local multi-entry feeds, keep corrections and distinguish reordered items, duplicate IDs and unsupported fields |
| **G08** Server-sent events | [071.01](#071--l-event-streams) | **W4** · Incremental decoding tested, reconnection unproven | Stream framing, inherited ID and durable progress | Split input and slow consumer | P-019 single file only | None | Re-chunk input, reconnect from an approved checkpoint and separate inherited event ID from business identity |
| **G09** WebSocket message processing | [071.01](#071--l-event-streams) | **P4** · Browser message layer only | Add local connection lifecycle and close evidence | Simulated messages and queue pressure | None directly | None | Run a local producer and consumer, detect sequence gap and bound buffer, reconnects and final incomplete state |
| **G10** PDF metadata versus text extraction | [103.776](#103--l-documents-formats) | **P4** · Optional Poppler test actually reads one page | Add page order, text witness and tool availability | Compare raw and layout views | P-D manifest title by default, optional metadata and text | Linked · data, media type, length and digest | Recover two fields with page coordinates or text witnesses and explain why verified bytes are insufficient |
| **G11** OCR and confidence evaluation | [106.01](#106--l-document-ocr) | **P4** · Synthetic TSV and edit distance, no scan run | Add actual rectangles, labeled source and engine | Character-error and rotation exercise | P-D lacks recognition | None | Read an approved labeled scan, locate the disputed glyph, report reference denominator and reject low-evidence fields |
| **G12** Authorized Office and workbook inputs | [103.777](#103--l-documents-formats) | **P4** · Component relationships and date-base exercise | Add container and relationship map | Workbook calendar comparison | P-D exact XML bytes only | None | Find the right part by its declared relationship and handle a workbook date-system change without executing macros |
| **G13** Image metadata, orientation and limits | [103.781](#103--l-documents-formats), [106.01](#106--l-document-ocr) | **G4** · Pixel budget and metadata reasoning | Add image decoder and physical units | Check cumulative frame cost | P-D adjacent file policy | None | Recover allowlisted metadata from a controlled image, reject over-budget frames and verify rotation mapping |
| **G14** Multilingual content and Unicode | [104.782](#104--l-documents-text), [104.783](#104--l-documents-text) | **W4** · Persian segmentation and combining marks | Locale, bytes versus code points | TEXT-001 and grapheme budget | P-B limited title handling | Use · Persian and Arabic digits | Preserve source text, prevent grapheme cuts and identify differing language contexts |
| **G15** Dates, zones and calendar ambiguity | [104.784](#104--l-documents-text), [040.01](#040--l-time-basics) | **W4** · Supplied candidate instants tested | Add derivation from declared zone data | Resolve a repeated hour or return ambiguity | P-B offset requirement | None | Handle a gap and a fold under a versioned fixture, preserving raw value and offset |
| **G16** Archives, fixity and retention | [105.791](#105--l-documents-change), [107.01](#107--l-web-archives) | **P4** · Checks local bytes and expiry, restoration shallow | Add independent manifest and dated restore | BagIt completeness and expiry | P-D file integrity only | Use · digest | Rebuild a prior approved report from an archive in a fresh directory and detect an absent dependency |
| **G17** WARC records, revisits and historical attribution | [107.01](#107--l-web-archives) | **P4** · Closed grammar and separate revisit model | Add linked parser and capture index | Compare two lengths and missing reference | P-B and P-D brief only | None | Follow a bounded record reference, preserve capture and observation times, mark incompleteness without inventing historical content |
| **G18** Archive containers and search indexes | [107.01](#107--l-web-archives), [105.791](#105--l-documents-change) | **P4** · WACZ and layered packaging discussed | Add controlled member lookup and index validation | Member and segment reasoning | None directly | None | Find one member by an approved local index, reconcile its origin, bytes and timestamp or stop with a specific gap |
| **G19** Search and discovery systems | [001.320](#001--l-orientation), [077.621](#077--l-frontier-discovery), [081.01](#081--l-crawl-traps) | **P4** · Indexing and discovery touched, query coverage weak | Add ranked, overlapping and truncated result sets | Coverage exercise adjacent | P-B keyword filter only | None | Use a synthetic ranked index with a result cap. Reconcile duplicate hits, uncovered strata and limits on completeness |
| **G20** Discovery bias and source representativeness | [081.01](#081--l-crawl-traps), [082.646](#082--l-data-model) | **P4** · Unequal denominators explained, selection bias only partly covered | Add declared target population and sample mechanism | Compare hall-weighted outcomes | P-E known roster only | None | Show a high success rate with a systematically missing group, quantify the known bound and narrow the claim |
| **G21** Source research and interface evolution | [045.01](#045--l-api-contracts), [105.787](#105--l-documents-change), [105.793](#105--l-documents-change) | **P4** · Contracts and change analysis available separately | Add edition and deprecation trail | Detect a changed end marker | P-B dated observations only | Use · versioned contract | Identify a changed field in a supplied revision, cite the authoritative edition and provide a compatibility test |

## H · Reliability, distributed work and operation

| ID and operation | Evidence | Coverage, exit and quality | Entry or gap | Practice | Project check | Final | Proposed acceptance |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **H01** Timeout policy and end-to-end latency | [090.687](#090--l-reliability-policy), [057.541](#057--l-http-policy) | **W4** · Logical boundary cases explicit | Elapsed clock and cancellation | Change budget by one unit | P-011 logical timer | Use · retry budget | Show one whole-job budget across queue, read, backoff, sink and cleanup |
| **H02** Retry policy and shared attempt budgets | [090.688](#090--l-reliability-policy), [101.756](#101--l-distributed-failure) | **P4** · Actual control per job, shared reservations modeled | Add one authoritative job counter | Two workers seek final attempt | P-011 and P-C model | Use · transient fault | Allow one final reservation and count extra starts and terminal results independently |
| **H03** Exponential backoff and jitter | [090.689](#090--l-reliability-policy), [090.690](#090--l-reliability-policy) | **G4** · Clipping and clustering made observable | Rate instruction and deadline | FAULT-005 seeded fallback (`labs/timing.mjs:150-168`) | P-011 exponential without jitter | Use · retry timing | With a declared seed show a bounded distribution, respect minimum waits and stop expired work |
| **H04** Circuit breakers | [090.691](#090--l-reliability-policy) | **G4** · Clear half-open exercise on paper | Classify per dependency | Separate two probe schedules | None directly | None | Block new work when open, reserve one probe, recover or reopen and leave a healthy source available |
| **H05** Bulkheads and resource contention | [090.692](#090--l-reliability-policy), [079.636](#079--l-frontier-recovery) | **G4** · Dedicated slots and shared pressure distinguished | All constrained resources | Diagnose a reserved slot still blocked | P-022 capacity model only | None | Bound source A across queue, CPU and sink while a permitted B still makes progress |
| **H06** Backpressure across stages | [079.631](#079--l-frontier-recovery), [102.761](#102--l-distributed-guarantees), [105.790](#105--l-documents-change) | **G5** · Queue and reservation reasoning, distributed pressure not run | Add sink accounting and feedback | Compare slow consumer and reservations | P-C models a busy retry only | Use · design | Demonstrate bounded admission under sustained downstream slowdown with observed queue and byte peaks |
| **H07** Idempotent publication | [091.693](#091--l-reliability-recovery), [100.751](#100--l-distributed-effects) | **W4** · Real commit replay plus local effect model | Effect key and payload identity | Retry a committed operation | IP reopen, P-023 ledger | Linked · resilience | Replay identical input and refuse incompatible payload under the same version, checking exact effects |
| **H08** Checkpoint semantics | [091.694](#091--l-reliability-recovery), [100.754](#100--l-distributed-effects) | **W4** · Contiguous progress and convention require care | Last complete versus next pending | Find a gap in two journals | P-023 and PROCESS-001 | Linked · resilience | Prove progress never skips an unresolved earlier unit and document the cursor convention |
| **H09** Resume and lossless replay | [091.695](#091--l-reliability-recovery), [100.755](#100--l-distributed-effects) | **W4** · Reconstruction practiced at different scopes | Versions, ordered receipts and replay horizon | Recover with a missing dependency | P-D file resume, IP replay | Linked · resilience | Prove a clean and resumed run converge by identity, history and values or declare recovery incomplete |
| **H10** Graceful shutdown | [091.696](#091--l-reliability-recovery), [098.737](#098--l-ops-recovery) | **P4** · Drain conditions modeled, service proof incomplete | Add active-work signal and final deadline | Stop before last receipt | P-023 injection only | Linked · resilience | Stop intake, settle or record outstanding work, close all resources and recover after an expired drain |
| **H11** Crash recovery and durable atomicity | [091.697](#091--l-reliability-recovery), [079.633](#079--l-frontier-recovery) | **W4** · Real writer termination in IP | Atomic boundary and external reader | PROCESS-001 child exit | IP real SQLite restart | Use · three cuts | Stop before and after commit, reopen independently and compare previous and next versions after replay |
| **H12** Data integrity and consistency | [091.698](#091--l-reliability-recovery), [087.663](#087--l-data-pipeline), [102.760](#102--l-distributed-guarantees) | **W4** · Single-host invariants tested, multi-reader schedules mostly modeled | Define visibility and completeness | Change one receipt and snapshot | P-008, IP | Use · reporting | Reject matching counts with wrong values and prove one complete logical version visible per read |
| **H13** Worker architecture and job queue | [099.746](#099--l-distributed-lease), [099.747](#099--l-distributed-lease) | **P5** · Worker labels and accounting model | Add durable ownership and separate processes | Account for assigned and pending tasks | P-C synchronous broker | None | Observe two actual workers competing for a shared job, stop one and account for all terminal jobs |
| **H14** Coordination, locking and leases | [099.748](#099--l-distributed-lease), [099.749](#099--l-distributed-lease), [099.750](#099--l-distributed-lease) | **G5** · Expiry and stale authority explained well | Atomic claim and sink authority | Reverse arrival and observe expiry | P-C same object and clock | Use · guarantees | Reject a delayed owner at commit in an independently observed store even after another worker takes over |
| **H15** At-least-once delivery and duplicate effects | [100.752](#100--l-distributed-effects), [100.753](#100--l-distributed-effects), [100.751](#100--l-distributed-effects) | **G5** · Duplicate delivery distinguished from effect | Add revision-aware durable identity | Replay equal ID under changed revision | P-C deduplicates admission and reconciles a lost acknowledgment in memory | Use · defense | Record two deliveries of one version with one effect, then process a legitimate later version |
| **H16** Dead-letter queue and redrive | [101.757](#101--l-distributed-failure) | **G4** · Queue age and corrected replay examined | Add persistence and named decision owner | Recover a corrected rejected unit | P-C models invalid, busy and expired dead letters. Redrive is a brief only | None | Isolate a permanent error and reprocess under a new version without losing prior reason or duplicating effects |
| **H17** Failure domains and horizontal scaling | [101.758](#101--l-distributed-failure), [101.759](#101--l-distributed-failure) | **G5** · Bottleneck model, no deployment capacity proof | Add independent bottleneck observations | Compute worker scaling ceiling | P-C finite model | Use · limits | Compare one and several local workers at equal correctness, identify the shared failure domain and state untested host assumptions |
| **H18** Delivery guarantees and external effects | [102.762](#102--l-distributed-guarantees), [102.760](#102--l-distributed-guarantees) | **G5** · Counterexamples separate sender and receiver | Add independent recovery at both ends | Outbox, duplicate and stale version traces | P-C combined broker and effect | Linked · defense | Demonstrate a lost acknowledgement and altered receiver before defending a bounded effect guarantee |
| **H19** Structured logging and correlation | [062.551](#062--l-http-output), [095.720](#095--l-ops-observe), [093.709](#093--l-security-secrets) | **W4** · Example log separation and filtering practical | Stage, job, attempt and privacy | Correlate interleaved jobs | P-E audit array only | Use · engineering | Reconstruct one failed job across retries with minimal fields and no sensitive material |
| **H20** Metrics and denominators | [095.721](#095--l-ops-observe), [082.646](#082--l-data-model) | **W4** · HTTP, retry and logical outcomes distinguished | Define populations and time units | Correct a reset-biased counter | P-E fixed counts | Linked · operations | Recalculate throughput, error and retry ratio from a raw trace including a reset and failure |
| **H21** Tracing and sampling | [095.722](#095--l-ops-observe), [095.723](#095--l-ops-observe) | **G4** · Wrong parent and sampling bias reasoned | Add context propagation across a worker | Repair a supplied span tree | P-017 browser trace differs | None | Propagate one trace through source, queue and sink and separate unsampled from absent work |
| **H22** Monitoring, freshness and alerts | [095.724](#095--l-ops-observe), [095.725](#095--l-ops-observe) | **P4** · Timer and freshness problems useful, M07d | Add compatible resolution and stable labels | Find an alert reset loop | P-E minute clock | Use · measures | Cross the actual freshness boundary, observe one alert and recovery, and distinguish missing telemetry from healthy silence |
| **H23** Performance testing and profiling | [097.731](#097--l-ops-performance), [097.732](#097--l-ops-performance), [097.733](#097--l-ops-performance) | **W4** · Real micro-workload, incomplete platform measurement | Add queue, sink and browser accounting | Equal-output measured transform | P-E runner optional timing | Linked · operations | Collect repeated raw samples, variance, excluded work, CPU and memory at equal accepted output |
| **H24** Capacity and queue monitoring | [097.734](#097--l-ops-performance), [097.735](#097--l-ops-performance), [097.736](#097--l-ops-performance) | **G4** · Arrival and worker replacement cases | Add measured arrival distribution | Estimate backlog and replacement count | P-021 and P-022 modeled | Use · resource plan | Compare predicted and observed backlog under a declared load, bound recovery and reserve headroom |
| **H25** Cost planning and tool economics | [097.734](#097--l-ops-performance), [079.636](#079--l-frontier-recovery), [073.600](#073--l-crawlee-tools) | **P4** · Relative cost discussed, full resource allocation missing | Add rate card, fixed costs and failed-work allocation | Tool cost example uses artificial values | P-020 no measured unit cost | Use · tool cost | Report cost per accepted unit including retries, browser overhead and storage, then recompute under changed rates |
| **H26** Deployment and release rollback | [096.726](#096--l-ops-deploy), [096.727](#096--l-ops-deploy) | **P4** · Configuration runs, container path conditional | Add prepared image and known external reader | Rehearse build and drain decisions | P-E no release | Use · delivery | A second operator promotes, verifies and rolls back a local revision from documented prepared assets |
| **H27** Environment, configuration and resource limits | [096.728](#096--l-ops-deploy), [096.729](#096--l-ops-deploy), [096.730](#096--l-ops-deploy), [094.716](#094--l-security-data) | **G4** · Preflight and quota cases, modeled active count | Add observation of enforced limits | Diagnose readiness and wrong override | P-E bounds data. Preflight is a brief only | Use · setup | Refuse invalid settings before acquisition, distinguish declared and observed limits, verify the previous service remains usable |
| **H28** Backup, restore and operational recovery | [098.738](#098--l-ops-recovery), [098.739](#098--l-ops-recovery), [100.755](#100--l-distributed-effects) | **P4** · In-memory rebuild and process recovery differ from backup proof | Add independent backup and replay horizon | Catch a missing or late event | IP restart, P-D resume only | Use · recovery | Restore on a separate prepared workspace, verify semantic integrity, measure time and state possible data loss |
| **H29** Operational documentation and handoff | [098.740](#098--l-ops-recovery), [105.793](#105--l-documents-change) | **P4** · Runbook exercise, ambiguous example cardinality | Add exact artifact revision and uninvolved operator | Perform a clean handoff on paper | Runbooks planned, no observed handoff | Linked · defense | An uninvolved engineer identifies the correct fixture, diagnoses an incident and returns the service to a validated state |

## I · Testing, policy, security and professional independence

| ID and operation | Evidence | Coverage, exit and quality | Entry or gap | Practice | Project check | Final | Proposed acceptance |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **I01** Unit boundaries and negative cases | [088.671](#088--l-test-layers), [063.552](#063--l-http-tests) | **W3** · Local assertions and mutant examples | Pure inputs, expected outputs and error states | Asymmetric values reveal swapped fields | P-001 and P-006 acceptance | Use · tests | Write an independent test that fails on swapped fields and another for a missing value |
| **I02** Integration testing | [088.672](#088--l-test-layers), [063.552](#063--l-http-tests) | **W4** · Real nested input defeats a misleading stub | Connect parser to actual producer | Compare API layers and row handoff | IP real multiple components | Use · engineering | Test a real local source, parser and sink with a mismatched field and prove the error reaches the right boundary |
| **I03** Contract testing | [088.673](#088--l-test-layers), [045.01](#045--l-api-contracts) | **P4** · Lesson title rule and actual rejection differ | Add single authoritative input grammar | Read field limits and classify mismatch | P-004 restricted schema | Use · versioned contract | Make producer and consumer tests agree on missing, blank, null and changed shape, with explicit reasons |
| **I04** End-to-end and browser testing | [088.674](#088--l-test-layers), [088.675](#088--l-test-layers) | **W4** · Real Reader and project checks, solution path known | Independent expectations and fixture modes | Check after layout swap | P-015 through P-020, IP | Use · full rerun | Run a changed scenario from permission check to accepted artifact and show a minimal failure trace |
| **I05** Fixtures, mocks and stubs | [088.676](#088--l-test-layers), [088.677](#088--l-test-layers) | **W4** · Why shallow fakes lie is illustrated | Representative inputs and public contracts | Compare nested and flat replies | P-004 and P-015 fixtures | Use · variants | Document each simulated boundary and add a real local parity check for the consequential one |
| **I06** Determinism and test isolation | [088.678](#088--l-test-layers), [089.683](#089--l-test-failure) | **W4** · Logical clocks and fresh contexts, state leaks discussed | Scope of mutable objects and clock | Change test order and nested references | P-011 and P-018 | Use · replay | Pass alone, reversed and repeated, with no dependence on previous workspace or timers |
| **I07** Property-based testing | [089.679](#089--l-test-failure) | **W4** · Real fast-check exercise, replay artifact incomplete | Invariant, independent oracle and minimal witness | Replay the three-space case | None directly | None | Provide version, arbitrary, runner options, seed, path and minimized regression. Detect a constant wrong output |
| **I08** Regression and snapshot review | [089.680](#089--l-test-failure), [089.681](#089--l-test-failure) | **W4** · False equivalence and weak serialization visible | Semantics versus formatting | Identify misleading snapshot | P-014 drift and IP regressions | Use · mutations | Retain earliest failing fixture, test both old and new structures and require semantic review before accepting a new baseline |
| **I09** Failure injection and diagnosis | [089.682](#089--l-test-failure), [091.695](#091--l-reliability-recovery) | **W4** · Real process faults and deterministic models | Safe isolation and named cut point | Leak test and interrupted reader | PROCESS-001 lab, IP | Linked · transfer | Inject a new permitted failure, identify first inconsistent event and prove recovery on a healthy and failed replay |
| **I10** Test of learner-owned implementation | [108.01](#108--l-capstone), [088.674](#088--l-test-layers) | **N4** · No common independent candidate runner established | Add reviewed execution environment and distinct oracle | Second submission requested | Reference runners execute their own solvers | Use · review requested | Reproduce a separately authored candidate and reject a hardcoded output on a changed fixture |
| **I11** Authorization and access boundaries | [002.807](#002--l-rights), [002.816](#002--l-rights) | **G4** · Evidence and policy modeled with useful abstention | Purpose, issuer, time, action and fields | Paper scope matrix | P-003 permitted links only | Linked · permit | Reject partial, expired or conflicting authority before acquisition and document the escalation path |
| **I12** Terms, ownership, copyright and ethical judgment | [002.808](#002--l-rights), [002.811](#002--l-rights), [002.812](#002--l-rights), [001.322](#001--l-orientation) | **G4** · Separate ownership and use decisions | Distinguish access, retention and republication | Change effective terms and media rights | P-003 paper brief | Use · permission | State what is permitted for each action, omit ambiguous material and request qualified review of unresolved rights |
| **I13** Robots directives and site policy | [002.809](#002--l-rights), [080.01](#080--l-discovery-protocols) | **P4** · Clear ASCII teaching subset, later verdict supplied | Add caching, status and broader syntax or narrow claim | Group and longest-prefix decision | P-022 no complete policy reader | None | Apply independent permission and supplied policy to a versioned local corpus, documenting unsupported cases and stopping where required |
| **I14** Privacy, minimization and disclosure | [002.810](#002--l-rights), [002.813](#002--l-rights), [094.715](#094--l-security-data) | **G4** · Linkability and reconstruction risk made explicit | Data purpose, recipients and outputs | Reconsider a suppressed count | P-E limited audit, P-018 isolation | Linked · safety | Demonstrate only essential fields in outputs and logs and review combined disclosures, including aggregates |
| **I15** Retention, deletion and restoration | [002.814](#002--l-rights), [094.714](#094--l-security-data), [105.791](#105--l-documents-change) | **P4** · Copies and expiry modeled, effective purge unproven | Add independent inventory of derivatives | Track late backup and deletion evidence | P-D no timed expiry | Use · privacy | Account for source, derived export, trace and backup, verify expiry and prevent reappearance after restore |
| **I16** Defensive URL and destination enforcement | [092.702](#092--l-security-network), [092.703](#092--l-security-network), [092.704](#092--l-security-network) | **G4** · Pure local decisions distinguish structure and authority | Origins, policy and verified transport boundary | Paper decision and URL checks | P-012 local origin, path and query checks, HTTP-002 bounded | Use · scope | Given preclassified routes, reject missing or disallowed decisions before access and record the authorized scope at each hop |
| **I17** Address classification and resolution binding | [092.705](#092--l-security-network), [092.706](#092--l-security-network), [034.442](#034--l-net-transport) | **G4** · Assumptions clearly stated, no enforcement proof | Add independent confirmation of the policy boundary | Classify supplied address and time evidence | None directly | None | Distinguish name lifetime, authorization expiry and endpoint evidence on synthetic records. Escalate unproven enforcement |
| **I18** Secrets, permissions and safe diagnostics | [093.707](#093--l-security-secrets), [093.708](#093--l-security-secrets), [093.709](#093--l-security-secrets) | **G4** · Synthetic least-privilege and nested-error cases | Role, field allowlist and information lifetime | Minimize role matrix and outputs | P-E brief only | Use · privacy | Demonstrate a fictional role loses authority on expiry. Confirm the same minimal disclosure in normal, error and exported output |
| **I19** Dependency and supply-chain practice | [093.710](#093--l-security-secrets), [093.711](#093--l-security-secrets), [015.433](#015--l-node-packages) | **P4** · Build and provenance decisions, direct-import drift | Add dependency ownership and version evidence | Reject a report for the wrong artifact | P-009 packaging brief | None | Match the approved package set to the actual running artifact and detect an undeclared required import |
| **I20** Browser isolation and input handling | [094.712](#094--l-security-data), [094.713](#094--l-security-data), [094.716](#094--l-security-data) | **W4** · Real contexts and strict local guards, wider containment separate | Trust boundaries and allowed data flow | Test a shared-context negative control | P-018, P-025 | Linked · safety for input | Demonstrate per-task state separation and explicit rejection of out-of-contract fields before persistence |
| **I21** Documentation research and source evaluation | [105.793](#105--l-documents-change), [045.01](#045--l-api-contracts), [005.01](#005--l-local-versions) | **P4** · Source policy and cards exist, independent retrieval under-assessed | Add claim, edition and dated verification | Compare contracts and write reproduction | P-B and P-D lack a specific official lookup task | Use · documentation | Find an authoritative section, explain a version caveat, reproduce the behavior and report a conflicting example |
| **I22** Maintenance and change response | [105.786](#105--l-documents-change), [105.787](#105--l-documents-change), [105.793](#105--l-documents-change), [098.740](#098--l-ops-recovery) | **P4** · Crossed input and parser comparison useful | Add responsible owner and second release | Two-by-two diagnosis | P-014 and P-024 narrow changes | Use · shifted layout | Diagnose an unknown change, retain the failed case, ship a compatible local fix and verify rollback |
| **I23** Integrated problem solving and defense | [108.01](#108--l-capstone), [102.762](#102--l-distributed-guarantees), [098.740](#098--l-ops-recovery) | **P5** · Strong local rehearsal, public solution and lower minimum | Add unseen intake, readiness and independent reviewers | F-001 proposal and two submissions | P-E rehearsal, IP reference | Linked · defense | Build, operate and explain an independently assigned source with a changed constraint, measured recovery and accepted review |
| **I24** Research uncertainty and communication | [003.01](#003--l-web-evidence), [105.793](#105--l-documents-change), [108.01](#108--l-capstone) | **P4** · Evidence gaps can be reported, few independent defenses | Add challenge by a technical peer | State unknown versus a witnessed absence | P-D explicit unread content | Use · limitations | Separate observed facts, assumptions, failed checks and unverified claims in a report another reviewer can reproduce |

## Trace from concept to evidence

The unique key is the Reader ordinal plus the last component of the concept ID. The repeated suffix `01` is disambiguated by the lesson. Line numbers are inclusive and start at 1. The body and plan span are common to that lesson. The drill and sheet columns give line ranges in the two paths directly above each table. Use the ID to locate the topic within the body, which may treat several concepts together.

- **C**, **E** and **A** are line ranges in `docs/curriculum/data/concepts.json`, `docs/curriculum/data/exercises.json` and `docs/curriculum/data/assessments.json` respectively. The plan is in `docs/curriculum/data/lessons.json`. **Rows** reverses the main index.
- **Target and projects** records the catalog claim only. L3, L4 and L5 occur 153, 262 and 4 times. Assignment alone does not mean a project tests the concept. A dash indicates no listed item or explicit final link in that column.
- **Sheet match** is exact equality of task, input, artifact and ordered criteria across those contracts and the Reader worksheet. All four fields agree in 353 cases. In 66 the four differ. “Variant” requires an equivalence or revision decision. The [worksheet review](ASSESSMENT_AND_MASTERY_AUDIT.md#worksheet-variant-review) compares all 66 against their intended decisions. No claim of automatic semantic inequality follows from the string test.
- **Source** compares the worksheet URL with the assigned registry after stripping only the fragment and one trailing slash. Direct means one of the assigned sources (114), Other means registered elsewhere (38), Outside means no registry URL matched (267). The R number resolves in [reference verification](REFERENCE_VERIFICATION.md). Inspect the specific sheet before deciding that a difference matters. The source comparison is separate from task equality.
- **F-001** gives the area and minimum if explicitly linked by ID in the worksheet. Assessment IDs and target levels match the linked concepts. An indirect use in the brief is not an explicit link.

### 001 · L-orientation

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-001) · [Domain totals](#what-the-map-shows)

Body `content/lessons/start.json:2-229` · plan `docs/curriculum/data/lessons.json:4-87` · drill `content/drills/01.json` · sheet `content/assessments/orientation.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 001.319 | `C-orientation-319` | A01 | 4–32 | 2–8 | 2–14 | 4–16 | 4–52 | L4 · P-001 | Variant | Direct R045 | — |
| 001.320 | `C-orientation-320` | A02, G19 | 33–63 | 9–15 | 15–27 | 17–29 | 53–101 | L4 · P-001 | Variant | Other R105 | — |
| 001.321 | `C-orientation-321` | A01 | 64–92 | 16–22 | 28–40 | 30–42 | 102–150 | L4 · P-001 | Variant | Outside | — |
| 001.322 | `C-orientation-322` | A03, I12 | 93–121 | 23–29 | 41–53 | 43–55 | 151–199 | L4 · P-001 | Variant | Outside | — |
| 001.323 | `C-orientation-323` | A02 | 122–150 | 30–36 | 54–66 | 56–68 | 200–248 | L4 · P-001 | Variant | Other R041 | — |
| 001.324 | `C-orientation-324` | A03 | 151–179 | 37–43 | 67–79 | 69–81 | 249–297 | L4 · P-001 | Variant | Other R041 | — |
| 001.325 | `C-orientation-325` | A03 | 180–211 | 44–50 | 80–92 | 82–94 | 298–346 | L4 · P-001 | Variant | Other R105 | — |
| 001.326 | `C-orientation-326` | A04 | 212–242 | 51–57 | 93–105 | 95–107 | 347–395 | L4 · P-001 | Variant | Other R105 | — |
| 001.327 | `C-orientation-327` | A04 | 243–273 | 58–64 | 106–118 | 108–120 | 396–444 | L4 · P-001 | Variant | Outside | — |
| 001.328 | `C-orientation-328` | A01 | 274–304 | 65–71 | 119–131 | 121–133 | 445–493 | L4 · P-001 | Variant | Direct R106 | — |

### 002 · L-rights

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-002) · [Domain totals](#what-the-map-shows)

Body `content/lessons/start.json:230-487` · plan `docs/curriculum/data/lessons.json:88-193` · drill `content/drills/01.json` · sheet `content/assessments/rights.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 002.807 | `C-rights-807` | I11 | 305–334 | 72–78 | 2–14 | 134–146 | 494–537 | L4 · P-003 | Variant | Outside | permit L4 |
| 002.808 | `C-rights-808` | I12 | 335–364 | 79–85 | 15–27 | 147–159 | 538–581 | L4 · P-003 | Variant | Outside | — |
| 002.809 | `C-rights-809` | I13 | 365–394 | 86–92 | 28–40 | 160–172 | 582–625 | L4 · P-003 | Variant | Direct R056 | — |
| 002.810 | `C-rights-810` | I14 | 395–424 | 93–99 | 41–53 | 173–185 | 626–669 | L4 · P-003 | Variant | Direct R106 | — |
| 002.811 | `C-rights-811` | I12 | 425–454 | 100–106 | 54–66 | 186–198 | 670–713 | L4 · P-003 | Variant | Outside | — |
| 002.812 | `C-rights-812` | I12 | 455–484 | 107–113 | 67–79 | 199–211 | 714–757 | L4 · P-003 | Variant | Outside | — |
| 002.813 | `C-rights-813` | I14 | 485–514 | 114–120 | 80–92 | 212–224 | 758–801 | L4 · P-003 | Variant | Outside | — |
| 002.814 | `C-rights-814` | I15 | 515–544 | 121–127 | 93–105 | 225–237 | 802–845 | L4 · P-003 | Variant | Direct R106 | — |
| 002.816 | `C-rights-816` | C07, I11 | 545–574 | 135–141 | 106–118 | 238–250 | 846–889 | L4 · P-003 | Variant | Outside | — |
| 002.815 | `C-rights-815` | C27 | 575–603 | 128–134 | 119–131 | 251–263 | 890–937 | L4 · P-003 | Variant | Outside | permit L4 |

### 003 · L-web-evidence

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-003) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-start.json:2-158` · plan `docs/curriculum/data/lessons.json:194-234` · drill `content/drills/expansion-start.json` · sheet `content/assessments/start.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 003.01 | `C-web-evidence-01` | A05, I24 | 604–634 | 2–8 | 2–14 | 264–276 | 938–976 | L3 · P-015 | Variant | Direct R021 | — |

### 004 · L-workbench

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-004) · [Domain totals](#what-the-map-shows)

Body `content/lessons/start.json:488-698` · plan `docs/curriculum/data/lessons.json:235-270` · drill `content/drills/01.json` · sheet `content/assessments/start.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 004.01 | `C-workbench-01` | B01 | 635–664 | 142–148 | 15–27 | 277–289 | 977–1016 | L3 · P-001 | Same | Outside | — |

### 005 · L-local-versions

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-005) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-start.json:159-308` · plan `docs/curriculum/data/lessons.json:271-306` · drill `content/drills/expansion-start.json` · sheet `content/assessments/start.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 005.01 | `C-local-versions-01` | B02, I21 | 665–695 | 9–15 | 28–40 | 290–302 | 1017–1055 | L3 · P-009 | Variant | Direct R022 | — |

### 006 · L-js-values

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-006) · [Domain totals](#what-the-map-shows)

Body `content/lessons/js.json:2-208` · plan `docs/curriculum/data/lessons.json:307-349` · drill `content/drills/01.json` · sheet `content/assessments/js.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 006.336 | `C-js-values-336` | B03 | 696–725 | 149–155 | 2–14 | 303–315 | 1056–1095 | L3 · P-001 | Same | Outside | — |
| 006.337 | `C-js-values-337` | B03 | 726–755 | 156–162 | 15–27 | 316–328 | 1096–1135 | L3 · P-001 | Same | Other R086 | — |
| 006.338 | `C-js-values-338` | B03 | 756–785 | 163–169 | 28–40 | 329–341 | 1136–1175 | L3 · P-001 | Same | Outside | — |
| 006.339 | `C-js-values-339` | B03 | 786–815 | 170–176 | 41–53 | 342–354 | 1176–1215 | L3 · P-001 | Same | Outside | — |
| 006.340 | `C-js-values-340` | B03 | 816–845 | 177–183 | 54–66 | 355–367 | 1216–1255 | L3 · P-001 | Same | Outside | — |

### 007 · L-js-control-flow

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-007) · [Domain totals](#what-the-map-shows)

Body `content/lessons/js.json:209-418` · plan `docs/curriculum/data/lessons.json:350-393` · drill `content/drills/01.json` · sheet `content/assessments/start.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 007.01 | `C-js-control-flow-01` | B04 | 846–877 | 184–190 | 41–53 | 368–380 | 1256–1299 | L3 · P-010 | Variant | Outside | — |

### 008 · L-js-functions

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-008) · [Domain totals](#what-the-map-shows)

Body `content/lessons/js.json:419-611` · plan `docs/curriculum/data/lessons.json:394-436` · drill `content/drills/01.json` · sheet `content/assessments/js.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 008.341 | `C-js-functions-341` | B05 | 878–907 | 191–197 | 67–79 | 381–393 | 1300–1339 | L3 · P-005 | Same | Outside | — |
| 008.342 | `C-js-functions-342` | B05 | 908–937 | 198–204 | 80–92 | 394–406 | 1340–1379 | L3 · P-005 | Same | Outside | — |
| 008.343 | `C-js-functions-343` | B05 | 938–965 | 205–211 | 93–105 | 407–419 | 1380–1419 | L3 · P-005 | Same | Outside | — |
| 008.344 | `C-js-functions-344` | B05 | 966–993 | 212–218 | 106–118 | 420–432 | 1420–1459 | L3 · P-005 | Same | Outside | — |
| 008.345 | `C-js-functions-345` | B05 | 994–1021 | 219–225 | 119–131 | 433–445 | 1460–1499 | L3 · P-005 | Same | Outside | — |

### 009 · L-js-objects

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-009) · [Domain totals](#what-the-map-shows)

Body `content/lessons/js.json:612-727` · plan `docs/curriculum/data/lessons.json:437-479` · drill `content/drills/01.json` · sheet `content/assessments/js.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 009.346 | `C-js-objects-346` | B06 | 1022–1049 | 226–232 | 132–144 | 446–458 | 1500–1539 | L3 · P-002 | Same | Outside | — |
| 009.347 | `C-js-objects-347` | B06 | 1050–1077 | 233–239 | 145–157 | 459–471 | 1540–1579 | L3 · P-002 | Same | Outside | — |
| 009.348 | `C-js-objects-348` | B06 | 1078–1105 | 240–246 | 158–170 | 472–484 | 1580–1619 | L3 · P-002 | Same | Outside | — |
| 009.349 | `C-js-objects-349` | B06 | 1106–1135 | 247–253 | 171–183 | 485–497 | 1620–1659 | L3 · P-002 | Same | Outside | — |
| 009.350 | `C-js-objects-350` | B06 | 1136–1166 | 254–260 | 184–196 | 498–510 | 1660–1699 | L3 · P-002 | Same | Outside | — |

### 010 · L-js-records

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-010) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-bridges.json:2-163` · plan `docs/curriculum/data/lessons.json:480-520` · drill `content/drills/expansion-bridges.json` · sheet `content/assessments/expansion-bridges.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 010.01 | `C-js-records-01` | B07 | 1167–1200 | 2–8 | 2–14 | 511–523 | 1700–1738 | L3 · P-002 | Variant | Direct R002 | — |

### 011 · L-js-collections

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-011) · [Domain totals](#what-the-map-shows)

Body `content/lessons/js.json:728-829` · plan `docs/curriculum/data/lessons.json:521-564` · drill `content/drills/01.json` · sheet `content/assessments/start.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 011.01 | `C-js-collections-01` | B08 | 1201–1230 | 261–267 | 54–66 | 524–536 | 1739–1782 | L3 · P-010 | Variant | Outside | — |

### 012 · L-js-text

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-012) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-bridges.json:164-316` · plan `docs/curriculum/data/lessons.json:565-605` · drill `content/drills/expansion-bridges.json` · sheet `content/assessments/expansion-bridges.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 012.01 | `C-js-text-01` | B09 | 1231–1263 | 9–15 | 15–27 | 537–549 | 1783–1821 | L3 · P-006 | Variant | Direct R005 | — |

### 013 · L-js-modules

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-013) · [Domain totals](#what-the-map-shows)

Body `content/lessons/js.json:830-924` · plan `docs/curriculum/data/lessons.json:606-650` · drill `content/drills/01.json` · sheet `content/assessments/js.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 013.351 | `C-js-modules-351` | B10 | 1264–1294 | 268–274 | 197–209 | 550–562 | 1822–1861 | L3 · P-009 | Same | Outside | — |
| 013.352 | `C-js-modules-352` | B10 | 1295–1326 | 275–281 | 210–222 | 563–575 | 1862–1901 | L3 · P-009 | Same | Outside | — |

### 014 · L-js-json

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-014) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-bridges.json:317-467` · plan `docs/curriculum/data/lessons.json:651-691` · drill `content/drills/expansion-bridges.json` · sheet `content/assessments/expansion-bridges.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 014.01 | `C-js-json-01` | B11, B30, D08 | 1327–1360 | 16–22 | 28–40 | 576–588 | 1902–1940 | L3 · P-004 | Variant | Direct R011 | — |

### 015 · L-node-packages

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-015) · [Domain totals](#what-the-map-shows)

Body `content/lessons/js.json:925-1047` · plan `docs/curriculum/data/lessons.json:692-736` · drill `content/drills/01.json` · sheet `content/assessments/js.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 015.433 | `C-node-packages-433` | B12, I19 | 1361–1391 | 282–288 | 223–235 | 589–601 | 1941–1980 | L3 · P-009 | Same | Outside | — |
| 015.434 | `C-node-packages-434` | B12 | 1392–1421 | 289–295 | 236–248 | 602–614 | 1981–2020 | L3 · P-009 | Same | Outside | — |

### 016 · L-js-iteration

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-016) · [Domain totals](#what-the-map-shows)

Body `content/lessons/js.json:1048-1149` · plan `docs/curriculum/data/lessons.json:737-785` · drill `content/drills/01.json` · sheet `content/assessments/js.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 016.353 | `C-js-iteration-353` | B13 | 1422–1453 | 296–302 | 249–261 | 615–627 | 2021–2060 | L3 · P-005 | Same | Outside | — |

### 017 · L-js-runtime

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-017) · [Domain totals](#what-the-map-shows)

Body `content/lessons/js.json:1150-1262` · plan `docs/curriculum/data/lessons.json:786-837` · drill `content/drills/01.json` · sheet `content/assessments/js.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 017.354 | `C-js-runtime-354` | B14 | 1454–1485 | 303–309 | 262–274 | 628–640 | 2061–2100 | L3 · P-017 | Same | Outside | — |
| 017.355 | `C-js-runtime-355` | B14 | 1486–1517 | 310–316 | 275–287 | 641–653 | 2101–2140 | L3 · P-017 | Same | Outside | — |
| 017.356 | `C-js-runtime-356` | B14 | 1518–1548 | 317–323 | 288–300 | 654–666 | 2141–2180 | L3 · P-017 | Same | Outside | — |
| 017.357 | `C-js-runtime-357` | B14 | 1549–1579 | 324–330 | 301–313 | 667–679 | 2181–2220 | L3 · P-017 | Same | Outside | — |

### 018 · L-async-promise

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-018) · [Domain totals](#what-the-map-shows)

Body `content/lessons/async-ts.json:2-61` · plan `docs/curriculum/data/lessons.json:838-884` · drill `content/drills/02.json` · sheet `content/assessments/async.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 018.363 | `C-async-promise-363` | B15 | 1580–1609 | 2–8 | 2–14 | 680–692 | 2221–2260 | L3 · P-010 | Same | Outside | — |
| 018.364 | `C-async-promise-364` | B15 | 1610–1640 | 9–15 | 15–27 | 693–705 | 2261–2300 | L3 · P-010 | Same | Outside | — |
| 018.365 | `C-async-promise-365` | B15 | 1641–1670 | 16–22 | 28–40 | 706–718 | 2301–2340 | L3 · P-010 | Same | Outside | — |
| 018.366 | `C-async-promise-366` | B15 | 1671–1698 | 23–29 | 41–53 | 719–731 | 2341–2380 | L3 · P-010 | Same | Outside | — |

### 019 · L-async-composition

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-019) · [Domain totals](#what-the-map-shows)

Body `content/lessons/async-ts.json:62-121` · plan `docs/curriculum/data/lessons.json:885-931` · drill `content/drills/02.json` · sheet `content/assessments/async.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 019.367 | `C-async-composition-367` | B16 | 1699–1729 | 30–36 | 54–66 | 732–744 | 2381–2420 | L3 · P-010 | Same | Outside | — |
| 019.368 | `C-async-composition-368` | B16 | 1730–1760 | 37–43 | 67–79 | 745–757 | 2421–2460 | L3 · P-010 | Same | Outside | — |
| 019.369 | `C-async-composition-369` | B16 | 1761–1790 | 44–50 | 80–92 | 758–770 | 2461–2500 | L3 · P-010 | Same | Outside | — |
| 019.370 | `C-async-composition-370` | B16 | 1791–1821 | 51–57 | 93–105 | 771–783 | 2501–2540 | L3 · P-010 | Same | Outside | — |

### 020 · L-async-order

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-020) · [Domain totals](#what-the-map-shows)

Body `content/lessons/async-ts.json:122-181` · plan `docs/curriculum/data/lessons.json:932-974` · drill `content/drills/02.json` · sheet `content/assessments/async.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 020.371 | `C-async-order-371` | B17 | 1822–1851 | 58–64 | 106–118 | 784–796 | 2541–2580 | L3 · P-011 | Same | Other R094 | — |
| 020.372 | `C-async-order-372` | B17 | 1852–1881 | 65–71 | 119–131 | 797–809 | 2581–2620 | L3 · P-011 | Same | Outside | — |
| 020.373 | `C-async-order-373` | B17 | 1882–1911 | 72–78 | 132–144 | 810–822 | 2621–2660 | L3 · P-011 | Same | Outside | — |

### 021 · L-async-cancel

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-021) · [Domain totals](#what-the-map-shows)

Body `content/lessons/async-ts.json:182-241` · plan `docs/curriculum/data/lessons.json:975-1020` · drill `content/drills/02.json` · sheet `content/assessments/async.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 021.374 | `C-async-cancel-374` | B18 | 1912–1942 | 79–85 | 145–157 | 823–835 | 2661–2700 | L4 · P-011 | Same | Direct R050 | — |
| 021.375 | `C-async-cancel-375` | B18 | 1943–1973 | 86–92 | 158–170 | 836–848 | 2701–2740 | L4 · P-011 | Same | Direct R050 | — |
| 021.376 | `C-async-cancel-376` | B18 | 1974–2005 | 93–99 | 171–183 | 849–861 | 2741–2780 | L4 · P-011 | Same | Direct R096 | — |

### 022 · L-async-budget

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-022) · [Domain totals](#what-the-map-shows)

Body `content/lessons/async-ts.json:242-298` · plan `docs/curriculum/data/lessons.json:1021-1070` · drill `content/drills/02.json` · sheet `content/assessments/async.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 022.377 | `C-async-budget-377` | B19 | 2006–2034 | 100–106 | 184–196 | 862–874 | 2781–2820 | L4 · P-011 | Same | Other R014 | — |
| 022.378 | `C-async-budget-378` | B19 | 2035–2063 | 107–113 | 197–209 | 875–887 | 2821–2860 | L4 · P-011 | Same | Other R093 | — |
| 022.379 | `C-async-budget-379` | B19 | 2064–2095 | 114–120 | 210–222 | 888–900 | 2861–2900 | L4 · P-011 | Same | Outside | — |
| 022.380 | `C-async-budget-380` | B19 | 2096–2126 | 121–127 | 223–235 | 901–913 | 2901–2940 | L4 · P-011 | Same | Other R057 | — |
| 022.381 | `C-async-budget-381` | B19 | 2127–2155 | 128–134 | 236–248 | 914–926 | 2941–2980 | L4 · P-011 | Same | Outside | — |

### 023 · L-ts-foundation

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-023) · [Domain totals](#what-the-map-shows)

Body `content/lessons/async-ts.json:299-362` · plan `docs/curriculum/data/lessons.json:1071-1131` · drill `content/drills/02.json` · sheet `content/assessments/typescript.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 023.387 | `C-ts-foundation-387` | B20 | 2156–2185 | 135–141 | 2–14 | 927–939 | 2981–3023 | L3 · P-004 | Variant | Outside | — |
| 023.388 | `C-ts-foundation-388` | B20 | 2186–2215 | 142–148 | 15–27 | 940–952 | 3024–3066 | L3 · P-004 | Variant | Outside | — |
| 023.389 | `C-ts-foundation-389` | B20 | 2216–2245 | 149–155 | 28–40 | 953–965 | 3067–3109 | L3 · P-004 | Variant | Outside | — |
| 023.390 | `C-ts-foundation-390` | B20 | 2246–2275 | 156–162 | 41–53 | 966–978 | 3110–3152 | L3 · P-004 | Variant | Direct R088 | — |
| 023.391 | `C-ts-foundation-391` | B20 | 2276–2305 | 163–169 | 54–66 | 979–991 | 3153–3195 | L3 · P-004 | Variant | Direct R048 | — |

### 024 · L-ts-generics

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-024) · [Domain totals](#what-the-map-shows)

Body `content/lessons/async-ts.json:363-428` · plan `docs/curriculum/data/lessons.json:1132-1177` · drill `content/drills/02.json` · sheet `content/assessments/typescript.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 024.392 | `C-ts-generics-392` | B21 | 2306–2335 | 170–176 | 67–79 | 992–1004 | 3196–3238 | L3 · P-006 | Variant | Direct R089 | — |
| 024.393 | `C-ts-generics-393` | B21 | 2336–2366 | 177–183 | 80–92 | 1005–1017 | 3239–3281 | L3 · P-006 | Variant | Direct R089 | — |
| 024.394 | `C-ts-generics-394` | B21 | 2367–2398 | 184–190 | 93–105 | 1018–1031 | 3282–3325 | L3 · P-006 | Variant | Outside | — |
| 024.395 | `C-ts-generics-395` | B21 | 2399–2428 | 191–197 | 106–118 | 1032–1044 | 3326–3368 | L3 · P-006 | Variant | Outside | — |
| 024.396 | `C-ts-generics-396` | B21 | 2429–2458 | 198–204 | 119–131 | 1045–1057 | 3369–3412 | L3 · P-006 | Variant | Outside | — |

### 025 · L-ts-boundary

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-025) · [Domain totals](#what-the-map-shows)

Body `content/lessons/async-ts.json:429-495` · plan `docs/curriculum/data/lessons.json:1178-1225` · drill `content/drills/02.json` · sheet `content/assessments/typescript.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 025.397 | `C-ts-boundary-397` | B22 | 2459–2488 | 205–211 | 132–144 | 1058–1070 | 3413–3455 | L3 · P-006 | Variant | Direct R048 | — |
| 025.398 | `C-ts-boundary-398` | B22 | 2489–2518 | 212–218 | 145–157 | 1071–1083 | 3456–3498 | L3 · P-006 | Variant | Direct R048 | — |
| 025.399 | `C-ts-boundary-399` | B22 | 2519–2548 | 219–225 | 158–170 | 1084–1096 | 3499–3542 | L3 · P-006 | Variant | Outside | — |
| 025.400 | `C-ts-boundary-400` | B22 | 2549–2578 | 226–232 | 171–183 | 1097–1109 | 3543–3585 | L3 · P-006 | Variant | Direct R088 | — |
| 025.401 | `C-ts-boundary-401` | B22 | 2579–2608 | 233–239 | 184–196 | 1110–1122 | 3586–3628 | L3 · P-006 | Variant | Outside | — |
| 025.402 | `C-ts-boundary-402` | B22 | 2609–2639 | 240–246 | 197–209 | 1123–1135 | 3629–3671 | L3 · P-006 | Variant | Direct R048 | — |
| 025.403 | `C-ts-boundary-403` | B22 | 2640–2667 | 247–253 | 210–222 | 1136–1148 | 3672–3714 | L3 · P-006 | Variant | Outside | — |

### 026 · L-ts-toolchain

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-026) · [Domain totals](#what-the-map-shows)

Body `content/lessons/async-ts.json:496-568` · plan `docs/curriculum/data/lessons.json:1226-1276` · drill `content/drills/02.json` · sheet `content/assessments/typescript.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 026.404 | `C-ts-toolchain-404` | B23 | 2668–2695 | 254–260 | 223–235 | 1149–1161 | 3715–3758 | L4 · P-009 | Variant | Outside | — |
| 026.405 | `C-ts-toolchain-405` | B23 | 2696–2723 | 261–267 | 236–248 | 1162–1174 | 3759–3801 | L4 · P-009 | Variant | Outside | — |
| 026.406 | `C-ts-toolchain-406` | B23 | 2724–2751 | 268–274 | 249–261 | 1175–1187 | 3802–3845 | L4 · P-009 | Variant | Outside | — |
| 026.407 | `C-ts-toolchain-407` | B23 | 2752–2782 | 275–281 | 262–274 | 1188–1200 | 3846–3889 | L4 · P-009 | Variant | Outside | — |
| 026.408 | `C-ts-toolchain-408` | B23 | 2783–2813 | 282–288 | 275–287 | 1201–1213 | 3890–3934 | L4 · P-009 | Variant | Outside | — |

### 027 · L-ts-validation

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-027) · [Domain totals](#what-the-map-shows)

Body `content/lessons/async-ts.json:569-631` · plan `docs/curriculum/data/lessons.json:1277-1326` · drill `content/drills/02.json` · sheet `content/assessments/typescript.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 027.409 | `C-ts-validation-409` | B24, B30 | 2814–2845 | 289–295 | 288–300 | 1214–1226 | 3935–3978 | L3 · P-006 | Variant | Outside | — |
| 027.410 | `C-ts-validation-410` | B24 | 2846–2876 | 296–302 | 301–313 | 1227–1239 | 3979–4022 | L3 · P-006 | Variant | Direct R064 | — |

### 028 · L-node-runtime

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-028) · [Domain totals](#what-the-map-shows)

Body `content/lessons/node.json:2-70` · plan `docs/curriculum/data/lessons.json:1327-1372` · drill `content/drills/03.json` · sheet `content/assessments/node.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 028.416 | `C-node-runtime-416` | B25 | 2877–2907 | 2–8 | 2–14 | 1240–1252 | 4023–4062 | L4 · P-013 | Same | Outside | — |
| 028.417 | `C-node-runtime-417` | B25 | 2908–2936 | 9–15 | 15–27 | 1253–1265 | 4063–4102 | L4 · P-013 | Same | Outside | — |
| 028.418 | `C-node-runtime-418` | B25 | 2937–2965 | 16–22 | 28–40 | 1266–1278 | 4103–4142 | L4 · P-013 | Same | Outside | — |
| 028.419 | `C-node-runtime-419` | B17 | 2966–2996 | 23–29 | 41–53 | 1279–1291 | 4143–4182 | L4 · P-013 | Same | Direct R096 | — |
| 028.420 | `C-node-runtime-420` | B25 | 2997–3025 | 30–36 | 54–66 | 1292–1304 | 4183–4222 | L4 · P-013 | Same | Outside | — |
| 028.421 | `C-node-runtime-421` | B25 | 3026–3054 | 37–43 | 67–79 | 1305–1317 | 4223–4262 | L4 · P-013 | Same | Outside | — |

### 029 · L-node-io

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-029) · [Domain totals](#what-the-map-shows)

Body `content/lessons/node.json:71-141` · plan `docs/curriculum/data/lessons.json:1373-1423` · drill `content/drills/03.json` · sheet `content/assessments/node.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 029.422 | `C-node-io-422` | B26 | 3055–3084 | 44–50 | 80–92 | 1318–1330 | 4263–4302 | L3 · P-007 | Same | Direct R091 | — |
| 029.423 | `C-node-io-423` | B26, C19 | 3085–3115 | 51–57 | 93–105 | 1331–1343 | 4303–4342 | L3 · P-007 | Same | Direct R092 | — |
| 029.424 | `C-node-io-424` | B26 | 3116–3143 | 58–64 | 106–118 | 1344–1356 | 4343–4382 | L3 · P-007 | Same | Outside | — |

### 030 · L-node-workers

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-030) · [Domain totals](#what-the-map-shows)

Body `content/lessons/node.json:142-199` · plan `docs/curriculum/data/lessons.json:1424-1478` · drill `content/drills/03.json` · sheet `content/assessments/node.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 030.425 | `C-node-workers-425` | B27 | 3144–3174 | 65–71 | 119–131 | 1357–1369 | 4383–4422 | L4 · P-C | Same | Outside | — |
| 030.426 | `C-node-workers-426` | B27 | 3175–3206 | 72–78 | 132–144 | 1370–1382 | 4423–4462 | L4 · P-C | Same | Direct R093 | — |

### 031 · L-node-lifecycle

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-031) · [Domain totals](#what-the-map-shows)

Body `content/lessons/node.json:200-257` · plan `docs/curriculum/data/lessons.json:1479-1530` · drill `content/drills/03.json` · sheet `content/assessments/node.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 031.427 | `C-node-lifecycle-427` | B28 | 3207–3236 | 79–85 | 145–157 | 1383–1395 | 4463–4502 | L4 · P-023 | Same | Outside | — |
| 031.428 | `C-node-lifecycle-428` | B28 | 3237–3266 | 86–92 | 158–170 | 1396–1408 | 4503–4542 | L4 · P-023 | Same | Other R096 | — |
| 031.429 | `C-node-lifecycle-429` | B28 | 3267–3296 | 93–99 | 171–183 | 1409–1421 | 4543–4582 | L4 · P-023 | Same | Outside | — |
| 031.430 | `C-node-lifecycle-430` | B28 | 3297–3326 | 100–106 | 184–196 | 1422–1434 | 4583–4622 | L4 · P-023 | Same | Outside | — |

### 032 · L-node-network

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-032) · [Domain totals](#what-the-map-shows)

Body `content/lessons/node.json:258-315` · plan `docs/curriculum/data/lessons.json:1531-1580` · drill `content/drills/03.json` · sheet `content/assessments/node.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 032.431 | `C-node-network-431` | A06, A11 | 3327–3358 | 107–113 | 197–209 | 1435–1447 | 4623–4662 | L3 · P-022 | Same | Outside | — |
| 032.432 | `C-node-network-432` | A06 | 3359–3391 | 114–120 | 210–222 | 1448–1460 | 4663–4702 | L3 · P-022 | Same | Direct R095 | — |

### 033 · L-node-debug

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-033) · [Domain totals](#what-the-map-shows)

Body `content/lessons/node.json:316-380` · plan `docs/curriculum/data/lessons.json:1581-1625` · drill `content/drills/03.json` · sheet `content/assessments/node.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 033.435 | `C-node-debug-435` | B29 | 3392–3419 | 121–127 | 223–235 | 1461–1473 | 4703–4742 | L3 · P-017 | Same | Outside | — |
| 033.436 | `C-node-debug-436` | B29 | 3420–3450 | 128–134 | 236–248 | 1474–1486 | 4743–4782 | L3 · P-017 | Same | Outside | — |

### 034 · L-net-transport

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-034) · [Domain totals](#what-the-map-shows)

Body `content/lessons/http.json:2-49` · plan `docs/curriculum/data/lessons.json:1626-1672` · drill `content/drills/03.json` · sheet `content/assessments/http.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 034.442 | `C-net-transport-442` | A09, I17 | 3451–3479 | 135–141 | 2–14 | 1487–1499 | 4783–4822 | L3 · P-022 | Same | Outside | — |
| 034.443 | `C-net-transport-443` | A10 | 3480–3510 | 142–148 | 15–27 | 1500–1512 | 4823–4862 | L3 · P-022 | Same | Outside | — |
| 034.444 | `C-net-transport-444` | A11 | 3511–3539 | 149–155 | 28–40 | 1513–1525 | 4863–4902 | L3 · P-022 | Same | Outside | — |
| 034.445 | `C-net-transport-445` | A12 | 3540–3570 | 156–162 | 41–53 | 1526–1538 | 4903–4942 | L3 · P-022 | Same | Outside | — |

### 035 · L-http-message

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-035) · [Domain totals](#what-the-map-shows)

Body `content/lessons/http.json:50-99` · plan `docs/curriculum/data/lessons.json:1673-1714` · drill `content/drills/03.json` · sheet `content/assessments/http.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 035.449 | `C-http-message-449` | A05, A06 | 3571–3600 | 163–169 | 54–66 | 1539–1551 | 4943–4982 | L3 · P-004 | Same | Direct R051 | — |
| 035.450 | `C-http-message-450` | C01 | 3601–3628 | 170–176 | 67–79 | 1552–1564 | 4983–5022 | L3 · P-004 | Same | Direct R051 | — |
| 035.451 | `C-http-message-451` | C03 | 3629–3658 | 177–183 | 80–92 | 1565–1577 | 5023–5062 | L3 · P-004 | Same | Direct R051 | — |
| 035.452 | `C-http-message-452` | C02 | 3659–3686 | 184–190 | 93–105 | 1578–1590 | 5063–5102 | L3 · P-004 | Same | Direct R051 | — |

### 036 · L-http-versions

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-036) · [Domain totals](#what-the-map-shows)

Body `content/lessons/http.json:100-154` · plan `docs/curriculum/data/lessons.json:1715-1755` · drill `content/drills/03.json` · sheet `content/assessments/http.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 036.446 | `C-http-versions-446` | A13 | 3687–3717 | 191–197 | 106–118 | 1591–1603 | 5103–5142 | L3 · P-022 | Same | Direct R053 | — |
| 036.447 | `C-http-versions-447` | A13 | 3718–3748 | 198–204 | 119–131 | 1604–1616 | 5143–5182 | L3 · P-022 | Same | Direct R054 | — |
| 036.448 | `C-http-versions-448` | A13 | 3749–3779 | 205–211 | 132–144 | 1617–1629 | 5183–5222 | L3 · P-022 | Same | Direct R055 | — |

### 037 · L-http-url

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-037) · [Domain totals](#what-the-map-shows)

Body `content/lessons/http.json:251-298` · plan `docs/curriculum/data/lessons.json:1756-1795` · drill `content/drills/03.json` · sheet `content/assessments/http.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 037.460 | `C-http-url-460` | A07 | 3780–3810 | 261–267 | 236–248 | 1630–1642 | 5223–5262 | L3 · P-003, P-012 | Same | Direct R059 | — |
| 037.461 | `C-http-url-461` | A08 | 3811–3839 | 268–274 | 249–261 | 1643–1655 | 5263–5302 | L3 · P-003, P-012 | Same | Direct R059 | — |

### 038 · L-http-session

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-038) · [Domain totals](#what-the-map-shows)

Body `content/lessons/http.json:155-202` · plan `docs/curriculum/data/lessons.json:1796-1846` · drill `content/drills/03.json` · sheet `content/assessments/http.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 038.453 | `C-http-session-453` | C05 | 3840–3870 | 212–218 | 145–157 | 1656–1668 | 5303–5342 | L3 · P-018 | Same | Outside | — |
| 038.454 | `C-http-session-454` | C06 | 3871–3899 | 219–225 | 158–170 | 1669–1681 | 5343–5382 | L3 · P-018 | Same | Other R051 | — |
| 038.455 | `C-http-session-455` | C08 | 3900–3932 | 226–232 | 171–183 | 1682–1694 | 5383–5422 | L3 · P-018 | Same | Other R051 | — |

### 039 · L-http-representation

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-039) · [Domain totals](#what-the-map-shows)

Body `content/lessons/http.json:203-250` · plan `docs/curriculum/data/lessons.json:1847-1893` · drill `content/drills/03.json` · sheet `content/assessments/http.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 039.456 | `C-http-representation-456` | C09 | 3933–3962 | 233–239 | 184–196 | 1695–1707 | 5423–5462 | L3 · P-004 | Same | Direct R051 | — |
| 039.457 | `C-http-representation-457` | C10 | 3963–3992 | 240–246 | 197–209 | 1708–1720 | 5463–5502 | L3 · P-004 | Same | Direct R051 | — |
| 039.458 | `C-http-representation-458` | C11 | 3993–4022 | 247–253 | 210–222 | 1721–1733 | 5503–5542 | L3 · P-004 | Same | Outside | — |
| 039.459 | `C-http-representation-459` | C12 | 4023–4052 | 254–260 | 223–235 | 1734–1746 | 5543–5582 | L3 · P-004 | Same | Outside | — |

### 040 · L-time-basics

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-040) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-bridges.json:468-607` · plan `docs/curriculum/data/lessons.json:1894-1939` · drill `content/drills/expansion-bridges.json` · sheet `content/assessments/expansion-bridges.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 040.01 | `C-time-basics-01` | A21, C15, G15 | 4053–4086 | 23–29 | 41–53 | 1747–1759 | 5583–5621 | L3 · P-011 | Variant | Direct R012 | — |

### 041 · L-http-cache

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-041) · [Domain totals](#what-the-map-shows)

Body `content/lessons/http.json:299-346` · plan `docs/curriculum/data/lessons.json:1940-1986` · drill `content/drills/03.json` · sheet `content/assessments/http.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 041.462 | `C-http-cache-462` | C13 | 4087–4116 | 275–281 | 262–274 | 1760–1772 | 5622–5661 | L3 · P-024 | Same | Direct R052 | — |
| 041.463 | `C-http-cache-463` | C14 | 4117–4147 | 282–288 | 275–287 | 1773–1785 | 5662–5701 | L3 · P-024 | Same | Direct R051 | — |
| 041.464 | `C-http-cache-464` | C15 | 4148–4179 | 289–295 | 288–300 | 1786–1798 | 5702–5741 | L3 · P-024 | Same | Direct R051 | — |
| 041.465 | `C-http-cache-465` | C16 | 4180–4210 | 296–302 | 301–313 | 1799–1811 | 5742–5781 | L3 · P-024 | Same | Direct R051 | — |

### 042 · L-http-capacity

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-042) · [Domain totals](#what-the-map-shows)

Body `content/lessons/http.json:347-394` · plan `docs/curriculum/data/lessons.json:1987-2042` · drill `content/drills/04.json` · sheet `content/assessments/http.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 042.466 | `C-http-capacity-466` | C25 | 4211–4241 | 2–8 | 314–326 | 1812–1824 | 5782–5821 | L4 · P-011 | Same | Other R095 | — |
| 042.467 | `C-http-capacity-467` | C17 | 4242–4270 | 9–15 | 327–339 | 1825–1837 | 5822–5861 | L4 · P-011 | Same | Other R053 | — |
| 042.468 | `C-http-capacity-468` | C17 | 4271–4299 | 16–22 | 340–352 | 1838–1850 | 5862–5901 | L4 · P-011 | Same | Other R095 | — |
| 042.469 | `C-http-capacity-469` | C27 | 4300–4330 | 23–29 | 353–365 | 1851–1863 | 5902–5941 | L4 · P-011 | Same | Direct R024 | — |
| 042.470 | `C-http-capacity-470` | C27 | 4331–4362 | 30–36 | 366–378 | 1864–1876 | 5942–5981 | L4 · P-011 | Same | Direct R051 | — |
| 042.471 | `C-http-capacity-471` | C26 | 4363–4393 | 37–43 | 379–391 | 1877–1889 | 5982–6021 | L4 · P-011 | Same | Direct R051 | — |

### 043 · L-http-body

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-043) · [Domain totals](#what-the-map-shows)

Body `content/lessons/http.json:395-456` · plan `docs/curriculum/data/lessons.json:2043-2089` · drill `content/drills/04.json` · sheet `content/assessments/http.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 043.472 | `C-http-body-472` | C18 | 4394–4423 | 44–50 | 392–404 | 1890–1902 | 6022–6061 | L3 · P-004 | Same | Direct R053 | — |
| 043.473 | `C-http-body-473` | C19 | 4424–4454 | 51–57 | 405–417 | 1903–1915 | 6062–6101 | L3 · P-004 | Same | Direct R092 | — |
| 043.474 | `C-http-body-474` | C20 | 4455–4484 | 58–64 | 418–430 | 1916–1928 | 6102–6141 | L3 · P-004 | Same | Outside | — |
| 043.475 | `C-http-body-475` | C01, C20 | 4485–4512 | 65–71 | 431–443 | 1929–1941 | 6142–6181 | L3 · P-004 | Same | Outside | — |

### 044 · L-http-api

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-044) · [Domain totals](#what-the-map-shows)

Body `content/lessons/http.json:457-508` · plan `docs/curriculum/data/lessons.json:2090-2133` · drill `content/drills/04.json` · sheet `content/assessments/http.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 044.476 | `C-http-api-476` | C07 | 4513–4541 | 72–78 | 444–456 | 1942–1954 | 6182–6221 | L3 · P-004 | Same | Direct R051 | — |
| 044.477 | `C-http-api-477` | C10, C21 | 4542–4572 | 79–85 | 457–469 | 1955–1967 | 6222–6261 | L3 · P-004 | Same | Outside | — |
| 044.478 | `C-http-api-478` | C21, C22, G01 | 4573–4601 | 86–92 | 470–482 | 1968–1980 | 6262–6301 | L3 · P-004 | Same | Outside | — |

### 045 · L-api-contracts

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-045) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-api.json:2-208` · plan `docs/curriculum/data/lessons.json:2134-2184` · drill `content/drills/expansion-api.json` · sheet `content/assessments/extensions.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 045.01 | `C-api-contracts-01` | A08, C22, G21, I03, I21 | 4602–4637 | 2–8 | 2–14 | 1981–1993 | 6302–6340 | L4 · P-004 | Variant | Direct R016 | — |

### 046 · L-graphql-pages

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-046) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-graphql.json:2-198` · plan `docs/curriculum/data/lessons.json:2185-2225` · drill `content/drills/expansion-graphql.json` · sheet `content/assessments/extensions.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 046.01 | `C-graphql-pages-01` | G01, G02 | 4638–4668 | 2–8 | 15–27 | 1994–2006 | 6341–6379 | L4 · P-B | Variant | Direct R027 | — |

### 047 · L-html-basics

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-047) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-html-basics.json:2-221` · plan `docs/curriculum/data/lessons.json:2226-2271` · drill `content/drills/expansion-html-basics.json` · sheet `content/assessments/extensions.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 047.01 | `C-html-basics-01` | A14, D03 | 4669–4701 | 2–8 | 28–40 | 2007–2019 | 6380–6418 | L3 · P-001 | Variant | Direct R028 | — |

### 048 · L-dom-parsing

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-048) · [Domain totals](#what-the-map-shows)

Body `content/lessons/dom.json:2-103` · plan `docs/curriculum/data/lessons.json:2272-2323` · drill `content/drills/04.json` · sheet `content/assessments/dom.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 048.484 | `C-dom-parsing-484` | A14, D01 | 4702–4733 | 93–99 | 2–14 | 2020–2032 | 6419–6458 | L3 · P-001 | Same | Direct R058 | — |
| 048.485 | `C-dom-parsing-485` | A15 | 4734–4765 | 100–106 | 15–27 | 2033–2045 | 6459–6498 | L3 · P-001 | Same | Direct R057 | — |
| 048.486 | `C-dom-parsing-486` | A16 | 4766–4796 | 107–113 | 28–40 | 2046–2058 | 6499–6538 | L3 · P-001 | Same | Direct R028 | — |
| 048.487 | `C-dom-parsing-487` | A17 | 4797–4827 | 114–120 | 41–53 | 2059–2071 | 6539–6578 | L3 · P-001 | Same | Outside | — |

### 049 · L-browser-render

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-049) · [Domain totals](#what-the-map-shows)

Body `content/lessons/dom.json:104-202` · plan `docs/curriculum/data/lessons.json:2324-2372` · drill `content/drills/04.json` · sheet `content/assessments/dom.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 049.488 | `C-browser-render-488` | A18 | 4828–4858 | 121–127 | 54–66 | 2072–2084 | 6579–6618 | L4 · P-015 | Same | Outside | — |
| 049.489 | `C-browser-render-489` | A18 | 4859–4887 | 128–134 | 67–79 | 2085–2097 | 6619–6658 | L4 · P-015 | Same | Outside | — |
| 049.490 | `C-browser-render-490` | A18 | 4888–4916 | 135–141 | 80–92 | 2098–2110 | 6659–6698 | L4 · P-015 | Same | Outside | — |
| 049.491 | `C-browser-render-491` | A18 | 4917–4947 | 142–148 | 93–105 | 2111–2123 | 6699–6738 | L4 · P-015 | Same | Outside | — |
| 049.492 | `C-browser-render-492` | A19 | 4948–4978 | 149–155 | 106–118 | 2124–2136 | 6739–6778 | L4 · P-015 | Same | Outside | — |
| 049.493 | `C-browser-render-493` | A19 | 4979–5007 | 156–162 | 119–131 | 2137–2149 | 6779–6818 | L4 · P-015 | Same | Outside | — |

### 050 · L-browser-origin

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-050) · [Domain totals](#what-the-map-shows)

Body `content/lessons/dom.json:203-293` · plan `docs/curriculum/data/lessons.json:2373-2417` · drill `content/drills/04.json` · sheet `content/assessments/dom.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 050.494 | `C-browser-origin-494` | A05, E16 | 5008–5035 | 163–169 | 132–144 | 2150–2162 | 6819–6858 | L4 · P-016 | Same | Outside | — |
| 050.495 | `C-browser-origin-495` | E16 | 5036–5063 | 170–176 | 145–157 | 2163–2175 | 6859–6898 | L4 · P-016 | Same | Direct R060 | — |
| 050.496 | `C-browser-origin-496` | E06 | 5064–5093 | 177–183 | 158–170 | 2176–2188 | 6899–6938 | L4 · P-016 | Same | Outside | — |
| 050.497 | `C-browser-origin-497` | E07 | 5094–5123 | 184–190 | 171–183 | 2189–2201 | 6939–6978 | L4 · P-016 | Same | Other R057 | — |
| 050.498 | `C-browser-origin-498` | E17 | 5124–5151 | 191–197 | 184–196 | 2202–2214 | 6979–7018 | L4 · P-016 | Same | Outside | — |

### 051 · L-browser-state

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-051) · [Domain totals](#what-the-map-shows)

Body `content/lessons/dom.json:294-400` · plan `docs/curriculum/data/lessons.json:2418-2475` · drill `content/drills/04.json` · sheet `content/assessments/dom.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 051.499 | `C-browser-state-499` | E02 | 5152–5182 | 198–204 | 197–209 | 2215–2227 | 7019–7058 | L4 · P-015 | Same | Outside | — |
| 051.500 | `C-browser-state-500` | E03 | 5183–5211 | 205–211 | 210–222 | 2228–2240 | 7059–7098 | L4 · P-015 | Same | Outside | — |
| 051.501 | `C-browser-state-501` | E03, E14 | 5212–5240 | 212–218 | 223–235 | 2241–2253 | 7099–7138 | L4 · P-015 | Same | Outside | — |
| 051.502 | `C-browser-state-502` | E18 | 5241–5269 | 219–225 | 236–248 | 2254–2266 | 7139–7178 | L4 · P-015 | Same | Outside | — |
| 051.503 | `C-browser-state-503` | C05 | 5270–5298 | 226–232 | 249–261 | 2267–2279 | 7179–7218 | L4 · P-015 | Same | Outside | — |
| 051.504 | `C-browser-state-504` | E18 | 5299–5329 | 233–239 | 262–274 | 2280–2292 | 7219–7258 | L4 · P-015 | Same | Outside | — |
| 051.505 | `C-browser-state-505` | E18 | 5330–5360 | 240–246 | 275–287 | 2293–2305 | 7259–7298 | L4 · P-015 | Same | Outside | — |
| 051.506 | `C-browser-state-506` | E18 | 5361–5389 | 247–253 | 288–300 | 2306–2318 | 7299–7338 | L4 · P-015 | Same | Outside | — |
| 051.507 | `C-browser-state-507` | A20, E11, E17 | 5390–5418 | 254–260 | 301–313 | 2319–2331 | 7339–7378 | L4 · P-015 | Same | Outside | — |
| 051.508 | `C-browser-state-508` | A20, E13, E14 | 5419–5450 | 261–267 | 314–326 | 2332–2344 | 7379–7418 | L4 · P-015 | Same | Other R057 | — |

### 052 · L-cheerio-select

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-052) · [Domain totals](#what-the-map-shows)

Body `content/lessons/dom.json:401-494` · plan `docs/curriculum/data/lessons.json:2476-2524` · drill `content/drills/05.json` · sheet `content/assessments/dom.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 052.512 | `C-cheerio-select-512` | A20, D01, D09, G05 | 5451–5481 | 2–8 | 327–339 | 2345–2357 | 7419–7458 | L3 · P-001 | Same | Direct R061 | — |
| 052.513 | `C-cheerio-select-513` | A20, D02 | 5482–5512 | 9–15 | 340–352 | 2358–2370 | 7459–7498 | L3 · P-001 | Same | Outside | — |
| 052.514 | `C-cheerio-select-514` | A16, D02 | 5513–5543 | 16–22 | 353–365 | 2371–2383 | 7499–7538 | L3 · P-001 | Same | Direct R028 | — |
| 052.515 | `C-cheerio-select-515` | D02, D03 | 5544–5574 | 23–29 | 366–378 | 2384–2396 | 7539–7578 | L3 · P-001 | Same | Outside | — |

### 053 · L-cheerio-structure

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-053) · [Domain totals](#what-the-map-shows)

Body `content/lessons/dom.json:495-605` · plan `docs/curriculum/data/lessons.json:2525-2572` · drill `content/drills/05.json` · sheet `content/assessments/dom.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 053.516 | `C-cheerio-structure-516` | D04 | 5575–5606 | 30–36 | 379–391 | 2397–2409 | 7579–7618 | L3 · P-002, P-003 | Same | Outside | — |
| 053.517 | `C-cheerio-structure-517` | C24, D05, F02 | 5607–5639 | 37–43 | 392–404 | 2410–2422 | 7619–7658 | L3 · P-002, P-003 | Same | Direct R059 | — |
| 053.518 | `C-cheerio-structure-518` | C20, D05 | 5640–5672 | 44–50 | 405–417 | 2423–2435 | 7659–7698 | L3 · P-002, P-003 | Same | Outside | — |
| 053.519 | `C-cheerio-structure-519` | D04, D06 | 5673–5704 | 51–57 | 418–430 | 2436–2448 | 7699–7738 | L3 · P-002, P-003 | Same | Outside | — |
| 053.520 | `C-cheerio-structure-520` | D04, D06 | 5705–5736 | 58–64 | 431–443 | 2449–2461 | 7739–7778 | L3 · P-002, P-003 | Same | Outside | — |

### 054 · L-cheerio-quality

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-054) · [Domain totals](#what-the-map-shows)

Body `content/lessons/dom.json:606-728` · plan `docs/curriculum/data/lessons.json:2573-2624` · drill `content/drills/05.json` · sheet `content/assessments/dom.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 054.521 | `C-cheerio-quality-521` | A15, D07 | 5737–5768 | 65–71 | 444–456 | 2462–2474 | 7779–7818 | L3 · P-006, P-014 | Same | Outside | — |
| 054.522 | `C-cheerio-quality-522` | A15, D07 | 5769–5798 | 72–78 | 457–469 | 2475–2487 | 7819–7858 | L3 · P-006, P-014 | Same | Direct R058 | — |
| 054.523 | `C-cheerio-quality-523` | C12 | 5799–5830 | 79–85 | 470–482 | 2488–2500 | 7859–7898 | L3 · P-006, P-014 | Same | Outside | — |
| 054.524 | `C-cheerio-quality-524` | D10 | 5831–5860 | 86–92 | 483–495 | 2501–2513 | 7899–7938 | L3 · P-006, P-014 | Same | Outside | — |
| 054.525 | `C-cheerio-quality-525` | D15 | 5861–5890 | 93–99 | 496–508 | 2514–2526 | 7939–7978 | L3 · P-006, P-014 | Same | Outside | — |
| 054.526 | `C-cheerio-quality-526` | D12 | 5891–5920 | 100–106 | 509–521 | 2527–2539 | 7979–8018 | L3 · P-006, P-014 | Same | Outside | — |
| 054.527 | `C-cheerio-quality-527` | D14 | 5921–5950 | 107–113 | 522–534 | 2540–2552 | 8019–8058 | L3 · P-006, P-014 | Same | Outside | — |
| 054.528 | `C-cheerio-quality-528` | D14 | 5951–5980 | 114–120 | 535–547 | 2553–2565 | 8059–8098 | L3 · P-006, P-014 | Same | Outside | — |
| 054.529 | `C-cheerio-quality-529` | D18 | 5981–6012 | 121–127 | 548–560 | 2566–2578 | 8099–8138 | L3 · P-006, P-014 | Same | Outside | data L3 |

### 055 · L-structured-data

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-055) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-structured-data.json:2-163` · plan `docs/curriculum/data/lessons.json:2625-2665` · drill `content/drills/expansion-structured-data.json` · sheet `content/assessments/extensions.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 055.01 | `C-structured-data-01` | D09, G03, G04, G05 | 6013–6046 | 2–8 | 41–53 | 2579–2591 | 8139–8177 | L4 · P-006, P-A | Variant | Direct R017 | — |

### 056 · L-http-client

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-056) · [Domain totals](#what-the-map-shows)

Body `content/lessons/fetch.json:2-110` · plan `docs/curriculum/data/lessons.json:2666-2724` · drill `content/drills/05.json` · sheet `content/assessments/fetch-data.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 056.537 | `C-http-client-537` | C04 | 6047–6078 | 128–134 | 2–14 | 2592–2604 | 8178–8217 | L3 · P-009 | Same | Direct R051 | — |
| 056.538 | `C-http-client-538` | C02 | 6079–6107 | 135–141 | 15–27 | 2605–2617 | 8218–8257 | L3 · P-009 | Same | Direct R060 | — |
| 056.539 | `C-http-client-539` | C05 | 6108–6138 | 142–148 | 28–40 | 2618–2630 | 8258–8297 | L3 · P-009 | Same | Outside | — |
| 056.540 | `C-http-client-540` | C06 | 6139–6170 | 149–155 | 41–53 | 2631–2643 | 8298–8337 | L3 · P-009 | Same | Outside | — |

### 057 · L-http-policy

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-057) · [Domain totals](#what-the-map-shows)

Body `content/lessons/fetch.json:111-216` · plan `docs/curriculum/data/lessons.json:2725-2770` · drill `content/drills/05.json` · sheet `content/assessments/fetch-data.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 057.541 | `C-http-policy-541` | C25, H01 | 6171–6203 | 156–162 | 54–66 | 2644–2656 | 8338–8377 | L4 · P-011 | Same | Other R050 | — |
| 057.542 | `C-http-policy-542` | C26 | 6204–6237 | 163–169 | 67–79 | 2657–2669 | 8378–8417 | L4 · P-011 | Same | Direct R096 | — |
| 057.543 | `C-http-policy-543` | C27 | 6238–6269 | 170–176 | 80–92 | 2670–2682 | 8418–8457 | L4 · P-011 | Same | Direct R024 | — |

### 058 · L-http-pages

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-058) · [Domain totals](#what-the-map-shows)

Body `content/lessons/fetch.json:217-319` · plan `docs/curriculum/data/lessons.json:2771-2828` · drill `content/drills/05.json` · sheet `content/assessments/fetch-data.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 058.544 | `C-http-pages-544` | C23 | 6270–6302 | 177–183 | 93–105 | 2683–2695 | 8458–8497 | L3 · P-005, P-010, P-012 | Same | Outside | data L3 |
| 058.545 | `C-http-pages-545` | C24, F04 | 6303–6337 | 184–190 | 106–118 | 2696–2708 | 8498–8537 | L3 · P-005, P-010, P-012 | Same | Direct R059 | — |
| 058.546 | `C-http-pages-546` | D01 | 6338–6370 | 191–197 | 119–131 | 2709–2721 | 8538–8577 | L3 · P-005, P-010, P-012 | Same | Outside | — |
| 058.547 | `C-http-pages-547` | C21, D08 | 6371–6401 | 198–204 | 132–144 | 2722–2734 | 8578–8617 | L3 · P-005, P-010, P-012 | Same | Other R008 | — |
| 058.548 | `C-http-pages-548` | C03, C28 | 6402–6435 | 205–211 | 145–157 | 2735–2747 | 8618–8657 | L3 · P-005, P-010, P-012 | Same | Other R060 | — |

### 059 · L-data-export-basic

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-059) · [Domain totals](#what-the-map-shows)

Body `content/lessons/fetch.json:320-429` · plan `docs/curriculum/data/lessons.json:2829-2869` · drill `content/drills/05.json` · sheet `content/assessments/fetch-data.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 059.01 | `C-data-export-basic-01` | D22 | 6436–6468 | 212–218 | 158–170 | 2748–2760 | 8658–8697 | L4 · P-007 | Same | Outside | — |

### 060 · L-sql-foundations

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-060) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-sql.json:2-173` · plan `docs/curriculum/data/lessons.json:2870-2910` · drill `content/drills/expansion-sql.json` · sheet `content/assessments/extensions.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 060.01 | `C-sql-foundations-01` | D23 | 6469–6500 | 2–8 | 54–66 | 2761–2773 | 8698–8736 | L4 · P-008 | Variant | Direct R031 | — |

### 061 · L-sql-recovery

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-061) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-sql.json:174-319` · plan `docs/curriculum/data/lessons.json:2911-2951` · drill `content/drills/expansion-sql.json` · sheet `content/assessments/extensions.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 061.01 | `C-sql-recovery-01` | D24 | 6501–6532 | 9–15 | 67–79 | 2774–2786 | 8737–8775 | L4 · P-008 | Variant | Direct R032 | — |

### 062 · L-http-output

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-062) · [Domain totals](#what-the-map-shows)

Body `content/lessons/fetch.json:430-536` · plan `docs/curriculum/data/lessons.json:2952-3009` · drill `content/drills/05.json` · sheet `content/assessments/fetch-data.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 062.549 | `C-http-output-549` | D12 | 6533–6566 | 219–225 | 171–183 | 2787–2799 | 8776–8815 | L3 · P-007, P-008 | Same | Outside | — |
| 062.550 | `C-http-output-550` | D24 | 6567–6601 | 226–232 | 184–196 | 2800–2812 | 8816–8855 | L3 · P-007, P-008 | Same | Direct R030 | — |
| 062.551 | `C-http-output-551` | H19 | 6602–6632 | 233–239 | 197–209 | 2813–2825 | 8856–8895 | L3 · P-007, P-008 | Same | Outside | — |

### 063 · L-http-tests

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-063) · [Domain totals](#what-the-map-shows)

Body `content/lessons/fetch.json:537-648` · plan `docs/curriculum/data/lessons.json:3010-3055` · drill `content/drills/05.json` · sheet `content/assessments/fetch-data.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 063.552 | `C-http-tests-552` | I01, I02 | 6633–6666 | 240–246 | 210–222 | 2826–2838 | 8896–8935 | L4 · P-009, P-010, P-A | Same | Outside | — |
| 063.553 | `C-http-tests-553` | C04 | 6667–6699 | 247–253 | 223–235 | 2839–2851 | 8936–8975 | L4 · P-009, P-010, P-A | Same | Outside | — |
| 063.554 | `C-http-tests-554` | B30 | 6700–6732 | 254–260 | 236–248 | 2852–2864 | 8976–9015 | L4 · P-009, P-010, P-A | Same | Outside | — |

### 064 · L-pw-lifecycle

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-064) · [Domain totals](#what-the-map-shows)

Body `content/lessons/browser.json:2-92` · plan `docs/curriculum/data/lessons.json:3056-3112` · drill `content/drills/06.json` · sheet `content/assessments/browser.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 064.560 | `C-pw-lifecycle-560` | E01 | 6733–6763 | 2–8 | 2–14 | 2865–2877 | 9016–9055 | L3 · P-015 | Same | Outside | — |
| 064.561 | `C-pw-lifecycle-561` | E01 | 6764–6793 | 9–15 | 15–27 | 2878–2890 | 9056–9095 | L3 · P-015 | Same | Outside | — |
| 064.562 | `C-pw-lifecycle-562` | E02 | 6794–6823 | 16–22 | 28–40 | 2891–2903 | 9096–9135 | L3 · P-015 | Same | Outside | design L3 |
| 064.563 | `C-pw-lifecycle-563` | E03, E08 | 6824–6854 | 23–29 | 41–53 | 2904–2916 | 9136–9175 | L3 · P-015 | Same | Outside | — |

### 065 · L-pw-locators

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-065) · [Domain totals](#what-the-map-shows)

Body `content/lessons/browser.json:93-187` · plan `docs/curriculum/data/lessons.json:3113-3160` · drill `content/drills/06.json` · sheet `content/assessments/browser.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 065.564 | `C-pw-locators-564` | E04, E13 | 6855–6885 | 30–36 | 54–66 | 2917–2929 | 9176–9215 | L3 · P-015 | Same | Outside | — |
| 065.565 | `C-pw-locators-565` | E04 | 6886–6916 | 37–43 | 67–79 | 2930–2942 | 9216–9255 | L3 · P-015 | Same | Direct R062 | — |
| 065.566 | `C-pw-locators-566` | E03, E14 | 6917–6947 | 44–50 | 80–92 | 2943–2955 | 9256–9295 | L3 · P-015 | Same | Outside | — |
| 065.567 | `C-pw-locators-567` | E05, E13 | 6948–6976 | 51–57 | 93–105 | 2956–2968 | 9296–9335 | L3 · P-015 | Same | Outside | — |
| 065.568 | `C-pw-locators-568` | E04, E05 | 6977–7005 | 58–64 | 106–118 | 2969–2981 | 9336–9375 | L3 · P-015 | Same | Direct R101 | — |

### 066 · L-pw-network

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-066) · [Domain totals](#what-the-map-shows)

Body `content/lessons/browser.json:188-285` · plan `docs/curriculum/data/lessons.json:3161-3211` · drill `content/drills/06.json` · sheet `content/assessments/browser.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 066.569 | `C-pw-network-569` | E11 | 7006–7037 | 65–71 | 119–131 | 2982–2994 | 9376–9415 | L3 · P-019 | Same | Outside | — |
| 066.570 | `C-pw-network-570` | E11 | 7038–7069 | 72–78 | 132–144 | 2995–3007 | 9416–9455 | L3 · P-019 | Same | Outside | — |
| 066.571 | `C-pw-network-571` | E12, E24 | 7070–7101 | 79–85 | 145–157 | 3008–3020 | 9456–9495 | L3 · P-019 | Same | Outside | — |

### 067 · L-pw-interaction

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-067) · [Domain totals](#what-the-map-shows)

Body `content/lessons/browser.json:286-382` · plan `docs/curriculum/data/lessons.json:3212-3264` · drill `content/drills/06.json` · sheet `content/assessments/browser.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 067.572 | `C-pw-interaction-572` | E06 | 7102–7133 | 86–92 | 158–170 | 3021–3033 | 9496–9535 | L3 · P-016, P-019 | Same | Outside | — |
| 067.573 | `C-pw-interaction-573` | E07 | 7134–7165 | 93–99 | 171–183 | 3034–3046 | 9536–9575 | L3 · P-016, P-019 | Same | Direct R062 | — |
| 067.574 | `C-pw-interaction-574` | E08, E09 | 7166–7194 | 100–106 | 184–196 | 3047–3059 | 9576–9615 | L3 · P-016, P-019 | Same | Outside | — |
| 067.575 | `C-pw-interaction-575` | E09, E10 | 7195–7225 | 107–113 | 197–209 | 3060–3072 | 9616–9655 | L3 · P-016, P-019 | Same | Outside | — |
| 067.576 | `C-pw-interaction-576` | E10 | 7226–7256 | 114–120 | 210–222 | 3073–3085 | 9656–9695 | L3 · P-016, P-019 | Same | Outside | — |

### 068 · L-pw-storage

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-068) · [Domain totals](#what-the-map-shows)

Body `content/lessons/browser.json:383-474` · plan `docs/curriculum/data/lessons.json:3265-3325` · drill `content/drills/06.json` · sheet `content/assessments/browser.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 068.577 | `C-pw-storage-577` | E18 | 7257–7287 | 121–127 | 223–235 | 3086–3098 | 9696–9735 | L4 · P-018 | Same | Outside | — |
| 068.578 | `C-pw-storage-578` | C07, E19 | 7288–7320 | 128–134 | 236–248 | 3099–3111 | 9736–9775 | L4 · P-018 | Same | Other R051 | — |
| 068.579 | `C-pw-storage-579` | C06, E19 | 7321–7352 | 135–141 | 249–261 | 3112–3124 | 9776–9815 | L4 · P-018 | Same | Direct R100 | — |

### 069 · L-pw-debug

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-069) · [Domain totals](#what-the-map-shows)

Body `content/lessons/browser.json:475-577` · plan `docs/curriculum/data/lessons.json:3326-3379` · drill `content/drills/06.json` · sheet `content/assessments/browser.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 069.580 | `C-pw-debug-580` | E20 | 7353–7383 | 142–148 | 262–274 | 3125–3137 | 9816–9855 | L4 · P-017, P-019, P-A | Same | Outside | — |
| 069.581 | `C-pw-debug-581` | E21 | 7384–7416 | 149–155 | 275–287 | 3138–3150 | 9856–9895 | L4 · P-017, P-019, P-A | Same | Outside | — |
| 069.582 | `C-pw-debug-582` | E21 | 7417–7449 | 156–162 | 288–300 | 3151–3163 | 9896–9935 | L4 · P-017, P-019, P-A | Same | Outside | — |
| 069.583 | `C-pw-debug-583` | E21 | 7450–7480 | 163–169 | 301–313 | 3164–3176 | 9936–9975 | L4 · P-017, P-019, P-A | Same | Outside | — |
| 069.584 | `C-pw-debug-584` | E22 | 7481–7511 | 170–176 | 314–326 | 3177–3189 | 9976–10015 | L4 · P-017, P-019, P-A | Same | Outside | — |
| 069.585 | `C-pw-debug-585` | E22 | 7512–7544 | 177–183 | 327–339 | 3190–3202 | 10016–10055 | L4 · P-017, P-019, P-A | Same | Outside | — |
| 069.586 | `C-pw-debug-586` | E22 | 7545–7575 | 184–190 | 340–352 | 3203–3215 | 10056–10095 | L4 · P-017, P-019, P-A | Same | Outside | — |
| 069.587 | `C-pw-debug-587` | E23 | 7576–7606 | 191–197 | 353–365 | 3216–3228 | 10096–10135 | L4 · P-017, P-019, P-A | Same | Outside | — |

### 070 · L-browser-replay

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-070) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-replay.json:2-146` · plan `docs/curriculum/data/lessons.json:3380-3420` · drill `content/drills/expansion-replay.json` · sheet `content/assessments/extensions.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 070.01 | `C-browser-replay-01` | C28, E12, E24 | 7607–7637 | 2–8 | 80–92 | 3229–3241 | 10136–10174 | L4 · P-017 | Variant | Direct R020 | — |

### 071 · L-event-streams

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-071) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-event-streams.json:2-193` · plan `docs/curriculum/data/lessons.json:3421-3466` · drill `content/drills/expansion-event-streams.json` · sheet `content/assessments/extensions.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 071.01 | `C-event-streams-01` | G08, G09 | 7638–7669 | 2–8 | 93–105 | 3242–3254 | 10175–10213 | L4 · P-019 | Variant | Direct R034 | — |

### 072 · L-crawlee-core

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-072) · [Domain totals](#what-the-map-shows)

Body `content/lessons/browser.json:578-690` · plan `docs/curriculum/data/lessons.json:3467-3513` · drill `content/drills/06.json` · sheet `content/assessments/crawling.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 072.591 | `C-crawlee-core-591` | F15 | 7670–7699 | 198–204 | 2–14 | 3255–3267 | 10214–10253 | L4 · P-020 | Same | Outside | — |
| 072.592 | `C-crawlee-core-592` | F16 | 7700–7729 | 205–211 | 15–27 | 3268–3280 | 10254–10293 | L4 · P-020 | Same | Outside | — |
| 072.593 | `C-crawlee-core-593` | F16 | 7730–7757 | 212–218 | 28–40 | 3281–3293 | 10294–10333 | L4 · P-020 | Same | Outside | — |
| 072.594 | `C-crawlee-core-594` | F17 | 7758–7785 | 219–225 | 41–53 | 3294–3306 | 10334–10373 | L4 · P-020 | Same | Outside | — |
| 072.595 | `C-crawlee-core-595` | F17 | 7786–7815 | 226–232 | 54–66 | 3307–3319 | 10374–10413 | L4 · P-020 | Same | Outside | — |
| 072.596 | `C-crawlee-core-596` | F18 | 7816–7843 | 233–239 | 67–79 | 3320–3332 | 10414–10453 | L4 · P-020 | Same | Outside | — |
| 072.597 | `C-crawlee-core-597` | F18 | 7844–7871 | 240–246 | 80–92 | 3333–3345 | 10454–10493 | L4 · P-020 | Same | Outside | — |

### 073 · L-crawlee-tools

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-073) · [Domain totals](#what-the-map-shows)

Body `content/lessons/browser.json:691-781` · plan `docs/curriculum/data/lessons.json:3514-3564` · drill `content/drills/06.json` · sheet `content/assessments/crawling.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 073.598 | `C-crawlee-tools-598` | F15 | 7872–7903 | 247–253 | 93–105 | 3346–3358 | 10494–10533 | L4 · P-020 | Same | Outside | — |
| 073.599 | `C-crawlee-tools-599` | F15 | 7904–7935 | 254–260 | 106–118 | 3359–3371 | 10534–10573 | L4 · P-020 | Same | Outside | — |
| 073.600 | `C-crawlee-tools-600` | F19, H25 | 7936–7964 | 261–267 | 119–131 | 3372–3384 | 10574–10613 | L4 · P-020 | Same | Outside | — |

### 074 · L-crawlee-policy

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-074) · [Domain totals](#what-the-map-shows)

Body `content/lessons/browser.json:782-880` · plan `docs/curriculum/data/lessons.json:3565-3618` · drill `content/drills/06.json` · sheet `content/assessments/crawling.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 074.601 | `C-crawlee-policy-601` | F20 | 7965–7993 | 268–274 | 132–144 | 3385–3397 | 10614–10653 | L4 · P-020 | Same | Outside | — |
| 074.602 | `C-crawlee-policy-602` | F20 | 7994–8024 | 275–281 | 145–157 | 3398–3410 | 10654–10693 | L4 · P-020 | Same | Outside | — |
| 074.603 | `C-crawlee-policy-603` | F20 | 8025–8056 | 282–288 | 158–170 | 3411–3423 | 10694–10733 | L4 · P-020 | Same | Outside | — |
| 074.604 | `C-crawlee-policy-604` | F17 | 8057–8088 | 289–295 | 171–183 | 3424–3436 | 10734–10773 | L4 · P-020 | Same | Outside | — |

### 075 · L-crawlee-ops

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-075) · [Domain totals](#what-the-map-shows)

Body `content/lessons/browser.json:881-988` · plan `docs/curriculum/data/lessons.json:3619-3671` · drill `content/drills/06.json` · sheet `content/assessments/crawling.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 075.605 | `C-crawlee-ops-605` | F01 | 8089–8119 | 296–302 | 184–196 | 3437–3449 | 10774–10813 | L4 · P-021 | Same | Outside | — |
| 075.606 | `C-crawlee-ops-606` | F21 | 8120–8151 | 303–309 | 197–209 | 3450–3462 | 10814–10853 | L4 · P-021 | Same | Outside | — |
| 075.607 | `C-crawlee-ops-607` | F18 | 8152–8183 | 310–316 | 210–222 | 3463–3475 | 10854–10893 | L4 · P-021 | Same | Outside | — |
| 075.608 | `C-crawlee-ops-608` | F18 | 8184–8215 | 317–323 | 223–235 | 3476–3488 | 10894–10933 | L4 · P-021 | Same | Outside | — |
| 075.609 | `C-crawlee-ops-609` | F21 | 8216–8246 | 324–330 | 236–248 | 3489–3501 | 10934–10973 | L4 · P-021 | Same | Outside | — |

### 076 · L-frontier-scope

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-076) · [Domain totals](#what-the-map-shows)

Body `content/lessons/data.json:2-95` · plan `docs/curriculum/data/lessons.json:3672-3720` · drill `content/drills/07.json` · sheet `content/assessments/crawling.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 076.615 | `C-frontier-scope-615` | F01, F07, F08 | 8247–8276 | 2–8 | 249–261 | 3502–3514 | 10974–11013 | L4 · P-003 | Same | Outside | — |
| 076.616 | `C-frontier-scope-616` | F04 | 8277–8306 | 9–15 | 262–274 | 3515–3527 | 11014–11053 | L4 · P-003 | Same | Direct R059 | — |
| 076.617 | `C-frontier-scope-617` | A07, F05 | 8307–8336 | 16–22 | 275–287 | 3528–3540 | 11054–11093 | L4 · P-003 | Same | Other R037 | — |
| 076.618 | `C-frontier-scope-618` | F03 | 8337–8366 | 23–29 | 288–300 | 3541–3553 | 11094–11133 | L4 · P-003 | Same | Other R051 | — |
| 076.619 | `C-frontier-scope-619` | F07 | 8367–8396 | 30–36 | 301–313 | 3554–3566 | 11134–11173 | L4 · P-003 | Same | Outside | — |
| 076.620 | `C-frontier-scope-620` | F02, F06 | 8397–8426 | 37–43 | 314–326 | 3567–3579 | 11174–11213 | L4 · P-003 | Same | Outside | — |

### 077 · L-frontier-discovery

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-077) · [Domain totals](#what-the-map-shows)

Body `content/lessons/data.json:96-181` · plan `docs/curriculum/data/lessons.json:3721-3763` · drill `content/drills/07.json` · sheet `content/assessments/crawling.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 077.621 | `C-frontier-discovery-621` | F14, G19 | 8427–8457 | 44–50 | 327–339 | 3580–3592 | 11214–11253 | L4 · P-022 | Same | Direct R019 | — |
| 077.622 | `C-frontier-discovery-622` | C23, F09 | 8458–8486 | 51–57 | 340–352 | 3593–3605 | 11254–11293 | L4 · P-022 | Same | Outside | — |
| 077.623 | `C-frontier-discovery-623` | E15 | 8487–8515 | 58–64 | 353–365 | 3606–3618 | 11294–11333 | L4 · P-022 | Same | Outside | — |
| 077.624 | `C-frontier-discovery-624` | E15, F06, F13 | 8516–8546 | 65–71 | 366–378 | 3619–3631 | 11334–11373 | L4 · P-022 | Same | Outside | — |
| 077.625 | `C-frontier-discovery-625` | F05, F09 | 8547–8577 | 72–78 | 379–391 | 3632–3644 | 11374–11413 | L4 · P-022 | Same | Outside | — |

### 078 · L-frontier-schedule

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-078) · [Domain totals](#what-the-map-shows)

Body `content/lessons/data.json:182-275` · plan `docs/curriculum/data/lessons.json:3764-3806` · drill `content/drills/07.json` · sheet `content/assessments/crawling.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 078.626 | `C-frontier-schedule-626` | F10 | 8578–8606 | 79–85 | 392–404 | 3645–3657 | 11414–11453 | L4 · P-021 | Same | Outside | — |
| 078.627 | `C-frontier-schedule-627` | D15, F10 | 8607–8637 | 86–92 | 405–417 | 3658–3670 | 11454–11493 | L4 · P-021 | Same | Outside | — |
| 078.628 | `C-frontier-schedule-628` | F11 | 8638–8666 | 93–99 | 418–430 | 3671–3683 | 11494–11533 | L4 · P-021 | Same | Outside | — |
| 078.629 | `C-frontier-schedule-629` | F11, F12 | 8667–8695 | 100–106 | 431–443 | 3684–3696 | 11534–11573 | L4 · P-021 | Same | Outside | — |
| 078.630 | `C-frontier-schedule-630` | F08 | 8696–8724 | 107–113 | 444–456 | 3697–3709 | 11574–11613 | L4 · P-021 | Same | Outside | — |

### 079 · L-frontier-recovery

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-079) · [Domain totals](#what-the-map-shows)

Body `content/lessons/data.json:276-371` · plan `docs/curriculum/data/lessons.json:3807-3865` · drill `content/drills/07.json` · sheet `content/assessments/crawling.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 079.631 | `C-frontier-recovery-631` | H06 | 8725–8755 | 114–120 | 457–469 | 3710–3722 | 11614–11653 | L4 · P-022 | Same | Outside | — |
| 079.632 | `C-frontier-recovery-632` | F12 | 8756–8786 | 121–127 | 470–482 | 3723–3735 | 11654–11693 | L4 · P-022 | Same | Outside | — |
| 079.633 | `C-frontier-recovery-633` | F22, H11 | 8787–8817 | 128–134 | 483–495 | 3736–3748 | 11694–11733 | L4 · P-022 | Same | Outside | — |
| 079.634 | `C-frontier-recovery-634` | F08 | 8818–8846 | 135–141 | 496–508 | 3749–3761 | 11734–11773 | L4 · P-022 | Same | Outside | — |
| 079.635 | `C-frontier-recovery-635` | F12 | 8847–8878 | 142–148 | 509–521 | 3762–3774 | 11774–11813 | L4 · P-022 | Same | Outside | — |
| 079.636 | `C-frontier-recovery-636` | F03, H05, H25 | 8879–8909 | 149–155 | 522–534 | 3775–3787 | 11814–11853 | L4 · P-022 | Same | Other R094 | — |

### 080 · L-discovery-protocols

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-080) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-discovery-protocols.json:2-187` · plan `docs/curriculum/data/lessons.json:3866-3926` · drill `content/drills/expansion-discovery-protocols.json` · sheet `content/assessments/extensions.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 080.01 | `C-discovery-protocols-01` | F14, G06, G07, I13 | 8910–8947 | 2–8 | 106–118 | 3788–3800 | 11854–11892 | L4 · P-022 | Variant | Direct R056 | — |

### 081 · L-crawl-traps

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-081) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-crawl-traps.json:2-165` · plan `docs/curriculum/data/lessons.json:3927-3967` · drill `content/drills/expansion-crawl-traps.json` · sheet `content/assessments/extensions.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 081.01 | `C-crawl-traps-01` | D17, F13, G19, G20 | 8948–8979 | 2–8 | 119–131 | 3801–3813 | 11893–11931 | L4 · P-012 | Variant | Direct R038 | — |

### 082 · L-data-model

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-082) · [Domain totals](#what-the-map-shows)

Body `content/lessons/data.json:372-455` · plan `docs/curriculum/data/lessons.json:3968-4017` · drill `content/drills/07.json` · sheet `content/assessments/fetch-data.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 082.640 | `C-data-model-640` | D13 | 8980–9008 | 156–162 | 249–261 | 3814–3826 | 11932–11971 | L4 · P-013 | Same | Outside | — |
| 082.641 | `C-data-model-641` | D12, D23 | 9009–9037 | 163–169 | 262–274 | 3827–3839 | 11972–12011 | L4 · P-013 | Same | Outside | design L4 |
| 082.642 | `C-data-model-642` | D12 | 9038–9068 | 170–176 | 275–287 | 3840–3852 | 12012–12051 | L4 · P-013 | Same | Outside | — |
| 082.643 | `C-data-model-643` | D10 | 9069–9099 | 177–183 | 288–300 | 3853–3865 | 12052–12091 | L4 · P-013 | Same | Outside | — |
| 082.644 | `C-data-model-644` | D15 | 9100–9130 | 184–190 | 301–313 | 3866–3878 | 12092–12131 | L4 · P-013 | Same | Outside | — |
| 082.645 | `C-data-model-645` | D11 | 9131–9161 | 191–197 | 314–326 | 3879–3891 | 12132–12171 | L4 · P-013 | Same | Outside | — |
| 082.646 | `C-data-model-646` | D17, G20, H20 | 9162–9192 | 198–204 | 327–339 | 3892–3904 | 12172–12211 | L4 · P-013 | Same | Outside | — |

### 083 · L-data-lineage

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-083) · [Domain totals](#what-the-map-shows)

Body `content/lessons/data.json:456-540` · plan `docs/curriculum/data/lessons.json:4018-4058` · drill `content/drills/07.json` · sheet `content/assessments/fetch-data.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 083.647 | `C-data-lineage-647` | D13, D19 | 9193–9222 | 205–211 | 340–352 | 3905–3917 | 12212–12251 | L4 · P-013 | Same | Direct R041 | design L4 |
| 083.648 | `C-data-lineage-648` | D19 | 9223–9252 | 212–218 | 353–365 | 3918–3930 | 12252–12291 | L4 · P-013 | Same | Other R012 | — |
| 083.649 | `C-data-lineage-649` | D19 | 9253–9282 | 219–225 | 366–378 | 3931–3943 | 12292–12331 | L4 · P-013 | Same | Direct R041 | — |

### 084 · L-data-incremental

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-084) · [Domain totals](#what-the-map-shows)

Body `content/lessons/data.json:541-639` · plan `docs/curriculum/data/lessons.json:4059-4111` · drill `content/drills/07.json` · sheet `content/assessments/fetch-data.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 084.650 | `C-data-incremental-650` | D20 | 9283–9315 | 226–232 | 379–391 | 3944–3956 | 12332–12371 | L4 · P-014, P-024 | Same | Outside | — |
| 084.651 | `C-data-incremental-651` | D20 | 9316–9345 | 233–239 | 392–404 | 3957–3969 | 12372–12411 | L4 · P-014, P-024 | Same | Other R032 | — |
| 084.652 | `C-data-incremental-652` | D21 | 9346–9377 | 240–246 | 405–417 | 3970–3982 | 12412–12451 | L4 · P-014, P-024 | Same | Outside | — |
| 084.653 | `C-data-incremental-653` | D21 | 9378–9409 | 247–253 | 418–430 | 3983–3995 | 12452–12491 | L4 · P-014, P-024 | Same | Outside | — |
| 084.654 | `C-data-incremental-654` | D21 | 9410–9441 | 254–260 | 431–443 | 3996–4008 | 12492–12531 | L4 · P-014, P-024 | Same | Outside | — |

### 085 · L-entity-resolution

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-085) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-entity-resolution.json:2-191` · plan `docs/curriculum/data/lessons.json:4112-4157` · drill `content/drills/expansion-entity-resolution.json` · sheet `content/assessments/extensions.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 085.01 | `C-entity-resolution-01` | D16 | 9442–9475 | 2–8 | 132–144 | 4009–4021 | 12532–12570 | L4 · P-A | Variant | Direct R039 | — |

### 086 · L-data-storage

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-086) · [Domain totals](#what-the-map-shows)

Body `content/lessons/data.json:640-747` · plan `docs/curriculum/data/lessons.json:4158-4211` · drill `content/drills/07.json` · sheet `content/assessments/fetch-data.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 086.655 | `C-data-storage-655` | D24 | 9476–9506 | 261–267 | 444–456 | 4022–4034 | 12571–12610 | L4 · P-008 | Same | Outside | — |
| 086.656 | `C-data-storage-656` | D25 | 9507–9537 | 268–274 | 457–469 | 4035–4047 | 12611–12650 | L4 · P-008 | Same | Direct R069 | — |
| 086.657 | `C-data-storage-657` | D22 | 9538–9568 | 275–281 | 470–482 | 4048–4060 | 12651–12690 | L4 · P-008 | Same | Outside | — |
| 086.658 | `C-data-storage-658` | D22 | 9569–9599 | 282–288 | 483–495 | 4061–4073 | 12691–12730 | L4 · P-008 | Same | Other R008 | — |
| 086.659 | `C-data-storage-659` | D22 | 9600–9630 | 289–295 | 496–508 | 4074–4086 | 12731–12770 | L4 · P-008 | Same | Other R080 | — |
| 086.660 | `C-data-storage-660` | D22 | 9631–9661 | 296–302 | 509–521 | 4087–4099 | 12771–12810 | L4 · P-008 | Same | Outside | — |

### 087 · L-data-pipeline

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-087) · [Domain totals](#what-the-map-shows)

Body `content/lessons/data.json:748-845` · plan `docs/curriculum/data/lessons.json:4212-4259` · drill `content/drills/07.json` · sheet `content/assessments/fetch-data.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 087.661 | `C-data-pipeline-661` | D26 | 9662–9695 | 303–309 | 522–534 | 4100–4112 | 12811–12850 | L4 · P-013, P-A, P-B | Same | Direct R032 | — |
| 087.662 | `C-data-pipeline-662` | D26 | 9696–9729 | 310–316 | 535–547 | 4113–4125 | 12851–12890 | L4 · P-013, P-A, P-B | Same | Outside | — |
| 087.663 | `C-data-pipeline-663` | D26, H12 | 9730–9761 | 317–323 | 548–560 | 4126–4138 | 12891–12930 | L4 · P-013, P-A, P-B | Same | Outside | — |
| 087.664 | `C-data-pipeline-664` | D27 | 9762–9795 | 324–330 | 561–573 | 4139–4151 | 12931–12970 | L4 · P-013, P-A, P-B | Same | Outside | — |
| 087.665 | `C-data-pipeline-665` | D27 | 9796–9830 | 331–337 | 574–586 | 4152–4164 | 12971–13010 | L4 · P-013, P-A, P-B | Same | Other R031 | — |

### 088 · L-test-layers

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-088) · [Domain totals](#what-the-map-shows)

Body `content/lessons/reliability.json:2-60` · plan `docs/curriculum/data/lessons.json:4260-4315` · drill `content/drills/08.json` · sheet `content/assessments/reliability.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 088.671 | `C-test-layers-671` | I01 | 9831–9861 | 2–8 | 2–14 | 4165–4177 | 13011–13050 | L4 · P-009 | Same | Outside | — |
| 088.672 | `C-test-layers-672` | I02 | 9862–9892 | 9–15 | 15–27 | 4178–4190 | 13051–13090 | L4 · P-009 | Same | Outside | — |
| 088.673 | `C-test-layers-673` | I03 | 9893–9923 | 16–22 | 28–40 | 4191–4203 | 13091–13130 | L4 · P-009 | Same | Outside | — |
| 088.674 | `C-test-layers-674` | I04, I10 | 9924–9954 | 23–29 | 41–53 | 4204–4216 | 13131–13170 | L4 · P-009 | Same | Outside | — |
| 088.675 | `C-test-layers-675` | I04 | 9955–9985 | 30–36 | 54–66 | 4217–4229 | 13171–13210 | L4 · P-009 | Same | Other R062 | — |
| 088.676 | `C-test-layers-676` | I05 | 9986–10016 | 37–43 | 67–79 | 4230–4242 | 13211–13250 | L4 · P-009 | Same | Outside | — |
| 088.677 | `C-test-layers-677` | I05 | 10017–10047 | 44–50 | 80–92 | 4243–4255 | 13251–13290 | L4 · P-009 | Same | Outside | — |
| 088.678 | `C-test-layers-678` | I06 | 10048–10076 | 51–57 | 93–105 | 4256–4268 | 13291–13330 | L4 · P-009 | Same | Outside | — |

### 089 · L-test-failure

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-089) · [Domain totals](#what-the-map-shows)

Body `content/lessons/reliability.json:61-136` · plan `docs/curriculum/data/lessons.json:4316-4358` · drill `content/drills/08.json` · sheet `content/assessments/reliability.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 089.679 | `C-test-failure-679` | I07 | 10077–10107 | 58–64 | 106–118 | 4269–4281 | 13331–13370 | L4 · P-014 | Same | Outside | — |
| 089.680 | `C-test-failure-680` | I08 | 10108–10138 | 65–71 | 119–131 | 4282–4294 | 13371–13410 | L4 · P-014 | Same | Outside | — |
| 089.681 | `C-test-failure-681` | I08 | 10139–10169 | 72–78 | 132–144 | 4295–4307 | 13411–13450 | L4 · P-014 | Same | Outside | — |
| 089.682 | `C-test-failure-682` | I09 | 10170–10200 | 79–85 | 145–157 | 4308–4320 | 13451–13490 | L4 · P-014 | Same | Outside | transfer L4 |
| 089.683 | `C-test-failure-683` | I06 | 10201–10231 | 86–92 | 158–170 | 4321–4333 | 13491–13530 | L4 · P-014 | Same | Outside | — |

### 090 · L-reliability-policy

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-090) · [Domain totals](#what-the-map-shows)

Body `content/lessons/reliability.json:137-195` · plan `docs/curriculum/data/lessons.json:4359-4407` · drill `content/drills/08.json` · sheet `content/assessments/reliability.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 090.687 | `C-reliability-policy-687` | C25, H01 | 10232–10262 | 93–99 | 171–183 | 4334–4346 | 13531–13570 | L4 · P-011 | Same | Other R057 | — |
| 090.688 | `C-reliability-policy-688` | C26, H02 | 10263–10293 | 100–106 | 184–196 | 4347–4359 | 13571–13610 | L4 · P-011 | Same | Direct R107 | — |
| 090.689 | `C-reliability-policy-689` | H03 | 10294–10324 | 107–113 | 197–209 | 4360–4372 | 13611–13650 | L4 · P-011 | Same | Outside | — |
| 090.690 | `C-reliability-policy-690` | H03 | 10325–10353 | 114–120 | 210–222 | 4373–4385 | 13651–13690 | L4 · P-011 | Same | Outside | — |
| 090.691 | `C-reliability-policy-691` | H04 | 10354–10384 | 121–127 | 223–235 | 4386–4398 | 13691–13730 | L4 · P-011 | Same | Outside | — |
| 090.692 | `C-reliability-policy-692` | H05 | 10385–10413 | 128–134 | 236–248 | 4399–4411 | 13731–13770 | L4 · P-011 | Same | Outside | — |

### 091 · L-reliability-recovery

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-091) · [Domain totals](#what-the-map-shows)

Body `content/lessons/reliability.json:196-254` · plan `docs/curriculum/data/lessons.json:4408-4461` · drill `content/drills/08.json` · sheet `content/assessments/reliability.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 091.693 | `C-reliability-recovery-693` | H07 | 10414–10444 | 135–141 | 249–261 | 4412–4424 | 13771–13810 | L4 · P-023 | Same | Outside | resilience L4 |
| 091.694 | `C-reliability-recovery-694` | H08 | 10445–10475 | 142–148 | 262–274 | 4425–4437 | 13811–13850 | L4 · P-023 | Same | Outside | resilience L4 |
| 091.695 | `C-reliability-recovery-695` | H09, I09 | 10476–10506 | 149–155 | 275–287 | 4438–4450 | 13851–13890 | L4 · P-023 | Same | Outside | resilience L4 |
| 091.696 | `C-reliability-recovery-696` | H10 | 10507–10537 | 156–162 | 288–300 | 4451–4463 | 13891–13930 | L4 · P-023 | Same | Outside | resilience L4 |
| 091.697 | `C-reliability-recovery-697` | H11 | 10538–10568 | 163–169 | 301–313 | 4464–4476 | 13931–13970 | L4 · P-023 | Same | Outside | — |
| 091.698 | `C-reliability-recovery-698` | H12 | 10569–10599 | 170–176 | 314–326 | 4477–4489 | 13971–14010 | L4 · P-023 | Same | Other R068 | — |

### 092 · L-security-network

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-092) · [Domain totals](#what-the-map-shows)

Body `content/lessons/reliability.json:255-345` · plan `docs/curriculum/data/lessons.json:4462-4519` · drill `content/drills/08.json` · sheet `content/assessments/security.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 092.702 | `C-security-network-702` | I16 | 10600–10630 | 177–183 | 2–14 | 4490–4502 | 14011–14050 | L4 · P-012 | Same | Direct R071 | — |
| 092.703 | `C-security-network-703` | I16 | 10631–10661 | 184–190 | 15–27 | 4503–4515 | 14051–14090 | L4 · P-012 | Same | Direct R059 | — |
| 092.704 | `C-security-network-704` | A10, C08, I16 | 10662–10693 | 191–197 | 28–40 | 4516–4528 | 14091–14130 | L4 · P-012 | Same | Direct R071 | — |
| 092.705 | `C-security-network-705` | A10, I17 | 10694–10724 | 198–204 | 41–53 | 4529–4541 | 14131–14170 | L4 · P-012 | Same | Direct R071 | — |
| 092.706 | `C-security-network-706` | I17 | 10725–10755 | 205–211 | 54–66 | 4542–4554 | 14171–14210 | L4 · P-012 | Same | Direct R071 | — |

### 093 · L-security-secrets

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-093) · [Domain totals](#what-the-map-shows)

Body `content/lessons/reliability.json:346-404` · plan `docs/curriculum/data/lessons.json:4520-4572` · drill `content/drills/08.json` · sheet `content/assessments/security.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 093.707 | `C-security-secrets-707` | I18 | 10756–10786 | 212–218 | 67–79 | 4555–4567 | 14211–14250 | L4 · P-E | Same | Outside | — |
| 093.708 | `C-security-secrets-708` | I18 | 10787–10817 | 219–225 | 80–92 | 4568–4580 | 14251–14290 | L4 · P-E | Same | Outside | — |
| 093.709 | `C-security-secrets-709` | H19, I18 | 10818–10849 | 226–232 | 93–105 | 4581–4593 | 14291–14330 | L4 · P-E | Same | Outside | — |
| 093.710 | `C-security-secrets-710` | I19 | 10850–10881 | 233–239 | 106–118 | 4594–4606 | 14331–14370 | L4 · P-E | Same | Direct R097 | — |
| 093.711 | `C-security-secrets-711` | I19 | 10882–10912 | 240–246 | 119–131 | 4607–4619 | 14371–14410 | L4 · P-E | Same | Outside | — |

### 094 · L-security-data

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-094) · [Domain totals](#what-the-map-shows)

Body `content/lessons/reliability.json:405-463` · plan `docs/curriculum/data/lessons.json:4573-4630` · drill `content/drills/08.json` · sheet `content/assessments/security.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 094.712 | `C-security-data-712` | I20 | 10913–10943 | 247–253 | 132–144 | 4620–4632 | 14411–14450 | L4 · P-018 | Same | Direct R100 | — |
| 094.713 | `C-security-data-713` | D12, I20 | 10944–10974 | 254–260 | 145–157 | 4633–4645 | 14451–14490 | L4 · P-018 | Same | Direct R064 | safety L4 |
| 094.714 | `C-security-data-714` | I15 | 10975–11005 | 261–267 | 158–170 | 4646–4658 | 14491–14530 | L4 · P-018 | Same | Direct R106 | — |
| 094.715 | `C-security-data-715` | I14 | 11006–11036 | 268–274 | 171–183 | 4659–4671 | 14531–14570 | L4 · P-018 | Same | Direct R106 | safety L4 |
| 094.716 | `C-security-data-716` | H27, I20 | 11037–11067 | 275–281 | 184–196 | 4672–4684 | 14571–14610 | L4 · P-018 | Same | Direct R064 | — |

### 095 · L-ops-observe

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-095) · [Domain totals](#what-the-map-shows)

Body `content/lessons/ops.json:2-105` · plan `docs/curriculum/data/lessons.json:4631-4679` · drill `content/drills/09.json` · sheet `content/assessments/operations-documents.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 095.720 | `C-ops-observe-720` | H19 | 11068–11099 | 2–8 | 2–14 | 4685–4697 | 14611–14650 | L4 · P-E | Same | Outside | — |
| 095.721 | `C-ops-observe-721` | H20 | 11100–11131 | 9–15 | 15–27 | 4698–4710 | 14651–14690 | L4 · P-E | Same | Outside | operations L4 |
| 095.722 | `C-ops-observe-722` | H21 | 11132–11163 | 16–22 | 28–40 | 4711–4723 | 14691–14730 | L4 · P-E | Same | Outside | — |
| 095.723 | `C-ops-observe-723` | H21 | 11164–11195 | 23–29 | 41–53 | 4724–4736 | 14731–14770 | L4 · P-E | Same | Outside | — |
| 095.724 | `C-ops-observe-724` | H22 | 11196–11225 | 30–36 | 54–66 | 4737–4749 | 14771–14810 | L4 · P-E | Same | Outside | — |
| 095.725 | `C-ops-observe-725` | H22 | 11226–11257 | 37–43 | 67–79 | 4750–4762 | 14811–14850 | L4 · P-E | Same | Outside | — |

### 096 · L-ops-deploy

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-096) · [Domain totals](#what-the-map-shows)

Body `content/lessons/ops.json:106-194` · plan `docs/curriculum/data/lessons.json:4680-4729` · drill `content/drills/09.json` · sheet `content/assessments/operations-documents.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 096.726 | `C-ops-deploy-726` | H26 | 11258–11288 | 44–50 | 80–92 | 4763–4775 | 14851–14890 | L4 · P-E | Same | Outside | — |
| 096.727 | `C-ops-deploy-727` | H26 | 11289–11317 | 51–57 | 93–105 | 4776–4788 | 14891–14930 | L4 · P-E | Same | Outside | — |
| 096.728 | `C-ops-deploy-728` | H27 | 11318–11348 | 58–64 | 106–118 | 4789–4801 | 14931–14970 | L4 · P-E | Same | Other R094 | — |
| 096.729 | `C-ops-deploy-729` | H27 | 11349–11379 | 65–71 | 119–131 | 4802–4814 | 14971–15010 | L4 · P-E | Same | Outside | — |
| 096.730 | `C-ops-deploy-730` | H27 | 11380–11408 | 72–78 | 132–144 | 4815–4827 | 15011–15050 | L4 · P-E | Same | Direct R070 | — |

### 097 · L-ops-performance

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-097) · [Domain totals](#what-the-map-shows)

Body `content/lessons/ops.json:195-297` · plan `docs/curriculum/data/lessons.json:4730-4783` · drill `content/drills/09.json` · sheet `content/assessments/operations-documents.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 097.731 | `C-ops-performance-731` | H23 | 11409–11439 | 79–85 | 145–157 | 4828–4840 | 15051–15090 | L4 · P-E | Same | Outside | — |
| 097.732 | `C-ops-performance-732` | H23 | 11440–11470 | 86–92 | 158–170 | 4841–4853 | 15091–15130 | L4 · P-E | Same | Direct R094 | — |
| 097.733 | `C-ops-performance-733` | H23 | 11471–11499 | 93–99 | 171–183 | 4854–4866 | 15131–15170 | L4 · P-E | Same | Outside | operations L4 |
| 097.734 | `C-ops-performance-734` | H24, H25 | 11500–11530 | 100–106 | 184–196 | 4867–4879 | 15171–15210 | L4 · P-E | Same | Outside | — |
| 097.735 | `C-ops-performance-735` | H24 | 11531–11561 | 107–113 | 197–209 | 4880–4892 | 15211–15250 | L4 · P-E | Same | Outside | — |
| 097.736 | `C-ops-performance-736` | H24 | 11562–11592 | 114–120 | 210–222 | 4893–4905 | 15251–15290 | L4 · P-E | Same | Direct R093 | — |

### 098 · L-ops-recovery

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-098) · [Domain totals](#what-the-map-shows)

Body `content/lessons/ops.json:298-395` · plan `docs/curriculum/data/lessons.json:4784-4830` · drill `content/drills/09.json` · sheet `content/assessments/operations-documents.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 098.737 | `C-ops-recovery-737` | H10 | 11593–11627 | 121–127 | 223–235 | 4906–4919 | 15291–15335 | L4 · P-A, P-B, P-D | Variant | Other R094 | — |
| 098.738 | `C-ops-recovery-738` | H28 | 11628–11660 | 128–134 | 236–248 | 4920–4932 | 15336–15375 | L4 · P-A, P-B, P-D | Same | Outside | — |
| 098.739 | `C-ops-recovery-739` | H28 | 11661–11693 | 135–141 | 249–261 | 4933–4945 | 15376–15415 | L4 · P-A, P-B, P-D | Same | Outside | — |
| 098.740 | `C-ops-recovery-740` | H29, I22, I23 | 11694–11724 | 142–148 | 262–274 | 4946–4958 | 15416–15455 | L4 · P-A, P-B, P-D | Same | Outside | defense L4 |

### 099 · L-distributed-lease

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-099) · [Domain totals](#what-the-map-shows)

Body `content/lessons/ops.json:396-490` · plan `docs/curriculum/data/lessons.json:4831-4883` · drill `content/drills/09.json` · sheet `content/assessments/distributed.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 099.746 | `C-distributed-lease-746` | H13 | 11725–11754 | 149–155 | 2–14 | 4959–4971 | 15456–15495 | L4 · P-C | Same | Outside | — |
| 099.747 | `C-distributed-lease-747` | H13 | 11755–11784 | 156–162 | 15–27 | 4972–4984 | 15496–15535 | L4 · P-C | Same | Outside | — |
| 099.748 | `C-distributed-lease-748` | F22, H14 | 11785–11814 | 163–169 | 28–40 | 4985–4997 | 15536–15575 | L4 · P-C | Same | Outside | — |
| 099.749 | `C-distributed-lease-749` | H14 | 11815–11842 | 170–176 | 41–53 | 4998–5010 | 15576–15615 | L4 · P-C | Same | Outside | — |
| 099.750 | `C-distributed-lease-750` | H14 | 11843–11873 | 177–183 | 54–66 | 5011–5023 | 15616–15655 | L4 · P-C | Same | Outside | — |

### 100 · L-distributed-effects

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-100) · [Domain totals](#what-the-map-shows)

Body `content/lessons/ops.json:491-582` · plan `docs/curriculum/data/lessons.json:4884-4931` · drill `content/drills/09.json` · sheet `content/assessments/distributed.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 100.751 | `C-distributed-effects-751` | F22, H07, H15 | 11874–11905 | 184–190 | 67–79 | 5024–5036 | 15656–15695 | L4 · P-C | Same | Outside | — |
| 100.752 | `C-distributed-effects-752` | H15 | 11906–11936 | 191–197 | 80–92 | 5037–5049 | 15696–15735 | L4 · P-C | Same | Direct R102 | — |
| 100.753 | `C-distributed-effects-753` | H15 | 11937–11968 | 198–204 | 93–105 | 5050–5062 | 15736–15775 | L4 · P-C | Same | Outside | — |
| 100.754 | `C-distributed-effects-754` | H08 | 11969–11999 | 205–211 | 106–118 | 5063–5075 | 15776–15815 | L4 · P-C | Same | Outside | — |
| 100.755 | `C-distributed-effects-755` | H09, H28 | 12000–12030 | 212–218 | 119–131 | 5076–5088 | 15816–15855 | L4 · P-C | Same | Outside | — |

### 101 · L-distributed-failure

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-101) · [Domain totals](#what-the-map-shows)

Body `content/lessons/ops.json:583-676` · plan `docs/curriculum/data/lessons.json:4932-4973` · drill `content/drills/09.json` · sheet `content/assessments/distributed.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 101.756 | `C-distributed-failure-756` | H02 | 12031–12061 | 219–225 | 132–144 | 5089–5101 | 15856–15895 | L4 · P-C | Same | Direct R107 | — |
| 101.757 | `C-distributed-failure-757` | H16 | 12062–12092 | 226–232 | 145–157 | 5102–5114 | 15896–15935 | L4 · P-C | Same | Outside | — |
| 101.758 | `C-distributed-failure-758` | H17 | 12093–12123 | 233–239 | 158–170 | 5115–5127 | 15936–15975 | L4 · P-C | Same | Direct R102 | — |
| 101.759 | `C-distributed-failure-759` | H17 | 12124–12152 | 240–246 | 171–183 | 5128–5140 | 15976–16015 | L4 · P-C | Same | Direct R102 | — |

### 102 · L-distributed-guarantees

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-102) · [Domain totals](#what-the-map-shows)

Body `content/lessons/ops.json:677-791` · plan `docs/curriculum/data/lessons.json:4974-5029` · drill `content/drills/09.json` · sheet `content/assessments/distributed.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 102.760 | `C-distributed-guarantees-760` | D25, H12, H18 | 12153–12184 | 247–253 | 184–196 | 5141–5153 | 16016–16055 | L5 · P-C | Same | Outside | — |
| 102.761 | `C-distributed-guarantees-761` | H06 | 12185–12217 | 254–260 | 197–209 | 5154–5166 | 16056–16095 | L5 · P-C | Same | Direct R092 | — |
| 102.762 | `C-distributed-guarantees-762` | H18, I23 | 12218–12251 | 261–267 | 210–222 | 5167–5179 | 16096–16135 | L5 · P-C | Same | Direct R103 | defense L4 |

### 103 · L-documents-formats

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-103) · [Domain totals](#what-the-map-shows)

Body `content/lessons/documents.json:2-82` · plan `docs/curriculum/data/lessons.json:5030-5083` · drill `content/drills/10.json` · sheet `content/assessments/operations-documents.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 103.776 | `C-documents-formats-776` | G10 | 12252–12289 | 2–8 | 275–287 | 5180–5192 | 16136–16175 | L4 · P-025, P-B, P-D | Same | Outside | data L4 |
| 103.777 | `C-documents-formats-777` | G12 | 12290–12327 | 9–15 | 288–300 | 5193–5205 | 16176–16215 | L4 · P-025, P-B, P-D | Same | Outside | — |
| 103.778 | `C-documents-formats-778` | G06 | 12328–12364 | 16–22 | 301–313 | 5206–5218 | 16216–16255 | L4 · P-025, P-B, P-D | Same | Direct R079 | — |
| 103.779 | `C-documents-formats-779` | G07 | 12365–12399 | 23–29 | 314–326 | 5219–5231 | 16256–16295 | L4 · P-025, P-B, P-D | Same | Direct R078 | data L4 |
| 103.780 | `C-documents-formats-780` | D08 | 12400–12436 | 30–36 | 327–339 | 5232–5244 | 16296–16335 | L4 · P-025, P-B, P-D | Same | Other R008 | — |
| 103.781 | `C-documents-formats-781` | G13 | 12437–12473 | 37–43 | 340–352 | 5245–5257 | 16336–16375 | L4 · P-025, P-B, P-D | Same | Outside | — |

### 104 · L-documents-text

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-104) · [Domain totals](#what-the-map-shows)

Body `content/lessons/documents.json:83-169` · plan `docs/curriculum/data/lessons.json:5084-5129` · drill `content/drills/10.json` · sheet `content/assessments/operations-documents.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 104.782 | `C-documents-text-782` | G14 | 12474–12503 | 44–50 | 353–365 | 5258–5270 | 16376–16415 | L4 · P-B, P-D | Same | Outside | — |
| 104.783 | `C-documents-text-783` | D11, G14 | 12504–12536 | 51–57 | 366–378 | 5271–5283 | 16416–16455 | L4 · P-B, P-D | Same | Outside | — |
| 104.784 | `C-documents-text-784` | A21, D10, G15 | 12537–12568 | 58–64 | 379–391 | 5284–5296 | 16456–16495 | L4 · P-B, P-D | Same | Other R012 | — |

### 105 · L-documents-change

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-105) · [Domain totals](#what-the-map-shows)

Body `content/lessons/documents.json:170-252` · plan `docs/curriculum/data/lessons.json:5130-5186` · drill `content/drills/10.json` · sheet `content/assessments/operations-documents.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 105.785 | `C-documents-change-785` | D14 | 12569–12601 | 65–71 | 392–404 | 5297–5309 | 16496–16535 | L4 · P-B, P-D | Same | Direct R041 | — |
| 105.786 | `C-documents-change-786` | D18, I22 | 12602–12634 | 72–78 | 405–417 | 5310–5322 | 16536–16575 | L4 · P-B, P-D | Same | Outside | — |
| 105.787 | `C-documents-change-787` | D18, G21, I22 | 12635–12667 | 79–85 | 418–430 | 5323–5335 | 16576–16615 | L4 · P-B, P-D | Same | Outside | — |
| 105.788 | `C-documents-change-788` | D20 | 12668–12700 | 86–92 | 431–443 | 5336–5348 | 16616–16655 | L4 · P-B, P-D | Same | Direct R033 | — |
| 105.789 | `C-documents-change-789` | D20 | 12701–12734 | 93–99 | 444–456 | 5349–5361 | 16656–16695 | L4 · P-B, P-D | Same | Outside | — |
| 105.790 | `C-documents-change-790` | H06 | 12735–12765 | 100–106 | 457–469 | 5362–5374 | 16696–16735 | L4 · P-B, P-D | Same | Other R092 | — |
| 105.791 | `C-documents-change-791` | G16, G18, I15 | 12766–12798 | 107–113 | 470–482 | 5375–5387 | 16736–16775 | L4 · P-B, P-D | Same | Outside | — |
| 105.792 | `C-documents-change-792` | D17 | 12799–12829 | 114–120 | 483–495 | 5388–5400 | 16776–16815 | L4 · P-B, P-D | Same | Direct R105 | — |
| 105.793 | `C-documents-change-793` | G21, H29, I21, I22, I24 | 12830–12860 | 121–127 | 496–508 | 5401–5413 | 16816–16855 | L4 · P-B, P-D | Same | Direct R105 | — |

### 106 · L-document-ocr

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-106) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-archives.json:2-119` · plan `docs/curriculum/data/lessons.json:5187-5227` · drill `content/drills/expansion-archives.json` · sheet `content/assessments/extensions.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 106.01 | `C-document-ocr-01` | G11, G13 | 12861–12892 | 2–8 | 145–157 | 5414–5426 | 16856–16894 | L4 · P-D | Variant | Direct R042 | — |

### 107 · L-web-archives

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-107) · [Domain totals](#what-the-map-shows)

Body `content/lessons/expansion-archives.json:120-252` · plan `docs/curriculum/data/lessons.json:5228-5268` · drill `content/drills/expansion-archives.json` · sheet `content/assessments/extensions.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 107.01 | `C-web-archives-01` | G16, G17, G18 | 12893–12925 | 9–15 | 158–170 | 5427–5439 | 16895–16933 | L4 · P-B, P-D | Variant | Direct R043 | — |

### 108 · L-capstone

[Lesson judgment and clinic](LESSON_BY_LESSON_AUDIT.md#lesson-108) · [Domain totals](#what-the-map-shows)

Body `content/lessons/documents.json:253-331` · plan `docs/curriculum/data/lessons.json:5269-5316` · drill `content/drills/10.json` · sheet `content/assessments/distributed.json`.

| Key | Concept | Rows | C | Drill | Sheet | E | A | Target and projects | Sheet match | Source | F-001 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 108.01 | `C-capstone-01` | I10, I23, I24 | 12926–12961 | 128–134 | 223–235 | 5440–5452 | 16934–16973 | L5 · P-E | Same | Direct R105 | defense L4 |
