// Compares data.js against endoflife.date to spot releases the site doesn't cover yet.
// Prints a JSON array of missing releases; with --github-output it also writes `missing=<json>`
// to $GITHUB_OUTPUT for the workflow. OpenShift Virtualization follows OpenShift's version numbers.
const fs = require("fs");
const path = require("path");
global.window = {};
require(path.join(__dirname, "..", "data.js"));
const D = window.DATA;

const API = "https://endoflife.date/api/v1/products";
const has = (key, v) => (D[key] || []).some(r => r.version === v);
const cmp = (a, b) => { const [x, y] = [a, b].map(s => s.split(".").map(Number)); return x[0] - y[0] || x[1] - y[1]; };

async function releases(product) {
  const res = await fetch(`${API}/${product}`, { headers: { "user-agent": "dnf-whatsnew-check" } });
  if (!res.ok) throw new Error(`${product}: HTTP ${res.status}`);
  return (await res.json()).result.releases;
}

(async () => {
  const missing = [];
  const add = (key, name, version, date, source) => missing.push({ key, name, version, date, source });

  // RHEL: each major's latest minor (e.g. 10.4), plus brand-new majors (e.g. 11)
  const RHEL = { 10: "rhel10", 9: "rhel", 8: "rhel8" };
  for (const r of await releases("rhel")) {
    const major = Number(r.name);
    const minor = r.latest?.name?.match(/^\d+\.\d+/)?.[0];
    if (!minor) continue;
    if (RHEL[major]) {
      if (!has(RHEL[major], minor)) add(RHEL[major], `RHEL ${major}`, minor, r.latest.date, `https://endoflife.date/rhel`);
    } else if (major > 10) add(`rhel${major}`, `RHEL ${major} (new major: needs a new product)`, minor, r.latest.date, `https://endoflife.date/rhel`);
  }

  // OpenShift: every y-stream from the oldest one we cover
  const oldest = D.ocp.map(r => r.version).sort(cmp)[0];
  for (const r of await releases("red-hat-openshift")) {
    if (!/^\d+\.\d+$/.test(r.name) || cmp(r.name, oldest) < 0) continue;
    if (!has("ocp", r.name)) add("ocp", "OpenShift", r.name, r.releaseDate, "https://endoflife.date/red-hat-openshift");
    if (!has("ocpv", r.name)) add("ocpv", "OpenShift Virtualization", r.name, r.releaseDate, "https://endoflife.date/red-hat-openshift");
  }

  console.log(JSON.stringify(missing, null, 2));
  if (process.argv.includes("--github-output") && process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `missing=${JSON.stringify(missing)}\n`);
  }
  console.error(missing.length ? `${missing.length} release(s) not covered yet` : "Up to date");
})().catch(e => { console.error(e.message); process.exit(1); });
