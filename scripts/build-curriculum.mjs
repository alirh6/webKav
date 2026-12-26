import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { sources, lessonSources } from './curriculum-references.mjs';
import { extensionPlans, extensionContract } from './curriculum-extensions.mjs';
import { units } from './curriculum-units.mjs';
import { projectPlans } from './curriculum-projects.mjs';
import { projectApplications } from './project-applications.mjs';
import { topicContracts } from './curriculum-task-contracts.mjs';
import { operationalTopicContracts } from './curriculum-operational-contracts.mjs';
import { foundationTeachingNotes, foundationTopicContracts } from './curriculum-foundation-contracts.mjs';
import { rightsTeachingNotes, rightsTopicContracts } from './curriculum-rights-contracts.mjs';
import { loadAssessmentCases, verifyAssessmentCases, caseReference, caseContract } from './assessment-cases.mjs';
import { loadPrerequisiteMaps, resolvePreparation } from './prerequisites.mjs';

const root = resolve(import.meta.dirname, '..');
const directory = resolve(root, 'docs/curriculum');
const originalBytes = await readFile(resolve(root, 'docs/project-control/sources/mission-original.txt'));
const expectedHash = 'f9c2901be088a8b0d485c6c0d2f005c9318189ea92010d4c006a1d936483d438';
if (createHash('sha256').update(originalBytes).digest('hex') !== expectedHash) throw new Error('Mission source changed: review source ranges before regeneration.');
const lines = originalBytes.toString('utf8').split(/\r?\n/);
const legacyUnits = [
  ['orientation','rights'],['js-values','js-functions','js-objects'],['js-runtime','js-iteration'],
  ['async-promise','async-composition','async-order','async-cancel','async-budget'],
  ['ts-foundation','ts-generics','ts-boundary','ts-toolchain','ts-validation'],
  ['node-runtime','node-io','node-workers','node-lifecycle','node-network','node-packages','node-debug'],
  ['net-transport','http-versions','http-message','http-session','http-representation','http-url','http-cache','http-capacity','http-body','http-api'],
  ['dom-parsing','browser-render','browser-origin','browser-state'],['cheerio-select','cheerio-structure','cheerio-quality'],
  ['http-client','http-policy','http-pages','http-output','http-tests'],
  ['pw-lifecycle','pw-locators','pw-network','pw-interaction','pw-storage','pw-debug'],
  ['crawlee-core','crawlee-tools','crawlee-policy','crawlee-ops'],
  ['frontier-scope','frontier-discovery','frontier-schedule','frontier-recovery'],
  ['data-model','data-lineage','data-incremental','data-storage','data-pipeline'],
  ['test-layers','test-failure','reliability-policy','reliability-recovery','security-network','security-secrets','security-data'],
  ['ops-observe','ops-deploy','ops-performance','ops-recovery'],
  ['distributed-lease','distributed-effects','distributed-failure','distributed-guarantees'],
  ['documents-formats','documents-text','documents-change'],
];
const referenceIds = new Set(sources.map((entry) => entry.id));
function sourceIds(key) {
  const ids = extensionPlans[key]?.sources ?? lessonSources[key];
  if (!ids?.length || ids.some((id) => !referenceIds.has(id)) || new Set(ids).size !== ids.length)
    throw new Error('Missing or invalid scoped references: ' + key);
  return ids;
}
const translation = new Map(Object.entries({
  'Syntax':'دستور زبان','Primitive':'مقدار اولیه','Reference Values':'مقادیر ارجاعی','Variables':'متغیرها','Scope':'دامنه','Type Coercion':'تبدیل ضمنی نوع','Operators':'عملگرها','Functions':'توابع','Closures':'بستارها','Lexical Environment':'محیط لغوی','Execution Context':'بستر اجرا','Call Stack':'پشتهٔ فراخوانی','Objects':'اشیا','Arrays':'آرایه‌ها','Property Descriptors':'توصیفگرهای ویژگی','Prototype Chain':'زنجیرهٔ نمونهٔ اولیه','Inheritance':'وراثت','Classes':'کلاس‌ها','Modules':'ماژول‌ها','Error Handling':'مدیریت خطا','Iterators':'تکرارگرها','Generators':'تولیدکننده‌ها','Memory Management':'مدیریت حافظه','Garbage Collection':'بازیابی حافظه','Event Loop':'حلقهٔ رویداد','Callback':'تابع بازگشتی','Promise':'وعدهٔ نتیجه','Promise Chaining':'زنجیرهٔ وعده‌ها','Cancellation':'لغو عملیات','AbortController':'کنترل‌گر لغو','Timeout':'مهلت زمانی','Concurrency':'هم‌زمانی','Parallelism':'اجرای موازی','Backpressure':'فشار برگشتی','Type System':'سامانهٔ نوع','Type Inference':'استنتاج نوع','Structural Typing':'نوع‌دهی ساختاری','Union':'اجتماع نوع‌ها','Intersection':'اشتراک نوع‌ها','Narrowing':'محدودکردن نوع','Generics':'نوع‌های پارامتری','Constraints':'محدودیت نوع','Conditional Types':'نوع‌های شرطی','Mapped Types':'نوع‌های نگاشت‌شده','Utility Types':'نوع‌های کمکی','Type Guards':'نگهبان نوع','Discriminated Unions':'اجتماع برچسب‌دار','Function Overloads':'امضاهای چندگانه','Type Assertions':'ادعای نوع','Declaration Files':'فایل‌های اعلان','Compiler Configuration':'تنظیم کامپایلر','Strict Mode':'حالت سخت‌گیرانه','Type-level Design':'طراحی در سطح نوع','Runtime Validation':'اعتبارسنجی زمان اجرا','Type Safety':'ایمنی نوع','Runtime Safety':'ایمنی زمان اجرا','File System':'سامانهٔ فایل','Streams':'جریان‌ها','Buffers':'بافرها','Child Processes':'پردازه‌های فرزند','Worker Threads':'رشته‌های کارگر','Environment Variables':'متغیرهای محیطی','Process Lifecycle':'چرخهٔ عمر پردازه','Signals':'سیگنال‌ها','Networking APIs':'رابط‌های شبکه','Package Management':'مدیریت بسته','Debugging':'اشکال‌زدایی','Request':'درخواست','Response':'پاسخ','Methods':'روش‌های درخواست','Status Codes':'کدهای وضعیت','Headers':'سرآیندها','Cookies':'کوکی‌ها','Sessions':'نشست‌ها','Redirects':'تغییرمسیرها','Content Negotiation':'مذاکرهٔ محتوا','Content-Type':'نوع محتوا','Compression':'فشرده‌سازی','Encoding':'کدگذاری','Charset':'مجموعهٔ نویسه','URL Structure':'ساختار نشانی','Query Parameters':'پارامترهای پرس‌وجو','Cache':'حافظهٔ نهان','Conditional Requests':'درخواست‌های شرطی','Connection Pooling':'اشتراک اتصال','Rate Limiting':'محدودسازی نرخ','Idempotency':'تکرار بی‌اثر','Content-Length':'طول بایتی محتوا','Streaming':'پردازش جریانی','Multipart':'بدنهٔ چندبخشی','Form Submission':'ارسال فرم','HTML Parsing':'تجزیهٔ HTML','DOM Tree':'درخت سند','CSS Selectors':'انتخابگرهای CSS','Browser Process':'پردازهٔ مرورگر','Renderer Process':'پردازهٔ رندر','Rendering Pipeline':'خط لولهٔ رندر','Layout':'چیدمان','Paint':'ترسیم','Same-Origin Policy':'سیاست هم‌مبدأ','Browser Context':'بستر مستقل مرورگر','Page Lifecycle':'چرخهٔ عمر صفحه','Navigation':'پیمایش','Browser Storage':'ذخیره‌سازی مرورگر','Network Activity':'فعالیت شبکه','Dynamic Rendering':'رندر پویا','Normalization':'نرمال‌سازی','Deduplication':'حذف تکرار','Schema Validation':'اعتبارسنجی طرح','Header Management':'مدیریت سرآیند','Session Management':'مدیریت نشست','Retry':'تلاش مجدد','Rate Limit':'سقف نرخ','Pagination':'صفحه‌بندی','URL Management':'مدیریت نشانی','API Extraction':'استخراج API','Error Classification':'طبقه‌بندی خطا','Data Validation':'اعتبارسنجی داده','Storage':'ذخیره‌سازی','Logging':'ثبت رخداد','Testing':'آزمون','Locator':'مکان‌یاب','Selector':'انتخابگر','Wait Strategy':'راهبرد انتظار','Auto-waiting':'انتظار خودکار','Network Events':'رویدادهای شبکه','Interception':'رهگیری درخواست','Dialog':'گفت‌وگوی مرورگر','Download':'دریافت فایل','File Handling':'مدیریت فایل','Session Isolation':'جداسازی نشست','JavaScript Evaluation':'اجرای کد در صفحه','Browser Errors':'خطاهای مرورگر','Screenshot':'تصویر صفحه','Performance':'کارایی','RequestQueue':'صف درخواست','Request Handler':'پردازندهٔ درخواست','Router':'مسیریاب','Dataset':'مجموعه‌داده','Crawling Strategy':'راهبرد خزیدن','Request Scheduling':'زمان‌بندی درخواست','Data Persistence':'پایداری داده','Lifecycle':'چرخهٔ عمر','Observability':'مشاهده‌پذیری','URL Frontier':'مرز خزیدن','URL Normalization':'نرمال‌سازی نشانی','Canonicalization':'استانداردسازی شناسهٔ مرجع','Crawl Scope':'دامنهٔ خزیدن','Crawl Depth':'عمق خزیدن','Link Discovery':'کشف پیوند','Sitemap':'نقشهٔ سایت','Pagination Strategy':'راهبرد صفحه‌بندی','Infinite Scroll':'پیمایش بی‌پایان','Crawl Loop':'حلقهٔ خزیدن','Duplicate URL Detection':'تشخیص نشانی تکراری','Content Fingerprinting':'اثر انگشت محتوا','Prioritization':'اولویت‌بندی','Scheduling':'زمان‌بندی','Queue Design':'طراحی صف','Rate Control':'کنترل نرخ','Fault Recovery':'بازیابی خرابی','State Management':'مدیریت وضعیت','Multi-source Crawling':'خزیدن چندمنبعی','Resource Budgeting':'بودجهٔ منابع','Data Modeling':'مدل‌سازی داده','Schema Design':'طراحی طرح داده','Validation':'اعتبارسنجی','Data Cleaning':'پاک‌سازی داده','Data Quality':'کیفیت داده','Data Lineage':'تبار داده','Provenance':'خاستگاه داده','Data Versioning':'نسخه‌بندی داده','Change Detection':'تشخیص تغییر','Incremental Extraction':'استخراج افزایشی','Snapshot':'تصویر وضعیت','Historical Data':'دادهٔ تاریخی','Storage Design':'طراحی ذخیره‌سازی','File Formats':'قالب‌های فایل','Data Pipelines':'خط لولهٔ داده','Transaction':'تراکنش','Consistency':'سازگاری','Migration':'مهاجرت داده','Data Export':'خروجی داده','Unit Testing':'آزمون واحد','Integration Testing':'آزمون یکپارچه','Contract Testing':'آزمون قرارداد','End-to-End Testing':'آزمون سرتاسری','Browser Testing':'آزمون مرورگر','Fixture':'دادهٔ آزمایش','Deterministic Testing':'آزمون قطعی','Property-Based Testing':'آزمون مبتنی بر ویژگی','Regression Testing':'آزمون پس‌رفت','Failure Injection':'تزریق خرابی','Test Isolation':'جداسازی آزمون','Timeout Policy':'سیاست مهلت','Retry Policy':'سیاست تلاش مجدد','Exponential Backoff':'عقب‌نشینی نمایی','Jitter':'نوسان تصادفی انتظار','Circuit Breaker':'قطع‌کنندهٔ مدار','Bulkhead':'جداسازی ظرفیت','Checkpointing':'ثبت نقطهٔ ادامه','Recovery':'بازیابی','Graceful Shutdown':'خاموشی امن','Crash Recovery':'بازیابی پس از توقف ناگهانی','Data Integrity':'تمامیت داده','URL Validation':'اعتبارسنجی نشانی','Redirect Validation':'اعتبارسنجی تغییرمسیر','Private IP Protection':'حفاظت نشانی خصوصی','DNS Rebinding':'بازاتصال نام دامنه','Secret Management':'مدیریت راز','Credential Protection':'حفاظت اعتبارنامه','Log Redaction':'پوشاندن دادهٔ حساس در رخداد','Dependency Security':'امنیت وابستگی','Supply Chain Security':'امنیت زنجیرهٔ تأمین','Browser Isolation':'جداسازی مرورگر','Input Validation':'اعتبارسنجی ورودی','Data Retention':'مدت نگهداری داده','Privacy':'حریم خصوصی','Secure Configuration':'پیکربندی امن','Metrics':'سنجه‌ها','Tracing':'ردیابی اجرا','Monitoring':'پایش','Alerting':'هشداردهی','Deployment':'استقرار','Environment Management':'مدیریت محیط','Configuration Management':'مدیریت پیکربندی','Resource Limits':'سقف منابع','CPU Profiling':'تحلیل مصرف پردازنده','Memory Profiling':'تحلیل مصرف حافظه','Performance Testing':'آزمون کارایی','Capacity Planning':'برنامه‌ریزی ظرفیت','Queue Monitoring':'پایش صف','Worker Management':'مدیریت کارگر','Backup':'پشتیبان‌گیری','Operational Documentation':'مستندات عملیات','Worker Architecture':'معماری کارگر','Job Queue':'صف کار','Distributed Coordination':'هماهنگی توزیع‌شده','Distributed Locking':'قفل توزیع‌شده','Lease':'اجارهٔ زمانی','Idempotent Effects':'اثرات تکرار بی‌اثر','At-least-once Processing':'پردازش حداقل یک‌بار','Duplicate Processing':'پردازش تکراری','Checkpoint':'نقطهٔ ادامه','State Recovery':'بازیابی وضعیت','Retry Across Workers':'تلاش مجدد بین کارگرها','Dead Letter Queue':'صف کارهای شکست‌خورده','Failure Domains':'دامنه‌های خرابی','Horizontal Scaling':'مقیاس‌پذیری افقی',
}));
function persianTitle(topic, fallback) {
  let result = topic.replaceAll('`','');
  for (const [en, fa] of [...translation].sort((a,b) => b[0].length - a[0].length)) result = result.replaceAll(en, fa);
  return /[\u0600-\u06ff]/.test(result) ? result : `${fallback} — ${topic}`;
}
function englishTitle(topic, fallback) {
  const translated = {
    'تشخیص منبع داده':'Data Source Detection','بررسی ساختار HTML':'HTML Structure Inspection','انتخاب Selector':'Selector Selection',
    'استخراج متن و Attribute':'Text and Attribute Extraction','پردازش جدول':'Table Extraction','استخراج لینک':'Link Extraction',
    'پردازش فرم':'Form Processing','داده‌های تو در تو':'Nested Data','صفحات چندبخشی':'Multi-section Pages',
    'HTML ناقص':'Incomplete HTML','HTML نامعتبر':'Invalid HTML','تشخیص داده ناقص':'Missing Data Detection',
    'تشخیص داده متناقض':'Conflicting Data Detection','مدیریت تغییر ساختار صفحه':'Page Structure Drift',
    'درخواست و پاسخ':'Request and Response','Cookie Management در محدوده مجاز':'Authorized Cookie Management',
    'مدیریت منابع':'Resource Management','معماری ماژولار':'Modular Architecture','نصب و معماری Playwright':'Playwright Installation and Architecture',
    'Authentication مجاز':'Authorized Authentication','مدیریت حافظه و منابع':'Memory and Resource Management',
    'اجرای Headless و Headed':'Headless and Headed Execution','مدیریت شکست مرورگر':'Browser Failure Recovery',
    'معماری Crawlee':'Crawlee Architecture','Adaptive Crawling در صورت کاربرد':'Adaptive Crawling when Appropriate',
    'استخراج فایل‌های PDF':'PDF Extraction','استخراج داده از اسناد Office در محدوده مجاز':'Authorized Office Document Extraction',
    'پردازش XML':'XML Processing','پردازش RSS و Atom':'RSS and Atom Processing','پردازش JSON':'JSON Processing',
    'استخراج تصاویر و متادیتا':'Images and Metadata Extraction','پردازش صفحات چندزبانه':'Multilingual Pages',
    'Unicode و مشکلات متن':'Unicode and Text Issues','تاریخ، منطقه زمانی و قالب‌بندی':'Dates Time Zones and Formatting',
    'داده‌های ناقص و متناقض':'Incomplete and Conflicting Data','منابع داده با ساختار متغیر':'Variable-Structure Sources',
    'تشخیص تغییرات ساختاری':'Structural Change Detection','استخراج افزایشی':'Incremental Extraction',
    'تشخیص تغییر محتوا':'Content Change Detection','مدیریت منابع محدود':'Limited Resource Management',
    'ذخیره‌سازی و آرشیو':'Storage and Archiving','کیفیت و اعتبار داده':'Data Quality and Validity',
    'مستندسازی و قابلیت نگهداری':'Documentation and Maintainability','آشنایی کاربردی با HTTP/3':'Practical HTTP/3 Introduction',
    'Authentication در محدوده مجاز':'Authorized Authentication','APIهای وب':'Web APIs',
    'REST و سایر الگوهای رایج API':'REST and Common API Patterns','XPath در حد کاربرد':'Practical XPath',
    'Event Loop در Node.js':'Node.js Event Loop','معماری Node.js':'Node.js Architecture',
    'npm و ابزارهای مرتبط':'npm and Related Tools','Memory و CPU Profiling':'Memory and CPU Profiling',
    'محدودسازی هم‌زمانی':'Bounded Concurrency','مدیریت عملیات طولانی':'Long-running Operations',
    'رفتارهای مهم زبان در زمان اجرا':'Important Runtime Language Behaviors','Syntax و ساختار زبان':'Syntax and Language Structure',
    'تفاوت Type Safety و Runtime Safety':'Type Safety versus Runtime Safety','Snapshot Testing در موارد مناسب':'Appropriate Snapshot Testing',
    'Exactly-Once Claims و محدودیت‌های آن':'Exactly-once Claims and Their Limits','مجوز دسترسی':'Access Authorization',
    'شرایط استفاده سرویس':'Terms of Service','حریم خصوصی':'Privacy','مالکیت محتوا':'Content Ownership',
    'حفاظت از داده':'Data Protection','سیاست نگهداری و حذف داده':'Data Retention and Deletion',
    'محدودیت نرخ درخواست':'Request Rate Limits','استفاده مجاز از API':'Authorized API Use',
    'Web Scraping چیست؟':'What Is Web Scraping','تفاوت Scraping، Crawling، Indexing و Data Extraction':'Scraping Crawling Indexing and Data Extraction',
    'کاربردهای واقعی':'Practical Use Cases','محدودیت‌های فنی و حقوقی':'Technical and Legal Limits',
    'معماری کلی سیستم استخراج':'Extraction System Architecture','انواع منابع داده':'Data Source Types',
    'انتخاب روش مناسب':'Extraction Strategy Selection','چرخه عمر یک پروژه استخراج داده':'Extraction Project Lifecycle',
    'تفاوت اسکریپت آزمایشی و سامانه Production':'Prototype versus Production System','مسئولیت دسترسی و حفاظت از داده':'Access Responsibility and Data Protection',
    'کارگاه فایل، ترمینال و اجرای برنامه':'Files Terminal and Program Execution','پروژهٔ دیده‌نشده و دفاع معماری':'Unseen Project and Architecture Defense',
  };
  if (translated[topic]) return translated[topic];
  if (!/[\u0600-\u06ff]/.test(topic)) return topic.replaceAll('`','');
  const tokens = topic.replaceAll(' و ',' and ').replaceAll('`','').replace(/[^A-Za-z0-9/(). -]/g,'').replace(/\s+/g,' ').trim();
  return /[A-Za-z0-9]/.test(tokens.replace(/\band\b/gi, '')) ? tokens : fallback;
}
// These remain assessment plans; task selection does not certify atomic content completeness.
const analysisUnits = new Set([
  'orientation','rights','async-budget','async-cancel','ts-toolchain','node-runtime','node-workers',
  'node-lifecycle','browser-render','browser-origin','browser-state','http-capacity','http-policy',
  'http-tests','pw-storage','pw-debug','data-export-basic',
]);
const architectureUnits = new Set([
  'orientation','ts-toolchain','node-runtime','node-workers','browser-render','crawlee-core',
  'crawlee-tools','frontier-scope','frontier-schedule','data-model','data-storage','data-pipeline',
  'distributed-lease','distributed-guarantees','capstone',
]);
const codeReadingUnits = new Set(['js-values','js-runtime','async-order']);
const transferUnits = new Set(['http-versions','cheerio-structure','http-pages','documents-text','documents-change']);
function assessmentType(key, phase, mastery) {
  if (architectureUnits.has(key) || mastery === 'L5') return 'architecture';
  if (key.startsWith('security-') || ['rights','browser-origin','pw-storage','data-export-basic'].includes(key)) return 'security';
  if (codeReadingUnits.has(key)) return 'code-reading';
  if (transferUnits.has(key)) return 'transfer';
  if (phase === 9 || key === 'browser-replay') return 'browser';
  if (phase === 0) return 'conceptual';
  return mastery === 'L4' ? 'debugging' : 'implementation';
}
const foundationPlans = {
  'js-control-flow': {
    teachingPlan:['شرط boolean و تفاوت شاخه‌های if/else و switch','اجرای for و while و شرط پایان و به‌روزرسانی شمارنده','trace اجرای break و continue و مرز بلوک','نمونهٔ همگام با صفر ورودی و سقف مشخص','اصلاح off-by-one و حلقهٔ بدون پیشرفت','پیاده‌سازی مستقل روی ورودی تازه و گزارش علت توقف'],
    criteria:[
      'مسیر if/else و switch و مقدار شمارنده در trace پیش از اجرا با خروجی مشاهده‌شده برای ورودی صفر، معتبر و نامعتبر تطبیق دارد.',
      'حلقه‌های for و while هر دو در صفر و یک و مرز سقف خروجی دقیق دارند؛ break پایان پردازش و continue رد همان مورد را با شواهد جدا نشان می‌دهد.',
      'خطای off-by-one و شرط بدون پیشرفت با توضیح علت اصلاح می‌شوند؛ ورودی تازه با شمار تکرار محدود و دلیل توقف ثبت می‌شود.',
    ],
    inputSpec:'fixture همگام محلی شامل شمار درخواست صفر/یک/بیش از سقف و مقدار نامعتبر؛ fixture مستقل مقادیر و سقف تازه دارد و از async، تابع سفارشی یا Set/Map استفاده نمی‌کند.',
    expectedArtifact:'کد مستقل، جدول trace شاخه/شمارنده پیش از اجرا، خروجی دقیق و تعداد تکرار، نسخهٔ خراب و اصلاح‌شدهٔ off-by-one/عدم پیشرفت، فرمان و نسخه و timestamp اجرا؛ artifact هنوز تولید نشده است.',
    rubric:[{criterion:'صحت شاخه‌ها و trace پیش‌بینی‌شده با شواهد اجرا',weight:30},{criterion:'خروجی دقیق for/while برای صفر و یک و مرز سقف',weight:30},{criterion:'کاربرد درست break/continue و اصلاح دو خطای پایان',weight:25},{criterion:'اجرای مستقل با ورودی تازه و دلیل توقف قابل بازبینی',weight:15}],
  },
  'js-collections': {
    teachingPlan:['انتخاب Array یا Set یا Map بر اساس نیاز عضویت و نگاشت','Set: has/add/delete و size و حذف تکرار کلید رشته‌ای','Map: get/set/has و تمایز صفر از کلید مفقود','for...of و ترتیب درج و هویت کلید object در برابر رشته','نمونهٔ seen-set همگام روی کلید opaque بدون URL policy','پیاده‌سازی مستقل شمارش و حذف و اجرای دوباره با state تازه'],
    criteria:[
      'Set هر کلید رشته‌ای تکراری را دقیقاً یک‌بار می‌پذیرد؛ has/add/delete و size و ترتیب درج با خروجی مورد انتظار برای ورودی خالی و تکراری تطبیق دارند.',
      'Map شمارش هر کلید را دقیق نگه می‌دارد و با has، کلید مفقود را از مقدار صفر جدا می‌کند؛ get/set و پیمایش for...of با جدول state ثبت می‌شوند.',
      'دو object هم‌شکل کلیدهای مجزا هستند ولی دو رشتهٔ برابر یک کلیدند؛ انتخاب کلید دفاع و اجرای مستقل با state تازه و ورودی دیده‌نشده بازتولید می‌شود.',
    ],
    inputSpec:'fixture محلی کلیدهای opaque شامل رشتهٔ تکراری، مقدار صفر در Map، کلید مفقود و دو object هم‌شکل با reference متفاوت؛ ورودی مستقل ترتیب و تکرار تازه دارد و URL canonicalization را فرض نمی‌کند.',
    expectedArtifact:'کد مستقل Set/Map، جدول state و ترتیب پس از add/set/delete، خروجی دقیق dedup و شمارش، counterexample هویت object، اجرای دوم با state تازه، فرمان و نسخه و timestamp اجرا؛ artifact هنوز تولید نشده است.',
    rubric:[{criterion:'عضویت و حذف تکرار Set با size و ترتیب درست',weight:30},{criterion:'شمارش Map و تمایز صفر از نبود کلید',weight:30},{criterion:'هویت object و برابری رشته با counterexample قابل اجرا',weight:20},{criterion:'پیمایش و اجرای مستقل ورودی تازه با state مجزا',weight:20}],
  },
};
const assessmentCases = await loadAssessmentCases();
const orderedTeachingNotes = {
  'ts-generics':['ترتیب آموزش: Generics (392) سپس Constraints (393)، سپس Conditional Types (394) و Mapped Types (395)، و پس از آن کاربرد Utility Types (396).'],
  'ts-boundary':['پس از guards و narrowing، overload و امضای implementation را بسازید؛ سپس unknown/any و never و readonly (403) را با alias mutable و مرز runtime مقایسه کنید.'],
  'ts-toolchain':['پس از مبانی package/compiler و مدل نوع، Module System و Declaration Files را معرفی کنید؛ Compiler Configuration (406) مقدم بر Strict Mode (407) و سپس Type-level Design (408) است.'],
};
// Mission 1285–1299. These are teaching plans, not records of delivered steps.
const manualNotes = new Map([['orientation',foundationTeachingNotes],['rights',rightsTeachingNotes]]);
function teachingSequence(key,fa,task) {
  const manual=manualNotes.has(key);
  const focus=foundationPlans[key]?.teachingPlan ?? orderedTeachingNotes[key];
  return {
    teachingPlan:[
      `فهم مفهوم: مسئلهٔ «${fa}» و مرز آن را توضیح دهید؛ اگر تشخیص اولیه ناکافی بود توقف، آموزش پیش‌نیاز و بررسی مجدد لازم است.`,
      manual ? 'مشاهده رفتار: تغییر یک شاهد و اثر آن را بر تصمیم مدرس در کارت حل‌شده دنبال کنید.' : 'مشاهده رفتار: ورودی محلی و خروجی نمونهٔ راهنما را پیش‌بینی و با مشاهده مقایسه کنید.',
      manual ? 'اجرای مثال: یک نمونهٔ کوچک را با جدول روی کاغذ و بازخورد مدرس حل کنید.' : 'اجرای مثال: نمونهٔ کوچک مجاز را با راهنمای مدرس بازتولید و شرایط و نتیجه را ثبت کنید.',
      manual ? 'تحلیل تصمیم: چون هنوز برنامه‌نویسی تدریس نشده، به‌جای تحلیل کد هر سطر تصمیم را تا شاهد و قاعده دنبال کنید.' : 'تحلیل کد: مسیر ورودی تا نتیجه را در نمونه دنبال کنید؛ در مسئلهٔ بدون کد، دلیل عدم کاربرد و تحلیل گام‌های تصمیم جایگزین شود.',
      manual ? 'مشاهده شکست: تصمیم غلط را با کارت منفی مقایسه کنید و ناسازگاری را نشان دهید.' : 'مشاهده شکست: یک ورودی مرزی یا خرابی کنترل‌شده را با خروجی سالم مقایسه کنید.',
      'تشخیص خطا: نخستین گام ناسازگار را تعیین و علت را با شاهد از نشانه جدا کنید.',
      'اصلاح: تغییر پیشنهادی را روی نمونهٔ شکست و نمونهٔ سالم بررسی و محدودیت باقی‌مانده را ثبت کنید.',
      `تمرین مستقل: بدون راهنمای گام‌به‌گام و طبق قرارداد جداگانهٔ هر مفهوم کار کنید. مسئلهٔ تلفیقی: ${task}`,
      'انتقال دانش به مسئله جدید: با تغییر ساختار ورودی یا قید، انتخاب را بازبینی و با شاهد دفاع کنید؛ ارزیابی از نمونهٔ راهنما جداست.',
    ],
    ...(focus ? {teachingFocus:focus} : {}),
    ...(manual ? {manualTeaching:manualNotes.get(key)} : {}),
  };
}
const concepts = [], lessons = [], exercises = [], assessments = [], relations = [], scope = [];
const unitConcepts = new Map();
const orientationToRights = [
  ['C-orientation-322','C-rights-807','بدون تفکیک امکان مشاهده از اجازهٔ استفاده، خطای «صفحه باز است» در جدول G1 تا G3 تشخیص داده نمی‌شود؛ اعتبار صادرکننده و ابطال در 807 افزوده می‌شوند.'],
  ['C-orientation-322','C-rights-812','برای رد ادعای تکثیر از روی دسترسی فنی، باید امکان خواندن را مستقل از اجازهٔ عمل بسنجیم؛ حدود تعداد نسخه و مخاطب از خود بندهای C1 تا C3 به دست می‌آید.'],
  ['C-orientation-328','C-rights-810','بدون تشخیص خطر پیوند فیلدهای ظاهراً بی‌خطر و سنجش ضرورت نسبت به هدف، حذف نام به‌اشتباه برای انتشار ترکیب زمان و محل کافی دانسته می‌شود.'],
  ['C-orientation-328','C-rights-813','اصلاح دسترسی analyst به رکورد خام مستلزم تطبیق نقش با فیلد مجاز است؛ بدون آن نمی‌توان افشای همان فیلد را در خروجی و نسخهٔ پشتیبان ردگیری کرد.'],
  ['C-orientation-328','C-rights-814','بدون فهرست نسخه‌های تحت مسئولیت و زمان مجاز هرکدام، حذف رکورد اصلی به‌اشتباه پایان حذف تلقی می‌شود و شکست export در روز چهارم دیده نمی‌شود.'],
];
const skillMaps = await loadPrerequisiteMaps();
for (const key of Object.keys(extensionPlans)) {
  if (!units.some(([unitKey]) => unitKey === key)) throw new Error(`Unused extension plan: ${key}`);
}
for (const [key,phase,fa,en,start,end,deps,task] of units) {
  const topics = start ? lines.flatMap((line,index) => index + 1 >= start && index + 1 <= end && line.startsWith('- ') ? [{ topic:line.slice(2).replace(/\.$/,''), sourceLine:index+1 }] : [])
    : [{topic:fa,sourceLine:null}];
  if (!topics.length) throw new Error(`No source topics for ${key}`);
  const lessonId = `L-${key}`;
  const teachingOrder = manualNotes.get(key)?.teachingOrder;
  if (teachingOrder) {
    if (teachingOrder.length !== topics.length || topics.some(({sourceLine}) => !teachingOrder.includes(sourceLine))) {
      throw new Error(`Incomplete teaching order: ${key}`);
    }
    topics.sort((first,second) => teachingOrder.indexOf(first.sourceLine) - teachingOrder.indexOf(second.sourceLine));
  }
  const ids = topics.map(({sourceLine},i) => `C-${key}-${sourceLine ?? String(i+1).padStart(2,'0')}`);
  const extension = extensionPlans[key];
  const definitions = extension
    ? Object.entries(extension.requires).map(([from,reason]) => ({ from, to:ids, reason }))
    : key==='orientation' ? [] : key==='rights'
      ? orientationToRights.map(([from,to,reason])=>({ from, to:[to], reason }))
      : skillMaps.get(key);
  const preparation = resolvePreparation(key, deps, ids, unitConcepts, definitions);
  if (definitions === skillMaps.get(key)) skillMaps.delete(key);
  relations.push(...preparation.relations);
  unitConcepts.set(key,ids);
  const level = phase >= 10 || analysisUnits.has(key) || architectureUnits.has(key) ? 'L4' : 'L3';
  const foundationPlan = foundationPlans[key];
  const mastery = ['distributed-guarantees','capstone'].includes(key) ? 'L5' : level;
  lessons.push({id:lessonId,titleFa:fa,titleEn:en,phase,conceptIds:ids,prerequisiteLessonIds:preparation.hard,recommendedLessonIds:preparation.recommended,
    exerciseId:`E-${ids[0].slice(2)}`,assessmentId:`A-${ids[0].slice(2)}`,masteryCriteria:task,status:'planned',
    learningQuestion:manualNotes.has(key) ? `در مسئلهٔ «${fa}» از روی کارت‌های ساختگی چه تصمیمی می‌توان گرفت و کجا باید توقف کرد؟` : `چگونه ${fa} را در یک منبع مجاز و دیده‌نشده تحلیل و اجرا کنیم؟`,
    ...teachingSequence(key,fa,task),
    sourceLines:start ? [start,end] : [], entryRationale:preparation.entryRationale});
  topics.forEach(({topic,sourceLine},i) => {
    const id=ids[i], exerciseId=`E-${id.slice(2)}`, assessmentId=`A-${id.slice(2)}`;
    const titleFa=persianTitle(topic,fa);
    const titleEn=englishTitle(topic,en);
    const prerequisites=preparation.relations.filter((relation)=>relation.type==='hard-prerequisite' && relation.to===id).map((relation)=>relation.from);
    const card=assessmentCases.get(id);
    if(!card) throw new Error(`Missing assessment case: ${id}`);
    const specialist=extension ? extensionContract(extension, task) : foundationTopicContracts.get(sourceLine) ?? rightsTopicContracts.get(sourceLine) ?? operationalTopicContracts.get(sourceLine) ?? topicContracts.get(sourceLine);
    if(manualNotes.has(key) && (!specialist || !manualNotes.get(key).topicPreparation[sourceLine])) throw new Error(`Missing manual contract or preparation: ${id}`);
    const topicContract=specialist ?? caseContract(card,foundationPlan,task);
    const type=topicContract.assessmentType ?? assessmentType(key,phase,mastery);
    const {taskSpec,masteryCriteria:criteria,inputSpec,expectedArtifact,rubric,criticalFailures}=topicContract;
    concepts.push({id,titleFa,titleEn,scope:`این ورودی صرفاً طرح آموزش «${topic}» در محدودهٔ «${fa}» است. تکلیف ارزیابی: ${taskSpec}`,
      lessonId,prerequisites:[...prerequisites],depth:mastery==='L3'?'standard':'advanced',assessmentId,masteryLevel:mastery,exerciseId,projectIds:[],sourceIds:sourceIds(key),status:'planned',
      sourceLine,sourceTopic:topic,masteryCriteria:criteria,plannedArtifact:topicContract.plannedArtifact ?? `artifacts/${assessmentId}/`});
    exercises.push({id:exerciseId,title:`تمرین مستقل: ${titleFa}`,conceptId:id,acceptanceCriteria:topicContract.acceptanceCriteria ?? criteria,status:'planned',inputSpec,expectedArtifact});
    assessments.push({id:assessmentId,title:`ارزیابی ${type}: ${titleFa}`,conceptId:id,type,
      targetLevel:mastery,version:'1.0.0',reviewStatus:'planned',taskSpec,
      rubric,criticalFailures,practiceCase:caseReference(card),
      ...(topicContract?.sourceSection ? {sourceSection:topicContract.sourceSection} : {}),
      ...(manualNotes.has(key) ? {assessmentMode:'manual-only',localExecutionRequired:false} : {}),
      evidenceContract:{selfReport:'separate',localExecution:'command/env/version/output/timestamp',independentReview:'not-performed',identityGuarantee:false}});
    if(sourceLine) scope.push({sourceLine,sourceTopic:topic,conceptId:id,lessonId,exerciseId,assessmentId,status:'planned'});
  });
}
verifyAssessmentCases(assessmentCases, assessments);
if (skillMaps.size) throw Error(`Unused prerequisite maps: ${[...skillMaps.keys()].join(', ')}`);
const intraLessonPrerequisites = [
  ['C-orientation-319','C-orientation-320','برای برچسب‌گذاری دوگانهٔ کارت عنوان وب باید انتخاب و تبدیل فیلد را از صرف دریافت تشخیص داد؛ وگرنه کارت دانلود نیز استخراج شمرده می‌شود.'],
  ['C-orientation-322','C-orientation-325','تا کفایت فنی و اجازه جدا نشوند نمی‌توان روش کامل اما فاقد مجوز را پیش از مقایسهٔ هزینه حذف کرد.'],
  ['C-orientation-324','C-orientation-325','انتخاب میان دریافت مستقیم و نمایش تعاملی در دو کاتالوگ هم‌ظاهر به تشخیص حضور قیمت در نمای اولیه یا پس از کنش وابسته است.'],
  ['C-orientation-321','C-orientation-326','بدون تطبیق زمان و واحد داده با نیاز مصرف‌کننده نمی‌توان هنگام تغییر گزارش هفتگی به تحلیل تاریخی تعیین کرد کدام قرارداد و آزمون باید بازنگری شود.'],
  ['C-orientation-323','C-orientation-327','در اجرای دوم، تشخیص دریافت کامل و ذخیرهٔ ناقص به تفکیک شاهد موفقیت هر مرحله نیاز دارد؛ بدون آن تصمیم انتشار یا توقف قابل دفاع نیست.'],
  ['C-orientation-322','C-orientation-328','پیش از تصمیم جمع‌آوری ایمیلِ قابل مشاهده، باید دسترس‌پذیری را از مجوز هدف و فیلد جدا کرد؛ وگرنه ماتریس عدم جمع‌آوری نقض می‌شود.'],
  ['C-rights-807','C-rights-808','بدون تعیین حدود مجوز G نمی‌توان اشتراک آن را با بند نسخهٔ مؤثر سنجید؛ اجازهٔ مشروط بازنشر در نسخهٔ اول به‌تنهایی کافی نیست.'],
  ['C-rights-807','C-rights-809','ستون مجوزِ مستقل از REP به احراز اختیار، مدت و مسیر مجاز نیاز دارد؛ از قاعدهٔ برنده نمی‌توان این ستون را پر کرد.'],
  ['C-rights-807','C-rights-811','در زنجیرهٔ واگذاری تصویر ثالث، بدون احراز اختیار صادرکننده و حدود آن، اجازهٔ میزبانی H به‌اشتباه اختیار واگذاری تصویر تلقی می‌شود.'],
  ['C-rights-807','C-rights-816','برای رد export با وجود scope کافی و رد کارت منقضی، اعتبار و حدود مجوز مستقل حساب لازم است؛ جدول مقصد و عمل به‌تنهایی آن را نشان نمی‌دهد.'],
  ['C-ts-generics-392','C-ts-generics-393','بدون حفظ رابطهٔ نوع ورودی/خروجی با T در generic ساده، مقایسهٔ تابع constrained با پارامتر ثابت و حفظ property اضافهٔ T قابل انجام نیست.'],
  ['C-ts-generics-393','C-ts-generics-394','تکلیف نوع شرطی قابلیت انتساب به قرارداد ساختاری id:string را می‌آزماید؛ معنای extends و محدودیت ساختاری باید پیش‌تر از constraint آموزش داده شود.'],
  ['C-ts-boundary-398','C-ts-boundary-402','assertNever در default یک switch بر union برچسب‌دار قرار می‌گیرد؛ تشخیص variant و payload و افزودن case پیش‌نیاز تحلیل عدم پوشش است.'],
  ['C-ts-boundary-401','C-ts-boundary-402','برای یافتن شاخهٔ جاافتاده بین یک مقدار ناشناخته و یک حالت ناممکن فرق بگذار. بدون این تفاوت ممکن است انتساب مستقیم unknown به never را نشانهٔ پوشش کامل بدانی.'],
  ['C-ts-toolchain-406','C-ts-toolchain-407','تکلیف Strict Mode تغییر گزینه‌های compiler در پروژهٔ پیکربندی‌شدهٔ 406 و تفکیک diagnostic از emit را می‌خواهد؛ بدون فهم محل/اثر تنظیم، مقایسهٔ گزینه‌ها قابل تفسیر نیست.'],
];
const conceptById=new Map(concepts.map((concept)=>[concept.id,concept]));
for(const [from,to,rationale] of intraLessonPrerequisites) {
  const source=conceptById.get(from), target=conceptById.get(to);
  if(!source || !target || source.lessonId!==target.lessonId || concepts.indexOf(source)>=concepts.indexOf(target)) throw new Error(`Invalid explicit prerequisite ${from} -> ${to}`);
  if(target.prerequisites.includes(from)) throw new Error(`Duplicate explicit prerequisite ${from} -> ${to}`);
  target.prerequisites.push(from);
  relations.push({from,to,type:'hard-prerequisite',rationale});
}
const applicationMap = projectApplications(JSON.parse(await readFile(resolve(root,'content/project-applications.json'),'utf8')),projectPlans);
const projects=projectPlans.map(([id,title,en,plannedKeys,problem,failure,extensions=[]])=>{
  const keys=[...plannedKeys,...extensions];
  if(new Set(keys).size!==keys.length) throw Error(`Repeated project application: ${id}`);
  const conceptIds=keys.flatMap((key)=>{
    if(!unitConcepts.has(key)) throw new Error(`Unknown project lesson ${key}`);
    return unitConcepts.get(key);
  });
  for(const concept of concepts) if(conceptIds.includes(concept.id)) concept.projectIds.push(id);
  return {id,title:`${title} (${en})`,level:['P-C','P-E'].includes(id)?'L5':(id.startsWith('P-0') && Number(id.slice(2))<=8)?'L3':'L4',conceptIds,status:'planned',problemStatement:problem,
    requirements:[problem,'ورودی فقط آزمایشگاه محلی یا منبع دارای مجوز صریح؛ خروجی با schema نسخه‌دار','ثبت provenance، خطا و روش اجرا'],
    architecture:id==='P-C'?'صف → lease/fencing → Worker → اثر idempotent → checkpoint/DLQ':'ورودی مجاز → دریافت/بارگذاری → استخراج → اعتبارسنجی → ذخیره/گزارش',
    dataFlow:`${problem}؛ جریان raw تا دادهٔ معتبر و artifact شکست جدا ثبت می‌شود.`,
    folderStructure:[`projects/${id}/src`,`projects/${id}/tests`,`projects/${id}/fixtures`,`projects/${id}/docs`],
    acceptanceCriteria:[failure,'خروجی fixture با قرارداد مورد انتظار تطبیق دارد؛ خطای داده از موفقیت فنی جداست','اجرای مستقل با فرمان و نسخه و گزارش پذیرش قابل بازتولید است'],
    testMatrix:[{kind:'success',scenario:problem},{kind:'failure',scenario:failure},{kind:'transfer',scenario:'یک fixture تازه با تغییر مؤثر در قرارداد'}].map((row)=>`${row.kind}: ${row.scenario}`),
    failureScenarios:[failure,'قطع عملیات در مرز stage و اجرای دوباره با ورودی ثابت'],
    securityRequirements:['مجوز، scope و retention مستند است','secret، credential و محتوای حساس در log قرار نمی‌گیرد','ورودی و مسیر فایل با سقف منابع بررسی می‌شود'],
    performanceTargets:['ابتدا baseline محلی با حجم داده/محیط/تکرار ثبت شود؛ تضمین عددی عمومی نداریم','throughput، latency، RSS و نسبت موفقیت/کامل‌بودن با مخرج و boundary مشخص؛ هدف بعد از baseline تعیین می‌شود'],
    recoveryCriteria:[failure,'مرز atomicity و replay و checkpoint با آزمون قطع stage توضیح داده شود؛ اگر checkpoint کاربرد ندارد اجرای مجدد از fixture مستند شود'],
    documentationPlan:['problem/requirements','ADR و گزینه‌های ردشده','data flow و schema','test/failure/security/performance evidence','runbook و maintenance','ارزیابی مهارت مستقل'],
    applications:applicationMap.get(id),starterLessonIds:plannedKeys.map((key)=>`L-${key}`),
    prerequisiteLessonIds:keys.map((key)=>`L-${key}`),instructionStages:['نیازمندی و طراحی','ساخت مرحله‌ای با تحلیل کد','تزریق شکست و debug','آزمون و بازبینی','اندازه‌گیری و دفاع'],en};
});
// Missing project teaching paths are defects; do not silently attach them to P-E.
for(const concept of concepts) {
  if(!concept.projectIds.length) throw new Error(`No explicit project application for ${concept.id}`);
}
for (const project of projects) {
  for (const application of project.applications) {
    for (const from of unitConcepts.get(application.lessonId.slice(2))) {
      relations.push({from,to:project.id,type:'applied-in',rationale:application.task});
    }
  }
}
// Related/advanced relations are deliberately not entrance locks.
relations.push({from:unitConcepts.get('pw-debug')[0],to:unitConcepts.get('frontier-recovery')[0],type:'advanced-dependency',rationale:'بودجهٔ مرورگر در راهبرد پیشرفتهٔ frontier اثر دارد؛ برای استخراج HTTP پایه الزام نیست.'});
relations.push({from:unitConcepts.get('documents-text')[0],to:unitConcepts.get('http-representation')[0],type:'related',rationale:'متن decode شدهٔ HTTP ورودی مسائل Unicode است؛ این پیوند معکوس، پیش‌نیاز سخت نیست.'});
relations.push({from:unitConcepts.get('http-tests')[0],to:unitConcepts.get('pw-lifecycle')[0],type:'recommended-prerequisite',rationale:'تجربهٔ HTTP مستقل برای انتخاب browser مفید است؛ مدل browser و async پیش‌نیازهای قطعی‌اند.'});
relations.push({from:unitConcepts.get('http-versions')[0],to:unitConcepts.get('http-capacity')[0],type:'related',rationale:'مقایسهٔ HTTP/2 و HTTP/3 به تحلیل اتصال کمک می‌کند؛ پیش‌نیاز سخت request/response یا مسیر استخراج پایه نیست.'});
const expectedLines=lines.flatMap((line,i)=>((i+1>=319&&i+1<=762)||(i+1>=776&&i+1<=793)||(i+1>=807&&i+1<=816))&&line.startsWith('- ')?[i+1]:[]);
const coveredLines=new Set(scope.map((row)=>row.sourceLine));
const missing=expectedLines.filter((line)=>!coveredLines.has(line));
if(missing.length) throw new Error(`Unmapped curriculum source bullet lines: ${missing.join(',')}`);
const bindings = scope.map((row) => ({ requirementId:`SRC-L${String(row.sourceLine).padStart(4,'0')}`,
  sourceLine:row.sourceLine, conceptId:row.conceptId, lessonId:row.lessonId, exerciseId:row.exerciseId,
  assessmentId:row.assessmentId, projectIds:conceptById.get(row.conceptId).projectIds,
  masteryLevel:conceptById.get(row.conceptId).masteryLevel, acceptanceCriteria:conceptById.get(row.conceptId).masteryCriteria,
  plannedArtifact:conceptById.get(row.conceptId).plannedArtifact, status:'planned', acceptanceEvidence:[] }));
