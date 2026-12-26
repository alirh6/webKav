// Gate 1 plans only; no fixture, signal handling, runtime verification, or mastery is claimed.
export const operationalTopicContracts = new Map([
  [737, {
    taskSpec: 'برای worker محلی، shutdown خراب را تحلیل و اصلاح کنید: پس از نخستین درخواست توقف، پذیرش کار تازه را ببندید؛ میان drain محدود و لغو مشارکتی کار جاری با توجه به قابلیت لغو عملیات انتخاب کنید؛ اثر durable و checkpoint را با مرز تضمین روشن ثبت و منابع را در مسیر موفق/شکست ببندید. signal تکراری نباید cleanup یا effect را دوباره اجرا کند. در پایان deadline، نتیجهٔ ناتمام/نامعلوم را صریح گزارش کنید و آن را موفق یا checkpoint‌شده جا نزنید. نتیجه را با بازیابی از آخرین checkpoint معتبر و ورودی تازه دفاع کنید؛ restore پشتیبان موضوع این ارزیابی نیست.',
    inputSpec: 'طرح fixture آفلاین با clock قابل کنترل: صف شش job با کلید یکتا، سقف دو کار جاری، journal اثر durable و checkpoint جدا، writer و اتصال محلی قابل بستن. زمان توقف t=100ms و deadline برابر 500ms پس از نخستین توقف است؛ jobها با زمان اتمام 150ms و 300ms یا یکی با عملیات غیرقابل لغو تا 900ms ارائه می‌شوند. controller آزمون درخواست توقف و درخواست تکراری در t=120ms را تزریق خواهد کرد؛ adapter واقعی signal سیستم‌عامل پیش از اجرای Gate بعد باید با نسخه/پلتفرم آزمایش شود. fault جدا در مرز effect-before-checkpoint تزریق می‌شود. ارزیابی مستقل تعداد job، زمان توقف، deadline، ترتیب تکمیل و قابلیت لغو را تغییر می‌دهد؛ سیاست انتخابی باید از مشخصات داده‌شده نتیجه شود، نه از hard-code زمان‌ها. fixture و adapter هنوز ساخته/اجرا نشده‌اند.',
    expectedArtifact: 'کد مستقل اصلاح‌شده و نسخهٔ خراب برای مقایسه؛ نمودار stateهای running/stopping/stopped/deadline-exceeded، جدول زمان منطقی admission/in-flight/effect/checkpoint/cleanup، فهرست jobهای کامل/ناتمام/با اثر نامعلوم، شاهد عدم پذیرش پس از توقف و عدم تکرار cleanup، گزارش انتخاب drain یا cancellation و محدودیت عملیات غیرقابل لغو، تطبیق journal و checkpoint پس از restart، و فرمان/محیط/نسخه/خروجی/timestamp اجرای آینده. گزارش باید shutdown ایمن را از توقف اجباری و از restore پشتیبان جدا کند؛ artifact هنوز موجود نیست.',
    masteryCriteria: [
      'در trace، پس از نخستین درخواست توقف هیچ admission تازه رخ نمی‌دهد؛ هر کار جاری دقیقاً یک وضعیت نهایی یا صریحاً نامعلوم دارد و signal تکراری deadline را تمدید یا cleanup را تکرار نمی‌کند.',
      'انتخاب drain یا لغو از قابلیت لغو و بودجهٔ باقی‌مانده دفاع می‌شود؛ timer به‌تنهایی عملیات غیرقابل لغو را متوقف نمی‌کند. در deadline مسیر ناتمام/نامعلوم گزارش می‌شود و exit موفق یا flush کاملِ بدون شاهد ادعا نمی‌شود.',
      'checkpoint فقط نمایندهٔ وضعیت durable معتبر است؛ قطع میان effect و checkpoint با replay و مرز idempotency توضیح داده می‌شود و اثر خارجی غیرقابل اثبات exactly-once نامیده نمی‌شود.',
      'writer، اتصال و timer در مسیرهای عادی، شکست cleanup و signal تکراری مطابق قرارداد بسته/لغو یا وضعیت ناتمامشان ثبت می‌شود؛ سیاست و invariantها روی ورودی مستقل با ترتیب و deadline تازه حفظ می‌شوند.',
    ],
    rubric: [
      { criterion: 'تشخیص علت shutdown خراب از trace و جلوگیری از admission تازه/cleanup تکراری با state machine روشن', weight: 25 },
      { criterion: 'انتخاب مستدل drain یا لغو و تحلیل deadline و عملیات غیرقابل لغو بدون ادعای موفقیت کاذب', weight: 30 },
      { criterion: 'سازگاری journal/checkpoint، تحلیل effect-before-checkpoint و بازیابی با مرز تضمین مستند', weight: 25 },
      { criterion: 'شاهد بستن منابع و شکست cleanup و حفظ invariantها روی ورودی دیده‌نشده', weight: 20 },
    ],
    criticalFailures: [
      'پذیرش کار تازه پس از ورود به وضعیت stopping یا اجرای دوبارهٔ اثر/cleanup به‌علت signal تکراری.',
      'ثبت checkpoint برای کارِ فاقد شاهد durable یا پنهان‌کردن اثر ناتمام/نامعلوم به‌عنوان موفقیت.',
      'ادعای لغو واقعی عملیات غیرقابل لغو صرفاً با race یا timer، یا ادعای exactly-once سراسری بدون مرز تضمین.',
      'اعلام بسته‌شدن/flush منابع یا اجرای fixture بدون شاهد واقعی؛ امتیاز مجموع این شکست‌ها را جبران نمی‌کند.',
    ],
    assessmentType: 'debugging',
    sourceSection: 'Planned, unverified reference: Node.js process signal events, process.exit/exitCode, asynchronous cleanup and AbortSignal; platform-specific adapter behavior must be checked before teaching. No official content or runtime validation is claimed.',
  }],
]);
