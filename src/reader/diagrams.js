import { icon, inline } from "./ui.js";

const maps = {
  "L-orientation": [
    ["PanelsTopLeft", "ویترین", "کارت‌های کالا"],
    ["ScanLine", "انتخاب", "هر پیشنهاد جدا"],
    ["Database", "جدول", "نام، فروشنده، مبلغ"],
  ],
  "L-workbench": [
    ["FileCode2", "ویرایشگر", "نوشتن دستور"],
    ["FolderOpen", "فایل", "ذخیره با پسوند درست"],
    ["Terminal", "ترمینال", "اجرای برنامه و خواندن خروجی"],
  ],
  "L-js-control-flow": [
    ["Database", "ورودی", "یک کارت دیگر مانده؟"],
    ["Braces", "شرط", "عنوان دارد؟"],
    ["Layers", "خروجی", "ثبت یا گزارش نقص"],
  ],
  "L-async-budget": [
    ["Layers", "انتظار", "۷ کار در صف"],
    ["Timer", "در حال اجرا", "سقف ۲ کار هم‌زمان"],
    ["CheckCheck", "پایان یک کار", "۱ جای خالی برای کار بعدی"],
  ],
  "L-http-message": [
    ["Terminal", "درخواست", "GET /books"],
    ["Server", "خدمت محلی", "خواندن فهرست"],
    ["FileCode2", "پاسخ", "200 OK + JSON"],
  ],
  "L-http-cache": [
    ["Database", "نسخهٔ محلی", "نسخه و برچسب قبلی"],
    ["Server", "بررسی شرط", "If-None-Match"],
    ["CircleCheck", "بدون تغییر", "304 · استفاده از نسخهٔ محلی"],
  ],
  "L-http-pages": [
    ["FileCode2", "صفحهٔ اول", "۲ ردیف و نشانی بعدی"],
    ["FileCode2", "صفحهٔ دوم", "۱ ردیف و پایان"],
    ["Database", "جمع‌بندی", "۳ ردیف پیش از حذف تکرار"],
  ],
  "L-pw-lifecycle": [
    ["Globe", "مرورگر", "Browser"],
    ["PanelsTopLeft", "محیط جدا", "Context"],
    ["FileCode2", "برگه", "Page"],
  ],
  "L-frontier-schedule": [
    ["Globe", "پیوند", "نشانی در دامنهٔ مجاز"],
    ["ScanLine", "کلید یکتا", "بررسی کارهای تکراری"],
    ["Layers", "صف آماده", "انتخاب بر اساس اولویت"],
  ],
  "L-data-pipeline": [
    ["Database", "آغاز تراکنش", "ثبت ردیف‌ها"],
    ["Bookmark", "پیشرفت", "ثبت نقطهٔ ادامه"],
    ["CheckCheck", "تأیید", "ثبت هر دو یا هیچ‌کدام"],
  ],
  "L-distributed-lease": [
    ["Server", "صف کار", "کار شمارهٔ ۷"],
    ["Timer", "اجاره", "حق اجرای موقت"],
    ["CheckCheck", "تأیید مشروط", "فقط با اجارهٔ معتبر"],
  ],
  "L-capstone": [
    ["Compass", "تصمیم", "روش و مجوز"],
    ["Workflow", "اجرا", "خروجی و حالت شکست"],
    ["GraduationCap", "دفاع", "شواهد و محدودیت‌ها"],
  ],
};
export function diagram(id) {
  if (id === "L-dom-parsing" || id === "L-cheerio-select")
    return `<figure class="diagram"><div class="tree" dir="ltr"><b>article.book</b><div><span>h3<br>سیارهٔ آبی</span><span>span.price<br>۹۸٬۰۰۰</span></div></div><figcaption>عنوان و قیمت فرزندان یک کارت‌اند. برای یافتن قیمت همین کتاب، جست‌وجو را از همان کارت شروع کن. <a href="#workshop">امتحان کن ←</a></figcaption></figure>`;
  const steps = maps[id];
  if (!steps) return "";
  return `<figure class="diagram"><div class="flow">${steps.map(([symbol, name, sub]) => `<div>${icon(symbol, 27)}<strong>${name}</strong><span>${inline(sub)}</span></div>`).join(icon("ArrowLeft", 18))}</div></figure>`;
}
