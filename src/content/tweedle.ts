/**
 * Tweedle case study (/work/tweedle/ and the featured card on /work/).
 *
 * Every figure is a ratio taken from Tweedle's own Shopify Analytics and Meta
 * Ads Manager on 2026-12-23. The client approved ratios and percentages only: never add
 * rupee revenue, ad spend or order counts here.
 */
const CDN = "https://cdn.shopify.com/s/files/1/0591/8244/8751/files/";
export const shot = (file: string, width: number) => `${CDN}${file}?width=${width}`;

export const TWEEDLE = {
  path: "/work/tweedle/",
  title: "Tweedle Case Study: 18.5x Orders in One Winter | Boost Web Digital",
  description:
    "How Tweedle, an Indian shawl and muffler store, took 18.5x the orders of last winter with Meta Ads and Shopify SEO. The strategy, the work and the results.",
  published: "2026-12-23",
  services: "Meta Ads · SEO · Social",

  /** Same rust studio backdrop, so side by side they read as one wide photo. */
  rust: [
    { file: "Women_jpg_1b9b58cf-895d-4121-91c9-7310ae476799.jpg", alt: "Woman wearing a Tweedle Kani shawl over a black saree" },
    { file: "Men.png", alt: "Man wearing a Tweedle zari stole" },
    { file: "az_940a4ed5-64c7-4c82-9b0e-6d85ceb2d4bd.jpg", alt: "Woman wrapped in a Tweedle Kani design shawl" },
    { file: "Men_jpg_49e48473-6ca9-4fc2-bdb9-c6e69f5c55c9.jpg", alt: "Man wearing a Tweedle paisley stole over a black kurta" },
    { file: "Stoles_367a1873-24d6-45cb-a61e-bc699f009ddb.png", alt: "Woman wearing a Tweedle zari stole as a scarf" },
  ],

  results: [
    { v: "−69%", label: "Ad cost per order", note: "December against October" },
    { v: "4.9x", label: "Orders", note: "against the 52 days before we started" },
    { v: "3.5x", label: "Visits from Google", note: "1–22 December against 1–22 October" },
  ],

  /** Sales per rupee of ad spend, all campaigns. December runs to the 23rd. */
  roas: [
    ["October", 1.6],
    ["November", 2.8],
    ["December", 4.5],
  ] as Array<[string, number]>,

  /** Orders per week as a multiple of the four-week October average (28 Sep – 25 Oct). */
  weeks: [
    ["28 Sep", 1.0],
    ["5 Oct", 1.1],
    ["12 Oct", 0.9],
    ["19 Oct", 1.0],
    ["26 Oct", 1.8],
    ["2 Nov", 1.9],
    ["9 Nov", 4.1],
    ["16 Nov", 3.5],
    ["23 Nov", 3.4],
    ["30 Nov", 7.2],
    ["7 Dec", 4.5],
    ["14 Dec", 10.3],
  ] as Array<[string, number]>,

  campaigns: [
    { name: "Retargeting", job: "Brings back people who looked", roas: "5.8x", file: "Men_jpg_49e48473-6ca9-4fc2-bdb9-c6e69f5c55c9.jpg" },
    { name: "Main sales", job: "Finds new buyers", roas: "4.9x", file: "Shawls_2.png" },
    { name: "Women's products", job: "Sells the higher-priced pieces", roas: "4.8x", file: "Shawls.png" },
    { name: "Men's mufflers", job: "Sells the easy first buy", roas: "2.9x", file: "Mufflers.jpg" },
  ],

  /** Relative size of the top Google landing pages, homepage = 100. */
  landing: [
    ["Homepage", 100],
    ["Shawls for men", 68],
    ["Shawls for women", 20],
    ["Stoles for men", 10],
    ["Mufflers for men", 8],
  ] as Array<[string, number]>,

  guides: [
    { t: "Shawl vs stole vs muffler vs scarf: which should you buy?", href: "https://tweedle.in/blogs/tweedle-blogs/shawl-vs-stole-vs-muffler-vs-scarf" },
    { t: "Shawl for men: 12 styles and when to wear each", href: "https://tweedle.in/blogs/tweedle-blogs/shawl-styles-for-men" },
    { t: "Christmas, New Year and Lohri gifts for every budget", href: "https://tweedle.in/blogs/tweedle-blogs/winter-gift-guide-shawls-mufflers" },
  ],

  lessons: [
    { q: "Your ads get likes, not orders", a: "We set campaigns up around purchases and judge each ad on the sales it brings.", l: "Meta Ads", href: "/services/meta-ads/" },
    { q: "You only sell when you pay for ads", a: "We build the pages and guides that bring buyers from Google while the ads run.", l: "SEO", href: "/services/seo/" },
    { q: "You run a Shopify store", a: "We work on collections, products and buying guides, in the order that sells.", l: "Shopify SEO", href: "/shopify-seo-services/" },
  ],
};
