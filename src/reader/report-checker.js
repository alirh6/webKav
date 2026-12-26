const price = {
  revision: 2,
  offers: [
    { key: "shop/tea", page: 1, raw: "119,000", unit: "IRR", rials: 119000, change: -6000 },
    { key: "coop/tea", page: 1, raw: "12300", unit: "TOMAN", rials: 123000, change: 3000 },
    { key: "shop/dates", page: 2, raw: "78,000", unit: "IRR", rials: 78000, change: 0 },
    { key: "coop/dates", page: 2, raw: "8000", unit: "TOMAN", rials: 80000, change: -1000 },
  ],
  activeAfterPartial: 1, historyBeforeCommit: 4, historyAfterReplay: 8,
};

function station(id, label, state, samples, notices, status, mm) {
  return { id, label, state, samples: samples.map(([page, raw]) => ({ page, raw })), notices, status, mm };
}

const final = {
  version: "1.0.0",
  rounds: [
    {
      round: 1, validCount: 3, sumMm: 21,
      stations: [
        station("NW-01", "شمال", "active", [[1, "۱۲"]], ["note-1"], "valid", 12),
        station("SW-02", "South", "active", [[1, "9"], [2, "9"]], [], "valid", 9),
        station("EA-03", "شرق", "active", [[1, "۰"]], [], "valid", 0),
        station("WT-04", "غرب", "active", [[2, null]], [], "missing", null),
      ],
    },
    {
      round: 2, validCount: 2, sumMm: 13,
      stations: [
        station("NW-01", "شمال", "active", [[1, "۱۳"]], ["note-2"], "valid", 13),
        station("SW-02", "South", "active", [[1, "۱۰"], [2, "11"]], [], "conflict", null),
        station("EA-03", "شرق", "maintenance", [[1, "0"]], [], "maintenance", null),
        station("WT-04", "غرب", "active", [[2, "۴"]], ["hold-west-2"], "hold", null),
        station("BR-05", "Bridge 5", "active", [[2, "٠"]], [], "valid", 0),
      ],
    },
  ],
  document: { round: 1, bytes: 745, sha256: "5b3c4d97bef36bdb9b5b00cdf968379b5369a07af39c4ac639da20c06ba6b851" },
};

const hints = {
  raw: "متن اولیه، رقم‌ها و جداکننده‌ها را پیش از تبدیل حفظ کن.",
  unit: "واحد را از همان پیشنهاد بگیر، نه از فروشندهٔ مجاور.",
  rials: "مبلغ را بر پایهٔ واحد ثبت‌شده به ریال تبدیل کن.",
  change: "مبلغ نوبت اول همان کلید را از مبلغ نوبت دوم کم کن. هر دو باید ریال باشند.",
  activeAfterPartial: "خروجی نوبت ناقص نباید جای آخرین نسخهٔ سالم را بگیرد.",
  historyBeforeCommit: "تغییر درون تراکنش ثبت‌نشده را در اتصال جدید بررسی کن.",
  historyAfterReplay: "بازتکرار همان نسخه نباید به تاریخچه ردیف اضافه کند.",
  state: "وضعیت عملیاتی را با شناسهٔ ایستگاه پیوند بده، نه ترتیب نمایش.",
  label: "برچسب را عیناً از عنوان همان ایستگاه در فهرست بخوان.",
  notices: "شناسهٔ اطلاعیه‌های همان ایستگاه و نوبت را بدون تکرار نگه دار.",
  samples: "برای هر مشاهده شمارهٔ صفحه و مقدار خام لازم است. تکرار هم یک شاهد است.",
  status: "به ترتیب تعمیر، منع انتشار، اختلاف مقدار و نبود داده را بررسی کن.",
  mm: "فقط مشاهدهٔ معتبر عدد می‌گیرد. صفر را با نبود مقدار یکی نکن.",
  sumMm: "هر ایستگاه معتبر را فقط یک بار در جمع حساب کن.",
  validCount: "تعداد ایستگاه‌های معتبر را به جای تعداد مشاهده‌ها یا صفحه‌ها بده.",
  bytes: "اندازهٔ واقعی بایت‌های سند را کنترل کن، نه طول متن حاصل از رمزگشایی.",
  sha256: "اثر انگشت بایت‌های خود فایل PDF را با فهرست تحویل مقایسه کن.",
};

export const reportLimit = 32768;
const record = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

