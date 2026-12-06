(() => {
  const D = window.DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtDate = d => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

  // Each page lists its products on <body data-products>; the first is the default.
  const PRODUCTS = document.body.dataset.products.split(",");
  const isOpenShiftPage = PRODUCTS.some(p => p.startsWith("ocp"));
  const state = { product: PRODUCTS[0], release: 0, slide: 0, timer: null };

  const DATES_URL = "https://access.redhat.com/articles/3078";
  function srcLabel(url) {
    const u = new URL(url);
    let m;
    if ((m = url.match(/\/(\d+\.\d+)_release_notes/))) return `RHEL ${m[1]} release notes`;
    if ((m = url.match(/ocp-(\d+)-(\d+)-release-notes/))) return `OpenShift ${m[1]}.${m[2]} release notes`;
    if ((m = url.match(/virt-(\d+)-(\d+)-release-notes/))) return `OpenShift Virtualization ${m[1]}.${m[2]} release notes`;
    if (url.includes("articles/3078")) return "RHEL release dates";
    if (url.includes("policy/updates/errata")) return "RHEL life cycle";
    if (url.includes("redhat.com/en/blog")) return "Red Hat blog (launch announcement)";
    if (u.hostname.endsWith("wikipedia.org")) return "Wikipedia";
    if (url.includes("kubevirt.io/user-guide")) return "KubeVirt user guide";
    if (u.hostname === "kubevirt.io") return "KubeVirt project";
    return u.hostname;
  }
  const srcLinks = (urls, label = "Sources") => {
    const list = [...new Set(urls.filter(Boolean))];
    return list.length ? `<p class="source"><span class="source-label">${list.length > 1 ? label : "Source"}</span>${list.map(u =>
      `<a class="src-chip" href="${esc(u)}" target="_blank" rel="noopener">${esc(srcLabel(u))} <span aria-hidden="true">↗</span></a>`).join("")}</p>` : "";
  };
  const LINK_ICON = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>`;
  const statusBadge = (s, mini) => s ? `<span class="badge ${s === "GA" ? "ga" : "tp"}${mini ? " mini" : ""}">${s === "GA" ? "GA" : mini ? "TP" : "Tech Preview"}</span>` : "";
  function featureBadges(f) {
    const b = [statusBadge(f.status)];
    if (f.area) b.push(`<span class="badge area">${esc(f.area)}</span>`);
    [["shell", "$_ Shell"], ["ansible", "▶ Ansible"], ["yaml", "{ } YAML"]].forEach(([k, l]) => f[k] && b.push(`<span class="badge how">${l}</span>`));
    if (f.source && f.source.includes("redhat.com/en/blog")) b.push(`<span class="badge warn" title="Release notes not yet published; based on the launch announcement">Announcement</span>`);
    return `<div class="badges">${b.join("")}</div>`;
  }

  // Minimal highlighter: comments, YAML keys / shell keywords, quoted strings.
  function highlight(code, lang) {
    return code.split("\n").map(line => {
      const e = esc(line);
      if (/^\s*#/.test(line)) return `<span class="c">${e}</span>`;
      let out = e.replace(/(&quot;.*?&quot;|&#39;.*?&#39;)/g, '<span class="s">$1</span>');
      if (lang === "ansible" || lang === "yaml") out = out.replace(/^(\s*-?\s*)([\w.]+):/, '$1<span class="k">$2</span>:');
      else out = out.replace(/^(\s*)(sudo|dnf|systemctl|oc|virtctl|podman|bootc|update-crypto-policies|firewall-cmd|ansible-playbook|ansible-galaxy)\b/, '$1<span class="k">$2</span>');
      return out;
    }).join("\n");
  }

  function stats() {
    const ver = v => v.split(".").map(Number);
    const all = PRODUCTS.flatMap(k => D[k] || []).sort((a, b) => a.date.localeCompare(b.date) || ver(a.version)[0] - ver(b.version)[0] || ver(a.version)[1] - ver(b.version)[1]);
    const feats = all.reduce((n, r) => n + r.features.length, 0);
    const dates = all.map(r => +new Date(r.date));
    const years = ((Math.max(...dates) - Math.min(...dates)) / 3.156e10).toFixed(1);
    $("#stats").innerHTML = [
      [all.length, isOpenShiftPage ? "OpenShift & Virtualization releases" : "RHEL 10, 9 & 8 minor releases"],
      [`${all[0].version} → ${all.at(-1).version}`, "first to latest"],
      [feats, "highlights explained"],
      [years + " yrs", "of releases covered"],
    ].map(([b, s]) => `<div class="stat"><b>${b}</b><span>${s}</span></div>`).join("");
  }

  function releases() { return D[state.product]; }

  // "New since your last visit" (seen.js): dots on the strip and tabs, a note in the hero, and a release
  // counts as seen once its slides have been on screen for a moment.
  const NEW_DOT = `<span class="new-dot" title="New since your last visit"><span class="sr-only">New</span></span>`;
  const isNew = id => !!window.Seen && Seen.isNew(id);
  const SHORT = { rhel10: "RHEL", rhel: "RHEL", rhel8: "RHEL", ocp: "OpenShift", ocpv: "Virtualization" };
  let deckVisible = false, seenTimer = null;
  function noteSeen() {
    clearTimeout(seenTimer);
    if (!deckVisible || !window.Seen) return;
    const id = `${state.product}/${releases()[state.release].version}`;
    seenTimer = setTimeout(() => Seen.mark(id), 1500);
  }
  function renderTabDots() {
    document.querySelectorAll(".product-tab").forEach(t => {
      t.querySelector(".new-dot")?.remove();
      if (window.Seen && Seen.listNew([t.dataset.product]).length) t.insertAdjacentHTML("beforeend", NEW_DOT);
    });
  }
  function renderSeenNote() {
    const box = $("#seenNote");
    if (!box || !window.Seen) return;
    // Newest first: by release date, then by version (10.3 before 9.9 when they ship the same day).
    const rel = id => { const [k, v] = id.split("/"); return { date: ((D[k] || []).find(r => r.version === v) || {}).date || "", v: v.split(".").map(Number) }; };
    const ids = Seen.listNew(PRODUCTS).sort((a, b) => { const x = rel(a), y = rel(b); return y.date.localeCompare(x.date) || y.v[0] - x.v[0] || y.v[1] - x.v[1]; });
    box.hidden = !ids.length;
    if (!ids.length) { box.innerHTML = ""; return; }
    const links = ids.map(id => { const [k, v] = id.split("/"); return `<a href="#release=${esc(id)}">${esc(SHORT[k])} ${esc(v)}</a>`; }).join(", ");
    box.innerHTML = `<span class="new-dot" aria-hidden="true"></span><span><b>${ids.length} new release${ids.length === 1 ? "" : "s"}</b> since your last visit: ${links}.</span> <button type="button" class="linklike" data-seen-all>Mark all as seen</button> <small>Remembered in this browser only.</small>`;
  }

  function renderTimeline() {
    const code = codename();
    $("#productCodename").hidden = !code;
    if (code) $("#productCodename").innerHTML = `<span>Codename</span> ${esc(code)}`;
    $("#productBlurb").textContent = D.blurbs[state.product];
    $("#blurbSources").innerHTML = srcLinks((D.blurbSources || {})[state.product] || []);
    $("#timeline").innerHTML = releases().map((r, i) =>
      `<button class="tl-item" role="tab" aria-selected="${i === state.release}" aria-controls="deck" data-i="${i}"><b>${esc(r.version)}</b><small>${fmtDate(r.date).replace(/^\d+ /, "")}</small>${i === releases().length - 1 ? `<span class="tl-latest">Latest</span>` : ""}${isNew(`${state.product}/${r.version}`) ? NEW_DOT : ""}</button>`
    ).join("");
    // Scroll only the timeline strip; scrollIntoView would also scroll the page on load.
    const tl = $("#timeline"), sel = $(".tl-item[aria-selected=true]");
    if (sel && tl.scrollWidth > tl.clientWidth) tl.scrollTo({ left: sel.offsetLeft - (tl.clientWidth - sel.offsetWidth) / 2, behavior: "smooth" });
  }

  function enablePanel(f, idx) {
    const tabs = [];
    if (f.shell) tabs.push(["shell", "Shell", f.shell]);
    if (f.ansible) tabs.push(["ansible", "Ansible", f.ansible]);
    if (f.yaml) tabs.push(["yaml", "YAML", f.yaml]);
    if (!tabs.length) return f.note ? `<p class="no-enable">${esc(f.note)}</p>` : "";
    return `<div class="enable" data-f="${idx}">
      <div class="enable-tabs" role="tablist">
        ${tabs.map(([k, l], i) => `<button role="tab" data-tab="${k}" aria-selected="${i === 0}" aria-controls="pane-${idx}-${k}">${l}</button>`).join("")}
        <button class="copy" data-copy>Copy</button>
      </div>
      ${tabs.map(([k, , code], i) => `<pre data-pane="${k}" id="pane-${idx}-${k}" role="tabpanel" ${i ? "hidden" : ""}><code>${highlight(code, k)}</code></pre>`).join("")}
    </div>${f.note ? `<p class="no-enable">${esc(f.note)}</p>` : ""}`;
  }

  function renderSlides() {
    const r = releases()[state.release];
    const productName = D.names[state.product];
    const meta = [["Released", fmtDate(r.date)], ...(r.meta || [])];
    const cover = `<article class="slide" data-s="0">
      <div class="cover">
        <div>
          <p class="slide-kicker">${esc(productName)}${codename() ? ` · ${esc(codename())}` : ""}</p>
          <div class="cover-version">${esc(r.version)}</div>
          <p class="cover-theme">${esc(r.theme)}</p>
        </div>
        <div>
          <dl class="cover-meta">${meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
          <ul class="cover-list">${r.features.map((f, i) => `<li><button class="cover-jump" data-jump="${i + 1}">${esc(f.title)}</button>${statusBadge(f.status, true)}</li>`).join("")}</ul>
          ${srcLinks([...r.features.map(f => f.source), !state.product.startsWith("ocp") ? DATES_URL : null])}
          <p class="share"><button type="button" class="share-btn" data-share>🔗 <span>Copy link to ${esc(r.version)}</span></button>${planLink(r)}<input class="share-url" readonly hidden aria-label="Link to ${esc(r.version)}"></p>
        </div>
      </div>
    </article>`;
    const feats = r.features.map((f, i) => `<article class="slide" data-s="${i + 1}">
      <p class="slide-kicker">${esc(r.version)} · ${i + 1} / ${r.features.length}</p>
      <h3>${esc(f.title)}</h3>
      ${featureBadges(f)}
      <p class="why-label">Why it matters</p>
      <p class="why">${esc(f.why)}</p>
      ${enablePanel(f, i)}
      ${srcLinks([f.source])}
    </article>`).join("");
    $("#slides").innerHTML = cover + feats;
    $("#dots").innerHTML = Array.from({ length: r.features.length + 1 }, (_, i) =>
      `<button class="dot" data-i="${i}" aria-label="Slide ${i + 1}"></button>`).join("");
    show(0, true);
  }

  function show(i, instant) {
    const slides = [...document.querySelectorAll(".slide")];
    const n = slides.length;
    i = (i + n) % n;
    slides.forEach((s, k) => {
      s.classList.toggle("active", k === i);
      s.classList.toggle("leaving", !instant && k === state.slide && k !== i);
      s.inert = k !== i; // keep off-screen slides out of the tab order and screen readers
    });
    state.slide = i;
    document.querySelectorAll(".dot").forEach((d, k) => d.classList.toggle("active", k === i));
    $("#deckProgress").style.width = ((i + 1) / n * 100) + "%";
  }

  function selectRelease(i) {
    const n = releases().length;
    state.release = (i + n) % n;
    renderTimeline();
    renderSlides();
    renderMore();
    noteSeen();
  }

  // "Also in this release": secondary changes, labelled by kind.
  const KINDS = ["Enhancement", "Security", "Bug fix", "Version update", "Tech Preview", "Deprecated", "Removed"];
  const kindClass = k => "k-" + k.toLowerCase().replace(/\s+/g, "-");
  function renderMore() {
    const r = releases()[state.release];
    const items = ((D.more || {})[state.product] || {})[r.version] || [];
    $("#more").hidden = !items.length;
    if (!items.length) return;
    const counts = KINDS.map(k => [k, items.filter(i => i.kind === k).length]).filter(([, n]) => n);
    if (state.kind && !counts.some(([k]) => k === state.kind)) state.kind = null;
    $("#moreTitle").innerHTML = `Also in ${esc(r.version)} <span>${items.length} more change${items.length > 1 ? "s" : ""}</span>`;
    $("#moreFilters").innerHTML = [["", "All", items.length], ...counts.map(([k, n]) => [k, k, n])].map(([k, l, n]) =>
      `<button class="kchip ${k ? kindClass(k) : ""}" data-kind="${esc(k)}" aria-pressed="${(state.kind || "") === k}">${esc(l)} <b>${n}</b></button>`).join("");
    $("#moreList").innerHTML = items
      .filter(i => !state.kind || i.kind === state.kind)
      .sort((x, y) => KINDS.indexOf(x.kind) - KINDS.indexOf(y.kind))
      .map(i => `<li><div class="more-badges"><span class="badge kind ${kindClass(i.kind)}">${esc(i.kind)}</span>${i.area ? `<span class="badge">${esc(i.area)}</span>` : ""}</div>
        <div class="more-body"><h4>${esc(i.title)}</h4><p>${esc(i.text)}</p></div>
        ${i.source ? `<a class="more-src" href="${esc(i.source)}" target="_blank" rel="noopener" title="Source: ${esc(srcLabel(i.source))}" aria-label="Source: ${esc(srcLabel(i.source))}">${LINK_ICON}</a>` : ""}</li>`).join("");
  }

  // Share link for a release: r/<slug>/<version>.html is a real page with that release's own preview card
  // (written by tools/build-feeds.js) that forwards to the slides. Relative, so it works on any host.
  const SLUG = { rhel10: "rhel10", rhel: "rhel9", rhel8: "rhel8", ocp: "openshift", ocpv: "openshift-virtualization" };
  function shareRelease(btn) {
    const r = releases()[state.release];
    const url = new URL(`r/${SLUG[state.product]}/${r.version}.html`, location.href).href;
    const label = btn.querySelector("span"), input = btn.parentElement.querySelector(".share-url");
    const flash = t => { label.textContent = t; setTimeout(() => (label.textContent = `Copy link to ${r.version}`), 1600); };
    const showUrl = () => { input.value = url; input.hidden = false; input.select(); flash("Copy the link below"); };
    if (navigator.share && matchMedia("(hover: none)").matches) {
      return navigator.share({ title: `${D.names[state.product]} ${r.version}`, text: r.theme, url }).catch(() => {});
    }
    const write = navigator.clipboard?.writeText ? navigator.clipboard.writeText(url) : Promise.reject(new Error("no clipboard"));
    write.then(() => flash("Link copied ✓"), showUrl);
  }

  // "Plan an update to X": opens the upgrade planner from the release before this one (RHEL across 8/9/10).
  const PLAN_FAMILY = { rhel8: ["rhel8", "rhel", "rhel10"], rhel: ["rhel8", "rhel", "rhel10"], rhel10: ["rhel8", "rhel", "rhel10"], ocp: ["ocp"], ocpv: ["ocpv"] };
  function planLink(r) {
    const vcmp = (a, b) => { const [a1, a2] = a.split(".").map(Number), [b1, b2] = b.split(".").map(Number); return a1 - b1 || a2 - b2; };
    // The newest earlier version that had shipped by this release's date: updates never go to an older release,
    // so RHEL 10.0 pairs with 9.6 (same day), not 9.9.
    const prev = PLAN_FAMILY[state.product].flatMap(k => (D[k] || []).map(x => ({ key: k, version: x.version, date: x.date })))
      .filter(x => vcmp(x.version, r.version) < 0 && x.date <= r.date)
      .sort((a, b) => vcmp(b.version, a.version))[0];
    if (!prev) return "";
    const word = state.product.startsWith("ocp") ? "update" : "upgrade";
    return `<a class="share-btn plan-link" href="upgrade.html#from=${prev.key}/${prev.version}&to=${state.product}/${esc(r.version)}">🧭 Plan an ${word} to ${esc(r.version)} →</a>`;
  }

  function codename() {
    const major = { rhel10: "10", rhel: "9", rhel8: "8" }[state.product];
    return major ? D.legacy?.codenames[major] : null;
  }

  function selectProduct(p) {
    state.product = p;
    document.querySelectorAll(".product-tab").forEach(t => t.setAttribute("aria-selected", t.dataset.product === p));
    renderTidbits();
    selectRelease(releases().length - 1);
  }

  function togglePlay(force) {
    const on = force ?? !state.timer;
    clearInterval(state.timer);
    state.timer = on ? setInterval(() => {
      if (state.slide === document.querySelectorAll(".slide").length - 1) selectRelease(state.release + 1);
      else show(state.slide + 1);
    }, 7000) : null;
    $("#playBtn").classList.toggle("on", on);
    $("#playBtn").innerHTML = on ? "&#10074;&#10074;" : "&#9654;";
    $("#playBtn").setAttribute("aria-label", on ? "Pause" : "Play");
  }
  // Autoplay only runs while the page is visible: a background tab stops it, and coming back resumes it.
  let resumeOnShow = false;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { resumeOnShow = !!state.timer; if (state.timer) togglePlay(false); }
    else if (resumeOnShow) { resumeOnShow = false; togglePlay(true); }
  });

  // Events
  $("#tidbitShuffle")?.addEventListener("click", renderTidbits);
  document.querySelectorAll(".product-tab").forEach(t => t.addEventListener("click", () => selectProduct(t.dataset.product)));
  $("#timeline").addEventListener("click", e => { const b = e.target.closest(".tl-item"); b && selectRelease(+b.dataset.i); });
  $("#dots").addEventListener("click", e => { const b = e.target.closest(".dot"); b && show(+b.dataset.i); });
  $("#prevBtn").addEventListener("click", () => show(state.slide - 1));
  $("#nextBtn").addEventListener("click", () => show(state.slide + 1));
  $("#playBtn").addEventListener("click", () => togglePlay());
  $("#moreFilters").addEventListener("click", e => { const b = e.target.closest(".kchip"); if (b) { state.kind = b.dataset.kind || null; renderMore(); } });
  $("#slides").addEventListener("click", e => {
    const jump = e.target.closest("[data-jump]");
    if (jump) return show(+jump.dataset.jump);
    const tab = e.target.closest("[data-tab]");
    const box = e.target.closest(".enable");
    if (tab && box) {
      box.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-selected", b === tab));
      box.querySelectorAll("pre").forEach(p => p.hidden = p.dataset.pane !== tab.dataset.tab);
    }
    const share = e.target.closest("[data-share]");
    if (share) return shareRelease(share);
    if (e.target.matches("[data-copy]") && box) {
      const pre = [...box.querySelectorAll("pre")].find(p => !p.hidden);
      const flash = text => { e.target.textContent = text; setTimeout(() => (e.target.textContent = "Copy"), 1400); };
      // navigator.clipboard is missing on plain-HTTP origins (e.g. the container on a LAN IP) and can be refused.
      const write = navigator.clipboard?.writeText
        ? navigator.clipboard.writeText(pre.innerText)
        : Promise.reject(new Error("Clipboard API unavailable"));
      write.then(() => flash("Copied ✓"), () => {
        getSelection().selectAllChildren(pre); // fall back: select the code so ⌘/Ctrl+C works
        flash(/Mac|iP(hone|ad)/.test(navigator.userAgent) ? "Press ⌘C" : "Press Ctrl+C");
      });
    }
  });
  document.addEventListener("keydown", e => {
    if (e.target.closest("input, textarea, select, [role=tablist]")) return;
    const deck = $("#deck").getBoundingClientRect();
    if (deck.bottom < 0 || deck.top > innerHeight) return;
    if (e.key === "ArrowRight") show(state.slide + 1);
    else if (e.key === "ArrowLeft") show(state.slide - 1);
    else if (e.key === "]") selectRelease(state.release + 1);
    else if (e.key === "[") selectRelease(state.release - 1);
    else return;
    togglePlay(false);
  });
  let touchX = null;
  $("#slides").addEventListener("touchstart", e => (touchX = e.touches[0].clientX), { passive: true });
  $("#slides").addEventListener("touchend", e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(state.slide + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);

  // Show a random handful; the button deals another.
  const TIDBITS_SHOWN = 6;
  function renderTidbits() {
    const sub = $("#tidbits .section-sub");
    if (sub) sub.textContent = `Small things worth knowing about ${D.names[state.product]}.`;
    const all = D.tidbits.filter(t => t.product === state.product);
    const btn = $("#tidbitShuffle");
    if (btn) { btn.hidden = all.length <= TIDBITS_SHOWN; btn.title = `${all.length} tidbits about ${D.names[state.product]}`; }
    $("#tidbitGrid").innerHTML = shuffle(all).slice(0, TIDBITS_SHOWN).map(t =>
    `<div class="tidbit"><div class="emoji">${esc(t.emoji)}</div>    <h4>${esc(t.title)}</h4><p>${esc(t.text)}</p>${t.source ? `<a class="tidbit-src" href="${esc(t.source)}" target="_blank" rel="noopener">${esc(srcLabel(t.source))} ↗</a>` : ""}</div>`).join("");
  }

  stats();
  // Deep link: #release=<product>/<version>[/<slide>|/more], e.g. #release=rhel10/10.1/3
  function applyHash(initial) {
    const tb = location.hash.match(/^#tidbits=([\w-]+)$/);
    if (tb && PRODUCTS.includes(tb[1])) {
      if (initial || tb[1] !== state.product) selectProduct(tb[1]);
      setTimeout(() => $("#tidbits").scrollIntoView({ behavior: initial ? "auto" : "smooth" }), 50);
      return;
    }
    const link = decodeURIComponent(location.hash).match(/^#release=([\w-]+)(?:\/([\d.]+))?(?:\/(\d+|more))?$/);
    if (link && PRODUCTS.includes(link[1]) && (initial || link[1] !== state.product)) { state.product = link[1]; selectProduct(state.product); }
    else if (initial) selectProduct(state.product);
    if (!link || !link[2]) return;
    const i = releases().findIndex(r => r.version === link[2]);
    if (i < 0) return;
    if (i !== state.release) selectRelease(i);
    togglePlay(false);
    if (link[3] && link[3] !== "more") show(+link[3]);
    setTimeout(() => (link[3] === "more" ? $("#more") || $("#releases") : $("#releases")).scrollIntoView({ behavior: initial ? "auto" : "smooth" }), 50);
  }
  applyHash(true);
  addEventListener("hashchange", () => applyHash(false));

  renderTabDots();
  renderSeenNote();
  addEventListener("seenchange", () => { renderTimeline(); renderTabDots(); renderSeenNote(); });
  $("#seenNote")?.addEventListener("click", e => { if (e.target.closest("[data-seen-all]")) Seen.markAll(PRODUCTS); });
  if ("IntersectionObserver" in window && $("#deck")) {
    new IntersectionObserver(es => { deckVisible = es.some(x => x.isIntersecting); deckVisible ? noteSeen() : clearTimeout(seenTimer); }, { threshold: .4 }).observe($("#deck"));
  }
})();
