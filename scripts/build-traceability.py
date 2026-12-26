#!/usr/bin/env python3
"""Preserve mission bytes and generate paragraph/bullet traceability in owned files only.
Run with Python -I; paths are arguments, and source content is treated only as text.
"""
from pathlib import Path
import argparse
import hashlib
import html
import json
import re
from collections import Counter

parser = argparse.ArgumentParser()
parser.add_argument('--workspace', required=True)
parser.add_argument('--source', required=True)
args = parser.parse_args()
root = Path(args.workspace).resolve()
source = Path(args.source).resolve()
raw = source.read_bytes()
text = raw.decode('utf-8-sig')
lines = text.splitlines()
digest = hashlib.sha256(raw).hexdigest()
if digest != 'f9c2901be088a8b0d485c6c0d2f005c9318189ea92010d4c006a1d936483d438':
    raise SystemExit('Original mission differs from the fully read source; review before regenerating.')
if len(lines) != 2145:
    raise SystemExit('Unexpected original mission line count.')
normalized = '\n'.join(lines)
source_dir = root / 'docs/project-control/sources'
source_dir.mkdir(parents=True, exist_ok=True)
copy_path = source_dir / 'mission-original.txt'
if copy_path.exists() and copy_path.read_bytes() != raw:
    raise SystemExit('Refusing to replace a different preserved original.')
copy_path.write_bytes(raw)


def write(rel, value):
    path = root / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(value, encoding='utf-8', newline='\n')


def json_write(rel, value):
    write(rel, json.dumps(value, ensure_ascii=False, indent=2) + '\n')


def excerpt(start, end):
    return '\n'.join(lines[start - 1:end])


def body(start, end):
    return [s for s in lines[start - 1:end] if s.strip() and not s.startswith('#') and s.strip() != '---']


def source_link(start, end=None):
    label = f'L{start:04d}' + (f'–L{end:04d}' if end and end != start else '')
    return f'[{label}](sources/mission-original.lines.md#L{start:04d})'


# Exact inclusive source ranges define stable governance/output contracts, never curriculum IDs.
contracts = [
    (1, 56, 'mission', 'مأموریت و موفقیت', 'docs/curriculum/learning-outcomes.md', 'Independent unseen-source engineering outcomes and priority order', ['unseen-problem assessment', 'architecture defense', 'outcome coverage review']),
    (57, 82, 'roles', 'نقش‌ها و مسئولیت', 'docs/curriculum/assessment-strategy.md', 'Role responsibility and prerequisite-before-use/diagnostic policy', ['prerequisite review', 'diagnostic assessment record']),
    (83, 131, 'technology', 'فناوری و مقایسه', 'docs/curriculum/technical-reference-policy.md', 'Technology candidacy and technical comparison criteria', ['official-reference review', 'compatibility experiment', 'technical decision record']),
    (132, 199, 'curriculum', 'معماری آموزشی و گراف', 'docs/curriculum/course-blueprint.md', 'Gate 1 twelve deliverables, concept fields, typed edges, coverage and validator contract', ['coverage matrix review', 'typed dependency validation', 'curriculum audit']),
    (200, 271, 'deep-dive', 'پیش‌نیاز و Deep Dive', 'docs/curriculum/concept-registry.md', 'Depth-specific teaching contract, prior teaching location, justified exclusions', ['prerequisite teaching review', 'depth rubric review', 'independent transfer problem']),
    (272, 311, 'assessment', 'تشخیص و تسلط', 'docs/curriculum/assessment-strategy.md', 'Diagnostic types, L0–L5 and assessment record fields', ['versioned assessment record', 'rubric judgment', 'independent review where claimed']),
    (312, 770, 'phases', 'هفده فاز و جزئیات', 'docs/curriculum/course-blueprint.md', 'Phase topical detail; each concept tied to teaching, exercise, assessment and project use', ['topic-level curriculum audit', 'lesson/exercise/assessment mapping', 'unseen-problem evidence']),
    (771, 799, 'supplementary', 'حوزه‌های تکمیلی', 'docs/curriculum/coverage-matrix.md', 'Supplementary formats, language, change, archives and data quality coverage', ['format/language coverage review', 'fixture and assessment record']),
    (800, 826, 'rights', 'حقوق و مسئولیت', 'docs/curriculum/course-blueprint.md', 'Separate rights/privacy/copyright/retention/rate/API teaching and authorized lab scope', ['authorization/scope review', 'rights distinction assessment']),
    (827, 881, 'lab', 'آزمایشگاه', 'docs/curriculum/project-roadmap.md', 'Offline lab scenario catalog and deterministic controls contract', ['offline/reset execution', 'failure scenario expected-versus-actual result']),
    (882, 1058, 'projects', 'پروژه و قرارداد', 'docs/curriculum/project-roadmap.md', 'Progressive project examples, five capstones and full before/during/after contracts', ['project contract review', 'acceptance and recovery execution', 'architecture defense']),
    (1059, 1088, 'api', 'آموزش API و کد', 'docs/curriculum/course-blueprint.md', 'Important API teaching contract and behavior-determining code analysis', ['API correctness review', 'runnable example and failure test', 'independent exercise']),
    (1089, 1132, 'references', 'منابع و نسخه‌ها', 'docs/curriculum/technical-reference-policy.md', 'Official-source fields, tested version distinction, pin/lockfile and compatibility policy', ['dated source validation', 'lockfile install evidence', 'compatibility execution']),
    (1133, 1252, 'reader', 'Reader فارسی و BiDi', 'docs/curriculum/course-blueprint.md', 'Reader: ten BiDi rules, ten semantic types, Persian/search/security/accessibility/visual contracts', ['mixed-direction rendered review', 'keyboard and responsive verification', 'safe rendering/import tests']),
    (1253, 1301, 'lesson', 'استاندارد درس', 'docs/curriculum/course-blueprint.md', 'Twenty coverage points, engineering question, nine learning steps and failure analysis', ['lesson coverage/depth review', 'runnable code', 'guided/independent/transfer assessment']),
    (1302, 1338, 'metrics', 'کارایی و سنجه‌ها', 'docs/curriculum/project-roadmap.md', 'Twelve metrics with formula, numerator/denominator, measurement boundary and baseline', ['reproducible baseline report', 'formula/boundary review', 'controlled performance run']),
    (1339, 1401, 'quality', 'سه لایه کیفیت', 'docs/curriculum/curriculum-audit.md', 'Structural, actual technical execution and independent scientific/educational audit', ['structural report', 'command/environment/output/result log', 'independent audit or explicit open defect']),
    (1402, 1440, 'structure', 'ساختار فایل‌ها', 'docs/curriculum/course-blueprint.md', 'Need-driven folder/config structure; no empty showcase artifacts', ['repository structure review', 'configuration execution']),
    (1441, 1506, 'gates', 'دروازه‌ها', 'docs/curriculum/completion-criteria.md', 'Gate 1–6 inputs/outputs, no bulk before validated architecture and proven pilots', ['gate acceptance record', 'pilot quality review', 'acceptance evidence']),
    (1507, 1548, 'handoff', 'استقلال و تحویل', 'docs/project-control/HANDOFF.md', 'Unified decisions, parallel-work contracts, persistent handoff fields', ['handoff completeness review', 'reproducible resume exercise']),
    (1549, 1570, 'completion', 'اتمام واقعی', 'docs/curriculum/completion-criteria.md', 'Thirteen completion conditions and explicit remaining defects', ['coverage and dependency review', 'project/reader/lab/mastery evidence', 'final audit']),
    (1571, 1607, 'startup', 'شروع و گزارش Gate 1', 'reports/environment-baseline.md', 'Environment inventory and eight-item end-of-Gate-1 coverage report', ['actual environment record', 'Gate 1 curriculum audit']),
    (1608, 1638, 'mission', 'توانایی واقعی', 'docs/curriculum/learning-outcomes.md', 'Independent engineering ability over volume, templates, superficial code or green tests', ['unseen-problem performance', 'learning-value review']),
    (1639, 1654, 'continuity', 'مأموریت تداوم', 'docs/project-control/PROJECT_STATE.md', 'Recoverable durable mission, state, evidence and transfer between agents', ['state/evidence consistency review', 'fresh-agent resume exercise']),
    (1655, 1676, 'mission', 'اولویت‌های مکمل', 'docs/curriculum/completion-criteria.md', 'Scientific and educational quality over speed; relevant work without artificial operation caps', ['priority and scope review']),
    (1677, 1705, 'technology', 'فناوری مکمل', 'docs/curriculum/technical-reference-policy.md', 'TypeScript/Node, real JavaScript depth and evidence-based tool selection', ['compatibility/source evidence', 'technical decision record']),
    (1706, 1744, 'phases', 'دامنه مکمل', 'docs/curriculum/coverage-matrix.md', 'Minimum scientific domains with location, prerequisites, mastery and assessment', ['topic-level coverage and prerequisite audit']),
    (1745, 1768, 'deep-dive', 'آموزش مکمل', 'docs/curriculum/assessment-strategy.md', 'Prerequisite stop/teach/return and calibrated depth/mastery assessment', ['depth review', 'independent implementation/debug/transfer assessment']),
    (1769, 1803, 'reader', 'Reader مکمل', 'docs/curriculum/course-blueprint.md', 'Local Reader, BiDi, first-use contextual term definition and study features', ['rendered Persian/English review', 'Reader feature verification']),
    (1804, 1825, 'projects', 'پروژه و آزمایشگاه مکمل', 'docs/curriculum/project-roadmap.md', 'No arbitrary project count, five capstone areas and offline controlled lab', ['project contracts', 'offline lab execution']),
    (1826, 1837, 'rights', 'حقوق مکمل', 'docs/curriculum/course-blueprint.md', 'Separate access/terms/robots/privacy/ownership/protection; authorized experiments', ['rights/scope review']),
    (1838, 1969, 'control-files', 'هشت فایل کنترل', 'docs/project-control/PROJECT_STATE.md', 'Eight control documents with mandatory field contracts defined in charter', ['field-by-field control-document review', 'state/evidence consistency check']),
    (1970, 2030, 'handoff', 'پروتکل دقیق تحویل', 'docs/project-control/HANDOFF.md', 'Context warning policy, ordered ten-step handoff and fifteen handoff content fields', ['ordered handoff review', 'affected-test evidence', 'precise continuation rehearsal']),
    (2031, 2052, 'entrance', 'ورود ایجنت', 'docs/project-control/NEXT_AGENT_PROMPT.md', 'Nine-step entrance sequence and evidence-over-report reconciliation', ['fresh-agent entry review', 'report/files discrepancy record']),
    (2053, 2081, 'change', 'تغییرات و Checker', 'docs/project-control/DECISIONS.md', 'Versioned decisions, dependency/API impact checks, structural checker boundary', ['decision history review', 'change impact analysis', 'structural validator report']),
    (2082, 2095, 'quality', 'ممیزی مکمل', 'docs/curriculum/curriculum-audit.md', 'Three QA layers and independent-audit absence recorded as open defect', ['independent audit or explicit unavailable/open record']),
    (2096, 2118, 'startup', 'شروع مکمل', 'reports/environment-baseline.md', 'Inventory, permanent control records, complete charter/architecture, initial checker and three pilots', ['environment inventory', 'control/architecture review', 'pilot execution/review']),
    (2119, 2130, 'continuity', 'اصل تداوم نهایی', 'docs/project-control/HANDOFF.md', 'Recoverable project with unchanged scientific/educational quality across agents', ['continuation and standards consistency review']),
    (2131, 2145, 'integration', 'تلفیق و تعارض', 'docs/curriculum/requirements-traceability.json', 'Complementary missions, full source-to-charter mapping, owner decisions for true conflicts and review before bulk', ['source hash/equality verification', 'source-unit mapping review', 'owner decision if conflicting'])
]
for n in range(1, len(lines) + 1):
    assert sum(a <= n <= b for a, b, *_ in contracts) == 1, n

