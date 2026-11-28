# Prime Lane — SellAuth theme source

This folder contains the SellAuth-native Nunjucks homepage and its theme assets. The root-level `index.html` is a separate standalone storefront prototype; it is not the SellAuth theme.

## Included
- `templates/home.njk`: homepage extending the generated SellAuth layout
- `snippets/product-card.njk`: reusable product card
- `snippets/prime-lane-assets.njk`: stylesheet and deferred script tags
- `assets/prime-lane.css`: responsive Prime Lane styling based on the Marble editorial layout
- `assets/prime-lane.js`: progressive enhancement and reduced-motion-aware reveal effects

## Required SellAuth integration

Do not upload this folder as a complete theme. SellAuth's generated theme supplies the base layout, product pages, cart, checkout, customer login/OTP, and platform routes. Those files must be pulled from your own SellAuth account and preserved.

1. Install and authenticate the official CLI in your Codespace:
   ```bash
   npm install -g sellauth-theme-cli
   sellauth-theme login
   sellauth-theme list-ids
   sellauth-theme pull --theme YOUR_THEME_ID
   ```
2. Copy the files from this folder into the pulled theme, preserving its generated layout and all native templates.
3. In the generated `layouts/layout.njk`, include `snippets/prime-lane-assets.njk` **inside the document `<head>`**, before `</head>`. Do not include it inside the homepage content block.
4. Merge the content of `templates/home.njk` into the generated theme's homepage template, keeping the generated layout inheritance and any required platform blocks.
5. Check the real theme context for product URLs, names, images, prices, and descriptions. The product-card snippet currently uses the same `product.url`, `product.name`, `product.image`, `product.price`, and `product.description` fields as the supplied starter, but these must be confirmed against the theme pulled from your account.
6. Run `sellauth-theme watch --theme YOUR_THEME_ID` and inspect the actual SellAuth preview on desktop and mobile.

The repository's **Marble Preview** is rendered from the same Nunjucks homepage with fixture products and a test-only layout. It verifies our template output, not SellAuth's private generated layout or live store context.

Only after verifying product pages, cart, checkout, customer login/OTP, and all platform routes should you run:
```bash
sellauth-theme push --theme YOUR_THEME_ID
sellauth-theme apply --theme YOUR_THEME_ID
``

## Checkout and email OTP

Keep SellAuth-hosted cart, checkout, and customer login native. Do not generate fake OTPs or simulate payment success. Never put SellAuth API keys, webhook secrets, or email-provider credentials in browser JavaScript. A separate guest-checkout OTP gate beyond the platform's native flow needs a server-side design and configured email provider.

## Before launch

- Confirm the real product catalog, stock, variants, prices, and product context.
- Confirm payment methods and fulfilment with a test order.
- Review and publish the store's actual Terms, Privacy, and Refund policies.
- Test every platform route, mobile navigation, keyboard access, and reduced-motion behavior.
- Do not publish invented customer reviews, ratings, delivery promises, or payment claims.
