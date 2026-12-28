(function () {
  const THEME_KEY = "agency_suite_theme";
  const saved = localStorage.getItem(THEME_KEY) || "dark";
  document.documentElement.setAttribute("data-theme", saved);

  window.toggleSuiteTheme = function () {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    const btn = document.getElementById("themeBtn");
    if (btn) btn.textContent = next === "dark" ? "Light Mode" : "Dark Mode";
  };

  window.addEventListener("DOMContentLoaded", function () {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    const btn = document.getElementById("themeBtn");
    if (btn) btn.textContent = cur === "dark" ? "Light Mode" : "Dark Mode";
  });

  window.showToast = function (msg) {
    let t = document.getElementById("suiteToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "suiteToast";
      t.className = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window.__suiteToastTimer);
    window.__suiteToastTimer = setTimeout(function () {
      t.classList.remove("show");
    }, 2200);
  };

  window.copyText = function (text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        window.showToast(label || "Copied to clipboard");
      }).catch(function () {
        fallbackCopy(text, label);
      });
    } else {
      fallbackCopy(text, label);
    }
  };

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      window.showToast(label || "Copied to clipboard");
    } catch (e) {
      window.showToast("Copy failed");
    }
    document.body.removeChild(ta);
  }

  window.openWa = function (phone, message) {
    const digits = String(phone || "").replace(/\D/g, "");
    const url = "https://wa.me/" + digits + "?text=" + encodeURIComponent(message || "");
    window.open(url, "_blank", "noopener");
  };
})();
