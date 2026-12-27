/** What a shot is. "Live" is a filter, not a kind: it shows every shot that has a `site`. */
export type ShotKind = "App" | "Web" | "Brand";
export type ImageShot = {
  kind: ShotKind;
  title: string;
  note: string;
  url: string;
  width: number;
  height: number;
  alt: string;
  /** Public address, only for sites anyone can open. */
  site?: string;
};
export type DemoShot = { kind: ShotKind; title: string; note: string; demo: "sign" | "dial" };
export type Shot = ImageShot | DemoShot;

/** Shots shown on the homepage, in reading order. */
export const shots: Shot[] = [
  { kind: "App", title: "Jenari in hand", note: "Home screen", url: "/assets/shots/jenari-in-hand.webp", width: 1200, height: 1200, alt: "A hand holding a phone with the Jenari home screen, showing crayfish and Honeywell wheat under Top Selling" },
  { kind: "Web", title: "Nurturing nature", note: "Mossman farm website", url: "/assets/shots/mossman-home.webp", width: 1600, height: 1000, alt: "Mossman farm homepage, with a farmer in a straw hat and cards for the piggery and poultry units", site: "https://mossman-farm.vercel.app" },
  { kind: "App", title: "Browse by category", note: "Jenari", url: "/assets/jenari/app-categories.webp", width: 2000, height: 1500, alt: "The Jenari category screen on a phone resting on a tan leather chair" },
  { kind: "App", title: "Welcome to Vent", note: "Vent app", url: "/assets/shots/vent-welcome.webp", width: 1200, height: 1500, alt: "The Vent app welcome screen, with a laughing woman in sunglasses and the line Turn influence into income" },
  { kind: "App", title: "Spending report", note: "Finance app exploration", url: "/assets/shots/spend-reports.webp", width: 1200, height: 1600, alt: "A dark finance app report with coloured spending bars, photographed on a laptop screen" },
  { kind: "Web", title: "Flowers for you", note: "Personal project", url: "/assets/shots/flowers-garden.webp", width: 1600, height: 1000, alt: "A web page of cut-out flowers scattered around the words Flowers for You, including peony, lavender and sunflower" },
  { kind: "Brand", title: "Jenari launch post", note: "Social", url: "/assets/shots/jenari-social.webp", width: 1200, height: 646, alt: "Green Jenari social post with the app home screen and the tags Unbeatable Prices and Varieties" },
  { kind: "App", title: "Pay from any account", note: "Unified Wallet demo", url: "/assets/shots/wallet-pay-from.webp", width: 1600, height: 1200, alt: "Two Unified Wallet screens: a home screen with two linked accounts, and a choice of which one to pay from" },
  { kind: "Brand", title: "Signature", note: "Press to sign again", demo: "sign" },
  { kind: "Web", title: "Woven in legacy", note: "Azaarah fashion website", url: "/assets/shots/azaarah-home.webp", width: 1600, height: 1222, alt: "Azaarah homepage in black and gold, with folded silk and linen beside a spool of thread", site: "https://azaarah.vercel.app" },
  { kind: "Web", title: "All products", note: "Jenari storefront", url: "/assets/jenari/web-products.webp", width: 2000, height: 1500, alt: "The Jenari product page on a desktop monitor against a yellow wall" },
  { kind: "Web", title: "Everything in one place", note: "Anaocha directory concept", url: "/assets/shots/anaocha-home.webp", width: 1600, height: 1184, alt: "Anaocha homepage with an Igbo headline, a search box and an illustrated town with palm trees", site: "https://anaocha-platform.vercel.app" },
  { kind: "Brand", title: "Adaptive Assembly", note: "Lowbe Studio", url: "/assets/lowbe-assembly.jpg", width: 1122, height: 1402, alt: "Layered translucent planes and an orange tension surface in a modular installation" },
  { kind: "App", title: "Feed and discover", note: "Vent app", url: "/assets/shots/vent-feed.webp", width: 1600, height: 1200, alt: "Two Vent app screens in dark mode: the home feed and the Discover page" },
  { kind: "Web", title: "A new way to connect", note: "Vent website", url: "/assets/shots/vent-web-home.webp", width: 1600, height: 1000, alt: "Vent homepage with a phone showing the app feed, surrounded by photos of people", site: "https://vent-web-beta.vercel.app" },
  { kind: "App", title: "Sign in", note: "Jenari", url: "/assets/shots/jenari-splash.webp", width: 1200, height: 948, alt: "Two phones showing the Jenari sign in and home screens" },
  { kind: "Web", title: "Ten towns", note: "Anaocha directory concept", url: "/assets/shots/anaocha-towns.webp", width: 1600, height: 761, alt: "A dark green list of Anaocha towns with Adazi-Nnukwu selected, between illustrated cards" },
  { kind: "Web", title: "Corporate law", note: "Chima Uzochukwu-Obi website", url: "/assets/shots/chima-law.webp", width: 1600, height: 902, alt: "Website homepage for lawyer Chima Uzochukwu-Obi, with a portrait and the words Corporate law. Financial markets.", site: "https://chima-law-profile.vercel.app" },
  { kind: "App", title: "Nothing ordered yet", note: "Jenari empty state", url: "/assets/shots/jenari-empty-orders.webp", width: 1200, height: 900, alt: "The empty My Orders screen in the Jenari app with a green basket and a Start Shopping button" },
  { kind: "Web", title: "The art of wearing", note: "Azaarah lookbook", url: "/assets/shots/azaarah-lookbook.webp", width: 1600, height: 896, alt: "Azaarah lookbook grid with a cream suit, a white dress by the sea, thread and a gold ring" },
  { kind: "Web", title: "Day and night", note: "Changes this site", demo: "dial" },
  { kind: "App", title: "Ventshop", note: "Vent app", url: "/assets/shots/vent-shop.webp", width: 1600, height: 1200, alt: "Two Vent app screens: the shop with clothes for sale, and a cart with two items" },
  { kind: "Brand", title: "Tension Engine", note: "Lowbe Studio", url: "/assets/lowbe-tension.jpg", width: 1536, height: 1024, alt: "Smoked glass bands moving through precision metal frames" },
  { kind: "App", title: "Linked accounts", note: "Unified Wallet demo", url: "/assets/shots/wallet-cards.webp", width: 1200, height: 1500, alt: "Unified Wallet screen showing an orange GTBank card and a mint OPay card with their balances" },
  { kind: "Web", title: "For creators", note: "Vent website", url: "/assets/shots/vent-web-creators.webp", width: 1600, height: 1000, alt: "Vent page for creators in violet, with a smiling woman holding a phone" },
  { kind: "App", title: "Added to cart", note: "Jenari", url: "/assets/jenari/app-added-to-cart.webp", width: 2000, height: 1500, alt: "Hands using the Jenari app as it confirms an item was added to the cart" },
  { kind: "Web", title: "Farm divisions", note: "Mossman farm website", url: "/assets/shots/mossman-divisions.webp", width: 1600, height: 696, alt: "Mossman farm section with a large photo of hens and smaller cards for poultry, fisheries and piggery" },
];