phase_specs = [
    (0, 317, 329), (1, 330, 360), (2, 361, 384), (3, 385, 413),
    (4, 414, 437), (5, 438, 481), (6, 482, 509), (7, 510, 532),
    (8, 533, 557), (9, 558, 588), (10, 589, 612), (11, 613, 637),
    (12, 638, 666), (13, 667, 717), (14, 718, 741), (15, 742, 765), (16, 766, 768)
]
phase_for_line = {n: p for p, a, b in phase_specs for n in range(a, b + 1)}

# Document structure/prose labels/examples are kept and mapped, but not presented as independent commands.
context_lines = {
    9, 38, 60, 86, 183, 203, 279, 288, 334,
    893, 933, 935, 953, 955, 971, 973, 993, 995,
    1019, 1034, 1047, 1094, 1102, 1148, 1193, 1195, 1232,
    1448, 1464, 1631, 1645, 1657, 1683, 1775, 1796, 1798,
    1844, 1852, 1873, 1893, 1895, 1908, 1926, 1944, 1978,
    2055, 2100
}
# Explanatory examples remain illustrative; proposed project decompositions are not a fixed project-count mandate.
def applicability(n):
    if 895 <= n <= 928:
        return 'proposed-project-example'
    if n in context_lines:
        return 'supporting-context'
    if 97 <= n <= 111 or 1684 <= n <= 1698:
        return 'technology-candidate-subject-to-validation'
    if 1405 <= n <= 1436 or 1978 <= n <= 1984:
        return 'proposed-structure-or-precaution'
    if 119 <= n <= 129 or 216 <= n <= 259 or 1256 <= n <= 1279 or n in {600, 681, 1246, 1792}:
        return 'conditional-as-qualified-by-source'
    return 'required'

index_rows = []
requirements = []
heading_stack = []
current_lead = None
for n, line in enumerate(lines, 1):
    contract = next(c for c in contracts if c[0] <= n <= c[1])
    _, _, anchor, title, output, output_section, evidence = contract
    if not line.strip():
        classification = 'blank'
    elif line.strip() == '---':
        classification = 'separator'
    elif line.startswith('#'):
        classification = 'heading'
        level = len(line) - len(line.lstrip('#'))
        heading_stack = [(l, t) for l, t in heading_stack if l < level]
        heading_stack.append((level, line.lstrip('#').strip()))
        current_lead = None
    else:
        classification = 'supporting-context' if n in context_lines else ('bullet' if re.match(r'^(?:- |\d+\. )', line) else 'paragraph')
        if not re.match(r'^(?:- |\d+\. )', line):
            current_lead = {'lineStart': n, 'lineEnd': n, 'quote': line}
    entry = {'line': n, 'classification': classification, 'text': line, 'requirementId': None}
    if classification not in {'blank', 'separator', 'heading'}:
        rid = f'SRC-L{n:04d}'
        scope = [t for _, t in heading_stack]
        phase_anchor = f'phase-{phase_for_line[n]:02d}' if n in phase_for_line else anchor
        req = {
            'id': rid,
            'summary': re.sub(r'^(?:- |\d+\. )', '', line),
            'source': {'file': 'docs/project-control/sources/mission-original.txt', 'sha256': digest,
                       'lineStart': n, 'lineEnd': n, 'quote': line,
                       'citation': f'docs/project-control/sources/mission-original.lines.md#L{n:04d}',
                       'missionPart': 'educational-original' if n <= 1638 else ('continuity-complement' if n <= 2130 else 'explicit-integration-instruction'),
                       'headingContext': scope,
                       'leadInContext': current_lead if current_lead and current_lead['lineStart'] != n else None},
            'unitType': classification,
            'applicability': applicability(n),
            'charter': {'file': 'docs/project-control/PROJECT_CHARTER.md', 'section': phase_anchor,
                        'anchor': f'docs/project-control/PROJECT_CHARTER.md#{phase_anchor}',
                        'normativeAnnexAnchor': f'docs/project-control/PROJECT_CHARTER.md#source-L{n:04d}'},
            'outputs': [{'file': output, 'sectionContract': output_section, 'expectation': re.sub(r'^(?:- |\d+\. )', '', line)}],
            'teachingContract': None,
            'evidence': evidence,
            'status': 'planned',
            'sourcePreservationStatus': 'verified-byte-copy-and-normalized-annex',
            'charterMappingStatus': 'mapped-for-review',
            'acceptanceEvidence': [],
            'ambiguity': None
        }
        # Teaching locations are contracts for subsequent Gate 1 binding, not claims that content exists.
        if anchor in {'phases', 'supplementary', 'deep-dive', 'lesson', 'api', 'assessment', 'technology', 'rights'}:
            req['teachingContract'] = {
                'lesson': 'docs/curriculum/lesson-dependency-map.md — bind the named topic to a taught-before-use lesson location',
                'exercise': 'docs/curriculum/assessment-strategy.md — bind a guided/independent exercise with acceptance criteria',
                'assessment': 'docs/curriculum/mastery-rubric.md — bind assessment, target L3/L4 as applicable and review status',
                'acceptance': 'docs/curriculum/coverage-matrix.md — record actual artifact locations and evidence before acceptance',
                'bindingStatus': 'planned-file-section-contract; concrete lesson/exercise/assessment bindings not verified'
            }
        # Control-document bullets map to the document they actually constrain, not a generic state file.
        control_file = next((name for a, b, name in [
            (1848, 1870, 'PROJECT_CHARTER.md'), (1871, 1890, 'PROJECT_STATE.md'),
            (1891, 1905, 'ROADMAP.md'), (1906, 1923, 'DECISIONS.md'),
            (1924, 1941, 'EVIDENCE.md'), (1942, 1955, 'OPEN_ISSUES.md'),
            (1956, 1961, 'HANDOFF.md'), (1962, 1969, 'NEXT_AGENT_PROMPT.md')
        ] if a <= n <= b), None)
        if control_file:
            req['outputs'][0]['file'] = f'docs/project-control/{control_file}'
            req['outputs'][0]['sectionContract'] = 'Mandatory content/field contract in charter #control-files'
        if n == 261:
            req['ambiguity'] = 'Source refers to an 18-part coverage structure but enumerates no separate 18-item list; preserve concrete depth lists and proportionality qualifier, do not invent missing items.'
        if anchor == 'phases':
            req['outputs'].append({'file': 'docs/curriculum/concept-registry.md',
                                   'sectionContract': 'Topic entry, teaching depth, prerequisites, mastery, exercise, assessment and project-use bindings',
                                   'expectation': 'Bind this source topic without relying on mutable concept/lesson IDs.'})
        requirements.append(req)
        entry['requirementId'] = rid
    index_rows.append(entry)

