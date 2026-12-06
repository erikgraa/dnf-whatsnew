// Generates feed.xml (RSS 2.0), feed.json (JSON Feed 1.1), per-product RSS feeds in feeds/
// and the static JSON API in api/v1/ from data.js.
// Run from anywhere after changing data:  node tools/build-feeds.js
// Set SITE_URL to override the base URL used in links.
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const BASE = (process.env.SITE_URL || "https://news.rh.graa.dev").replace(/\/$/, "");

global.window = {};
require(path.join(ROOT, "data.js"));
const D = window.DATA;
const VERSION = require(path.join(ROOT, "package.json")).version;

// data key → public slug, short name, page with slides
const PRODUCTS = [
  { key: "rhel10", slug: "rhel10", short: "RHEL", page: "index.html", family: "rhel" },
  { key: "rhel", slug: "rhel9", short: "RHEL", page: "index.html", family: "rhel" },
  { key: "rhel8", slug: "rhel8", short: "RHEL", page: "index.html", family: "rhel" },
  { key: "ocp", slug: "openshift", short: "OpenShift", page: "openshift.html", family: "openshift" },
  { key: "ocpv", slug: "openshift-virtualization", short: "OpenShift Virtualization", page: "openshift.html", family: "openshift" },
];

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pageUrl = (p, v) => `${BASE}/${p.page}#release=${p.key}/${v}`;
const iso = d => new Date(d + "T00:00:00Z").toISOString();
const rfc822 = d => new Date(iso(d)).toUTCString();

function release(p, r) {
  return {
    product: p.slug,
    version: r.version,
    date: r.date,
    theme: r.theme,
    url: pageUrl(p, r.version),
    meta: (r.meta || []).map(([label, value]) => ({ label, value })),
    features: r.features.map(f => ({
      title: f.title, area: f.area || null, status: f.status || "GA", why: f.why,
      ...(f.note && { note: f.note }),
      enable: Object.fromEntries(["shell", "ansible", "yaml"].filter(k => f[k]).map(k => [k, f[k]])),
      source: f.source,
    })),
    more: ((D.more || {})[p.key] || {})[r.version] || [],
  };
}

const products = PRODUCTS.filter(p => D[p.key]).map(p => {
  const releases = D[p.key].map(r => release(p, r)).sort((a, b) => b.date.localeCompare(a.date));
  return { ...p, name: D.names[p.key], blurb: D.blurbs[p.key], sources: (D.blurbSources || {})[p.key] || [], releases };
});
const all = products.flatMap(p => p.releases.map(r => ({ p, r })))
  .sort((a, b) => b.r.date.localeCompare(a.r.date) || a.p.slug.localeCompare(b.p.slug));
const summary = ({ p, r }) => ({ product: p.slug, name: p.name, version: r.version, date: r.date, theme: r.theme, url: r.url, features: r.features.map(f => f.title), api: `${BASE}/api/v1/${p.slug}/${r.version}.json` });

function html({ r }) {
  const feats = r.features.map(f => `<li><strong>${esc(f.title)}</strong>${f.status !== "GA" ? ` <em>(${esc(f.status)})</em>` : ""}: ${esc(f.why)} <a href="${esc(f.source)}">Source</a></li>`).join("");
  const more = r.more.length ? `<p>Also in ${esc(r.version)}:</p><ul>${r.more.map(m => `<li>[${esc(m.kind)}] ${esc(m.title)}: ${esc(m.text)}</li>`).join("")}</ul>` : "";
  return `<p>${esc(r.theme)}</p><ul>${feats}</ul>${more}<p><a href="${esc(r.url)}">Open the slides</a></p>`;
}
const title = ({ p, r }) => `${p.short} ${r.version}: ${r.theme}`;

const out = (rel, data) => {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, typeof data === "string" ? data : JSON.stringify(data, null, 2) + "\n");
};
out("version.js", `window.SITE_VERSION = "${VERSION}";\ndocument.querySelectorAll("[data-version]").forEach(e => (e.textContent = "v" + window.SITE_VERSION));\n`);
fs.rmSync(path.join(ROOT, "api"), { recursive: true, force: true });
fs.rmSync(path.join(ROOT, "feeds"), { recursive: true, force: true });

