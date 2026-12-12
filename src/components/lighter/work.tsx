"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrandMark, EASE, FadeUp, Icon } from "./ui";

/**
 * Work page body (2026-12-13), laid out after the Ask Phill homepage:
 * dark hero with a fanned card stack, logo strip, tinted stats section with
 * a two-tone headline, stacked client cards, dark services accordion,
 * scattered "trusted by" cards and a dark FAQ.
 *
 * Honesty rule: real clients only, with the work we actually did for them.
 * "Your brand" cards are clearly labelled open slots, not invented brands,
 * and results are only added once a client approves them.
 * To add a client: drop the logo in /public/clients/ and add an entry below.
 */

type Project = {
  slug: string;
  client: string;
  short: string;
  subtitle: string;
  logo: string;
  color: string; // card background
  ink: string; // name + chip colour on the card
  tile: string; // background behind the logo
  fit: "contain" | "cover";
  position?: string;
  services: string[];
};

const PROJECTS: Project[] = [
  {
    slug: "kaja",
    client: "Kaja",
    short: "Kaja",
    subtitle: "Hair studio · Website, SEO, AI search, ads and social",
    logo: "/clients/kaja%20Hair%20Logo.jpg",
    color: "#14244f",
    ink: "#d9b56a",
    tile: "#132552",
    fit: "cover",
    services: ["Website design", "SEO · AEO · GEO", "Google & Meta Ads", "Social & content"],
  },
  {
    slug: "tweedle",
    client: "Tweedle",
    short: "Tweedle",
    subtitle: "Shopify store · Design, SEO blog and ads",
    logo: "/clients/images%201.png",
    color: "#f2e2c4",
    ink: "#946c32",
    tile: "#ffffff",
    fit: "contain",
    services: ["Shopify design", "SEO & blog content", "Meta Ads", "Google Ads"],
  },
  {
    slug: "navigate",
    client: "Navigate Visa Consultant",
    short: "Navigate",
    subtitle: "Visa consultancy · Website, SEO and AI search",
    logo: "/clients/Navigate%20Visa%20Consultant%20logo.jpg",
    color: "#c8202f",
    ink: "#ffc4ca",
    tile: "#ffffff",
    fit: "cover",
    position: "center 38%",
    services: ["Website design", "SEO · AEO · GEO"],
  },
  {
    slug: "canbridge",
    client: "Canbridge",
    short: "Canbridge",
    subtitle: "Immigration & education · Website and social",
    logo: "/clients/images%205.jpg",
    color: "#7d1a2e",
    ink: "#f6cbd3",
    tile: "#ffffff",
    fit: "contain",
    services: ["Website design", "Social & content"],
  },
];

const P = (s: string) => PROJECTS.find((p) => p.slug === s)!;

function Logo({ p, sizes, pad = "p-4" }: { p: Project; sizes: string; pad?: string }) {
  return (
    <Image
      src={p.logo}
      alt={`${p.client} logo`}
      fill
      unoptimized
      sizes={sizes}
      className={p.fit === "contain" ? `object-contain ${pad}` : "object-cover"}
      style={p.position ? { objectPosition: p.position } : undefined}
    />
  );
}

