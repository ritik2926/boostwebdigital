/**
 * Copy for /shopify-seo-services/ (src/app/shopify-seo-services/page.tsx).
 * Edit copy here. Honesty rule: no invented results, reviews or badges.
 * The Tweedle SEO numbers stay out until the client approves them; set
 * TWEEDLE_RESULTS when they're confirmed and the stats row appears.
 */

import type { IconName } from "./services";

export const SHOPIFY_SEO = {
  slug: "shopify-seo-services",
  metaTitle: "Shopify SEO Services That Drive Sales | Boost Web Digital",
  metaDescription:
    "Shopify SEO services from a founder-led team. Rank on Google, get found in AI shopping answers and grow organic sales. Get a free audit.",
  updated: "2026-12-14",
  updatedLabel: "14 December 2026",

  hero: {
    eyebrow: "Shopify SEO · AEO · GEO",
    title: "Shopify SEO Services That Turn Searches Into Sales",
    sub: "Our Shopify SEO services help Shopify and D2C brands rank on Google, show up when shoppers ask ChatGPT and Google AI what to buy, and grow revenue from organic search, not just traffic.",
    trust: ["Founder-led", "No long contracts", "We build Shopify stores too", "Clients in the US, UK, Australia & India"],
  },

  problems: {
    title: "Why most Shopify stores don't rank",
    sub: "Shopify is a solid platform for SEO. But out of the box it creates problems that quietly hold most stores back. These are the seven we see most often.",
    items: [
      {
        title: "Duplicate URLs from collections and variants",
        body: "The same product lives at /products/name and /collections/any-collection/products/name, plus a URL for every variant and tag filter. Google wastes its time on copies.",
      },
      { title: "Thin product pages", body: "Manufacturer descriptions and two lines of text. Google has nothing to rank, and shoppers have nothing to trust." },
      { title: "Slow themes and app bloat", body: "Every app can add its own scripts. Ten apps later, your store loads slowly on mobile and fails Core Web Vitals." },
      {
        title: "Missing product schema",
        body: "Without clean structured data you lose price, stock and review stars in search results, and AI tools can't read your products properly.",
      },
      {
        title: "Weak collection pages",
        body: "Collections can rank for your most valuable searches, yet most are just a grid of products with no copy and no internal links.",
      },
      { title: "No blog strategy", body: "The blog is empty, or full of posts nobody searches for. The buying guides that bring in ready-to-buy shoppers are missing." },
      {
        title: "Invisible in AI shopping answers",
        body: "More shoppers ask ChatGPT, Perplexity or Google AI Overviews what to buy. If your product data is unclear, you aren't in the answer.",
      },
    ],
  },

  included: {
    title: "What's included in our Shopify SEO services",
    sub: "Every plan is built around one goal: more sales from organic search.",
    items: [
      {
        title: "Shopify technical SEO",
        body: "Duplicate URLs and canonicals, sitemap and robots.txt, app bloat, site speed and Core Web Vitals.",
        icon: "gear",
      },
      {
        title: "Product page optimisation",
        body: "Keyword-led titles, unique descriptions that answer buyer questions, reviews and complete product schema.",
        icon: "layout",
      },
      {
        title: "Collection page SEO",
        body: "For most stores, the biggest ranking opportunity: helpful copy, internal links and FAQs that win high-intent searches.",
        icon: "target",
      },
      {
        title: "Keyword research and content plan",
        body: "What your customers actually search for, mapped to the right page, with a clear 90-day plan.",
        icon: "search",
      },
      { title: "Blog content that sells", body: "Buying guides, comparisons and \"best of\" posts that answer real questions and link to your products.", icon: "doc" },
      {
        title: "AI search and GEO",
        body: "Product data, brand mentions and content structured so ChatGPT, Perplexity and Google AI Overviews can recommend you.",
        icon: "spark",
      },
      { title: "Link building and digital PR", body: "Real links from relevant blogs, publications and gift guides. No link farms, no spam.", icon: "link" },
      { title: "Monthly report in plain English", body: "Rankings, traffic and revenue from organic search, what we did and what's next.", icon: "chart" },
    ] as Array<{ title: string; body: string; icon: IconName }>,
  },

  caseStudy: {
    title: "How we're growing Tweedle's Shopify store",
    label: "Case study · Shopify store · tweedle.in",
    steps: [
      {
        t: "Starting point",
        b: "A growing Shopify brand with most sales coming from paid ads, and little traffic from Google beyond its own brand name.",
      },
      {
        t: "What we did",
        b: "Designed the Shopify store, set up its SEO foundations, and launched a regular blog of buying guides that link straight to products. We also run its Meta and Google ads, so SEO and paid work from the same data.",
      },
      {
        t: "Where it's heading",
        b: "Organic search is becoming a second source of orders alongside ads. We'll publish the full numbers here once Tweedle signs them off.",
      },
    ],
  },

  process: [
    {
      title: "Audit",
      when: "Weeks 1–2",
      body: "We review technical health, products, collections, content, links and AI visibility, then show you what to fix first.",
    },
    { title: "Fix foundations", when: "Months 1–2", body: "Duplicate URLs, speed, schema, site structure and your most important product and collection pages." },
    {
      title: "Grow content and authority",
      when: "Month 2 onward",
      body: "Collection copy, blog content that sells, and links and mentions that build trust with Google and AI tools.",
    },
    { title: "Report and scale", when: "Every month", body: "A plain-English report on rankings, traffic and revenue. We double down on what works and drop what doesn't." },
  ],

  why: {
    title: "Why choose us as your Shopify SEO agency",
    points: [
      { title: "Founder-led, always", body: "You talk directly to the person doing the work, not an account manager reading from a script." },
      {
        title: "We build Shopify sites too",
        body: "We design and develop Shopify stores, so we fix SEO problems in the theme code ourselves instead of sending you tickets.",
      },
      {
        title: "SEO, AEO, GEO and ads under one roof",
        body: "Organic, AI search and Meta/Google Ads share the same keyword and sales data, so nothing works against anything else.",
      },
      { title: "No lock-in. You own everything", body: "Month-to-month plans. Your content, data, reports and accounts stay in your name." },
    ],
  },

  plans: [
    { name: "Starter", price: 599, fit: "New stores that need solid SEO foundations" },
    { name: "Growth", price: 1499, fit: "Stores ready to scale content and rankings" },
    { name: "Scale", price: 2999, fit: "Established brands pushing for top spots and AI visibility" },
  ],

  compare: {
    title: "Shopify SEO company vs freelancer vs DIY apps",
    cols: ["Boost Web Digital", "Freelancer", "DIY SEO apps"],
    rows: [
      { label: "Monthly cost", v: ["From $599", "Varies widely", "$0–$50 + your time"] },
      { label: "Speed to results", v: ["3–6 months; foundations fixed in weeks", "Depends on one person's capacity", "Slow: apps flag issues but rarely fix them"] },
      { label: "Depth", v: ["Technical, content, links, AI search, theme fixes", "Usually one or two areas", "Meta tags, alt text, basic checks"] },
      { label: "Theme-level fixes", v: ["Yes, we build Shopify stores", "Sometimes", "No"] },
      { label: "AI search (AEO/GEO)", v: ["Included", "Rarely", "No"] },
      { label: "Accountability", v: ["Monthly revenue-focused report", "Varies", "None, it's on you"] },
    ],
    note: "Apps are useful for small checks. They can't write your collection pages, earn links or decide what to fix first. That's where an expert team helps.",
  },

  faqs: [
    {
      q: "How much do Shopify SEO services cost?",
      a: "Our Shopify SEO services start at $599 a month, with Growth at $1,499 and Scale at $2,999. The right plan depends on your store's size, competition and goals. Not sure? Our free audit includes a plan recommendation.",
    },
    {
      q: "How long does Shopify SEO take to show results?",
      a: "Technical fixes often show up in Google within a few weeks. Meaningful growth in rankings and organic sales usually takes three to six months, depending on your competition and starting point.",
    },
    {
      q: "Is Shopify good for SEO?",
      a: "Yes. Shopify gives you fast hosting, clean mobile themes and an editable robots.txt. Its weak spots are duplicate URLs, fixed URL folders and app bloat, which a Shopify SEO expert can fix or work around.",
    },
    {
      q: "Do I need an SEO app or an SEO expert?",
      a: "Apps help with basic checks like alt text and meta tags. They can't research keywords, write content, fix theme code or build links. Most growing stores use a couple of apps and an expert for strategy and the hard work.",
    },
    {
      q: "Can you get my products recommended by ChatGPT?",
      a: "No one can guarantee it, and you should be wary of anyone who does. We improve your chances by cleaning up your product data and schema, building brand mentions on trusted sites, and creating content that answers the questions shoppers ask AI tools.",
    },
    {
      q: "Will you change my theme or slow my store?",
      a: "We test every change on a duplicate theme first and check speed before and after. Most of our work makes stores faster, because we remove unused app code and heavy scripts.",
    },
    {
      q: "Do you work with stores outside India?",
      a: "Yes. We offer SEO services for Shopify stores in the US, UK, Australia, India and beyond. We work across time zones with clear async updates and calls at a time that suits you.",
    },
    {
      q: "Do I own the work if we stop?",
      a: "Yes. All content, data, reports and account access stay with you. There are no lock-in contracts.",
    },
  ],

  revenueRanges: ["Under $10k", "$10k–$50k", "$50k–$250k", "$250k+"],
};

/** Fill in once Tweedle approves the numbers, e.g. { v: "+120%", label: "Organic clicks (GSC)" }. */
export const TWEEDLE_RESULTS: Array<{ v: string; label: string }> = [];
