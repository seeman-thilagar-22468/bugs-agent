#!/usr/bin/env node
// Starts, reuses or stops the agent's own Chrome profiles. Works on Linux, Mac and Windows (Node only, no packages).
//   node scripts/browser.js start 1     -> ready (already open) | ready (started)
//   node scripts/browser.js stop 1      -> stopped | already closed
//   node scripts/browser.js 1           -> same as start 1
// Profile N uses the folder ~/.cache/bugs-agent/qa-agent-N and the debug port 9332+N (127.0.0.1 only).
// Exit codes: 0 ok, 2 profile is open in another Chrome without a debug port, 3 could not start/stop, 4 bad usage.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const http = require("node:http");
const { spawn, spawnSync } = require("node:child_process");

const PROFILES = { 1: 9333, 2: 9334, 3: 9335 };
const [first, second] = process.argv.slice(2);
const command = ["start", "stop"].includes(first) ? first : "start";
const number = Number(["start", "stop"].includes(first) ? second : first);

if (!PROFILES[number]) {
  console.error("Usage: node scripts/browser.js [start|stop] <1|2|3>");
  process.exit(4);
}

const port = PROFILES[number];
const dir = path.join(os.homedir(), ".cache", "bugs-agent", `qa-agent-${number}`);
const pidFile = path.join(dir, ".agent-pid");
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function probe() {
  return new Promise((resolve) => {
    const req = http.get({ host: "127.0.0.1", port, path: "/json/version", timeout: 1000 }, (res) => {
      let body = "";
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => {
        try { resolve(JSON.parse(body)); } catch { resolve(null); }
      });
    });
    req.on("error", () => resolve(null));
    req.on("timeout", () => { req.destroy(); resolve(null); });
  });
}

function findChrome() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const candidates = {
    linux: ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/opt/google/chrome/chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"],
    darwin: ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"],
    win32: [
      path.join(process.env.PROGRAMFILES || "C:\\Program Files", "Google", "Chrome", "Application", "chrome.exe"),
      path.join(process.env["PROGRAMFILES(X86)"] || "C:\\Program Files (x86)", "Google", "Chrome", "Application", "chrome.exe"),
      path.join(process.env.LOCALAPPDATA || "", "Google", "Chrome", "Application", "chrome.exe")
    ]
  }[process.platform] || [];
  return candidates.find((file) => fs.existsSync(file)) || null;
}

// Linux and Mac: Chrome keeps SingletonLock -> "<host>-<pid>" while a Chrome has the folder open.
function lockedByRunningChrome() {
  try {
    const target = fs.readlinkSync(path.join(dir, "SingletonLock"));
    const pid = Number(target.split("-").pop());
    if (!pid) return false;
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

async function start() {
  if (await probe()) return console.log(`ready (already open) on port ${port}`);
  if (lockedByRunningChrome()) {
    console.error(`This profile (qa-agent-${number}) is open in a Chrome window that was not started by this script, so it cannot be driven. Close that window, then run this again.`);
    process.exit(2);
  }
  const chrome = findChrome();
  if (!chrome) {
    console.error("Google Chrome was not found. Install it, or set CHROME_PATH to its full path.");
    process.exit(3);
  }
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const child = spawn(chrome, [
    `--user-data-dir=${dir}`,
    `--remote-debugging-port=${port}`,
    "--remote-debugging-address=127.0.0.1",
    "--password-store=basic",
    "--no-first-run",
    "--no-default-browser-check",
    "--window-size=1400,950",
    "about:blank"
  ], { detached: true, stdio: "ignore" });
  child.on("error", () => {});
  child.unref();
  fs.writeFileSync(pidFile, String(child.pid), { mode: 0o600 });
  for (let i = 0; i < 40; i++) {
    if (await probe()) return console.log(`ready (started) on port ${port}`);
    await sleep(500);
  }
  console.error("Chrome did not open its debug port within 20 seconds.");
  process.exit(3);
}

function kill(pid, force) {
  if (process.platform === "win32") {
    spawnSync("taskkill", ["/pid", String(pid), "/t", ...(force ? ["/f"] : [])], { stdio: "ignore" });
  } else {
    try { process.kill(pid, force ? "SIGKILL" : "SIGTERM"); } catch { /* already gone */ }
  }
}

async function waitClosed(ms) {
  for (let waited = 0; waited < ms; waited += 500) {
    if (!(await probe())) return true;
    await sleep(500);
  }
  return false;
}

// Chrome started some other way: ask it to quit through the debug port (needs a global WebSocket, Node 22+).
async function quitByPort(info) {
  if (typeof WebSocket !== "function" || !info.webSocketDebuggerUrl) return false;
  await new Promise((resolve) => {
    const socket = new WebSocket(info.webSocketDebuggerUrl);
    socket.onopen = () => socket.send(JSON.stringify({ id: 1, method: "Browser.close" }));
    socket.onclose = resolve;
    socket.onerror = resolve;
    setTimeout(resolve, 3000);
  });
  return waitClosed(5000);
}

async function stop() {
  const info = await probe();
  let pid = 0;
  try { pid = Number(fs.readFileSync(pidFile, "utf8")); } catch { /* no id file */ }

  if (!info && !(pid && lockedByRunningChrome())) {
    fs.rmSync(pidFile, { force: true });
    return console.log("already closed");
  }
  if (pid) {
    kill(pid, false);
    if (!(await waitClosed(8000))) {
      kill(pid, true);
      await waitClosed(4000);
    }
  } else if (info) {
    if (!(await quitByPort(info))) {
      console.error(`This Chrome was not started by this script and could not be closed from here. Close the qa-agent-${number} window yourself.`);
      process.exit(3);
    }
  }
  fs.rmSync(pidFile, { force: true });
  if (await probe()) {
    console.error("Chrome is still running.");
    process.exit(3);
  }
  console.log("stopped");
}

(command === "stop" ? stop() : start()).catch((error) => {
  console.error(String(error?.message || error));
  process.exit(3);
});
