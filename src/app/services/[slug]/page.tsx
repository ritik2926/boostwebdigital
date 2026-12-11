import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { Shell, ServiceView } from "@/components/lighter/ui";
import { SERVICES, getService } from "@/content/services";
import { SERVICE_EXTRAS, getServiceExtra } from "@/content/services-extra";
import { ORGANIZATION, WEBSITE, breadcrumb, faqPage } from "@/lib/schema";

const SITE_URL = "https://boostwebdigital.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: { absolute: `${s.metaTitle} | Boost Web Digital` },
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}/` },
    openGraph: { title: s.metaTitle, description: s.metaDescription, url: `/services/${s.slug}/`, type: "website" },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  const x = getServiceExtra(slug);
  if (!s || !x) notFound();

  const url = `${SITE_URL}/services/${s.slug}/`;
  const relatedTags = Object.fromEntries(Object.entries(SERVICE_EXTRAS).map(([k, v]) => [k, v.tagline]));
  const related = s.related.map((r) => getService(r)).filter((r): r is NonNullable<typeof r> => Boolean(r));

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION,
      WEBSITE,
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.short,
        serviceType: s.short,
        description: s.metaDescription,
        url,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: "Worldwide",
      },
      breadcrumb([
        { name: "Home", url: `${SITE_URL}/` },
        { name: "Services", url: `${SITE_URL}/services/` },
        { name: s.short, url },
      ]),
      faqPage([...s.faqs, ...x.extraFaqs].map((f) => ({ question: f.q, answer: f.a }))),
    ],
  };

  return (
    <>
      <JsonLd data={graph} />
      <Shell>
        <ServiceView s={s} x={x} related={related} relatedTags={relatedTags} />
      </Shell>
    </>
  );
}
