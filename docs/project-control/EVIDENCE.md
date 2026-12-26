# دفتر شواهد

این دفتر فقط نتایج واقعاً اجراشده را ثبت می‌کند. وضعیت `planned` یا `not-run` شواهد موفق نیست.

## E-000 — خط مبنای workspace

- **فایل:** `reports/environment-baseline.md`
- **فرمان‌ها:** `pwd -W`, `ls -la`, `git status --short --branch`, نسخه‌خوانی ابزارها
- **محیط:** Windows 10 / Git Bash / Node 24.13.0
- **تاریخ:** 2026-12-08
- **نتیجه:** workspace قبل از ساخت پروژه خالی بود؛ Git repository نبود.
- **بازبینی:** self-recorded؛ ممیزی مستقل انجام نشده.

## E-001 — بررسی خواندنی منابع رسمی

- **فرمان:** `curl -LsS -o /dev/null --max-time 10 -w ...` برای منابع ثبت‌شده در baseline
- **نتیجه:** Node.js، MDN، Crawlee، Cheerio، RFC Editor و npm Registry HTTP 200؛ TypeScript و Playwright timeout.
- **تفسیر:** وضعیت دسترسی در همان لحظه؛ اعتبار علمی/نسخه‌ای هنوز جداگانه بررسی نشده.
- **بازبینی:** self-recorded؛ ممیزی مستقل انجام نشده.

## E-002 — بررسی Course Checker

- **فرمان:** `npm run check:course -- --json`
- **محیط:** Windows 10 / Node.js `v24.13.0` / npm `11.6.2` / npm-installed lockfile
- **تاریخ:** 2026-12-08
- **نتیجه:** اجرا شد؛ `ok=true`، `errors=0` و `warnings=15` برای منابعی که فقط دسترسی مشاهده‌شده یا وضعیت بررسی‌نشده دارند.
- **دامنه:** schema، شناسه‌ها، ارجاع‌ها، mappingهای دوطرفه، hard prerequisite و lesson DAG، قرارداد پروژه و وضعیت ادعاها.
- **محدودیت:** این خروجی عمق علمی، اجرای درس، صحت فنی منبع یا mastery را تأیید نمی‌کند.
- **بازبینی:** self-recorded؛ ممیزی مستقل انجام نشده.

## E-003 — typecheck و آزمون‌ها

- **فرمان‌ها:** `npm run typecheck` و `npm test`
- **محیط:** همان محیط E-002؛ Vitest `4.1.12`.
- **تاریخ:** 2026-12-08
- **نتیجه:** typecheck موفق؛ دو فایل آزمون، 76 آزمون موفق.
- **محدودیت:** این آزمون‌ها Course Checker، CLI، ورودی‌های malformed، cycle، mapping و link checker را می‌سنجند؛ ممیزی علمی نیستند.
- **بازبینی:** self-recorded؛ ممیزی مستقل انجام نشده.

## E-004 — بررسی پیوندهای محلی

- **فرمان:** `npm run check:links -- --json`
- **محیط:** workspace محلی، بدون درخواست خارجی
- **تاریخ:** 2026-12-08
- **نتیجه:** `ok=true`؛ 25 فایل Markdown و 4436 پیوند/ارجاع محلی بررسی شد؛ خطایی نبود.
- **دامنه:** هدف‌های محلی، anchorهای Markdown و href/src؛ URL خارجی و اعتبار علمی ارزیابی نمی‌شود.
- **بازبینی:** self-recorded؛ ممیزی مستقل انجام نشده.

## E-005 — ممیزی ردیابی متن مأموریت

- **فرمان:** `python -I scripts/build-traceability.py --workspace . --source <source>`
- **نتیجه:** موفق؛ متن اصلی با SHA-256 `f9c2901be088a8b0d485c6c0d2f005c9318189ea92010d4c006a1d936483d438` و 2145 خط حفظ شد؛ 1455/1455 واحد بدنه ردیابی شدند؛ 0 واحد بدنهٔ بی‌ردیابی.
- **تفکیک:** 1408 واحد normative/qualified/proposed و 47 واحد context؛ 108 heading، 37 separator و 545 blank line جداگانه فهرست شده‌اند.
- **محدودیت:** این ردیابی پوشش سند و mapping است، نه پذیرش پیاده‌سازی یا ممیزی مستقل علمی. ابهام شمارش «ساختار ۱۸بندی Deep Dive» صریحاً به‌عنوان ابهام ثبت شده و فهرست ساختگی تولید نشده است.
- **بازبینی:** generator self-check؛ ممیزی مستقل انجام نشده.

## E-006 — ممیزی امنیت وابستگی‌ها

- **فرمان:** `npm audit --omit=optional --json`
- **نتیجه:** پس از ارتقای دقیق Vitest از `4.0.15` به `4.1.12`، `total=0` برای audit بررسی‌شده.
- **محدودیت:** این نتیجه فقط dependency tree حاضر را پوشش می‌دهد؛ امنیت کدهای آموزشی و ابزارهای آینده را تأیید نمی‌کند.
- **بازبینی:** self-recorded.

## E-007 — پذیرش Gate 1

