"use client";

/**
 * Light homepage, 2026-12-10 redesign branch. Layout and rhythm modelled on
 * a reference template the founder chose; all code, copy and visuals here
 * are original to Boost Web Digital.
 *
 * Honesty rule still applies: no invented reviews, ratings, client logos or
 * client counts. TESTIMONIALS stays empty until real ones exist, and the
 * section hides itself while it's empty. The dashboard is labelled as an
 * illustration.
 */

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import "./lighter.css";
import { FAQS } from "./content";

const EASE = [0.22, 0.61, 0.36, 1] as const;

// ---------------------------------------------------------------------------
// Content — edit here
// ---------------------------------------------------------------------------

const SERVICES = [
  {
    title: "Performance Marketing",
    href: "/services/performance-marketing/",
    tag: "Ads that pay for themselves",
body: "We run Google and Meta ads and judge them by one thing: how many leads and sales they bring for the money you spend. Tracking is set up first, so you can see where every rupee or dollar goes.",
    icon: "chart",
  },
  {
    title: "SEO Services",
    href: "/services/seo/",
    tag: "Show up on Google",
body: "We help your website rank for the searches your buyers actually make. That means more of the right visitors every month, without paying for each click.",
    icon: "search",
  },
  {
    title: "Answer Engine Optimization (AEO)",
    href: "/services/answer-engine-optimization/",
    tag: "Be the answer Google shows",
body: "When someone asks Google a question, we work to make your business the answer it shows in AI Overviews, featured snippets and voice search.",
    icon: "bubble",
  },
  {
    title: "Generative Engine Optimization (GEO)",
    href: "/services/generative-engine-optimization/",
    tag: "Get recommended by AI",
body: "When buyers ask ChatGPT, Perplexity or Gemini who to choose, we work to make sure your name comes up. We check it every month, so you can see the change.",
    icon: "spark",
  },
  {
    title: "Technical SEO",
    href: "/services/technical-seo/",
    tag: "Fix what holds your site back",
body: "We fix the hidden problems that stop Google and AI tools from reading your site properly: slow pages, broken links, missing pages and setup errors.",
    icon: "gear",
  },
  {
    title: "Web Design & Marketing Automation",
    href: "/services/web-design/",
    tag: "Turn visitors into leads",
body: "A fast, clear website that turns visitors into enquiries, plus automatic follow-ups so no lead is forgotten.",
    icon: "layout",
  },
] as const;

const STATS = [
  { value: "0", suffix: "", label: "Long contracts. You stay because it works, not because you're locked in." },
  { value: "100", suffix: "%", label: "Yours. Your website, ad accounts and data always stay in your name." },
  { value: "0", suffix: "%", label: "Markup on ad spend. Your ad budget goes straight to Google or Meta." },
  { value: "1", suffix: "", label: "Simple report every month: what we did, what changed and what comes next." },
  { value: "8", suffix: "+", label: "Years of hands-on SEO and marketing behind every plan." },
];

const INDUSTRIES = ["E-commerce & D2C", "SaaS & Tech", "Education", "Healthcare", "Local Businesses", "Real Estate", "Professional Services", "Startups"];

const PROCESS = [
  {
    title: "We find where you're losing customers.",
    body: "We check your Google rankings, what AI tools say about you, your ads and your website. You get a short, clear list of what's holding you back and what to fix first.",
  },
  {
    title: "We fix the basics and build your plan.",
    body: "Tracking, site problems and missing pages get fixed first. That way, every rupee or dollar you spend after that works harder for you.",
  },
  {
    title: "We grow what works and show you the results.",
    body: "Every month we create content, earn mentions, run and improve your ads, and send one simple report on leads, sales and what's next. You always know where your money is going.",
  },
];

// Placeholder pricing — confirm before merging to main.
const PLANS = [
  {
    name: "Starter",
    monthly: 599,
    blurb: "For new brands that need search foundations in place.",
    items: ["SEO audit & technical fixes", "Keyword & content plan", "Google Business Profile setup", "Monthly report"],
  },
  {
    name: "Growth",
    monthly: 1499,
    blurb: "For businesses ready to grow organic and paid together.",
    items: ["Everything in Starter", "Monthly SEO content", "AEO / GEO optimisation", "One ad platform managed"],
  },
  {
    name: "Scale",
    monthly: 2999,
    blurb: "For brands pushing hard on every search surface.",
    items: ["Everything in Growth", "Google + Meta Ads", "Link & mention building", "Fortnightly strategy call"],
  },
  {
    name: "Custom",
    monthly: null,
    blurb: "For larger teams with multiple sites or markets.",
    items: ["Multi-site strategy", "Custom reporting", "Automation builds", "Priority support"],
  },
];

