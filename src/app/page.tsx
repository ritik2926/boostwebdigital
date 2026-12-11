import type { Metadata } from "next";
import { LighterHome } from "@/components/lighter/LighterHome";
import { FAQS } from "@/components/lighter/content";
import JsonLd from "@/components/JsonLd";
import { ORGANIZATION, PERSON, WEBSITE, faqPage } from "@/lib/schema";

const SITE_URL = "https://boostwebdigital.com";

const TITLE = "SEO, AEO & Performance Marketing Agency";
const DESCRIPTION =
  "Boost Web Digital is a performance marketing and SEO agency. We combine SEO, AEO, GEO and Google & Meta Ads to grow your traffic, AI visibility and leads.";

export const metadata: Metadata = {
  title: { absolute: "SEO, AEO & Performance Marketing Agency | Boost Web Digital" },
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
  { name: "Performance Marketing", description: "Google Ads and Meta Ads management measured against cost per lead, ROAS and revenue." },
  { name: "SEO Services", description: "Keyword research, on-page SEO, content strategy and link building for organic growth." },
  { name: "Answer Engine Optimization (AEO)", description: "Content, FAQ and schema optimization for Google AI Overviews, featured snippets and voice search." },
  {
    name: "Generative Engine Optimization (GEO)",
    description: "Entity, structured data and brand-mention work that gets brands recommended by ChatGPT, Perplexity and Gemini.",
    url: `${SITE_URL}/services/generative-engine-optimization/`,
  },
  { name: "Technical SEO", description: "Site audits, Core Web Vitals, crawl and index fixes, site architecture and schema markup." },
  { name: "Web Design & Marketing Automation", description: "Conversion-focused websites and automated lead follow-up." },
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
