/* BLC Ajans: early reservation information is visible through 14 January (Türkiye time). */
(() => {
  "use strict";
  const info = document.getElementById("blc-early-booking-2027");
  if (!info) return;
  const start = Date.parse("2027-01-02T00:00:00+03:00");
  const end = Date.parse("2027-01-15T00:00:00+03:00");
  let timer;
  const sync = () => {
    const now = Date.now();
    info.hidden = now < start || now >= end;
    if (now >= end) {
      if (timer !== undefined) clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pageshow", sync);
    }
  };
  sync();
  if (Date.now() < end) {
    timer = setInterval(sync, 1000);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pageshow", sync);
  }
})();
