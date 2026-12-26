const template = document.querySelector("#catalog");
const query = document.querySelector("#query");
const wrapper = document.querySelector("#wrapper");
const result = document.querySelector("#result");
const list = document.querySelector("#matches");
const markup = document.querySelector("#markup");

function resetResults() {
  result.textContent = "برای مشاهدهٔ نتیجه، انتخابگر را آزمایش کن.";
  list.replaceChildren();
}

function prepare() {
  const sample = template.content.cloneNode(true);
  if (wrapper.checked) {
    const price = sample.querySelector("article > .price");
    const container = document.createElement("div");
    price.replaceWith(container);
    container.append(price);
  }
  markup.textContent = sample.firstElementChild.outerHTML;
  return sample;
}

function check() {
  list.replaceChildren();
  const selector = query.value.trim();
  if (!selector) {
    result.textContent = "ابتدا یک انتخابگر بنویس.";
    return;
  }
  const sample = prepare();
  let matches;
  try {
    matches = sample.querySelectorAll(selector);
  } catch (error) {
    if (error.name !== "SyntaxError") throw error;
    result.textContent = "دستور انتخابگر در این مرورگر معتبر نیست. فاصله، پرانتز و کروشه را بررسی کن.";
    return;
  }
  result.textContent = matches.length ? matches.length.toLocaleString("fa-IR") + " عنصر پیدا شد." : "دستور معتبر بود، ولی هیچ عنصری پیدا نشد.";
  for (const element of matches) {
    const owner = element.closest("article")?.getAttribute("data-sku");
    const item = document.createElement("li");
    const code = document.createElement("code");
    code.dir = "ltr";
    code.textContent = element.localName;
    const value = element.textContent.replace(/\s+/g, " ").trim();
    item.append(owner ? "کارت " + owner + "، " : "بیرون از کارت، ", code, "؛ " + value);
    list.append(item);
  }
}

for (const example of document.querySelectorAll("[data-example]")) {
  example.addEventListener("click", () => {
    query.value = example.dataset.example;
    resetResults();
    query.focus();
  });
}
query.addEventListener("input", resetResults);
query.addEventListener("keydown", (event) => {
  if (event.key === "Enter") check();
});
wrapper.addEventListener("change", () => {
  prepare();
  resetResults();
});
document.querySelector("#check").addEventListener("click", check);
prepare();