- **معیار:** همهٔ کنترل‌های ساختاری و شواهد E-002 تا E-006 موجود و سبز باشند و ممیزی آموزشی/علمی لازم انجام شده باشد.
- **وضعیت تاریخی:** کنترل ساختاری سبز گزارش شده بود؛ Gate 1 پذیرفته نشده بود. استدلال قبلی، نبود درس/Reader/lab/پروژهٔ اجرایی را نیز دلیل رد Gate 1 می‌دانست؛ این بخش با ADR-006 اصلاح شد: این‌ها خروجی Gateهای بعدی‌اند. نقص معماری و نبود ممیزی/شاهد پذیرش معماری همچنان مانع عبور Gate 1 هستند.

## E-008 — بازیابی واقعی و اجرای ورود این نوبت

- **تاریخ/محیط:** 2026-12-08؛ Windows 10/Git Bash؛ Node v24.13.0، npm 11.6.2، TypeScript 5.9.3، Vitest 4.1.12؛ `npm ls --depth=0` مطابق package pin.
- **فایل‌ها:** `docs/curriculum/data/`، `reports/verification-latest.json` و چهار سند ورود؛ فایل‌های واقعی با گزارش قبلی تطبیق داده شدند.
- **فرمان:** `git status --short`؛ **نتیجه:** exit 128، repository وجود ندارد؛ init/commit انجام نشد.
- **فرمان:** `npm run verify` پیش از اصلاحات؛ **نتیجه:** exit 0؛ typecheck موفق؛ 87 آزمون/3 فایل؛ course صفر خطا/32 هشدار منبع؛ links تعداد 28 Markdown/4436 پیوند؛ planning تعداد 397 مفهوم/86 درس/30 پروژه/385 موضوع الزامی/395 نگاشت/27 lab.
- **اختلاف:** HANDOFF/STATE/OI-009 و E-002 تا E-004 قدیمی بودند: dataset اتمیک موجود است و شمارش 76 آزمون/15 منبع وضعیت جاری نیست. گزارش‌های تاریخی بالا حذف نشده‌اند؛ این شاهد آن‌ها را برای وضعیت ورود جایگزین می‌کند.
- **حفظ مأموریت:** بررسی خواندنی با Python `-I`/hashlib/re، hash بایت‌های `mission-original.txt` برابر `f9c2901be088a8b0d485c6c0d2f005c9318189ea92010d4c006a1d936483d438`؛ اندازه 83918؛ 2145 خط منبع و 2145 خط ضمیمه؛ صفر خط متفاوت.
- **فرمان:** `npm audit --omit=optional --json`؛ **نتیجه:** exit 0، total vulnerabilities=0، همان dependency tree فعلی؛ امنیت محصول آینده را تأیید نمی‌کند.
- **بازبینی:** اجرای مستقیم هماهنگ‌کننده؛ پذیرش علمی یا مالک نیست. نتایج پس از اصلاحات باید جدا ثبت شوند.

## E-009 — بازبینی محدود جداگانهٔ معماری

- **روش:** دو ایجنت با خواندن فایل‌ها، بدون اتکا به HANDOFF؛ یکی موجودی و شکاف کنترل را بررسی کرد و دیگری نمونه‌های محتوایی معماری را. بررسی منبع/API، کد درس یا اجرای دانشجو انجام نشد.
- **یافته‌ها:** ده موضوع حقوق در مخرج checker نیست؛ رکوردهای assessment/exercise عمدتاً template مشترک‌اند؛ سه نمونهٔ Utility Types/Overloads/Image Metadata تکلیف نامتناسب دارند؛ package و CSV پیش از استفاده درست قفل نشده‌اند؛ HTTP/3 پیش‌نیاز قطعی message شده؛ کاربرد format/text در P-B/P-D ناقص؛ graph در بسیاری موارد Cartesian و دلیل رابطه کلی است؛ oracle خرابی retry با متن سناریو منطبق نیست؛ F-001 کف حوزه‌ای ندارد.
- **محل:** `scripts/build-curriculum.mjs`، `scripts/curriculum-units.mjs`، `scripts/check-planning.mjs`، `data/assessments.json` با شناسه‌های A-ts-generics-396، A-ts-boundary-399، A-documents-formats-781، `data/lab-catalog.json` با FAULT-005 و سند F-001.
- **نتیجه:** نقص‌ها در OPEN_ISSUES ثبت و اصلاح محدود در جریان است؛ ممیزی کل registry، تأیید علمی مستقل و پذیرش Gate حاصل نشده است. ادعای «هیچ ممیزی انجام نشده» برای این بازبینی محدود دقیق نیست؛ ادعای «ممیزی کامل/پذیرش» نیز مجاز نیست.

## E-010 — ادغام نخست اصلاحات و اجرای مستقیم