classes = Counter(r['classification'] for r in index_rows)
app_counts = Counter(r['applicability'] for r in requirements)
body_count = len(requirements)
normative_count = sum(r['applicability'] != 'supporting-context' for r in requirements)
source_manifest = {
    'schemaVersion': 1, 'sourceId': 'mission-original-2026-12-08',
    'originalPath': copy_path.relative_to(root).as_posix(), 'workspaceCopy': 'docs/project-control/sources/mission-original.txt',
    'sha256': digest, 'bytes': len(raw), 'encoding': 'UTF-8 without BOM',
    'lineEnding': 'CRLF', 'lineNumbering': '1-based physical lines; splitlines(); no terminal empty line',
    'lineCount': len(lines), 'hasFinalNewline': raw.endswith(b'\n'),
    'crlfCount': raw.count(b'\r\n'),
    'normalizedAnnexSha256': hashlib.sha256(normalized.encode('utf-8')).hexdigest(),
    'normalizedAnnexRule': 'Preserve every Unicode source line; CRLF becomes LF. Source-line anchors and separating blank lines are editorial wrappers, not source text.',
    'missionBoundaries': [{'part': 'educational-original', 'lineStart': 1, 'lineEnd': 1638},
                          {'part': 'continuity-complement', 'lineStart': 1639, 'lineEnd': 2130},
                          {'part': 'explicit-integration-instruction', 'lineStart': 2131, 'lineEnd': 2145}],
    'classificationCounts': dict(classes), 'lineIndex': index_rows
}
json_write('docs/project-control/sources/mission-original.manifest.json', source_manifest)
numbered = '# Original mission — stable 1-based physical-line citations\n\n'
numbered += f'Exact byte copy: [mission-original.txt](mission-original.txt). SHA-256: `{digest}`.\n\n'
numbered += 'Each numbered paragraph below is one original physical line. Display escapes are not changes to the byte copy. Blank source lines are retained.\n\n'
for n, line in enumerate(lines, 1):
    numbered += f'<a id="L{n:04d}"></a>\n\n<pre dir="auto">{n:04d} | {html.escape(line)}</pre>\n\n'
write('docs/project-control/sources/mission-original.lines.md', numbered)

