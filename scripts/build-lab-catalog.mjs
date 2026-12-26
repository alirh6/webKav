import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const out = resolve(root, 'docs/curriculum');
const rows = [
  ['HTML-001','HTML ساده','استخراج متن و attribute از سند ثابت','fixture/index.html با عنوان، لینک و data-id؛ parser محلی را اجرا کنید','رکورد typed با id/title/url و source location','بازگردانی فایل fixture و cursor به صفر'],
  ['HTML-002','HTML پیچیده','انتخاب selector پایدار در nesting و table','fixture/complex.html با جدول تو‌در‌تو، list و تکرار class؛ DOM را inspect کنید','جدول نرمال‌شده با header و row diagnostics','بازنشانی fixture به نسخهٔ اولیه'],
  ['PAGE-001','صفحات چندبخشی','حفظ context بخش و ترتیب سند','سه fragment محلی با section id و پیوند داخلی؛ به‌ترتیب merge کنید','خروجی مرتب با section provenance','پاک‌کردن output و بازگردانی سه fragment'],
  ['PAGE-002','Pagination','توقف امن offset و cursor','fixture/api-pages با next cursor، cursor تکراری و صفحهٔ خالی','رکوردهای یکتا و دلیل توقف','reset cursor و حذف checkpoint'],
  ['BROWSER-001','Dynamic Content','تشخیص داده‌ای که بعد از render ساخته می‌شود','صفحهٔ محلی با timer کنترل‌شده و API response؛ logical clock را جلو ببرید','رکورد پس از شرط آمادگی، بدون sleep ثابت','بازنشانی clock و page state'],
  ['BROWSER-002','Infinite Scroll','محدودکردن پیمایش بی‌پایان','صفحهٔ محلی batchهای قابل شمارش و sentinel؛ سقف batch تزریق کنید','تمام batchهای مجاز و دلیل توقف','بازنشانی batch index و scroll state'],
  ['BROWSER-003','Iframe','استخراج از frame با origin کنترل‌شده','صفحهٔ host و frame محلی؛ frame مورد نظر را صریح انتخاب کنید','رکورد frame همراه origin/frame id','پاک‌کردن context و بارگذاری host اولیه'],
  ['BROWSER-004','Shadow DOM','دسترسی به shadow root بدون selector شکننده','custom element محلی با open shadow root و slot','رکورد component و shadow path','تعریف دوبارهٔ custom element و پاک‌کردن DOM'],
  ['BROWSER-005','Browser Storage','جداسازی cookie و storage بین contextها','دو context با مقدارهای متفاوت cookie/local/session/IndexedDB','عدم نشت key/value بین contextها','بستن context و حذف profile موقت'],
  ['API-001','API Response','طبقه‌بندی response و body','سرور آزمایشگاهی responseهای JSON، text و content-type متناقض بدهد','classification شامل status/content-type/body validity','reset route sequence و server state'],
  ['API-002','JSON','اعتبارسنجی JSON بیرونی','payloadهای معتبر، null، فیلد مفقود و نوع اشتباه','رکورد معتبر یا خطای schema با path','بازگردانی payload fixture و error queue'],
  ['FILE-001','فایل Download','دانلود امن و کامل','endpoint محلی Content-Disposition و فایل ناقص کنترل‌شده','فایل با hash/size/type و artifact failure برای ناقص','حذف artifact و reset download counter'],
  ['TEXT-001','دادهٔ چندزبانه','حفظ raw و نرمال‌سازی جست‌وجو','fixture فارسی/انگلیسی/عربی با ی/ي، ک/ك، نیم‌فاصله و RTL','raw text + search key بدون تغییر id فنی','بازنشانی فایل و normalization profile'],
  ['HTML-003','HTML ناقص','تشخیص parser recovery و فیلد نامطمئن','tag بسته‌نشده، encoding ناقص و attribute بدون quote','رکورد با diagnostics و confidence، نه موفقیت خاموش','بازگردانی fixture malformed'],
  ['DATA-001','دادهٔ تکراری','تشخیص duplicate رکورد و URL','دو URL canonical یکسان و دو payload یکسان با timestamp متفاوت','یک رکورد canonical با provenance همهٔ ورودی‌ها','پاک‌کردن dedup index و output'],
  ['DATA-002','دادهٔ متناقض','قرنطینهٔ conflict به‌جای overwrite','دو مقدار قیمت/عنوان برای id یکسان در یک snapshot','conflict report و انتخاب policy قابل توضیح','reset conflict store'],
  ['DRIFT-001','تغییر ساختار صفحه','تشخیص drift با HTTP موفق','نسخهٔ fixture v1/v2 با تغییر selector و نرخ فیلد مفقود','drift event با نمونهٔ diff و توقف/ادامهٔ policy','انتخاب نسخهٔ baseline v1'],
  ['HTTP-001','Status Codeهای مختلف','تفکیک 2xx/3xx/4xx/5xx','routeهای محلی 200، 204، 301، 304، 404، 429، 500','classification و policy بدون retry کور','reset route counter'],
  ['HTTP-002','Redirect','اعتبارسنجی هر hop redirect','زنجیرهٔ redirect مجاز، خارج scope و loop محلی','final response فقط پس از بررسی هر hop','reset redirect graph'],
  ['FAULT-001','Timeout','مهلت درخواست و cleanup','route با delay بالاتر/پایین‌تر از deadline منطقی','timeout typed، cancel و نبود timer/resource باقی‌مانده','clock و delay schedule به مقدار اولیه'],
  ['FAULT-002','قطع اتصال','تشخیص network reset','سرور اتصال را پیش از body و وسط stream ببندد','network error با stage و امکان recovery policy','reset connection fault cursor'],
  ['FAULT-003','پاسخ کند','اندازه‌گیری latency بدون flaky sleep','delayهای deterministic با logical clock و p50/p95 محلی','latency report جدا از correctness result','reset clock samples'],
  ['FAULT-004','پاسخ ناقص','تشخیص body truncated/content-length mismatch','body کوتاه، NDJSON نیمه‌خط و download ناقص','partial response و عدم ذخیرهٔ رکورد نهایی','حذف partial artifact و reset stream'],
  ['FAULT-005','خطای قابل Retry','retry با backoff، jitter و سقف','سه پاسخ 503 سپس 200 با Retry-After کنترل‌شده','attempt log، delayها و موفقیت محدود','fault cursor و retry budget صفر'],
  ['FAULT-006','خطای غیرقابل Retry','جلوگیری از تکرار خطرناک','403، schema error و URL disallowed','یک شکست نهایی با دلیل و بدون retry','reset rejection queue'],
  ['SESSION-001','نشست منقضی‌شده','re-auth مجاز در محیط ساختگی','session token با expiry منطقی و endpoint refresh fixture','expired state جدا از credential invalid','پاک‌کردن storage state و reset logical clock'],
  ['PROCESS-001','توقف ناگهانی برنامه','checkpoint و crash recovery','terminate بعد از fetch یا قبل/بعد از commit با seed ثابت','recovery بدون دادهٔ ناقص و اثر تکراری','restore initial DB/queue/checkpoint'],
];
const labs = rows.map(([id,title,objective,method,expected,reset], index) => ({
  id, title, status:'planned', offline:true, internetRequired:false,
  description:`سناریوی کنترل‌شدهٔ ${title} برای اجرای محلی و تکرارپذیر.`,
  learningObjective:objective, method, expectedOutput:expected, resetMethod:reset,
  inputData:`fixtures/labs/${id.toLowerCase()}/input`, initialState:{fixtureVersion:'v1',queue:[],storedRecords:[],faultCursor:0},
  logicalClock:{mode:'manual',initialMs:0,advanceBy:['declared response delay','declared navigation/data-ready event']},
  seed:1700000000+index, faultSequence:id.startsWith('FAULT-') || id === 'PROCESS-001' || id === 'SESSION-001' ? [{atAttempt:1,action:title},{atAttempt:2,action:'policy decision or controlled recovery'}] : [], delayScheduleMs:[0,25,100,500],
  controlledParameters:['input data','logical clock','seed','fault order','response delay','connection interruption','initial state','reset'],
  correctnessAssertions:[expected,'نتیجهٔ correctness از سنجهٔ کارایی جدا گزارش شود'],
  performanceAssertions:['در صورت نیاز، throughput/latency/memory با محیط، حجم و تکرار ثبت شود؛ هیچ هدف عمومی بدون baseline اعلام نمی‌شود.'],
  plannedContract:`LAB/${id}/run`, plannedResetContract:`LAB/${id}/reset`,
  artifacts:[`artifacts/labs/${id}/result.json`,`artifacts/labs/${id}/events.ndjson`],
  sourceMissionLines:[834+index],
}));
const retryLab=labs.find((lab)=>lab.id==='FAULT-005');
Object.assign(retryLab,{
  description:'سناریوی برنامه‌ریزی‌شدهٔ retry: سه 503 با Retry-After برابر 1 ثانیه، سپس 200؛ سقف چهار attempt کل.',
  faultSequence:[
    {atAttempt:1,status:503,headers:{'retry-after':'1'}},
    {atAttempt:2,status:503,headers:{'retry-after':'1'}},
    {atAttempt:3,status:503,headers:{'retry-after':'1'}},
    {atAttempt:4,status:200,body:{id:'retry-fixture-1',value:'accepted'}},
  ],
  delayScheduleMs:[1000,1000,1000],
  retryPolicy:{maxAttempts:4,retryableStatuses:[503],retryAfterUnit:'seconds',retryAfterPolicy:'honor-server-delay',jitter:{mode:'disabled-for-this-oracle',reason:'Exact Retry-After delay; seeded jitter requires a separate backoff case.'}},
  expectedTrace:{attempts:[1,2,3,4],dispatchAtMs:[0,1000,2000,3000],statuses:[503,503,503,200],committedRecords:1,extraAttempts:0},
  correctnessAssertions:[
    'از clock اولیه صفر، dispatch دقیقاً در 0، 1000، 2000 و 3000 میلی‌ثانیه انجام شود؛ تأخیر انتقال در این fixture صفر است.',
    'سه پاسخ 503 retry شوند؛ پاسخ 200 فقط یک رکورد معتبر commit کند؛ مجموع attemptها چهار و retryها سه باشد.',
    'پس از موفقیت هیچ attempt پنجم، timer یا درخواست معلق باقی نماند.',
    'این oracle برنامه است؛ تا پیاده‌سازی harness و ثبت trace، موفقیت ادعا نمی‌شود.',
  ],
});
await mkdir(resolve(out,'data'),{recursive:true});
await writeFile(resolve(out,'data/lab-catalog.json'),JSON.stringify({schemaVersion:1,status:'planned',labs},null,2)+'\n');
const md=['# کاتالوگ آزمایشگاه مستقل','', 'این کاتالوگ قراردادهای برنامه‌ریزی‌شده است. هیچ route یا سناریویی تا زمان پیاده‌سازی harness و اجرای شواهد، قابل اجرا یا پذیرفته‌شده محسوب نمی‌شود. آزمون‌های صحت مستقل از اینترنت‌اند و performance جدا ثبت می‌شود.','', '| شناسه | سناریو | هدف | روش کنترل‌شده | خروجی مورد انتظار | reset |','|---|---|---|---|---|---|', ...labs.map(l=>`| ${l.id} | ${l.title} | ${l.learningObjective} | ${l.method} | ${l.expectedOutput} | ${l.resetMethod} |`)];
await writeFile(resolve(out,'lab-catalog.md'),md.join('\n')+'\n');
console.log(JSON.stringify({labs:labs.length,scenarios:rows.map((row)=>row[1])},null,2));
