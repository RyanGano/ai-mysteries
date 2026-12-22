// Ship a finished book: check it, stamp its version, push it to the private data repo, and wait
// until prod serves it. The push starts that repo's workflow, which does the Azure work, so this
// needs no Azure sign-in and works the same on a laptop and in a cloud session.
//
//   node scripts/ship-book.cjs <bookId>       # publish, then verify against prod
//   node scripts/ship-book.cjs --sync         # pull the latest data (run before starting a book)
//   node scripts/ship-book.cjs --save "msg"   # push doc and tracker edits; refuses unshipped book data

const { execFileSync, spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const { ROOT, privateRoot, shipConfig } = require("./lib/private-data.cjs");

const WAIT_SECONDS = 600; // the workflow takes a few minutes before prod can see the book

const PRIVATE = privateRoot();
const git = (...args) => execFileSync("git", ["-C", PRIVATE, ...args], { encoding: "utf8" }).trim();
const run = (cmd, args) => spawnSync(cmd, args, { cwd: ROOT, stdio: "inherit" }).status === 0;
const die = (msg) => {
  console.error(msg);
  process.exit(1);
};

// Private data must never be pushed anywhere but the private repo.
function checkRemote() {
  const url = git("remote", "get-url", "--push", "origin");
  if (!/[/:]ai-mysteries-private(\.git)?$/.test(url)) die(`Unexpected push target: ${url}`);
}

function pull() {
  git("fetch", "origin", "main");
  git("rebase", "--autostash", "origin/main");
}

function push(message) {
  checkRemote();
  git("add", "-A");
  if (git("status", "--porcelain")) git("commit", "-m", message);
  pull();
  if (git("rev-list", "origin/main..HEAD")) {
    git("push", "origin", "HEAD:main");
    console.log(`Pushed ${git("rev-parse", "--short", "HEAD")} to the private repo.`);
  } else {
    console.log("Nothing new to push.");
  }
}

function main() {
  const [arg, message] = process.argv.slice(2);
  if (arg === "--sync") {
    pull();
    console.log(`Private data is at ${git("log", "-1", "--format=%h %s")}`);
    return;
  }
  if (arg === "--save") {
    if (!message) die('usage: node scripts/ship-book.cjs --save "message"');
    if (git("status", "--porcelain", "--", "Content", "covers"))
      die("Book data has changes too, and pushing those publishes them. Use: ship-book.cjs <bookId>");
    push(message);
    return;
  }
  if (!arg || arg.startsWith("--")) die("usage: node scripts/ship-book.cjs <bookId> | --sync | --save <message>");

  const meta = path.join(PRIVATE, "Content", arg, "meta.json");
  const cover = path.join(PRIVATE, "covers", `${arg}.webp`);
  for (const f of [meta, cover]) if (!fs.existsSync(f)) die(`Missing ${path.relative(PRIVATE, f)}`);
  const { title, coverImage } = JSON.parse(fs.readFileSync(meta, "utf8"));
  if (!coverImage?.endsWith(`/covers/${arg}.webp`)) die(`meta.json coverImage doesn't point at ${arg}.webp`);

  // Only this book may ship: anything else changed is somebody's unfinished work.
  const others = git("status", "--porcelain", "-uall", "--", "Content", "covers")
    .split("\n")
    .filter(Boolean)
    .map((l) => l.slice(l.search(/(Content|covers)\//)).replace(/"$/, ""))
    .filter((f) => !f.startsWith(`Content/${arg}/`) && f !== `covers/${arg}.webp`);
  if (others.length) die(`Other book data has changes, and shipping would publish it:\n  ${others.join("\n  ")}`);

  if (!run("dotnet", ["run", "--project", "ai-mysteries-tools", "--", "stamp"])) die("Stamping failed.");
  push(`Ship ${title} (${arg})`);

  const api = shipConfig().prodApi;
  if (!run("node", ["scripts/verify-book.cjs", arg, "--api", api, "--wait", String(WAIT_SECONDS)])) {
    die("Not confirmed live. Check the private repo's latest 'Ship books' run.");
  }
}

main();
