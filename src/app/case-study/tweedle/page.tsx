import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { ORGANIZATION, PERSON, breadcrumb } from "@/lib/schema";
import { Shell } from "@/components/lighter/ui";
import { TweedleView } from "@/components/lighter/case-tweedle";
import { TWEEDLE as T, shot } from "@/content/tweedle";

const SITE_URL = "https://boostwebdigital.com";
const URL = `${SITE_URL}${T.path}`;
const IMAGE = shot("Tweedle_UI_19.png", 1200);

export const metadata: Metadata = {
  title: { absolute: T.title },
  description: T.description,
  alternates: { canonical: T.path },
  openGraph: { title: T.title, description: T.description, url: T.path, type: "article", images: [IMAGE] },
};

export default function TweedleCaseStudyPage() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION,
      PERSON,
      {
        "@type": "Article",
        "@id": `${URL}#article`,
        headline: "Tweedle ecommerce case study: 18.5x the orders of last winter",
        description: T.description,
        image: IMAGE,
        url: URL,
        datePublished: T.published,
        dateModified: T.published,
        author: { "@id": PERSON["@id"] },
        publisher: { "@id": ORGANIZATION["@id"] },
        about: { "@type": "Organization", name: "Tweedle", url: "https://tweedle.in/" },
        inLanguage: "en",
      },
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Work", url: `${SITE_URL}/work/` },
        { name: "Tweedle", url: URL },
      ]),
    ],
  };
  return (
    <Shell>
      <JsonLd data={graph} />
      <TweedleView />
    </Shell>
  );
}