preamble = f'''# منشور جامع و دائمی پروژه: مهندسی Web Scraping

**شناسه:** WSE-CHARTER-001 · **نسخه:** 0.2.0 · **تاریخ:** 2026-12-08  
**وضعیت سند:** تلفیق پیشنهادی برای بازبینی؛ پذیرش مالک و ممیزی مستقل ادعا نشده است.  
**Gate 1: NOT ACCEPTED** — پوشش متنی و اعتبار ساختاری جای ممیزی علمی/آموزشی، بررسی منابع، اتصال واقعی ارزیابی‌ها و شواهد پذیرش را نمی‌گیرند. تولید انبوه محتوا مجاز نیست.

<a id="integration"></a>

## 1. مرجع، دامنه الزام و روش خواندن

این سند به تاریخچه مکالمه وابسته نیست. هر دو مأموریت مکمل یک مأموریت واحد هستند: متن نخست الزامات علمی، آموزشی، سرفصل‌ها، فناوری، پروژه و مهارت نهایی را تعیین می‌کند؛ متن دوم مسئولیت اجرایی، کنترل کیفیت، حافظه دائمی و انتقال بین ایجنت‌ها را تکمیل می‌کند. تکرار بعدی جایگزین جزئیات قبلی نمی‌شود.

**ضمیمه A در انتهای همین منشور بخشی هنجاری و لازم‌الاجرای منشور است، نه نقل‌قولی صرفاً اطلاع‌رسان.** تمام خطوط منبع با ترتیب اصلی و متن کامل در آن وجود دارند. میزان الزام هر جمله تابع قید خود منبع است: «باید/حداقل/ممنوع» لازم‌الاجراست؛ پیشنهاد، مثال، «در صورت کاربرد/ارزش واقعی» و راهنمای پوشش به الزام اجباری جدید تبدیل نمی‌شوند. متن خلاصه بخش‌های 1–25 برای اداره و یافتن قراردادهاست و حق حذف، تضعیف یا تغییر معنای ضمیمه را ندارد. اگر خلاصه ابهامی ایجاد کند، متن کامل همان الزام در ضمیمه بررسی شود. تعارض واقعی بین مأموریت‌ها یا تصمیم ثبت‌شده بدون بررسی و تأیید مالک حل نمی‌شود.

نسخه عیناً بایتی: [mission-original.txt](sources/mission-original.txt). نمای شماره‌دار پایدار: [mission-original.lines.md](sources/mission-original.lines.md). [مانیفست](sources/mission-original.manifest.json) شامل متن هر خط، نوع خط، مرز دو مأموریت، اندازه و hash است. شماره‌ها **یک‌مبنا و فیزیکی** هستند؛ شماره نمای Read ممکن است صفرمبنا باشد و مبنای استناد نیست.

- SHA-256 نسخه اصلی و کپی: `{digest}`.
- اندازه: {len(raw):,} بایت؛ {len(lines):,} خط؛ UTF-8 بدون BOM؛ {source_manifest["crlfCount"]:,} پایان CRLF؛ بدون newline انتهایی.
- ضمیمه فقط پایان خط را به LF تبدیل می‌کند و لنگرهای `source-LNNNN` می‌افزاید؛ متن فارسی و انگلیسی، علائم، ترتیب و جزئیات دست‌نخورده‌اند. hash متن LF در مانیفست است.
- نگاشت [ماشین‌خوان](../curriculum/requirements-traceability.json) و [انسان‌خوان](../curriculum/requirements-traceability.md) هر پاراگراف/بولت را جدا نگه می‌دارند، از جمله تکرارها؛ source preservation، charter mapping و implementation سه وضعیت جدا هستند.
- گزارش تطبیق: [mission-reconciliation.md](../../reports/mission-reconciliation.md). هیچ ادعای «عدم اتلاف جزئیات» بر اساس خلاصه به‌تنهایی مجاز نیست؛ شاهد حفظ، مقایسه بایت‌ها و بازسازی متن ضمیمه و نگاشت مستقیم خطوط است.

<a id="mission"></a>

## 2. مأموریت، موفقیت و اولویت

محصول یک مرجع فارسی، مستقل، عمیق، علمی، اجرایی، قابل ارزیابی و قابل اعتماد برای **Web Scraping Engineering** است. زبان اصلی TypeScript روی Node.js است؛ JavaScript، مدل اجرا و تفاوت بررسی نوع زمان توسعه با ایمنی زمان اجرا باید از پایه تدریس شوند. مخاطب کم‌تجربه باید در مسئله مجاز و دیده‌نشده بدون راهنمای قدم‌به‌قدم تحلیل، طراحی، پیاده‌سازی، آزمایش، اشکال‌زدایی، سنجش و بهینه‌سازی، مستندسازی و نگهداری مستقل انجام دهد.

توانایی‌های دوازده‌گانه موفقیت ({source_link(17, 34)}):

{excerpt(19, 30)}

خواندن درس، اجرای نمونه، تکمیل پروژه ازپیش‌نوشته‌شده یا نمره به‌تنهایی اثبات این توانایی نیست. تعداد فایل/درس/پروژه، خط کد، صفحه و سرعت معیار موفقیت نیست. هر تصمیم باید توانایی جدید قابل اثبات با مسئله تازه ایجاد کند.

اولویت‌ها به ترتیب: صحت علمی و فنی؛ کامل‌بودن پوشش؛ آموزش واقعی پیش‌نیاز؛ عمق فهم و استقلال؛ کیفیت پروژه و آزمایشگاه؛ کیفیت ارزیابی و شواهد؛ خوانایی و تجربه مطالعه فارسی؛ نگهداری و تداوم محصول؛ سرعت. محدودیت مصنوعی بر عمق بررسی، آزمون، ابزار و Subagent وجود ندارد؛ هر فعالیت باید در خدمت الزام، ریسک یا معیار پذیرش باشد و فعالیت بی‌هدف پذیرفته نیست.

<a id="roles"></a>

## 3. مسئولیت‌ها و کار موازی

هم‌زمان از دید مهندس ارشد نرم‌افزار، معمار استخراج داده، متخصص JS/TS، مرورگر، شبکه، داده، امنیت، SRE، معمار برنامه آموزشی، نویسنده فنی، طراح ارزیابی، QA و UX تصمیم گرفته می‌شود ({source_link(58, 80)}). تصمیم نهایی یکپارچه و تحت معماری اصلی است. Subagent برای کار مستقل و قابل موازی‌سازی در تحقیق منابع/API، علم آموزش، امنیت، Reader، تست و معماری استفاده شود؛ تولید موازی محتوا بدون قرارداد مشترک و کنترل پیش‌نیاز مجاز نیست. وجود موضوع در دوره‌ای دیگر دلیل حذف تدریس نیست. کاربرد هر مفهوم/API/ابزار/الگو باید پس از آموزش لازم یا تشخیص معتبر تسلط انجام شود.

<a id="technology"></a>

## 4. فناوری و مقایسه فنی

نامزدهای اصلی: JavaScript، TypeScript، Node.js، Native Fetch/Undici، Cheerio، Playwright، Crawlee، Zod، Vitest، Pino، SQLite، PostgreSQL، Docker و fast-check. نهایی‌سازی فقط با مستندات رسمی، نیاز آموزشی، سازگاری و آزمایش واقعی است؛ ابزار اضافی برای نمایش گستردگی وارد نشود. TypeScript جایگزین فهم JavaScript نیست.

مقایسه‌های دارای ارزش آموزشی ({source_link(115, 129)}):

{excerpt(121, 127)}

معیارها: قابلیت، محدودیت، عملکرد، پیچیدگی، نگهداری، سازگاری و مورد استفاده. نتیجه انتخاب باید استدلال فنی داشته باشد. نسخه‌های بسته‌ها و Checker جاری در این نوبت تغییر یا تأیید نمی‌شوند؛ سیاست نسخه بخش 16 مستقل از ادعای اجرای فعلی است.

<a id="curriculum"></a>

## 5. Gate 1: معماری آموزشی و گراف

قبل از تولید انبوه، خروجی‌های زیر در `docs/curriculum/` کامل و اعتبارسنجی شوند ({source_link(133, 197)}):

{excerpt(141, 152)}

هر الزام باید محل آموزش، تمرین، ارزیابی و شاهد پذیرش مشخص داشته باشد. قرارداد فایل/بخش در traceability مقصد برنامه‌ریزی است؛ تا اتصال واقعی به درس و شواهد، تکمیل محسوب نمی‌شود. شناسه مفهوم/درس در حال تغییر مرجع پایدار مأموریت نیست؛ منبع ثابت، span خط، anchor منشور و قرارداد خروجی مبنا هستند.

وضعیت‌های اجرای مجاز: برنامه‌ریزی‌شده؛ در حال اجرا؛ اجراشده و بررسی‌نشده؛ بررسی‌شده و پذیرفته‌شده؛ دارای نقص؛ خارج از محدوده همراه استدلال. حفظ متن، ایجاد فایل و سبزشدن checker هیچ‌کدام وضعیت accepted تولید نمی‌کنند.

هر مفهوم حداقل دارای این فیلدهاست:

{excerpt(169, 181)}

روابط Hard Prerequisite، Recommended Prerequisite، Advanced Dependency، Related Concept و Applied In با دلیل فنی ثبت شوند. فقط hard prerequisite الزاماً DAG است؛ advancedهایی که شرط ورود مسیر می‌شوند از نظر قفل متقابل نیز بررسی شوند. ابزار خودکار باید چرخه، ID تکراری، ارجاع شکسته، مفهوم بدون محل تدریس و پیش‌نیاز بدون آموزش را بگیرد. پیش‌نیازسازی افراطی ممنوع: هر رابطه مشخص کند نبود آن چه فهم یا عملی را مختل می‌کند.

<a id="deep-dive"></a>

## 6. پیش‌نیاز و عمق Deep Dive

اگر پیش‌نیاز لازم آموزش داده نشده، آموزش اصلی متوقف، پیش‌نیاز شناسایی و واقعاً تدریس و سپس موضوع اصلی ادامه یابد. توضیح دوخطی، لینک مستندات یا ارجاع مبهم جای تدریس نیست. در کاربرد جدیدِ نیازمند عمق بیشتر، محل دقیق درس/بخش قبلی معرفی و کاوش تکمیلی ایجاد شود؛ تکرار بی‌دلیل و خلاصه ناقص هر دو نامناسب‌اند.

### کوتاه: مفاهیم ساده یا کم‌اهمیت

{excerpt(217, 222)}

### استاندارد: مفاهیم مهم

{excerpt(228, 239)}

### پیشرفته: مفاهیم معماری و حساس

{excerpt(245, 259)}

منبع در {source_link(261, 263)} از «ساختار ۱۸بندی» به‌عنوان مرجع پوشش نام می‌برد اما فهرست مستقل هجده‌تایی ارائه نمی‌کند. هیچ مورد تازه‌ای برای پرکردن شمارش اختراع نمی‌شود: فهرست‌های صریح بالا و تناسب موضوع ملاک‌اند. بخش نامرتبط با استدلال حذف و عمق تکمیلی لازم افزوده شود. این ابهام شمارشی با تکالیف صریح متعارض نیست و در گزارش تطبیق ثبت است.

<a id="assessment"></a>

## 7. ارزیابی، تشخیص و شواهد تسلط

قبل از مباحث اصلی تشخیص معتبر با مسائل تازه انجام شود. انواع: فهم مفهومی، خواندن/تحلیل کد، پیاده‌سازی مستقل، عیب‌یابی، انتقال به مسئله جدید و تصمیم/استدلال معماری ({source_link(273, 309)}).

{excerpt(290, 295)}

مفاهیم اصلی حداقل L3 و معماری/امنیت/قابلیت اطمینان/طراحی سیستم L4 نیاز دارند. L5 با یک آزمون یا امتیاز خودکار اعطا نمی‌شود. مطالعه، اجرای نمونه و تمرین ساده تسلط نیست. رکورد ارزیابی شامل شناسه مفهوم، شناسه ارزیابی، نسخه صورت مسئله، نوع آزمون، خروجی، معیار داوری، نتیجه، زمان و وضعیت بازبینی است. خوداظهاری، شواهد اجرای محلی و تأیید ممیز مستقل جدا ثبت شوند. ادعای ضدتقلب یا اثبات قطعی هویت ممنوع است.

<a id="phases"></a>

## 8. هفده فاز با جزئیات موضوعی

این سرفصل‌ها حداقل و نقطه شروع ممیزی علمی‌اند، نه سقف برنامه. حذف حوزه مهم نیازمند دلیل است؛ عمق هر مفهوم تابع کاربرد واقعی است. در هر فاز هر موضوع باید قرارداد تدریس، پیش‌نیاز، تمرین، ارزیابی، سطح تسلط و کاربرد پروژه بگیرد. جزئیات متن نخست به فهرست کوتاه متن دوم تقلیل نمی‌یابد.
'''
for p, a, b in phase_specs:
    title = lines[a - 1].lstrip('#').strip()
    preamble += f'\n<a id="phase-{p:02d}"></a>\n\n### {title}\n\nمنبع: {source_link(a, b)}.\n\n'
    for item in lines[a:b]:
        if item.strip():
            preamble += item + '\n\n' if item.startswith('#') else item + '\n'
    preamble += '\n'
