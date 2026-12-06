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

  const state = { family: location.hash.includes("openshift") ? "openshift" : "rhel", view: location.hash.includes("support") ? "support" : "releases", lanes: null, older: false };
  const SUPPORT = {
    rhel: { key: "rhel", name: v => "RHEL " + v, labels: ["Full support", "Maintenance", "Extended Life (add-on)"], short: "ELS",
      lede: "Each major gets five years of full support and five of maintenance, then optional Extended Life Support. Where each one stands today." },
    openshift: { key: "ocp", name: v => v, labels: ["Full support", "Maintenance", "EUS (add-on)"], short: "EUS",
      lede: "Each minor gets full support until shortly after the next one ships, then maintenance. Some even-numbered releases add Extended Update Support. OpenShift Virtualization follows its OpenShift version." },
  };
  const hash = () => [state.family === "openshift" && "openshift", state.view === "support" && "support"].filter(Boolean).join("-");

  function rowsFor(fam) {
    const F = FAMILIES[fam], rows = [];
    F.products.forEach(([key, lane, label, page], p) => {
      const list = D[key] || [];
      list.forEach((r, i) => rows.push({
        lane, version: r.version, date: r.date, theme: r.theme, current: true, prefix: fam === "openshift" ? label + " " : "",
        latest: i === list.length - 1 && (fam === "openshift" || p === 0), latestOf: i === list.length - 1 ? label : null,
        codename: fam === "rhel" && L ? L.codenames[lane] : null,
        features: r.features.map(f => f.title), href: `${page}#release=${key}/${r.version}`, id: `${key}/${r.version}`,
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
    document.querySelectorAll("[data-family]").forEach(b => b.setAttribute("aria-selected", b.dataset.family === state.family));
    document.querySelectorAll("[data-view]").forEach(b => b.setAttribute("aria-selected", b.dataset.view === state.view));
    $("#tlpAccent").textContent = state.view === "support" ? "support" : "timeline";
    $("#tlpTitle").textContent = F.title;
    // Releases and Tidbits in the nav go to the family being viewed.
    const page = state.family === "openshift" ? "openshift.html" : "index.html";
    $("#navReleases")?.setAttribute("href", page + "#releases");
    $("#navTidbits")?.setAttribute("href", page + "#tidbits");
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
      const sub = [r.label && r.lane !== "rhl" ? r.label : "", r.kernel ? `kernel ${r.kernel}` : "", r.approx ? "approximate date" : ""].filter(Boolean).join(" · ");
      return `<div class="tlp-card legacy" style="--c:${c}"><div class="tlp-ver">${esc(name)}${r.codename ? `<span class="codename">${esc(r.codename)}</span>` : ""}</div><div class="tlp-body">${sub ? `<p class="tlp-sub">${esc(sub)}</p>` : ""}</div>${r.source ? `<a class="tlp-src" href="${esc(r.source)}" target="_blank" rel="noopener">source ↗</a>` : ""}</div>`;
    }
    const feats = r.features.slice(0, 3).map(f => `<li>${esc(f)}</li>`).join("") + (r.features.length > 3 ? `<li class="more-n">+${r.features.length - 3} more</li>` : "");
    const tag = (r.latest ? `<span class="tl-latest">Latest</span>` : r.latestOf ? `<span class="tlp-final">Latest ${esc(r.latestOf)}</span>` : "")
      + (r.id && window.Seen && Seen.isNew(r.id) ? `<span class="tlp-new" title="New since your last visit">New</span>` : "");
    return `<a class="tlp-card" style="--c:${c}" href="${esc(r.href)}">
      <div class="tlp-ver">${r.prefix ? `<small>${esc(r.prefix)}</small>` : ""}${esc(r.version)}${r.codename ? `<span class="codename">${esc(r.codename)}</span>` : ""}${tag}</div>
      <div class="tlp-body"><p class="tlp-theme">${esc(r.theme)}</p><ul>${feats}</ul></div>
      <span class="tlp-go">Slides →</span></a>`;
  }

  function support() {
    const S = SUPPORT[state.family], rows = (window.LIFECYCLE || {})[S.key] || [];
    const today = new Date().toISOString().slice(0, 10);
    const yr = d => { const t = Date.parse(d + "T00:00:00Z"), y = new Date(t).getUTCFullYear(); return y + (t - Date.UTC(y, 0, 1)) / 31557600000; };
    const from = Math.floor(Math.min(...rows.map(r => yr(r.release)))), to = Math.ceil(Math.max(...rows.map(r => yr(r.extended || r.maintenance))));
    const span = to - from, pct = d => ((yr(d) - from) / span * 100).toFixed(2) + "%", width = (a, b) => ((yr(b) - yr(a)) / span * 100).toFixed(2) + "%";
    const step = span > 12 ? 5 : span > 6 ? 2 : 1, ticks = [];
    for (let y = Math.ceil(from / step) * step; y <= to; y += step) ticks.push(`<span style="left:${(y - from) / span * 100}%">${y}</span>`);
    const mon = d => fmt(d, { month: "short", year: "numeric" });
    const now = `<div class="lc-now" style="left:${pct(today)}"></div>`;
    const html = rows.map(r => {
      const ends = [r.full, r.maintenance, r.extended].filter(Boolean), starts = [r.release, r.full, r.maintenance], cls = ["full", "maint", "ext"];
      const segs = ends.map((e, i) => `<div class="lc-seg ${cls[i]}${i === ends.length - 1 ? " last" : ""}" style="left:${pct(starts[i])};width:${width(starts[i], e)}" title="${S.labels[i]}: ${fmt(starts[i], { day: "numeric", month: "short", year: "numeric" })} – ${fmt(e, { day: "numeric", month: "short", year: "numeric" })}"></div>`).join("");
      const [st, sc, until] = today < r.release ? ["Upcoming", "s-full", r.release] : today < r.full ? ["Full support", "s-full", r.full] : today < r.maintenance ? ["Maintenance", "s-maint", r.maintenance]
        : r.extended && today < r.extended ? [S.short + " only", "s-ext", r.extended] : ["End of life", "s-eol", null];
      return `<div class="lc-row${sc === "s-eol" ? " eol" : ""}"><div class="lc-name">${esc(S.name(r.version))}<small>${mon(r.release)}</small></div><div class="lc-track">${segs}${now}</div><span class="lc-status ${sc}">${st}${until ? " → " + mon(until) : ""}</span></div>`;
    }).join("");
    $("#tlpSupport").innerHTML = `<div class="lc-legend"><span><i class="full"></i>${S.labels[0]}</span><span><i class="maint"></i>${S.labels[1]}</span><span><i class="ext"></i>${S.labels[2]}</span><span><i class="today"></i>Today</span></div>
      <div class="lc-axisrow"><span></span><div class="lc-axis">${ticks.join("")}</div><span></span></div>${html}
      <p class="lc-note">Hover a bar for exact dates. Dates from <a href="https://endoflife.date/${state.family === "rhel" ? "rhel" : "red-hat-openshift"}">endoflife.date</a>; check Red Hat's <a href="https://access.redhat.com/support/policy/updates/${state.family === "rhel" ? "errata" : "openshift"}">life cycle policy</a> for the details.</p>`;
  }

  function render() {
    const F = FAMILIES[state.family];
    if (!state.lanes) state.lanes = new Set(F.products.map(p => p[1]));
    header();
    const sup = state.view === "support";
    ["#tlpFilters", "#tlpLanes", "#tlp"].forEach(s => ($(s).hidden = sup));
    $("#tlpSupport").hidden = !sup;
    if (sup) { $("#tlpLede").textContent = SUPPORT[state.family].lede; return support(); }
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
    history.replaceState(null, "", hash() ? "#" + hash() : location.pathname);
    render();
  });
  $("#tlpView").addEventListener("click", e => {
    const b = e.target.closest(".tlp-fam");
    if (!b || b.dataset.view === state.view) return;
    state.view = b.dataset.view;
    history.replaceState(null, "", hash() ? "#" + hash() : location.pathname);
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
