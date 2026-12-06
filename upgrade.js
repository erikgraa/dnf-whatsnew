// Upgrade planner: pick two versions, list every change in between. Removals and deprecations come first.
// Deep link: #from=<key>/<version>&to=<key>/<version>, e.g. #from=rhel8/8.10&to=rhel10/10.1
(() => {
  const D = window.DATA;
  const $ = s => document.querySelector(s);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const mon = d => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
  const cmp = (a, b) => { const [a1, a2] = a.split(".").map(Number), [b1, b2] = b.split(".").map(Number); return a1 - b1 || a2 - b2; };
  const major = v => +v.split(".")[0];
  const LINK_ICON = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>`;
  const kindClass = k => "k-" + k.toLowerCase().replace(/\s+/g, "-");
  const LEAPP_PATHS = "https://access.redhat.com/articles/4263361";

  const FAMILIES = {
    rhel: { label: "RHEL", name: "RHEL", keys: ["rhel8", "rhel", "rhel10"], page: "index.html", leapp: true,
      note: "Each item comes from this site's summary of the release notes, not the full notes." },
    ocp: { label: "OpenShift", name: "OpenShift", keys: ["ocp"], page: "openshift.html",
      note: "Clusters update one minor at a time. Even an EUS-to-EUS update takes the control plane through every minor in between, so every release is listed." },
    ocpv: { label: "Virtualization", name: "OpenShift Virtualization", keys: ["ocpv"], page: "openshift.html",
      note: "OpenShift Virtualization follows your OpenShift version, so it updates one minor at a time with the cluster." },
  };
  const KEY_FAMILY = Object.fromEntries(Object.entries(FAMILIES).flatMap(([f, F]) => F.keys.map(k => [k, f])));

  // Every release of a family, oldest first, tagged with its data key.
  const releasesOf = fam => FAMILIES[fam].keys.flatMap(k => (D[k] || []).map(r => ({ ...r, key: k }))).sort((a, b) => cmp(a.version, b.version));

  // The releases an upgrade passes through.
  // Same major: every minor after `from`, up to `to`.
  // Across RHEL majors: Leapp goes one major at a time, and each X.0's notes are written against the previous major,
  // so the rest of the current major is skipped and every release of the majors in between is included.
  function path(fam, from, to) {
    const list = releasesOf(fam);
    if (!FAMILIES[fam].leapp || major(from) === major(to)) return list.filter(r => cmp(r.version, from) > 0 && cmp(r.version, to) <= 0);
    return list.filter(r => major(r.version) > major(from) && cmp(r.version, to) <= 0);
  }

  const state = { fam: "rhel", from: null, to: null };

  function defaults(fam) {
    const list = releasesOf(fam);
    if (fam === "rhel") {
      const last8 = list.filter(r => major(r.version) === 8).at(-1);
      return { from: (last8 || list[0]).version, to: list.at(-1).version };
    }
    return { from: list[Math.max(0, list.length - 5)].version, to: list.at(-1).version };
  }

  function readHash() {
    const m = decodeURIComponent(location.hash).match(/^#from=([\w-]+)\/([\d.]+)&to=([\w-]+)\/([\d.]+)$/);
    const fam = m && KEY_FAMILY[m[1]];
    if (fam && KEY_FAMILY[m[3]] === fam) {
      const vs = releasesOf(fam).map(r => r.version);
      if (vs.includes(m[2]) && vs.includes(m[4]) && m[2] !== m[4]) {
        const [from, to] = cmp(m[2], m[4]) < 0 ? [m[2], m[4]] : [m[4], m[2]]; // a reversed link still means the same upgrade
        return Object.assign(state, { fam, from, to });
      }
    }
    Object.assign(state, { fam: "rhel" }, defaults("rhel"));
  }

  function writeHash() {
    const list = releasesOf(state.fam), key = v => list.find(r => r.version === v).key;
    history.replaceState(null, "", `#from=${key(state.from)}/${state.from}&to=${key(state.to)}/${state.to}`);
  }

  function pickers() {
    const list = releasesOf(state.fam);
    $("#upFam").innerHTML = Object.entries(FAMILIES).map(([k, F]) =>
      `<button type="button" class="tlp-fam" data-fam="${k}" aria-pressed="${k === state.fam}">${esc(F.label)}</button>`).join("");
    const opt = (r, sel) => `<option value="${esc(r.version)}"${sel ? " selected" : ""}>${esc(r.version)} · ${mon(r.date)}</option>`;
    $("#upFrom").innerHTML = list.slice(0, -1).map(r => opt(r, r.version === state.from)).join("");
    $("#upTo").innerHTML = list.filter(r => cmp(r.version, state.from) > 0).map(r => opt(r, r.version === state.to)).join("");
    const F = FAMILIES[state.fam];
    $("#upFromH").textContent = `${F.name} ${state.from}`;
    $("#upToH").textContent = state.to;
    document.title = `dnf whatsnew · Upgrade ${F.name} ${state.from} → ${state.to}`;
  }

  function collect(rs) {
    const F = FAMILIES[state.fam];
    const rel = (r, tail) => `${F.page}#release=${r.key}/${r.version}/${tail}`;
    return rs.flatMap(r => [
      ...r.features.map((f, i) => ({ feature: true, status: f.status, title: f.title, text: f.why, area: f.area, source: f.source, r, href: rel(r, i + 1) })),
      ...(((D.more || {})[r.key] || {})[r.version] || []).map(m => ({ kind: m.kind, title: m.title, text: m.text, area: m.area, source: m.source, replacement: m.replacement, r, href: rel(r, "more") })),
    ]);
  }

  function item(i) {
    const kind = i.feature
      ? (i.status && i.status !== "GA" ? `<span class="badge tp">Tech Preview</span>` : "")
      : `<span class="badge kind ${kindClass(i.kind)}">${esc(i.kind)}</span>`;
    return `<li><div class="more-badges"><a class="up-rel" href="${esc(i.href)}" title="Open in the ${esc(i.r.version)} slides">${esc(i.r.version)}</a>${kind}${i.area ? `<span class="badge area">${esc(i.area)}</span>` : ""}</div>
      <div class="more-body"><h4>${esc(i.title)}</h4><p>${esc(i.text)}</p>${i.replacement ? `<p class="up-use">Use instead: <b>${esc(i.replacement)}</b></p>` : ""}</div>
      ${i.source ? `<a class="more-src" href="${esc(i.source)}" target="_blank" rel="noopener" title="Source" aria-label="Source for ${esc(i.title)}">${LINK_ICON}</a>` : ""}</li>`;
  }

  const section = (id, title, sub, items, empty) => `<section class="up-sec" id="${id}">
      <h2>${title} <span class="up-n">${items.length}</span></h2>${sub ? `<p class="section-sub">${sub}</p>` : ""}
      ${items.length ? `<ul class="more-list">${items.map(item).join("")}</ul>` : `<p class="up-empty">${empty}</p>`}</section>`;

  function pathStrip(rs) {
    const F = FAMILIES[state.fam];
    const crossing = F.leapp && major(state.from) !== major(state.to);
    let html = `<li class="up-stop here"><b>${esc(state.from)}</b><small>You are here</small></li>`, last = major(state.from);
    for (const r of rs) {
      if (major(r.version) !== last) {
        html += F.leapp ? `<li class="up-leapp" title="In-place upgrade with Leapp">Leapp → ${major(r.version)}</li>` : `<li class="up-leapp">${major(r.version)}.x</li>`;
        last = major(r.version);
      }
      html += `<li class="up-stop${r.version === state.to ? " goal" : ""}"><a href="${esc(`${F.page}#release=${r.key}/${r.version}`)}"><b>${esc(r.version)}</b><small>${mon(r.date)}</small></a></li>`;
    }
    const note = crossing
      ? `In-place upgrades go one major version at a time with Leapp${major(state.to) - major(state.from) > 1 ? `, so you'll stop on RHEL ${major(state.from) + 1} on the way` : ""}. RHEL ${major(state.to)}.0's changes are described against RHEL ${major(state.to) - 1}, so the rest of ${major(state.from)}.x is left out and ${major(state.to) - major(state.from) > 1 ? `every RHEL ${major(state.from) + 1} release is included` : "the list starts at " + major(state.to) + ".0"}. Which minor releases you can upgrade from and to is set by Red Hat's <a href="${LEAPP_PATHS}" target="_blank" rel="noopener">supported in-place upgrade paths</a>.`
      : F.note;
    return `<ol class="up-path" aria-label="Releases on this upgrade">${html}</ol><p class="up-note">${note}</p>`;
  }

  function render() {
    pickers();
    const rs = path(state.fam, state.from, state.to);
    const items = collect(rs);
    const by = k => items.filter(i => i.kind === k);
    const feats = items.filter(i => i.feature);
    const other = ["Enhancement", "Version update", "Tech Preview", "Bug fix"].map(k => [k, by(k)]).filter(([, l]) => l.length);
    const removed = by("Removed"), deprecated = by("Deprecated"), security = by("Security");
    // Target major of each Leapp step, e.g. 8.10 → 10.1 gives [9, 10].
    const hops = FAMILIES[state.fam].leapp ? Array.from({ length: major(state.to) - major(state.from) }, (_, i) => major(state.from) + i + 1) : [];
    // "The gist of …" walkthrough: Leapp when a RHEL path crosses a major version; always for OpenShift and Virtualization.
    const W = window.Walkthrough;
    const walk = !W ? null : state.fam === "rhel" ? (hops.length ? W.rhel(hops) : null) : W[state.fam](state.from, state.to);

    const stats = [
      [rs.length, `release${rs.length === 1 ? "" : "s"} crossed`],
      [removed.length, "removed"],
      [deprecated.length, "deprecated"],
      [feats.length, "new features"],
    ].map(([b, s]) => `<div class="stat"><b>${b}</b><span>${s}</span></div>`).join("");

    // Areas for the feature filter, most common first.
    const areas = Object.entries(feats.reduce((a, f) => (a[f.area || "Other"] = (a[f.area || "Other"] || 0) + 1, a), {})).sort((a, b) => b[1] - a[1]);
    const chips = [["", "All", feats.length], ...areas.map(([a, n]) => [a, a, n])].map(([k, l, n]) =>
      `<button type="button" class="kchip" data-area="${esc(k)}" aria-pressed="${k === ""}">${esc(l)} <b>${n}</b></button>`).join("");

    const check = state.fam === "rhel"
      ? `and run <code>leapp preupgrade</code>, which reports what will block or break your upgrade`
      : `and check the update recommendations with <code>oc adm upgrade</code> or in the web console`;
    $("#upOut").innerHTML = `
      <div class="up-warn" role="note"><b>⚠️ Not a complete list.</b> This shows the highlights this site summarizes, not every change in the release notes. Before you upgrade, read the official release notes for each release on the path ${check}.</div>
      <div class="stats up-stats">${stats}</div>
      ${pathStrip(rs)}
      ${walk ? `<section class="up-sec lp" id="up-walk"></section>` : ""}
      <nav class="up-jump" aria-label="Sections">${[["up-removed", "Removed", removed.length], ["up-deprecated", "Deprecated", deprecated.length], ["up-security", "Security", security.length], ["up-new", "New features", feats.length], ...(other.length ? [["up-other", "Other changes", other.reduce((n, [, l]) => n + l.length, 0)]] : [])]
        .map(([id, l, n]) => `<button type="button" data-jump="${id}">${l} <b>${n}</b></button>`).join("")}</nav>
      ${section("up-removed", "Removed", `Gone after the upgrade. Check that nothing you depend on is here. <a href="deprecations.html#${state.fam}">Every deprecation and removal →</a>`, removed, "Nothing removed that this site covers. Still check the release notes' <i>Removed functionality</i> chapter.")}
      ${section("up-deprecated", "Deprecated", "Still there, but on the way out. Plan replacements now.", deprecated, "Nothing deprecated that this site covers. Still check the release notes' <i>Deprecated functionality</i> chapter.")}
      ${section("up-security", "Security changes", "", security, "No security changes listed separately. Security features are under New features.")}
      <section class="up-sec" id="up-new"><h2>New features <span class="up-n">${feats.length}</span></h2>
        <div class="more-filters up-areas" role="group" aria-label="Filter by area">${chips}</div>
        <ul class="more-list" id="upFeats">${feats.map(item).join("")}</ul></section>
      ${other.length ? `<section class="up-sec" id="up-other"><h2>Other changes <span class="up-n">${other.reduce((n, [, l]) => n + l.length, 0)}</span></h2>
        ${other.map(([k, l]) => `<details class="up-more"><summary><span class="badge kind ${kindClass(k)}">${esc(k)}</span> ${l.length}</summary><ul class="more-list">${l.map(item).join("")}</ul></details>`).join("")}</section>` : ""}`;
    $("#upOut").dataset.feats = JSON.stringify(feats.map(f => f.area || "Other"));
    if (walk) Walkthrough.render($("#up-walk"), walk);
  }

  function update() { writeHash(); render(); }

  $("#upFam").addEventListener("click", e => {
    const b = e.target.closest("[data-fam]");
    if (!b || b.dataset.fam === state.fam) return;
    Object.assign(state, { fam: b.dataset.fam }, defaults(b.dataset.fam));
    update();
  });
  $("#upFrom").addEventListener("change", e => {
    state.from = e.target.value;
    if (cmp(state.to, state.from) <= 0) state.to = releasesOf(state.fam).at(-1).version;
    update();
  });
  $("#upTo").addEventListener("change", e => { state.to = e.target.value; update(); });
  $("#upOut").addEventListener("click", e => {
    const j = e.target.closest("[data-jump]");
    // Scroll instead of following #anchors, so the #from=…&to=… link stays in the address bar.
    if (j) return document.getElementById(j.dataset.jump)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    const b = e.target.closest("[data-area]");
    if (!b) return;
    b.parentElement.querySelectorAll("[data-area]").forEach(x => x.setAttribute("aria-pressed", x === b));
    const areas = JSON.parse($("#upOut").dataset.feats);
    [...$("#upFeats").children].forEach((li, i) => (li.hidden = !!b.dataset.area && areas[i] !== b.dataset.area));
  });
  addEventListener("hashchange", () => { if (location.hash.startsWith("#from=")) { readHash(); render(); } });

  readHash();
  render();
})();
