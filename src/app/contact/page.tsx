import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { ORGANIZATION, breadcrumb, faqPage } from "@/lib/schema";
import { FaqList, PageHero, Shell } from "@/components/lighter/ui";
import { ContactView } from "@/components/lighter/contact";

const SITE_URL = "https://boostwebdigital.com";
const CONTACT_URL = `${SITE_URL}/contact/`;
const TITLE = "Contact Boost Web Digital | Get a Free Growth Audit";
const DESCRIPTION =
  "Tell us about your brand and goals. We reply within one business day with questions or a time for a short call, plus a free SEO, AI visibility and ads audit.";

const FAQS = [
  { q: "How quickly will you reply?", a: "Within one business day. You'll also get an automatic confirmation email as soon as you send the form." },
  { q: "What happens on the first call?", a: "We ask about your business, goals and current marketing, then walk you through what we found in your free audit and what we'd do first. No hard sell." },
  { q: "Do you work with clients outside India?", a: "Yes. We work with brands worldwide, priced in USD, and schedule calls around your time zone." },
  { q: "Do you offer white-label services for agencies?", a: "Yes. We deliver SEO, AEO and GEO under your brand, with reports you can send to your clients as your own. Pick \"White-label partnership\" in the form." },
  { q: "Is there a minimum contract?", a: "No. Plans are month to month with no setup fee, and ad accounts, websites and data always stay in your name." },
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/contact/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/contact/", type: "website" },
};

export default function ContactPage() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION,
      {
        "@type": "ContactPage",
        "@id": `${CONTACT_URL}#webpage`,
        url: CONTACT_URL,
        name: TITLE,
        description: DESCRIPTION,
        about: { "@id": ORGANIZATION["@id"] },
      },
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Contact", url: CONTACT_URL },
      ]),
      faqPage(FAQS.map((f) => ({ question: f.q, answer: f.a }))),
    ],
  };

  return (
    <Shell>
      <JsonLd data={graph} />
      <PageHero
        eyebrow="Contact"
        title="Let's grow your brand"
        sub="Tell us what you're working on. We reply within one business day, and every enquiry gets a free growth audit."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        primary={{ label: "Email Us", href: "mailto:contact@boostwebdigital.com" }}
        secondary={null}
      />
      <ContactView />
      <FaqList faqs={FAQS} title="Before you get in touch" />
    </Shell>
  );
}
