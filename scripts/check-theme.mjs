import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import nunjucks from "nunjucks";

const env = nunjucks.configure(["sellauth-theme"], { autoescape: true, throwOnUndefined: false });
env.addFilter("renderString", value => new nunjucks.runtime.SafeString(String(value ?? "")));
env.addFilter("shopUrl", value => String(value ?? ""));
for (const file of [
  "sellauth-theme/snippets/product-card.njk",
  "sellauth-theme/components/hero.njk",
  "sellauth-theme/components/marquee.njk",
  "sellauth-theme/components/products.njk",
  "sellauth-theme/components/benefits.njk",
  "sellauth-theme/components/quote.njk"
]) {
  nunjucks.compile(readFileSync(file, "utf8"));
  console.log("Nunjucks syntax OK: " + file);
}
const settings = JSON.parse(readFileSync("sellauth-theme/settings.default.json", "utf8"));
const template = settings.templates.shop;
assert.deepEqual(template.components_order, ["hero", "marquee", "products", "benefits", "quote"]);
for (const id of template.components_order) {
  const component = template.components[id];
  assert.ok(component, "Every ordered component must exist in settings");
  assert.ok(readFileSync("sellauth-theme/components/" + component.type + ".njk", "utf8"), "Every component type must have a template");
}
const html = env.render("components/products.njk", {
  componentId: "products",
  properties: template.components.products.properties,
  products: [{ name: "Preview Product", url: "/product/preview", image: "", price: "$1.00", description: "A test product." }]
});
assert.match(html, /Preview Product/, "Product context must render through the reusable product card");
assert.match(html, /href="\/product\/preview"/, "Product links must remain intact");
const shopTemplate = readFileSync("sellauth-theme/templates/shop.njk", "utf8");
assert.match(shopTemplate, /render_component componentId/, "SellAuth shop template must use native component rendering");
assert.match(shopTemplate, /components_order/, "SellAuth shop template must respect configured section order");
console.log("SellAuth component fixture render passed.");
