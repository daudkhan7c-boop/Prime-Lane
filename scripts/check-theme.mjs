import { readFileSync } from "node:fs";
import nunjucks from "nunjucks";

for (const file of [
  "sellauth-theme/templates/home.njk",
  "sellauth-theme/snippets/product-card.njk",\n  "sellauth-theme/snippets/prime-lane-assets.njk"
]) {
  nunjucks.compile(readFileSync(file, "utf8"));
  console.log(`Nunjucks syntax OK: ${file}`);
}