- **تاریخ/محیط:** 2026-12-08؛ Windows/Git Bash، Node v24.13.0 و npm11.6.2، همان نسخه‌های pin ابزار کنترل.
- **فرمان‌ها:** `npm run generate:labs`؛ `npm run generate:curriculum`؛ `npm run verify`، همگی exit0.
- **خروجی generator:** 398 مفهوم،87درس،398تمرین،398ارزیابی،30پروژه،4258رابطه،395موضوع و صفر موضوع بی‌نگاشت؛27سناریوی lab همگی planned.
- **نتیجه verify:** typecheck موفق؛147آزمون در3فایل موفق؛ course صفرخطا و34هشدارمنبع؛ links تعداد28Markdown/4436پیوند بدون خطا؛ planning همه395موضوع/395binding و27lab بدون issue.
- **گزارش‌های قابل پردازش:** `reports/verification-latest.json` با exit هر پنج فرمان؛ `reports/course-check-current.json`، `reports/document-links-current.json` و `reports/planning-check-current.json` با `JSON.parse` خوانده شدند و `ok=true` داشتند. runner از npm silent برای حذف banner استفاده می‌کند؛ failure parse نیز کل verify را ناموفق می‌کند.
- **تغییرات:** کنترل quote/source/binding و hard closure پروژه، حقوق در مخرج، metadata ارزیابی و تمرین، source-based task سه مفهوم، packages/CSV زودهنگام، حذف قفل HTTP3 از message، L4 حوزه‌های حساس، mapping صریح اسناد، oracle برنامه‌ریزی‌شدهٔ retry و کف mastery در F-001.
- **محدودیت:** افزودن دو مرجع CSV سبب34هشدار به‌جای32شد؛ مرجع تازه unverified است. 147آزمون کیفیت علمی398مفهوم یا اجرای lab/درس/پروژه را اثبات نمی‌کند. این شاهد قبل از اصلاح تکمیلی control flow/collections و policy است؛ اجرای بعدی جدا ثبت شود.
- **بازبینی:** اجرای مستقیم هماهنگ‌کننده پس از خواندن تغییرات؛ پذیرش Gate1 نیست.

## E-011 — نصب بازتولیدپذیر از lockfile

- **فرمان:** `npm ci --no-audit --no-fund`
- **تاریخ/محیط:** 2026-12-08؛ Windows 10/Git Bash، Node v24.13.0، npm11.6.2.
- **خروجی:** exit0؛ `added 54 packages in 5s`. سپس `node --version`/`npm --version` و `npm ls --depth=0` با Node24.13.0/npm11.6.2، TypeScript5.9.3، Vitest4.1.12 و تمام چهار dependency مستقیم pin شده، exit0.
- **محدودیت:** install با `--no-audit` انجام شد؛ audit مستقل در E-008/فایل audit جداست. نصب موفق به‌تنهایی runtime فناوری‌های آموزشی را تأیید نمی‌کند.
- **بازبینی:** هماهنگ‌کننده؛ این شاهد فقط نصب ابزار کنترل است، نه آزمون runtime فناوری‌های دوره.

## E-012 — اجرای نهایی پس از اصلاح معماری و policy

- **تاریخ/محیط:** 2026-12-08؛ Windows 10/Git Bash؛ Node v24.13.0، npm11.6.2؛ lockfile و dependency tree مطابق E-011.
- **فرمان‌ها:** `npm run generate:curriculum`؛ `npm run generate:labs`؛ `npm run verify`؛ همه exit0.
- **خروجی curriculum:** 400 مفهوم،89 درس،400 تمرین،400 ارزیابی،30 پروژه،4262 رابطه؛ 395 موضوع الزامی و صفر unmapped. دو درس synthetic پایهٔ control flow/collections؛ 24 قرارداد موضوعی TypeScript داخل registry generator؛ همه وضعیت planned.
- **خروجی lab:** 27 قرارداد؛ FAULT-005 شامل سه 503 با Retry-After یک‌ثانیه‌ای، چهارمین پاسخ200، clock oracle زمان‌بندی‌شده و بدون attempt پنجم؛ harness اجرا نشده.
- **verify:** پنج‌ازپنج فرمان موفق؛ typecheck موفق؛ 192 آزمون در3فایل موفق؛ course checker `errors=0,warnings=34`؛ document links 28 Markdown/4436 پیوند/صفر خطا؛ planning checker `ok=true`, issues صفر، 400 concepts/89 lessons/30 projects/395 topics/395 bindings/27 labs.
- **گزارش‌ها:** `reports/verification-latest.json` شامل فرمان و exit code هر مرحله است. `course-check-current.json`, `document-links-current.json`, `planning-check-current.json` و `dependency-audit-current.json` با `JSON.parse` در اجرای مستقل خوانده شدند؛ همگی معتبرند و گزارش‌های سه کنترل `ok=true` هستند.
- **Dependencies:** `npm audit --omit=optional --json` پس از `npm ci` دوباره exit0؛ total vulnerabilities=0. scope فقط dependency tree حاضر است.
- **منشور:** بازتطبیق خواندنی source و annex: 83918 bytes، hash ثابت، 2145/2145 خطوط و صفر اختلاف.
- **تغییرات قابل ذکر:** denominator395 و exact quote/binding؛ prerequisite closure پروژه و آزمون منفی؛ metric policy کامل 12 مورد/9 فیلد و 10 BiDi/semantic types؛ کف mastery F-001؛ control flow و Set/Map؛ task contracts مستقل برای همهٔ 24 bullet TypeScript؛ L4 برای CSV security؛ اصلاح‌های قبلی در HTTP/3، package، P-007، P-B/P-D و source-specific assessments.
- **محدودیت:** این اجرا کنترل ساختاری، آزمون‌های کد checker و قراردادهای برنامه‌ریزی را تأیید می‌کند؛ صحت علمی همهٔ 400 مفهوم، کفایت هر prereq/rationale، 1455 واحد traceability، APIهای منابع، درس‌های اجرایی، harness lab، Reader، پروژه و mastery دانشجو را تأیید نمی‌کند. 34 هشدار صرفاً منابع بررسی‌نشده/فقط قابل‌دسترسی را نشان می‌دهد و خطا نیستند.
- **بازبینی:** هماهنگ‌کننده پس از خواندن patchها و اجرای مستقیم؛ این بازبینی محدود و اجرای ساختاری است، نه ممیزی مستقل کامل یا پذیرش مالک. Gate1 پذیرفته نشده.

