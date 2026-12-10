import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { CtaBand, FaqList, PageHero, SectionHead, ServiceCard, Shell } from "@/components/lighter/ui";
import { SERVICES } from "@/content/services";
import { ORGANIZATION, WEBSITE, breadcrumb, faqPage } from "@/lib/schema";

const SITE_URL = "https://boostwebdigital.com";
const TITLE = "Digital Marketing Services: SEO, AEO, GEO & Paid Ads";
const DESCRIPTION =
  "Explore Boost Web Digital's services: performance marketing, SEO, technical SEO, AEO, GEO, Google Ads, Meta Ads and SEO-friendly web design.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Boost Web Digital` },
  description: DESCRIPTION,
  alternates: { canonical: "/services/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/services/", type: "website" },
};

const HUB_FAQS = [
  {
    q: "Which service should I start with?",
    a: "Most businesses start with an audit. If you need leads quickly, performance marketing comes first; if you want long-term growth, SEO and technical SEO come first. We recommend the order after reviewing your site and accounts.",
  },
  {
    q: "Can I combine services?",
    a: "Yes, and most clients do. SEO, AEO and GEO share the same foundations, and paid search data tells us which keywords to target organically, so combined plans usually cost less per result.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. We work with brands worldwide and run campaigns in any market Google and Meta support.",
  },
  {
    q: "Is there a minimum contract?",
    a: "No. All services are month to month, with no setup fee.",
  },
];

const GROUPS = [
  { title: "Get found on Google", slugs: ["seo", "technical-seo"] },
  { title: "Get cited by AI", slugs: ["answer-engine-optimization", "generative-engine-optimization"] },
  { title: "Get leads from paid ads", slugs: ["performance-marketing", "google-ads", "meta-ads"] },
  { title: "Convert the traffic", slugs: ["web-design"] },
];

export default function ServicesHub() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION,
      WEBSITE,
      {
        "@type": "ItemList",
        name: "Digital marketing services",
        itemListElement: SERVICES.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}/services/${s.slug}/`,
          name: s.short,
        })),
      },
      breadcrumb([
        { name: "Home", url: `${SITE_URL}/` },
        { name: "Services", url: `${SITE_URL}/services/` },
      ]),
      faqPage(HUB_FAQS.map((f) => ({ question: f.q, answer: f.a }))),
    ],
  };

  return (
    <>
      <JsonLd data={graph} />
      <Shell>
        <PageHero
          eyebrow="Our Services"
          title="Digital marketing services for search, AI and paid growth"
          sub="SEO, answer engine optimization, generative engine optimization and performance marketing — run by one team, as one growth plan."
          crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        />
        {GROUPS.map((g, gi) => (
          <section key={g.title} className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-16 sm:px-12">
            <SectionHead pill={`0${gi + 1}`} title={g.title} />
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {g.slugs.map((slug, i) => {
                const s = SERVICES.find((x) => x.slug === slug);
                return s ? <ServiceCard key={s.slug} s={s} delay={i * 0.06} /> : null;
              })}
            </div>
          </section>
        ))}
        <FaqList faqs={HUB_FAQS} title="Questions about our services" />
        <CtaBand />
      </Shell>
    </>
  );
}
