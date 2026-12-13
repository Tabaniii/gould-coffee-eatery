import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const globalsCss = fs.readFileSync(
  path.join(rootDir, "src/app/globals.css"),
  "utf8"
);
const dataFile = fs.readFileSync(
  path.join(rootDir, "src/data/gouldData.ts"),
  "utf8"
);
const layoutFile = fs.readFileSync(
  path.join(rootDir, "src/app/layout.tsx"),
  "utf8"
);

// 1. Verify exact brand color tokens from gould_coffee_eatery_brand_design_spec.md
const requiredTokens = [
  "--bg-primary: #F6F1E9",
  "--bg-secondary: #EFE7DC",
  "--bg-card: #FAF7F2",
  "--bg-dark-editorial: #3D1E16",
  "--brand-terracotta: #B5542B",
  "--brand-terracotta-hover: #96411E",
  "--brand-burgundy: #5A261E",
  "--brand-gold: #C69C6D",
  "--brand-amber-soft: #E5C8A8",
  "--text-primary: #241914",
  "--text-secondary: #5E4B41",
  "--text-muted: #8C786C",
  "--text-on-dark: #F6F1E9",
];
for (const token of requiredTokens) {
  assert.ok(globalsCss.includes(token), `Missing CSS token: ${token}`);
}

// 2. Verify Cormorant Garamond + Plus Jakarta Sans font pairing
assert.match(layoutFile, /Cormorant_Garamond/);
assert.match(layoutFile, /Plus_Jakarta_Sans/);

// 3. Verify no forbidden rounded-full / bubbly containers, pastel pink, or pure #FFF/#000 in components
const componentDir = path.join(rootDir, "src/components");
for (const file of fs.readdirSync(componentDir)) {
  if (!file.endsWith(".tsx")) continue;
  const src = fs.readFileSync(path.join(componentDir, file), "utf8");
  assert.ok(
    !src.includes("rounded-full"),
    `Forbidden rounded-full found in ${file}`
  );
  assert.ok(
    !src.includes("#E87B87"),
    `Old pastel pink hex found in ${file}`
  );
  assert.ok(
    !/#FFFFFF|#000000/i.test(src),
    `Pure #FFFFFF or #000000 found in ${file}`
  );
}

// 4. Verify logo & favicon assets exist
for (const asset of [
  "public/gould-logo.jpg",
  "public/gould-tile.png",
  "public/gould-g-terracotta.png",
  "public/gould-g-gold.png",
  "src/app/icon.png",
]) {
  assert.ok(
    fs.existsSync(path.join(rootDir, asset)),
    `Missing brand logo asset: ${asset}`
  );
}

// 5. Verify both branch WA numbers & all 9 spec menu items
assert.match(dataFile, /6287856849947/);
assert.match(dataFile, /6287785755579/);

const requiredMenuItems = [
  "Tiger Bomb",
  "Canelé Bomb",
  "Lion Tamer",
  "Mont Blanc",
  "The Gould Standard (House Benedict)",
  "The Butcher's Steak Sandwich",
  "Peri-Peri Chicken",
  "NY Strip Steak Frites",
  "Gould Jam Doughnuts",
];
for (const item of requiredMenuItems) {
  assert.ok(dataFile.includes(item), `Missing required menu item: ${item}`);
}

// 6. Verify all 11 local @gould.jkt IG photo assets exist in public/ig/
const igPaths = [
  ...new Set([...dataFile.matchAll(/\/ig\/[^\s"']+/g)].map((m) => m[0])),
];
assert.equal(igPaths.length, 11, `Expected 11 unique /ig/ photos, found ${igPaths.length}`);
for (const igPath of igPaths) {
  const fullPath = path.join(rootDir, "public", igPath);
  assert.ok(fs.existsSync(fullPath), `Missing IG photo asset: ${igPath}`);
  assert.ok(
    fs.statSync(fullPath).size > 20_000,
    `IG photo asset looks too small/corrupt: ${igPath}`
  );
}

console.log(
  `✓ Verified all ${requiredTokens.length} Warm Terracotta tokens, architectural radius rules, Gould 'g' logo assets, ${requiredMenuItems.length} menu items, and ${igPaths.length} local @gould.jkt photos.`
);