## E-013 — بازتولید و verify نهایی پس از بازیابی

- **تاریخ/محیط:** 2026-12-09 محلی؛ Windows 10 / Git Bash؛ Node.js v24.13.0، npm 11.6.2؛ workspace بدون Git.
- **فرمان‌های تولید:** `npm run generate:curriculum` و `npm run generate:labs`؛ هر دو exit 0. بازتولید curriculum شامل 400 مفهوم، 89 درس، 400 تمرین، 400 ارزیابی، 30 پروژه، 4,262 رابطه و 395 موضوع بدون unmapped بود؛ lab catalog شامل 27 سناریو بود.
- **فرمان verify:** `npm run verify` پس از تولید، exit 0. پنج مرحلهٔ typecheck، tests، course-structure، document-links و planning-catalogs همگی exit 0؛ 192 آزمون در 3 فایل موفق؛ Course Checker: صفر خطا و 34 هشدار منبع؛ document links: 28 فایل Markdown و 4,436 پیوند محلی، بدون issue؛ planning: صفر issue، 400 مفهوم، 89 درس، 30 پروژه، 395/395 موضوع/binding و 27 lab.
- **گزارش‌های ماشینی:** `reports/verification-latest.json` و گزارش‌های course، links، planning و audit با `JSON.parse` در اجرای مستقیم بارگذاری شدند. verification دارای `ok=true` و پنج exit code صفر است؛ scope گزارش ساختاری است. Course checker 34 هشدار unverified/فقط observed-accessible منبع ثبت کرده است.
- **فرمان audit:** `npm audit --omit=optional --json` پس از verify با exit 0؛ `reports/dependency-audit-current.json` قابل parse و total vulnerabilities برابر 0.
- **دامنه و محدودیت:** این شاهد صحت ساختاری، آزمون‌های checker، parse گزارش‌ها و dependency audit جاری را ثبت می‌کند. ممیزی علمی/آموزشی کامل، اعتبارسنجی محتوایی/نسخه‌ای منابع، ضرورت تک‌تک hard edgeها، اجرای درس/lab/Reader/پروژه و mastery دانشجو را اثبات نمی‌کند. 34 هشدار منبع باز است.
- **بازبینی:** اجرای مستقیم هماهنگ‌کننده؛ Gate 1 پذیرفته نشده و پذیرش مالک/ممیزی مستقل ادعا نمی‌شود.

## E-014 — بازیابی جاری و شروع ممیزی معنایی اتمیک

- **تاریخ/محیط:** 2026-12-09؛ Windows 10 / Git Bash؛ Node.js v24.13.0، npm 11.6.2؛ `git status --short` دوباره exit 128، repository موجود نیست.
- **فرمان:** `npm run verify` پیش از هر تغییر generator/data، exit 0؛ 192 آزمون در 3 فایل، typecheck موفق، course صفر خطا/34 هشدار، links تعداد 28 Markdown/4,436 پیوند بدون issue؛ planning تعداد 400 concept/89 lesson/30 project/395 topic/395 binding/27 lab، صفر issue.
- **حفظ منبع:** مقایسهٔ خواندنی با Node.js/crypto؛ 83,918 بایت، SHA-256 ثابت `f9c2901be088a8b0d485c6c0d2f005c9318189ea92010d4c006a1d936483d438`، 2,145 خط منبع و 2,145 خط ضمیمه، صفر اختلاف.
- **دامنهٔ ممیزی در حال اجرا:** هر 400 جفت assessment/exercise و 3,632 رابطهٔ hard-prerequisite. 626 applied-in، یک advanced-dependency، دو related و یک recommended-prerequisite جزو دامنهٔ این ممیزی روابط نیستند. گزارش‌های چهار حوزهٔ مفهوم و یک حوزهٔ پیش‌نیاز هنوز در حال تهیه‌اند؛ نتیجهٔ کامل ادعا نشده است.
- **اثر انگشت دادهٔ مورد بررسی (SHA-256):** concepts: `c14239eba3df6c7338f7e448e6f4cf109acbb187fd143e6dcca7dd7c0afb31d7`؛ assessments: `878037d82af5527f959ff62478f9cd164fc1d89b43a63d59d5a0b0ccebbe8dcd`؛ exercises: `5b128f683355ef73cba6788e8b86dc9cfe942afa69123105b2e42772988456df`؛ concept-relations: `e7f1a469d6eb992324af87b7a7ed4afb5ed9497c57770c4e6c8222f81bdaad84`؛ lessons: `2d6bb62cd24ce009b227a58a306d8b8674ac5e96c8325e3644b4be032e75711b`.
- **محدودیت:** نصب تمیز و audit وابستگی در این ورود تکرار نشده‌اند؛ E-011 و E-013 شواهد تاریخی آن‌ها هستند. آزمون تازه فقط دامنهٔ ساختاری را تأیید می‌کند. بازبینی ایجنت جداگانه تأیید مستقل کامل علمی، پذیرش مالک یا اجرای دانشجو نیست.