preamble += f'''
<a id="supplementary"></a>

## 9. حوزه‌های تکمیلی

{excerpt(776, 793)}

ماتریس پوشش باید این حوزه‌ها را نیز ممیزی کند. موضوع تخصصی لازم با استدلال اضافه شود؛ طولانی‌کردن دوره ارزش مستقل نیست ({source_link(772, 797)}).

<a id="rights"></a>

## 10. حقوق، امنیت و مسئولیت دسترسی

حوزه‌های زیر مستقل آموزش داده شوند:

{excerpt(807, 816)}

`robots.txt` به‌تنهایی مجوز قانونی نیست. آزمایشگاه‌ها مستقل و تحت کنترل دوره باشند. آموزش عبور CAPTCHA، دورزدن Paywall، شکستن احراز هویت، دورزدن کنترل ضدسوءاستفاده، سرقت نشست یا دسترسی غیرمجاز ممنوع است. صورت کوتاه متن مکمل محدودیت صریح متن نخست را کاهش نمی‌دهد. Session، Cookie، Browser Storage و Authentication فقط در آزمایشگاه، منبع تحت مالکیت یا دسترسی صریحاً مجاز تدریس شوند. بار آزمایشی تنها روی آزمایشگاه و منابع تحت کنترل است.

<a id="lab"></a>

## 11. آزمایشگاه مستقل، قابل بازنشانی و کنترل‌پذیر

دانشجو باید بدون اینترنت مثال‌ها و پروژه‌ها را اجرا کند. آزمون صحت به اینترنت وابسته نباشد و از کارایی جدا باشد. حداقل سناریوها ({source_link(828, 879)}):

{excerpt(834, 860)}

تا حد ممکن کنترل شوند:

{excerpt(866, 873)}

هر سناریو **شناسه، توضیح، هدف آموزشی، روش اجرا، خروجی مورد انتظار و روش بازنشانی** داشته باشد؛ ذکر سناریو در برنامه شاهد اجرای آن نیست.

<a id="projects"></a>

## 12. پروژه‌های تدریجی و قرارداد کامل

تعداد از پیش به دو، نه یا سقف دیگری محدود نشود؛ براساس نیاز و ارزش آموزشی، در صورت لزوم بیش از 15 پروژه. نمونه‌های پایه، HTTP، مرورگر و Crawlee در ضمیمه {source_link(891, 927)} پیشنهادهای تجزیه آموزشی‌اند؛ پنج حوزه جامع زیر باید پوشش داده شوند. هر پنج با جزئیات اصلی خود باقی می‌مانند:
'''
for a, b in [(931, 949), (951, 967), (969, 989), (991, 1007), (1009, 1015)]:
    preamble += '\n' + excerpt(a, b) + '\n'
