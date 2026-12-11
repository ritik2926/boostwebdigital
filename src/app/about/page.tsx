import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { ORGANIZATION, PERSON, breadcrumb } from "@/lib/schema";
import { CtaBand, PageHero, Shell } from "@/components/lighter/ui";
import { ServiceDashboard } from "@/components/lighter/dashboards";
import { AboutView } from "@/components/lighter/about";

const SITE_URL = "https://boostwebdigital.com";
const PAGE_URL = `${SITE_URL}/about/`;
const TITLE = "About Boost Web Digital | SEO, AEO, GEO & Performance Marketing Agency";
const DESCRIPTION =
  "Boost Web Digital is a small, senior digital marketing team founded by Ritik Malhotra, covering SEO, AEO, GEO, Google Ads, Meta Ads and web design for brands worldwide.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/about/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/about/", type: "website" },
};

export default function AboutPage() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION,
      PERSON,
      {
        "@type": "AboutPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        about: { "@id": ORGANIZATION["@id"] },
        mainEntity: { "@id": ORGANIZATION["@id"] },
      },
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "About", url: PAGE_URL },
      ]),
    ],
  };

  return (
    <Shell>
      <JsonLd data={graph} />
      <PageHero
        eyebrow="About Boost Web Digital"
        title="One team for search, AI answers and paid growth"
        sub="We help brands get found on Google, recommended by ChatGPT, Perplexity and Gemini, and chosen through Google and Meta Ads, with honest reporting tied to revenue."
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />
      <ServiceDashboard slug="overview" />
      <AboutView />
      <CtaBand />
    </Shell>
  );
}
