import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { ORGANIZATION, breadcrumb } from "@/lib/schema";
import { Shell } from "@/components/lighter/ui";
import { WorkView } from "@/components/lighter/work";

const SITE_URL = "https://boostwebdigital.com";
const PAGE_URL = `${SITE_URL}/work/`;
const TITLE = "Our Work: Ecommerce Case Studies & Website Design";
const DESCRIPTION =
  "See how Tweedle's Shopify store grew orders 18.5x with Meta Ads and SEO, plus eight website designs for visa, logistics, beauty and B2B brands.";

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
    </Shell>
  );
}
