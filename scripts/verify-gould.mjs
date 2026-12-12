import assert from "node:assert/strict";
import fs from "node:fs";

const dataFile = fs.readFileSync(
  new URL("../src/data/gouldData.ts", import.meta.url),
  "utf8"
);

// Verify both branch WhatsApp numbers and required menu items exist
assert.match(dataFile, /6287856849947/, "Setiabudi WA number must match");
assert.match(dataFile, /6287785755579/, "Benhil WA number must match");

const requiredMenuItems = [
  "Tiger Bomb",
  "Mont Blanc",
  "Dirty Bomb & Canelé Bomb",
  "Hot Cappuccino Lite",
  "The Gould Standard (House Benedict)",
  "Peri-Peri Chicken",
  "The Butcher's Steak Sandwich",
  "NY Strip Steak Frites",
  "Gould Jam Doughnuts",
];

for (const item of requiredMenuItems) {
  assert.ok(dataFile.includes(item), `Missing required menu item: ${item}`);
}

// Verify all Unsplash URLs are free images.unsplash.com and return HTTP 200
const urls = [...dataFile.matchAll(/https:\/\/images\.unsplash\.com\/[^\s"']+/g)].map(
  (m) => m[0]
);
assert.ok(urls.length >= 11, "Expected at least 11 curated Unsplash URLs");

const checks = await Promise.all(
  [...new Set(urls)].map(async (url) => {
    const res = await fetch(url, { method: "HEAD" });
    return { url, status: res.status };
  })
);

for (const check of checks) {
  assert.equal(
    check.status,
    200,
    `Expected HTTP 200 for ${check.url}, got ${check.status}`
  );
}

console.log(
  `✓ Verified 2 branches, ${requiredMenuItems.length} signature menu items, and ${checks.length} live HTTP-200 editorial photos.`
);
