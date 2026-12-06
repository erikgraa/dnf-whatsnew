// Checks data.js for missing fields, bad dates, unknown kinds and missing sources.
// Exits non-zero on errors so CI fails before a broken release ships.
const path = require("path");
global.window = {};
require(path.join(__dirname, "..", "data.js"));
const D = window.DATA;

const PRODUCTS = ["rhel10", "rhel", "rhel8", "ocp", "ocpv"];
const KINDS = ["Enhancement", "Security", "Bug fix", "Version update", "Tech Preview", "Deprecated", "Removed"];
const STATUSES = ["GA", "Tech Preview"];
const errors = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const isUrl = s => typeof s === "string" && /^https:\/\/\S+$/.test(s);
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s));

let features = 0, more = 0;
const ids = {};
for (const p of PRODUCTS) {
  const list = D[p];
  if (!Array.isArray(list) || !list.length) { err(p, "no releases"); continue; }
  if (!D.names?.[p]) err(p, "missing name");
  if (!D.blurbs?.[p]) err(p, "missing blurb");
  const seen = new Set();
  let prev = "";
  for (const r of list) {
    const at = `${p} ${r.version}`;
    if (!/^\d+\.\d+$/.test(r.version || "")) err(at, "bad version");
    if (seen.has(r.version)) err(at, "duplicate version");
    seen.add(r.version);
    if (!isDate(r.date)) err(at, `bad date ${r.date}`);
    if (r.date < prev) err(at, "releases must be oldest first");
    prev = r.date;
    if (!r.theme) err(at, "missing theme");
    if (!r.features?.length) err(at, "no features");
    for (const f of r.features || []) {
      features++;
      const fa = `${at} "${f.title}"`;
      if (!f.title || !f.why) err(fa, "missing title or why");
      if (!isUrl(f.source)) err(fa, "missing or non-https source");
      if (!STATUSES.includes(f.status)) err(fa, f.status === undefined ? `missing status (use ${STATUSES.join(" or ")})` : `unknown status "${f.status}" (use ${STATUSES.join(" or ")})`);
    }
  }
  for (const [v, items] of Object.entries(D.more?.[p] || {})) {
    if (!seen.has(v)) err(`${p} more`, `version ${v} has no release`);
    for (const m of items) {
      more++;
      const ma = `${p} ${v} more "${m.title}"`;
      if (!KINDS.includes(m.kind)) err(ma, `unknown kind ${m.kind}`);
      if (!m.title || !m.text) err(ma, "missing title or text");
      if (!isUrl(m.source)) err(ma, "missing or non-https source");
      if (m.replacement !== undefined && (typeof m.replacement !== "string" || !m.replacement.trim())) err(ma, "replacement must be a non-empty string");
      if (m.id !== undefined) {
        if (!/^[a-z0-9-]+$/.test(m.id)) err(ma, `id "${m.id}" must be lowercase letters, digits and hyphens`);
        if (!["Deprecated", "Removed"].includes(m.kind)) err(ma, "id is only for Deprecated and Removed items");
        (ids[m.id] = ids[m.id] || []).push({ p, v, kind: m.kind, at: ma });
      }
    }
  }
}
// An id links a deprecation to its later removal, across RHEL 8/9/10 (or across OpenShift releases).
const FAMILY = { rhel8: "rhel", rhel: "rhel", rhel10: "rhel", ocp: "ocp", ocpv: "ocpv" };
const vcmp = (a, b) => { const [a1, a2] = a.split(".").map(Number), [b1, b2] = b.split(".").map(Number); return a1 - b1 || a2 - b2; };
for (const [id, list] of Object.entries(ids)) {
  for (const k of ["Deprecated", "Removed"]) if (list.filter(x => x.kind === k).length > 1) err(`id "${id}"`, `more than one ${k} item`);
  if (new Set(list.map(x => FAMILY[x.p])).size > 1) err(`id "${id}"`, "used in more than one product family");
  const dep = list.find(x => x.kind === "Deprecated"), rem = list.find(x => x.kind === "Removed");
  if (dep && rem && vcmp(rem.v, dep.v) <= 0) err(`id "${id}"`, `removed in ${rem.v}, which is not after its deprecation in ${dep.v}`);
}
for (const t of D.tidbits || []) if (t.source && !isUrl(t.source)) err(`tidbit "${t.title}"`, "non-https source");
const tidbitTitles = new Set();
for (const t of D.tidbits || []) {
  if (!PRODUCTS.includes(t.product)) err(`tidbit "${t.title}"`, `unknown product "${t.product}"`);
  for (const f of ["emoji", "title", "text", "source"]) if (!t[f]) err(`tidbit "${t.title}"`, `missing ${f}`);
  const k = t.product + "/" + (t.title || "").toLowerCase();
  if (tidbitTitles.has(k)) err(`tidbit "${t.title}"`, "duplicate title");
  tidbitTitles.add(k);
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n  ` + errors.join("\n  "));
  process.exit(1);
}
console.log(`✓ data.js OK: ${PRODUCTS.reduce((n, p) => n + D[p].length, 0)} releases, ${features} features, ${more} "Also in" items, ${(D.tidbits || []).length} tidbits`);