function InkChips({ p, max = 1 }: { p: Project; max?: number }) {
  const extra = p.services.length - max;
  return (
    <div className="flex flex-wrap gap-1.5">
      {p.services.slice(0, max).map((s) => (
        <span key={s} className="rounded-full px-2.5 py-1 text-[11px] font-semibold" style={{ background: p.ink, color: p.color }}>
          {s}
        </span>
      ))}
      {extra > 0 && (
        <span className="rounded-full px-2 py-1 text-[11px] font-semibold" style={{ background: p.ink, color: p.color }}>
          +{extra}
        </span>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 1. Dark hero with a fanned stack of client cards
// ---------------------------------------------------------------------------

const FAN = [
  { slug: "canbridge", rot: -16, x: -170, y: 34 },
  { slug: "navigate", rot: -7, x: -70, y: 10 },
  { slug: "tweedle", rot: 9, x: 90, y: 16 },
  { slug: "kaja", rot: 0, x: 0, y: 0 },
];

function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[32px] bg-[#0b0b10] px-6 pb-20 pt-20 text-center text-white sm:pb-28 sm:pt-28">
      <motion.h1
        initial={reduce ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE }}
        className="relative z-0 text-[3.6rem] font-semibold leading-[0.92] tracking-[-0.06em] sm:text-[6.5rem] lg:text-[9rem]"
      >
        Work that grows
      </motion.h1>
      <div className="relative z-10 mx-auto -mt-6 h-[250px] w-full max-w-[560px] sm:-mt-12 sm:h-[300px]">
        {FAN.map((f, i) => {
          const p = P(f.slug);
          return (
            <div key={f.slug} className="absolute left-1/2 top-0 w-[150px] -translate-x-1/2 sm:w-[190px]" style={{ zIndex: i }}>
              <motion.a
                href={`#client-${p.slug}`}
                aria-label={p.client}
                className="relative block aspect-[4/5] overflow-hidden rounded-[18px] shadow-[0_30px_60px_rgba(0,0,0,0.55)] ring-1 ring-white/10"
                style={{ background: p.tile }}
                initial={reduce ? false : { x: 0, rotate: 0, y: 40, opacity: 0 }}
                animate={{ x: f.x * 0.75, rotate: f.rot, y: f.y, opacity: 1 }}
                whileHover={reduce ? undefined : { y: f.y - 14, rotate: f.rot * 0.6 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.25 + i * 0.08 }}
              >
                <Logo p={p} sizes="190px" />
              </motion.a>
            </div>
          );
        })}
      </div>
      <motion.p
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
        className="relative z-10 mx-auto mt-6 max-w-[22rem] text-base leading-relaxed text-white/80 sm:text-lg"
      >
        Websites, search, ads and content for growing businesses. Here&apos;s some of the work.
      </motion.p>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 2. Logo strip
// ---------------------------------------------------------------------------

function LogoStrip() {
  const row = (hidden?: boolean) => (
    <div className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={hidden}>
      {[...PROJECTS, ...PROJECTS].map((p, i) => (
        <div key={`${p.slug}-${i}`} className="relative h-16 w-40 shrink-0 overflow-hidden rounded-xl" style={{ background: p.tile }}>
          <Logo p={p} sizes="160px" pad="p-2.5" />
        </div>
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

// ---------------------------------------------------------------------------
// 3. Tinted section: floating stat cards + two-tone headline
// ---------------------------------------------------------------------------

const EXPERT = ["Websites", "SEO", "AI search", "Paid ads", "Content"];

function Expertise() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % EXPERT.length), 2200);
    return () => clearInterval(t);
  }, [reduce]);
  const bars = [[0.35, 0.6, 0.5, 1], [0.5, 0.4, 0.75, 0.9], [0.3, 0.55, 0.65, 1], [0.45, 0.7, 0.5, 0.95], [0.4, 0.5, 0.8, 1]][i];
  return (
    <section className="relative mx-auto mt-4 max-w-[1200px] overflow-hidden rounded-[32px] bg-[#dfe3fa] px-6 py-16 sm:px-12 sm:py-24">
      <div className="grid gap-6 md:grid-cols-2 md:items-start">
        <FadeUp className="md:mt-16 md:max-w-[440px]">
          <Link href="/services/" className="group block rounded-[20px] bg-white p-5 shadow-[0_24px_50px_rgba(22,39,198,0.14)]">
            <div className="flex items-center justify-between">
              <p className="font-semibold">Services we deliver</p>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#0b0b10] text-white transition-transform group-hover:rotate-45">
                <Icon name="arrow" className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-6 text-[4rem] font-semibold leading-none tracking-[-0.05em]">8</p>
          </Link>
        </FadeUp>
        <FadeUp delay={0.1} className="md:ml-auto md:w-[320px]">
          <div className="rounded-[20px] bg-white p-4 shadow-[0_24px_50px_rgba(22,39,198,0.14)]">
            <p className="text-xs font-medium">We are experts in</p>
            <AnimatePresence mode="wait">
              <motion.p
                key={EXPERT[i]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="mt-1 text-[1.6rem] font-semibold tracking-[-0.03em]"
              >
                {EXPERT[i]}
              </motion.p>
            </AnimatePresence>
            <div className="mt-4 flex h-40 items-end gap-2" aria-hidden>
              {bars.map((b, j) => (
                <motion.div
                  key={j}
                  className={`flex-1 rounded-lg ${j === 3 ? "lh-gradient" : "bg-[#dfe3fa]"}`}
                  animate={{ height: `${b * 100}%` }}
                  transition={{ duration: 0.6, ease: EASE }}
                />
              ))}
            </div>
          </div>
        </FadeUp>
      </div>

      <FadeUp className="mt-16 text-center sm:mt-20">
        <h2 className="text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.05em] sm:text-[4.2rem]">
          <span className="text-white">Websites, search and ads</span>
          <br />
          built to bring customers
        </h2>
      </FadeUp>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <FadeUp className="md:max-w-[340px]">
          <Link href="/contact/" className="group relative flex aspect-square flex-col justify-between overflow-hidden rounded-[22px] bg-[#0b0b10] p-6 text-white">
            <div aria-hidden className="lh-gradient absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-70 blur-2xl" />
            <p className="relative text-[1.8rem] font-semibold leading-[1.05] tracking-[-0.03em]">Free growth audit</p>
            <span className="relative inline-flex items-center gap-2 text-sm">
              See where you&apos;re losing customers <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </FadeUp>
        <FadeUp delay={0.1} className="md:ml-auto md:mt-16 md:w-[340px]">
          <div className="lh-gradient relative flex aspect-square flex-col justify-between overflow-hidden rounded-[22px] p-6 text-white">
            <BrandMark variant="inverse" className="h-10 w-10" />
            <div>
              <p className="text-sm text-white/80">Your next</p>
              <p className="text-[1.8rem] font-semibold leading-[1.05] tracking-[-0.03em]">Growth partner</p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 4. Clients: text left, stacked colour cards right
// ---------------------------------------------------------------------------

function StackCard({ p, last }: { p: Project; last: boolean }) {
  return (
    <div
      id={`client-${p.slug}`}
      className={`relative flex scroll-mt-28 gap-4 rounded-[22px] p-3 shadow-[0_-10px_30px_rgba(11,11,16,0.12)] transition-transform duration-500 hover:-translate-y-3 ${last ? "" : "-mb-[150px] sm:-mb-[170px]"}`}
      style={{ background: p.color }}
    >
      <div className="relative h-[200px] w-[42%] shrink-0 overflow-hidden rounded-[14px] sm:h-[230px]" style={{ background: p.tile }}>
        <Logo p={p} sizes="260px" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
        <div>
          <p className="text-[2rem] font-semibold leading-[0.95] tracking-[-0.045em] sm:text-[2.8rem]" style={{ color: p.ink }}>
            {p.short}
          </p>
          <p className="mt-2 text-xs font-medium opacity-80" style={{ color: p.ink }}>
            {p.subtitle}
          </p>
        </div>
        <InkChips p={p} max={2} />
      </div>
    </div>
  );
}

function Clients() {
  const order = ["canbridge", "navigate", "tweedle", "kaja"].map(P);
  return (
    <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-16 sm:px-12 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <FadeUp>
          <h2 className="text-[3.4rem] font-semibold leading-none tracking-[-0.055em] sm:text-[4.8rem]">
            Clients<sup className="ml-1 align-super text-[1.2rem] font-medium text-[#9a9aa4] sm:text-[1.6rem]">{PROJECTS.length}</sup>
          </h2>
          <p className="mt-6 max-w-sm text-[var(--lh-muted)]">
            We help growing businesses get found and chosen. From a Shopify store to a visa consultancy and a hair studio, each client
            gets one team for the website, search, ads and content they need.
          </p>
          <a href="#trusted" className="mt-7 inline-flex rounded-full bg-[#dfe3fa] px-4 py-2 text-sm font-semibold text-[#0b0b10] hover:bg-[#cfd5f7]">
            See all work
          </a>
        </FadeUp>
        <FadeUp delay={0.1}>
          <div className="flex flex-col">
            {order.map((p, i) => (
              <StackCard key={p.slug} p={p} last={i === order.length - 1} />
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 5. Dark services accordion (what we did, and for whom)
// ---------------------------------------------------------------------------

const SERVICE_GROUPS = [
  {
    title: "Website design",
    href: "/services/web-design/",
    body: "Fast, clear websites and Shopify stores that turn visitors into enquiries and orders, with SEO built in from day one.",
    chips: ["UX & UI design", "WordPress & Shopify", "Speed & SEO built in"],
    clients: ["kaja", "tweedle", "navigate", "canbridge"],
  },
  {
    title: "SEO & AI search",
    href: "/services/seo/",
    body: "Ranking on Google, being the answer in Google's AI results, and getting recommended by tools like ChatGPT, Perplexity and Gemini.",
    chips: ["SEO", "Technical SEO", "AEO", "GEO"],
    clients: ["kaja", "tweedle", "navigate"],
  },
  {
    title: "Paid ads",
    href: "/services/performance-marketing/",
    body: "Google and Meta ads judged by the leads and sales they bring, with tracking set up first so every rupee or dollar is accountable.",
    chips: ["Google Ads", "Meta Ads", "Conversion tracking"],
    clients: ["kaja", "tweedle"],
  },
  {
    title: "Content & social",
    href: "/services/",
    body: "Blog content that brings in search traffic and social content that keeps the brand visible and trusted.",
    chips: ["SEO blogs", "Social content", "Content plans"],
    clients: ["kaja", "tweedle", "canbridge"],
  },
];

function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section className="relative mx-auto mt-4 max-w-[1200px] overflow-hidden rounded-[32px] bg-[#0b0b10] px-6 py-16 text-white sm:px-12 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
        <FadeUp className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-[3.4rem] font-semibold leading-none tracking-[-0.055em] sm:text-[4.8rem]">Services</h2>
          <p className="mt-6 max-w-md text-white/60">
            Every project on this page is built from the same services. Start with one, or combine them into one growth plan run by one
            team.
          </p>
          <Link href="/contact/" className="mt-7 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0b0b10]">
            Get in touch
          </Link>
        </FadeUp>
        <div className="flex flex-col gap-3">
          {SERVICE_GROUPS.map((g, i) => {
            const on = open === i;
            return (
              <div key={g.title} className={`rounded-[20px] p-6 transition-colors duration-500 ${on ? "bg-white text-[#0b0b10]" : "bg-white/[0.06] hover:bg-white/[0.1]"}`}>
                <div className="flex items-center gap-3">
                  <button type="button" onClick={() => setOpen(i)} aria-expanded={on} className="text-left text-[1.7rem] font-semibold tracking-[-0.035em]">
                    {g.title}
                  </button>
                  {on && (
                    <Link href={g.href} aria-label={`${g.title} service`} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#0b0b10] text-white">
                      <Icon name="arrow" className="h-4 w-4" />
                    </Link>
                  )}
                </div>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 text-sm leading-relaxed text-[var(--lh-muted)]">{g.body}</p>
                      <p className="mt-4 text-xs font-medium text-[var(--lh-muted)]">
                        Done for: {g.clients.map((c) => P(c).client).join(", ")}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {g.chips.map((c) => (
                    <span key={c} className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${on ? "bg-[#dfe3fa] text-[#0b0b10]" : "bg-white/10 text-white"}`}>
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 6. Trusted by: scattered, tilted client cards
// ---------------------------------------------------------------------------

const SCATTER = [
  { slug: "kaja", left: "2%", top: 50, rot: -4 },
  { slug: "navigate", left: "17%", top: 330, rot: 6 },
  { slug: "tweedle", left: "37%", top: 10, rot: 3 },
  { slug: "canbridge", left: "54%", top: 320, rot: -6 },
  { slug: "open", left: "71%", top: 40, rot: 4 },
];

function ScatterCard({ slug }: { slug: string }) {
  if (slug === "open") {
    return (
      <Link href="/contact/" className="flex h-full flex-col justify-between rounded-[22px] bg-[#25252c] p-5 text-white">
        <p className="text-[1.6rem] font-semibold leading-none tracking-[-0.035em] text-[#c7cdf6]">Your brand</p>
        <div>
          <BrandMark variant="inverse" className="h-12 w-12" />
          <p className="mt-4 text-sm text-white/70">This spot is open for our next client.</p>
          <span className="mt-4 inline-flex rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#0b0b10]">Start a project</span>
        </div>
      </Link>
    );
  }
  const p = P(slug);
  return (
    <div className="flex h-full flex-col rounded-[22px] p-3" style={{ background: p.color }}>
      <p className="px-2 pt-2 text-[1.6rem] font-semibold leading-none tracking-[-0.035em]" style={{ color: p.ink }}>
        {p.short}
      </p>
      <div className="relative mt-4 flex-1 overflow-hidden rounded-[14px]" style={{ background: p.tile }}>
        <Logo p={p} sizes="300px" pad="p-6" />
      </div>
    </div>
  );
}

function Trusted() {
  return (
    <section id="trusted" className="lh-card mx-auto mt-4 max-w-[1200px] scroll-mt-24 px-6 py-16 sm:px-12 sm:py-24">
      <FadeUp className="text-center">
        <h2 className="text-[2.6rem] font-semibold leading-none tracking-[-0.055em] sm:text-[4.4rem]">Trusted by growing brands</h2>
        <span className="mt-6 inline-flex rounded-full bg-[#dfe3fa] px-3 py-1.5 text-xs font-semibold">Highlighted work</span>
      </FadeUp>
      <div className="relative mt-14 hidden h-[720px] lg:block">
        {SCATTER.map((s, i) => (
          <motion.div
            key={s.slug}
            className="absolute h-[360px] w-[270px] shadow-[0_30px_60px_rgba(11,11,16,0.18)] xl:w-[290px]"
            style={{ left: s.left, top: s.top, zIndex: i, borderRadius: 22 }}
            initial={{ opacity: 0, y: 60, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: s.rot }}
            whileHover={{ y: -12, rotate: 0, zIndex: 20 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE, delay: i * 0.07 }}
          >
            <ScatterCard slug={s.slug} />
          </motion.div>
        ))}
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:hidden">
        {SCATTER.map((s) => (
          <div key={s.slug} className="h-[340px]">
            <ScatterCard slug={s.slug} />
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 7. Dark FAQ
// ---------------------------------------------------------------------------

const WORK_FAQS = [
  {
    q: "What kind of businesses do you work with?",
    a: "Growing businesses of all kinds: online stores, service businesses, consultancies and local brands. The work on this page covers ecommerce, immigration and visa services, and hair restoration.",
  },
  {
    q: "Can I see results from these projects?",
    a: "Yes, as full case studies are approved. We only publish numbers our clients are happy to share. On a call we can walk you through the work in more detail.",
  },
  {
    q: "Do you only build websites?",
    a: "No. Most clients start with one thing and add more over time: a website, then SEO and AI search, then ads and content, all run by the same team.",
  },
  {
    q: "How do we get started?",
    a: "Book a free growth audit. We look at your website, your Google and AI visibility and your ads, then show you what we'd do first.",
  },
];

function Questions() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="relative mx-auto mt-4 max-w-[1200px] overflow-hidden rounded-[32px] bg-[#0b0b10] px-6 py-16 text-white sm:px-12 sm:py-24">
      <FadeUp>
        <h2 className="text-[2.6rem] font-semibold leading-none tracking-[-0.05em] sm:text-[3.8rem]">Common questions</h2>
      </FadeUp>
      <div className="mt-10 flex flex-col gap-3">
        {WORK_FAQS.map((f, i) => {
          const on = open === i;
          return (
            <div key={f.q} className="rounded-[18px] bg-white/[0.06]">
              <h3>
                <button type="button" onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-lg font-semibold tracking-tight">
                  {f.q}
                  <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.3 }} className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10">
                    <Icon name="plus" className="h-4 w-4" />
                  </motion.span>
                </button>
              </h3>
              <motion.div initial={false} animate={{ height: on ? "auto" : 0 }} transition={{ duration: 0.4, ease: EASE }} className="overflow-hidden">
                <p className="px-6 pb-6 leading-relaxed text-white/65">{f.a}</p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** Work page body (everything between the nav and the CTA band). */
export function WorkView() {
  return (
    <>
      <Hero />
      <LogoStrip />
      <Expertise />
      <Clients />
      <Services />
      <Trusted />
      <Questions />
    </>
  );
}
