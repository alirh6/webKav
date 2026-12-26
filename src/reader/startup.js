{
  const startup = document.getElementById("startup");
  const retry = document.getElementById("retry");
  retry.addEventListener("click", (event) => {
    event.preventDefault();
    location.reload();
  });
  function showRecovery() {
    if (!startup.isConnected) return;
    document.getElementById("loading").hidden = true;
    document.getElementById("load-error").hidden = false;
    startup.querySelector("details").open = true;
  }
  document.getElementById("reader-app").addEventListener("error", showRecovery, { once: true });
  window.addEventListener("error", showRecovery, { once: true });
  setTimeout(showRecovery, 12000);
}
