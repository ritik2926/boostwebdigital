import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { ORGANIZATION, breadcrumb } from "@/lib/schema";
import { getAllPosts } from "@/lib/blog/source";
import { toCard } from "@/lib/blog/cards";
import { CtaBand, PageHero, Shell } from "@/components/lighter/ui";
import { BlogIndex } from "@/components/lighter/blog";

const SITE_URL = "https://boostwebdigital.com";
const ARCHIVE_URL = `${SITE_URL}/blogs/`;
const TITLE = "Blog: SEO, AEO, GEO & Performance Marketing Insights";
const DESCRIPTION =
  "Practical guides on SEO, technical SEO, answer engine optimization, generative engine optimization and Google & Meta Ads, from the Boost Web Digital team.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/blogs/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/blogs/", type: "website" },
};

export default async function BlogsPage() {
  const posts = await getAllPosts();
  const cards = posts.map(toCard);

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION,
      {
        "@type": "CollectionPage",
        "@id": `${ARCHIVE_URL}#webpage`,
        url: ARCHIVE_URL,
        name: TITLE,
        description: DESCRIPTION,
        about: { "@id": ORGANIZATION["@id"] },
      },
      {
        "@type": "ItemList",
        itemListElement: posts.map((post, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}/blog/${post.slug}/`,
          name: post.title,
        })),
      },
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Blog", url: ARCHIVE_URL },
      ]),
    ],
  };

  return (
    <Shell>
      <JsonLd data={graph} />
      <PageHero
        eyebrow="The Boost Web Digital blog"
        title="Insights on search, AI and paid growth"
        sub="Practical, no-fluff guides on ranking in Google, getting cited by ChatGPT and AI Overviews, and making every ad dollar count."
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        primary={{ label: "Get a Free Growth Audit", href: "/contact/" }}
        secondary={{ label: "Explore Services", href: "/services/" }}
      />
      <BlogIndex posts={cards} />
      <CtaBand />
    </Shell>
  );
}
