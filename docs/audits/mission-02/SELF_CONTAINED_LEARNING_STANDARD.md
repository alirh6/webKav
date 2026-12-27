# Self-contained learning standard

Mission 02 · 26 December 2026 · Proposed editorial and learner acceptance contract · [Route](FINAL_CURRICULUM_ARCHITECTURE.md) · [Gap register](SELF_CONTAINEDNESS_GAP_REGISTER.md)

## The test of independence

Give a novice the offline package, a compatible ordinary machine or provisioned alternative, and the starting instructions in Persian. Remove the instructor, external links, completed answers and any pre-existing development setup. Can the learner find the next action, explain it, recognize a wrong result, recover and do a different task? For every essential operation there must be an internal path to yes. A blocked or untested step stays open. An optional official reference cannot be the path's only bridge.

The current [study guide](../../curriculum/study-steps.md) lines 3–7 distinguishes 668 steps and 67 extra feedback exercises from independent review. Its [first pilot](../../curriculum/first-pilot.md) lines 25–45 already distinguishes a saved file, the result of running it and the help received. Preserve both distinctions. The [Reader export](../../../src/reader/assessment.js) lines 35–60 reports its verification limits correctly. A checklist is useful for study. Future acceptance depends on the evidence below.

## Unit of review

Review a **complete learning sequence for one decision**. It may span short pages, a runnable example, a clinic and a changed assignment. An introduction may end with a prediction. It cannot discharge the later independent action. Each page names the engineering question, the decision it supports, its required operations, its place on the route, what to submit and where to recover. Give a stable route back after reopening, with a text alternative to an interactive element. Do not make a learner search the whole course to resolve a missing first use.

Use these types by function. **O** is orientation or a decision without code. **M** builds a mental or execution model. **I** is first implementation or an important API. **D** diagnoses an incident. **T** is an independent transfer or project assessment. A mixed page inherits the stronger obligation for each part. A reference card or short reminder links to its owning sequence and cannot introduce a required operation alone.

**R** means required here. **L** requires a named internal companion at the point of need in the same sequence. **C** requires a recorded applicability decision under the trigger in the last column. **A** means after the attempt has been preserved, including the retry route. **—** excludes solution disclosure during an independent attempt. O includes the first no-terminal material. Its work product can be a paper ledger.

| # | Element | O | M | I | D | T | What a reviewer must be able to find |
|---|---|---|---|---|---|---|---|
| 1 | Clear explanation | R | R | R | R | R | The real question, stakes and scope in ordinary Persian. T explains the brief. |
| 2 | Beginner entry | R | R | R | L | L | Smallest assumed action, first-use terms, accessible re-entry and readiness probe. |
| 3 | Technical precision | R | R | R | R | R | Exact states, units, boundaries, permitted observations and counterexample to an overbroad rule. |
| 4 | Analogy | C | C | C | C | — | Use if an abstraction remains opaque. State the correspondence and exactly where it breaks. |
| 5 | Visible or execution demonstration | C | R | R | R | A | For spatial, temporal or multi-step work, provide a labeled trace or diagram with a linear text equivalent. |
| 6 | Correct executable example | C | C | R | R | A | Required whenever a code, command, engine or runtime claim is taught. Paper reasoning uses a fully worked decision instead. |
| 7 | Important code explained | C | C | R | R | A | Every line controlling inputs, mutation, order, scope, matching, failure, lifetime, output or authority. Include commands. |
| 8 | Expected output | R | R | R | R | R | Public shape, invariant, order policy and acceptance boundary. Give concrete worked values in teaching. Reserve hidden answers for the evaluator. |
| 9 | Why it works | R | R | R | R | A | Link each material step to an invariant and the change that would make it false. T elicits the learner's own explanation first. |
| 10 | Common mistakes | R | R | R | R | A | Plausible attractive wrong rule, how it appears and how to distinguish it. |
| 11 | Failure examples | R | R | R | R | A | At least one failure with observable consequence, including a wrong success where relevant. |
| 12 | Debugging exercise | L | L | R | R | R | Locate the earliest divergence, test rival causes, repair and show a failing-before regression. A decision can require correcting a false assumption. |
| 13 | Guided practice | R | L | R | R | — | Predict, perform, compare and change one condition. Hints are progressively disclosed. |
| 14 | Independent exercise | R | L | R | R | R | Different input and decision without a worked route. Preserve the initial attempt. |
| 15 | Increasing difficulty | R | R | R | R | R | Identify the support removed, new source of difficulty and return point. |
| 16 | Review questions | R | R | L | L | A | Recover a prior distinction, revisit after another task and check the reasoning. |
| 17 | Conceptual check | R | R | R | R | R | Predict an unseen outcome or explain when a proposed rule would fail. |
| 18 | Practical task | R | L | R | R | R | Deliver a marked observation, artifact, runtime record or independent decision with evidence. |
| 19 | Project application | L | L | R | R | R | Pin a [commission](PROJECT_AND_LAB_PROGRESSION.md), operation, failure and observable acceptance criterion. |
| 20 | Official authority | C | R | R | R | R | Locate behavior in a reviewed source and show how to read it. For fictional terms distinguish the supplied grant from real authority. |
| 21 | Specific feedback | R | R | R | R | A | Distinguish wrong, missing evidence and environment fault. Point to the first mismatch and a new practice case. |
| 22 | Mastery criteria | R | R | R | R | R | Publish level, permitted aids, required evidence, critical stops, minimum and conditions for retry before work. |

