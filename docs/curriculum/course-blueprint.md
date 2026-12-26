# نقشهٔ جامع برنامهٔ آموزشی

این نقشه، ترتیب وابستگی و خروجی قابل مشاهدهٔ برنامه را مشخص می‌کند. محتوای هر درس پس از تأیید این معماری و از روی گراف پیش‌نیاز تولید می‌شود.

| فاز | محور | پرسش مهندسی | خروجی قابل مشاهده |
|---:|---|---|---|
| 0 | جهت‌یابی و مسئولیت | چه چیزی را، چرا و با چه مجوزی استخراج می‌کنیم؟ | تحلیل منبع، دامنه، ریسک و انتخاب روش |
| 1 | JavaScript واقعی | runtime چگونه رفتار می‌کند؟ | تحلیل scope/closure/object/prototype و خطا |
| 2 | Async Engineering | عملیات ناهمگام چگونه زمان‌بندی، لغو و محدود می‌شود؟ | طراحی جریان async با timeout، cancellation و backpressure |
| 3 | TypeScript | نوع‌ها چه چیزی را تضمین نمی‌کنند؟ | طراحی type-safe همراه runtime validation |
| 4 | Node.js | process، منابع و I/O چگونه مدیریت می‌شوند؟ | ابزار CLI ماژولار با shutdown و profiling پایه |
| 5 | شبکه و HTTP | یک request از نام دامنه تا response چه مسیری دارد؟ | تحلیل HTTP و client با header/session/cache/retry آگاهانه |
| 6 | HTML و مرورگر | داده کجا تولید و چگونه render می‌شود؟ | تشخیص HTML، API، DOM و dynamic rendering |
| 7 | پردازش HTML | چگونه دادهٔ خام به رکورد معتبر تبدیل می‌شود؟ | parser مقاوم با normalization، validation و dedup |
| 8 | HTTP Scraping | چگونه بدون browser scraper قابل نگهداری بسازیم؟ | scraper مستقل چندصفحه‌ای با storage و observability |
| 9 | Playwright | چه زمانی browser لازم است و چگونه شکست را کنترل کنیم؟ | browser workflow با context، locator، trace و recovery |
| 10 | Crawlee | چه مشکلی را framework حل می‌کند؟ | crawler با queue/router/dataset و تحلیل trade-off |
| 11 | معماری خزیدن | frontier و بودجهٔ crawl چگونه طراحی می‌شوند؟ | crawler دارای scope، priority، dedup و fault recovery |
| 12 | مهندسی داده | چگونه کیفیت، lineage و تغییر را حفظ کنیم؟ | schema، pipeline، snapshot و incremental extraction |
| 13 | آزمون، reliability، security | چگونه خطا را پیش‌بینی و ایمن مدیریت کنیم؟ | test matrix، policyهای retry و کنترل SSRF/secret/privacy |
| 14 | عملیات production | از کجا بفهمیم سامانه سالم است؟ | logging/metrics/tracing، deploy و capacity baseline |
| 15 | توزیع | مرز تضمین پردازش چند worker چیست؟ | queue/worker با idempotency، checkpoint و DLQ |
| 16 | پروژه و آزمون نهایی | آیا دانشجو مسئلهٔ دیده‌نشده را مهندسی می‌کند؟ | پروژهٔ دفاع‌پذیر با شواهد پذیرش و آزمون انتقال |

## ترتیب آموزشی

1. فازهای 0 تا 4 پایهٔ زبان و runtime را می‌سازند؛ کارگاه فایل، مبانی شرط و حلقه، مجموعه‌ها و نصب بازتولیدپذیر بسته باید پیش از اولین کاربرد downstream آموزش و ارزیابی شوند.
2. فازهای 5 تا 8 مسیر مستقل HTTP را کامل می‌کنند و قبل از Crawlee، scraper مستقل ساخته می‌شود. request/response پیش از مقایسهٔ نسخه‌های HTTP آموزش داده می‌شود؛ معرفی HTTP/3 قفل آموزش پایه نیست. CSV/JSON/NDJSON و ایمنی خروجی پیش از P-007 مسیر صریح دارند.
3. فازهای 9 و 10 browser و framework را روی پایهٔ قبلی قرار می‌دهند.
4. فازهای 11 و 12 معماری crawl و داده را به سطح سیستم می‌برند.
5. فازهای 13 و 14 خرابی، امنیت و عملیات را به‌عنوان ویژگی اصلی، نه الحاقی، آموزش می‌دهند.
6. فازهای 15 و 16 فقط پس از اثبات تسلط زیرساختی وارد می‌شوند.

## سطح Deep Dive

- کوتاه: اصطلاحات و APIهای کم‌ریسک.
- استاندارد: JavaScript، Promise، TypeScript، HTTP، Cheerio و Playwright.
- پیشرفته: گراف crawl، backpressure، reliability، SSRF، دادهٔ افزایشی، توزیع و تصمیم معماری.

هر درس باید یک سؤال واقعی مهندسی را پاسخ دهد و علاوه بر مسیر موفق، دست‌کم یک شکست کنترل‌شده و روش تشخیص آن را نشان دهد.
