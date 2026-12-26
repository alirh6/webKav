# Mission reconciliation — 2026-12-08

## Scope and source evidence

The complete educational mission (L0001–L1638), continuity mission (L1639–L2130) and explicit integration instruction (L2131–L2145) were read before replacing the charter and traceability files. Stable citations use **1-based physical source lines**, not the Read tool's displayed offsets.

- [Exact original copy](../docs/project-control/sources/mission-original.txt): **83,918 bytes**, UTF-8 without BOM, **2,145 physical lines**, **2,144 CRLFs**, no final newline.
- SHA-256 of supplied source and workspace copy: `f9c2901be088a8b0d485c6c0d2f005c9318189ea92010d4c006a1d936483d438`.
- [Source manifest and every-line classification](../docs/project-control/sources/mission-original.manifest.json).
- [Stable per-line citation view](../docs/project-control/sources/mission-original.lines.md).
- [Integrated charter](../docs/project-control/PROJECT_CHARTER.md#integration) includes a **normative full-source annex**. Normative force follows original qualifiers; examples remain examples.
- [Machine traceability](../docs/curriculum/requirements-traceability.json) and [readable traceability](../docs/curriculum/requirements-traceability.md) use source-line IDs, charter anchors and stable file/section output contracts. They do not depend on concurrent concept/lesson/project ID changes.

## Exact coverage and limits

| Measure | Result |
|---|---:|
| Byte-preserved physical source lines | 2145 / 2145 (100%) |
| Source lines reconstructed from normalized charter annex | 2145 / 2145 (100%) |
| Paragraph/bullet/context source lines with individual traceability | 1455 / 1455 (100%) |
| Non-context normative or qualified/proposed source units mapped | 1408 / 1408 (100%) |
| Supporting-context units mapped separately | 47 |
| Heading / separator / blank lines preserved/indexed, excluded from requirement denominator | 108 / 37 / 545 |
| Unmapped body lines | 0 |
| Implementation units planned | 1455 |
| Implementation units accepted by this work | 0 |
| Independent scientific/educational audit performed | No |
| Gate 1 | **NOT ACCEPTED** |

Applicability classification: `conditional-as-qualified-by-source` = 70, `proposed-project-example` = 24, `proposed-structure-or-precaution` = 33, `required` = 1253, `supporting-context` = 47, `technology-candidate-subject-to-validation` = 28.

The denominator includes every body paragraph/bullet line rather than only a manually selected subset. Supporting introductions and illustrative context are explicitly separate. A source unit is atomic at **paragraph/bullet** granularity: compound paragraphs and individual bullets can contain several obligations or named fields, and this work does not claim semantic clause-level atom counts. Every original character and clause is retained in the exact copy and reversible normalized annex. Sentence-level semantic completeness of interpretation still needs scientific/educational review.

Output contracts describe expected files/sections and evidence types; they do not prove those files currently implement every requirement. Concrete lesson, exercise, assessment and project bindings must still be checked by the curriculum owner. Preserving and mapping 100% of source lines is **not 100% implementation completion**, mastery validation, source/API verification or independent acceptance. Acceptance evidence arrays remain empty; all implementation statuses are `planned`.

## Reconciliations without conflicting mandates

| Source spans | Finding and treatment |
|---|---|
| [L2131–L2139](../docs/project-control/sources/mission-original.lines.md#L2131) | The source explicitly calls both missions complementary. The detailed first mission and later continuity mission are both normative; later shorter lists do not replace earlier details. Duplicate source units remain separate in traceability. |
| [L0141–L0154](../docs/project-control/sources/mission-original.lines.md#L0141), [L1708–L1741](../docs/project-control/sources/mission-original.lines.md#L1708) | Architecture deliverables and minimum scope complement one another. Detailed 17-phase topical requirements remain present; the shorter domain inventory is not a reduced curriculum. |
| [L0183–L0197](../docs/project-control/sources/mission-original.lines.md#L0183) | Only hard prerequisite edges must form a DAG. Advanced dependencies used as entry conditions require deadlock checks. Related/applied links need not all be acyclic. |
| [L0213–L0263](../docs/project-control/sources/mission-original.lines.md#L0213) | Explicit short/standard/advanced lists contain 6/12/15 bullets. The phrase “18-part Deep Dive structure” refers to an unenumerated coverage reference. No extra 18-item list is invented, and the source says the template is not mandatory padding. This is a descriptive ambiguity, not a conflicting execution order or permission to delete depth. |
| [L0893–L0927](../docs/project-control/sources/mission-original.lines.md#L0893), [L1806–L1819](../docs/project-control/sources/mission-original.lines.md#L1806) | Twenty-four progressive examples are proposed project decompositions, not a fixed maximum or mandatory one-to-one artifact count. Five capstone domains and their specific feature contracts remain explicit. |
| [L0820–L0824](../docs/project-control/sources/mission-original.lines.md#L0820), [L1827–L1834](../docs/project-control/sources/mission-original.lines.md#L1827) | Shorter later rights statements do not relax earlier explicit prohibitions or controlled-lab/auth/session limits. Access permission, ToS, robots, privacy, ownership, copyright, protection, retention, rate limits and API permission remain separate. |
| [L1256–L1279](../docs/project-control/sources/mission-original.lines.md#L1256) | Twenty lesson coverage points are retained, with the original proportionality qualifier; unrelated sections are not mechanically forced into every lesson. |
| [L1305–L1336](../docs/project-control/sources/mission-original.lines.md#L1305) | Each of twelve metrics needs formula, numerator/denominator, boundary, tool, environment, data volume, repetitions, variability and interpretation limits. Non-ratio measures must explain applicability of numerator/denominator rather than manufacture a ratio. No universal target is invented before a real baseline. |
| [L1446–L1486](../docs/project-control/sources/mission-original.lines.md#L1446), [L2101–L2115](../docs/project-control/sources/mission-original.lines.md#L2101) | Initial checker and architecture work can start early and mature in Gate 2; three pilots follow before bulk. Gate 1 validation, Gate 3 pilot review and the final integration review all remain required. Local “Gate 0” is an environment/control milestone, not a replacement for source Gates 1–6. |
| [L1526–L1546](../docs/project-control/sources/mission-original.lines.md#L1526), [L1956–L1966](../docs/project-control/sources/mission-original.lines.md#L1956) | Initial HANDOFF and later eight control documents have cumulative fields. Their official local home is docs/project-control; older decision records remain preserved/superseded with rationale. |
| [L1974–L1984](../docs/project-control/sources/mission-original.lines.md#L1974) | Context percentages are precautionary suggestions, not measured capacity or hard scheduling guarantees; preparing the handoff before risk remains mandatory. |
| [L1397–L1399](../docs/project-control/sources/mission-original.lines.md#L1397), [L2090–L2092](../docs/project-control/sources/mission-original.lines.md#L2090) | Self-review and structural checks are not independent audit. Missing independent review stays an open acceptance limitation. |

## Conflicts requiring owner decision

**None identified in this reconciliation.** No owner approval, conflict resolution authority or independent audit is claimed. The Deep Dive count-reference ambiguity above remains visible; source text and the concrete depth lists are preserved. A true future contradiction must be recorded with both source spans, impact, options and proposed resolution for owner approval before changing a standard.

## Validation performed by the generator

The generator checks supplied-source hash, byte equality of the preserved copy, complete/unique 1-based source index, exact source quote/span equality for every body unit, reversible normalized-annex equality, every charter section/annex anchor, all output contract file existence, unique IDs, complete source-line classification and `planned`/empty-acceptance-evidence invariants. It checks 20 lesson points, 15 API fields, 6/12/15 Deep Dive bullets, 27 lab scenarios, 8 lab controls, 10 BiDi rules, 10 semantic types, 12 metrics/9 definition fields, 12/10/6 project contract fields, 10 handoff steps and 9 entrance steps against the source ranges.

These are local preservation and structural checks run by the authoring agent, not an independent audit of science, teaching depth, code behavior or rendered Reader quality. No npm install, package/version claim, current Course Checker result, broad product test pass or git commit is part of this work. The coordinator may separately run its local link checker.

Reproduction command (from the repository root, in a clean working copy):

```bash
python -I scripts/build-traceability.py --workspace . --source docs/project-control/sources/mission-original.txt
```

Executed locally on Windows/Git Bash with Python 3.14; final exit code **0**. Result: **PASS** for byte preservation, normalized annex, source-unit spans, charter anchors, output paths, specified contract counts and planned-only status. This command regenerates only the listed owned outputs and fails if the original source hash changes.

## Files within this task's ownership

- docs/project-control/PROJECT_CHARTER.md
- docs/curriculum/requirements-traceability.md
- docs/curriculum/requirements-traceability.json
- docs/project-control/sources/mission-original.txt
- docs/project-control/sources/mission-original.manifest.json
- docs/project-control/sources/mission-original.lines.md
- reports/mission-reconciliation.md
- scripts/build-traceability.py — isolated standard-library generation/verification helper, invoked with explicit paths and Python -I.

Other control/curriculum/content/package/checker files were not written by this helper. Parallel owners remain responsible for their artifacts. No bulk lesson content was produced.

## Exact continuation and acceptance prerequisites

The curriculum owner must bind the source topics to actual teaching locations, exercises, assessment versions, mastery criteria and project uses, and resolve all unverified references and scientific/educational findings. The control owner must reflect these limits in PROJECT_STATE, EVIDENCE, OPEN_ISSUES and HANDOFF. An actual review of the integration and architecture, documented independent-audit status and verifiable acceptance evidence are required before claiming Gate 1 acceptance; the three JavaScript/HTTP/Playwright pilots and their review must precede bulk production.