preamble += f'''
### قرارداد قبل از کدنویسی — 12 فیلد

{excerpt(1021, 1032)}

### قرارداد حین آموزش — 10 مورد

{excerpt(1036, 1045)}

### قرارداد پس از پروژه — 6 مورد

{excerpt(1049, 1054)}

کد کامل و قابل اجرا لازم است؛ بدون آموزش و تحلیل کافی نیست. پروژه نهایی باید تصمیم معماری واقعی و تمام مسیر نیازمندی، طراحی، توسعه، تست، استقرار، پایش و نگهداری را شامل شود. Exactly-Once بدون مرز دقیق تضمین ممنوع است.

<a id="api"></a>

## 13. قرارداد آموزش API و کد

هر API مهم متناسب با اهمیتش حداقل این 15 مورد را پوشش دهد ({source_link(1060, 1086)}):

{excerpt(1066, 1080)}

رفتار پیچیده یا غیرمنتظره جدا توضیح داده شود. تحلیل خط‌به‌خط بر خطوط تعیین‌کننده رفتار متمرکز باشد، نه تکرار توضیح خطوط ساده. اجرای موفق نسخه جاری بدون ارزیابی کیفیت، امنیت، نگهداری و رفتار شکست دلیل پذیرش کد نیست.

<a id="lesson"></a>

## 14. قرارداد هر درس — 20 نقطه پوشش

{excerpt(1258, 1277)}

این‌ها راهنمای پوشش متناسب با موضوع هستند؛ بخش نامرتبط به‌زور اضافه نشود. هر درس سؤال واقعی مهندسی را پاسخ دهد. مثال Promise در ضمیمه {source_link(1281, 1283)} فقط syntax نمی‌خواهد: دلیل وجود، مسئله، انتشار خطا، تفاوت callback، زمان مناسب هم‌زمانی و اثر در crawler لازم است.

حرکت آموزشی:

{excerpt(1289, 1297)}

درس مهم با یک مثال موفق و بدون شکست‌ها کامل نیست.

<a id="metrics"></a>

## 15. کارایی، فرمول و مرز اندازه‌گیری

برای پروژه‌های بزرگ این 12 سنجه بررسی شوند:

{excerpt(1307, 1318)}

برای **هر سنجه**، حتی اگر نسبت نباشد (با ثبت صریح «نامرتبط» و دلیل برای صورت/مخرج)، این 9 مورد تعریف شوند:

{excerpt(1322, 1330)}

ابتدا baseline واقعی اندازه‌گیری، سپس هدف تعیین شود. عدد دلخواه تضمین عمومی نیست. مرز سنجش باید روشن کند واحد شمارش و موفقیت چیست، زمان آغاز/پایان، retry و duplicate چگونه حساب می‌شوند و نتیجه به کدام محیط/داده مربوط است. این توضیح روش اجرایی قرارداد منبع است، نه فرمول عددی یا هدف ساختگی. صحت و performance جدا و فشار فقط روی منبع تحت کنترل باشد. ادعاهای توزیع، idempotent effects، at-least-once و exactly-once نیز مرز فنی خود را لازم دارند.

<a id="references"></a>

## 16. منابع رسمی و سیاست نسخه

اولویت: مستندات رسمی فناوری، استاندارد/RFC، API رسمی، منابع علمی/فنی معتبر، و مقاله تخصصی معتبر جایی که مستندات کافی نیست. MDN، Node.js، TypeScript، Playwright، Crawlee، Cheerio، WHATWG، IETF، W3C و مستندات رسمی ابزارهای استفاده‌شده منابع اصلی‌اند.

{excerpt(1117, 1124)}

هر منبع **عنوان، URL، بخش استفاده‌شده، نسخه یا تاریخ، تاریخ بررسی و وضعیت اعتبارسنجی** داشته باشد. «جدیدترین» بدون بررسی واقعی و شاهد پذیرفته نیست. قطع دسترسی ثبت و بررسی انجام‌نشده ادعا نشود. این نوبت نه نسخه مرجع نهایی انتخاب می‌کند و نه package/lockfile/checker را تغییر می‌دهد.

<a id="reader"></a>

## 17. Reader حرفه‌ای فارسی، امنیت و BiDi

پوشه Markdown محصول نهایی نیست؛ Markdown می‌تواند منبع باشد ولی Reader محلی مستقل از سرویس خارجی برای محتوای اصلی لازم است. ظاهر باید آرام، زیبا، خوانا و مناسب مطالعه طولانی باشد. کاراکتر تصادفی و حرف اضافی راه‌حل BiDi نیست.

### ده قانون اجباری BiDi

{excerpt(1156, 1165)}

### ده نوع معنایی محتوا؛ هرکدام Component یا قاعده نمایش خودش

{excerpt(1169, 1178)}

### کیفیت متن فارسی

{excerpt(1184, 1191)}

در اولین کاربرد اصطلاح در **هر درس** توضیح مفهومی کامل و مناسب همان جایگاه در پرانتز بیاید؛ سپس تکرار معنی بلند لازم نیست. مثال Concurrency در ضمیمه {source_link(1193, 1197)} حفظ شده است.

### قابلیت‌های Reader

{excerpt(1201, 1220)}

جست‌وجو تفاوت ی/ي، ک/ك و نیم‌فاصله را مدیریت کند بدون تغییر متن اصلی و ID فنی. Import پیشرفت اعتبارسنجی و schema نسخه‌دار داشته باشد. نمایش Markdown/HTML امن باشد و محتوای نامطمئن نتواند کد دلخواه اجرا کند.

### کیفیت بصری و آزمون پیش از نهایی‌سازی

{excerpt(1234, 1246)}

خوانایی فدای ظاهر نشود. نمونه واقعی متن پیچیده فارسی/انگلیسی، کد طولانی، جدول، URL و پرانتز در Reader بررسی شود؛ صرف وجود CSS شاهد صحت نمایش نیست.

<a id="quality"></a>

## 18. تضمین کیفیت سه‌لایه

### لایه 1 — ساختاری

{excerpt(1346, 1357)}

Checker تکمیلی نیز باید درس بدون ارزیابی، تمرین بدون معیار پذیرش، منبع فاقد اطلاعات، پروژه فاقد قرارداد، وضعیت ناقص فایل و ناسازگاری ساختاری فراداده را تشخیص دهد ({source_link(2065, 2078)}). ابزار ساختاری ادعای تأیید عمق علمی ندارد.

### لایه 2 — کیفیت فنی با اجرای واقعی

{excerpt(1365, 1377)}

هر نتیجه با **فرمان، محیط، خروجی و وضعیت واقعی** ثبت شود. آزمون اجرا‌نشده موفق اعلام نشود.

### لایه 3 — ممیزی مستقل علمی، آموزشی و فنی

{excerpt(1385, 1395)}

خودبازبینی ممیزی مستقل نیست؛ نبود ممیز مستقل نقص باز است. این سند، generator و بررسی hash هیچ‌کدام ممیزی مستقل علمی یا پذیرش Gate نیستند.

<a id="structure"></a>

## 19. معماری فایل‌ها

ساختار بر اساس نیاز واقعی است. مسیرهای پیشنهادی docs/curriculum، references، architecture، assessments؛ lessons، deep-dives، labs، exercises، solutions، fixtures، projects، shared، scripts، site، tests و reports در ضمیمه {source_link(1403, 1438)} حفظ شده‌اند. package.json، lockfile، tsconfig، تنظیمات تست/lint/format، README، CONTRIBUTING، HANDOFF و CHANGELOG در صورت نیازند. فایل بی‌محتوا و پوشه نمایشی ایجاد نشود. قرارداد فایل‌ها مجوز تولید محتوا پیش از Gate نیست.

<a id="gates"></a>

## 20. دروازه‌ها و ترتیب پذیرش

Gate 0 اصطلاح محلی برای موجودی محیط/حافظه اولیه است و جای هیچ یک از شش Gate اصلی را نمی‌گیرد. عدم قطعیت یا عدم ممیزی Gate 0 به پذیرش Gate 1 تبدیل نمی‌شود.

| Gate | خروجی و شرط عبور |
|---|---|
| 1 — معماری آموزشی | ممیزی طرح، نقشه جامع، ماتریس پوشش، گراف، پیش‌نیازها، سطح تسلط، ارزیابی، نقشه پروژه‌ها و معیار اتمام؛ کامل و اعتبارسنجی‌شده. تلفیق مأموریت نیز پیش از bulk بررسی و تأیید شود. |
| 2 — زیرساخت | محیط نصب، ساختار، تنظیمات، آزمون پایه، Reader اولیه، آزمایشگاه پایه و Course Checker. Checker اولیه می‌تواند در شروع/Gate 1 ساخته شود و در این Gate تکمیل شود. |
| 3 — نمونه‌سازی | حداقل سه درس از JavaScript، HTTP و Playwright؛ هر سه با پیش‌نیاز، Deep Dive متناسب، کد اجرایی، آزمایش، تمرین و ارزیابی. عمق، صحت، فارسی، انگلیسی، کد و تجربه مطالعه بررسی؛ قالب پس از اثبات کیفیت نهایی شود. |
| 4 — تولید | فقط پس از معماری معتبر و نمونه‌های باکیفیت، به ترتیب گراف؛ آزمون و بازبینی هر درس. |
| 5 — پروژه‌ها | مبتنی بر دانش تدریس‌شده؛ قرارداد پذیرش و شواهد اجرایی هر پروژه. |
| 6 — ممیزی نهایی | پوشش، درس‌ها، پروژه‌ها، آزمایشگاه، Reader، کد و آزمون‌ها؛ هیچ نقصی برای اعلام پایان پنهان نشود. |

**وضعیت این تلفیق: Gate 1 NOT ACCEPTED.** قراردادهای مقصد، حفظ منبع و نگاشت ساختاری برای تکمیل معماری لازم‌اند اما کافی نیستند. بررسی علمی/آموزشی مستقل، بررسی مرجع/API و اتصال واقعی الزام‌ها به درس، تمرین، ارزیابی و شواهد هنوز از این نوبت اثبات نشده‌اند. هیچ تولید انبوهی در این نوبت انجام نمی‌شود.

<a id="control-files"></a>

## 21. هشت فایل رسمی کنترل و فیلدهای لازم

مسیر رسمی این پروژه `docs/project-control/` است. این بخش قرارداد کامل نگهداری فایل‌هاست؛ به‌روزرسانی خود فایل‌های خارج از مالکیت این نوبت وظیفه مسئول مربوط است. وجود قرارداد ادعای تکمیل آن‌ها نیست.

1. **PROJECT_CHARTER.md:** مأموریت؛ هدف نهایی؛ استاندارد علمی؛ استاندارد آموزشی؛ دامنه فناوری؛ قوانین پیش‌نیاز؛ استاندارد Deep Dive؛ قوانین فارسی/انگلیسی؛ استاندارد پروژه؛ معیار پذیرش؛ سیاست منابع؛ امنیت؛ کیفیت؛ قوانین غیرقابل مذاکره. مستقل و کامل، بدون نیاز به گفتگو.
2. **PROJECT_STATE.md:** مرحله فعلی؛ آخرین مرحله پذیرفته؛ در حال اجرا؛ تکمیل؛ ناقص؛ درصد فقط با روش محاسبه معتبر؛ آخرین آزمون؛ نقص باز؛ وضعیت منابع/نسخه؛ قدم بعدی؛ آخرین به‌روزرسانی. planned هرگز completed نیست.
3. **ROADMAP.md:** برای هر مرحله هدف، ورودی، خروجی، وابستگی، معیار پذیرش، وضعیت، شواهد و مراحل بعدی.
4. **DECISIONS.md:** برای هر تصمیم شناسه، تاریخ، مسئله، گزینه‌ها، تصمیم نهایی، دلیل، پیامد، وضعیت و جایگزین در تغییر شرایط. قبلی حذف نشود؛ Superseded با دلیل و پیوند تصمیم جدید ثبت شود.
5. **EVIDENCE.md:** هر ادعای مهم تکمیل به فایل، آزمون، فرمان، خروجی واقعی، محیط، نسخه، تاریخ، نتیجه و وضعیت بازبینی متصل شود. آزمون اجرا‌نشده موفق نیست.
6. **OPEN_ISSUES.md:** هر نقص/ریسک/ابهام دارای شناسه، شرح، شدت، اثر، محل، روش بازتولید، اقدام لازم، وضعیت و مسئول یا مرحله مربوط.
7. **HANDOFF.md:** همیشه آخرین وضعیت قابل ادامه را با هدف کلی، وضعیت واقعی، آخرین Gate پذیرفته، آخرین کار، فایل مهم/تغییرکرده، تصمیم جدید، تست انجام‌شده و نتیجه/انجام‌نشده، نقص، محدودیت محیط، خطر ادامه، قدم دقیق، دستور شروع و معیار پذیرش قدم بعدی منعکس کند؛ تغییرات، منابع بررسی‌شده و نامطمئن و محل دقیق ادامه نیز حفظ شوند.
8. **NEXT_AGENT_PROMPT.md:** دستور آماده ادامه برای ایجنت بعدی، اشاره به منابع رسمی و مرحله/فایل دقیق؛ بدون تکرار کل منشور.

<a id="continuity"></a>
<a id="handoff"></a>

## 22. Context و پروتکل دقیق تحویل

از ابتدای پروژه HANDOFF نگهداری شود. اطلاعات حیاتی فقط در حافظه گفتگو باقی نماند. با احتمال نزدیک‌شدن Context به خطر، **قبل از ادامه** بسته کامل تهیه شود و منتظر پرشدن کامل نماند. 60–70٪ برای به‌روزرسانی وضعیت/تصمیم و 75–80٪ برای تحویل کامل پیشنهاد احتیاطی است، نه ادعای سنجش دقیق ظرفیت؛ نزدیک حد، کار بزرگ جدید آغاز نشود.

ترتیب اجباری:

{excerpt(1988, 1997)}

کار ناقص completed نیست؛ تغییر نیمه‌کاره با جزئیات ثبت شود. محتوای الزامی بسته:

{excerpt(2007, 2021)}

همچنین فیلدهای اولیه منابع بررسی‌شده، موارد نامطمئن، تغییرات و محل دقیق ادامه در {source_link(1532, 1542)} حفظ شوند. «ادامه تولید محتوا» کافی نیست: فاز، درس، مفهوم و فایل دقیق، دستور لازم و معیار پذیرش قدم بعدی مشخص باشند. اگر هنوز فاز آموزش آغاز نشده، کار دقیق معماری و فایل آن ذکر شود؛ درس ساختگی ساخته نشود.

<a id="entrance"></a>

## 23. پروتکل اجباری ورود ایجنت جدید

{excerpt(2035, 2043)}

فایل، کد و شواهد واقعی مرجع حقیقت‌اند، نه گزارش قبلی. تناقض فایل‌ها حل‌نشده اعلام و قبل از تغییر تصمیم قدیمی بررسی شود. استاندارد علمی/آموزشی/کیفیت به بهانه کوتاه‌کردن مسیر تغییر نکند. همین ترتیب با اسناد مرتبط در EVIDENCE و منبع ثابت تکمیل می‌شود، نه جایگزین.

<a id="change"></a>

## 24. تغییرات، تطبیق و تصمیم مالک

{excerpt(2057, 2063)}

تکرارهای دو مأموریت در اداره پروژه تلفیق می‌شوند، ولی source-unitهای هر دو جدا باقی می‌مانند. تعارض واقعی با span دقیق دو حکم، اثر، گزینه‌ها و راه‌حل پیشنهادی در OPEN_ISSUES/DECISIONS برای تأیید مالک ارائه شود؛ بدون تأیید حل‌شده نشان داده نشود. تفاوت سطح تفصیل، پیشنهاد در برابر الزام و ترتیب نمونه‌سازی/Checker اولیه تعارض نیست. گزارش همین نوبت در `reports/mission-reconciliation.md` این موارد را تفکیک می‌کند.

<a id="startup"></a>

## 25. شروع، گزارش Gate 1 و اتمام واقعی

ابتدا محیط، مسیر واقعی، فایل‌ها، Git، ابزار نصب‌شده، Node.js، TypeScript، package manager، اینترنت/دسترسی مستندات و محدودیت اجرا بررسی و گزارش واقعی تهیه شود. فایل مهم بدون بررسی حذف/بازنویسی نشود. سپس حافظه دائمی، منشور کامل، نقشه/اسناد کنترلی، گراف و ماتریس و Checker اولیه و Gate 1 تکمیل شوند؛ درس‌نویسی مستقیم و bulk مجاز نیست.

در پایان Gate 1 گزارش باید بگوید: چه پوشش داده می‌شود؛ چه عمداً حذف شده و چرا؛ هر مفهوم کجا تدریس می‌شود؛ پیش‌نیازش؛ سطح تسلط؛ روش ارزیابی؛ پروژه استفاده‌کننده؛ شاهد پذیرش ({source_link(1594, 1605)}).

<a id="completion"></a>

### معیار اتمام — سیزده شرط

{excerpt(1554, 1566)}

پروژه و استانداردها نباید به یک مدل، مکالمه یا Context وابسته باشند. تعویض ایجنت، فشار زمانی و محدودیت حافظه مجوز کاهش عمق، پیش‌نیاز، کیفیت کد، خوانایی و پذیرش نیست. این نوبت فقط تلفیق و ردیابی را آماده بازبینی می‌کند؛ درس، Reader، آزمایشگاه و پروژه اجرایی را تکمیل‌شده اعلام نمی‌کند.

<a id="source-annex"></a>

## ضمیمه A — متن کامل هنجاری هر دو مأموریت و دستور تلفیق

این ضمیمه با وضعیت هنجاری بخش 1 خوانده شود. هر خط منبع با anchor یک‌مبنای ثابت آمده است؛ blankها و headingها نیز حفظ شده‌اند. پوشش قطعی متن از نسخه بایتی و بازسازی متن هر 2,145 خط بررسی می‌شود؛ هر پاراگراف/بولت در ماتریس ردیابی ورودی جدا دارد. متن پس از هر anchor خط اصلی است و anchor/خطوط جداکننده wrapper تولیدشده‌اند.

'''
# Each anchor wraps exactly one source line, including blanks. The wrapper is reversible.
annex = ''.join(f'<a id="source-L{n:04d}"></a>\n\n{line}\n\n' for n, line in enumerate(lines, 1))
charter = preamble + annex
write('docs/project-control/PROJECT_CHARTER.md', charter)

