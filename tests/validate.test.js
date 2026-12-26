import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

test("Crawlspace removes arsenal-ai.js, enforces connect-src 'self', and uses localStorage adapter", () => {
  assert.equal(fs.existsSync(path.join(ROOT, "arsenal-ai.js")), false);
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.doesNotMatch(html, /arsenal-ai\.js/i);
  assert.match(html, /connect-src 'self'/);
  assert.match(html, /window\.localStorage\.getItem/);
  assert.match(html, /window\.localStorage\.setItem/);
});
