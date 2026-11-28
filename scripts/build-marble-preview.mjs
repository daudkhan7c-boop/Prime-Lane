import { writeFileSync } from "node:fs";
import nunjucks from "nunjucks";

const env = nunjucks.configure(["scripts/fixtures", "sellauth-theme"], {
  autoescape: true,
  throwOnUndefined: false
});
env.addFilter("assetUrl", file => "/sellauth-theme/assets/" + String(file).replace(/^\\//, ""));

const products = [
  { name: "Prime Access", url: "/product/prime-access", image: "", price: "$9.99", description: "A considered digital essential, ready when you are." },
  { name: "Everyday Plus", url: "/product/everyday-plus", image: "", price: "$14.99", description: "An everyday upgrade with a little more built in." },
  { name: "The Gaming Kit", url: "/product/gaming-kit", image: "", price: "$7.99", description: "A curated gaming pick for your next session." },
  { name: "Prime Bundle", url: "/product/prime-bundle", image: "", price: "$19.99", description: "A little of everything, thoughtfully brought together." }
];

const html = env.render("templates/home.njk", { products });
writeFileSync("marble-preview.html", html);
console.log("Rendered marble-preview.html from sellauth-theme/templates/home.njk");