## E-016 — قراردادهای اختصاصی phase 0 و بازتولید نهایی

- **تاریخ/محیط:** 2026-12-10؛ Windows 10 / Git Bash؛ Node.js v24.13.0، npm 11.6.2؛ workspace بدون Git.
- **دامنه:** دقیقاً ۲۰ مفهوم `C-orientation-319..328` و `C-rights-807..816` که در `semantic-audit-foundations.json` با چهار finding TASK/INPUT/ARTIFACT/RUBRIC-MASTERY defect شده بودند.
- **تغییرات منبع:** `scripts/curriculum-foundation-contracts.mjs` و `scripts/curriculum-rights-contracts.mjs`؛ هرکدام ۱۰ قرارداد اختصاصی با input family، oracle، artifact، معیارهای mastery، rubric با مجموع ۱۰۰ و critical failureهای topic-specific. `scripts/build-curriculum.mjs` انتخاب این قراردادها و propagation محدود `plannedArtifact`/`acceptanceCriteria` را اضافه کرد. `tests/planning.test.mjs` آزمون integration برای ۲۰ کلید اضافه کرد.
- **فرمان‌ها:** `node --check` برای دو ماژول و generator، همه exit 0؛ `npm run generate:curriculum` exit 0 با 400 concept/89 lesson/400 exercise/400 assessment/30 project/4,266 relation/395 topic/0 unmapped؛ `npm test` exit 0 با 193 آزمون در 3 فایل؛ `npm run verify` exit 0 و هر پنج مرحله سبز.
- **نتیجهٔ verify:** Course Checker صفر خطا و 34 هشدار منبع؛ document links تعداد 28 Markdown و 4,436 پیوند بدون issue؛ planning صفر issue با 395/395 binding و 27 lab.
- **رفتار آزمون:** یک اجرای میانی پس از به‌روزرسانی اسناد، دو آزمون CLI را به‌علت timeout پیش‌فرض 5 ثانیه ناموفق کرد؛ اجرای جداگانهٔ فایل نیز فقط تست آرگومان CLI را timeout کرد، اما retry کامل `npm test` و سپس `npm run verify` هر دو با 193/193 آزمون و exit 0 موفق شدند. این timeout به قراردادهای phase 0 نسبت داده نشده و برای شفافیت حفظ می‌شود.
- **کنترل مستقیم خروجی:** هر ۲۰ رکورد task/input/artifact اختصاصی، حداقل سه mastery criterion، rubric مجموع ۱۰۰، حداقل چهار critical failure و status/reviewStatus planned دارد. برای C-rights-813..816، `concept.plannedArtifact` و `exercise.acceptanceCriteria` اختصاصی نیز از generator عبور کرده‌اند.
- **گزارش ماشین‌خوان:** `reports/semantic-audit-phase0-validation.json` با JSON معتبر، hash ماژول‌ها/داده‌ها، نگاشت finding→contract→generated، محدودیت‌ها و وضعیت Gate ثبت شد.
- **مرز شاهد:** این E-016 فقط اتصال و کیفیت ساختاری قراردادهای برنامه‌ریزی‌شده را نشان می‌دهد؛ ممیزی علمی مستقل، اعتبارسنجی منابع/API/نسخه، fixture یا اجرای دانشجو، پذیرش مالک، mastery و Gate 1 حاصل نشده است. ۱۰۰ hard edge orientation→rights تغییر نکرده و needs-review باقی است.
- **بازبینی:** self-recorded؛ ممیزی مستقل انجام نشده.


