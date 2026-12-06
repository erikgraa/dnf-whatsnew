// Deprecated & removed tracker: everything on its way out, across releases.
// Items that share an `id` (a deprecation and its later removal) are shown as one row.
// Deep link: #rhel, #ocp or #ocpv.
(() => {
  const D = window.DATA;
  const $ = s => document.querySelector(s);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cmp = (a, b) => { const [a1, a2] = a.split(".").map(Number), [b1, b2] = b.split(".").map(Number); return a1 - b1 || a2 - b2; };
  const LINK_ICON = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>`;

  const FAMILIES = {
    rhel: { label: "RHEL", name: "RHEL", keys: ["rhel8", "rhel", "rhel10"], page: "index.html" },
    ocp: { label: "OpenShift", name: "OpenShift", keys: ["ocp"], page: "openshift.html" },
    ocpv: { label: "Virtualization", name: "OpenShift Virtualization", keys: ["ocpv"], page: "openshift.html" },
  };
  const state = { fam: "rhel", status: "", area: "", q: "", on: "" };

  // One row per thing: { title, text, area, replacement, dep: {v, key, source}, rem: {v, key, source} }
  function rows(fam) {
    const F = FAMILIES[fam], byId = new Map(), out = [];
    for (const key of F.keys) {
      for (const [v, items] of Object.entries((D.more || {})[key] || {})) {
        for (const m of items) {
          if (m.kind !== "Deprecated" && m.kind !== "Removed") continue;
          const at = { v, key, source: m.source, href: `${F.page}#release=${key}/${v}/more` };
          const slot = m.kind === "Deprecated" ? "dep" : "rem";
          let row = m.id && byId.get(m.id);
          if (!row) { row = { id: m.id, title: m.title, text: m.text, area: m.area, replacement: m.replacement }; out.push(row); if (m.id) byId.set(m.id, row); }
          row[slot] = at;
          // Prefer the removal's wording and replacement: it describes the end state.
          if (slot === "rem") Object.assign(row, { title: m.title, text: m.text, area: m.area || row.area, replacement: m.replacement || row.replacement });
          else if (!row.replacement) row.replacement = m.replacement;
        }
      }
    }
    const last = r => (r.rem || r.dep).v;
    return out.sort((a, b) => cmp(last(b), last(a)) || a.title.localeCompare(b.title));
  }

  const versionsOf = fam => FAMILIES[fam].keys.flatMap(k => (D[k] || []).map(r => r.version)).sort(cmp);

  function readHash() {
    const h = location.hash.slice(1);
    if (FAMILIES[h]) state.fam = h;
  }

  function controls(all) {
    $("#dpFam").innerHTML = Object.entries(FAMILIES).map(([k, F]) =>
      `<button type="button" class="tlp-fam" data-fam="${k}" aria-pressed="${k === state.fam}">${esc(F.label)}</button>`).join("");
    const vs = versionsOf(state.fam);
    if (state.on && !vs.includes(state.on)) state.on = "";
    $("#dpOn").innerHTML = `<option value="">Any version</option>` + vs.map(v => `<option value="${v}"${v === state.on ? " selected" : ""}>${esc(FAMILIES[state.fam].name)} ${v}</option>`).join("");
    const n = s => all.filter(r => s === "dep" ? !r.rem : s === "rem" ? !!r.rem : true).length;
    $("#dpStatus").innerHTML = [["", "All", n("")], ["dep", "Still there (deprecated)", n("dep")], ["rem", "Removed", n("rem")]].map(([k, l, c]) =>
      `<button type="button" class="kchip ${k === "dep" ? "k-deprecated" : k === "rem" ? "k-removed" : ""}" data-status="${k}" aria-pressed="${state.status === k}">${esc(l)} <b>${c}</b></button>`).join("");
    const areas = Object.entries(all.reduce((a, r) => (a[r.area || "Other"] = (a[r.area || "Other"] || 0) + 1, a), {})).sort((a, b) => b[1] - a[1]);
    if (state.area && !areas.some(([a]) => a === state.area)) state.area = "";
    $("#dpAreas").innerHTML = [["", "All areas", all.length], ...areas.map(([a, c]) => [a, a, c])].map(([k, l, c]) =>
      `<button type="button" class="kchip" data-area="${esc(k)}" aria-pressed="${state.area === k}">${esc(l)} <b>${c}</b></button>`).join("");
  }

  function render() {
    const all = rows(state.fam), F = FAMILIES[state.fam];
    controls(all);
    const q = state.q.trim().toLowerCase();
    const list = all.filter(r =>
      (!state.status || (state.status === "dep" ? !r.rem : !!r.rem)) &&
      (!state.area || (r.area || "Other") === state.area) &&
      // "I'm on X": hide what's already gone in X; everything else is still ahead of you.
      (!state.on || !r.rem || cmp(r.rem.v, state.on) > 0) &&
      (!q || `${r.title} ${r.text} ${r.area} ${r.replacement || ""}`.toLowerCase().includes(q)));
    $("#dpCount").textContent = `${list.length} of ${all.length}`;
    const step = (s, label, cls) => s ? `<a class="dp-step ${cls}" href="${esc(s.href)}" title="Open the ${esc(s.v)} release"><span>${label}</span> <b>${esc(s.v)}</b></a>` : "";
    const ahead = r => state.on && r.rem && cmp(r.rem.v, state.on) > 0 ? `<span class="badge kind k-removed" title="Still in ${esc(state.on)}; gone once you upgrade to ${esc(r.rem.v)}">Ahead of you</span>` : "";
    $("#dpList").innerHTML = list.length ? list.map(r => `<li>
      <div class="dp-steps">${step(r.dep, "Deprecated", "dep")}${r.dep && r.rem ? `<span class="dp-arrow" aria-hidden="true">→</span>` : ""}${step(r.rem, "Removed", "rem")}</div>
      <div class="more-body"><h4>${esc(r.title)}</h4><p>${esc(r.text)}</p>
        ${r.replacement ? `<p class="up-use">Use instead: <b>${esc(r.replacement)}</b></p>` : ""}
        <div class="more-badges dp-meta">${r.area ? `<span class="badge area">${esc(r.area)}</span>` : ""}${ahead(r)}</div></div>
      <div class="dp-src">${[...new Set([r.dep?.source, r.rem?.source].filter(Boolean))].map(u => `<a class="more-src" href="${esc(u)}" target="_blank" rel="noopener" title="Source" aria-label="Source for ${esc(r.title)}">${LINK_ICON}</a>`).join("")}</div>
    </li>`).join("") : `<li class="dp-empty">Nothing matches. Try another area or clear the search.</li>`;
    document.title = `dnf whatsnew · ${F.name} deprecations`;
    $("#dpTitle").textContent = F.name;
  }

  $("#dpFam").addEventListener("click", e => {
    const b = e.target.closest("[data-fam]");
    if (!b || b.dataset.fam === state.fam) return;
    Object.assign(state, { fam: b.dataset.fam, area: "", on: "" });
    history.replaceState(null, "", "#" + state.fam);
    render();
  });
  document.addEventListener("click", e => {
    const s = e.target.closest("[data-status]"), a = e.target.closest("[data-area]");
    if (s) { state.status = s.dataset.status; render(); }
    if (a) { state.area = a.dataset.area; render(); }
  });
  $("#dpOn").addEventListener("change", e => { state.on = e.target.value; render(); });
  $("#dpQ").addEventListener("input", e => { state.q = e.target.value; render(); });
  addEventListener("hashchange", () => { readHash(); render(); });

  readHash();
  render();
})();
