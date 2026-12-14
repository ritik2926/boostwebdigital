import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { Shell } from "@/components/lighter/ui";
import { ShopifySeoView } from "@/components/lighter/shopify-seo";
import { SHOPIFY_SEO as C } from "@/content/shopify-seo";
import { ORGANIZATION, PERSON, WEBSITE, breadcrumb, faqPage } from "@/lib/schema";

const SITE_URL = "https://boostwebdigital.com";
const PATH = `/${C.slug}/`;
const URL = `${SITE_URL}${PATH}`;

export const metadata: Metadata = {
  title: { absolute: C.metaTitle },
  description: C.metaDescription,
  alternates: { canonical: PATH },
  openGraph: { title: C.hero.title, description: C.metaDescription, url: PATH, type: "website" },
};

export default function ShopifySeoPage() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION,
      WEBSITE,
      PERSON,
      {
        "@type": "WebPage",
        "@id": `${URL}#webpage`,
        url: URL,
        name: C.metaTitle,
        description: C.metaDescription,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${URL}#service` },
        reviewedBy: { "@id": PERSON["@id"] },
        dateModified: C.updated,
        inLanguage: "en",
      },
      {
        "@type": "Service",
        "@id": `${URL}#service`,
        name: "Shopify SEO Services",
        serviceType: "Shopify SEO",
        description: C.metaDescription,
        url: URL,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: ["United States", "United Kingdom", "Australia", "India"].map((name) => ({ "@type": "Country", name })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Shopify SEO plans",
          itemListElement: C.plans.map((p) => ({
            "@type": "Offer",
            name: p.name,
            priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "USD", unitText: "MONTH" },
          })),
        },
      },
      breadcrumb([
        { name: "Home", url: `${SITE_URL}/` },
        { name: "Services", url: `${SITE_URL}/services/` },
        { name: "Shopify SEO Services", url: URL },
      ]),
      faqPage(C.faqs.map((f) => ({ question: f.q, answer: f.a }))),
    ],
  };

  return (
    <>
      <JsonLd data={graph} />
      <Shell>
        <ShopifySeoView />
      </Shell>
    </>
  );
}
