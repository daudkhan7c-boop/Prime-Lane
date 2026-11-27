/* Prime Lane store integration.
   Replace the empty values with your real SellAuth store URLs / product IDs.
   Never put API secrets or private keys in this browser file. */
window.PRIME_LANE_CONFIG = {
  currency: "USD",
  currencyLocale: "en-US",
  storeUrl: "",              // Your SellAuth storefront URL
  checkoutUrl: "",           // Optional hosted checkout URL
  customerPortalUrl: "",     // SellAuth customer login / portal URL
  supportUrl: "",            // Support or Discord invite URL
  products: [
    { id:"prime-access", name:"Prime Access", category:"digital", label:"DIGITAL ESSENTIAL", description:"A considered digital essential, ready when you are.", price:9.99, compareAt:null, badge:"POPULAR", sellAuthProductId:"", checkoutUrl:"", active:true },
    { id:"everyday-plus", name:"Everyday Plus", category:"accounts", label:"SUBSCRIPTION", description:"An everyday upgrade with a little more built in.", price:14.99, compareAt:null, badge:"THE EDIT", sellAuthProductId:"", checkoutUrl:"", active:true },
    { id:"gaming-kit", name:"The Gaming Kit", category:"gaming", label:"GAMING", description:"A curated gaming pick for your next session.", price:7.99, compareAt:null, badge:"NEW", sellAuthProductId:"", checkoutUrl:"", active:true },
    { id:"prime-bundle", name:"Prime Bundle", category:"digital", label:"CURATED BUNDLE", description:"A little of everything, thoughtfully brought together.", price:19.99, compareAt:24.99, badge:"BEST VALUE", sellAuthProductId:"", checkoutUrl:"", active:true }
  ]
};