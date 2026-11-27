# Prime Lane launch readiness

Last code-level review: 2026-11-28

## VERIFIED
- Root preview JavaScript and store config pass Node syntax checks.
- SellAuth homepage and snippets compile as Nunjucks.
- Static preview asset references, required DOM IDs, route targets and key responsive/accessibility hooks pass assertions.
- Chromium smoke test passed at desktop and mobile sizes for product rendering, gradient CTA styling, cart add/quantity, unconfigured checkout messaging, search, product detail modal, route changes, browser history, mobile menu and horizontal overflow.
- External URLs are restricted to HTTPS before checkout, account or support navigation.
- Local secret files, dependencies and browser-test artifacts are ignored by Git.

## STATICALLY CHECKED
- Custom 404 page and favicon exist.
- Preview links use query-based routing so internal navigation works on a simple static server.
- Focus-visible and reduced-motion styles are present.
- Product descriptions and names are HTML-escaped before insertion into the preview DOM.
- The native theme uses the SellAuth product context fields shown in the starter reference and leaves global platform controls to the generated layout.

## NEEDS USER INPUT
- The actual SellAuth shop and theme ID.
- The generated/pulled SellAuth base theme, including its real layout and page templates.
- Actual product catalogue, product IDs, variants, prices, stock, currency, delivery details and support destinations.
- Whether the required pre-checkout email OTP is a separate guest-verification gate. SellAuth's Glow demo exposes a native email-code customer login; a separate guest OTP gate requires a server-side email provider, hosting and verification flow.
- Business identity, country/jurisdiction, audience and business model for accurate Terms, Privacy, Refund and Cookie policies.

## NEEDS LIVE VERIFICATION
- Run the SellAuth Theme CLI preview against the actual shop.
- Verify the global navbar, product detail, cart, checkout, customer login/email code, account pages and every enabled route in the actual platform layout.
- Complete a real low-value test order and verify payment confirmation, inventory and delivery.
- Test support, feedback, newsletter and policy links with real endpoints/content.
- Review desktop, tablet and multiple phone widths in the live SellAuth preview.

## NOT APPROVED FOR PRODUCTION YET

The standalone preview is a demo and its catalogue is sample data. The Nunjucks source is a theme layer to merge into a generated SellAuth theme; it is not yet pushed or applied to a live shop. Do not publish until the user-input and live-verification items above are complete.
