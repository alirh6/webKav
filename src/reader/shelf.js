const amount = document.querySelector("#amount-b");
const result = document.querySelector("#result");
const restart = document.querySelector("#restart");
const choices = document.querySelectorAll("[data-view]");
const initialStatus = result.textContent;

restart.addEventListener("click", () => {
  amount.textContent = "—";
  result.textContent = initialStatus;
  for (const choice of choices) choice.disabled = false;
  choices[0].focus();
});

async function showPrice(view) {
  for (const choice of choices) choice.disabled = true;
  restart.disabled = true;
  result.textContent = "در حال خواندن پاسخ محلی…";
  try {
    const response = await fetch("./stock.json", { cache: "no-store", mode: "same-origin" });
    if (!response.ok) throw Error("status");
    const offer = await response.json();
    if (offer?.id !== "B" || offer.unit !== "تومان" || !Number.isSafeInteger(offer.price) || offer.price < 0)
      throw Error("invalid offer");
    const omitZero = view === "two" && offer.price === 0;
    amount.textContent = omitZero ? "—" : offer.price.toLocaleString("fa-IR");
    result.textContent = (view === "one" ? "نمایش اول" : "نمایش دوم") + "؛ پاسخ رسید. ردیف B را با محتوای پاسخ مقایسه کن.";
  } catch {
    result.textContent = "پاسخ قابل استفاده نرسید. به جای حدس زدن قیمت، وضعیت درخواست و اجرای محلی دوره را بررسی کن.";
  } finally {
    restart.disabled = false;
    restart.focus();
  }
}

for (const choice of choices)
  choice.addEventListener("click", () => showPrice(choice.dataset.view));
