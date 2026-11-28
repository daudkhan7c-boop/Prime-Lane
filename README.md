# Prime Lane

Prime Lane has two preview surfaces and a SellAuth-native theme integration:

- \`marble-preview.html\` — built from the same Nunjucks components and settings used by the SellAuth theme, with sample catalogue data.
- \`index.html\` — separate interactive prototype for browsing/cart behavior; not a live checkout.
- \`sellauth-theme/\` — SellAuth components, settings defaults, assets, and an installer that merges the homepage into a theme pulled from your account.

## Open the preview

Open \`marble-preview.html\` in Codespaces with Live Server. Regenerate it with \`npm run preview:marble\`.

## Connect your SellAuth theme

The official SellAuth Theme CLI authenticates locally. Do not send API keys in chat or commit them to GitHub.

1. In the Codespace terminal, run:
   \`\`\`bash
   npm install -g sellauth-theme-cli
   sellauth-theme login
   sellauth-theme list-ids
   \`\`\`
2. Find the theme ID for the shop you want to use, then pull it:
   \`\`\`bash
   sellauth-theme pull --theme YOUR_THEME_ID
   \`\`\`
3. Merge the Prime Lane homepage into that pulled theme:
   \`\`\`bash
   npm run theme:integrate -- --dir themes/YOUR_THEME_ID
   \`\`\`
4. Start the private preview:
   \`\`\`bash
   sellauth-theme watch --theme YOUR_THEME_ID
   \`\`\`

The installer backs up the generated master layout, homepage template, and settings under \`.prime-lane-backup/\`; injects the stylesheet and deferred script into \`layouts/master.njk\`; installs Prime Lane components/snippets/assets; and merges the homepage component configuration. It intentionally leaves generated product, cart, checkout, customer, and policy templates untouched. Those pages must be inspected against the actual pulled theme before we style or deploy them.

Do not run \`push\` or \`apply\` until the live preview, product context, cart, checkout, customer login/OTP, policies, and payment flow have been verified.

## Checkout and email OTP

Keep SellAuth-hosted cart, checkout, and customer login native. Never fake an OTP or payment confirmation. A separate guest-checkout OTP gate requires a server-side email provider and secure verification flow; it is not implemented yet.
