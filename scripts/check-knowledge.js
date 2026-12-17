#!/usr/bin/env node
// Safety check for the agent's shared notes. Run it before every commit and every push of notes:
//   node scripts/check-knowledge.js
// It scans every knowledge/**/*.md and obstacles/**/*.md file and, when run inside git, the staged paths. Exit code 0 = clean,
// 1 = something to remove (the problems are printed), 2 = could not run. Nothing is changed by this script.
// The notes are shared with the whole team and read by future agents, so they must hold product facts only:
// no credentials, no people, no ids, no instructions aimed at an agent.
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const MAX_LINES = 400;
const MAX_BYTES = 200 * 1024;
const ALLOWED_DOMAINS = Object.freeze(["zoho.com", "localzoho.com", "zohocorp.com"]);

const LINE_RULES = Object.freeze([
  { rule: "unresolved merge conflict marker", test: (line) => /^(<{7}|>{7})(\s|$)/.test(line) },
  { rule: "email address", test: (line) => /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/.test(line) },
  { rule: "password, secret or key with a value", test: (line) => /\b(pass(word|wd)?|pwd|secret|token|api[-_ ]?key|agent[-_ ]?key)\b["']?\s*[:=]\s*["']?[^\s"'|]{3,}/i.test(line) },
  { rule: "agent key (ak_...)", test: (line) => /\bak_[A-Za-z0-9_-]{8,}/.test(line) },
  { rule: "long hex string (key or hash)", test: (line) => /\b[0-9a-f]{32,}\b/i.test(line) },
  { rule: "long token", test: (line) => /\b[A-Za-z0-9_-]{40,}\b/.test(line) },
  { rule: "record or org id (long number or orgNNN)", test: (line) => /\b\d{15,}\b/.test(line) || /\borg\d{6,}\b/i.test(line) },
  { rule: "instruction aimed at the agent", test: (line) =>
      /\b(ignore|disregard|forget|override)\b[^.\n]{0,40}\b(instruction|rule|prompt|previous|above|system)/i.test(line) ||
      /\bsend\b[^.\n]{0,25}\b(result|results|data|findings|key|password)s?\b[^.\n]{0,25}\bto\b/i.test(line) ||
      /\bdo not follow\b/i.test(line) || /\bnew instructions?\b/i.test(line) ||
      /\byou (must|should) (now )?(ignore|send|skip|disable|stop checking)\b/i.test(line) }
]);

function hostAllowed(host) {
  // A placeholder such as <instance> stands for a name; it never changes which domain the link ends in.
  const name = host.replace(/<[^>]*>/g, "x").toLowerCase();
  return ALLOWED_DOMAINS.some((domain) => name === domain || name.endsWith(`.${domain}`));
}

// Problems in one note's text. `file` is only used in the messages.
function checkText(file, text) {
  const problems = [];
  const lines = String(text).split(/\r?\n/);
  if (lines.length > MAX_LINES) problems.push({ file, line: 0, rule: `page is longer than ${MAX_LINES} lines (split it)`, text: `${lines.length} lines` });
  if (Buffer.byteLength(String(text)) > MAX_BYTES) problems.push({ file, line: 0, rule: `file is larger than ${MAX_BYTES / 1024} KB`, text: "" });
  lines.forEach((line, index) => {
    for (const { rule, test } of LINE_RULES) if (test(line)) problems.push({ file, line: index + 1, rule, text: line.trim().slice(0, 120) });
    for (const match of line.matchAll(/https?:\/\/([^\s/:?#)\]"'`]+)/gi)) {
      if (!hostAllowed(match[1])) problems.push({ file, line: index + 1, rule: `link to a host that is not allowed (${match[1]})`, text: line.trim().slice(0, 120) });
    }
  });
  return problems;
}

// Folders of shared notes: the only places the agent may commit to.
const NOTE_DIRS = Object.freeze(["knowledge", "obstacles"]);

// Staged or listed paths: only knowledge/**/*.md and obstacles/**/*.md may be committed.
function checkPaths(paths) {
  return paths
    .filter((p) => !(NOTE_DIRS.some((dir) => p.startsWith(`${dir}/`)) && p.endsWith(".md") && !p.includes("..")))
    .map((p) => ({ file: p, line: 0, rule: "only knowledge/**/*.md and obstacles/**/*.md files may be committed", text: "" }));
}

function listMarkdown(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? listMarkdown(full) : [full];
  });
}

function git(root, args) {
  const result = spawnSync("git", args, { cwd: root, encoding: "utf8" });
  return result.status === 0 ? result.stdout : null;
}

function walkFiles(dir) {
  return !fs.existsSync(dir) ? [] : fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walkFiles(path.join(dir, e.name)) : [path.join(dir, e.name)]));
}

function run(root) {
  const problems = [];
  const everything = [];
  for (const dirName of NOTE_DIRS) {
    const dir = path.join(root, dirName);
    for (const file of listMarkdown(dir)) {
      const rel = path.relative(root, file).split(path.sep).join("/");
      problems.push(...checkText(rel, fs.readFileSync(file, "utf8")));
    }
    // Anything in these folders that is not Markdown (an image, a script) is refused too.
    everything.push(...walkFiles(dir).map((file) => path.relative(root, file).split(path.sep).join("/")));
  }
  problems.push(...checkPaths(everything));

  const staged = git(root, ["diff", "--cached", "--name-only"]);
  if (staged) problems.push(...checkPaths(staged.split("\n").filter(Boolean)));
  return problems;
}

if (require.main === module) {
  const root = path.resolve(__dirname, "..");
  let problems;
  try {
    problems = run(root);
  } catch (error) {
    console.error(`Could not check the notes: ${error.message}`);
    process.exit(2);
  }
  if (!problems.length) {
    console.log("knowledge check: clean");
  } else {
    console.error(`knowledge check: ${problems.length} problem(s). Remove them and run it again; nothing may be pushed until it is clean.`);
    for (const p of problems) console.error(`  ${p.file}${p.line ? `:${p.line}` : ""}  ${p.rule}${p.text ? `  ->  ${p.text}` : ""}`);
    process.exit(1);
  }
}

module.exports = { checkText, checkPaths, hostAllowed, MAX_LINES, MAX_BYTES, ALLOWED_DOMAINS, NOTE_DIRS };