- **تاریخ/محیط:** 2026-12-09؛ Windows 10/Git Bash، Node v24.13.0 و npm 11.6.2؛ همان dependency tree نصب‌شده؛ Git repository وجود ندارد.
- **گزارش‌های واقعی:** `reports/semantic-audit-foundations.json` تعداد109 رکورد (84 defect/23 adequate-plan/2 needs-review)،337finding؛ `semantic-audit-web.json` تعداد127defect/381finding؛ `semantic-audit-engineering.json` تعداد125defect/500finding؛ `semantic-audit-operations.json` تعداد39defect/45finding. جمع400ID یکتا،375defect/23adequate-plan/2needs-review و1,263finding خام؛ این تعداد، نقص مستقل یا درصد کیفیت نیست. foundations و operations بازبینی محدود ایجنت جداگانه‌اند؛ web و engineering ضعف قراردادهای مشترک را به هرID نگاشت می‌کنند و ممیزی کامل علمی/معنایی مفهوم‌به‌مفهوم محسوب نمی‌شوند.
- **گزارش روابط:** `reports/semantic-audit-prerequisites.json` دقیقاً3,632جفت یکتا از نسخهٔ ورودی دارد؛ همه needs-review، صفرnecessary و صفرoverconstraint. چهار finding دربارهٔ expansion، candidateهای TS و محدودیت ممیزی ثبت است. هماهنگ‌کننده ادعای نادرست «صراحت تکلیف در بی‌نیازی از narrowing» را با خواندن واقعی اصلاح کرد: بی‌نیازی از branch فقط استنباط از identity task است، نه نقل‌قول. این گزارش شاهد موجودی است، نه ممیزی ضرورت هرجفت.
- **اصلاح‌های قرارداد:** `scripts/curriculum-task-contracts.mjs` برای394 تازگی مسئلهٔ type-level،395 context دقیق excess-property و کنترل structural variable،408 invariant id و انتخاب طراحی L4 اصلاح شد. `scripts/curriculum-operational-contracts.mjs` قرارداد737 را از restore به shutdown شامل admission/drain/cancel/deadline/signal تکراری/journal/checkpoint/cleanup تبدیل می‌کند و در generator وصل شد. همه planned باقی‌اند؛ fixture یا API/version رسمی بررسی/اجرا نشده است.
- **اصلاح روابط:** پس از خواندن taskهای واقعی، چهار رابطه درون یک lesson با rationale مخصوص در `build-curriculum.mjs` ثبت شد: C-ts-generics-392→393، C-ts-generics-393→394، C-ts-boundary-398→402، C-ts-toolchain-406→407 (مقصد با پیشوند کامل همان واحد). نبود قابلیت مبدأ در عملیات صریح مقصد توضیح داده شده؛ این چهار مورد بازبینی هماهنگ‌کننده دارند، نه تأیید مستقل. سایر3,632جفت هنوز نیازمند ممیزی‌اند. آزمون integration حفظ هردو concept.prerequisites و relation اضافه شد.
- **فرمان‌ها:** `node --check scripts/curriculum-task-contracts.mjs`، `node --check scripts/curriculum-operational-contracts.mjs` و `node --check scripts/build-curriculum.mjs` موفق؛ `npm run generate:curriculum` exit0؛ خروجی400concept/89lesson/400exercise/400assessment/30project/4,266relation/395topic و0unmapped. lab generator در این گام تغییر/اجرای دوباره نشد؛27lab قبلی حفظ شده‌اند.
- **verify نهایی:** `npm run verify` پس از تمام اصلاح‌ها exit0؛ هرپنج فرمان typecheck/tests/course-structure/document-links/planning-catalogs exit0. 193آزمون در3فایل موفق؛ typecheck موفق؛ course صفرخطا/34هشدارمنبع؛ links تعداد28Markdown/4,436پیوند بدونissue؛ planning صفرissue با400concept/89lesson/30project/395topic/395binding/27lab.
- **بررسی خواندنی نهایی:** اجرای مستقیم Node.js با JSON.parse/crypto، گزارش `reports/semantic-audit-validation.json` را ثبت کرد: پوشش400ID بدونmissing/duplicate/mapping error،1,263findingID یکتا؛ پوشش دقیق3,632hard edge تاریخی؛ حفظ همهٔ آن‌ها و چهاررابطهٔ افزوده در گراف جاری3,636hard/4,266total؛ اتصال task/rubric/criticalFailures/inputSpec/expectedArtifact/masteryCriteria چهار قرارداد به concept/assessment/exercise درست؛ وضعیت همه planned. گزارش شامل SHA-256 پنج گزارش و فایل‌های ورودی E-014/خروجی جاری و verification است. original verdictها تاریخی باقی‌اند و خودکار resolved نشده‌اند.
- **مرز شاهد:** syntax و اتصال generated و کنترل‌های ساختاری موفق‌اند؛ کیفیت کامل قراردادهای اصلاح‌شده، صحت علمی API/نسخه، ضرورت همهٔ hard edgeها، ارزیابی مستقل و پذیرش مالک هنوز حاصل نشده است. نصب تمیز، npm audit تازه، lint/format مستقل، runtime/fixture دانشجو، signal adapter، browser/Reader/lab، پروژه/benchmark و mastery اجرا نشده‌اند. منبع34هشدار حل نشده؛ Gate1 NOT ACCEPTED.

## E-017 — نقشهٔ راه Reader و اجرای محلی

- **تاریخ/محیط:** 2026-12-24؛ Windows، Node.js `v24.13.0`، npm `11.6.2`؛ workspace محلی WSC-zcode.
- **تغییر:** مسیر `#roadmap` در منوی Reader و صفحهٔ آغاز پیوند دارد. `src/reader/roadmap.js` برای همهٔ ۱۸ گروه نمایشی، توانایی هدف، خروجی پیشنهادی و معیار خودسنجی تعریف می‌کند؛ آزمون ارتباط، یکتایی فازها و وجود درس و معیار برای همهٔ گروه‌ها را بررسی می‌کند. شمار درس‌های خوانده‌شده در صفحه به‌روشنی سابقهٔ مطالعه معرفی شده است، نه تسلط.
- **فرمان‌ها:** `npm run build:site` موفق (89 درس، 400 تمرین، 192 مثال، 48 نماد)؛ `npm test` موفق (211 آزمون در 4 فایل)؛ `npm run verify` موفق (typecheck، tests، course structure، document links، planning catalogs؛ صفر خطای ساختاری/پیوندی/planning و 34 هشدار منبع)؛ `npm run test:examples` موفق (192/192)؛ `npm run test:practice` موفق (labs و پروژه‌های مسیرهای 01، 11 و 21). 4,437 پیوند محلی/اسنادی بررسی شد.
- **مرورگر:** Reader روی `http://127.0.0.1:4174/#roadmap` اجرا شد؛ درخت دسترس‌پذیری ۱۸ ایستگاه، خلاصه، خروجی، خودسنجی و پیوند شروع هر مرحله را نشان داد. تصویر صفحهٔ دسکتاپ بررسی شد و پیوند مرحلهٔ اول به درس آغازین کار کرد. صفحهٔ آغاز، درس آغازین، جست‌وجوی HTTP و تغییر حالت کارگاه نیز بررسی شدند. پورت 4173 از قبل به سرور دیگری تعلق داشت؛ خروجی تازه روی پورت جداگانهٔ 4174 بالا آمد.
- **محدودیت:** آزمون کامل موبایل، صفحه‌کلید، همهٔ الگوهای BiDi، مرور مستقل علمی/آموزشی، ارزیابی واقعی دانشجو و تأیید منابع/API انجام نشده‌اند. قراردادهای رجیستری planned باقی مانده‌اند؛ mastery یا پذیرش Gate 1 استنتاج نمی‌شود.

