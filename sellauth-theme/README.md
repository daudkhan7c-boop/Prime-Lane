# Prime Lane — SellAuth theme source

This folder is the SellAuth-native Nunjucks theme layer. The root-level `index.html`, `styles.css` and `app.js` are only a standalone visual preview; they are not the production SellAuth theme.

## Included here
- `templates/home.njk`: homepage extending the generated SellAuth layout
- `snippets/product-card.njk`: product card using the SellAuth product context shown in the official starter
- `assets/prime-lane.css`: responsive dark storefront design
- `assets/prime-lane.js`: progressive enhancement and accessible FAQ behavior

## Required integration step

SellAuth themes use Nunjucks and a generated base theme. Do not upload this folder as a complete theme yet: `layouts/layout.njk` and the platform's other page templates must come from the theme generated or pulled from your SellAuth account. Their exact context and global controls must be preserved.

Official workflow:

```bash
npm install -g sellauth-theme-cli
sellauth-theme login
sellauth-theme list-ids
sellauth-theme pull --theme YOUR_THEME_ID
```

Copy the files in this folder into the pulled theme, keeping the generated `layouts/layout.njk`. The asset include is provided in `snippets/prime-lane-assets.njk`; include it in the generated layout's `<head>` block (the CSS loads there and the JS is deferred), then run:

```bash
sellauth-theme watch --theme YOUR_THEME_ID
```

Review the real preview on desktop and mobile. Only after verifying product, cart, checkout, customer login/OTP, and all platform routes should you run:

```bash
sellauth-theme push --theme YOUR_THEME_ID
sellauth-theme apply --theme YOUR_THEME_ID
```

## Checkout and email OTP

The SellAuth-hosted cart, checkout and customer login should remain native. The Glow reference uses the platform's six-digit email-code login; this theme does not generate or pretend to send OTPs. Do not put SellAuth API keys in browser JavaScript. If a separate guest-checkout OTP gate is required beyond the platform's native checkout/login behavior, it needs an agreed server-side flow and email provider configuration.

## Before launch

- Replace brand copy only where actual store operations differ.
- Verify the generated theme's product context and image/price fields.
- Confirm real product catalog, stock, variants and prices in the dashboard.
- Confirm checkout methods and fulfilment on a test order.
- Review and publish the store's actual Terms, Privacy and Refund policies.
- Test all platform routes, mobile navigation, keyboard access and reduced-motion behavior.
- Do not publish invented customer reviews, ratings, delivery promises or payment claims.
