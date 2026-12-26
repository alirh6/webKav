const buttons = [...document.querySelectorAll("[data-shift]")];
const rows = [...document.querySelectorAll("[data-hall]")];
const cells = rows.map((row) => row.querySelector("[data-free]"));
const result = document.querySelector("#result");
const restart = document.querySelector("#restart");
const initial = result.textContent;

function clearValues(message) {
  for (const cell of cells) cell.textContent = "—";
  result.textContent = message;
}

function compatible(reply, shift) {
  return reply?.shift === shift && Array.isArray(reply.rows) && reply.rows.length === rows.length &&
    rows.every((row) => reply.rows.some((entry) => entry?.id === row.dataset.hall)) &&
    reply.rows.every(({ free }) => free === null || (Number.isSafeInteger(free) && free >= 0));
}

async function observe(button) {
  for (const action of buttons) action.disabled = true;
  restart.disabled = true;
  clearValues("منتظر پاسخ محلی…");
  const shift = button.dataset.shift;
  try {
    const path = shift === "morning" ? "halls-morning.json" : "halls-evening.json";
    const response = await fetch(path, { mode: "same-origin", cache: "no-store", signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw Error("Unexpected status");
    const reply = await response.json();
    if (!compatible(reply, shift)) throw Error("Unexpected observation");
    for (const [index, cell] of cells.entries()) {
      const { free } = reply.rows[index];
      cell.textContent = free === null ? "—" : free.toLocaleString("fa-IR");
    }
    result.textContent = "پایان نمایش نوبت " + button.textContent + " · هر سه ردیف را با شاهد همان نوبت مقایسه کن.";
  } catch {
    clearValues("پاسخ قابل استفاده نرسید؛ این نوبت را تحویل نده. پس از بررسی اتصال محلی از نو آغاز کن.");
  } finally {
    for (const action of buttons) action.disabled = false;
    restart.disabled = false;
  }
}

for (const button of buttons) button.onclick = () => observe(button);
restart.onclick = () => {
  clearValues(initial);
  buttons[0].focus();
};
