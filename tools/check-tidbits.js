// Counts tidbits per product. Prints a JSON array of products below MIN; with --github-output it also
// writes `short=<json>` to $GITHUB_OUTPUT so the weekly workflow can ask for more.
const fs = require("fs");
const path = require("path");
global.window = {};
require(path.join(__dirname, "..", "data.js"));
const D = window.DATA;

const MIN = 10, MAX = 20;
const PRODUCTS = ["rhel10", "rhel", "rhel8", "ocp", "ocpv"];
const short = PRODUCTS.map(key => {
  const list = (D.tidbits || []).filter(t => t.product === key);
  return { key, name: D.names[key], count: list.length, need: MAX - list.length, titles: list.map(t => t.title) };
}).filter(p => p.count < MIN);

for (const p of short) console.error(`${p.name}: ${p.count} tidbits (min ${MIN})`);
console.log(JSON.stringify(short, null, 2));
if (process.argv.includes("--github-output") && process.env.GITHUB_OUTPUT)
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `short=${JSON.stringify(short)}\n`);