// Add real testimonials only. The section stays hidden while this is empty.
const TESTIMONIALS: Array<{ quote: string; name: string; role: string }> = [];

const NAV = [
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Work", href: "/work/" },
  { label: "Blog", href: "/blogs/" },
  { label: "Contact", href: "/contact/" },
];

// ---------------------------------------------------------------------------
// Motion helpers
// ---------------------------------------------------------------------------

function FadeUp({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

function ScrollWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block whitespace-pre">
      {word}{" "}
    </motion.span>
  );
}

/** Words brighten one by one as the block scrolls through the viewport. */
function ScrollText({ text, className, as = "p" }: { text: string; className?: string; as?: "p" | "h2" }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  const children = words.map((w, i) => (
    <ScrollWord key={`${w}-${i}`} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
  ));
  return (
    as === "h2" ? (
      <h2 ref={ref as React.RefObject<HTMLHeadingElement>} className={className}>
        {children}
      </h2>
    ) : (
      <p ref={ref as React.RefObject<HTMLParagraphElement>} className={className}>
        {children}
      </p>
    )
  );
}

/**
 * Letter-by-letter "roll" on hover: each character slides up and a copy slides
 * in from below, staggered. Triggered by hovering any ancestor with
 * .lh-roll-host, .lh-btn-dark or .lh-btn-light (see lighter.css). Screen
 * readers and crawlers get the plain text once via .sr-only.
 */
function Roll({ children }: { children: string }) {
  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden className="lh-roll">
        {Array.from(children).map((c, i) => (
          <span key={i} className="lh-ch" data-c={c} style={{ "--i": i } as React.CSSProperties}>
            {c}
          </span>
        ))}
      </span>
    </>
  );
}

function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {name === "chart" && <path {...common} d="M4 19V9m6 10V5m6 14v-7m4 7H3" />}
      {name === "search" && (
        <>
          <circle {...common} cx="11" cy="11" r="6" />
          <path {...common} d="m20 20-4.2-4.2" />
        </>
      )}
      {name === "bubble" && <path {...common} d="M5 5h14v10H9l-4 4V5z" />}
      {name === "spark" && <path {...common} d="M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5m7 7L18 18M6 18l2.5-2.5m7-7L18 6" />}
      {name === "gear" && (
        <>
          <circle {...common} cx="12" cy="12" r="3" />
          <path {...common} d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" />
        </>
      )}
      {name === "layout" && (
        <>
          <rect {...common} x="3" y="4" width="18" height="16" rx="2" />
          <path {...common} d="M3 9h18M9 9v11" />
        </>
      )}
      {name === "arrow" && <path {...common} d="M7 17 17 7M8 7h9v9" />}
      {name === "plus" && <path {...common} d="M12 5v14M5 12h14" />}
      {name === "check" && <path {...common} d="m5 12 4.5 4.5L19 7" />}
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------

/** Full lockup. logo-light.svg = blue icon + black wordmark (light backgrounds). */
function Logo({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Boost Web Digital home" className="flex items-center">
      <Image src="/logo/logo-light.svg" alt="Boost Web Digital" width={973} height={330} unoptimized priority className={className} />
    </Link>
  );
}

const MARK_PATH =
  "M26.92,42.18v54.1s35.65,54.15,35.65,54.15h103.14s-17.81-27.06-17.81-27.06H62.8v-13.54h64.88c1.11,0,2.14.56,2.75,1.48l7.8,9.55v-12.17s-17.07-25.92-17.07-25.92H45.21v-13.54h55.75c1.11,0,2.14.56,2.75,1.48l7.71,9.41v-12.16s-16.98-25.79-16.98-25.79H26.92Z";

