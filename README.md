# Prime Lane — storefront theme

A responsive, premium ivory / charcoal / muted-gold storefront starter inspired by the Marble / Glow SellAuth visual direction.

## Included
- Responsive editorial homepage and product catalogue
- Category filters, product detail modal and search
- Cart drawer with quantity controls
- Mobile navigation, FAQ, feedback and status route shells
- Central store configuration in `store-config.js`

## Run locally
Serve this directory with any static HTTP server (VS Code Live Server or `python -m http.server 4173`). Open the served URL.

## Connect SellAuth before launch
Edit `store-config.js` and set your real SellAuth storefront, hosted checkout, customer portal and support URLs. Replace all sample catalogue entries with real products, prices, variants and SellAuth product IDs.

**Important:** sample catalogue/cart are front-end demo data. This theme does not create orders, verify payments, reserve inventory, send OTPs or deliver products. Those functions must be connected to SellAuth's real hosted checkout / supported APIs. Never put private API keys in browser JavaScript. Real six-digit email OTP must be issued and verified by SellAuth or a server-side auth integration; the sign-in panel links to the configured customer portal rather than faking authentication.

## Launch checklist
- [ ] Map this frontend to SellAuth's supported native theme/template system and template variables.
- [ ] Connect actual products, variants, stock and checkout.
- [ ] Verify order creation, payment, inventory and fulfilment end to end.
- [ ] Connect customer auth / email OTP.
- [ ] Configure feedback, newsletter and support endpoints.
- [ ] Publish reviewed Privacy, Terms, Refund and Cookie policies.
- [ ] Replace illustrative review copy with verified reviews.
- [ ] Test mobile, keyboard navigation, contrast, links and 404 behavior.

## Routes
`/`, `/products`, `/products/general`, `/faq`, `/feedback`, `/status`, `/privacy`, `/terms`.

For static hosting, configure an SPA fallback to `index.html`, or port these screens into the native SellAuth theme system.
