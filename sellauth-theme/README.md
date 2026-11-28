# Prime Lane — SellAuth-native Marble-inspired theme layer

This is an original implementation inspired by the Marble editorial layout, using Prime Lane's navy, white and electric-lime brand palette. It is not SellAuth's paid Marble source.

## Architecture
- \`templates/shop.njk\`: SellAuth homepage wrapper using \`components_order\` and \`render_component\`
- \`components/*.njk\`: editable homepage sections
- \`settings.default.json\`: default section order and copy
- \`snippets/product-card.njk\`: reusable product card
- \`assets/prime-lane.css\` and \`assets/prime-lane.js\`: landing styles and progressive enhancement
- \`scripts/integrate-theme.mjs\`: safe installer for a theme already pulled with the official CLI

## Install into your account theme

From the repository root, after running \`sellauth-theme login\` and \`sellauth-theme pull --theme YOUR_THEME_ID\`:

\`\`\`bash
npm run theme:integrate -- --dir themes/YOUR_THEME_ID
sellauth-theme watch --theme YOUR_THEME_ID
\`\`\`

The installer requires the generated \`layouts/master.njk\`, \`templates/shop.njk\`, and \`settings.json\`. It backs those files up once in \`.prime-lane-backup/\`, adds Prime Lane CSS/JS in the master document head, installs section components and merges the shop component settings. It does not replace product, cart, checkout, account, legal or other generated templates.

The generated theme must be checked before pushing: verify actual product properties, product detail, cart, checkout, customer login/email code, account pages, policy routes and mobile behavior. The root preview uses sample products and does not connect to payment or fulfilment.