/** Icon only. "brand" = blue tile + white E; "inverse" = white tile + blue E. */
function BrandMark({ variant = "brand", className = "h-12 w-12" }: { variant?: "brand" | "inverse"; className?: string }) {
  const tile = variant === "brand" ? "#2221ee" : "#ffffff";
  const glyph = variant === "brand" ? "#ffffff" : "#2221ee";
  return (
    <svg viewBox="0 0 192.62 192.62" className={className} aria-hidden>
      <rect width="192.62" height="192.62" rx="22" fill={tile} />
      <path d={MARK_PATH} fill={glyph} />
    </svg>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between rounded-full px-2 py-1">
        <div className="rounded-full bg-white/90 px-3 py-1 shadow-[0_0_0_1px_rgba(11,11,16,0.05),0_6px_20px_rgba(11,11,16,0.06)] backdrop-blur">
          <Logo className="h-9 w-auto" />
        </div>
        <nav className="hidden rounded-full bg-white px-2 py-1.5 shadow-[0_0_0_1px_rgba(11,11,16,0.05),0_6px_20px_rgba(11,11,16,0.06)] md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="lh-roll-host rounded-full px-4 py-1.5 text-sm text-[var(--lh-ink)] transition-colors hover:bg-[var(--lh-bg)]">
              <Roll>{n.label}</Roll>
            </Link>
          ))}
        </nav>
        <Link href="/contact/" className="lh-btn-dark hidden md:inline-flex">
          <Roll>Start a Project</Roll>
        </Link>
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-full bg-white shadow md:hidden"
        >
          <span className="block h-0.5 w-4 bg-[var(--lh-ink)] shadow-[0_5px_0_var(--lh-ink),0_-5px_0_var(--lh-ink)]" />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-auto mt-2 flex max-w-[1200px] flex-col gap-1 rounded-3xl bg-white p-3 shadow-lg md:hidden"
          >
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-base">
                {n.label}
              </Link>
            ))}
            <Link href="/contact/" className="lh-btn-dark mt-1">
              <Roll>Start a Project</Roll>
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

const HERO_CHIPS = ["Google", "ChatGPT", "Perplexity", "Meta Ads"];

