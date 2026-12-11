/**
 * Extra depth for each /services/{slug}/ page, kept separate from services.ts
 * so the base copy stays easy to edit. Merged in ServiceView.
 * Honesty rule: no invented results, client names, statistics or prices.
 */

export interface ServiceExtra {
  tagline: string;
  moreWhatIs: string[];
  problems: Array<{ title: string; body: string }>;
  platforms: string[];
  compare: Array<{ label: string; us: string; typical: string }>;
  timeline: Array<{ when: string; title: string; body: string }>;
  costFactors: Array<{ title: string; body: string }>;
  extraFaqs: Array<{ q: string; a: string }>;
}

export const SERVICE_EXTRAS: Record<string, ServiceExtra> = {
  "performance-marketing": {
    tagline: "Paid media judged by revenue, not reach",
    moreWhatIs: [
      "A good performance programme starts with the business numbers: what a lead or sale is worth, what you can afford to pay for one, and how long a customer takes to buy. Those numbers set the targets each campaign is managed against, so a decision to raise or cut spend is never a guess.",
      "We treat Google and Meta as one budget. Search captures people who already want what you sell; paid social creates demand and brings visitors back. Splitting spend by what each channel returns, rather than by habit, is usually where the biggest gains come from.",
    ],
    problems: [
      { title: "Ad spend you can't connect to sales", body: "Platforms report conversions that don't match your CRM. We rebuild tracking so the numbers in the ad account match the leads and orders your team actually sees." },
      { title: "Rising cost per lead", body: "Costs creep up as audiences tire and competitors bid harder. Fresh creative, tighter targeting and better landing pages bring them back down." },
      { title: "Campaigns nobody is watching", body: "Set-and-forget accounts keep paying for searches and placements that never convert. Weekly reviews catch the waste early." },
      { title: "Reports full of vanity metrics", body: "Impressions and clicks don't pay salaries. Our reports lead with cost per lead, ROAS and revenue." },
    ],
    platforms: ["Google Ads", "Meta Ads (Facebook & Instagram)", "YouTube", "Microsoft Ads", "GA4", "Google Tag Manager", "Meta Conversions API", "Looker Studio"],
    compare: [
      { label: "Primary metric", us: "Cost per lead, ROAS, revenue", typical: "Clicks and impressions" },
      { label: "Tracking", us: "Audited and fixed before scaling", typical: "Whatever was already installed" },
      { label: "Channels", us: "Google and Meta managed as one budget", typical: "Each channel run in isolation" },
      { label: "Optimization", us: "Weekly, from conversion data", typical: "Monthly, if at all" },
      { label: "Contract", us: "Month to month", typical: "6–12 month lock-in" },
    ],
    timeline: [
      { when: "Month 1", title: "Fix the foundations", body: "Tracking audit and repair, account restructure, targets agreed, first campaigns live on controlled budgets." },
      { when: "Month 2", title: "Learn and trim", body: "Search terms, audiences and placements reviewed weekly; anything that doesn't convert is cut." },
      { when: "Month 3", title: "Test creative and pages", body: "Structured ad and landing page tests to lift conversion rate and lower cost per lead." },
      { when: "Month 4+", title: "Scale with confidence", body: "Budget moves to proven campaigns and new audiences, markets or channels are added." },
    ],
    costFactors: [
      { title: "Monthly ad spend", body: "Larger budgets need more campaigns, tests and monitoring. Ad spend is paid directly to Google and Meta, separate from our fee." },
      { title: "Number of channels", body: "Running Google only is simpler than Google, Meta and YouTube together." },
      { title: "Tracking complexity", body: "A single lead form is quick to track; offline sales, call tracking or CRM imports take more setup." },
      { title: "Creative needs", body: "Whether you supply ad creative or need us to brief and produce it." },
    ],
    extraFaqs: [
      { q: "How much should I spend on ads to start?", a: "Enough to collect meaningful conversion data in a few weeks. We work out a starting budget from your average lead value and the cost of clicks in your market, rather than picking a round number." },
      { q: "How quickly will I see results from paid ads?", a: "Campaigns can bring traffic and leads within days of launch. Expect the first month to be a learning period, with cost per lead usually improving over the following two to three months as data builds up." },
      { q: "Do you need access to my ad accounts?", a: "Yes, as a manager or partner. The accounts always stay in your name and you keep full ownership if we ever stop working together." },
    ],
  },

  seo: {
    tagline: "Organic traffic that compounds month after month",
    moreWhatIs: [
      "SEO has three parts that have to work together: a site search engines can crawl and understand, content that answers what people are searching for, and enough authority from other sites that Google trusts you over a competitor. Weakness in any one of them caps the other two.",
      "Our approach starts with demand, not guesswork. We map the searches your buyers make at every stage, from first research to ready-to-buy, then build or improve the pages that should rank for each one. Every page has a job and a keyword it is responsible for.",
    ],
    problems: [
      { title: "Traffic that never turns into leads", body: "Ranking for broad informational terms looks good in reports but rarely sells. We prioritise keywords with buying intent." },
      { title: "Competitors outranking you", body: "Often it's content depth, internal linking or authority, not luck. A gap analysis shows exactly where they're ahead." },
      { title: "Content that goes nowhere", body: "Blogs written without keyword research or a cluster plan rarely rank. We plan content around topics you can realistically win." },
      { title: "Rankings dropping after updates", body: "Thin, duplicated or outdated pages are usually the cause. We audit, consolidate and refresh them." },
    ],
    platforms: ["Google Search", "Bing", "Google Search Console", "GA4", "Ahrefs", "Semrush", "Screaming Frog", "Google Business Profile"],
    compare: [
      { label: "Keyword choice", us: "Buying intent and realistic difficulty", typical: "High-volume vanity terms" },
      { label: "Content", us: "Topic clusters with internal linking", typical: "Random blog posts" },
      { label: "Links", us: "Earned, relevant mentions", typical: "Bulk directory or paid links" },
      { label: "Reporting", us: "Traffic, leads and revenue from organic", typical: "Ranking screenshots" },
      { label: "AI search", us: "Pages structured for AI Overviews too", typical: "Not considered" },
    ],
    timeline: [
      { when: "Month 1", title: "Audit and strategy", body: "Technical audit, keyword research, competitor gap analysis and a prioritised roadmap." },
      { when: "Month 2", title: "Quick wins", body: "Fix technical issues, improve titles and on-page SEO on pages that already rank on page two." },
      { when: "Month 3", title: "Content and authority", body: "New and refreshed pages from the content plan, plus outreach for relevant mentions." },
      { when: "Month 4–6+", title: "Compounding growth", body: "Clusters fill out, internal links strengthen and rankings for harder terms start to move." },
    ],
    costFactors: [
      { title: "Site size", body: "A 20-page site needs far less technical and on-page work than a store with thousands of products." },
      { title: "Competition", body: "Ranking in a crowded national market takes more content and authority than a niche one." },
      { title: "Content volume", body: "How many new or refreshed pages are produced each month." },
      { title: "Markets and languages", body: "Targeting several countries or languages multiplies research and content." },
    ],
    extraFaqs: [
      { q: "Can you guarantee first-page rankings?", a: "No honest agency can, because Google controls the results. What we commit to is the work: a clear plan, monthly deliverables and reporting on traffic and leads, not just positions." },
      { q: "Do you write the content?", a: "Yes. Our writers produce content from the keyword plan, and you review it before anything is published. We can also edit and optimise content your team writes." },
      { q: "Is local SEO included?", a: "If you serve customers in specific areas, we include Google Business Profile optimisation and location pages. For national or global brands, the focus is on broader organic search." },
    ],
  },

  "technical-seo": {
    tagline: "The foundation search engines and AI read first",
    moreWhatIs: [
      "Search engines and AI crawlers have limited time for each site. If your pages are slow, blocked, duplicated or buried deep in the structure, they get crawled less, indexed less and ranked lower, however good the content is.",
      "Technical SEO removes those obstacles. We audit how bots actually experience your site, fix what stops pages from being found and understood, and put monitoring in place so new issues are caught before they cost traffic.",
    ],
    problems: [
      { title: "Pages not getting indexed", body: "Search Console shows pages as discovered or crawled but not indexed. We find out why and fix it." },
      { title: "Slow pages and poor Core Web Vitals", body: "Heavy scripts, large images and layout shift hurt rankings and conversions on mobile." },
      { title: "Traffic lost after a migration", body: "Missing redirects and changed URLs wipe out rankings. We recover what can be recovered and protect future moves." },
      { title: "Duplicate and thin pages", body: "Filters, parameters and tag pages create thousands of near-identical URLs that dilute your site." },
    ],
    platforms: ["Google Search Console", "Screaming Frog", "PageSpeed Insights", "Chrome DevTools", "Server log files", "Schema.org", "WordPress", "Shopify", "Next.js"],
    compare: [
      { label: "Audit output", us: "Prioritised fixes with business impact", typical: "300-page automated PDF" },
      { label: "Implementation", us: "We fix it or brief your developers", typical: "Recommendations only" },
      { label: "Speed work", us: "Real-user Core Web Vitals", typical: "Lab scores only" },
      { label: "Migrations", us: "Full URL mapping and post-launch checks", typical: "Redirects as an afterthought" },
      { label: "Monitoring", us: "Ongoing crawl and index checks", typical: "One-off audit" },
    ],
    timeline: [
      { when: "Weeks 1–2", title: "Crawl and diagnose", body: "Full crawl, Search Console and log review, Core Web Vitals baseline." },
      { when: "Weeks 3–4", title: "Prioritised roadmap", body: "Every issue ranked by impact and effort, with clear developer tickets." },
      { when: "Month 2", title: "Fix critical issues", body: "Indexing, redirects, canonicals, speed and structured data fixes shipped." },
      { when: "Month 3+", title: "Monitor and improve", body: "Ongoing crawls, regression checks and architecture improvements." },
    ],
    costFactors: [
      { title: "Number of URLs", body: "Large e-commerce and publisher sites need deeper crawling and analysis." },
      { title: "Platform", body: "Custom and JavaScript-heavy builds take more investigation than standard CMS sites." },
      { title: "Who implements", body: "Whether we make the fixes directly or brief your development team." },
      { title: "Migrations", body: "Replatforming or domain changes add URL mapping and launch support." },
    ],
    extraFaqs: [
      { q: "Do you need developer access?", a: "It helps. On WordPress and Shopify we can usually make fixes ourselves. On custom builds we write clear tickets for your developers and check each fix after it ships." },
      { q: "How often should a technical audit be done?", a: "A full audit once a year, or before and after any redesign or migration, with lighter monthly checks in between." },
      { q: "Does site speed really affect rankings?", a: "Core Web Vitals are a confirmed ranking signal, though content relevance matters more. The bigger effect is usually on conversions: slow pages lose visitors before they act." },
    ],
  },

  "answer-engine-optimization": {
    tagline: "Be the answer Google and assistants quote",
    moreWhatIs: [
      "More searches now end with an answer on the results page: an AI Overview, a featured snippet, a People Also Ask box or a spoken reply from a voice assistant. AEO is the work of making your content the source those answers are pulled from.",
      "That means writing answers the way engines extract them: a clear question, a direct answer in the first sentence or two, then supporting detail. Add the right schema markup and a strong reputation on the topic, and your brand becomes the safest source to quote.",
    ],
    problems: [
      { title: "Fewer clicks from the same rankings", body: "AI Overviews answer the question before anyone scrolls. Being cited in the answer keeps you visible." },
      { title: "Competitors owning the snippets", body: "Their content is formatted to be extracted; yours isn't. Restructuring often wins the box." },
      { title: "FAQs buried or missing", body: "The questions customers ask most are often not answered anywhere on your site." },
      { title: "No structured data", body: "Without FAQ, HowTo and organisation schema, engines have to guess what your content means." },
    ],
    platforms: ["Google AI Overviews", "Featured snippets", "People Also Ask", "Google Assistant", "Siri", "Alexa", "Bing Copilot", "Schema.org"],
    compare: [
      { label: "Content format", us: "Question-led, answer-first sections", typical: "Long intros before the point" },
      { label: "Research", us: "Real questions from search and sales calls", typical: "Keyword lists only" },
      { label: "Schema", us: "FAQ, HowTo, Article and Organization", typical: "None or plugin defaults" },
      { label: "Measurement", us: "Snippet and AI Overview tracking", typical: "Rankings only" },
      { label: "Scope", us: "Works alongside SEO and GEO", typical: "Separate, disconnected project" },
    ],
    timeline: [
      { when: "Month 1", title: "Question research", body: "Map the questions buyers ask, where answers appear today and who is being quoted." },
      { when: "Month 2", title: "Restructure key pages", body: "Answer-first rewrites, FAQ sections and schema on your highest-value pages." },
      { when: "Month 3", title: "Fill the gaps", body: "New answer content for questions you don't cover yet." },
      { when: "Month 4+", title: "Track and expand", body: "Monitor which answers you win and extend to new topics." },
    ],
    costFactors: [
      { title: "Number of topics", body: "How many question clusters we research and answer." },
      { title: "Existing content", body: "Restructuring good content is faster than writing from scratch." },
      { title: "Schema complexity", body: "Simple FAQ markup versus product, how-to and multi-location schema." },
      { title: "Bundled with SEO", body: "AEO costs less as part of an SEO plan because the research overlaps." },
    ],
    extraFaqs: [
      { q: "Is AEO different from SEO?", a: "It builds on SEO. SEO gets your page ranked; AEO shapes the content so engines can lift a direct answer from it. Most of our AEO work happens on pages that already rank." },
      { q: "Will AI Overviews take all my traffic?", a: "They reduce clicks for simple questions, but pages cited in the overview still get visibility and some of the clicks. Not being cited means losing both." },
      { q: "How do you measure AEO?", a: "We track which target questions show a featured snippet, People Also Ask entry or AI Overview citation for your site, and how that changes month to month." },
    ],
  },

  "generative-engine-optimization": {
    tagline: "Get recommended by ChatGPT, Perplexity and Gemini",
    moreWhatIs: [
      "When someone asks an AI assistant which agency, tool or brand to choose, it builds an answer from what it has learned and what it can find on the web right now. GEO increases the chance that your brand is part of that answer, and described accurately when it is.",
      "AI models favour brands that are consistently described across many trusted sources. So GEO combines on-site work (clear entity information, structured data, quotable content) with off-site work (mentions in reviews, directories, lists and articles the models read).",
    ],
    problems: [
      { title: "Invisible in AI answers", body: "Competitors are named when buyers ask AI for recommendations, and you aren't." },
      { title: "Wrong or outdated descriptions", body: "AI tools describe your services, prices or locations incorrectly." },
      { title: "Inconsistent brand information", body: "Different names, descriptions and details across the web confuse models about who you are." },
      { title: "No way to measure it", body: "Analytics doesn't show AI mentions, so nobody knows whether it's improving." },
    ],
    platforms: ["ChatGPT", "Perplexity", "Google Gemini", "Claude", "Microsoft Copilot", "Google AI Mode", "Wikidata", "Review and directory sites"],
    compare: [
      { label: "Measurement", us: "Monthly AI visibility scans", typical: "No tracking" },
      { label: "On-site", us: "Entity data, schema and quotable content", typical: "Generic SEO checklist" },
      { label: "Off-site", us: "Mentions on sources AI actually cites", typical: "Bulk link building" },
      { label: "Accuracy", us: "Fix wrong descriptions at the source", typical: "Ignored" },
      { label: "Honesty", us: "No promised placements", typical: "\"Guaranteed\" AI rankings" },
    ],
    timeline: [
      { when: "Month 1", title: "Baseline scan", body: "Test the prompts buyers use across AI engines and record where you appear." },
      { when: "Month 2", title: "Entity clean-up", body: "Make your brand details consistent everywhere and add structured data." },
      { when: "Month 3", title: "Earn mentions", body: "Target the sources AI tools cite for your category." },
      { when: "Month 4+", title: "Rescan and refine", body: "Monthly scans show what moved, and effort shifts to what works." },
    ],
    costFactors: [
      { title: "Prompts tracked", body: "How many buyer questions and AI engines we monitor each month." },
      { title: "Brand footprint", body: "Fixing inconsistent listings takes longer for older or multi-location brands." },
      { title: "Outreach volume", body: "How many third-party mentions we pursue each month." },
      { title: "Content needs", body: "Whether new comparison or explainer pages are needed." },
    ],
    extraFaqs: [
      { q: "Can you guarantee ChatGPT will recommend us?", a: "No. AI answers vary by prompt, user and model version, and nobody controls them. We improve the signals models rely on and measure the change honestly." },
      { q: "How is GEO measured?", a: "We run a fixed set of buyer prompts through the main AI engines every month and record whether you're mentioned, how you're described and which sources are cited. You can try a quick version with our free AI Visibility Checker." },
      { q: "Do I need GEO if I already do SEO?", a: "Good SEO helps, because AI tools often search the web. But AI also weighs brand mentions and consistency across other sites, which most SEO programmes don't cover." },
    ],
  },

  "google-ads": {
    tagline: "Search campaigns built around profitable keywords",
    moreWhatIs: [
      "Google Ads puts you in front of people at the moment they search for what you sell. That intent makes it one of the fastest ways to win customers, and one of the fastest ways to waste money if the account isn't controlled.",
      "We build accounts around the searches that actually convert, write ads that earn the click, and send traffic to pages built to turn it into enquiries or sales. Then we manage it every week, because search terms, bids and competitors never stand still.",
    ],
    problems: [
      { title: "Paying for irrelevant searches", body: "Loose match types and missing negatives let budget leak to searches that will never buy." },
      { title: "Performance Max as a black box", body: "Automated campaigns can work well, but only with good conversion data and the right guardrails." },
      { title: "High cost per click", body: "Low Quality Scores mean paying more for every click. Better ads and landing pages fix that." },
      { title: "Conversions you can't trust", body: "Duplicate or misconfigured goals make Smart Bidding chase the wrong results." },
    ],
    platforms: ["Search", "Performance Max", "Shopping", "YouTube", "Display", "Demand Gen", "Google Merchant Center", "GA4"],
    compare: [
      { label: "Account structure", us: "Tight, intent-based ad groups", typical: "A few broad campaigns" },
      { label: "Search terms", us: "Reviewed weekly with negatives added", typical: "Rarely checked" },
      { label: "Bidding", us: "Smart Bidding fed with clean conversions", typical: "Default settings" },
      { label: "Landing pages", us: "Tested and improved", typical: "Homepage for everything" },
      { label: "Ownership", us: "Account in your name", typical: "Agency-owned account" },
    ],
    timeline: [
      { when: "Weeks 1–2", title: "Audit and tracking", body: "Account audit, conversion tracking fixed, keyword and competitor research." },
      { when: "Weeks 3–4", title: "Build and launch", body: "Campaigns restructured or built, ads written, budgets set." },
      { when: "Months 2–3", title: "Optimize", body: "Weekly search term, bid and ad testing; Quality Score improvements." },
      { when: "Month 4+", title: "Expand", body: "Scale winning campaigns and add Shopping, YouTube or new markets." },
    ],
    costFactors: [
      { title: "Ad spend", body: "Paid directly to Google. Bigger budgets need more campaigns and closer management." },
      { title: "Campaign types", body: "Search alone versus Search, Shopping, PMax and YouTube together." },
      { title: "Product catalogue", body: "Shopping feeds with many products need feed optimisation." },
      { title: "Markets", body: "Each country or language adds research, ads and monitoring." },
    ],
    extraFaqs: [
      { q: "Should I use Performance Max?", a: "Often yes for e-commerce, and sometimes for lead generation, but only once conversion tracking is reliable. We usually run it alongside well-structured Search campaigns so you keep control and visibility." },
      { q: "What is a good cost per click?", a: "It depends entirely on your industry and market. What matters more is cost per lead or sale compared with what a customer is worth to you." },
      { q: "Can you take over an existing account?", a: "Yes. We audit it first and keep what's working, so performance doesn't dip during the handover." },
    ],
  },

  "meta-ads": {
    tagline: "Creative-led campaigns on Facebook and Instagram",
    moreWhatIs: [
      "On Meta, creative does most of the targeting. The algorithm finds people based on who responds to your ads, so the quality and variety of your creative matters more than detailed audience settings.",
      "We run Meta campaigns as a constant testing system: new angles, formats and hooks every month, budget shifted to the winners, and the Conversions API sending clean data back so the algorithm learns from real leads and purchases.",
    ],
    problems: [
      { title: "Ads that stop working", body: "Creative fatigue sets in fast. Without a steady flow of new ads, costs climb." },
      { title: "Tracking lost to privacy changes", body: "Pixel-only setups miss conversions. The Conversions API recovers much of that signal." },
      { title: "Boosting posts instead of running campaigns", body: "Boosted posts optimise for engagement, not leads or sales." },
      { title: "Cheap leads that never buy", body: "Low-quality lead forms fill the CRM with poor contacts. Better qualification fixes it." },
    ],
    platforms: ["Facebook", "Instagram", "Messenger", "Audience Network", "Meta Pixel", "Conversions API", "Advantage+ campaigns", "Lead forms"],
    compare: [
      { label: "Creative", us: "Structured monthly testing", typical: "Same ads for months" },
      { label: "Tracking", us: "Pixel plus Conversions API", typical: "Pixel only" },
      { label: "Lead quality", us: "Qualifying questions and CRM feedback", typical: "Volume at any cost" },
      { label: "Funnel", us: "Prospecting and retargeting together", typical: "One campaign for everyone" },
      { label: "Reporting", us: "Cost per qualified lead and ROAS", typical: "Reach and likes" },
    ],
    timeline: [
      { when: "Weeks 1–2", title: "Tracking and audit", body: "Pixel and Conversions API checked, account and creative audit, offer review." },
      { when: "Weeks 3–4", title: "Launch tests", body: "First creative concepts live across prospecting and retargeting." },
      { when: "Months 2–3", title: "Find the winners", body: "Creative, audience and placement tests; budget moved to what converts." },
      { when: "Month 4+", title: "Scale and refresh", body: "Scale proven ads and keep new creative coming to beat fatigue." },
    ],
    costFactors: [
      { title: "Ad spend", body: "Paid directly to Meta, separate from our management fee." },
      { title: "Creative volume", body: "How many new ads and formats are tested each month." },
      { title: "Who makes the creative", body: "Whether you supply assets or need them designed and edited." },
      { title: "Catalogue ads", body: "Dynamic product ads need feed setup and maintenance." },
    ],
    extraFaqs: [
      { q: "Do you create the ad creative?", a: "We write the copy, plan the concepts and can design static and simple video ads. For filmed content, we brief your team or a creator and edit the results." },
      { q: "Facebook or Instagram: which is better?", a: "We usually let Meta deliver across both and judge results by placement. Some audiences respond better on one, and the data shows which." },
      { q: "Are Meta lead forms or landing pages better?", a: "Lead forms are cheaper per lead; landing pages often bring better-quality leads. We test both and judge by what turns into customers." },
    ],
  },

  "web-design": {
    tagline: "Websites built to rank, load fast and convert",
    moreWhatIs: [
      "Your website is where SEO traffic and ad clicks either become enquiries or leave. A site that looks good but loads slowly, confuses visitors or isn't built for search undermines every other marketing channel.",
      "We design and build sites with search, speed and conversion planned from the start, then connect them to the tools that follow up with leads automatically, so new enquiries get a reply in minutes instead of days.",
    ],
    problems: [
      { title: "A site that looks dated", body: "First impressions decide whether visitors trust you enough to get in touch." },
      { title: "Traffic but no enquiries", body: "Unclear messaging, weak calls to action and long forms lose visitors who were ready to act." },
      { title: "Slow and hard to update", body: "Bloated themes and page builders make every change slow and every page heavy." },
      { title: "Leads going cold", body: "Enquiries sit in an inbox for hours. Automated follow-up responds instantly." },
    ],
    platforms: ["WordPress", "Shopify", "Next.js", "Webflow", "HubSpot", "Zapier", "Make", "WhatsApp Business"],
    compare: [
      { label: "SEO", us: "Built in from the sitemap stage", typical: "Added after launch" },
      { label: "Speed", us: "Core Web Vitals tested before launch", typical: "Heavy theme and plugins" },
      { label: "Redesigns", us: "Full redirect mapping to keep rankings", typical: "Old URLs left broken" },
      { label: "Lead handling", us: "Automated follow-up and CRM sync", typical: "Form emails to an inbox" },
      { label: "Ownership", us: "You own the site and the code", typical: "Locked to the agency" },
    ],
    timeline: [
      { when: "Weeks 1–2", title: "Discover and plan", body: "Goals, audience, keyword-led sitemap and content plan." },
      { when: "Weeks 3–5", title: "Design", body: "Wireframes and visual design, reviewed with you." },
      { when: "Weeks 6–9", title: "Build", body: "Development with SEO, speed, tracking and automations built in." },
      { when: "Launch", title: "Go live and check", body: "Redirects, analytics and automations launched together, with post-launch monitoring." },
    ],
    costFactors: [
      { title: "Number of pages", body: "A focused 10-page site is quicker than a 50-page site with many templates." },
      { title: "Platform and features", body: "E-commerce, bookings, memberships and integrations add build time." },
      { title: "Content", body: "Whether you supply copy and images or need them written and sourced." },
      { title: "Automations", body: "Simple lead alerts versus multi-step email, CRM and WhatsApp workflows." },
    ],
    extraFaqs: [
      { q: "How long does a website take?", a: "Most business sites take six to ten weeks from kickoff to launch, depending on size, features and how quickly content and feedback come in." },
      { q: "Do you write the website copy?", a: "Yes, if you need it. We write SEO-focused copy based on your keyword plan and your input on services and customers." },
      { q: "Do you offer maintenance after launch?", a: "Yes. We can handle updates, security, backups and ongoing improvements on a monthly plan, or train your team to manage it." },
    ],
  },
};

export function getServiceExtra(slug: string): ServiceExtra | undefined {
  return SERVICE_EXTRAS[slug];
}