const esc=(text)=>String(text).replaceAll('|','\\|').replaceAll('\n',' ');
const table=(headers,rows)=>`| ${headers.join(' | ')} |\n| ${headers.map(()=> '---').join(' | ')} |\n${rows.map((row)=>`| ${row.map(esc).join(' | ')} |`).join('\n')}\n`;
await mkdir(resolve(directory,'data'),{recursive:true});
const jsonFiles={concepts:{concepts},'concept-relations':{relations},lessons:{lessons},exercises:{exercises},assessments:{assessments},projects:{projects},sources:{sources},
  'scope-coverage':{sourceHash:expectedHash,expectedTopicLines:expectedLines,unmappedTopicLines:missing,coverage:scope},
  'requirement-teaching-bindings':{sourceHash:expectedHash,scope:'Exact named-topic source bullets mapped to planning records; implementation and semantic depth unverified.',bindings},
  'legacy-id-map':{notes:'Old coarse plans were replaced before content publication. These aliases preserve navigation intent, not equivalent mastery.',aliases:legacyUnits.map((keys,index)=>({oldId:`C-${String(index+1).padStart(3,'0')}`,oldLessonId:`L-${String(index+1).padStart(3,'0')}`,replacementLessonIds:keys.map((key)=>`L-${key}`),replacementConceptIds:keys.flatMap((key)=>unitConcepts.get(key))}))}};
