// Feature search palette: "/" or Ctrl/⌘+K to open, ↑/↓ to move, Enter to open, Esc to close.
(() => {
  const D = window.DATA;
  if (!D) return;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PAGE = { rhel10: "index.html", rhel: "index.html", rhel8: "index.html", ocp: "openshift.html", ocpv: "openshift.html" };
  const SHORT = { rhel10: "RHEL", rhel: "RHEL", rhel8: "RHEL", ocp: "OpenShift", ocpv: "OCP Virt" };

  const index = [];
  for (const key of Object.keys(PAGE)) {
    for (const r of D[key] || []) {
      const rel = `${PAGE[key]}#release=${key}/${r.version}`;
      const label = `${SHORT[key]} ${r.version}`;
      index.push({ type: "Release", title: `${label}: ${r.theme}`, text: "", tag: label, href: rel });
      r.features.forEach((f, i) => index.push({ type: f.status && f.status !== "GA" ? f.status : "Feature", title: f.title, text: f.why, extra: f.area || "", tag: label, href: `${rel}/${i + 1}` }));
      for (const m of ((D.more || {})[key] || {})[r.version] || []) index.push({ type: m.kind, title: m.title, text: m.text, tag: label, href: `${rel}/more` });
    }
  }
  for (const t of D.tidbits || []) index.push({ type: "Tidbit", title: t.title, text: t.text, tag: (t.product || "").startsWith("ocp") ? "OpenShift" : "RHEL", href: `${(t.product || "").startsWith("ocp") ? "openshift.html" : "index.html"}#tidbits=${t.product}` });
  index.forEach(x => (x.hay = `${x.title} ${x.tag} ${x.type} ${x.extra || ""} ${x.text}`.toLowerCase()));

  const mac = /mac|iphone|ipad/i.test(navigator.userAgentData?.platform || navigator.userAgent);
  const links = document.querySelector(".navlinks");
  if (links) links.insertAdjacentHTML("afterbegin", `<button class="search-btn" type="button" aria-label="Search features" aria-keyshortcuts="/ Control+K Meta+K">🔍 <span>Search</span><kbd>${mac ? "⌘" : "Ctrl"} K</kbd></button>`);
  document.body.insertAdjacentHTML("beforeend", `<div class="sp" id="sp" hidden>
    <div class="sp-box" role="dialog" aria-modal="true" aria-label="Search features">
      <input id="spIn" type="search" placeholder="Search features, changes and tidbits… e.g. post-quantum, image mode, kubevirt" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="spList">
      <ul id="spList" role="listbox"></ul>
      <div class="sp-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span><span id="spCount"></span></div>
    </div></div>`);
  const sp = document.getElementById("sp"), input = document.getElementById("spIn"), list = document.getElementById("spList"), count = document.getElementById("spCount");
  let hits = [], sel = 0;

  const mark = (s, terms) => terms.reduce((h, t) => h.replace(new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"), "\u0001$1\u0002"), s);
  const hl = (s, terms) => esc(mark(s, terms)).replace(/\u0001/g, "<mark>").replace(/\u0002/g, "</mark>");

  function search() {
    const q = input.value.trim().toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);
    hits = !terms.length ? [] : index
      .filter(x => terms.every(t => x.hay.includes(t)))
      .map(x => ({ x, score: terms.reduce((s, t) => s + (x.title.toLowerCase().includes(t) ? 3 : 0) + (x.tag.toLowerCase().includes(t) ? 2 : 0), 0) + (x.type === "Feature" ? 1 : 0) }))
      .sort((a, b) => b.score - a.score).slice(0, 40).map(h => h.x);
    sel = 0;
    count.textContent = terms.length ? `${hits.length === 40 ? "40+" : hits.length} result${hits.length === 1 ? "" : "s"}` : `${index.length} items`;
    list.innerHTML = !terms.length ? `<li class="sp-empty">Type to search every release. Try <b>quantum</b>, <b>9.6</b> or <b>live migration</b>.</li>`
      : !hits.length ? `<li class="sp-empty">No matches.</li>`
      : hits.map((h, i) => `<li role="option" id="sp${i}" aria-selected="${i === 0}"><a href="${esc(h.href)}"><span class="sp-tag">${esc(h.tag)}</span><span class="sp-main"><b>${hl(h.title, terms)}</b>${h.text ? `<small>${hl(h.text.length > 140 ? h.text.slice(0, 140) + "…" : h.text, terms)}</small>` : ""}</span><span class="sp-type">${esc(h.type)}</span></a></li>`).join("");
    input.setAttribute("aria-activedescendant", hits.length ? "sp0" : "");
  }
  function move(d) {
    if (!hits.length) return;
    sel = (sel + d + hits.length) % hits.length;
    list.querySelectorAll("li").forEach((li, i) => li.setAttribute("aria-selected", i === sel));
    list.children[sel].scrollIntoView({ block: "nearest" });
    input.setAttribute("aria-activedescendant", "sp" + sel);
  }
  function open() { sp.hidden = false; document.body.classList.add("sp-open"); input.select(); input.focus(); search(); }
  function close() { sp.hidden = true; document.body.classList.remove("sp-open"); }

  input.addEventListener("input", search);
  input.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Enter" && hits[sel]) { e.preventDefault(); list.children[sel].querySelector("a").click(); }
  });
  list.addEventListener("click", e => { if (e.target.closest("a")) close(); });
  sp.addEventListener("mousedown", e => { if (e.target === sp) close(); });
  document.querySelector(".search-btn")?.addEventListener("click", open);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !sp.hidden) { e.preventDefault(); close(); return; }
    const typing = e.target.closest?.("input, textarea, select, [contenteditable]");
    if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) { e.preventDefault(); sp.hidden ? open() : close(); }
    else if (e.key === "/" && !typing && sp.hidden) { e.preventDefault(); open(); }
  }, true);
})();