## E-018 — حفظ نقش معنایی فهرست نقشهٔ راه

- **تاریخ/محیط:** 2026-12-24؛ Windows، Node.js `v24.13.0`، npm `11.6.2`.
- **یافتهٔ بازبینی:** بازبین مستقل ترتیب ۱۸ فاز و هم‌خوانی هدف‌ها را با درس‌ها سازگار دانست. یک ریسک دسترس‌پذیری باقی بود: CSS نشانگرهای `<ol>` را حذف می‌کرد و بعضی ترکیب‌های Safari/VoiceOver ممکن است نقش فهرست را نیز پنهان کنند.
- **تغییر:** `<ol>` نقشه `role="list"` گرفت و در `tests/reader.test.mjs` آزمون نگه‌داشتن این نقش افزوده شد.
- **فرمان‌ها:** `npm run build:site` exit 0 (89 درس، 400 تمرین، 192 مثال، 48 نماد)؛ `npm run verify` exit 0 (212 آزمون در 4 فایل، صفر خطای ساختار/پیوند/planning، 34 هشدار منبع)؛ `npm run test:examples` exit 0 (192/192)؛ `npm run test:practice` exit 0.
- **حدود شاهد:** نقش در HTML و آزمون ساختاری تأیید شده؛ صفحه‌خوان واقعی، موبایل و ممیزی کامل دسترس‌پذیری/BiDi اجرا نشده‌اند. این کار Gate 1 یا پذیرش علمی/آموزشی نیست.

## E-019 — گسترش مسیر و بررسی اجرای محلی

- **تاریخ/محیط:** 2026-12-25؛ Windows، Node.js `v24.13.0`. دادهٔ جاری: ۴۱۹ مفهوم، ۱۰۸ درس، ۴۱۹ تمرین، ۴۱۹ کاربرگ، ۳۰ پروژه، ۲۷ آزمایشگاه و ۹۹۳ رابطه (۴۴۷ پیش‌نیاز الزامی، ۱۹ پیشنهادی، ۵۲۴ کاربرد در پروژه، یک وابستگی پیشرفته و دو ارتباط دیگر). ۳۹۵ الزام منبع به ۳۹۵ ردیف آموزشی وصل‌اند. این شمارها شاهد تسلط دانشجو نیستند.
- **آموزش:** ۲۳ فصل، ۲۳ تمرین پایان فصل با ۹۰ پرسش و ۱۳۰ کاربرد پروژه. [نقشهٔ اصلاحات](../curriculum/expansion-audit.md)، [پیش‌نیازهای دو درس نخست](../curriculum/foundation-edge-review.md) و [شواهد و حدود ۱۸ خروجی](../curriculum/mastery-audit.md) را با [نقشهٔ تولیدشده](../curriculum/reader-course-map.md) بخوانید. برای نخستین راه‌اندازی، راهنمای متنی خارج سایت افزوده شد. انتخاب شرطی قیمت در درس ۶ و به‌روزرسانی آزمون‌های ورودی جدید در درس ۴۷ با چهار مقدار قیمت و دو حالت انتخابگر بررسی شد.
- **راه‌اندازی:** فرایند قبلی در ۴۱۷۳ هنگام فعال بودن نسخه‌ای تازه از سایت، برای `fieldwork.js`، `exam.js` و مسیرهای آزمون ۴۰۴ برمی‌گرداند. سرور قبلی پروژه جایگزین شد. در اجرای دوم `Start-WebKav.cmd` همان نشانی برگشت؛ صفحهٔ نخست و درس اول در Chrome نمایش داده شدند. آزمون‌ها بازاستفاده از همان نسخه، سرویس نامرتبط، فایل پس از ساخت دوباره، پورت نامعتبر، دو شکست بارگذاری و تلاش دوباره روی همان درس را پوشش می‌دهند. فرایند جداگانهٔ کاربر روی ۴۱۷۴ دست‌نخورده ماند.
- **شاهد فنی:** `npm run build:site`، `npm run test:examples` (۳۳۱ از ۳۳۱؛ ۲۳ نمونهٔ TypeScript بدون خطای کامپایل)، `npm run test:practice` و `npm run test:reader -- --screenshots` موفق شدند. `npm run verify` هر پنج مرحله را گذراند؛ ۴۱۳ آزمون در ۱۳ فایل، صفر خطا و هشدار ساختاری. گزارش‌های بازتولیدشونده در `reports/generated/reader-browser.json`، `reports/generated/example-results.json`، `reports/generated/example-types.json` و `reports/verification-latest.json` هستند. رجیستری کنونی ۱۰۹ مدخل منبع با وضعیت `verified` دارد؛ شمار هشدار ۳۴ مربوط به نسخهٔ قبلی است.
- **مرز شاهد:** دو بستهٔ آزمون تشخیصی و پایانی، ورودی‌ها، پاسخ مرجع و بررسی دو نوع گزارش وجود دارند. برنامهٔ دانشجو به‌طور خودکار اجرا یا تأیید نمی‌شود. نه مطالعهٔ گروه مبتدی، نه بهره‌برداری بلندمدت، نه ممیزی کامل علمی و دسترس‌پذیری و نه پذیرش مالک انجام شده است. **Gate 1 NOT ACCEPTED**.