for(const [name,data] of Object.entries(jsonFiles)) await writeFile(resolve(directory,'data',`${name}.json`),JSON.stringify({schemaVersion:1,...data},null,2)+'\n');
const preamble='این نمای تولیدشده از دادهٔ مرجع است. همهٔ ورودی‌ها برنامه‌ریزی‌شده‌اند؛ وجود این رکوردها به معنی درس نوشته‌شده، کد اجراشده یا mastery پذیرفته نیست. برای تولید مجدد: `node scripts/build-curriculum.mjs`.\n\n';
await writeFile(resolve(directory,'concept-registry.md'),'# رجیستری مفاهیم\n\n'+preamble+table(['شناسه','عنوان فارسی','عنوان انگلیسی','درس','عمق','سطح','منبع مأموریت'],concepts.map((c)=>[c.id,c.titleFa,c.titleEn,c.lessonId,c.depth,c.masteryLevel,c.sourceLine??'افزودهٔ آموزشی'])));
await writeFile(resolve(directory,'coverage-matrix.md'),'# ماتریس پوشش آموزشی\n\n'+preamble+table(['مفهوم','درس','پیش‌نیاز قطعی','تمرین','ارزیابی','پروژه','معیار پذیرش'],concepts.map((c)=>[c.id,c.lessonId,c.prerequisites.join(', '),c.exerciseId,c.assessmentId,c.projectIds.join(', '),c.masteryCriteria[1]])));
await writeFile(resolve(directory,'lesson-dependency-map.md'),'# نقشهٔ وابستگی درس‌ها\n\n'+preamble+'فاز موضوعی با ترتیب اجرا یکسان نیست: امنیت پایه و آزمون و persistence در مسیرهای زودتر معرفی می‌شوند؛ اسناد نیازمند امنیت ورودی در مسیر بعدی کامل می‌شوند. فقط prerequisiteLessonIds قفل قطعی‌اند.\n\n'+table(['درس','فاز','عنوان','پیش‌نیاز قطعی','مرور پیشنهادی','مسئلهٔ مهندسی'],lessons.map((l)=>[l.id,l.phase,l.titleFa,l.prerequisiteLessonIds.join(', '),l.recommendedLessonIds.join(', '),l.masteryCriteria])));
await writeFile(resolve(directory,'project-roadmap.md'),'# نقشه و قرارداد پروژه‌ها\n\n'+preamble+table(['شناسه','عنوان','درس آغازین','مسیر کامل کاربرد','مسئله','شکست تعیین‌کننده'],projects.map((p)=>[p.id,p.title,p.starterLessonIds.join(', '),p.prerequisiteLessonIds.join(', '),p.problemStatement,p.failureScenarios[0]]))+'\nقرارداد کامل ماشین‌خوان هر پروژه در `data/projects.json` شامل architecture/dataFlow/folders/acceptance/testMatrix/failure/security/performance/recovery/docs است. قبل از کدنویسی هر پروژه، قرارداد به مشخصات fixture و آزمون اجرایی تبدیل و بازبینی می‌شود. نمونه‌های محلی و راهنماهای فعلی در پوشهٔ projects هستند؛ اجرای نمونهٔ مرجع شاهد پذیرش تمام الزامات هر پروژه یا ارزیابی دانشجو نیست.\n\nتمرین‌های تغییر ورودی و معیار داوری زیر از نمونهٔ مرجع مستقل‌اند. درس‌های مسیر کامل برای این تغییرها هستند؛ برای شروع، درس‌های آغازین و پیش‌نیازهای همان‌ها را بخوانید.\n\n'+projects.map((project)=>`## ${project.id} — ${project.title}\n\n${project.applications.map((application)=>`- ${application.lessonId}: ${application.task}\n  - معیار: ${application.check}`).join('\n')}`).join('\n\n')+'\n');
console.log(JSON.stringify({concepts:concepts.length,lessons:lessons.length,exercises:exercises.length,assessments:assessments.length,projects:projects.length,relations:relations.length,sourceTopics:expectedLines.length,unmapped:missing.length},null,2));
