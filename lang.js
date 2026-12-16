(function () {
  var params = new URLSearchParams(window.location.search);
  var queryLang = params.get("lang");
  var saved = localStorage.getItem("clipnote_lang");
  var browserPt = (navigator.language || "").toLowerCase().startsWith("pt");
  var initial = queryLang === "pt" || queryLang === "en"
    ? queryLang
    : saved === "pt" || saved === "en"
      ? saved
      : browserPt ? "pt" : "en";

  function apply(lang) {
    document.documentElement.lang = lang;
    localStorage.setItem("clipnote_lang", lang);
    document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.setLang === lang);
      btn.setAttribute("aria-pressed", String(btn.dataset.setLang === lang));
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