If D is itself scored, use T during its blind portion and D for instruction on a separate case. After an independent assessment, use a parallel retired case for explanations that would disclose a live key. Every required concept has the complete sequence, including changed independent practice, even if no individual page contains all elements.

## Authoring and inspection contract

1. **Resolve first use.** Build a list of verbs, terms, symbols, tools, units and decisions in the prompt, starter files, examples, diagnostics, expected output and recovery. For each, name its earlier demonstrated operation, in-place bridge with a check, or explicitly supplied interface. A supplied facility has visible inputs, result, limits, failure and later removal. A prompt cannot require interpreting an unexplained magic line. Recover from an absent operation by a local branch and resume at the failed step. [Placement and edge decisions](LESSON_PLACEMENT_AND_DISPOSITION.md) give the starting inventory.
2. **Honor the charter.** Record the 20 points in [section 14](../../project-control/PROJECT_CHARTER.md#lesson) by locator or justified inapplicability. Points 1–4 and 16 are the question, importance, dependency and prior connection. Points 5–9 are the definition, model, mechanism and two examples. Points 10–15 are executable evidence, line analysis, right and wrong uses, errors and diagnosis. Points 17–20 close the project, guided practice, independent work and assessment. A complete form with empty teaching fails the review.
3. **Specify each important API.** Per [section 13](../../project-control/PROJECT_CHARTER.md#api) name definition, purpose, problem, inputs, outputs, errors, limits, failure behavior, lifecycle, resource owner, correct use, wrong use, scraping application, runnable example and exercise. Include defaults relied on, who closes or cancels, how an error crosses the boundary, runtime and version, and what changes under a competing design. Require this also for a course-provided helper. A synopsis of arguments alone fails.
4. **Make examples reproducible.** Supply exact approved materials, offline location, working directory, platform and version, setup and verification actions, expected result, permitted variance, exit behavior, artifact location, safe reset, retry path and common setup errors. Use one complete simple case and one domain case. State whether observed, replayed or modeled. Validate commands and code as displayed in a clean compatible environment, then induce a failure and verify recovery. A skipped browser, stale output, missing binary or silent fallback fails the execution claim.
5. **Teach judgment.** At each choice contrast two plausible solutions under the same permission, data contract and budget. Ask which evidence would change the recommendation. Trace a counterexample through source, control flow, published effect and consumer. Introduce one independently observable change at a time before combining changes. A later repetition must remove help, change a representation, widen a boundary or expose a new failure.
6. **Reconcile assessment.** Maintain one approved version of input, task, artifact, criteria, rubric, critical failures and expected evidence. Bind the learner card and evaluator to it or to a reviewed, separately identified equivalent variant. A rubric requiring a file cannot be paired with a free-text-only submission without an artifact path. Expose every safety stop before submission. Run the [worksheet checks](MISSION_01_INDEPENDENT_VERIFICATION.md) on every change. Preserve outdated work and require review before transferring credit.
7. **Close the loop.** During teaching use prediction → worked trace → learner imitation → changed condition → fault → diagnosis → repair → independent variation → delayed transfer. The [award standard](MASTERY_AND_GRADUATION_STANDARD.md) controls independence. An unanswered or unresolved item cannot silently unlock a hazardous operation. Permit unrelated low-risk practice.

## Feedback that works without a tutor

For each common mistake, supply a minimal reproducer, observed vs expected evidence, a non-revealing next observation, one more specific hint, a fully reasoned model after commitment, the relevant internal section and a different retry. Recognize correct alternatives by observable behavior. Give self-review examples at the boundary of adequate, incomplete and wrong written explanations. For disputed open work provide a checklist of propositions, evidence and counterexamples and label unresolved judgment honestly. Do not require a reviewer to unlock the next learning activity.

| Observed work | First diagnostic response | Independent retry and rejection |
|---|---|---|
| First saved change produces yesterday's output | Compare the saved name, working folder and a changed marker with the running file before changing logic. | Another folder has the same visible name. Reject a screenshot without the actual input and fresh output. |
| Two correct prices paired with the wrong products | Reconstruct the owner of the first mismatched value. Compare counts inside each record and across the page. | A missing middle field and a decoy outside the list. Reject a position-based join even if the sum is right. |
| A conversion passes type checking and returns an unusable number | Ask which value was checked and which value leaves the boundary. Inspect scale and unit separately. | Change the upper limit, then the unit. Reject a nonfinite or out-of-contract result presented as trusted. |
| A 503 treated as missing evidence of a response | Look for a received status and separate it from later body events. Compare with an interrupted connection. | Headers arrive, then the body stops. Preserve both observations. Reject a single ambiguous label. |
| A clean retry produces a duplicate effect | Align attempt, durable write and acknowledgment on one timeline. Check the sink independently of the message count. | Interruption moves to the other side of commit. Reject a fix that hides duplicates only in the report. |

## Persian, documentation and access

Apply [section 17](../../project-control/PROJECT_CHARTER.md#reader) to every delivery format. At first use **in each lesson**, put the English technical term beside a contextual Persian explanation in parentheses. For example, *Cursor* (نشانه‌ای که سرور برای دریافت بخش بعدی داده می‌دهد و نباید مقدارش را حدس زد). Keep the original spelling searchable. Use Persian RTL containers, semantic LTR isolation for English terms, paths, URLs, commands, inline and block code and explicit direction for math, quotations, table cells and comments. Preserve literal program text and identifiers during search, copy and paste. Test mixed numbers, brackets, Persian and Arabic letter variants, half-spaces, long paths, wrap, zoom, narrow screens, keyboard focus, accessible names, error announcements and a screen reader. Never rely on color, mouse position or a screenshot alone. Provide tables for timelines, captions or transcripts for demonstrations and a keyboard alternative for every action. Verify real mixed text in the Reader and printable packet.

Build documentation fluency incrementally. In B01 locate a term and match its meaning. In B02 find a parameter and predict a return. In B03 distinguish type declaration from behavior. In B05 compare a protocol rule with a client's defaults. In B07 diagnose version-dependent browser behavior. In B10 and Q15 identify an unfamiliar official section, find the version, test a prediction, reconcile a mismatch and write a bounded decision in Persian. Supply a lawful, versioned offline extract or an equivalent original reference sheet and local index. Never require global English fluency, a live site or copyrighted copies to reach an essential explanation. See the [reference standard](TECHNICAL_REFERENCE_STANDARD.md).

## Acceptance before scale

Require an author trace, independent technical replay and independent instructional walk-through. Remove the worked answer and network. Verify a beginner can find the first action and the recovery route. Try one wrong answer per critical misconception, a valid alternative, a missing prerequisite and an unavailable tool. Require the right feedback, explicit limits and a changed retry. Then observe genuine novices under the [phase plan](IMPLEMENTATION_PHASES_AND_ACCEPTANCE_CRITERIA.md), recording help, first divergence, delayed return and departures. A repeated unknown term, unworkable recovery, contradictory key, essential paid dependency, inaccessible decisive action or unsafe run blocks release of the affected path. Record actual observations separately from editorial completion.