const FEED_TITLE = "dnf whatsnew";
const FEED_DESC = "What's new in each RHEL and OpenShift release, why it matters and how to enable it.";

function rss({ name, link, self, desc, items }) {
  return `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${esc(name)}</title>
  <link>${link}</link>
  <description>${esc(desc)}</description>
  <language>en</language>
  <lastBuildDate>${rfc822(items[0].r.date)}</lastBuildDate>
  <atom:link href="${self}" rel="self" type="application/rss+xml"/>
${items.map(x => `  <item>
    <title>${esc(title(x))}</title>
    <link>${esc(x.r.url)}</link>
    <guid isPermaLink="false">${x.p.slug}-${x.r.version}</guid>
    <pubDate>${rfc822(x.r.date)}</pubDate>
    <category>${esc(x.p.name)}</category>
    <description>${esc(html(x))}</description>
  </item>`).join("\n")}
</channel>
</rss>
`;
}

out("feed.xml", rss({ name: FEED_TITLE, link: `${BASE}/`, self: `${BASE}/feed.xml`, desc: FEED_DESC, items: all }));
for (const p of products) {
  out(`feeds/${p.slug}.xml`, rss({ name: `${FEED_TITLE} · ${p.name}`, link: `${BASE}/${p.page}`, self: `${BASE}/feeds/${p.slug}.xml`, desc: p.blurb, items: all.filter(x => x.p === p) }));
}

out("feed.json", {
  version: "https://jsonfeed.org/version/1.1",
  title: FEED_TITLE, home_page_url: `${BASE}/`, feed_url: `${BASE}/feed.json`, description: FEED_DESC,
  icon: `${BASE}/logos/11-prompt-point-one.svg`, language: "en",
  items: all.map(x => ({
    id: `${x.p.slug}-${x.r.version}`, url: x.r.url, title: title(x), summary: x.r.theme,
    content_html: html(x), date_published: iso(x.r.date), tags: [x.p.name, x.p.family],
  })),
});

const meta = { version: VERSION, generated: new Date().toISOString(), docs: `${BASE}/api.html`, note: "Unofficial community summary. Always check the linked sources." };
out("api/v1/index.json", {
  ...meta,
  endpoints: {
    products: `${BASE}/api/v1/products.json`, releases: `${BASE}/api/v1/releases.json`, latest: `${BASE}/api/v1/latest.json`,
    product: `${BASE}/api/v1/{product}.json`, release: `${BASE}/api/v1/{product}/{version}.json`, history: `${BASE}/api/v1/history.json`,
    rss: `${BASE}/feed.xml`, jsonfeed: `${BASE}/feed.json`, product_rss: `${BASE}/feeds/{product}.xml`,
  },
});
out("api/v1/products.json", { ...meta, products: products.map(p => ({ product: p.slug, name: p.name, family: p.family, releases: p.releases.length, latest: p.releases[0].version, url: `${BASE}/${p.page}`, api: `${BASE}/api/v1/${p.slug}.json`, rss: `${BASE}/feeds/${p.slug}.xml` })) });
out("api/v1/releases.json", { ...meta, releases: all.map(summary) });
out("api/v1/latest.json", { ...meta, latest: Object.fromEntries(products.map(p => [p.slug, summary({ p, r: p.releases[0] })])) });
for (const p of products) {
  out(`api/v1/${p.slug}.json`, { ...meta, product: p.slug, name: p.name, blurb: p.blurb, sources: p.sources, releases: p.releases });
  for (const r of p.releases) out(`api/v1/${p.slug}/${r.version}.json`, { ...meta, name: p.name, ...r });
}
if (D.legacy) out("api/v1/history.json", { ...meta, description: "Release dates only, for RHEL 2.1–7.9 and Red Hat Linux.", codenames: D.legacy.codenames, rhel: D.legacy.rhel, redhat_linux: D.legacy.rhl });

console.log(`v${VERSION} base ${BASE}: ${all.length} releases, ${products.length} products → feed.xml, feed.json, feeds/*.xml, api/v1/`);
