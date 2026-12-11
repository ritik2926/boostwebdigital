import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { ORGANIZATION, ORGANIZATION_LOGO_URL, PERSON, breadcrumb } from "@/lib/schema";
import { getAllSlugs, getPostBySlug, getRelatedPosts } from "@/lib/blog/source";
import { formatPostDate, toCard } from "@/lib/blog/cards";
import { Breadcrumbs, CtaBand, Shell } from "@/components/lighter/ui";
import { PostCard, PostImage, PostToc, ReadingProgress, ShareLinks } from "@/components/lighter/blog";

const SITE_URL = "https://boostwebdigital.com";

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  const title = post.seo?.title ?? post.title;
  const description = post.seo?.description ?? post.excerpt;
  const url = `/blog/${post.slug}/`;
  const ogImage = post.featuredImage.src
    ? { url: post.featuredImage.src, width: post.featuredImage.width, height: post.featuredImage.height, alt: post.featuredImage.alt }
    : { url: ORGANIZATION_LOGO_URL, width: 512, height: 512, alt: "Boost Web Digital" };

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: post.seo?.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      url,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: [post.author.name],
      images: [ogImage],
    },
  };
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  // A WordPress hiccup on the related-posts call shouldn't take down the post.
  let related: Awaited<ReturnType<typeof getRelatedPosts>> = [];
  try {
    related = await getRelatedPosts(slug, 3);
  } catch (err) {
    console.error(`[blog/[slug]] getRelatedPosts failed for ${slug}:`, err);
  }

  const postUrl = `${SITE_URL}/blog/${post.slug}/`;
  const imageUrl = post.featuredImage.src
    ? post.featuredImage.src.startsWith("http")
      ? post.featuredImage.src
      : `${SITE_URL}${post.featuredImage.src}`
    : ORGANIZATION_LOGO_URL;
  const card = toCard(post);
  const updated = post.updatedAt && post.updatedAt.slice(0, 10) !== post.publishedAt.slice(0, 10) ? formatPostDate(post.updatedAt) : null;
  const avatar = post.author.avatar?.startsWith("http") ? post.author.avatar : null;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        headline: post.title,
        description: post.excerpt,
        image: imageUrl,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt ?? post.publishedAt,
        author: { "@id": PERSON["@id"] },
        publisher: { "@id": ORGANIZATION["@id"] },
        mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
      },
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Blog", url: `${SITE_URL}/blogs/` },
        { name: post.title, url: postUrl },
      ]),
    ],
  };

  return (
    <Shell>
      <JsonLd data={graph} />
      <ReadingProgress />

      {/* Hero */}
      <section className="lh-card lh-dots mx-auto max-w-[1200px] px-6 pb-14 pt-14 text-center sm:pt-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blogs/" }, { label: post.category.name }]} />
        <span className="lh-pill mt-8">{post.category.name}</span>
        <h1 className="lh-gradient-text mx-auto mt-6 max-w-4xl text-[2.3rem] font-normal leading-[1.05] tracking-[-0.04em] sm:text-[3.6rem]">{post.title}</h1>
        {post.excerpt && <p className="mx-auto mt-6 max-w-2xl text-[var(--lh-muted)] sm:text-lg">{post.excerpt}</p>}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-[var(--lh-muted)]">
          <span className="flex items-center gap-2 text-[var(--lh-ink)]">
            {avatar ? (
              <Image src={avatar} alt="" width={28} height={28} className="h-7 w-7 rounded-full object-cover" />
            ) : (
              <span className="lh-gradient grid h-7 w-7 place-items-center rounded-full text-[11px] text-white">{initials(post.author.name)}</span>
            )}
            {post.author.name}
          </span>
          <span aria-hidden>·</span>
          <time dateTime={post.publishedAt}>{card.dateLabel}</time>
          {updated && (
            <>
              <span aria-hidden>·</span>
              <span>Updated {updated}</span>
            </>
          )}
          <span aria-hidden>·</span>
          <span>{post.readingTime} min read</span>
        </div>
      </section>

      {/* Body */}
      <section className="lh-card mx-auto mt-4 max-w-[1200px] px-5 py-10 sm:px-10 sm:py-14">
        <PostImage post={card} priority sizes="(min-width: 1200px) 1120px, 100vw" className="aspect-[16/8] rounded-[24px]" />
        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
          <article className="mx-auto w-full max-w-[720px] min-w-0">
            {/* WordPress HTML; heading ids are added server-side in lib/blog/headings.ts so the TOC anchors resolve. */}
            <div className="lh-prose" dangerouslySetInnerHTML={{ __html: post.content }} />

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--lh-line)] pt-8">
              {post.tags && post.tags.length > 0 ? (
                <ul className="flex flex-wrap gap-2">
                  {post.tags.map((t) => (
                    <li key={t} className="rounded-md bg-[var(--lh-bg)] px-2.5 py-1 text-xs text-[var(--lh-muted)]">
                      {t}
                    </li>
                  ))}
                </ul>
              ) : (
                <span />
              )}
              <ShareLinks url={postUrl} title={post.title} />
            </div>

            <div className="mt-10 flex gap-5 rounded-[24px] bg-[var(--lh-bg)] p-6 sm:p-8">
              {avatar ? (
                <Image src={avatar} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-full object-cover" />
              ) : (
                <span className="lh-gradient grid h-14 w-14 shrink-0 place-items-center rounded-full text-white">{initials(post.author.name)}</span>
              )}
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[var(--lh-muted)]">Written by</p>
                <p className="mt-1 text-lg font-medium">
                  {post.author.url ? <Link href={post.author.url} className="hover:text-[var(--lh-brand)]">{post.author.name}</Link> : post.author.name}
                </p>
                <p className="text-sm text-[var(--lh-muted)]">{post.author.role} · Boost Web Digital</p>
              </div>
            </div>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-28 flex flex-col gap-8">
              <PostToc items={post.toc} />
              <div className="lh-gradient relative overflow-hidden rounded-[24px] p-6 text-white">
                <p className="text-sm text-white/80">Free growth audit</p>
                <p className="mt-2 text-xl leading-snug tracking-[-0.02em]">See where you&apos;re losing traffic, AI citations and leads.</p>
                <Link href="/contact/" className="mt-5 inline-flex rounded-full bg-white px-4 py-2 text-sm text-[#0b0b10]">
                  Get my audit
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="lh-card mx-auto mt-4 max-w-[1200px] px-5 py-16 sm:px-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="lh-pill">Keep reading</span>
              <h2 className="mt-5 text-[2rem] leading-[1.05] tracking-[-0.035em] sm:text-[2.6rem]">Related articles</h2>
            </div>
            <Link href="/blogs/" className="lh-btn-light hidden sm:inline-flex">
              All articles
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r, i) => (
              <PostCard key={r.slug} post={toCard(r)} delay={i * 0.06} />
            ))}
          </div>
        </section>
      )}

      <CtaBand title={post.cta?.heading ?? "Want results like this for your brand?"} sub={post.cta?.body} button={post.cta?.label} />
    </Shell>
  );
}
