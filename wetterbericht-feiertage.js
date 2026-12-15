/*!
 * Wetterbericht Festtage – Einbettungs-Script (DE / FR / IT)
 * Holt den aktuellen Text als JSON und stellt ihn in der passenden Sprache dar.
 * Die JSON-Datei wird täglich automatisch aktualisiert, das Script bleibt gleich.
 *
 * Einbau:
 *   <div id="wetterbericht-festtage"></div>
 *   <script src="https://peterneuenegg-web.github.io/wetterbericht-feiertage/wetterbericht-feiertage.js" defer></script>
 *
 * Optionen am Script-Tag:
 *   data-src     URL der JSON-Datei. Standard: wetterbericht.json im selben Ordner wie das Script
 *   data-lang    "de", "fr" oder "it". Standard: <html lang="…"> der Seite, sonst "de"
 *   data-target  Ziel-Element. Standard: "#wetterbericht-festtage"
 *   data-style   "none" = kein eigenes CSS, nur semantisches HTML (h2, h3, p)
 *
 * Kann die Datei nicht geladen werden, bleibt der bisherige Inhalt des Ziel-Elements stehen.
 */
(function () {
  "use strict";

  var LANGS = ["de", "fr", "it"];
  var script = document.currentScript;
  var attr = function (n) { return script ? script.getAttribute(n) : null; };

  var SRC = attr("data-src") ||
    (script && script.src ? script.src.replace(/[^\/?#]*([?#].*)?$/, "wetterbericht.json") : null);
  var SELECTOR = attr("data-target") || "#wetterbericht-festtage";

  function pickLang() {
    var cand = [attr("data-lang"), document.documentElement.getAttribute("lang")];
    for (var i = 0; i < cand.length; i++) {
      var l = (cand[i] || "").slice(0, 2).toLowerCase();
      if (LANGS.indexOf(l) >= 0) return l;
    }
    return "de";
  }

  var CSS =
    ".ww-fest{font:inherit;color:inherit;max-width:42rem}" +
    ".ww-fest h2{margin:0 0 .75em;font-size:1.5em;line-height:1.2}" +
    ".ww-fest h3{margin:1.25em 0 .35em;font-size:1.1em;line-height:1.3}" +
    ".ww-fest p{margin:0;line-height:1.55}" +
    ".ww-fest .ww-fest-note{margin-top:1.25em;font-size:.85em;opacity:.7}";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = String(text);
    return node;
  }

  function injectStyle() {
    if (attr("data-style") === "none" || document.getElementById("ww-fest-style")) return;
    var style = el("style");
    style.id = "ww-fest-style";
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  function render(target, d, lang) {
    var root = el("section", "ww-fest");
    root.setAttribute("lang", lang);
    if (d.title) {
      root.setAttribute("aria-label", d.title);
      root.appendChild(el("h2", null, d.title));
    }
    d.regions.forEach(function (r) {
      if (!r || !r.name || !r.text) return;
      root.appendChild(el("h3", null, r.name));
      root.appendChild(el("p", null, r.text));
    });
    if (d.note) root.appendChild(el("p", "ww-fest-note", d.note));
    target.innerHTML = "";
    target.appendChild(root);
  }

  function start() {
    var target = document.querySelector(SELECTOR);
    if (!target || !SRC) return;
    var lang = pickLang();
    injectStyle();
    // Cache-Buster pro Stunde, damit die tägliche Aktualisierung sicher ankommt
    var url = SRC + (SRC.indexOf("?") < 0 ? "?" : "&") + "v=" + Math.floor(Date.now() / 3600000);
    fetch(url, { cache: "no-cache" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        var d = data && (data[lang] || data.de);
        if (!d || !Array.isArray(d.regions) || !d.regions.length) throw new Error("keine Daten für " + lang);
        render(target, d, data[lang] ? lang : "de");
      })
      .catch(function (err) {
        if (window.console) console.warn("Wetterbericht Festtage konnte nicht geladen werden:", err);
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
