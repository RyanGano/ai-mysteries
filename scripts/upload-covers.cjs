// Upload covers that differ from the live ones. Run by the private repo's shipping workflow after
// it signs in to Azure; needs the az CLI and Blob Data Contributor on the covers container.
//
//   node scripts/upload-covers.cjs <private-repo-root> [--dry-run]
//
// Compares MD5s, so an unchanged cover is never re-sent. Covers with no matching book are skipped.

const { execFileSync } = require("child_process");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const root = path.resolve(process.argv[2] || ".");
const dryRun = process.argv.includes("--dry-run");
const cfg = JSON.parse(fs.readFileSync(path.join(root, "ship.config.json"), "utf8"));
const store = ["--account-name", cfg.storageAccount, "--auth-mode", "login"];
const az = (args) => execFileSync("az", args, { encoding: "utf8", maxBuffer: 1 << 26 });

const live = new Map(
  JSON.parse(
    az(["storage", "blob", "list", "-c", cfg.coverContainer, "--num-results", "*", ...store, "-o", "json"]),
  ).map((b) => [b.name, b.properties.contentSettings.contentMd5]),
);

let uploaded = 0;
let same = 0;
for (const name of fs.readdirSync(path.join(root, "covers")).sort()) {
  if (!name.endsWith(".webp")) continue;
  if (!fs.existsSync(path.join(root, "Content", name.slice(0, -5), "meta.json"))) {
    console.log(`skipped  ${name} (no such book)`);
    continue;
  }
  const file = path.join(root, "covers", name);
  const md5 = crypto.createHash("md5").update(fs.readFileSync(file)).digest("base64");
  if (live.get(name) === md5) {
    same++;
    continue;
  }
  if (!dryRun) {
    az([
      ...["storage", "blob", "upload", "-c", cfg.coverContainer, "-n", name, "-f", file, "--overwrite"],
      ...["--content-type", "image/webp", "--content-md5", md5, ...store, "-o", "none"],
    ]);
  }
  console.log(`${dryRun ? "would upload" : "uploaded"}  ${name}`);
  uploaded++;
}
console.log(`${uploaded} ${dryRun ? "to upload" : "uploaded"}, ${same} already live.`);
