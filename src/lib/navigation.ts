/**
 * The single source of truth for what exists on this site and where it
 * sits. Every nav consumer (Navbar desktop, the mobile sheet, Footer, the
 * /services/ page cards) reads from here — adding a page later is one
 * entry in this one file, not four separate edits that can drift apart.
 *
 * `live:false` items are FILTERED OUT of every consumer entirely, not
 * greyed out or labelled "coming soon" — an unclickable dropdown item is a
 * broken one. They stay declared here so shipping a page is a one-word
 * flip (`live: false` → `live: true`), not a new entry hunted down across
 * four files.
 *
 * next.config.ts imports NAV_GROUPS and asserts every `live: true` href has
 * a matching `src/app/**‍/page.tsx` at build time — see the comment there.
 * Breaking that mapping fails the build with the offending href named,
 * rather than shipping a live nav item that 404s.
 */

export type NavItem = {
  label: string;
  href: string;
  /** 6-10 words. What the thing IS, not marketing copy. */
  blurb: string;
  live: boolean;
};

export type NavGroup = {
  id: string;
  title: string;
  subtitle: string;
  items: NavItem[];
  /** Set only when a real hub page exists for "see everything in this
   * group." Industries has none — do not invent one. */
  overviewHref?: string;
  /** Set only when one item in this group should be pulled out of the plain
   * list into a distinct "featured" treatment by consumers that support it
   * (MegaMenu's Resources column tile; MobileNav's emphasized-first-item
   * treatment). Only RESOURCES sets this today — do not invent a second
   * featured item per group, the whole point is exactly one. */
  featuredHref?: string;
};

export const SERVICES: NavGroup = {
  id: "services",
  title: "Services",
  subtitle: "SEO, AI search and paid growth, run as one plan.",
  overviewHref: "/services/",
  items: [
    { label: "Performance Marketing", href: "/services/performance-marketing/", blurb: "Google and Meta ads managed against leads and ROAS.", live: true },
    { label: "SEO Services", href: "/services/seo/", blurb: "Keyword strategy, content and links that grow organic traffic.", live: true },
    { label: "Technical SEO", href: "/services/technical-seo/", blurb: "Crawl, index, speed and schema fixes for search engines.", live: true },
    { label: "Answer Engine Optimization", href: "/services/answer-engine-optimization/", blurb: "Content structured to win AI Overviews and featured snippets.", live: true },
    { label: "Generative Engine Optimization", href: "/services/generative-engine-optimization/", blurb: "Getting your brand recommended by ChatGPT, Perplexity and Gemini.", live: true },
    { label: "Google Ads", href: "/services/google-ads/", blurb: "Search, Shopping and Performance Max campaigns built for profit.", live: true },
    { label: "Meta Ads", href: "/services/meta-ads/", blurb: "Creative-led Facebook and Instagram campaigns with clean tracking.", live: true },
    { label: "Web Design", href: "/services/web-design/", blurb: "Fast, SEO-ready websites with automated lead follow-up.", live: true },
  ],
};

export const INDUSTRIES: NavGroup = {
  id: "industries",
  title: "Industries",
  subtitle: "The same method, different buyer.",
  /** 2026-12-10: the healthcare industry pages were retired and 301-redirect to
   * /services/ (see next.config.ts), so every entry here is live:false. */
  items: [
    {
      label: "Hair Restoration Marketing",
      href: "/hair-restoration-marketing/",
      blurb: "The flagship specialty — the only one with a real client.",
      live: false,
    },
    {
      label: "Dental Marketing",
      href: "/dental-marketing/",
      blurb: "Split query strategy for emergency versus elective dental patients.",
      live: false,
    },
    {
      label: "Dermatology Marketing",
      href: "/dermatology-marketing/",
      blurb: "Separate strategies for medical patients and cosmetic dermatology patients.",
      live: false,
    },
    {
      label: "Med Spa Marketing",
      href: "/med-spa-marketing/",
      blurb: "Credibility-first marketing for a business that isn't a medical practice.",
      live: false,
    },
    {
      label: "Plastic Surgery",
      href: "/plastic-surgery-marketing/",
      blurb: "Long consideration cycles and heavy reputation sensitivity, addressed directly.",
      live: false,
    },
    {
      label: "Orthodontics",
      href: "/orthodontist-marketing/",
      blurb: "Parent-led and adult self-referred searches, handled as separate paths.",
      live: false,
    },
    {
      label: "Ophthalmology",
      href: "/ophthalmology-marketing/",
      blurb: "Vision-correction and medical eye care, marketed as two intents.",
      live: false,
    },
    {
      label: "Physical Therapy",
      href: "/physical-therapy-marketing/",
      blurb: "Referral-driven and self-referred patients need two different funnels.",
      live: false,
    },
    {
      label: "Veterinary",
      href: "/veterinary-marketing/",
      blurb: "Pet-owner search and local visibility for animal hospitals.",
      live: false,
    },
  ],
};

