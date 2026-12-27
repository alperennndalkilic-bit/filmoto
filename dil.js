(function () {
  var yazilar = document.querySelectorAll("article[lang]"), dugmeler = document.querySelectorAll("[data-dil]");
  function sec(d) {
    yazilar.forEach(function (a) { a.hidden = a.lang !== d; if (a.lang === d) document.title = a.dataset.baslik; });
    dugmeler.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.dil === d); });
    document.querySelectorAll("a[data-ic]").forEach(function (a) { a.href = a.dataset.ic + "?lang=" + d; });
    document.documentElement.lang = d;
  }
  dugmeler.forEach(function (b) { b.addEventListener("click", function () { sec(b.dataset.dil); }); });
  var q = new URLSearchParams(location.search).get("lang") || navigator.language || "";
  sec(/^tr/i.test(q) ? "tr" : /^pt/i.test(q) ? "pt" : "en");
})();
