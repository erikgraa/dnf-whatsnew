(() => {
  const D = window.DATA;
  const L = D.legacy || null;
  const $ = s => document.querySelector(s);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (d, opt) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", ...opt });
  const ver = v => v.split(".").map(Number);

  // Each family: its products as [data key, lane id, chip label, page with slides].
  const FAMILIES = {
    rhel: {
      title: "RHEL", lede: "RHEL 8, 9 and 10 side by side. Releases that shipped on the same day sit together. Click a release to open its slides.",
      products: [["rhel10", "10", "RHEL 10", "index.html"], ["rhel", "9", "RHEL 9", "index.html"], ["rhel8", "8", "RHEL 8", "index.html"]],
      legacy: true,
    },
    openshift: {
      title: "OpenShift", lede: "OpenShift and OpenShift Virtualization releases side by side. Click a release to open its slides.",
      products: [["ocp", "ocp", "OpenShift", "openshift.html"], ["ocpv", "virt", "Virtualization", "openshift.html"]],
      legacy: false,
    },
  };
  const COLORS = { "10": "#ee0000", "9": "#ff7a59", "8": "#f5b942", "7": "#9aa4b2", "6": "#8590a0", "5": "#76808f", "4": "#69727f", "3": "#5d6570", "2": "#525963", rhl: "#7d6b8f", ocp: "#ee0000", virt: "#58a6ff" };
  const LANE_LABEL = { rhl: "RHL", ocp: "OCP", virt: "Virt" };

  const state = { family: location.hash === "#openshift" ? "openshift" : "rhel", lanes: null, older: false };

  function rowsFor(fam) {
    const F = FAMILIES[fam], rows = [];
    F.products.forEach(([key, lane, label, page], p) => {
      const list = D[key] || [];
      list.forEach((r, i) => rows.push({
        lane, version: r.version, date: r.date, theme: r.theme, current: true, prefix: fam === "openshift" ? label + " " : "",
        latest: i === list.length - 1 && (fam === "openshift" || p === 0), latestOf: i === list.length - 1 ? label : null,
        features: r.features.map(f => f.title), href: `${page}#release=${key}/${r.version}`,
      }));
    });
    if (F.legacy && L) {
      L.rhel.forEach(r => rows.push({ lane: r.version.split(".")[0], version: r.version, label: r.label, date: r.date, kernel: r.kernel, source: r.source, codename: L.codenames[r.version.split(".")[0]] }));
      L.rhl.filter(r => r.type !== "beta").forEach(r => rows.push({ lane: "rhl", version: r.version, label: "Red Hat Linux " + r.version, date: r.date, approx: r.approx, codename: r.codename, source: r.source }));
    }
    return rows;
  }

  function header() {
    const F = FAMILIES[state.family];
    document.querySelectorAll(".tlp-fam").forEach(b => b.setAttribute("aria-selected", b.dataset.family === state.family));
    $("#tlpTitle").textContent = F.title;
    $("#tlpLede").textContent = F.lede;
    document.title = `dnf whatsnew · ${F.title} timeline`;
  }

  function filters(F) {
    const chips = F.products.map(([, lane, label]) => `<button class="kchip tlp-chip" data-lane="${lane}" aria-pressed="${state.lanes.has(lane)}" style="--k:${COLORS[lane]}">${esc(label)}</button>`).join("");
    const toggle = F.legacy && L ? `<label class="tlp-toggle"><input type="checkbox" id="olderToggle" ${state.older ? "checked" : ""}><span class="sw" aria-hidden="true"></span>Show older &amp; end-of-life releases <small>(RHEL ${esc(L.rhel[0].version)}–7, Red Hat Linux)</small></label>` : "";
    $("#tlpFilters").innerHTML = `<div class="tlp-chips">${chips}</div>${toggle}`;
  }

  function lanes(list, F) {
    const order = F.products.map(p => p[1]);
    const ids = [...new Set(list.map(r => r.lane))].sort((a, b) => {
      const ia = order.indexOf(a), ib = order.indexOf(b);
      if (ia >= 0 || ib >= 0) return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
      return (a === "rhl") - (b === "rhl") || +b - +a;
    });
    const t = list.map(r => +new Date(r.date));
    const y0 = new Date(Math.min(...t)).getUTCFullYear(), y1 = new Date(Math.max(...t)).getUTCFullYear() + 1;
    const x = d => ((+new Date(d) - Date.UTC(y0, 0, 1)) / (Date.UTC(y1, 0, 1) - Date.UTC(y0, 0, 1)) * 100).toFixed(2) + "%";
    const step = y1 - y0 > 16 ? 4 : y1 - y0 > 8 ? 2 : 1;
    const years = [];
    for (let y = y0; y <= y1; y += step) years.push(`<span style="left:${x(y + "-01-01")}">${y}</span>`);
    const when = r => fmt(r.date, { day: "numeric", month: "short", year: "numeric" });
    const newest = list.filter(r => r.current).sort((a, b) => b.date.localeCompare(a.date))[0];
    $("#tlpLanes").innerHTML = ids.map(m => {
      const rs = list.filter(r => r.lane === m).sort((a, b) => a.date.localeCompare(b.date));
      const span = Date.UTC(y1, 0, 1) - Date.UTC(y0, 0, 1);
      const labelled = new Set();
      let lastPos = Infinity;
      rs.map((r, i) => [r, i]).reverse().forEach(([r, i]) => {
        if (!(i === rs.length - 1 || /^\d+(\.0)?$/.test(r.version) || i === 0)) return;
        const pos = +new Date(r.date) / span * 1100;
        if (lastPos - pos > 34) { labelled.add(r); lastPos = pos; }
      });
      const dots = rs.map((r, i) => {
        const latest = i === rs.length - 1, major = /^\d+(\.0)?$/.test(r.version) || i === 0;
        const cls = [major && "major", latest && "latest", !r.current && "old", r === newest && "newest"].filter(Boolean).join(" ");
        const name = r.version;
        const tag = labelled.has(r) ? `<em>${esc(name)}${r === newest ? " ★" : ""}</em>` : "";
        const el = r.href ? "a" : "span";
        return `<${el} class="dot ${cls}" style="left:${x(r.date)};--c:${COLORS[m]}"${r.href ? ` href="${esc(r.href)}"` : ""} title="${esc(r.label || r.prefix + r.version)} · ${when(r)}${latest ? " · latest in lane" : ""}"><i></i>${tag}</${el}>`;
      }).join("");
      return `<div class="lane"><b style="color:${COLORS[m]}">${LANE_LABEL[m] || m}</b><div class="lane-track">${dots}</div></div>`;
    }).join("") + `<div class="lane lane-axis"><b></b><div class="lane-track">${years.join("")}</div></div>`
      + `<div class="lane-legend"><span><i class="lg major"></i>Major release (X.0) or first in lane</span><span><i class="lg"></i>Minor release</span><span><i class="lg latest"></i>Latest in lane</span><span>★ Newest overall</span></div>`;
  }

  function card(r) {
    const c = COLORS[r.lane];
    if (!r.current) {
      const name = r.lane === "rhl" ? `RHL ${r.version}` : r.version;
      const sub = [r.label && r.lane !== "rhl" ? r.label : "", r.codename ? `“${r.codename}”` : "", r.kernel ? `kernel ${r.kernel}` : "", r.approx ? "approximate date" : ""].filter(Boolean).join(" · ");
      return `<div class="tlp-card legacy" style="--c:${c}"><div class="tlp-ver">${esc(name)}</div><div class="tlp-body">${sub ? `<p class="tlp-sub">${esc(sub)}</p>` : ""}</div>${r.source ? `<a class="tlp-src" href="${esc(r.source)}" target="_blank" rel="noopener">source ↗</a>` : ""}</div>`;
    }
    const feats = r.features.slice(0, 3).map(f => `<li>${esc(f)}</li>`).join("") + (r.features.length > 3 ? `<li class="more-n">+${r.features.length - 3} more</li>` : "");
    const tag = r.latest ? `<span class="tl-latest">Latest</span>` : r.latestOf ? `<span class="tlp-final">Latest ${esc(r.latestOf)}</span>` : "";
    return `<a class="tlp-card" style="--c:${c}" href="${esc(r.href)}">
      <div class="tlp-ver">${r.prefix ? `<small>${esc(r.prefix)}</small>` : ""}${esc(r.version)}${tag}</div>
      <div class="tlp-body"><p class="tlp-theme">${esc(r.theme)}</p><ul>${feats}</ul></div>
      <span class="tlp-go">Slides →</span></a>`;
  }

  function render() {
    const F = FAMILIES[state.family];
    if (!state.lanes) state.lanes = new Set(F.products.map(p => p[1]));
    header();
    filters(F);
    const list = rowsFor(state.family).filter(r => r.current ? state.lanes.has(r.lane) : state.older);
    if (!list.length) { $("#tlpLanes").innerHTML = ""; $("#tlp").innerHTML = `<li class="tlp-empty">Pick at least one product.</li>`; return; }
    lanes(list, F);
    const byDate = new Map();
    list.sort((a, b) => b.date.localeCompare(a.date) || ver(b.version)[0] - ver(a.version)[0] || ver(b.version)[1] - ver(a.version)[1])
      .forEach(r => byDate.set(r.date, [...(byDate.get(r.date) || []), r]));
    let year = null, html = "";
    for (const [date, rs] of byDate) {
      const y = date.slice(0, 4);
      if (y !== year) { html += `<li class="tlp-year">${y}</li>`; year = y; }
      html += `<li class="tlp-row${rs[0].current ? "" : " old"}"><time datetime="${date}">${fmt(date, { day: "numeric", month: "short" })}</time><span class="tlp-dot" style="--c:${COLORS[rs[0].lane]}"></span><div class="tlp-cards">${rs.map(card).join("")}</div></li>`;
    }
    $("#tlp").innerHTML = html;
  }

  $("#tlpFam").addEventListener("click", e => {
    const b = e.target.closest(".tlp-fam");
    if (!b || b.dataset.family === state.family) return;
    state.family = b.dataset.family; state.lanes = null;
    history.replaceState(null, "", state.family === "openshift" ? "#openshift" : location.pathname);
    render();
  });
  $("#tlpFilters").addEventListener("click", e => {
    const b = e.target.closest(".tlp-chip");
    if (!b) return;
    const m = b.dataset.lane;
    state.lanes.has(m) ? state.lanes.delete(m) : state.lanes.add(m);
    render();
  });
  $("#tlpFilters").addEventListener("change", e => { if (e.target.id === "olderToggle") { state.older = e.target.checked; render(); } });

  render();
})();
