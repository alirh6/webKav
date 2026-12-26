const main = document.querySelector("main");
const button = main.querySelector("button");
const status = main.querySelector('[role="status"]');
const round = Number(main.dataset.round);
button.addEventListener("click", async () => {
  button.disabled = true;
  main.dataset.phase = "loading";
  status.textContent = "در انتظار گزارش…";
  try {
    const response = await fetch("/v" + round + "/states.json", { redirect: "error", signal: AbortSignal.timeout(5000) });
    if (!response.ok) {
      await response.body?.cancel();
      if (response.status === 503) {
        main.dataset.phase = "busy";
        status.textContent = "سرویس موقتاً آماده نیست؛ پس از فاصلهٔ اعلام‌شده دوباره امتحان کن.";
        return;
      }
      throw Error("response");
    }
    const result = await response.json();
    const cards = [...main.querySelectorAll("[data-station],[data-sensor]")];
    const dictionary = new Map(result.items.map((item) => [item.id, item.state]));
    if (result.round !== round || dictionary.size !== cards.length || result.items.length !== cards.length) throw Error("coverage");
    const changes = cards.map((card) => {
      const value = dictionary.get(card.dataset.station ?? card.dataset.sensor);
      if (!["active", "maintenance"].includes(value)) throw Error("state");
      return { cell: card.querySelector(".state"), value };
    });
    for (const { cell, value } of changes) cell.textContent = value;
    main.dataset.phase = "ready";
    status.textContent = "وضعیت همهٔ ایستگاه‌ها دریافت شد.";
  } catch {
    main.dataset.phase = "failed";
    status.textContent = "وضعیت‌ها تأیید نشدند. نتیجهٔ ناقص را منتشر نکن.";
  } finally {
    if (main.dataset.phase === "busy") button.disabled = false;
  }
});
