import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const args = process.argv.slice(2);
const flag = name => args[args.indexOf(name) + 1];
const themeDir = path.resolve(flag("--dir") || "");
if (!flag("--dir") || !fs.existsSync(themeDir)) {
  console.error("Usage: node sellauth-theme/scripts/integrate-theme.mjs --dir themes/<THEME_ID>");
  process.exit(1);
}
const masterPath = path.join(themeDir, "layouts", "master.njk");
const shopPath = path.join(themeDir, "templates", "shop.njk");
const settingsPath = path.join(themeDir, "settings.json");
for (const required of [masterPath, shopPath, settingsPath]) {
  if (!fs.existsSync(required)) {
    console.error("Required generated SellAuth file is missing: " + path.relative(themeDir, required));
    process.exit(1);
  }
}
const read = p => fs.readFileSync(p, "utf8");
const backupRoot = path.join(themeDir, ".prime-lane-backup");
fs.mkdirSync(backupRoot, { recursive: true });
for (const p of [masterPath, shopPath, settingsPath]) {
  const relative = path.relative(themeDir, p);
  const backup = path.join(backupRoot, relative);
  fs.mkdirSync(path.dirname(backup), { recursive: true });
  if (!fs.existsSync(backup)) fs.copyFileSync(p, backup);
}
let master = read(masterPath);
const cssTag = '<link rel="stylesheet" href="{{ \'prime-lane.css\' | assetUrl }}">';
const jsTag = '<script src="{{ \'prime-lane.js\' | assetUrl }}" defer></script>';
if (!master.includes("prime-lane.css")) {
  if (!/<\\/head\\s*>/i.test(master)) throw new Error("Could not find </head> in layouts/master.njk; no files changed.");
  master = master.replace(/<\\/head\\s*>/i, `  ${cssTag}\\n  ${jsTag}\\n</head>`);
}
const sourceRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname, ".."));
const copyDir = (from, to) => {
  if (!fs.existsSync(from)) return;
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name), dest = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(src, dest);
    else fs.copyFileSync(src, dest);
  }
};
copyDir(path.join(sourceRoot, "assets"), path.join(themeDir, "assets"));
copyDir(path.join(sourceRoot, "snippets"), path.join(themeDir, "snippets"));
copyDir(path.join(sourceRoot, "components"), path.join(themeDir, "components"));
fs.writeFileSync(shopPath, read(path.join(sourceRoot, "templates", "shop.njk")));
const defaults = JSON.parse(read(path.join(sourceRoot, "settings.default.json")));
const current = JSON.parse(read(settingsPath));
current.templates ||= {};
current.templates.shop ||= { layout: "master", components: {}, components_order: [] };
current.templates.shop.layout ||= "master";
current.templates.shop.components ||= {};
Object.assign(current.templates.shop.components, defaults.templates.shop.components);
current.templates.shop.components_order = defaults.templates.shop.components_order;
fs.writeFileSync(masterPath, master);
fs.writeFileSync(settingsPath, JSON.stringify(current, null, 2) + "\\n");
console.log("Prime Lane components, assets and shop template installed.");
console.log("Backups saved under " + path.relative(themeDir, backupRoot));
console.log("Generated product, cart, checkout and account templates were left untouched.");
