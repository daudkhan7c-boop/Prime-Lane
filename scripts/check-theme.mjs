import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import nunjucks from "nunjucks";

const env = nunjucks.configure(["scripts/fixtures", "sellauth-theme"], { autoescape: true });
env.addFilter("assetUrl", file => "/sellauth-theme/assets/" + String(file).split("/").pop());
for (const file of [
  "sellauth-theme/templates/shop.njk",
  "sellauth-theme/snippets/product-card.njk",
  "sellauth-theme/components/hero.njk", "sellauth-theme/components/marquee.njk", "sellauth-theme/components/products.njk", "sellauth-theme/components/benefits.njk", "sellauth-theme/components/quote.njk"
]) {
  nunjucks.compile(readFileSync(file, "utf8"));
  console.log(`Nunjucks syntax OK: ${file}`);
}
const html = env.render("templates/home.njk", { products: [
  { name: "Preview Product", url: "/product/preview", image: "", price: "$1.00", description: "A test product." }
] });
assert.ok(html.includes('href="/sellauth-theme/assets/prime-lane.css"'), "Theme CSS must be loaded by the generated layout head");
assert.match(html, /<main class="marble-home">/, "Marble homepage must render");
assert.match(html, /Preview Product/, "Product context must render through the reusable card");
assert.ok(html.indexOf("prime-lane.css") < html.indexOf("</head>"), "Stylesheet must be inside head");
assert.ok(!readFileSync("sellauth-theme/templates/home.njk", "utf8").includes("prime-lane-assets.njk"), "Homepage content must not inject global assets");
console.log("SellAuth homepage fixture render passed.");