function parseReport(text) {
  if (typeof text !== "string" || text.length > reportLimit || new TextEncoder().encode(text).length > reportLimit) {
    throw Error("تنها پروندهٔ متنی تا ۳۲ کیبی‌بایت پذیرفته می‌شود.");
  }
  let value;
  try {
    value = JSON.parse(text);
  } catch {
    throw Error("متن باید یک سند JSON کامل باشد؛ فقط خود داده را بدون فرمان یا حصار کد وارد کن.");
  }
  const keys = [];
  for (const token of text.matchAll(/"(?:[^"\\]|\\.)*"|[{}]|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g)) {
    const part = token[0];
    if (part === "{") keys.push(new Set());
    else if (part === "}") keys.pop();
    else if (part.startsWith('"')) {
      if (!/^\s*:/.test(text.slice(token.index + part.length))) continue;
      const name = JSON.parse(part);
      if (keys.at(-1).has(name)) throw Error("یک نام در همان شیء بیش از یک بار آمده است؛ پیش از تبدیل به شیء آن را اصلاح کن.");
      keys.at(-1).add(name);
    } else if (!/^-?\d+$/.test(part) || !Number.isSafeInteger(Number(part))) {
      throw Error("عددهای این قرارداد باید صحیح، بدون توان یا ممیز و در محدودهٔ امن باشند.");
    }
  }
  return value;
}

function compare(actual, expected, path, field, issues) {
  const issue = (message) => issues.push({ path, message });
  if (Array.isArray(expected)) {
    if (!Array.isArray(actual)) return issue("فهرست لازم است.");
    if (actual.length !== expected.length) issue(hints[field] || "تعداد ردیف‌ها با قرارداد این مجموعه سازگار نیست.");
    const identity = { rounds: "round", stations: "id", samples: "page", offers: "key" }[field];
    if (!identity) {
      if (expected.some((value, index) => value !== actual[index])) issue(hints[field] || "عضو فهرست نادرست است.");
      return;
    }
    for (const item of expected) {
      const selected = actual.filter((row) => record(row) && row[identity] === item[identity]);
      const rowPath = path + "[" + item[identity] + "]";
      if (selected.length !== 1) {
        issues.push({ path: rowPath, message: selected.length ? "این کلید تکراری است." : "ردیفی با این کلید و نوع درست پیدا نشد." });
      } else compare(selected[0], item, rowPath, field, issues);
    }
  } else if (record(expected)) {
    if (!record(actual)) return issue("در این مسیر یک شیء لازم است.");
    if (Object.keys(actual).some((key) => !Object.hasOwn(expected, key))) issue("فیلدی خارج از قرارداد وجود دارد؛ فقط فیلدهای خواسته‌شده را تحویل بده.");
    for (const [key, value] of Object.entries(expected)) {
      const next = path + "." + key;
      if (!Object.hasOwn(actual, key)) issues.push({ path: next, message: "این فیلد الزامی است." });
      else compare(actual[key], value, next, key, issues);
    }
  } else if (actual !== expected) {
    issue(hints[field] || "نوع یا مقدار این فیلد با شاهد مورد انتظار تطبیق ندارد.");
  }
}

function firstMessages(text) {
  const lines = text.replaceAll("\r\n", "\n").replace(/\n$/, "").split("\n");
  const issues = [];
  if (lines.length !== 2) issues.push({ path: "lines", message: "دقیقاً دو پیام برنامه را به ترتیب وارد کن. فرمان، اعلان ترمینال و سطرهای اضافی را کنار بگذار." });
  if (lines[0] !== "morning 18 7") issues.push({ path: "morning", message: "صبح: آیا سه شناسه و نمایش با هم می‌خوانند؟ ترتیب نوبت، شناسه و شمار صندلی را با رقم انگلیسی و یک فاصله بررسی کن." });
  if (lines[1] !== "evening HOLD") issues.push({ path: "evening", message: "عصر: برای تحویل باید تمام خانه‌ها با شاهد همان شناسه بخوانند. قاعدهٔ توقف، حروف بزرگ و فاصله را مرور کن." });
  return { matches: !issues.length, issues, implementation: "not-executed", independentReview: "not-performed" };
}

export function checkReport(kind, text) {
  if (kind === "first") return firstMessages(text);
  if (!["price", "final"].includes(kind)) throw Error("Unknown report");
  const issues = [];
  let data;
  try {
    data = parseReport(text);
  } catch (error) {
    issues.push({ path: "$", message: error.message });
  }
  if (!issues.length) compare(data, kind === "price" ? price : final, "$", "report", issues);
  return { matches: issues.length === 0, issues, implementation: "not-executed", independentReview: "not-performed" };
}