function HeroChip() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % HERO_CHIPS.length), 2200);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <span className="relative mx-3 inline-flex h-[1.3em] w-[4.4em] -translate-y-[0.05em] items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(135deg,#c7d2ff,#ffffff,#a7f0f7)] align-middle shadow-[inset_0_0_0_1px_rgba(11,11,16,0.08),0_10px_30px_rgba(43,70,224,0.25)]">
      <AnimatePresence mode="wait">
        <motion.span
          key={HERO_CHIPS[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="text-[0.5em] font-semibold tracking-normal text-[var(--lh-brand)]"
        >
          {HERO_CHIPS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Hero() {
  return (
    <section className="lh-card lh-dots mx-auto max-w-[1200px] px-6 pb-20 pt-16 text-center sm:pt-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: EASE }}
        className="relative mx-auto mb-7 w-fit"
      >
        <span aria-hidden className="lh-ripple pointer-events-none absolute -inset-10 rounded-full border border-[#2221ee]/15" />
        <span aria-hidden className="lh-ripple pointer-events-none absolute -inset-10 rounded-full border border-[#2221ee]/15 [animation-delay:2s]" />
        <BrandMark className="relative h-14 w-14 drop-shadow-[0_12px_24px_rgba(34,33,238,0.35)]" />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
        <span className="lh-pill">SEO · AI Search · Google &amp; Meta Ads</span>
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1, ease: EASE, delay: 0.1 }}
        className="mx-auto mt-8 max-w-5xl text-[3rem] font-normal leading-[0.98] tracking-[-0.045em] sm:text-[5rem] lg:text-[6.4rem]"
      >
        <span className="lh-gradient-text">Turn searches into</span>
          <br />
          <span className="lh-gradient-text">paying customers</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        className="mt-6 text-[1.6rem] tracking-[-0.03em] text-[var(--lh-ink)] sm:text-[2.4rem]"
      >
        Get found on
        <HeroChip />
        and chosen.
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
        className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-[var(--lh-muted)] sm:text-lg"
      >
        Boost Web Digital is an SEO and performance marketing agency. We help your business show up when people search on
          Google, ask ChatGPT or scroll Instagram, then turn those visits into calls, leads and sales. One small team, one clear
          plan and one simple report every month.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.42 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-3"
      >
        <Link href="/services/" className="lh-btn-light">
          <Roll>See What We Do</Roll>
        </Link>
        <Link href="/contact/" className="lh-btn-dark">
          <Roll>Get a Free Growth Audit</Roll>
        </Link>
      </motion.div>
    </section>
  );
}

const CHART_PATH = "M0,150 C40,140 60,90 100,95 C140,100 150,130 190,125 C230,120 250,60 300,55 C340,50 360,70 400,40 C430,20 450,25 480,10";

function Dashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, 0]);

  return (
    <section ref={ref} className="lh-gradient relative mx-auto mt-4 max-w-[1200px] overflow-hidden rounded-[32px] px-4 pt-10 sm:px-12 sm:pt-16">
      <div aria-hidden className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:18px_18px]" />
      <motion.div style={{ scale, y }} className="relative mx-auto max-w-[900px]">
        <div aria-hidden className="mx-auto h-6 w-[88%] rounded-t-3xl bg-white/40" />
        <div aria-hidden className="mx-auto h-6 w-[94%] rounded-t-3xl bg-white/60" />
        <div className="grid grid-cols-1 gap-3 rounded-t-3xl bg-[#f6f7fb] p-3 shadow-2xl sm:grid-cols-[170px_1fr]">
          <aside className="hidden flex-col gap-1 rounded-2xl bg-[#0b0b10] p-4 text-sm text-white/70 sm:flex">
            <Image src="/logo/logo-dark.svg" alt="" width={973} height={330} unoptimized className="mb-4 h-8 w-auto self-start" />
            {["Overview", "Rankings", "AI Citations", "Campaigns", "Reports"].map((m, i) => (
              <span key={m} className={i === 0 ? "rounded-lg bg-white/10 px-3 py-2 text-white" : "px-3 py-2"}>
                {m}
              </span>
            ))}
          </aside>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between px-1">
              <div className="text-left">
                <p className="text-lg font-medium sm:text-xl">Growth Overview</p>
                <p className="text-xs text-[var(--lh-muted)]">Illustrative dashboard · sample data</p>
              </div>
              <span className="rounded-full bg-[#0b0b10] px-3 py-1.5 text-xs text-white">Monthly</span>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                { k: "Organic clicks", v: "48.2K", d: "+38%" },
                { k: "AI citations", v: "126", d: "+64%" },
                { k: "ROAS", v: "4.6x", d: "+1.2x" },
                { k: "Leads", v: "312", d: "+52%" },
              ].map((s) => (
                <div key={s.k} className="rounded-2xl bg-white p-3 text-left">
                  <p className="text-[11px] text-[var(--lh-muted)]">{s.k}</p>
                  <p className="mt-1 text-lg font-medium">
                    {s.v} <span className="ml-1 rounded-md bg-[#d8f7ef] px-1.5 py-0.5 text-[10px] text-[#0c7a5c]">{s.d}</span>
                  </p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_200px]">
              <div className="rounded-2xl bg-white p-4 text-left">
                <p className="text-sm font-medium">Search visibility</p>
                <svg viewBox="0 0 480 170" className="mt-3 h-40 w-full" aria-hidden>
                  <defs>
                    <linearGradient id="lh-area" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#2b46e0" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#2b46e0" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {[40, 80, 120].map((l) => (
                    <line key={l} x1="0" x2="480" y1={l} y2={l} stroke="rgba(11,11,16,0.06)" />
                  ))}
                  <path d={`${CHART_PATH} L480,170 L0,170 Z`} fill="url(#lh-area)" />
                  <motion.path
                    d={CHART_PATH}
                    fill="none"
                    stroke="#2b46e0"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: reduce ? 1 : 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.8, ease: EASE }}
                  />
                </svg>
              </div>
              <div className="flex flex-col gap-3">
                <div className="lh-gradient rounded-2xl p-4 text-left text-white">
                  <p className="text-xs opacity-80">AI answer share</p>
                  <p className="mt-6 text-base font-medium leading-snug">ChatGPT · Gemini · Perplexity · AI Overviews</p>
                </div>
                <div className="rounded-2xl bg-white p-4 text-left">
                  <p className="text-xs text-[var(--lh-muted)]">Cost per lead</p>
                  <p className="mt-1 text-xl font-medium">−31%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function About() {
  return (
    <section className="lh-card lh-dots mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-16 sm:py-24">
      <FadeUp>
        <span className="lh-pill">Sound familiar?</span>
      </FadeUp>
      <div className="mt-8 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <ScrollText
            as="h2"
            text="Your customers are searching for what you sell right now. If they can't find you, they find your competitor."
            className="text-[2.1rem] font-normal leading-[1.08] tracking-[-0.035em] sm:text-[3.2rem]"
          />
          <FadeUp className="mt-12 max-w-md" delay={0.1}>
            <h3 className="text-xl tracking-tight">Most businesses lose customers in three places</h3>
            <p className="mt-3 text-[var(--lh-muted)]">
              They don&apos;t show up on Google. AI tools like ChatGPT recommend someone else. And the ad budget brings clicks,
              not customers. On top of that, many agencies send reports nobody understands. We fix all three in one plan, and
              explain every step in plain English.
            </p>
          </FadeUp>
        </div>
        <FadeUp className="relative mx-auto w-full max-w-sm" delay={0.15}>
          <div className="lh-gradient relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[28px] p-7 text-white">
            <div aria-hidden className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:18px_18px]" />
            <BrandMark variant="inverse" className="relative h-12 w-12" />
            <ul className="relative flex flex-col gap-3">
              {[
                { k: "Found", v: "when people search on Google" },
                { k: "Recommended", v: "by ChatGPT, Gemini & Perplexity" },
                { k: "Chosen", v: "through ads that bring real sales" },
              ].map((row) => (
                <li key={row.k} className="rounded-2xl bg-white/15 px-4 py-3 backdrop-blur">
                  <p className="text-lg font-medium">{row.k}</p>
                  <p className="text-sm text-white/80">{row.v}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="absolute -left-6 top-28 rounded-2xl bg-white px-4 py-3 shadow-[0_12px_32px_rgba(11,11,16,0.12)]">
            <p className="text-2xl font-medium">8+ yrs</p>
            <p className="text-xs text-[var(--lh-muted)]">in SEO &amp; marketing</p>
          </div>
          <div className="absolute -right-4 top-8 rounded-2xl bg-white px-4 py-3 shadow-[0_12px_32px_rgba(11,11,16,0.12)]">
            <p className="text-sm font-medium">Founder-led</p>
            <p className="text-xs text-[var(--lh-muted)]">You talk to the person doing the work</p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

const MARQUEE = ["Performance Marketing", "SEO", "AEO", "GEO", "Technical SEO", "Google Ads", "Meta Ads", "AI Search Visibility"];

function Marquee() {
  const row = (hidden?: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {MARQUEE.map((m) => (
        <span key={m} className="flex items-center whitespace-nowrap px-8 text-[3rem] font-normal tracking-[-0.04em] text-[#9a9aa4] sm:text-[4.5rem]">
          {m}
          <span className="ml-16 inline-block h-2.5 w-2.5 rounded-full bg-[#9a9aa4]" />
        </span>
      ))}
    </div>
  );
  return (
    <section className="lh-card mx-auto mt-4 max-w-[1200px] py-8">
      <div className="lh-marquee">
        {row()}
        {row(true)}
      </div>
    </section>
  );
}

function Stats() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % STATS.length), 4000);
    return () => clearInterval(t);
  }, [reduce, i]);
  const s = STATS[i];
  return (
    <section className="mx-auto mt-4 grid max-w-[1200px] gap-4 md:grid-cols-2">
      <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[32px] bg-[linear-gradient(160deg,#03030a_0%,#0a1172_45%,#2b46e0_75%,#8fe9f4_100%)] p-8 text-white sm:p-10">
        <h2 className="max-w-[16rem] text-white/60">What you get when you work with us</h2>
        <AnimatePresence mode="wait">
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <p className="text-[6rem] font-light leading-none tracking-[-0.05em] sm:text-[8rem]">
              {s.value}
              <span className="text-white/60">{s.suffix}</span>
            </p>
            <p className="mt-4 max-w-sm text-lg text-white/85">{s.label}</p>
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center gap-4">
          <div className="h-0.5 flex-1 overflow-hidden rounded bg-white/20">
            <motion.div key={i} className="h-full bg-white" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: reduce ? 0 : 4, ease: "linear" }} />
          </div>
          <button type="button" aria-label="Previous" onClick={() => setI((v) => (v - 1 + STATS.length) % STATS.length)} className="text-white/70 hover:text-white">
            ‹
          </button>
          <button type="button" aria-label="Next" onClick={() => setI((v) => (v + 1) % STATS.length)} className="text-white/70 hover:text-white">
            ›
          </button>
        </div>
      </div>
      <div className="lh-card lh-dots flex min-h-[420px] flex-col justify-between p-8 sm:p-10">
        <p className="text-[var(--lh-muted)]">Free growth audit</p>
        <div>
          <h2 className="text-[2.2rem] leading-[1.05] tracking-[-0.035em] sm:text-[2.8rem]">Does ChatGPT recommend your brand?</h2>
          <p className="mt-4 max-w-sm text-[var(--lh-muted)]">
            Get a free audit. We&apos;ll show you where you rank on Google, whether ChatGPT, Perplexity and Gemini mention you,
            and which competitors they recommend instead.
          </p>
        </div>
        <Link href="/contact/" className="lh-btn-dark self-start">
          <Roll>Get my free audit</Roll>
        </Link>
      </div>
    </section>
  );
}

