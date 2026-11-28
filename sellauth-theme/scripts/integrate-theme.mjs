import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const flag = name => {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
};
const dirArg = flag("--dir");
if (!dirArg) {
  console.error("Usage: node sellauth-theme/scripts/integrate-theme.mjs --dir themes/<THEME_ID>");
  process.exit(1);
}
const themeDir = path.resolve(dirArg);
if (!fs.existsSync(themeDir)) throw new Error("Theme directory does not exist: " + themeDir);

const masterPath = path.join(themeDir, "layouts", "master.njk");
const shopPath = path.join(themeDir, "templates", "shop.njk");
const settingsPath = path.join(themeDir, "settings.json");
for (const required of [masterPath, shopPath, settingsPath]) {
  if (!fs.existsSync(required)) {
    throw new Error("Required generated SellAuth file is missing: " + path.relative(themeDir, required));
  }
}
const read = p => fs.readFileSync(p, "utf8");
const sourceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const defaults = JSON.parse(read(path.join(sourceRoot, "settings.default.json")));
const current = JSON.parse(read(settingsPath));
if (!current || typeof current !== "object" || !current.templates || typeof current.templates !== "object") {
  throw new Error("settings.json is not a valid SellAuth theme settings file.");
}
const originalMaster = read(masterPath);
if (!/<\/head\s*>/i.test(originalMaster) && !originalMaster.includes("prime-lane.css")) {
  throw new Error("Could not find </head> in layouts/master.njk; no files changed.");
}
const originalShop = read(shopPath);
const originalSettings = read(settingsPath);
const backupRoot = path.join(themeDir, ".prime-lane-backup");
fs.mkdirSync(backupRoot, { recursive: true });
for (const [relative, content] of [
  ["layouts/master.njk", originalMaster],
  ["templates/shop.njk", originalShop],
  ["settings.json", originalSettings]
]) {
  const backup = path.join(backupRoot, relative);
  fs.mkdirSync(path.dirname(backup), { recursive: true });
  if (!fs.existsSync(backup)) fs.writeFileSync(backup, content);
}

let master = originalMaster;
const cssTag = '<link rel="stylesheet" href="{{ \'prime-lane.css\' | assetUrl }}">';
const jsTag = '<script src="{{ \'prime-lane.js\' | assetUrl }}" defer></script>';
if (!master.includes("prime-lane.css")) {
  master = master.replace(/<\/head\s*>/i, "  " + cssTag + "\n  " + jsTag + "\n</head>");
} else if (!master.includes("prime-lane.js")) {
  master = master.replace(/<\/head\s*>/i, "  " + jsTag + "\n</head>");
}

const copyDir = (from, to) => {
  if (!fs.existsSync(from)) return;
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dest = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(src, dest);
    else fs.copyFileSync(src, dest);
  }
};

const shopSettings = current.templates.shop || { layout: "master", components: {}, components_order: [] };
shopSettings.layout ||= "master";
shopSettings.components ||= {};
Object.assign(shopSettings.components, defaults.templates.shop.components);
shopSettings.components_order = defaults.templates.shop.components_order;
current.templates.shop = shopSettings;

copyDir(path.join(sourceRoot, "assets"), path.join(themeDir, "assets"));
copyDir(path.join(sourceRoot, "snippets"), path.join(themeDir, "snippets"));
copyDir(path.join(sourceRoot, "components"), path.join(themeDir, "components"));
fs.writeFileSync(shopPath, read(path.join(sourceRoot, "templates", "shop.njk")));
fs.writeFileSync(masterPath, master);
fs.writeFileSync(settingsPath, JSON.stringify(current, null, 2) + "\n");

console.log("Prime Lane components, assets and homepage installed.");
console.log("Original master, homepage and settings backed up in .prime-lane-backup/");
console.log("Existing product, cart, checkout and account templates were left untouched.");