stats = {
    'physicalSourceLines': len(lines),
    'bytePreservedSourceLines': len(lines), 'normalizedAnnexSourceLines': len(lines),
    'sourcePreservationPercent': 100,
    'blankLines': classes['blank'], 'headingLines': classes['heading'], 'separatorLines': classes['separator'],
    'bodyParagraphBulletAndContextLines': body_count,
    'mappedBodySourceUnits': body_count, 'mappedBodySourceLines': body_count,
    'bodySourceLineMappingPercent': 100,
    'supportingContextUnits': app_counts['supporting-context'],
    'nonContextNormativeOrQualifiedUnits': normative_count,
    'mappedNonContextNormativeOrQualifiedUnits': normative_count,
    'normativeOrQualifiedSourceLineMappingPercent': 100,
    'unmappedBodySourceLines': [],
    'implementationStatusCounts': {'planned': body_count},
    'implementationAcceptedUnits': 0,
    'independentAuditPerformed': False, 'gate1Status': 'NOT ACCEPTED',
    'applicabilityCounts': dict(app_counts)
}
limits = [
    'A unit is one physical source paragraph or bullet, not each clause/API token/semantic obligation within a compound sentence.',
    'Source headings and lead-in context are inherited by each unit; headings, blank lines and separators are preserved/indexed but do not become implementation requirements.',
    'Conservative coverage maps every body line, including context and proposed examples; supporting context is counted separately and conditional/proposed text is not upgraded to an unconditional mandate.',
    '100% source-line mapping proves source preservation and a charter destination, not scientific correctness, teaching depth, implementation, actual assessment bindings or independent acceptance.',
    'Output file/section contracts are planned destinations. Concrete lesson/exercise/assessment/project mappings remain to be verified by the curriculum owner before Gate 1 acceptance.',
    'Package versions, dependency installation and the current Course Checker are outside this change; no compatibility or executed-test claim is inferred.',
    'No independent scientific/educational audit has been performed by this generator or reconciliation review.',
    'The source mentions an 18-part Deep Dive coverage reference without defining a separate 18-item list; no omitted list is invented.'
]
data = {
    'schemaVersion': 2, 'granularity': 'one-source-paragraph-or-bullet-per-physical-line; explicit-context-kept-separately',
    'sourceManifest': 'docs/project-control/sources/mission-original.manifest.json',
    'sourceSha256': digest,
    'statusVocabulary': ['planned', 'in-progress', 'implemented-unreviewed', 'accepted', 'defective', 'out-of-scope-with-rationale'],
    'coverage': stats, 'coverageLimits': limits,
    'conflictsRequiringOwnerDecision': [],
    'requirements': requirements
}
json_write('docs/curriculum/requirements-traceability.json', data)

