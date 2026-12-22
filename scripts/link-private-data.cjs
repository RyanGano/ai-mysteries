// Link the private data repo into the paths the rest of this repo expects.
//
//   node scripts/link-private-data.cjs [path-to-private-repo]
//
// Book content, design docs and covers live in a private repo, because this one is public. The
// clone is expected beside this repo, or wherever AI_MYSTERIES_PRIVATE or the argument points.
// Uses junctions on Windows (no admin rights needed) and symlinks elsewhere. Safe to re-run: it
// never replaces a real folder that has something in it.

const fs = require("fs");
const path = require("path");
const { LINKS, ROOT } = require("./lib/private-data.cjs");

const target = path.resolve(
  process.argv[2] || process.env.AI_MYSTERIES_PRIVATE || path.join(ROOT, "..", "ai-mysteries-private"),
);
if (!fs.existsSync(path.join(target, ".git"))) {
  console.error(`No private data repo at ${target}. Clone it there, or pass its path.`);
  process.exit(1);
}

let failed = false;
for (const [from, to] of Object.entries(LINKS)) {
  const link = path.join(ROOT, from);
  const dest = path.join(target, to);
  const st = fs.lstatSync(link, { throwIfNoEntry: false });
  if (st?.isSymbolicLink()) {
    if (fs.existsSync(link) && fs.realpathSync(link) === fs.realpathSync(dest)) {
      console.log(`ok       ${from}`);
      continue;
    }
    fs.unlinkSync(link);
  } else if (st) {
    if (!st.isDirectory() || fs.readdirSync(link).length > 0) {
      console.error(`BLOCKED  ${from} is a real folder with files in it. Move them into ${dest} first.`);
      failed = true;
      continue;
    }
    fs.rmdirSync(link);
  }
  fs.mkdirSync(path.dirname(link), { recursive: true });
  fs.symlinkSync(dest, link, "junction");
  console.log(`linked   ${from} -> ${dest}`);
}
process.exit(failed ? 1 : 0);
