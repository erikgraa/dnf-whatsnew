#!/usr/bin/env node
// Renders the social preview cards (og/<page>.png, 1200x630) from tools/og/card.html
// with a headless Chromium browser. Set CHROME to override the browser path.
// Also renders one card per release (og/r/<product>-<version>.png) for the share pages that
// tools/build-feeds.js writes to r/. Those images aren't committed: the Pages deploy renders them.
// Pass --pages-only to skip them.
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

const root = path.join(__dirname, "..");
const candidates = [
  process.env.CHROME,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/microsoft-edge"
].filter(Boolean);
const browser = candidates.find(p => fs.existsSync(p));
if (!browser) {
  console.error("No Chromium-based browser found. Set CHROME=/path/to/chrome.");
  process.exit(1);
}

const outDir = path.join(root, "og");
fs.mkdirSync(outDir, { recursive: true });
const card = pathToFileURL(path.join(__dirname, "og", "card.html")).href;

for (const page of ["rhel", "openshift", "timeline", "api"]) {
  const out = path.join(outDir, `${page}.png`);
  execFileSync(browser, [
    "--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
    "--allow-file-access-from-files", "--window-size=1200,630",
    "--virtual-time-budget=5000", `--screenshot=${out}`, `${card}?p=${page}`
  ], { stdio: "ignore" });
  if (!fs.existsSync(out) || fs.statSync(out).size < 10000) throw new Error(`Failed to render ${out}`);
  console.log(`og/${page}.png`);
}

if (!process.argv.includes("--pages-only")) {
  global.window = {};
  require(path.join(root, "data.js"));
  const D = window.DATA;
  const SLUG = { rhel10: "rhel10", rhel: "rhel9", rhel8: "rhel8", ocp: "openshift", ocpv: "openshift-virtualization" };
  fs.rmSync(path.join(outDir, "r"), { recursive: true, force: true });
  fs.mkdirSync(path.join(outDir, "r"), { recursive: true });
  let n = 0;
  for (const [key, slug] of Object.entries(SLUG)) {
    for (const r of D[key] || []) {
      const out = path.join(outDir, "r", `${slug}-${r.version}.png`);
      execFileSync(browser, [
        "--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
        "--allow-file-access-from-files", "--window-size=1200,630",
        "--virtual-time-budget=5000", `--screenshot=${out}`, `${card}?r=${key}/${r.version}`
      ], { stdio: "ignore" });
      if (!fs.existsSync(out) || fs.statSync(out).size < 10000) throw new Error(`Failed to render ${out}`);
      n++;
    }
  }
  console.log(`og/r/: ${n} release cards`);
}
