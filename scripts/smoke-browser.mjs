import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, resolve, sep } from "node:path";
import assert from "node:assert/strict";
import { chromium } from "playwright";

const root = process.cwd();
const mime = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml" };
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const requested = pathname === "/" ? "/index.html" : pathname;
    const file = resolve(root, "." + requested);
    if (!file.startsWith(root + sep) || !existsSync(file)) {
      res.writeHead(404, { "content-type": "text/html; charset=utf-8" });
      res.end(await readFile(resolve(root, "404.html")));
      return;
    }
    res.writeHead(200, { "content-type": (mime[extname(file)] || "application/octet-stream") + "; charset=utf-8" });
    res.end(await readFile(file));
  } catch {
    res.writeHead(500);
    res.end("Preview server error");
  }
});
await new Promise(resolveListen => server.listen(0, "127.0.0.1", resolveListen));
const address = server.address();
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const pageErrors = [];
page.on("pageerror", error => pageErrors.push(error.message));

try {
  const base = `http://127.0.0.1:${address.port}/`;
  await page.goto(base + "marble-preview.html", { waitUntil: "domcontentloaded" });
  await page.locator(".mh-hero h1").waitFor();
  assert.equal(await page.locator(".mh-product-card").count(), 4, "Marble preview should render four fixture products");
  assert.equal(await page.locator(".marble-home").evaluate(el => getComputedStyle(el).backgroundColor), "rgb(7, 23, 47)", "Marble preview theme CSS should load");
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), "Marble preview must not overflow on desktop");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.locator(".mh-hero h1").waitFor();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), "Marble preview must not overflow on mobile");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base, { waitUntil: "domcontentloaded" });
  await page.locator("#product-grid .product-card").first().waitFor();
  assert.equal(await page.locator("#product-grid .product-card").count(), 4, "Homepage should render all configured demo products");

  const bodyColor = await page.locator("body").evaluate(el => getComputedStyle(el).backgroundColor);
  assert.equal(bodyColor, "rgb(245, 248, 252)", "Navy and white brand skin should be loaded");
  const buttonBackground = await page.locator(".hero-actions .btn-dark").evaluate(el => getComputedStyle(el).backgroundColor);
  assert.equal(buttonBackground, "rgb(11, 33, 68)", "Primary CTA should use the navy brand button");

  await page.locator(".product-card h3").first().click();
  await page.waitForURL(/page=product%2Fprime-access/);
  await page.locator(".product-page").waitFor();
  assert.match(await page.locator(".product-page").innerText(), /Delivery|STOCK|GUARANTEE/);
  await page.locator(".product-page [data-add]").click();
  await page.locator(".cart-trigger").click();
  assert.equal(await page.locator("#cart-items .cart-row").count(), 1, "Add-to-cart should populate the cart drawer");
  await page.locator('#cart-items [data-qty][data-delta="1"]').click();
  assert.match(await page.locator("#cart-items").innerText(), /2/, "Cart quantity control should increment");
  await page.locator("#checkout-btn").click();
  assert.match(await page.locator("#toast").innerText(), /Connect SellAuth checkout/, "Unconfigured checkout must fail visibly, not pretend to pay");
  await page.locator("#cart-drawer .close-btn").click();

  await page.locator(".search-open").click();
  await page.locator("#search-input").fill("Prime");
  assert.ok(await page.locator("#search-results .search-result").count() >= 1, "Search should return matching products");
  await page.locator("#search-modal .close-btn").click();

  await page.locator(".product-page").waitFor();
  assert.match(await page.locator(".product-page").innerText(), /Bought together/);

  await page.locator('.main-nav a[href="/products"]').click();
  await page.waitForURL(/page=products/);
  assert.match(await page.locator("#app").innerText(), /Shop the edit/);
  await page.locator(".site-header .wordmark").click();
  await page.waitForURL(/page=home/);
  assert.match(await page.locator("#app").innerText(), /Good things/);
  await page.locator('.main-nav a[href="/faq"]').click();
  await page.waitForURL(/page=faq/);
  assert.match(await page.locator("#app").innerText(), /Frequently asked/);
  await page.goBack();
  await page.waitForURL(/page=home/);
  assert.match(await page.locator("#app").innerText(), /Good things/, "Browser back should restore the homepage");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.locator(".menu-toggle").click();
  assert.ok((await page.locator(".mobile-nav").getAttribute("class")).includes("open"), "Mobile menu should open");
  await page.locator('.mobile-nav a[href="/faq"]').click();
  await page.waitForURL(/page=faq/);
  assert.ok(!(await page.locator(".mobile-nav").getAttribute("class")).includes("open"), "Mobile menu should close after navigation");
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), "Mobile layout should not overflow horizontally");

  assert.deepEqual(pageErrors, [], "Browser should not emit uncaught JavaScript errors");
  console.log("Prime Lane browser smoke checks passed: desktop, mobile, cart, search, dedicated product pages, routes and history.");
} finally {
  await browser.close();
  await new Promise(resolveClose => server.close(resolveClose));
}
