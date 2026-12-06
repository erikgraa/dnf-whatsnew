// Colour scheme: follows the OS unless the visitor picks light or dark. Loaded in <head> so the page never flashes the wrong theme.
(function () {
  var KEY = "dnf-whatsnew-theme", MODES = ["system", "light", "dark"];
  var ICON = { system: "🖥️", light: "☀️", dark: "🌙" };
  var mq = window.matchMedia ? matchMedia("(prefers-color-scheme: light)") : null;
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function mode() { var m = saved(); return MODES.indexOf(m) > -1 ? m : "system"; }
  function apply() {
    var m = mode(), t = m === "system" ? (mq && mq.matches ? "light" : "dark") : m;
    document.documentElement.dataset.theme = t;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = t === "light" ? "#ffffff" : "#0b0b0c";
    var logo = document.querySelector(".brand img");
    if (logo) logo.src = "logos/11-prompt-point-one" + (t === "light" ? "-light" : "") + ".svg";
    var btn = document.querySelector(".theme-btn");
    if (btn) {
      btn.textContent = ICON[m];
      btn.title = "Theme: " + m + (m === "system" ? " (" + t + ")" : "") + " · click to change";
      btn.setAttribute("aria-label", btn.title);
    }
  }
  apply();
  if (mq) (mq.addEventListener ? mq.addEventListener("change", apply) : mq.addListener(apply));
  addEventListener("storage", function (e) { if (e.key === KEY) apply(); });
  document.addEventListener("DOMContentLoaded", function () {
    apply();
    var links = document.querySelector(".navlinks");
    if (!links) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-btn";
    btn.addEventListener("click", function () {
      var next = MODES[(MODES.indexOf(mode()) + 1) % MODES.length];
      try { next === "system" ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, next); } catch (e) {}
      apply();
    });
    links.appendChild(btn);
    apply();
  });
})();
