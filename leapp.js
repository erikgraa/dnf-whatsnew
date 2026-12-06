// "The gist of a Leapp upgrade": an illustrative, animated terminal for the upgrade planner.
// The output is a mock-up, not a transcript. Every stage links to Red Hat's official guide for the real procedure.
// Usage: LeappDemo.render(container, [9, 10])  (the target major version of each Leapp hop)
(() => {
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const GUIDES = {
    9: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/upgrading_from_rhel_8_to_rhel_9/index",
    10: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/upgrading_from_rhel_9_to_rhel_10/index",
  };
  let autoplayed = false; // autoplay once per page view, not on every re-render
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Lines: "$ cmd" is typed, "# note" is a dim comment, "! text" is highlighted, anything else is printed output.
  function stages(to) {
    const from = to - 1, code = (window.DATA?.legacy?.codenames || {})[to];
    const inhibitor = to === 10
      ? "Packages signed with RSA/SHA-1 keys found"
      : "Loaded kernel drivers that RHEL 9 removed";
    const fix = to === 10
      ? "# Remove the package, or get an RSA/SHA-256-signed build from its vendor."
      : "# Unload the driver and stop it loading at boot, or replace the hardware.";
    return [
      { title: "Prepare", text: `Back up the whole system, bring RHEL ${from} up to date on a minor release that has a supported upgrade path, and install the Leapp tooling.`,
        lines: ["# Back up first: ReaR, LVM snapshots or a VM snapshot", "$ sudo dnf update -y && sudo reboot", "$ sudo dnf install -y leapp-upgrade", "Complete!"] },
      { title: "Pre-upgrade report", text: "Leapp checks the system without changing anything and writes a report. Inhibitors are problems that stop the upgrade from starting.",
        lines: ["$ sudo leapp preupgrade", "==> Processing phase `FactsCollection`", "==> Processing phase `Checks`", "Reports summary:", "    Errors:     0", "!    Inhibitors: 2", "    HIGH:       3", "A report has been generated at /var/log/leapp/leapp-report.txt"] },
      { title: "Fix inhibitors", text: "Read every inhibitor and high-risk item, fix them, then run the pre-upgrade check again until no inhibitors are left. This is the step that takes the time.",
        lines: ["$ less /var/log/leapp/leapp-report.txt", "! Risk Factor: high (inhibitor)", `  Title: ${inhibitor}`, fix, "$ sudo leapp preupgrade", "!    Inhibitors: 0"] },
      { title: "Upgrade", text: `leapp upgrade runs the checks once more and downloads the RHEL ${to} packages. After a reboot, the system starts in a RHEL ${to}-based upgrade environment, upgrades every package, and reboots again by itself.`,
        lines: ["$ sudo leapp upgrade", "==> Processing phase `Checks`", "==> Processing phase `Download`", "$ sudo reboot", `# Boots into the RHEL ${to} upgrade environment (initramfs)`, "# Upgrades all packages, then reboots on its own", "# Tip: leapp upgrade --reboot skips the manual reboot"] },
      { title: "Verify", text: `Log in and check that you're on RHEL ${to}, then work through the guide's post-upgrade checks and tasks.`,
        lines: ["$ cat /etc/redhat-release", `Red Hat Enterprise Linux release ${to}.x${code ? ` (${code})` : ""}`, "$ uname -r", `…el${to}.x86_64`, "# Then work through the guide's post-upgrade checks and tasks"] },
    ];
  }

  const lineHtml = l =>
    l.startsWith("$ ") ? `<span class="lp-ps">$</span> <span class="lp-cmd">${esc(l.slice(2))}</span>`
    : l.startsWith("# ") ? `<span class="lp-c">${esc(l)}</span>`
    : l.startsWith("! ") ? `<span class="lp-hi">${esc(l.slice(2))}</span>`
    : esc(l);

  function render(box, hops) {
    if (!hops.length) { box.innerHTML = ""; return; }
    const st = { hop: hops[0], stage: 0, playing: false, timer: null, typed: 0 };
    box.innerHTML = `
      <div class="lp-head">
        <h2>The gist of a Leapp upgrade</h2>
        <p class="lp-label">Mock-up output, not a real transcript. For the actual procedure, follow Red Hat's guide.</p>
        ${hops.length > 1 ? `<div class="tlp-fams lp-hops" role="group" aria-label="Upgrade step">${hops.map(h => `<button type="button" class="tlp-fam" data-hop="${h}" aria-pressed="${h === st.hop}">RHEL ${h - 1} → ${h}</button>`).join("")}</div>` : ""}
      </div>
      <ol class="lp-steps" role="list"></ol>
      <div class="lp-term" role="img" aria-roledescription="animated terminal">
        <div class="lp-bar"><i></i><i></i><i></i><span></span></div>
        <pre class="lp-out" aria-live="off"></pre>
      </div>
      <div class="lp-foot">
        <p class="lp-text" aria-live="polite"></p>
        <div class="lp-ctl">
          <button type="button" class="ctl" data-act="prev" aria-label="Previous stage">&#8592;</button>
          <button type="button" class="ctl" data-act="play" aria-label="Play">&#9654;</button>
          <button type="button" class="ctl" data-act="next" aria-label="Next stage">&#8594;</button>
          <a class="lp-guide" target="_blank" rel="noopener"></a>
        </div>
      </div>`;
    const $ = s => box.querySelector(s);

    function paint(instant) {
      const S = stages(st.hop), s = S[st.stage];
      $(".lp-steps").innerHTML = S.map((x, i) => `<li><button type="button" data-stage="${i}" aria-current="${i === st.stage ? "step" : "false"}" class="${i < st.stage ? "done" : ""}"><b>${i + 1}</b>${esc(x.title)}</button></li>`).join("");
      $(".lp-bar span").textContent = `rhel${st.hop - 1}-host — ${s.title.toLowerCase()}`;
      $(".lp-term").setAttribute("aria-label", `Example terminal for stage ${st.stage + 1}: ${s.lines.join(". ")}`);
      $(".lp-text").innerHTML = `<b>${st.stage + 1}. ${esc(s.title)}.</b> ${esc(s.text)}`;
      const g = $(".lp-guide");
      g.href = GUIDES[st.hop] || "https://access.redhat.com/articles/4263361";
      g.innerHTML = `Official steps: Upgrading from RHEL ${st.hop - 1} to RHEL ${st.hop} <span aria-hidden="true">↗</span>`;
      clearInterval(st.timer);
      if (instant || reduced()) { $(".lp-out").innerHTML = s.lines.map(lineHtml).join("\n"); st.typed = s.lines.length; return schedule(); }
      st.typed = 0; $(".lp-out").innerHTML = "";
      st.timer = setInterval(() => {
        if (st.typed >= s.lines.length) { clearInterval(st.timer); return schedule(); }
        $(".lp-out").innerHTML = s.lines.slice(0, ++st.typed).map(lineHtml).join("\n") + (st.typed < s.lines.length ? "\n<span class=\"lp-cursor\"></span>" : "");
      }, 420);
    }
    // When playing, move to the next stage after a pause; stop at the end.
    function schedule() {
      clearTimeout(st.next);
      if (!st.playing) return;
      st.next = setTimeout(() => {
        if (st.stage < stages(st.hop).length - 1) { st.stage++; paint(); } else setPlaying(false);
      }, 2600);
    }
    function setPlaying(on) {
      st.playing = on;
      const b = $("[data-act=play]");
      b.innerHTML = on ? "&#10074;&#10074;" : "&#9654;";
      b.setAttribute("aria-label", on ? "Pause" : "Play");
      b.classList.toggle("on", on);
      if (!on) { clearTimeout(st.next); return; }
      if (st.stage === stages(st.hop).length - 1 && st.typed) st.stage = 0;
      paint();
    }
    box.onclick = e => {
      const t = e.target.closest("button");
      if (!t) return;
      if (t.dataset.hop) { st.hop = +t.dataset.hop; st.stage = 0; box.querySelectorAll("[data-hop]").forEach(b => b.setAttribute("aria-pressed", b === t)); setPlaying(false); return paint(true); }
      if (t.dataset.stage) { st.stage = +t.dataset.stage; setPlaying(false); return paint(); }
      const n = stages(st.hop).length;
      if (t.dataset.act === "play") return setPlaying(!st.playing);
      if (t.dataset.act === "prev") { st.stage = (st.stage - 1 + n) % n; setPlaying(false); paint(); }
      if (t.dataset.act === "next") { st.stage = (st.stage + 1) % n; setPlaying(false); paint(); }
    };
    paint(true);
    // Start playing once, the first time it scrolls into view (never with reduced motion).
    if (!autoplayed && !reduced() && "IntersectionObserver" in window) {
      const seen = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { seen.disconnect(); autoplayed = true; if (box.isConnected) setPlaying(true); } }, { threshold: .5 });
      seen.observe($(".lp-term"));
    }
  }

  window.LeappDemo = { render };
})();
