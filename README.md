# Prime Lane

Prime Lane currently has two distinct deliverables:

1. **Standalone preview** — root `index.html`, `styles.css`, `app.js` and `store-config.js`. This is a browser preview only. It uses sample products and does not process real orders.
2. **SellAuth-native theme source** — `sellauth-theme/`. This contains a Nunjucks homepage, reusable product card, responsive dark storefront styling and small progressive-enhancement script, designed against the public Glow demo's page structure and native SellAuth cart/login behavior.

## Open the standalone preview

Run VS Code Live Server from the repository root and open `index.html`. Internal preview routes are handled through query parameters so navigation works on static hosting without an SPA rewrite. The preview is not a production checkout.

## SellAuth theme integration

SellAuth themes are Nunjucks templates with assets and a generated platform layout. The native source in `sellauth-theme/` intentionally does not replace the generated global layout: that layout owns platform cart, customer login/OTP, and other native controls.

Follow `sellauth-theme/README.md` to create or pull your actual theme using the official SellAuth Theme CLI, merge these files into the generated theme, and preview it with `sellauth-theme watch`. The generated layout and its exact context must be checked before pushing.

## Checkout, OTP and security

- Keep SellAuth's own cart and checkout integration; do not simulate payment success in browser code.
- The Glow reference exposes native email-code customer login. Prime Lane must use the platform's real OTP flow rather than generating a fake code.
- Never put SellAuth API keys, webhook secrets or email-provider credentials in frontend JavaScript.
- A separate guest-checkout OTP gate beyond SellAuth's built-in flow requires a server-side design and credentials; it is not implemented in this repository yet.

## Quality checks

`npm run check` runs JavaScript syntax checks, static preview assertions and Nunjucks template compilation. `npm run browser:check` launches Chromium and smoke-tests desktop/mobile layout, product cards, cart quantity controls, search, modal behavior, route navigation, browser history and mobile navigation. GitHub Actions runs both suites on pushes and pull requests.

See [LAUNCH-READINESS.md](./LAUNCH-READINESS.md) for the verified checks and remaining production blockers.\n\n## Not yet launch-approved

The real SellAuth theme has not been pulled, watched, pushed or applied to a shop from this repository. Live product IDs, stock, variants, payment methods, fulfilment, customer login, legal policies, support destinations and a real test order still need verification in the target SellAuth shop. Do not treat the demo products, review copy or policy shells as production data.
