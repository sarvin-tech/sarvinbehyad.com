/* Designed & engineered by Sarvin Behyad — https://sarvinbehyad.com */
/* Subpages: EN / TR switch, shared with the home page through the saved "sb-lang" choice. */
(function () {
  var root = document.documentElement;
  var titleEl = document.querySelector("title");
  var desc = document.querySelector('meta[name="description"]');
  var text = {
    en: { title: titleEl ? titleEl.textContent : "", desc: desc ? desc.getAttribute("content") : "" },
    tr: {
      title: titleEl ? titleEl.getAttribute("data-tr") || titleEl.textContent : "",
      desc: desc ? desc.getAttribute("data-tr") || desc.getAttribute("content") : ""
    }
  };
  var nav = document.getElementById("topnav");
  var setLang = function (l, save) {
    root.lang = l;
    if (titleEl) document.title = text[l].title;
    if (desc) desc.setAttribute("content", text[l].desc);
    if (nav) nav.setAttribute("aria-label", l === "tr" ? "Bölümler" : "Sections");
    [].forEach.call(document.querySelectorAll("[data-set-lang]"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-set-lang") === l ? "true" : "false");
    });
    if (save) {
      try {
        localStorage.setItem("sb-lang", l);
      } catch (e) {}
    }
  };
  setLang(root.lang === "tr" ? "tr" : "en", false);
  [].forEach.call(document.querySelectorAll("[data-set-lang]"), function (b) {
    b.addEventListener("click", function () {
      setLang(b.getAttribute("data-set-lang"), true);
    });
  });
})();
