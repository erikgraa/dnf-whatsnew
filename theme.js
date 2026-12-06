// Tabs: every [role=tablist] gets the standard keyboard pattern. Arrow keys (and Home/End) move to and
// select the next tab, and only the selected tab is in the Tab order (roving tabindex).
(function () {
  function tabsOf(list) { return Array.prototype.filter.call(list.querySelectorAll('[role="tab"]'), function (t) { return t.closest('[role="tablist"]') === list && !t.disabled; }); }
  function sync(list) {
    var tabs = tabsOf(list), sel = tabs.filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0] || tabs[0];
    tabs.forEach(function (t) { t.tabIndex = t === sel ? 0 : -1; });
  }
  function syncAll() { Array.prototype.forEach.call(document.querySelectorAll('[role="tablist"]'), sync); }
  document.addEventListener("keydown", function (e) {
    var tab = e.target.closest && e.target.closest('[role="tab"]'), list = tab && tab.closest('[role="tablist"]');
    if (!list || e.altKey || e.ctrlKey || e.metaKey) return;
    var tabs = tabsOf(list), i = tabs.indexOf(tab), n = tabs.length, to = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") to = (i + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") to = (i - 1 + n) % n;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = n - 1;
    if (to < 0) return;
    e.preventDefault();
    tabs[to].click();
    // The click may re-render the tablist; focus whatever tab is selected afterwards.
    var after = tabsOf(list).filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0] || tabs[to];
    if (after.isConnected) after.focus();
    else { var again = list.querySelector('[role="tab"][aria-selected="true"]'); if (again) again.focus(); }
  });
  var queued = false;
  new MutationObserver(function () {
    if (queued) return; queued = true;
    requestAnimationFrame(function () { queued = false; syncAll(); });
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-selected"] });
  document.addEventListener("DOMContentLoaded", syncAll);
})();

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
