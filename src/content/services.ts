/**
 * Service page content — one entry per /services/{slug}/ page.
 * Rendered by src/app/services/[slug]/page.tsx. Edit copy here.
 * Honesty rule: no invented results, client names or statistics.
 */

export type IconName = "chart" | "search" | "bubble" | "spark" | "gear" | "layout" | "target" | "users" | "link" | "doc";

export interface ServiceContent {
  slug: string;
  name: string; // H1
  short: string; // card / breadcrumb label
  icon: IconName;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroSub: string;
  card: string; // one-line summary for hub + related cards
  whatIs: { title: string; paragraphs: string[]; outcomes: string[] };
  why: { title: string; points: Array<{ title: string; body: string }> };
  included: { title: string; items: Array<{ title: string; body: string; icon: IconName }> };
  process: Array<{ title: string; body: string }>;
  faqs: Array<{ q: string; a: string }>;
  related: string[];
}

export const SERVICES: ServiceContent[] = [
  {
    slug: "performance-marketing",
    name: "Performance Marketing Agency",
    short: "Performance Marketing",
    icon: "chart",
    metaTitle: "Performance Marketing Agency | Google & Meta Ads",
    metaDescription:
      "Performance marketing that is measured in leads, sales and ROAS. Boost Web Digital plans, runs and optimizes Google Ads and Meta Ads with proper conversion tracking.",
    eyebrow: "Performance Marketing",
    heroSub:
      "Ads judged by one thing: how many leads and sales they bring for the money you spend. We run Google and Meta ads with tracking you can trust, so you always know what's working.",
    card: "Google and Meta ads managed for leads and sales, not just clicks.",
    whatIs: {
      title: "What is performance marketing?",
      paragraphs: [
        "Performance marketing is advertising you judge by measurable outcomes — leads, purchases, booked calls and return on ad spend — instead of impressions or reach. Every campaign has a target, and budget moves towards whatever hits it.",
        "In practice that means paid search on Google, paid social on Facebook and Instagram, and the tracking that connects each click to a real result. Without accurate tracking, ad platforms optimize for the wrong thing, so we fix measurement before we scale spend.",
      ],
      outcomes: ["Lower cost per lead", "More sales from the same budget", "See what each ad brings in", "Budget moves to what works"],
    },
    why: {
      title: "Why performance marketing needs a specialist",
      points: [
        {
          title: "Ad platforms reward good data",
          body: "Google and Meta's bidding algorithms learn from the conversions you send them. Broken or missing tracking means they optimize for clicks, not customers.",
        },
        {
          title: "Wasted spend hides in the details",
          body: "Broad match keywords, overlapping audiences and untested creative quietly drain budget. A structured account and regular search-term reviews stop the leaks.",
        },
        {
          title: "Paid and organic work better together",
          body: "Search data from your ads shows which keywords convert — exactly what your SEO should target next. We run both, so each channel makes the other cheaper.",
        },
      ],
    },
    included: {
      title: "What's included in our performance marketing service",
      items: [
        { title: "Account audit & strategy", body: "A full review of your existing campaigns, budgets and targets, with a clear plan for where spend should go.", icon: "doc" },
        { title: "Conversion tracking setup", body: "GA4, Google Tag Manager, Meta Pixel and Conversions API set up so every lead and sale is recorded.", icon: "gear" },
        { title: "Google Ads management", body: "Search, Performance Max, Shopping and YouTube campaigns built and optimized for your goals.", icon: "search" },
        { title: "Meta Ads management", body: "Facebook and Instagram campaigns for prospecting and retargeting, with structured creative testing.", icon: "users" },
        { title: "Landing page optimization", body: "Recommendations and A/B tests to lift the conversion rate of the pages your ads send traffic to.", icon: "layout" },
        { title: "Transparent reporting", body: "Monthly reports on spend, cost per lead, ROAS and revenue — the numbers that matter to your business.", icon: "chart" },
      ],
    },
    process: [
      { title: "Audit and measurement", body: "We review your accounts, fix conversion tracking and agree on the numbers that define success." },
      { title: "Build and launch", body: "We restructure or build campaigns, write ad copy, brief creative and launch with controlled budgets." },
      { title: "Test and optimize", body: "Weekly bid, keyword, audience and creative optimization based on real conversion data." },
      { title: "Scale what works", body: "Budget moves to the campaigns that hit target, and we expand into new audiences and channels." },
    ],
    faqs: [
      { q: "What is the difference between performance marketing and digital marketing?", a: "Digital marketing covers every online channel. Performance marketing is the part where you pay for, and judge campaigns by, measurable results such as leads, sales and return on ad spend." },
      { q: "How much should I spend on ads?", a: "It depends on your market, margins and goals. We recommend a test budget that is large enough to gather meaningful conversion data in the first month, then scale based on cost per lead and ROAS." },
      { q: "Do you mark up ad spend?", a: "No. Ad spend is billed directly to your own Google and Meta accounts. You only pay us a management fee." },
      { q: "How soon will I see results?", a: "Paid campaigns can generate leads within days of launch. Expect the first four to eight weeks to be an optimization phase while the platforms learn from your conversion data." },
      { q: "Who owns the ad accounts?", a: "You do. We work inside accounts owned by your business, so your data and history stay with you." },
    ],
    related: ["google-ads", "meta-ads", "seo"],
  },
  {
    slug: "seo",
    name: "SEO Services That Grow Organic Traffic",
    short: "SEO Services",
    icon: "search",
    metaTitle: "SEO Services | Search Engine Optimization Agency",
    metaDescription:
      "SEO services built around the searches your buyers make: keyword research, on-page SEO, content and link building that grow organic traffic and leads every month.",
    eyebrow: "Search Engine Optimization",
    heroSub:
      "Show up when people search for what you sell. We help your website rank for the searches that bring buyers, so you get steady visitors without paying for every click.",
    card: "Rank on Google for the searches your buyers actually make.",
    whatIs: {
      title: "What is SEO?",
      paragraphs: [
        "Search engine optimization (SEO) is the work of making your website the best answer Google can show for the searches your customers make. It covers what is on your pages, how your site is built, and how much the rest of the web trusts you.",
        "Good SEO compounds. A page that ranks keeps bringing in visitors without paying for every click — and the same signals that earn rankings are the ones AI tools like ChatGPT and Google AI Overviews use to decide which brands to mention.",
      ],
      outcomes: ["More visitors from Google", "Rankings for searches that bring buyers", "Lower cost per lead over time", "A strong base for AI search"],
    },
    why: {
      title: "Why SEO still matters in the age of AI search",
      points: [
        { title: "AI answers are built on search results", body: "AI Overviews and chat assistants pull from pages that already rank and are trusted. Strong SEO is the entry ticket to AI visibility." },
        { title: "Organic traffic compounds", body: "Unlike ads, a ranking page keeps working after the work is done. Each piece of content adds to the traffic base." },
        { title: "Buyers research before they buy", body: "Comparison and 'best' searches happen long before someone contacts you. SEO puts you in that research phase." },
      ],
    },
    included: {
      title: "What's included in our SEO services",
      items: [
        { title: "SEO audit", body: "A full technical, on-page and backlink audit with a prioritized fix list.", icon: "doc" },
        { title: "Keyword research", body: "Keyword and topic research focused on commercial and buying intent, mapped to the right pages.", icon: "search" },
        { title: "On-page SEO", body: "Titles, meta descriptions, headings, internal links and content improvements on every key page.", icon: "layout" },
        { title: "Content strategy & writing", body: "Service pages, guides and blog posts planned in topic clusters that build authority.", icon: "bubble" },
        { title: "Link building & digital PR", body: "Earning relevant, high-quality links and brand mentions — no spammy link schemes.", icon: "link" },
        { title: "Local SEO", body: "Google Business Profile optimization, citations and reviews for businesses that serve local areas.", icon: "target" },
      ],
    },
    process: [
      { title: "Audit and research", body: "We audit your site, analyze competitors and research the keywords that drive revenue." },
      { title: "Fix the foundations", body: "Technical issues, on-page gaps and internal linking are fixed first, so new content can rank." },
      { title: "Publish and build authority", body: "Monthly content and link building grow topical authority in your market." },
      { title: "Measure and refine", body: "We track rankings, traffic and leads monthly and double down on what moves them." },
    ],
    faqs: [
      { q: "How long does SEO take to work?", a: "Most sites see early movement within three to six months, with stronger results over six to twelve months. Timelines depend on competition, your site's history and how much content and authority you build." },
      { q: "Do you guarantee first-page rankings?", a: "No honest agency can guarantee rankings, because Google controls them. We guarantee the work, transparent reporting and a clear strategy based on what moves rankings." },
      { q: "What is the difference between SEO and AEO?", a: "SEO helps your pages rank in search results. AEO (answer engine optimization) structures content so it is quoted directly in answers such as featured snippets and AI Overviews. We run them together." },
      { q: "Do you write the content?", a: "Yes. We plan and write SEO content, or work with your team if you prefer to write in-house." },
      { q: "Will SEO help my business show up in ChatGPT?", a: "It helps a lot. AI tools favour brands with strong, consistent web presence and authoritative content. For dedicated AI visibility work, see our generative engine optimization service." },
    ],
    related: ["technical-seo", "answer-engine-optimization", "generative-engine-optimization"],
  },
  {
    slug: "technical-seo",
    name: "Technical SEO Services",
    short: "Technical SEO",
    icon: "gear",
    metaTitle: "Technical SEO Services | Site Audits & Core Web Vitals",
    metaDescription:
      "Technical SEO services: site audits, Core Web Vitals, crawling and indexing, site architecture and schema markup — the foundation search engines and AI read first.",
    eyebrow: "Technical SEO",
    heroSub:
      "If Google and AI tools can't read your site properly, nothing else works. We find and fix the hidden problems so your pages can rank and be recommended.",
    card: "Fix slow pages, missing pages and site errors that hold you back.",
    whatIs: {
      title: "What is technical SEO?",
      paragraphs: [
        "Technical SEO is the part of search optimization that deals with how your website is built rather than what it says: crawlability, indexing, page speed, mobile usability, site structure and structured data.",
        "It is invisible to most visitors but decisive for search engines. A slow, poorly structured or partly blocked site holds back every page on it — and AI crawlers are often less forgiving than Googlebot.",
      ],
      outcomes: ["Every important page on Google", "Faster pages on mobile", "A clean, easy-to-read site", "Richer search results"],
    },
    why: {
      title: "Why technical SEO comes first",
      points: [
        { title: "Content can't rank if it isn't indexed", body: "Crawl errors, noindex tags, duplicate URLs and broken canonicals stop good pages from ever appearing in search." },
        { title: "Speed affects rankings and conversions", body: "Core Web Vitals are part of Google's page experience signals, and slow pages lose visitors before they convert." },
        { title: "Structured data feeds AI answers", body: "Schema markup tells search engines and AI exactly who you are and what you offer — making your content easier to quote." },
      ],
    },
    included: {
      title: "What's included in our technical SEO service",
      items: [
        { title: "Technical SEO audit", body: "A crawl-based audit of indexing, redirects, canonicals, errors and duplicate content.", icon: "doc" },
        { title: "Core Web Vitals", body: "LCP, INP and CLS diagnosis and fixes for faster, more stable pages on mobile and desktop.", icon: "chart" },
        { title: "Crawling & indexing", body: "Robots.txt, XML sitemaps, canonical tags and Search Console fixes so the right pages get indexed.", icon: "search" },
        { title: "Site architecture", body: "URL structure, navigation and internal linking that spread authority to the pages that matter.", icon: "layout" },
        { title: "Schema markup", body: "Organization, service, FAQ, product and article schema implemented and validated.", icon: "gear" },
        { title: "Migrations & redesigns", body: "Redirect mapping and launch checks so a new site keeps the rankings the old one earned.", icon: "link" },
      ],
    },
    process: [
      { title: "Crawl and diagnose", body: "We crawl your site, review Search Console data and test page speed on real devices." },
      { title: "Prioritize fixes", body: "Every issue is ranked by impact and effort, so the biggest wins happen first." },
      { title: "Implement or guide", body: "We implement fixes directly or work alongside your developers with clear tickets." },
      { title: "Monitor", body: "Ongoing checks catch new errors, speed regressions and indexing problems early." },
    ],
    faqs: [
      { q: "How often should a technical SEO audit be done?", a: "A full audit once or twice a year, plus monthly monitoring, is enough for most sites. Always audit before and after a redesign or migration." },
      { q: "Can you work with our developers?", a: "Yes. We can implement changes ourselves on common platforms such as WordPress, Shopify and Next.js, or hand your developers clear, prioritized tickets." },
      { q: "What are Core Web Vitals?", a: "They are Google's metrics for loading speed (LCP), responsiveness (INP) and visual stability (CLS). Good scores improve user experience and support rankings." },
      { q: "Do you handle website migrations?", a: "Yes. We map redirects, preserve metadata and structured data, and check everything at launch so rankings carry over." },
    ],
    related: ["seo", "answer-engine-optimization", "web-design"],
  },
  {
    slug: "answer-engine-optimization",
    name: "Answer Engine Optimization (AEO) Services",
    short: "AEO",
    icon: "bubble",
    metaTitle: "Answer Engine Optimization (AEO) Services",
    metaDescription:
      "AEO services that make your brand the answer in Google AI Overviews, featured snippets and voice search — answer-first content, FAQ strategy and schema markup.",
    eyebrow: "Answer Engine Optimization",
    heroSub:
      "When someone asks Google a question, it shows one answer first. We shape your content so that answer comes from your business.",
    card: "Be the answer Google shows in AI Overviews, snippets and voice search.",
    whatIs: {
      title: "What is answer engine optimization (AEO)?",
      paragraphs: [
        "Answer engine optimization is the practice of structuring your content so search engines and AI assistants can lift a clear, direct answer from it — in featured snippets, Google AI Overviews, 'People also ask' boxes and voice search.",
        "AEO builds on SEO rather than replacing it. It focuses on question-led content, concise answers near the top of the page, well-organized headings and lists, and structured data that tells machines exactly what each section answers.",
      ],
      outcomes: ["Win featured snippets", "Show up in AI Overviews", "Answer voice searches", "More clicks from ready buyers"],
    },
    why: {
      title: "Why AEO matters now",
      points: [
        { title: "Answers appear before links", body: "AI Overviews and snippets sit above the organic results for many questions. If you are not the answer, you are below the fold." },
        { title: "Buyers ask full questions", body: "People now type and speak complete questions. Content written to answer them directly matches how search actually works." },
        { title: "Being quoted builds trust", body: "When an answer engine cites your brand, it acts as an endorsement at the exact moment someone is researching." },
      ],
    },
    included: {
      title: "What's included in our AEO service",
      items: [
        { title: "Question research", body: "We find the questions your customers ask across Google, forums and AI tools.", icon: "search" },
        { title: "Answer-first content", body: "Concise, direct answers placed where answer engines look, supported by deeper detail.", icon: "bubble" },
        { title: "FAQ strategy", body: "FAQ sections on the right pages, written to be quoted and marked up correctly.", icon: "doc" },
        { title: "Schema markup", body: "FAQ, HowTo, Organization and Service schema so machines understand each answer.", icon: "gear" },
        { title: "Snippet optimization", body: "Formatting with lists, tables and definitions that match the snippet formats Google uses.", icon: "layout" },
        { title: "Answer tracking", body: "We track which questions you own in snippets and AI Overviews, and which competitors do.", icon: "chart" },
      ],
    },
    process: [
      { title: "Map the questions", body: "We collect the questions that matter for your services and check who currently owns each answer." },
      { title: "Restructure content", body: "Existing pages are rewritten answer-first, and missing answers get new content." },
      { title: "Add structured data", body: "Schema is implemented and validated so each answer is machine-readable." },
      { title: "Track and expand", body: "We monitor snippet and AI Overview wins monthly and target the next set of questions." },
    ],
    faqs: [
      { q: "Is AEO the same as GEO?", a: "They overlap. AEO focuses on being the direct answer in search features like snippets and AI Overviews. GEO focuses on being mentioned and recommended inside generative AI tools such as ChatGPT and Perplexity. We usually run them together." },
      { q: "Does AEO replace SEO?", a: "No. AEO builds on SEO. Answer engines mostly pull from pages that are already indexed, trusted and ranking." },
      { q: "Will AEO reduce my website clicks?", a: "Some simple questions are answered without a click, but being the cited source builds brand trust and wins the clicks from people who want more detail." },
      { q: "How long does AEO take?", a: "Formatting and schema changes can win snippets within weeks on pages that already rank. New content follows normal SEO timelines." },
    ],
    related: ["generative-engine-optimization", "seo", "technical-seo"],
  },
  {
    slug: "generative-engine-optimization",
    name: "Generative Engine Optimization (GEO) Services",
    short: "GEO",
    icon: "spark",
    metaTitle: "Generative Engine Optimization (GEO) Services",
    metaDescription:
      "GEO services that get your brand mentioned and recommended by ChatGPT, Perplexity, Gemini and Google AI Mode — entity, schema and brand-mention work, tracked monthly.",
    eyebrow: "Generative Engine Optimization",
    heroSub:
      "When a buyer asks ChatGPT or Perplexity who to choose, does it name you? We work to make your business one of the names AI recommends.",
    card: "Get your business recommended by ChatGPT, Perplexity and Gemini.",
    whatIs: {
      title: "What is generative engine optimization (GEO)?",
      paragraphs: [
        "Generative engine optimization is the work of increasing how often AI tools — ChatGPT, Perplexity, Gemini, Claude, Copilot and Google's AI Mode — mention, cite and recommend your brand in the answers they generate.",
        "Generative engines decide differently from a ranking algorithm. They weigh how consistently your brand is described across the web, how clearly your site explains who you are, and whether independent sources talk about you. GEO improves all three.",
      ],
      outcomes: ["More mentions in AI answers", "Your site cited as a source", "Clear, consistent brand details", "Monthly AI visibility tracking"],
    },
    why: {
      title: "Why generative engine optimization matters",
      points: [
        { title: "Research is moving into AI chats", body: "More buyers ask AI assistants for recommendations before they ever search Google. Those conversations name only a few brands." },
        { title: "Ranking isn't the same as being recommended", body: "A site can rank well and still never be mentioned by AI. GEO targets the signals AI models actually use." },
        { title: "Early movers build an advantage", body: "AI models learn from the web over time. Brands that build consistent mentions now are harder to displace later." },
      ],
    },
    included: {
      title: "What's included in our GEO service",
      items: [
        { title: "AI visibility audit", body: "We test the prompts your buyers use across ChatGPT, Perplexity, Gemini and AI Mode and record who gets named.", icon: "search" },
        { title: "Entity consistency", body: "Your brand, services and details made consistent across your site, profiles, directories and listings.", icon: "target" },
        { title: "Structured data", body: "Organization, Service and FAQ schema that makes your brand machine-readable.", icon: "gear" },
        { title: "Citable content", body: "Clear, fact-rich pages and guides written so AI tools can quote and attribute them.", icon: "doc" },
        { title: "Brand mentions & digital PR", body: "Earning mentions on the third-party sites, lists and communities AI models draw from.", icon: "link" },
        { title: "Monthly AI tracking", body: "The same prompts re-run every month, so you see your AI share of voice change over time.", icon: "chart" },
      ],
    },
    process: [
      { title: "Scan", body: "We run a set of buyer-intent prompts across AI tools and record which brands are named, including yours." },
      { title: "Diagnose", body: "We show why competitors are recommended — entity gaps, missing schema, weak content or few mentions." },
      { title: "Fix and build", body: "Entity, schema and content fixes come first, followed by ongoing mention and citation building." },
      { title: "Rescan monthly", body: "Same prompts, same engines, every month — so progress is measured, not guessed." },
    ],
    faqs: [
      { q: "Can you guarantee ChatGPT will recommend my brand?", a: "No one controls what an AI model says. We improve the signals these models rely on and measure your mentions every month, so you can see whether the work is moving the needle." },
      { q: "What is the difference between GEO and SEO?", a: "SEO earns rankings in search results. GEO earns mentions and citations inside AI-generated answers. They share foundations, but GEO puts more weight on entity consistency, structured data and third-party mentions." },
      { q: "Which AI platforms do you optimize for?", a: "ChatGPT, Perplexity, Google Gemini and AI Mode, Google AI Overviews, Claude and Microsoft Copilot." },
      { q: "How do you measure GEO results?", a: "We track a fixed set of buyer-intent prompts across each AI platform monthly and report how often your brand is mentioned or cited compared with competitors." },
      { q: "Can I check my AI visibility for free?", a: "Yes. Ask for a free growth audit and we'll include a scan of how ChatGPT, Perplexity and Gemini currently talk about your brand." },
    ],
    related: ["answer-engine-optimization", "seo", "technical-seo"],
  },
  {
    slug: "google-ads",
    name: "Google Ads Management Services",
    short: "Google Ads",
    icon: "target",
    metaTitle: "Google Ads Management Services | PPC Agency",
    metaDescription:
      "Google Ads management focused on leads and ROAS: Search, Performance Max, Shopping and YouTube campaigns with proper conversion tracking and weekly optimization.",
    eyebrow: "Google Ads Management",
    heroSub:
      "Show up at the exact moment someone searches for what you sell — and pay only for clicks that are built to convert.",
    card: "Show up when people search on Google, and pay for clicks built to convert.",
    whatIs: {
      title: "What is Google Ads management?",
      paragraphs: [
        "Google Ads management is the ongoing work of planning, building and optimizing paid campaigns on Google Search, Shopping, YouTube and the wider Google network. You pay per click, so every keyword, bid and ad decides whether that click is profitable.",
        "Good management is mostly discipline: tight keyword targeting, negative keywords, tested ad copy, landing pages that match the search, and accurate conversion tracking so Google's bidding learns from real results.",
      ],
      outcomes: ["Leads from people ready to buy", "Lower cost per customer", "Less wasted ad spend", "Clear return on every rupee or dollar"],
    },
    why: {
      title: "Why hire a Google Ads agency",
      points: [
        { title: "Search intent converts", body: "People searching for your service are ready to act. Google Ads puts you in front of them immediately." },
        { title: "Defaults waste money", body: "Google's recommended settings favour spend, not efficiency. Structured accounts and negative keywords protect your budget." },
        { title: "Automation needs good inputs", body: "Smart bidding and Performance Max only work as well as the conversion data and assets you feed them." },
      ],
    },
    included: {
      title: "What's included in Google Ads management",
      items: [
        { title: "Account audit", body: "A review of structure, keywords, search terms, bidding and tracking with quick-win fixes.", icon: "doc" },
        { title: "Keyword strategy", body: "High-intent keyword research, match types and negative keyword lists.", icon: "search" },
        { title: "Campaign build", body: "Search, Performance Max, Shopping and YouTube campaigns structured around your goals.", icon: "layout" },
        { title: "Ad copy & assets", body: "Responsive search ads, extensions and creative assets tested continuously.", icon: "bubble" },
        { title: "Conversion tracking", body: "GA4 and Google Ads conversion tracking, including enhanced conversions.", icon: "gear" },
        { title: "Weekly optimization", body: "Bids, budgets, search terms and audiences reviewed every week.", icon: "chart" },
      ],
    },
    process: [
      { title: "Audit and plan", body: "We review your account or market and set targets for cost per lead and ROAS." },
      { title: "Build", body: "Campaigns, keywords, ads and tracking are set up or restructured." },
      { title: "Optimize weekly", body: "Search terms, bids and ads are refined based on conversion data." },
      { title: "Scale", body: "Budget shifts to the campaigns that perform, and new campaigns are tested." },
    ],
    faqs: [
      { q: "What is a good budget for Google Ads?", a: "Enough to collect meaningful conversion data in your market within a month. We help you set a test budget based on your average cost per click and target cost per lead." },
      { q: "Do you run Performance Max campaigns?", a: "Yes, alongside Search campaigns where it makes sense. Performance Max needs good conversion tracking and creative assets to perform well." },
      { q: "Will you work in my existing Google Ads account?", a: "Yes. You keep ownership of your account and its history; we get access as managers." },
      { q: "How do you report results?", a: "Monthly reports on spend, conversions, cost per lead and ROAS, plus the changes we made and why." },
    ],
    related: ["performance-marketing", "meta-ads", "seo"],
  },
  {
    slug: "meta-ads",
    name: "Meta Ads Management (Facebook & Instagram)",
    short: "Meta Ads",
    icon: "users",
    metaTitle: "Meta Ads Management | Facebook & Instagram Ads Agency",
    metaDescription:
      "Facebook and Instagram ads management that drives leads and sales: audience strategy, creative testing, Pixel and Conversions API tracking and retargeting.",
    eyebrow: "Meta Ads Management",
    heroSub:
      "Reach the people most likely to buy before they start searching — with creative that stops the scroll and tracking that proves the return.",
    card: "Facebook and Instagram ads that find new customers and bring visitors back.",
    whatIs: {
      title: "What is Meta Ads management?",
      paragraphs: [
        "Meta Ads management covers planning, launching and optimizing paid campaigns on Facebook, Instagram, Messenger and Meta's audience network. Unlike search ads, Meta creates demand by showing your offer to people who match your ideal customer.",
        "Results depend on three things: the creative, the audience signals and the conversion data Meta's algorithm learns from. We manage all three, with structured creative testing and server-side tracking through the Conversions API.",
      ],
      outcomes: ["New customers at scale", "Profitable retargeting", "Winning creative identified fast", "Reliable conversion data"],
    },
    why: {
      title: "Why Meta Ads need a testing system",
      points: [
        { title: "Creative is the targeting", body: "Meta's algorithm finds buyers based on who engages with your ads. The right creative does most of the targeting work." },
        { title: "Tracking gaps hurt performance", body: "Browser privacy changes mean the Pixel alone misses conversions. The Conversions API restores the signal." },
        { title: "Fatigue sets in fast", body: "Ads that work today tire within weeks. A steady testing rhythm keeps cost per result under control." },
      ],
    },
    included: {
      title: "What's included in Meta Ads management",
      items: [
        { title: "Account & Pixel audit", body: "Review of campaigns, audiences, events and Pixel setup.", icon: "doc" },
        { title: "Conversions API", body: "Server-side tracking so Meta receives accurate conversion data.", icon: "gear" },
        { title: "Audience strategy", body: "Prospecting, lookalike and retargeting audiences built around your funnel.", icon: "users" },
        { title: "Creative testing", body: "Structured tests of hooks, formats and offers to find winning ads quickly.", icon: "spark" },
        { title: "Lead & sales campaigns", body: "Lead forms, website conversion and catalogue sales campaigns.", icon: "target" },
        { title: "Reporting", body: "Monthly reporting on spend, cost per result, ROAS and creative performance.", icon: "chart" },
      ],
    },
    process: [
      { title: "Audit and track", body: "We check your account and set up Pixel and Conversions API events properly." },
      { title: "Plan the funnel", body: "Audiences, offers and creative angles are mapped for prospecting and retargeting." },
      { title: "Launch and test", body: "Campaigns go live with a structured creative testing plan." },
      { title: "Scale winners", body: "Budget moves to the ads and audiences with the best cost per result." },
    ],
    faqs: [
      { q: "Do you create the ad creative?", a: "We write ad copy, plan creative angles and brief or produce static and video ads. We can also work with your designers or UGC creators." },
      { q: "Are Meta Ads good for B2B?", a: "They can be, especially for lead generation, retargeting and building awareness with defined audiences. We judge them by cost per qualified lead." },
      { q: "What is the Conversions API?", a: "It sends conversion events from your server directly to Meta, recovering data the browser Pixel misses because of privacy restrictions." },
      { q: "Should I run Google Ads or Meta Ads?", a: "Google Ads captures existing demand from people searching. Meta Ads creates demand among people who are not searching yet. Many businesses use both." },
    ],
    related: ["performance-marketing", "google-ads", "web-design"],
  },
  {
    slug: "web-design",
    name: "SEO-Friendly Web Design & Marketing Automation",
    short: "Web Design",
    icon: "layout",
    metaTitle: "SEO-Friendly Web Design & Development Services",
    metaDescription:
      "Fast, conversion-focused website design built for SEO and AI search, plus marketing automation that turns traffic from search and ads into booked calls.",
    eyebrow: "Web Design & Automation",
    heroSub:
      "A website that loads fast, ranks well and turns visitors into leads — with automations that follow up before your competitors do.",
    card: "A fast website that turns visitors into enquiries, with automatic follow-ups.",
    whatIs: {
      title: "What is SEO-friendly web design?",
      paragraphs: [
        "SEO-friendly web design means building a website so search engines and AI crawlers can understand it as easily as people can: clean code, fast loading, clear structure, proper headings and structured data from day one.",
        "We pair that with conversion-focused design — clear offers, trust signals and simple forms — and marketing automation that responds to new leads instantly, so the traffic you earn turns into revenue.",
      ],
      outcomes: ["Faster page speed", "Higher conversion rates", "Built-in SEO structure", "Automated lead follow-up"],
    },
    why: {
      title: "Why your website decides your marketing ROI",
      points: [
        { title: "Every channel lands here", body: "SEO, ads and AI recommendations all send people to your site. A weak site wastes all of them." },
        { title: "Speed and structure affect rankings", body: "Slow, messy sites are harder to crawl and rank. A clean build gives SEO a head start." },
        { title: "Fast follow-up wins deals", body: "Leads contacted quickly are far more likely to convert. Automation makes that response instant." },
      ],
    },
    included: {
      title: "What's included",
      items: [
        { title: "Strategy & sitemap", body: "Page structure planned around your services and the keywords you want to rank for.", icon: "doc" },
        { title: "UX & UI design", body: "Clean, modern design focused on clarity and conversion on every device.", icon: "layout" },
        { title: "Development", body: "Fast builds in WordPress, Shopify or Next.js, depending on what suits your business.", icon: "gear" },
        { title: "Built-in SEO", body: "Metadata, headings, schema, sitemaps and Core Web Vitals handled before launch.", icon: "search" },
        { title: "Conversion tracking", body: "Analytics, events and lead tracking set up so you can see what works.", icon: "chart" },
        { title: "Marketing automation", body: "Instant lead alerts, email follow-ups and CRM syncing so no lead goes cold.", icon: "spark" },
      ],
    },
    process: [
      { title: "Discover", body: "We learn your goals, customers and offers and plan the sitemap around search demand." },
      { title: "Design", body: "Wireframes and visual designs are reviewed with you before development starts." },
      { title: "Build and optimize", body: "We develop the site with SEO, speed and tracking built in, then test across devices." },
      { title: "Launch and automate", body: "Redirects, analytics and lead automations go live together, with checks after launch." },
    ],
    faqs: [
      { q: "Which platforms do you build on?", a: "WordPress, Shopify and Next.js. We recommend the platform based on your content, e-commerce and maintenance needs." },
      { q: "Will a redesign hurt my current rankings?", a: "Not if it is handled properly. We map every old URL to its new home with redirects and preserve metadata and structured data." },
      { q: "Can I update the website myself?", a: "Yes. We set up an editing experience suited to your team and show you how to use it." },
      { q: "What kind of automations do you set up?", a: "Instant lead notifications, email or WhatsApp follow-ups, CRM updates and reporting dashboards — chosen around how your team works." },
    ],
    related: ["technical-seo", "seo", "performance-marketing"],
  },
];

export function getService(slug: string): ServiceContent | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
