import { getConfirmedSocialLinks } from "@/lib/socialLinks";

/**
 * Shared JSON-LD nodes, referenced by @id across every page's @graph.
 * Matches the style of src/lib/specialties.ts — plain exported consts and
 * helper functions, no framework imports (this file's own one exception:
 * socialLinks.ts, so sameAs below and the footer icon row can never drift
 * out of sync with each other).
 */

const SITE_URL = "https://boostwebdigital.com";

// Plain URL, exported separately so pages needing a bare image src (og:image
// fallback, BlogPosting.image) don't have to unwrap ORGANIZATION.logo's
// ImageObject.
export const ORGANIZATION_LOGO_URL = `${SITE_URL}/logo/logo-email.png`;

export const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Boost Web Digital",
  alternateName: "Boost Web Digital — SEO, AEO, GEO & Performance Marketing Agency",
  url: SITE_URL,
  // Google's logo guidance requires a raster image (min 112x112) wrapped
  // in ImageObject — an SVG here fails rich-result validation.
  logo: {
    "@type": "ImageObject",
    url: ORGANIZATION_LOGO_URL,
    width: 720,
    height: 162,
  },
  description:
    "Boost Web Digital is a digital marketing agency offering SEO, technical SEO, answer engine optimization (AEO), generative engine optimization (GEO), Google Ads, Meta Ads and SEO-friendly web design for growing brands worldwide.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Amritsar",
    addressRegion: "Punjab",
    addressCountry: "IN",
  },
  email: "ritik@boostwebdigital.com",
  founder: { "@id": `${SITE_URL}/#ritik` },
  // Only add URLs to profiles that are confirmed live. A sameAs pointing
  // at a 404 is worse than an omitted field. Never emit an empty array.
  // Derived from src/lib/socialLinks.ts (2026-09-11) rather than a second
  // hardcoded list — the footer icon row and this array now read from the
  // one place a platform gets confirmed, so they can't drift apart.
  sameAs: getConfirmedSocialLinks().map((link) => link.url),
  knowsAbout: [
    "search engine optimization",
    "technical SEO",
    "answer engine optimization",
    "generative engine optimization",
    "AI search visibility",
    "performance marketing",
    "Google Ads",
    "Meta Ads",
    "web design",
  ],
};

export const PERSON = {
  "@type": "Person",
  "@id": `${SITE_URL}/#ritik`,
  name: "Ritik Malhotra",
  jobTitle: "Founder",
  worksFor: { "@id": `${SITE_URL}/#organization` },
  image: `${SITE_URL}/images/ritik-malhotra.webp`,
  url: `${SITE_URL}/about/`,
};

export const WEBSITE = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Boost Web Digital",
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export function breadcrumb(items: Array<{ name: string; url: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqPage(qas: Array<{ question: string; answer: string }>) {
  return {
    "@type": "FAQPage",
    mainEntity: qas.map((qa) => ({
      "@type": "Question",
      name: qa.question,
      acceptedAnswer: { "@type": "Answer", text: qa.answer },
    })),
  };
}
