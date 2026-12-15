"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { EASE, FadeUp, Icon, Roll } from "./ui";

/**
 * Light-theme blog UI. Posts come from WordPress (lib/blog/wordpress.ts) via
 * the server pages; these components only render what they're given.
 */

export interface PostCardData {
  slug: string;
  title: string;
  excerpt: string;
  category: { name: string; slug: string };
  image: { src: string; alt: string; width: number; height: number };
  dateLabel: string;
  readingTime: number;
}

export function PostImage({ post, className = "", sizes, priority = false }: { post: PostCardData; className?: string; sizes: string; priority?: boolean }) {
  if (post.image.src) {
    return (
      <div className={`relative overflow-hidden bg-[var(--lh-bg)] ${className}`}>
        <Image
          src={post.image.src}
          alt={post.image.alt || post.title}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
    );
  }
  return (
    <div className={`lh-gradient relative grid place-items-center overflow-hidden ${className}`} aria-hidden>
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:18px_18px]" />
      <span className="relative rounded-full bg-white/20 px-4 py-1.5 text-sm text-white backdrop-blur">{post.category.name}</span>
    </div>
  );
}

function Meta({ post, light = false }: { post: PostCardData; light?: boolean }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 text-xs ${light ? "text-white/70" : "text-[var(--lh-muted)]"}`}>
      <span>{post.dateLabel}</span>
      <span aria-hidden>·</span>
      <span>{post.readingTime} min read</span>
    </p>
  );
}

export function PostCard({ post, delay = 0 }: { post: PostCardData; delay?: number }) {
  return (
    <FadeUp delay={delay} className="h-full">
      <Link href={`/blog/${post.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_0_0_1px_rgba(11,11,16,0.06)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(11,11,16,0.10)]">
        <PostImage post={post} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="aspect-[1200/630]" />
        <div className="flex flex-1 flex-col p-6">
          <span className="w-fit rounded-md bg-[var(--lh-bg)] px-2 py-1 text-[11px] text-[var(--lh-muted)]">{post.category.name}</span>
          <h3 className="mt-4 text-xl font-medium leading-snug tracking-[-0.02em] transition-colors group-hover:text-[var(--lh-brand)]">{post.title}</h3>
          <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[var(--lh-muted)]">{post.excerpt}</p>
          <div className="mt-5 flex items-center justify-between">
            <Meta post={post} />
            <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
        </div>
      </Link>
    </FadeUp>
  );
}

function FeaturedPost({ post }: { post: PostCardData }) {
  return (
    <FadeUp>
      <Link href={`/blog/${post.slug}/`} className="group flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_0_0_1px_rgba(11,11,16,0.06)]">
        <PostImage post={post} priority sizes="(min-width: 1200px) 1120px, 100vw" className="aspect-[1200/630]" />
        <div className="flex flex-col justify-center p-8 sm:p-10">
          <span className="lh-pill w-fit">Latest · {post.category.name}</span>
          <h2 className="mt-5 text-[1.9rem] leading-[1.08] tracking-[-0.035em] transition-colors group-hover:text-[var(--lh-brand)] sm:text-[2.4rem]">{post.title}</h2>
          <p className="mt-4 line-clamp-3 text-[var(--lh-muted)]">{post.excerpt}</p>
          <div className="mt-6">
            <Meta post={post} />
          </div>
          <span className="lh-btn-dark mt-8 self-start">
            <Roll>Read article</Roll>
          </span>
        </div>
      </Link>
    </FadeUp>
  );
}

const PAGE = 9;

