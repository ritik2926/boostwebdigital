import type { Metadata } from "next";
import { LighterHome } from "@/components/lighter/LighterHome";
import { FAQS } from "@/components/lighter/content";
import JsonLd from "@/components/JsonLd";
import { ORGANIZATION, PERSON, WEBSITE, faqPage } from "@/lib/schema";

const SITE_URL = "https://boostwebdigital.com";

const TITLE = "Performance Marketing, SEO, AEO & GEO Agency";
const DESCRIPTION =
  "Boost Web Digital combines SEO, AEO, GEO and performance marketing so your brand ranks on Google, gets recommended by AI search, and turns attention into leads.";

export const metadata: Metadata = {
  title: { absolute: "Performance Marketing, SEO, AEO & GEO Agency | Boost Web Digital" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    type: "website",
  },
};

const SERVICES_FOR_SCHEMA = [
  { name: "Performance Marketing", description: "Google Ads and Meta Ads managed against cost per lead and ROAS." },
  { name: "Search Engine Optimisation", description: "Technical SEO, keyword strategy, content and links for organic growth." },
  { name: "Answer Engine Optimisation (AEO)", description: "Content structured to be quoted in AI Overviews, featured snippets and voice answers." },
  {
    name: "Generative Engine Optimisation (GEO)",
    description: "Entity, schema and mention work that gets brands recommended by ChatGPT, Perplexity and Gemini.",
    url: `${SITE_URL}/ai-visibility-geo/`,
  },
  { name: "Technical SEO", description: "Core Web Vitals, structured data, indexing and site architecture." },
  { name: "Web Design & Automation", description: "Conversion-focused websites and marketing automation." },
];

const webPage = {
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: TITLE,
  description: DESCRIPTION,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
};

const service = {
  "@type": "Service",
  "@id": `${SITE_URL}/#services`,
  serviceType: "Digital Marketing",
  provider: { "@id": `${SITE_URL}/#organization` },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Marketing Services",
    itemListElement: SERVICES_FOR_SCHEMA.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.name,
        description: s.description,
        ...("url" in s ? { url: s.url } : {}),
      },
    })),
  },
};

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    ORGANIZATION,
    PERSON,
    WEBSITE,
    webPage,
    service,
    faqPage(FAQS.map((f) => ({ question: f.q, answer: f.a }))),
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={graph} />
      <LighterHome />
    </>
  );
}
