import { $, esc, num, codeBlock, pageHead, icon } from "./ui.js";

const cards = `<article class="book" data-id="A">
  <h3>سیارهٔ آبی</h3>
  <span class="price">۹۸٬۰۰۰</span>
</article>
<article class="book" data-id="B">
  <h3>سفر به ماه</h3>
</article>
<article class="book" data-id="C">
  <h3>نقشهٔ آسمان</h3>
  <span class="price">۰</span>
</article>`;
export function workshop() {
  return (
    pageHead(
      "ScanLine",
      "کارگاه انتخابگرها",
      "سه کتاب، دو قیمت. آیا می‌توانیم بفهمیم کدام کتاب رایگان است؟",
    ) +
    `
 <div class="sandbox"><section class="panel paper"><h2>۱. بخشی از صفحه را انتخاب کن</h2><p>این سه کارت را از روی متن ساختاریافتهٔ سمت دیگر ساخته‌ایم. روی عنوان یا قیمت بزن تا همهٔ نمونه‌های مشابه آن انتخاب شوند.</p><div id="books">${cards}</div>
 <p>انتخابگر یک نشانی برای پیدا کردن عناصر صفحه است. نقطه پیش از یک نام، یعنی به دنبال برچسب گروهی به آن نام بگرد. اینجا هر کارت عضو گروه <bdi>book</bdi> است.</p>
 <div class="actions">${[".book", "h3", ".price", '[data-id="C"] h3'].map((s) => `<button class="tag" data-select="${esc(s)}" dir="ltr">${esc(s)}</button>`).join("")}</div>
 <label for="selector">انتخابگر دلخواه</label><input dir="ltr" class="field" id="selector" maxlength="80" value="h3" spellcheck="false"><pre id="matches-list" aria-live="polite"></pre></section>
 <section class="panel paper"><h2>۲. متن صفحه را مقایسه کن</h2>${codeBlock({ code: cards }, "HTML")}<p>هر <bdi>article</bdi> یک کارت، هر <bdi>h3</bdi> عنوان و هر <bdi>span</bdi> در این صفحه یک قیمت به تومان است. شناسهٔ ثابت هر کارت را با <bdi>data-id</bdi> نوشته‌ایم.</p></section></div>
 <section class="panel paper"><h2>۳. دام جابه‌جایی قیمت‌ها</h2><p>یک بار فهرست نام و قیمت را جدا بردار. سپس قیمت را فقط در کارت همان کتاب جست‌وجو کن. مقایسه کن: چرا صفر در روش اول کنار نام اشتباه قرار می‌گیرد؟</p><div class="actions"><button class="secondary" data-mode="flat">دو فهرست جدا</button><button class="secondary" data-mode="scoped">جست‌وجو در هر کارت</button></div><div id="compare" aria-live="polite"></div><a class="quiet" href="#lesson/L-dom-parsing">مطالعهٔ درس ساختار صفحه ${icon("ArrowLeft")}</a></section>`
  );
}
export function activateWorkshop() {
  const root = $("#books"),
    field = $("#selector"),
    status = $("#matches-list");
  const select = (s) => {
    field.value = s;
    for (const el of root.querySelectorAll("[data-hit]"))
      el.removeAttribute("data-hit");
    try {
      if (!s.trim() || /[():]/.test(s)) throw Error();
      const found = [...root.querySelectorAll(s)];
      status.textContent =
        `${num(found.length)} نتیجه` +
        found
          .map((el) => "\n" + el.textContent.trim().replace(/\s+/g, " · "))
          .join("");
      found.forEach((el) => (el.dataset.hit = ""));
    } catch {
      status.textContent =
        "از انتخابگر ساده مثل .book h3 استفاده کن. شبه‌کلاس‌ها در این کارگاه فعال نیستند.";
    }
  };
  field.oninput = () => select(field.value);
  root.onclick = (e) => {
    if (e.target.closest("article"))
      select(
        e.target.matches("h3")
          ? "h3"
          : e.target.matches("span")
            ? ".price"
            : ".book",
      );
  };
  for (const el of document.querySelectorAll("[data-select]"))
    el.onclick = () => select(el.dataset.select);
  const compare = (scoped) => {
    const prices = root.querySelectorAll(".price");
    const rows = [...root.querySelectorAll("article")].map((book, i) => {
      const price = scoped ? book.querySelector(".price") : prices[i];
      return `<tr><td>${book.dataset.id}</td><td>${esc(book.querySelector("h3").textContent)}</td><td>${esc(price?.textContent ?? "نامعلوم")}</td></tr>`;
    });
    $("#compare").innerHTML =
      `<table><thead><tr><th>شناسه</th><th>عنوان</th><th>قیمت (تومان)</th></tr></thead><tbody>${rows.join("")}</tbody></table><p>${scoped ? "درست است. نبودن قیمت کارت دوم با صفر بودن قیمت کارت سوم تفاوت دارد." : "خطا: چون کارت دوم قیمت ندارد، دومین قیمت متعلق به کارت سوم است. کنار هم گذاشتن دو فهرست برحسب جایگاه، رابطهٔ بین عنوان و قیمت را از بین برد."}</p>`;
    for (const el of document.querySelectorAll("[data-mode]"))
      el.setAttribute(
        "aria-pressed",
        String((el.dataset.mode === "scoped") === scoped),
      );
  };
  for (const el of document.querySelectorAll("[data-mode]"))
    el.onclick = () => compare(el.dataset.mode === "scoped");
  select("h3");
  compare(false);
}
export function about() {
  return `<article class="panel paper single"><h1>راهنمای دورهٔ وب‌کاو</h1>
 <p>برای شروع لازم نیست برنامه‌نویسی بلد باشی. در <a href="#step/primer/1">پیش‌درآمد کاغذی</a> یک آگهی می‌خوانی و یاد می‌گیری کدام عدد، با کدام معنی، پاسخ پرسش توست. سپس در <a href="#step/L-orientation/1">درس اول</a> یک فهرست کوتاه را به جدول تبدیل می‌کنی. زمان کنار هر درس فقط تخمین خواندن متن است؛ برای حل مسئله عجله نکن.</p>
 <h2>چطور هر بار فقط یک کار انجام بدهم؟</h2><p>از <a href="#steps">گام‌های دوره</a> شروع کن. هر گام یک تکلیف و یک معیار دارد. پیش‌بینی و مشاهده‌ات را در «شاهد من» یا روی یک برگه بنویس. در گام‌های دارای بازخورد، پس از دومین بررسی می‌توانی اولین و آخرین پاسخ را کنار هم ببینی. «تمرین کردم» فقط یادآور است و لازم نیست برای رفتن به گام بعد آن را بزنی.</p>
 <p>اگر نتیجه اشتباه بود، به همان مثال برگرد و فقط یک چیز را تغییر بده. در پایان درس سراغ «تمرین مستقل» و «مسئلهٔ تازه» برو. در انتهای هر فصل بخش «تحویل» را باز کن؛ بگو چه چیزی تحویل دادی و کدام تغییر باید جلوی تحویل را بگیرد.</p>
 <p>برای فصل اول، یکی از سه پروندهٔ <a href="#desk/price">کارگاه ساخت جدول</a> را از نو بساز. سپس در <a href="#exam/first">اتاق مطالعه</a> پاسخ دریافتی و نمایش را کنار هم بگذار و دو پیام را با پروندهٔ خودت چاپ کن. در نوبتی جدا، <a href="#exam/first/labels.md">سفارش برچسب</a> را پیش از باز کردن پاکت تغییر حل کن. اگر مرورگر یا ترمینال در دسترس نیست، تحلیل کاغذی را از اجرای واقعی جدا علامت بزن.</p>
 <h2>این چهار کار را برای هر درس انجام بده</h2><ol><li>پیش از دیدن خروجی، نتیجه را روی کاغذ بنویس. با چه تغییری نتیجه فرق می‌کند؟</li><li>نمونه را اجرا و خروجی را مقایسه کن. اگر تفاوتی بود، اولین نقطهٔ اختلاف را پیدا کن.</li><li>در نمای کارگاه مسئله را مستقل حل کن. فقط اگر گیر کردی راهنما را باز کن. راه‌حل را با یک ورودی جدید امتحان کن.</li><li>به سؤال پایانی پاسخ بده. برای بازیابی از حافظه به «مرور امروز» برگرد. تسلط وقتی معلوم می‌شود که مسئلهٔ ناآشنا را هم حل کنی و دلیل انتخابت را بگویی.</li></ol>
 <h2>اجرای فایل‌های همراه</h2><p>ابتدا <a href="#lesson/L-workbench">کارگاه فایل و ترمینال</a> و <a href="#lesson/L-node-packages">درس نصب بسته‌ها</a> را انجام بده. به نسخهٔ محلی کامل پروژه و ابزار <bdi>Node.js 24.13</bdi> یا جدیدتر از همان شاخهٔ ۲۴ نیاز داری. فرمان‌ها را در پوشه‌ای بزن که فایل <bdi>package.json</bdi> دوره در آن است. اگر بسته‌ها قبلاً نصب شده‌اند، لازم نیست نصب را تکرار کنی. نصب اولیه به اینترنت نیاز دارد.</p>
 ${codeBlock({ code: "node -v\nnpm -v\nnpm ci --ignore-scripts\nnpm run build:site" }, "Terminal")}
 <p>بالای مثال‌هایی که خروجی اجرای مقایسه‌پذیر دارند نام فایل دیده می‌شود. برای فایل جاوااسکریپت متناسب با پسوند از دستور اول یا دوم و برای تایپ‌اسکریپت از سومی استفاده کن؛ به جای <bdi>NAME</bdi> نام واقعی بالای کد، بدون پسوند، قرار می‌گیرد. قطعه‌های بدون نام فایل ممکن است بخشی از یک برنامه باشند.</p>
 ${codeBlock({ code: "node examples/generated/NAME.mjs\nnode examples/generated/NAME.cjs\nnode --import tsx examples/generated/NAME.ts" }, "Terminal")}
 <p>برای تمرین‌های مرورگری به کروم محلی نیاز داری. پروژه‌ها و آزمایشگاه‌ها را از صفحهٔ خودشان انتخاب کن. اجرای فرمان مرجع فقط خروجی نمونه را می‌سنجد. برای ارزیابی کار خودت ورودی دیگری بساز و خروجی، علت خطا، روش بازیابی و مرز مجوز را مستند کن.</p>
 <h2>از کجا شروع کنم و چطور خودم را بیازمایم؟</h2><p>برای شروع از صفر به آزمون ورودی نیاز نداری. اگر می‌خواهی میزان آمادگی‌ات را پیش از آموزش بسنجی، <a href="#exam/diagnostic">آزمون ورودی ۹۰ دقیقه‌ای</a> را آفلاین و بدون پاسخ‌نامه انجام بده. <a href="#roadmap">نقشهٔ راه</a> برای هر فصل تمرین با بازخورد دارد. پس از پایان مسیر، <a href="#exam/final">گزارش بارش سه سرویس محلی</a> یک آزمون جدا با کاربرگ شواهد و بررسی فایل تحویل است. انطباق داده به معنی قبولی در دفاع نیست.</p>
 <h2>یک پروژه از ابتدا تا انتها</h2><p>وقتی دریافت HTTP، انتخابگر و تراکنش را تمرین کردی، <a href="#projects/P-A/integrated">کارگاه تاریخچهٔ قیمت</a> را انجام بده. پیش‌بینی کن بعد از توقف برنامه کدام قیمت باید دیده شود، سپس فایل را دوباره بخوان و پیش‌بینی‌ات را با نتیجه بسنج.</p>
 <h2>مالکیت و محدودهٔ داده</h2><p>از منابع محلی تمرین استفاده کن. برای کار بیرون از دوره ابتدا اجازه، شرایط استفاده، حق بازنشر، حریم خصوصی و بودجهٔ مصرف را مشخص کن. اگر دسترسی مجاز نیست یا مطمئن نیستی، دریافت را متوقف کن. عمومی بودن یک صفحه یا اجازه در فایل <bdi>robots.txt</bdi> به‌تنهایی مجوز استفاده از داده نیست.</p>
 <h2>منابع روش کار</h2>${[
   [
     "https://ies.ed.gov/ncee/wwc/PracticeGuide/1",
     "راهنمای تمرین، بازیابی و مرور فاصله‌دار",
   ],
   ["https://www.rfc-editor.org/rfc/rfc9309.html", "استاندارد قواعد خزنده"],
   [
     "https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework",
     "چارچوب کیفیت داده",
   ],
   ["https://www.w3.org/TR/WCAG22/", "دسترس‌پذیری محتوای وب"],
 ]
   .map(
     ([u, t]) =>
       `<p><a target="_blank" rel="noopener noreferrer" href="${u}">${t}</a></p>`,
   )
   .join("")}
 <a href="#home" class="primary">مسیر یادگیری ${icon("ArrowLeft")}</a></article>`;
}
