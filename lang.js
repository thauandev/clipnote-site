(function () {
  var params = new URLSearchParams(window.location.search);
  var queryLang = params.get("lang");
  var saved = null;
  try { saved = localStorage.getItem("clipnote_lang"); } catch (_) {}
  var browserPt = (navigator.language || "").toLowerCase().startsWith("pt");
  var initial = queryLang === "pt" || queryLang === "en"
    ? queryLang
    : saved === "pt" || saved === "en"
      ? saved
      : browserPt ? "pt" : "en";

  document.documentElement.lang = initial;

  function apply(lang) {
    document.documentElement.lang = lang;
    try { localStorage.setItem("clipnote_lang", lang); } catch (_) {}
    document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
      var active = btn.dataset.setLang === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    apply(initial);
    document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        apply(btn.dataset.setLang);
      });
    });
  });
})();
