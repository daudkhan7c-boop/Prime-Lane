import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "prime-lane-theme-"));
const theme = path.join(tmp, "theme-123");
const write = (p, value) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, value);
};
write(path.join(theme, "layouts/master.njk"), "<html><head><title>Existing theme</title></head><body></body></html>");
write(path.join(theme, "templates/shop.njk"), "ORIGINAL SHOP TEMPLATE");
write(path.join(theme, "templates/product.njk"), "KEEP PRODUCT TEMPLATE");
write(path.join(theme, "templates/cart.njk"), "KEEP CART TEMPLATE");
write(path.join(theme, "settings.json"), JSON.stringify({
  templates: {
    shop: { layout: "master", components: { navbar: { type: "navbar", properties: {} } }, components_order: [] },
    product: { layout: "master", components: { "product-page": { type: "product-page", properties: {} } }, components_order: ["product-page"] },
    cart: { layout: "master", components: { "cart-page": { type: "cart-page", properties: {} } }, components_order: ["cart-page"] }
  },
  global: { properties: { brand: "Prime Lane" } }
}));
const installer = path.join(root, "sellauth-theme/scripts/integrate-theme.mjs");
execFileSync(process.execPath, [installer, "--dir", theme], { stdio: "pipe" });
const master = fs.readFileSync(path.join(theme, "layouts/master.njk"), "utf8");
const shop = fs.readFileSync(path.join(theme, "templates/shop.njk"), "utf8");
const settings = JSON.parse(fs.readFileSync(path.join(theme, "settings.json"), "utf8"));
assert.equal((master.match(/prime-lane\.css/g) || []).length, 1, "CSS should be injected once");
assert.equal((master.match(/prime-lane\.js/g) || []).length, 1, "JS should be injected once");
assert.ok(master.indexOf("prime-lane.css") < master.indexOf("</head>"), "CSS must be inside head");
assert.match(shop, /render_component componentId/, "Shop template must use SellAuth component renderer");
assert.deepEqual(settings.templates.shop.components_order, ["hero", "marquee", "products", "benefits", "quote"]);
assert.ok(settings.templates.shop.components.navbar, "Existing shop components must be preserved");
assert.equal(settings.global.properties.brand, "Prime Lane", "Global settings must be preserved");
assert.equal(fs.readFileSync(path.join(theme, "templates/product.njk"), "utf8"), "KEEP PRODUCT TEMPLATE");
assert.equal(fs.readFileSync(path.join(theme, "templates/cart.njk"), "utf8"), "KEEP CART TEMPLATE");
assert.equal(fs.readFileSync(path.join(theme, ".prime-lane-backup/templates/shop.njk"), "utf8"), "ORIGINAL SHOP TEMPLATE");
execFileSync(process.execPath, [installer, "--dir", theme], { stdio: "pipe" });
const masterAgain = fs.readFileSync(path.join(theme, "layouts/master.njk"), "utf8");
assert.equal((masterAgain.match(/prime-lane\.css/g) || []).length, 1, "Installer must be idempotent");
fs.rmSync(tmp, { recursive: true, force: true });
console.log("SellAuth integration installer tests passed.");
