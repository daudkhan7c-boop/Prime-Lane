import fs from "node:fs";
import nunjucks from "nunjucks";

const env = nunjucks.configure(["sellauth-theme"], {
  autoescape: true,
  throwOnUndefined: false
});
env.addFilter("renderString", value => new nunjucks.runtime.SafeString(String(value ?? "")));
env.addFilter("shopUrl", value => String(value ?? ""));
const settings = JSON.parse(fs.readFileSync("sellauth-theme/settings.default.json", "utf8"));
const products = [
  { name: "Prime Access", url: "/product/prime-access", image: "", price: "$9.99", description: "A considered digital essential, ready when you are." },
  { name: "Everyday Plus", url: "/product/everyday-plus", image: "", price: "$14.99", description: "An everyday upgrade with a little more built in." },
  { name: "The Gaming Kit", url: "/product/gaming-kit", image: "", price: "$7.99", description: "A curated gaming pick for your next session." },
  { name: "Prime Bundle", url: "/product/prime-bundle", image: "", price: "$19.99", description: "A little of everything, thoughtfully brought together." }
];
const template = settings.templates.shop;
const sections = template.components_order.map(componentId => {
  const component = template.components[componentId];
  return env.render("components/" + component.type + ".njk", {
    componentId,
    properties: component.properties || {},
    products
  });
}).join("\n");
const shell = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#07172f">
  <meta name="description" content="Prime Lane Marble-style storefront preview.">
  <title>Prime Lane — Marble Preview</title>
  <link rel="stylesheet" href="/sellauth-theme/assets/prime-lane.css">
  <script src="/sellauth-theme/assets/prime-lane.js" defer></script>
  <style>
    *{box-sizing:border-box}body{margin:0;background:#07172f;color:#f7faff;font-family:Manrope,Arial,sans-serif}
    .preview-banner{padding:10px 18px;text-align:center;background:#c2f66b;color:#07172f;font-size:10px;font-weight:800;letter-spacing:.14em}
    .preview-header{height:82px;padding:0 max(24px,calc((100% - 1200px)/2));display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #294365;background:#07172f}
    .preview-brand{font-weight:800;letter-spacing:.14em;color:#f7faff;text-decoration:none;font-size:15px}.preview-brand span{color:#c2f66b}
    .preview-nav{display:flex;gap:28px}.preview-nav a{color:#aabbd2;text-decoration:none;font-size:11px}.preview-nav a:hover{color:#c2f66b}
    .preview-footer{padding:32px 24px;text-align:center;border-top:1px solid #294365;color:#aabbd2;font-size:10px;letter-spacing:.12em}
    @media(max-width:560px){.preview-header{height:68px;padding:0 18px}.preview-nav{gap:12px}.preview-nav a{font-size:9px}.preview-nav a:last-child{display:none}}
  </style>
</head>
<body>
  <div class="preview-banner">DESIGN PREVIEW · SAMPLE PRODUCTS · NOT CONNECTED TO LIVE CHECKOUT</div>
  <header class="preview-header">
    <a class="preview-brand" href="/marble-preview.html">PRIME <span>LANE.</span></a>
    <nav class="preview-nav" aria-label="Preview navigation"><a href="#products">Collection</a><a href="#why-us">Our standard</a><a href="#why-us">About</a></nav>
  </header>
  <main class="marble-home components mh-home">
  ${sections}
  </main>
  <footer class="preview-footer">PRIME LANE · MARBLE-STYLE STOREFRONT PREVIEW</footer>
</body>
</html>`;
fs.writeFileSync("marble-preview.html", shell);
console.log("Rendered marble-preview.html from SellAuth components and settings.default.json");