export const RESOURCES: NavGroup = {
  id: "resources",
  title: "Resources",
  subtitle: "What's free, and what we publish.",
  /**
   * Mega-menu cleanup (2026-09-2x): this group used to also carry About,
   * Contact, Pricing, and FAQ — a duplicate of the top nav plus two pages
   * that belong in Footer instead. Trimmed to the four items that are
   * actually "resources": tools and writing. About/Contact were already
   * reachable via the top nav and Footer's own literal links, so dropping
   * them here loses no path. Pricing and FAQ did NOT have another path
   * through this same data — Footer.tsx now links both directly as literal
   * {label, href} objects (see its own comment) instead of sourcing them
   * from this array, so removing them here doesn't orphan either page.
   *
   * `featuredHref` promotes AI Visibility Checker out of the plain list and
   * into a distinct tile in consumers that support it (MegaMenu's Resources
   * column; MobileNav's emphasized-first-item treatment) — see
   * `getFeaturedItem`/`getLiveGroupItemsExcludingFeatured` below.
   */
  featuredHref: "/tools/ai-visibility-checker/",
  items: [
    {
      label: "Free Tools",
      href: "/tools/",
      blurb: "An index of every free tool this site offers.",
      live: true,
    },
    {
      label: "AI Visibility Checker",
      href: "/tools/ai-visibility-checker/",
      blurb: "Checks whether one live AI engine names your brand.",
      live: true,
    },
    {
      label: "Review Reply Checker",
      href: "/tools/review-reply-hipaa-checker/",
      blurb: "Flags possible HIPAA-risk phrases in a draft review reply.",
      live: true,
    },
    {
      label: "Blog",
      href: "/blogs/",
      blurb: "Articles on SEO, AI search and performance marketing.",
      live: true,
    },
    {
      label: "Research",
      href: "/research/",
      blurb: "Original marketing data and statistics, not yet published.",
      live: false,
    },
  ],
};

export const NAV_GROUPS: NavGroup[] = [SERVICES, INDUSTRIES, RESOURCES];

/** True when a group has nothing live to show (consumers skip it). */
export function hasLiveItems(group: NavGroup): boolean {
  return group.items.some((item) => item.live);
}

/** Every item across every group, live or not — for build-time assertions
 * and any consumer that genuinely needs the full set. */
export function getAllNavItems(): NavItem[] {
  return NAV_GROUPS.flatMap((group) => group.items);
}

/** What a nav consumer actually renders — dead entries filtered out here,
 * once, instead of re-filtered at every call site. */
export function getLiveNavItems(): NavItem[] {
  return getAllNavItems().filter((item) => item.live);
}

export function getLiveGroupItems(group: NavGroup): NavItem[] {
  return group.items.filter((item) => item.live);
}

/** The group's `featuredHref` item, resolved and live-checked — undefined
 * if the group sets none, or if the href it names isn't live. */
export function getFeaturedItem(group: NavGroup): NavItem | undefined {
  if (!group.featuredHref) return undefined;
  return getLiveGroupItems(group).find((item) => item.href === group.featuredHref);
}

/** A group's live items with its featured one (if any) excluded — what a
 * consumer renders as the plain list once the featured item has its own
 * separate treatment elsewhere. */
export function getLiveGroupItemsExcludingFeatured(group: NavGroup): NavItem[] {
  const items = getLiveGroupItems(group);
  return group.featuredHref ? items.filter((item) => item.href !== group.featuredHref) : items;
}