const SERVICE_TABS = ["Get found", "Get recommended", "Get customers"] as const;

function Services() {
  return (
    <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12 sm:py-24">
      <FadeUp className="text-center">
        <span className="lh-pill">What we do</span>
        <h2 className="mx-auto mt-6 max-w-3xl text-[2.4rem] font-normal leading-[1.05] tracking-[-0.04em] sm:text-[3.6rem]">
          Everything you need to get found and chosen
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-[var(--lh-muted)]">
          Google search, AI answers and paid ads, handled by one team. Start with one service, or combine them into one growth
          plan. Not sure where to start? The free audit will tell you.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          {SERVICE_TABS.map((t) => (
            <span key={t} className="rounded-lg bg-[var(--lh-bg)] px-3 py-1.5 text-xs text-[var(--lh-muted)]">
              {t}
            </span>
          ))}
        </div>
      </FadeUp>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <FadeUp key={s.title} delay={(i % 3) * 0.08}>
            <Link
              href={s.href}
              className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-[var(--lh-bg)] p-7 transition-colors duration-500 hover:bg-[#0b0b10] hover:text-white"
            >
              <div aria-hidden className="lh-gradient absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-70" />
              <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-white text-[var(--lh-brand)] shadow-sm">
                <Icon name={s.icon} />
              </span>
              <h3 className="relative mt-10 text-xl font-medium tracking-tight">{s.title}</h3>
              <p className="relative mt-1 text-sm text-[var(--lh-muted)] group-hover:text-white/60">{s.tag}</p>
              <p className="relative mt-4 flex-1 text-sm leading-relaxed text-[var(--lh-muted)] group-hover:text-white/75">{s.body}</p>
              <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
                Learn more <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section className="lh-card lh-dots mx-auto mt-4 max-w-[1200px] px-6 py-24 text-center sm:px-16 sm:py-32">
      <FadeUp>
        <span className="lh-pill">What success looks like</span>
      </FadeUp>
      <ScrollText
        text="Customers find you on Google, AI tools recommend you by name, your ads bring real sales, and you know exactly what your marketing money is doing."
        className="mx-auto mt-10 max-w-4xl text-[2.2rem] font-normal leading-[1.1] tracking-[-0.04em] sm:text-[3.6rem]"
      />
    </section>
  );
}

function Industries() {
  return (
    <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-16 sm:px-12">
      <FadeUp className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <span className="lh-pill">Industries</span>
          <h2 className="mt-5 max-w-md text-[2rem] leading-[1.05] tracking-[-0.035em] sm:text-[2.6rem]">Built for growing businesses like yours.</h2>
        </div>
        <div className="flex max-w-xl flex-wrap gap-2">
          {INDUSTRIES.map((ind) => (
            <span key={ind} className="rounded-full bg-[var(--lh-bg)] px-4 py-2 text-sm">
              {ind}
            </span>
          ))}
        </div>
      </FadeUp>
    </section>
  );
}

function Founder() {
  return (
    <section className="relative mx-auto mt-4 max-w-[1200px] overflow-hidden rounded-[32px] bg-[#0b0b10] px-6 py-20 text-white sm:px-16 sm:py-24">
      <div aria-hidden className="lh-gradient absolute -bottom-40 -right-40 h-96 w-96 rounded-full opacity-50 blur-3xl" />
      <FadeUp className="relative max-w-3xl">
        <p className="text-sm text-white/50">Our Founder</p>
        <blockquote className="mt-6 text-[1.9rem] leading-[1.15] tracking-[-0.03em] sm:text-[2.8rem]">
          &ldquo;Business owners deserve to know what their marketing money is doing. We do the work, explain it simply, and
          measure it in customers, not clicks.&rdquo;
        </blockquote>
        <div className="mt-10 flex items-center gap-4">
          <BrandMark className="h-12 w-12" />
          <div>
            <p className="font-medium">Ritik Malhotra</p>
            <p className="text-sm text-white/50">Founder, Boost Web Digital</p>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}

function Process() {
  return (
    <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="lh-pill">How it works</span>
          <h2 className="mt-6 text-[2.6rem] font-normal leading-[1.02] tracking-[-0.045em] sm:text-[4rem]">
            Three simple
            <br />
            <span className="text-[#9a9aa4]">steps to</span>
            <br />
            growth.
          </h2>
        </div>
        <div className="flex flex-col gap-4">
          {PROCESS.map((p, i) => (
            <FadeUp key={p.title}>
              <div className="rounded-[24px] bg-[var(--lh-bg)] p-7 sm:p-9">
                <span className="text-sm text-[var(--lh-muted)]">Step 0{i + 1}</span>
                <h3 className="mt-4 text-2xl font-medium tracking-tight">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-[var(--lh-muted)]">{p.body}</p>
                <Link href="/contact/" className="lh-btn-dark mt-7">
                  <Roll>Start With a Free Audit</Roll>
                </Link>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <section id="pricing" className="lh-card lh-dots mx-auto mt-4 max-w-[1200px] scroll-mt-24 px-6 py-20 sm:px-12 sm:py-24">
      <FadeUp className="text-center">
        <span className="lh-pill">Pricing Plans</span>
        <h2 className="mx-auto mt-6 max-w-2xl text-[2.4rem] leading-[1.05] tracking-[-0.04em] sm:text-[3.4rem]">Simple monthly plans</h2>
        <p className="mx-auto mt-4 max-w-lg text-[var(--lh-muted)]">Pick the plan that fits where your business is today. No long contracts, no setup fee, and your ad budget goes straight to Google or Meta, never marked up.</p>
        <div className="mt-8 inline-flex items-center gap-1 rounded-full bg-white p-1 shadow-[0_0_0_1px_rgba(11,11,16,0.08)]">
          {[false, true].map((y) => (
            <button
              key={String(y)}
              type="button"
              onClick={() => setYearly(y)}
              className={`rounded-full px-5 py-2 text-sm transition-colors ${yearly === y ? "bg-[#0b0b10] text-white" : "text-[var(--lh-muted)]"}`}
            >
              {y ? "Yearly −15%" : "Monthly"}
            </button>
          ))}
        </div>
      </FadeUp>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((p, i) => {
          const featured = i === 1;
          const price = p.monthly === null ? null : yearly ? Math.round(p.monthly * 0.85) : p.monthly;
          return (
            <FadeUp key={p.name} delay={i * 0.06}>
              <div className={`flex h-full flex-col rounded-[24px] p-7 ${featured ? "lh-gradient text-white" : "bg-white shadow-[0_0_0_1px_rgba(11,11,16,0.06)]"}`}>
                <p className={`text-sm ${featured ? "text-white/80" : "text-[var(--lh-muted)]"}`}>{p.name}</p>
                <p className="mt-4 text-4xl font-medium tracking-tight">
                  {price === null ? "Custom" : `$${price.toLocaleString("en-US")}`}
                  <span className={`ml-1 text-sm font-normal ${featured ? "text-white/70" : "text-[var(--lh-muted)]"}`}>/ month</span>
                </p>
                <p className={`mt-3 text-sm ${featured ? "text-white/85" : "text-[var(--lh-muted)]"}`}>{p.blurb}</p>
                <ul className="mt-6 flex flex-1 flex-col gap-2.5 text-sm">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-center gap-2">
                      <Icon name="check" className="h-4 w-4 shrink-0" />
                      {it}
                    </li>
                  ))}
                </ul>
                <Link href="/contact/" className={`${featured ? "lh-btn-light" : "lh-btn-dark"} mt-8`}>
                  <Roll>Start a Project</Roll>
                </Link>
              </div>
            </FadeUp>
          );
        })}
      </div>
    </section>
  );
}

function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;
  return (
    <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12">
      <FadeUp>
        <span className="lh-pill">Testimonials</span>
        <h2 className="mt-6 text-[2.4rem] leading-[1.05] tracking-[-0.04em] sm:text-[3.4rem]">Loved by our clients</h2>
      </FadeUp>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <FadeUp key={t.name} delay={i * 0.08}>
            <figure className="h-full rounded-[24px] bg-[var(--lh-bg)] p-7">
              <span className="text-sm text-[var(--lh-muted)]">0{i + 1}</span>
              <blockquote className="mt-4 leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-medium">{t.name}</span>
                <span className="block text-[var(--lh-muted)]">{t.role}</span>
              </figcaption>
            </figure>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <FadeUp>
          <span className="lh-pill">FAQs</span>
          <h2 className="mt-6 text-[2.6rem] leading-[1.02] tracking-[-0.045em] sm:text-[3.6rem]">
            Frequently
            <br />
            <span className="text-[#9a9aa4]">asked</span> questions
          </h2>
          <p className="mt-5 max-w-xs text-[var(--lh-muted)]">Still have questions? Ask us directly.</p>
          <Link href="/contact/" className="lh-btn-dark mt-7">
            <Roll>Contact Us</Roll>
          </Link>
        </FadeUp>
        <div className="flex flex-col gap-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="rounded-[20px] bg-[var(--lh-bg)]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-lg tracking-tight"
                  >
                    {f.q}
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }} className="shrink-0">
                      <Icon name="plus" />
                    </motion.span>
                  </button>
                </h3>
                <motion.div initial={false} animate={{ height: isOpen ? "auto" : 0 }} transition={{ duration: 0.4, ease: EASE }} className="overflow-hidden">
                  <p className="px-6 pb-6 leading-relaxed text-[var(--lh-muted)]">{f.a}</p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="lh-gradient relative mx-auto mt-4 max-w-[1200px] overflow-hidden rounded-[32px] px-6 py-24 text-center text-white sm:py-32">
      <div aria-hidden className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:18px_18px]" />
      <FadeUp className="relative">
        <BrandMark variant="inverse" className="mx-auto mb-6 h-14 w-14 drop-shadow-[0_12px_30px_rgba(10,17,114,0.45)]" />
        <span className="inline-flex rounded-[10px] bg-white/15 px-3 py-1.5 text-sm backdrop-blur">Get Started</span>
        <h2 className="mx-auto mt-8 max-w-4xl text-[3rem] font-normal leading-[0.98] tracking-[-0.045em] sm:text-[5.5rem]">
          Ready to get more customers from search?
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-white/80">
          Book a free growth audit. We&apos;ll show you where you&apos;re losing customers today and the simplest way to win them
          back. No pressure, no jargon.
        </p>
        <Link href="/contact/" className="lh-btn-light mt-10">
          <Roll>Get My Free Audit</Roll>
        </Link>
      </FadeUp>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto max-w-[1200px] px-6 pb-10 pt-20">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo className="-ml-3 h-14 w-auto" />
          <p className="mt-4 max-w-xs text-sm text-[var(--lh-muted)]">Boost Web Digital helps growing businesses get found on Google, recommended by AI and chosen through ads, with one team, one plan and one simple monthly report.</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--lh-muted)]">Work inquiries</p>
          <a href="mailto:ritik@boostwebdigital.com" className="lh-roll-host mt-4 block text-sm hover:text-[var(--lh-brand)]">
            <Roll>ritik@boostwebdigital.com</Roll>
          </a>
          <Link href="/contact/" className="lh-roll-host mt-2 block text-sm hover:text-[var(--lh-brand)]">
            <Roll>Book a call</Roll>
          </Link>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--lh-muted)]">Navigation</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {[{ label: "Home", href: "/" }, ...NAV].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="lh-roll-host hover:text-[var(--lh-brand)]">
                  <Roll>{n.label}</Roll>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--lh-muted)]">Legal</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {[{ label: "Privacy Policy", href: "/privacy/" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="lh-roll-host hover:text-[var(--lh-brand)]">
                  <Roll>{n.label}</Roll>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[var(--lh-line)] pt-6 text-xs text-[var(--lh-muted)] sm:flex-row">
        <p>© {new Date().getFullYear()} Boost Web Digital. All rights reserved.</p>
        <a href="#top" className="hover:text-[var(--lh-ink)]">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

export function LighterHome() {
  return (
    <div id="top" className="lh-root font-sans">
      <Nav />
      <main className="px-3 pt-4 sm:px-4">
        <Hero />
        <Dashboard />
        <About />
        <Marquee />
        <Services />
        <Stats />
        <Process />
        <Mission />
        <Industries />
        <Founder />
        <Pricing />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
