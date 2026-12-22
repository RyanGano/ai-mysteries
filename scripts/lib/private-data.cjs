// Where the private data repo's folders appear inside this one.

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "..");

const LINKS = {
  docs: "docs",
  "ai-mysteries-api/Content": "Content",
  "ai-mysteries-web/public/covers": "covers",
};

// The private clone's root, found by following the docs link.
function privateRoot() {
  const docs = path.join(ROOT, "docs");
  const root = fs.existsSync(docs) ? path.dirname(fs.realpathSync(docs)) : null;
  if (!root || !fs.existsSync(path.join(root, "ship.config.json"))) {
    throw new Error("Private data repo isn't linked. Run: node scripts/link-private-data.cjs");
  }
  return root;
}

// Non-secret values that still don't belong in a public repo (API host, database address).
const shipConfig = () => JSON.parse(fs.readFileSync(path.join(privateRoot(), "ship.config.json"), "utf8"));

module.exports = { ROOT, LINKS, privateRoot, shipConfig };
