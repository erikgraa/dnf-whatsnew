// "The gist of an upgrade": illustrative, animated terminals for the upgrade planner.
// RHEL (Leapp, one track per major-version hop), OpenShift cluster updates, and OpenShift Virtualization.
// The output is a mock-up, not a transcript, and every stage links to Red Hat's official guide for the
// target release. Commands and statements follow those guides (openshift-docs: update-upgrading-cli,
// update-checking-the-cluster-health, update-oc-adm-upgrade-status, virt-about-upgrading-virt,
// virt-about-workload-updates, virt-monitoring-upgrade-status, virt-viewing-outdated-workloads).
//
// Usage: Walkthrough.render(container, Walkthrough.rhel([9, 10]))
//        Walkthrough.render(container, Walkthrough.ocp("4.16", "4.18"))
//        Walkthrough.render(container, Walkthrough.ocpv("4.16", "4.18"))
(() => {
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const major = v => +String(v).split(".")[0], minor = v => +String(v).split(".")[1];
  let autoplayed = false; // autoplay once per page view, not on every re-render

  // ---------- content ----------
  // Lines: "$ cmd" is typed, "# note" is a dim comment, "! text" is highlighted, anything else is printed output.

  const RHEL_GUIDES = {
    9: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/upgrading_from_rhel_8_to_rhel_9/index",
    10: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/upgrading_from_rhel_9_to_rhel_10/index",
  };
  function rhelStages(to) {
    const from = to - 1, code = (window.DATA?.legacy?.codenames || {})[to];
    const inhibitor = to === 10 ? "Packages signed with RSA/SHA-1 keys found" : "Loaded kernel drivers that RHEL 9 removed";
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
  const rhel = hops => ({
    title: "The gist of a Leapp upgrade",
    tracks: hops.map(to => ({
      key: String(to), label: `RHEL ${to - 1} → ${to}`, host: `rhel${to - 1}-host`, stages: rhelStages(to),
      guide: { href: RHEL_GUIDES[to] || "https://access.redhat.com/articles/4263361", label: `Upgrading from RHEL ${to - 1} to RHEL ${to}` },
    })),
  });

  const OCP_DOCS = v => `https://docs.redhat.com/en/documentation/openshift_container_platform/${v}/html`;
  const UPDATE_GRAPH = { href: "https://access.redhat.com/labs/ocpupgradegraph/update_path/", label: "Update Graph" };

  function ocp(from, to) {
    const toMajor = major(to) > major(from);
    // Every even 4.y minor is an EUS release; between two of them, a Control Plane Only update is an option.
    const eus = major(from) === 4 && major(to) === 4 && minor(from) % 2 === 0 && minor(to) % 2 === 0 && minor(to) - minor(from) === 2;
    const hops = major(from) === major(to) ? minor(to) - minor(from) : null;
    const pathNote = toMajor
      ? `Updating to ${to} is an in-place update that works like a minor version update, on the stable-${to} channel.`
      : hops > 1 ? `Minor versions update one at a time, so ${from} → ${to} passes through ${hops - 1} release${hops === 2 ? "" : "s"} in between.` : "";
    return {
      title: "The gist of an OpenShift update",
      tracks: [{
        key: "ocp", label: `OpenShift ${from} → ${to}`, host: "cluster-admin@bastion",
        guide: { href: `${OCP_DOCS(to)}/updating_clusters/index`, label: `Updating clusters (OpenShift ${to})` },
        stages: [
          { title: "Plan the path", link: UPDATE_GRAPH,
            text: `Check Red Hat's OpenShift Update Graph for a supported path in your channel.${pathNote ? " " + pathNote : ""} The graph never offers a release that's older than yours, so you may first need a newer patch release of ${from}.${eus ? ` ${from} and ${to} are both EUS releases: a Control Plane Only update can keep worker nodes from rebooting twice.` : ""}`,
            lines: [`$ oc adm upgrade channel stable-${to}`, "$ oc adm upgrade recommend", `Channel: stable-${to}`, "Recommended updates:", `  VERSION    ISSUES`, `  ${to}.z     no known issues relevant to this cluster`] },
          { title: "Prepare", text: "Check that the cluster is healthy, review Operator compatibility and the release's prerequisites, back up etcd, and pause MachineHealthCheck resources. If the target release removes Kubernetes APIs you use, migrate first, then acknowledge the removal.",
            lines: ["$ oc get co", "# every Operator: AVAILABLE True, DEGRADED False", "$ oc get nodes", "# every node: Ready", "$ oc get po -A | grep -E -iv 'running|complete'", "# no output: nothing pending or failing", "# Back up etcd before you start (see the guide)"] },
          { title: "Start the update", text: "Start the update to a recommended version from the web console (Administration → Cluster Settings) or with oc. Don't use --force: it skips the cluster's safety checks.",
            lines: ["$ oc adm upgrade --to-latest=true", `Requested update to ${to}.z`, "# or pick a version: oc adm upgrade --to=<version>"] },
          { title: "Monitor", text: "The control plane updates first, then the machine config pools roll through the nodes. oc adm upgrade status shows both, with health insights along the way.",
            lines: ["$ watch oc adm upgrade status", "= Control Plane =", "Completion:      97% (32 operators updated, 1 updating, 0 waiting)", "Operator Status: 32 Healthy, 1 Unavailable", "= Worker Upgrade =", "WORKER POOL   ASSESSMENT    COMPLETION   STATUS", "worker        Progressing   50%          3 Total, 1 Updating"] },
          { title: "Verify", text: "Check that the cluster reports the new version, every cluster Operator is Available and not Degraded, the nodes run the new version, and your workloads are healthy. Then unpause the MachineHealthChecks.",
            lines: ["$ oc get clusterversion", `version   ${to}.z   True   False   Cluster version is ${to}.z`, "$ oc get co", "# all Available, none Degraded", "$ oc get nodes", "# all Ready, on the new version"] },
        ],
      }],
    };
  }

  function ocpv(from, to) {
    return {
      title: "The gist of an OpenShift Virtualization update",
      tracks: [{
        key: "ocpv", label: `Virtualization ${from} → ${to}`, host: "cluster-admin@bastion",
        guide: { href: `${OCP_DOCS(to)}/virtualization/updating`, label: `Updating OpenShift Virtualization ${to}` },
        stages: [
          { title: "How it updates", text: `Each OpenShift Virtualization release runs only on the matching OpenShift minor version, so it moves with the cluster. With the recommended stable channel and Automatic approval, the Operator updates itself when a new version is available.`,
            lines: ["$ oc get subscription -n openshift-cnv \\", "    -o custom-columns=NAME:.metadata.name,CHANNEL:.spec.channel,APPROVAL:.spec.installPlanApproval", "NAME                      CHANNEL   APPROVAL", "kubevirt-hyperconverged   stable    Automatic"] },
          { title: "Prepare your VMs", text: "VMs pick up the new components by live migrating into new virt-launcher pods: that's the default LiveMigrate method. VMs that can't live migrate aren't updated unless you also enable Evict, which restarts them. Moving between EUS releases? A Control Plane Only update keeps VMs from updating during the step in between.",
            lines: ["$ oc get hyperconverged kubevirt-hyperconverged -n openshift-cnv \\", "    -o jsonpath='{.spec.workloadUpdateStrategy}'", '{"batchEvictionInterval":"1m0s","batchEvictionSize":10,', ' "workloadUpdateMethods":["LiveMigrate"]}'] },
          { title: "Update and monitor", text: `Update the cluster to ${to} first; the Operator follows. With Manual approval, approve its pending install plan. Watch the cluster service version: most updates finish within fifteen minutes.`,
            lines: ["$ oc get csv -n openshift-cnv", "NAME                                       VERSION   PHASE", `kubevirt-hyperconverged-operator.v${to}.z   ${to}.z    Succeeded`] },
          { title: "Verify workloads", text: "Once every VM that can migrate runs on new virt-launcher pods, there are no outdated workloads left and the OutdatedVirtualMachineInstanceWorkloads alert clears.",
            lines: ["$ oc get vmi -l kubevirt.io/outdatedLauncherImage --all-namespaces", "No resources found", "# VMs that can't live migrate stay outdated until restarted (or Evict is enabled)"] },
        ],
      }],
    };
  }

  // ---------- engine ----------
  const lineHtml = l =>
    l.startsWith("$ ") ? `<span class="lp-ps">$</span> <span class="lp-cmd">${esc(l.slice(2))}</span>`
    : l.startsWith("# ") ? `<span class="lp-c">${esc(l)}</span>`
    : l.startsWith("! ") ? `<span class="lp-hi">${esc(l.slice(2))}</span>`
    : esc(l);

  function render(box, cfg) {
    if (!cfg || !cfg.tracks?.length) { box.innerHTML = ""; return; }
    const st = { track: 0, stage: 0, playing: false, timer: null, typed: 0 };
    const tracks = cfg.tracks, T = () => tracks[st.track];
    box.innerHTML = `
      <div class="lp-head">
        <h2>${esc(cfg.title)}</h2>
        <p class="lp-label">Mock-up output, not a real transcript. For the actual procedure, follow Red Hat's guide.</p>
        ${tracks.length > 1 ? `<div class="tlp-fams lp-hops" role="group" aria-label="Upgrade step">${tracks.map((t, i) => `<button type="button" class="tlp-fam" data-track="${i}" aria-pressed="${i === 0}">${esc(t.label)}</button>`).join("")}</div>` : ""}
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
          <span class="lp-links"></span>
        </div>
      </div>`;
    const $ = s => box.querySelector(s);
    const link = l => `<a class="lp-guide" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} <span aria-hidden="true">↗</span></a>`;

    function paint(instant) {
      const S = T().stages, s = S[st.stage];
      $(".lp-steps").innerHTML = S.map((x, i) => `<li><button type="button" data-stage="${i}" aria-current="${i === st.stage ? "step" : "false"}" class="${i < st.stage ? "done" : ""}"><b>${i + 1}</b>${esc(x.title)}</button></li>`).join("");
      $(".lp-bar span").textContent = `${T().host} — ${s.title.toLowerCase()}`;
      $(".lp-term").setAttribute("aria-label", `Example terminal for stage ${st.stage + 1}: ${s.lines.join(". ")}`);
      $(".lp-text").innerHTML = `<b>${st.stage + 1}. ${esc(s.title)}.</b> ${esc(s.text)}`;
      $(".lp-links").innerHTML = (s.link ? link(s.link) : "") + link({ href: T().guide.href, label: `Official steps: ${T().guide.label}` });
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
        if (st.stage < T().stages.length - 1) { st.stage++; paint(); } else setPlaying(false);
      }, 2600);
    }
    function setPlaying(on) {
      st.playing = on;
      const b = $("[data-act=play]");
      b.innerHTML = on ? "&#10074;&#10074;" : "&#9654;";
      b.setAttribute("aria-label", on ? "Pause" : "Play");
      b.classList.toggle("on", on);
      if (!on) { clearTimeout(st.next); clearInterval(st.timer); return; }
      if (st.stage === T().stages.length - 1 && st.typed) st.stage = 0;
      paint();
    }
    box.onclick = e => {
      const t = e.target.closest("button");
      if (!t) return;
      if (t.dataset.track) { st.track = +t.dataset.track; st.stage = 0; box.querySelectorAll("[data-track]").forEach(b => b.setAttribute("aria-pressed", b === t)); setPlaying(false); return paint(true); }
      if (t.dataset.stage) { st.stage = +t.dataset.stage; setPlaying(false); return paint(); }
      const n = T().stages.length;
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

  window.Walkthrough = { render, rhel, ocp, ocpv };
})();
