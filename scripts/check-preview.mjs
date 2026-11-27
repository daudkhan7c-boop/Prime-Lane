import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync("index.html", "utf8");
const js = readFileSync("app.js", "utf8");
const css = readFileSync("styles.css", "utf8");
const config = readFileSync("store-config.js", "utf8");

assert.match(html, /<title>[^<]+<\/title>/, "Page title must exist");
assert.match(html, /name="viewport"/, "Responsive viewport meta must exist");
for (const file of ["styles.css", "app.js", "store-config.js", "favicon.svg"]) {
  assert.ok(existsSync(file), `Missing local asset: ${file}`);
}
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
for (const match of js.matchAll(/\$\(["']#([^"']+)["']\)/g)) {
  assert.ok(ids.has(match[1]), `JavaScript references missing element #${match[1]}`);
}
const supportedRoutes = new Set(["", "products", "products/general", "faq", "feedback", "status", "privacy", "terms", "refund"]);
for (const match of html.matchAll(/href="\/(.*?)"/g)) {
  assert.ok(supportedRoutes.has(match[1]), `Unmapped internal route: /${match[1]}`);
}
assert.match(js, /requestedPage/, "Static preview must support query-based routes");
assert.match(js, /path\.startsWith\("\/product\/"\)/, "Every configured product must have a dedicated detail route");
assert.match(js, /function productPage\(p\)/, "Dedicated product detail layout must exist");
assert.match(css, /--gold:#b5f34a/, "Electric lime accent must be configured");
assert.match(css, /product-page-grid/, "Product detail layout styles must exist");
assert.match(js, /popstate/, "Back/forward navigation must be handled");
assert.match(css, /@media\(max-width:650px\)/, "Mobile breakpoint must exist");
assert.match(css, /:focus-visible/, "Keyboard focus styling must exist");
assert.match(config, /PRIME_LANE_CONFIG/, "Store configuration must be defined");
assert.doesNotMatch(config, /(sk_live_|Bearer\s+[A-Za-z0-9._-]{20,})/, "Secrets must never be committed to browser config");

console.log("Prime Lane preview checks passed.");