## E-020 — گام‌های آموزشی و آماده‌سازی نسخهٔ بازبینی

- **تاریخ و محیط:** 2026-12-26، Windows 10، Git 2.54.0.windows.1، Node.js 24.13.0، npm 11.6.2، TypeScript 5.9.3، Chrome 159.0.8154.113، Python 3.14.2. نتایج این بخش اجرای محلی روی فایل‌های انتخاب‌شده برای Git است، نه نتیجهٔ GitHub Actions یا بررسی انسانی.
- **نصب تمیز:** خروجی `git checkout-index` در پوشهٔ جداگانه، بدون `node_modules`، سایت قبلی یا قلم همسایه. `npm ci --ignore-scripts --no-audit --no-fund` موفق؛ ۳۷۸ بسته نصب شد. npm دربارهٔ سه وابستگی غیرمستقیم منسوخ هشدار داد. بررسی مجدد امنیت همهٔ وابستگی‌ها ادعا نمی‌شود.
- **حفظ منبع:** `python -I scripts/build-traceability.py --workspace . --source docs/project-control/sources/mission-original.txt` موفق؛ ۲۱۴۵ خط، ۱۴۵۵ واحد متنی، بدون تغییر هش متن اصلی. `npm run generate:curriculum` و `npm run generate:labs` موفق؛ ۳۹۵ موضوع و صفر مورد بدون نگاشت، ۹۹۳ رابطه، ۲۷ آزمایشگاه. مقایسهٔ اسناد و گزارش‌ها با نمایهٔ Git پس از بازتولید و ساخت سایت، بدون اختلاف بود.
- **ساخت:** `npm run build`، `npm run build:site -- --draft` و سپس ساخت عادی `npm run build:site` موفق. ۱۰۸ درس، ۸۸۳ بخش درسی، ۴۱۹ تمرین، ۴۱۹ کاربرگ، ۲۳ چالش فصل، ۱۳۰ کاربرد پروژه و ۳۳۲ نمونه. ۶۵۸ گام درسی و ۱۰ گام پیش‌درآمد؛ ۶۷ تمرین دارای بازخورد، ۲۳۴ پرسش و ۳۴ پیوند تمرین و کاربرگ آغاز مسیر.
- **آزمون‌ها:** در دو اجرای نخست، محدودیت پنج ثانیه یک بار در خواندن منابع مشترک و بار دیگر در بررسی ۴۱۹ پرونده رخ داد. پس از حذف خواندن تکراری و محدود کردن اجرای هم‌زمان به دو کارگر، `npm run verify` با کد صفر پایان یافت: هر پنج کنترل، ۵۰۹ آزمون در ۲۰ فایل، بدون خطا یا هشدار ساختار، ۴۹۱۹ ارجاع محلی در ۵۴ سند بدون پیوند شکسته و بدون مسئلهٔ برنامه‌ریزی. حد زمان و معیارهای قبولی آن دو آزمون تغییر نکردند.
- **تمرین و مثال:** `npm run test:examples` تعداد ۳۳۲ از ۳۳۲ نمونه را اجرا کرد؛ ۲۳ نمونهٔ TypeScript بدون خطای کامپایل. `npm run test:practice` و `npm run test:integrated` موفق؛ ۲۶ آزمون یکپارچه بخشی از همان ۵۰۹ آزمون‌اند و دوباره جمع نشده‌اند. هشدار آزمایشی بودن SQLite از Node در خروجی وجود داشت.
- **مرورگر:** `npm run test:reader -- --screenshots` در Chrome بدون قلم اختصاصی موفق؛ ۱۶ جریان، ۶۶۸ گام و ۸۹۳ بخش با احتساب پیش‌درآمد، ۱۰۸ درس، ۴۱۹ کاربرگ، ۳۰ پروژه، ۲۷ آزمایشگاه، ۶۸ فایل تمرین، ۹۰ پرسش فصل و ۲۷ سند آزمون. بازیابی از خرابی بارگذاری، تلاش نخست و اصلاح، بازگشت، ورودی ناسازگار و مسیرهای موبایل آزموده شدند. اندازهٔ موبایل در مرورگر دسکتاپ شبیه‌سازی شده است.
- **مرز شاهد:** این آزمون‌ها اجرای کد مرجع و مسیرهای تعریف‌شده را بررسی می‌کنند. اثربخشی با مبتدی واقعی، ممیزی مستقل، دسترس‌پذیری کامل، عملکرد بلندمدت و تسلط بر مسئلهٔ تازه تأیید نشده‌اند. برای ۶۰۱ گام هنوز بازخورد اختصاصی هم‌سطح ۶۷ گام نخست وجود ندارد. **Gate 1 NOT ACCEPTED**.