md = f'''# ماتریس ردیابی خط‌محور مأموریت

**نسخه schema: 2؛ وضعیت اجرای همه واحدها: planned. Gate 1: NOT ACCEPTED.**

منبع عیناً بایتی: [mission-original.txt](../project-control/sources/mission-original.txt). SHA-256: `{digest}`. [مانیفست هر خط](../project-control/sources/mission-original.manifest.json)؛ [منشور کامل با ضمیمه هنجاری](../project-control/PROJECT_CHARTER.md#source-annex)؛ [داده ماشین‌خوان](requirements-traceability.json)؛ [گزارش تطبیق](../../reports/mission-reconciliation.md).

## آمار دقیق و مرز ادعا

| معیار | مقدار |
|---|---:|
| تمام خطوط فیزیکی حفظ‌شده بایتی و در ضمیمه | {len(lines)} / {len(lines)} (100%) |
| خطوط پاراگراف/بولت/زمینه با نگاشت مستقل | {body_count} / {body_count} (100%) |
| واحدهای هنجاری یا مقید/پیشنهادی، بدون زمینه توضیحی | {normative_count} / {normative_count} (100%) |
| زمینه توضیحی جداگانه | {app_counts['supporting-context']} |
| heading / separator / blank حفظ‌شده و نمایه‌شده | {classes['heading']} / {classes['separator']} / {classes['blank']} |
| واحدهای accepted از نظر اجرای محصول | 0 |
| واحدهای planned | {body_count} |

یک واحد یک پاراگراف/بولت فیزیکی منبع است؛ جمله مرکب ممکن است چند تعهد داشته باشد که متن کامل آن در همان سطر و ضمیمه حفظ شده است. این آمار شمارش معنایی تک‌تک بندهای داخل جمله نیست. heading و مقدمه موضوع به واحد ارث می‌رسند. مثال پیشنهادی و قید «در صورت ارزش/کاربرد» الزامی‌تر نشده‌اند. متن کامل و `applicability` در JSON مرجع‌اند.

پوشش حفظ منبع و نگاشت charter از IMPLEMENTATION جداست. `mapped-for-review` تأیید علمی یا تحقق آموزش نیست. مقصد فایل/بخش قرارداد آینده است؛ شناسه متغیر درس/مفهوم استفاده نشده و اتصال واقعی درس، تمرین، ارزیابی و شاهد هنوز باید بررسی شود. آزمون فعلی و نسخه packageها بررسی این نوبت نیستند. هیچ ممیزی مستقل یا پذیرش Gate ادعا نشده است.

## ردیابی مستقیم

هر ردیف متن کامل خط اصلی، span یک‌مبنا، مقصد بخش منشور، anchor دقیق ضمیمه، فایل/بخش خروجی و نوع شاهد مورد انتظار را دارد. حکم همراه قید/متن زمینه خوانده شود. `planned` برای اجراست؛ `preserved/mapped` فقط ثبت منبع و مقصد است.

| شناسه / span | الزام یا واحد زمینه (متن کامل منبع) | بخش منشور / ضمیمه دقیق | قرارداد خروجی | نوع شاهد مورد انتظار | وضعیت اجرا |
|---|---|---|---|---|---|
'''

def cell(s):
    return html.escape(s, quote=False).replace('|', '&#124;').replace('\n', '<br>')

for r in requirements:
    n = r['source']['lineStart']
    destinations = '; '.join(f"{o['file']} — {o['sectionContract']}" for o in r['outputs'])
    md += f"| [{r['id']}](../project-control/sources/mission-original.lines.md#L{n:04d}) (L{n:04d}–L{n:04d}; {r['applicability']}) | {cell(r['source']['quote'])} | [{r['charter']['section']}](../project-control/PROJECT_CHARTER.md#{r['charter']['section']}) / [L{n:04d}](../project-control/PROJECT_CHARTER.md#source-L{n:04d}) | {cell(destinations)} | {cell('; '.join(r['evidence']))} | planned |\n"
md += '\n## حدود و تعارض\n\n' + '\n'.join('- ' + s for s in limits) + '\n\nتعارض صریح نیازمند تصمیم مالک در دو متن شناسایی نشد؛ این نتیجه بازبینی همین نوبت است، نه ممیزی مستقل. تطبیق‌های بدون تعارض و ابهام شمارشی Deep Dive در گزارش تطبیق ثبت‌اند.\n'
write('docs/curriculum/requirements-traceability.md', md)

report = f'''# Mission reconciliation — 2026-12-08

## Scope and source evidence

The complete educational mission (L0001–L1638), continuity mission (L1639–L2130) and explicit integration instruction (L2131–L2145) were read before replacing the charter and traceability files. Stable citations use **1-based physical source lines**, not the Read tool's displayed offsets.

- [Exact original copy](../docs/project-control/sources/mission-original.txt): **{len(raw):,} bytes**, UTF-8 without BOM, **{len(lines):,} physical lines**, **{source_manifest["crlfCount"]:,} CRLFs**, no final newline.
- SHA-256 of supplied source and workspace copy: `{digest}`.
- [Source manifest and every-line classification](../docs/project-control/sources/mission-original.manifest.json).
- [Stable per-line citation view](../docs/project-control/sources/mission-original.lines.md).
- [Integrated charter](../docs/project-control/PROJECT_CHARTER.md#integration) includes a **normative full-source annex**. Normative force follows original qualifiers; examples remain examples.
- [Machine traceability](../docs/curriculum/requirements-traceability.json) and [readable traceability](../docs/curriculum/requirements-traceability.md) use source-line IDs, charter anchors and stable file/section output contracts. They do not depend on concurrent concept/lesson/project ID changes.

## Exact coverage and limits

| Measure | Result |
|---|---:|
| Byte-preserved physical source lines | {len(lines)} / {len(lines)} (100%) |
| Source lines reconstructed from normalized charter annex | {len(lines)} / {len(lines)} (100%) |
| Paragraph/bullet/context source lines with individual traceability | {body_count} / {body_count} (100%) |
| Non-context normative or qualified/proposed source units mapped | {normative_count} / {normative_count} (100%) |
| Supporting-context units mapped separately | {app_counts['supporting-context']} |
| Heading / separator / blank lines preserved/indexed, excluded from requirement denominator | {classes['heading']} / {classes['separator']} / {classes['blank']} |
| Unmapped body lines | 0 |
| Implementation units planned | {body_count} |
| Implementation units accepted by this work | 0 |
| Independent scientific/educational audit performed | No |
| Gate 1 | **NOT ACCEPTED** |

Applicability classification: {', '.join(f'`{k}` = {v}' for k, v in sorted(app_counts.items()))}.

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
'''
write('reports/mission-reconciliation.md', report)

# Assertions deliberately concern only the owned source/charter/traceability contract.
assert source.read_bytes() == copy_path.read_bytes() == raw
assert hashlib.sha256(copy_path.read_bytes()).hexdigest() == digest
assert [r['line'] for r in index_rows] == list(range(1, 2146))
assert len({r['id'] for r in requirements}) == body_count
assert all(r['source']['quote'] == lines[r['source']['lineStart'] - 1] for r in requirements)
assert {r['source']['lineStart'] for r in requirements} == {r['line'] for r in index_rows if r['classification'] not in {'blank', 'heading', 'separator'}}
reconstructed = re.findall(r'<a id="source-L\d{4}"></a>\n\n([^\n]*)\n\n', annex)
assert reconstructed == lines
assert hashlib.sha256('\n'.join(reconstructed).encode('utf-8')).hexdigest() == source_manifest['normalizedAnnexSha256']
anchors = re.findall(r'<a id="([^"]+)"></a>', charter)
assert len(anchors) == len(set(anchors))
for req in requirements:
    assert req['charter']['section'] in anchors
    assert f"source-L{req['source']['lineStart']:04d}" in anchors
    assert req['status'] == 'planned' and req['acceptanceEvidence'] == []
    for output in req['outputs']:
        assert (root / output['file']).is_file(), output['file']
for a, b, expected in [
    (217, 222, 6), (228, 239, 12), (245, 259, 15), (1258, 1277, 20),
    (1066, 1080, 15), (834, 860, 27), (866, 873, 8), (1156, 1165, 10),
    (1169, 1178, 10), (1307, 1318, 12), (1322, 1330, 9),
    (1021, 1032, 12), (1036, 1045, 10), (1049, 1054, 6),
    (1988, 1997, 10), (2035, 2043, 9)
]:
    assert len(body(a, b)) == expected, (a, b)
assert len(phase_specs) == 17
print(json.dumps({'verification': 'PASS: byte preservation, normalized annex, source-unit spans, anchors, output paths, contract counts, planned-only status', 'sourceSha256': digest, 'coverage': stats}, ensure_ascii=True, indent=2))