export function BlogIndex({ posts }: { posts: PostCardData[] }) {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);

  // Filtering hides the featured card above the filter bar, so the page gets
  // shorter and the browser jumps the reader down to the footer. Remember where
  // the bar sat before the change and scroll back so it stays in the same spot.
  const barRef = useRef<HTMLDivElement>(null);
  const barTop = useRef<number | null>(null);
  const keepBar = () => {
    barTop.current = barRef.current?.getBoundingClientRect().top ?? null;
  };
  useLayoutEffect(() => {
    if (barTop.current === null || !barRef.current) return;
    const shift = barRef.current.getBoundingClientRect().top - barTop.current;
    barTop.current = null;
    if (Math.abs(shift) > 1) window.scrollBy({ top: shift, behavior: "instant" });
  }, [cat, q]);

  const categories = useMemo(() => {
    const counts = new Map<string, { name: string; n: number }>();
    for (const p of posts) {
      const c = counts.get(p.category.slug);
      counts.set(p.category.slug, { name: p.category.name, n: (c?.n ?? 0) + 1 });
    }
    return [...counts.entries()].sort((a, b) => b[1].n - a[1].n);
  }, [posts]);

  const filtering = cat !== "all" || q.trim() !== "";
  const featured = !filtering ? posts[0] : undefined;
  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return posts.filter((p, i) => {
      if (!filtering && i === 0) return false;
      if (cat !== "all" && p.category.slug !== cat) return false;
      if (term && !`${p.title} ${p.excerpt}`.toLowerCase().includes(term)) return false;
      return true;
    });
  }, [posts, cat, q, filtering]);

  if (posts.length === 0) {
    return (
      <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-24 text-center">
        <p className="text-[var(--lh-muted)]">New articles are on the way. Check back soon.</p>
      </section>
    );
  }

  return (
    <section className="lh-card mx-auto mt-4 max-w-[1200px] px-4 py-10 sm:px-8 sm:py-12">
      {featured && <FeaturedPost post={featured} />}

      <div ref={barRef} className={`flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between ${featured ? "mt-14" : ""}`}>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button type="button" aria-pressed={cat === "all"} onClick={() => { keepBar(); setCat("all"); setShown(PAGE); }} className="lh-chip">
            All <span className="opacity-60">{posts.length}</span>
          </button>
          {categories.map(([slug, c]) => (
            <button key={slug} type="button" aria-pressed={cat === slug} onClick={() => { keepBar(); setCat(slug); setShown(PAGE); }} className="lh-chip">
              {c.name} <span className="opacity-60">{c.n}</span>
            </button>
          ))}
        </div>
        <label className="relative block lg:w-72">
          <span className="sr-only">Search articles</span>
          <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--lh-muted)]" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={q}
            onChange={(e) => { keepBar(); setQ(e.target.value); setShown(PAGE); }}
            placeholder="Search articles"
            className="lh-field rounded-full py-2.5 pl-10"
          />
        </label>
      </div>

      {list.length === 0 ? (
        <p className="py-20 text-center text-[var(--lh-muted)]">No articles match that search.</p>
      ) : (
        <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.slice(0, shown).map((p) => (
              <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.3, ease: EASE }}>
                <PostCard post={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {list.length > shown && (
        <div className="mt-10 text-center">
          <button type="button" onClick={() => setShown((n) => n + PAGE)} className="lh-btn-light">
            <Roll>Load more articles</Roll>
          </button>
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Single post helpers
// ---------------------------------------------------------------------------

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return <motion.div aria-hidden style={{ scaleX }} className="lh-gradient fixed inset-x-0 top-0 z-[60] h-1 origin-left" />;
}

export function PostToc({ items }: { items: Array<{ id: string; text: string; level: 2 | 3 }> }) {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-100px 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);

  if (items.length < 2) return null;
  return (
    <nav aria-label="Table of contents">
      <p className="text-xs uppercase tracking-[0.14em] text-[var(--lh-muted)]">On this page</p>
      <ol className="mt-4 flex flex-col gap-1 border-l border-[var(--lh-line)] text-sm">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              className={`-ml-px block border-l-2 py-1.5 transition-colors ${i.level === 3 ? "pl-7" : "pl-4"} ${
                active === i.id ? "border-[var(--lh-brand)] text-[var(--lh-ink)]" : "border-transparent text-[var(--lh-muted)] hover:text-[var(--lh-ink)]"
              }`}
            >
              {i.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  const links = [
    { label: "Share on X", href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`, short: "X" },
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`, short: "in" },
    { label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`, short: "f" },
  ];
  return (
    <div className="flex items-center gap-2">
      <span className="mr-1 text-xs text-[var(--lh-muted)]">Share</span>
      {links.map((l) => (
        <a
          key={l.short}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={l.label}
          className="grid h-9 w-9 place-items-center rounded-full bg-[var(--lh-bg)] text-sm font-medium transition-colors hover:bg-[#0b0b10] hover:text-white"
        >
          {l.short}
        </a>
      ))}
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(url).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          });
        }}
        className="h-9 rounded-full bg-[var(--lh-bg)] px-3.5 text-xs transition-colors hover:bg-[#0b0b10] hover:text-white"
      >
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
