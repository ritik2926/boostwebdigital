import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { ORGANIZATION, breadcrumb } from "@/lib/schema";
import { CtaBand, Shell } from "@/components/lighter/ui";
import { WorkView } from "@/components/lighter/work";

const SITE_URL = "https://boostwebdigital.com";
const PAGE_URL = `${SITE_URL}/work/`;
const TITLE = "Our Work | Website, SEO & Ads Portfolio | Boost Web Digital";
const DESCRIPTION =
  "Websites, SEO, AI search, Google and Meta ads and content we've delivered for real brands, from a Shopify store to visa consultants and a hair studio.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/work/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/work/", type: "website" },
};

export default function WorkPage() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION,
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        about: { "@id": ORGANIZATION["@id"] },
      },
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Work", url: PAGE_URL },
      ]),
    ],
  };

  return (
    <Shell>
      <JsonLd data={graph} />
      <WorkView />
      <CtaBand
        title="Want your brand on this page?"
        sub="Book a free growth audit. We'll show you what we'd build for your business and how it brings in more customers."
      />
    </Shell>
  );
}
