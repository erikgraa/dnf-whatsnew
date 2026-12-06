// Footer status: is this copy of the site being kept up to date?
// SITE_STATUS comes from version.js, written at build time (tools/build-feeds.js):
//   checked     – when the release-watch pipeline last succeeded (set by the Pages deploy)
//   dataUpdated – when the content (data.js) last changed
//   built       – when this copy was built
// Green "Up to date" when the pipeline checked within the last week; amber when it's been longer.
// When it was checked, and when the content changed, is in the hover text.
// A copy the pipeline never checked (a local build, the container) shows its build date instead.
(() => {
  const S = window.SITE_STATUS || {};
  const RUNS = "https://github.com/erikgraa/dnf-whatsnew/actions/workflows/watch-upstream.yml";
  const WEEK = 7 * 864e5;
  const fmt = iso => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const ago = ms => {
    const h = Math.floor(ms / 36e5);
    if (h < 1) return "less than an hour ago";
    if (h < 48) return `${h} hour${h === 1 ? "" : "s"} ago`;
    return `${Math.floor(h / 24)} days ago`;
  };
  const valid = iso => typeof iso === "string" && !isNaN(Date.parse(iso));

  for (const el of document.querySelectorAll("[data-status]")) {
    const content = valid(S.dataUpdated) ? ` Content last changed ${fmt(S.dataUpdated)}.` : "";
    if (valid(S.checked)) {
      const age = Math.max(0, Date.now() - Date.parse(S.checked));
      const ok = age < WEEK;
      el.className = `site-status ${ok ? "ok" : "stale"}`;
      el.href = RUNS;
      el.innerHTML = `<span class="dot" aria-hidden="true"></span>${ok ? "Up to date" : "Not checked lately"}`;
      el.title = `The release-watch pipeline last checked Red Hat for new releases ${ago(age)} (${fmt(S.checked)}).${content}`;
    } else if (valid(S.built)) {
      el.className = "site-status";
      el.removeAttribute("href");
      el.innerHTML = `Built ${fmt(S.built)}`;
      el.title = `This copy isn't checked by the release-watch pipeline.${content}`;
    } else continue;
    el.hidden = false;
  }
})();
