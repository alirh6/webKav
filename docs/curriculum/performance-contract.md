# قرارداد اندازه‌گیری کارایی

این سند تعریف سنجه‌هاست، نه نتیجهٔ اندازه‌گیری. هنوز هیچ baseline برای Reader، آزمایشگاه یا پروژه‌های آموزشی اندازه‌گیری نشده و هدف عددی عمومی اعلام نمی‌شود. فشار فقط روی منابع محلی تحت کنترل پروژه مجاز است.

| سنجه | فرمول و صورت/مخرج | مرز اندازه‌گیری | ابزار پیشنهادی و محدودیت تفسیر |
|---|---|---|---|
| Throughput | تعداد رکورد پذیرفته و commit‌شده / ثانیهٔ بازه | آغاز اولین ورودی تا commit آخرین رکورد؛ retry جدا | performance.now و counter؛ موفقیت HTTP جای رکورد معتبر را نمی‌گیرد |
| Latency | زمان پایان − زمان شروع هر عملیات؛ نسبت نیست | dispatch تا validation و commit یا شکست طبقه‌بندی‌شده | performance.now و span؛ زمان صف باید جدا یا صریحاً داخل مرز باشد |
| p50/p95/p99 | مرتب‌سازی latency و انتخاب quantile با روش ثبت‌شده؛ صورت/مخرج برای این سنجه کاربرد ندارد | همان نمونه‌های latency، با شکست‌ها و نمونه‌های حذف‌شدهٔ اعلام‌شده | histogram/export خام؛ نمونهٔ کم یا warmup نامناسب tail را بی‌اعتبار می‌کند |
| Memory Usage | RSS، heapUsed و external به بایت؛ نسبت نیست | process اصلی و همهٔ browser/workerهای نام‌برده | process.memoryUsage، profiler و سنجهٔ OS؛ heapUsed برابر RSS نیست |
| CPU Usage | اختلاف user+system CPU time / wall time؛ تعداد هسته و ظرفیت مخرج مشخص | process/worker و بازهٔ نمونه‌برداری مشخص | process.cpuUsage و profiler؛ مجموع چندپردازه با یک process مقایسه نشود |
| Retry Ratio | تعداد attemptهای اضافی / initial attemptها | یک run و سلسلهٔ retry همان job؛ retry فایل/مرحله جدا | event counter با job/attempt ID؛ بر حسب error class هم گزارش شود |
| Extraction Success Rate | رکوردهای معتبر مطابق schema / رکوردهای مورد انتظار برای تلاش | پس از validation و پیش از export؛ missing/duplicate/reject در مخرج تعریف شود | fixture oracle و counters؛ HTTP 200 موفقیت استخراج نیست |
| Data Completeness | فیلدهای اجباری حاضر و معتبر / فیلدهای اجباری مورد انتظار | هر رکورد، هر منبع و کل batch؛ raw و null policy مشخص | schema/fixture؛ پر بودن تمام فیلدها به معنی درستی محتوا نیست |
| Queue Latency | زمان شروع پردازش − زمان enqueue؛ نسبت نیست | queue مشخص و clock مشخص؛ redelivery و lease دوباره جدا | logical timestamps و queue events؛ clock skew باید حذف/اندازه‌گیری شود |
| Recovery Time | زمان نخستین خروجی پذیرفتهٔ بازیابی − لحظهٔ تزریق خرابی | مرز خرابی تا replay/checkpoint validation، با crash point نام‌برده | failure harness و logical clock؛ این عدد SLA عمومی نیست |
| Error Rate | تعداد عملیات شکست‌خوردهٔ نهایی / کل عملیات نهایی‌شده | stage/job/run مشخص؛ transient retry failure جدا | classified counters؛ خطای parse و شبکه و مجوز تفکیک شوند |
| Error Rate | تعداد عملیات نهایی شکست‌خورده / کل عملیات نهایی‌شده؛ صورت transient retry جدا | stage/job/run و قاعدهٔ terminal؛ cancellation و transient جدا | counter طبقه‌بندی‌شده؛ parse/network/authorization تفکیک شوند |
| Resource Consumption | زمان CPU، بایت شبکه/دیسک و peak memory به‌صورت نسبت‌های جدا / رکورد پذیرفته؛ برای هرکدام واحد مستقل | process/browser/DB/storage با inclusion و exclusion | counterهای process/OS/DB؛ startup/cache/idle و baseline روشن باشد |

سنجه‌های latency و p50/p95/p99 با هم‌پوشانی تعریف نمی‌شوند: latency یک مشاهدهٔ مدت برای جمعیت مشخص است؛ percentiles خلاصهٔ توزیع همان جمعیت با estimator ثبت‌شده‌اند. جمعیت، warmup و failureها باید اعلام شوند.

برای **هر اجرا و هر سنجه** رکورد زیر الزامی است:

1. شناسه و نسخهٔ metric، فرمول دقیق، صورت و مخرج یا دلیل غیرنسبتی‌بودن.
2. مرز شروع/پایان و واحد سنجش، جمعیت نمونه و نحوهٔ محاسبهٔ quantile.
3. ابزار، نسخهٔ ابزار و resolution ساعت.
4. سیستم‌عامل، Node/browser/DB، CPU، RAM، سقف container و concurrency.
5. حجم داده، تعداد صفحه/رکورد، اندازهٔ body، mix خرابی و seed.
6. warmup، تعداد تکرار، نمونه‌های حذف‌شده و دلیل حذف.
7. نتیجهٔ هر تکرار، میانگین/میانه و دامنهٔ نوسان؛ عدد منتخب بدون دادهٔ خام کافی نیست.
8. محدودیت تفسیر و اثر cache، jitter، processهای هم‌زمان و clock skew.
9. baseline واقعی و سپس هدف متناسب با همان محیط؛ تفاوت correctness و performance صریح بماند.

در Gate 1 فقط این قرارداد ثبت می‌شود؛ اجرای benchmark و انتخاب ابزار نهایی با نصب و شواهد پروژه‌های مربوط انجام خواهد شد.
