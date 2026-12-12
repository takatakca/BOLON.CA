/* Optional Meta audience measurement. A new visitor starts with tracking off. */
(() => {
  const key = "bolon.meta.consent";
  const input = document.getElementById("mesure-meta");
  if (!(input instanceof HTMLInputElement)) return;

  function enable() {
    if (!window.fbq) {
      const queue = function (...args) {
        if (queue.callMethod) queue.callMethod(...args);
        else queue.queue.push(args);
      };
      queue.queue = [];
      queue.loaded = true;
      queue.version = "2.0";
      window.fbq = queue;
      window._fbq = queue;
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.append(script);
      queue("init", "1633696381578717");
    }
    window.fbq("consent", "grant");
    window.fbq("track", "PageView");
  }

  try {
    input.checked = localStorage.getItem(key) === "yes";
  } catch {
    /* storage is optional */
  }
  input.parentElement.hidden = false;
  if (input.checked) enable();
  input.addEventListener("change", () => {
    try {
      localStorage.setItem(key, input.checked ? "yes" : "no");
    } catch {
      /* current visit only */
    }
    if (input.checked) enable();
    else if (window.fbq) window.fbq("consent", "revoke");
  });
})();
