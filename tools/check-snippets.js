#!/usr/bin/env node
// Extracts every Shell, Ansible and YAML snippet from data.js into .snippets/ so linters can check them,
// and runs the checks that need nothing but bash and Node: shell syntax (bash -n).
// CI then runs ShellCheck, yamllint and ansible-playbook --syntax-check on the extracted files.
//
//   node tools/check-snippets.js            extract + bash -n; exits non-zero on a syntax error
//   node tools/check-snippets.js --list     print the index (file → product, release, feature)
//
// Each extracted file starts with a comment naming its release and feature, and .snippets/index.json
// maps file names back to them, so linter output can be traced to the slide.
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, ".snippets");
global.window = {};
require(path.join(ROOT, "data.js"));
const D = window.DATA;
const PRODUCTS = ["rhel10", "rhel", "rhel8", "ocp", "ocpv"];
const SHORT = { rhel10: "RHEL", rhel: "RHEL", rhel8: "RHEL", ocp: "OpenShift", ocpv: "OpenShift Virtualization" };

// Ansible snippets are either whole plays ("- hosts: …" / "- name: …\n  hosts: …") or a list of tasks.
// Tasks are wrapped in a stub play so ansible-playbook --syntax-check can parse them.
const isPlay = s => /^-\s+hosts:/m.test(s) || /^-\s+name:[^\n]*\n\s+hosts:/.test(s.trimStart());
const indent = (s, n) => s.split("\n").map(l => (l.trim() ? " ".repeat(n) + l : l)).join("\n");
const wrapTasks = s => `- name: dnf-whatsnew snippet\n  hosts: localhost\n  gather_facts: false\n  tasks:\n${indent(s.trimEnd(), 4)}\n`;

fs.rmSync(OUT, { recursive: true, force: true });
for (const d of ["shell", "ansible", "yaml"]) fs.mkdirSync(path.join(OUT, d), { recursive: true });

const index = {};
let count = { shell: 0, ansible: 0, yaml: 0 };
for (const p of PRODUCTS) {
  for (const r of D[p] || []) {
    r.features.forEach((f, i) => {
      for (const kind of ["shell", "ansible", "yaml"]) {
        if (!f[kind]) continue;
        const name = `${p}-${r.version}-${i + 1}`;
        const where = `${SHORT[p]} ${r.version}, slide ${i + 1}: ${f.title}`;
        const file = kind === "shell" ? `shell/${name}.sh` : `${kind}/${name}.yml`;
        let body = f[kind].replace(/\s+$/, "") + "\n";
        if (kind === "shell") body = `# shellcheck shell=bash\n# ${where}\n${body}`;
        else if (kind === "ansible") body = `---\n# ${where}\n${isPlay(body) ? body : wrapTasks(body)}`;
        else body = `# ${where}\n${body}`;
        fs.writeFileSync(path.join(OUT, file), body);
        index[file] = { product: p, version: r.version, slide: i + 1, title: f.title, kind };
        count[kind]++;
      }
    });
  }
}
fs.writeFileSync(path.join(OUT, "index.json"), JSON.stringify(index, null, 2) + "\n");

// The snippets use RHEL System Roles by their RPM names (rhel-system-roles.<role>), which aren't on Galaxy.
// Empty stand-in roles let ansible-playbook --syntax-check check each play's structure without them.
const roles = new Set();
for (const file of Object.keys(index).filter(f => f.startsWith("ansible/"))) {
  for (const m of fs.readFileSync(path.join(OUT, file), "utf8").matchAll(/^\s*-\s+(?:role:\s*)?(rhel-system-roles\.\w+)\s*$/gm)) roles.add(m[1]);
}
for (const role of roles) {
  fs.mkdirSync(path.join(OUT, "roles", role, "tasks"), { recursive: true });
  fs.writeFileSync(path.join(OUT, "roles", role, "tasks", "main.yml"), "---\n[]\n");
}

// --report <shellcheck-json1-file>: turn ShellCheck findings into GitHub annotations named after the slide,
// plus a summary table for the job page. With --strict, exits 1 when there are findings.
const ri = process.argv.indexOf("--report");
if (ri > 0) {
  const sc = JSON.parse(fs.readFileSync(process.argv[ri + 1], "utf8") || '{"comments":[]}').comments || [];
  const rows = [];
  for (const c of sc) {
    const file = path.relative(OUT, path.resolve(c.file)).split(path.sep).join("/");
    const x = index[file];
    // The extracted file has two header lines; report the line number within the snippet itself.
    const where = x ? `${SHORT[x.product]} ${x.version}, slide ${x.slide}: ${x.title}` : file;
    const line = Math.max(1, c.line - 2);
    console.log(`::${process.argv.includes("--strict") ? "error" : "warning"} title=Snippet ${where}::SC${c.code} (snippet line ${line}): ${c.message}`);
    rows.push(`| ${where.replace(/\|/g, "\\|")} | ${line} | [SC${c.code}](https://www.shellcheck.net/wiki/SC${c.code}) | ${c.message.replace(/\|/g, "\\|")} |`);
  }
  const summary = rows.length
    ? `### ShellCheck: ${rows.length} finding(s) in snippets\n\n| Snippet | Line | Code | Message |\n| --- | --- | --- | --- |\n${rows.join("\n")}\n`
    : "### ShellCheck: no findings in snippets ✓\n";
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
  console.log(summary);
  process.exit(rows.length && process.argv.includes("--strict") ? 1 : 0);
}

if (process.argv.includes("--list")) {
  for (const [file, x] of Object.entries(index)) console.log(`${file}\t${x.product} ${x.version} #${x.slide}\t${x.title}`);
  process.exit(0);
}

// bash -n: catches unbalanced quotes, stray redirections from <placeholders>, broken heredocs…
const errors = [];
for (const file of Object.keys(index).filter(f => f.startsWith("shell/"))) {
  const res = spawnSync("bash", ["-n", path.join(OUT, file)], { encoding: "utf8" });
  if (res.status !== 0) {
    const x = index[file];
    errors.push(`${SHORT[x.product]} ${x.version}, slide ${x.slide} "${x.title}" (${file}):\n    ${res.stderr.trim().replace(/\n/g, "\n    ")}`);
  }
}

console.log(`Extracted ${count.shell} shell, ${count.ansible} Ansible and ${count.yaml} YAML snippets to .snippets/`);
if (errors.length) {
  console.error(`✗ ${errors.length} shell snippet(s) don't parse:\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log("✓ All shell snippets parse (bash -n)");
