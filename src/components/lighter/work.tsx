"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { EASE, Icon } from "./ui";
import { CaseStudies } from "./case-tweedle";

/**
 * Work page body (2026-12-13, v4). Layout follows the Ask Phill homepage
 * section by section (dark hero with card fan, logo band, floating stat
 * cards, client stack, dark services, case-study grid, scattered highlight
 * cards, "Built for the ambitious" rows, partner pill, dark FAQ, CTA card),
 * recoloured to the Boost Web Digital theme (ink, brand blue, lavender).
 *
 * Honesty rule: clients, website designs and case-study numbers are real.
 * The case-study section and its figures live in case-tweedle.tsx and
 * src/content/tweedle.ts.
 */

// Theme
const INK = "#0b0b10";
const BLUE = "#2221ee";
const NAVY = "#1627c6";
const TINT = "#dfe3fa";
const TINT2 = "#c9d0f7";
const PAPER = "#f7f7fb";
const BLOCK = "relative overflow-hidden rounded-[28px]";

function useDesktop() {
  const [d, setD] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 768px)");
    const f = () => setD(m.matches);
    f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return d;
}

// ---------------------------------------------------------------------------
// Clients (small favicon-style marks cropped from each logo)
// ---------------------------------------------------------------------------

type Client = { slug: string; name: string; industry: string; logo: string; bg: string; size: string; pos: string; services: string[] };

const CLIENTS: Client[] = [
  {
    slug: "kaja",
    name: "Kaja Hair Studio",
    industry: "Hair restoration",
    logo: "/clients/kaja%20Hair%20Logo.jpg",
    bg: "#132552",
    size: "230%",
    pos: "22% 40%",
    services: ["Website", "SEO · AEO · GEO", "Google & Meta Ads", "Social"],
  },
  {
    slug: "tweedle",
    name: "Tweedle",
    industry: "Shopify store",
    logo: "/clients/images%201.png",
    bg: "#ffffff",
    size: "330%",
    pos: "3% 55%",
    services: ["Shopify design", "SEO blog", "Meta Ads", "Google Ads"],
  },
  {
    slug: "navigate",
    name: "Navigate Visa Consultant",
    industry: "Visa & immigration",
    logo: "/clients/Navigate%20Visa%20Consultant%20logo.jpg",
    bg: "#ffffff",
    size: "330%",
    pos: "48% 40%",
    services: ["Website", "SEO · AEO · GEO"],
  },
  {
    slug: "canbridge",
    name: "Canbridge",
    industry: "Immigration & education",
    logo: "/clients/images%205.jpg",
    bg: "#ffffff",
    size: "210%",
    pos: "50% 18%",
    services: ["Website", "Social"],
  },
];

const C = (s: string) => CLIENTS.find((c) => c.slug === s)!;

function Fav({ c, size = 28 }: { c: Client; size?: number }) {
  return (
    <span
      aria-hidden
      className="inline-block shrink-0 rounded-full ring-1 ring-black/10"
      style={{ width: size, height: size, backgroundColor: c.bg, backgroundImage: `url("${c.logo}")`, backgroundSize: c.size, backgroundPosition: c.pos, backgroundRepeat: "no-repeat" }}
    />
  );
}

// ---------------------------------------------------------------------------
// Website designs (real projects from our design portfolio)
// ---------------------------------------------------------------------------

type Site = { name: string; industry: string; img: string; w: number; h: number; about: string; tags: string[]; concept?: boolean };

const SITES: Site[] = [
  {
    name: "Navigate Visa Consultant",
    industry: "Visa & immigration · Amritsar",
    img: "/work/navigate.jpg",
    w: 558,
    h: 927,
    about: "A trustworthy, easy-to-scan site for study, tourist and work visas, built to rank and to turn visitors into appointment requests.",
    tags: ["Website design", "SEO built in"],
  },
  {
    name: "Freshfiber Clean",
    industry: "Cleaning services · Hartford, CT",
    img: "/work/freshfiber.jpg",
    w: 585,
    h: 940,
    about: "A clean, friendly site for a local cleaning company, with clear service pages and a free-estimate call to action on every screen.",
    tags: ["Website design", "Local SEO"],
  },
  {
    name: "Servel India",
    industry: "Cable & wire manufacturer",
    img: "/work/servel.jpg",
    w: 800,
    h: 655,
    about: "A bold industrial site that shows manufacturing strength at a glance: products, facilities and certifications in one place.",
    tags: ["Website design", "B2B"],
  },
  {
    name: "Babe to Bride",
    industry: "Makeup artist & academy",
    img: "/work/babetobride.jpg",
    w: 600,
    h: 883,
    about: "An elegant site for a bridal makeup artist that puts the portfolio first and makes booking and courses easy to find.",
    tags: ["Website design", "Bookings"],
  },
  {
    name: "Redome AI",
    industry: "AI calling agent for clinics",
    img: "/work/redome.jpg",
    w: 515,
    h: 770,
    about: "A product landing page that explains an AI calling agent to hospitals and clinics in plain language, ending in a demo request.",
    tags: ["Landing page", "SaaS"],
  },
  {
    name: "Melbourne Logistics",
    industry: "Freight & logistics · Melbourne",
    img: "/work/melbourne.jpg",
    w: 680,
    h: 730,
    about: "A no-nonsense logistics site with a quote form right in the hero, so shippers can request a price in seconds.",
    tags: ["Website design", "Lead form"],
  },
  {
    name: "Boom Media",
    industry: "Photography & video studio",
    img: "/work/boom.jpg",
    w: 475,
    h: 920,
    about: "A visual-first studio site with the work, the photographers and the services front and centre.",
    tags: ["Website design", "Portfolio"],
  },
  {
    name: "Arsh Hair & Beauty Studio",
    industry: "Salon",
    img: "/work/arsh.jpg",
    w: 920,
    h: 555,
    about: "A soft, premium salon homepage with an appointment bar built into the first screen.",
    tags: ["Website design", "Bookings"],
  },
  {
    name: "Air Max product page",
    industry: "Concept design",
    img: "/work/airmax.jpg",
    w: 1196,
    h: 775,
    about: "A concept product landing page exploring bold type and a single hero product. Not a client project.",
    tags: ["Concept", "Ecommerce"],
    concept: true,
  },
];

// ---------------------------------------------------------------------------
// Animated number
// ---------------------------------------------------------------------------

type Stat = { v: number; prefix?: string; suffix?: string; d?: number; label: string };

function CountUp({ s }: { s: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) return setVal(s.v);
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1200);
      setVal(s.v * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, s.v]);
  return (
    <span ref={ref}>
      {s.prefix}
      {val.toFixed(s.d ?? 0)}
      {s.suffix}
    </span>
  );
}

// ---------------------------------------------------------------------------
// 1. Hero: dark, huge headline, fan of website designs that cycles
// ---------------------------------------------------------------------------

const FAN = [
  { x: 0, r: 0, s: 1, z: 5 },
  { x: 78, r: 11, s: 0.93, z: 4 },
  { x: -78, r: -11, s: 0.93, z: 3 },
  { x: 140, r: 19, s: 0.85, z: 2 },
  { x: -140, r: -19, s: 0.85, z: 1 },
];

function Hero() {
  const reduce = useReducedMotion();
  const cards = SITES.slice(0, 5);
  const [front, setFront] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setFront((f) => (f + 1) % cards.length), 2600);
    return () => clearInterval(t);
  }, [reduce, cards.length]);
  return (
    <section className={`${BLOCK} flex min-h-[86vh] flex-col items-center justify-center px-6 pb-20 pt-24 text-center text-white`} style={{ background: INK }}>
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE }}
        className="relative z-0 text-[16vw] font-semibold leading-[0.9] tracking-[-0.06em] sm:text-[11vw] xl:text-[10rem]"
      >
        We grow brands
      </motion.h1>
      <div className="relative z-10 -mt-[5vw] h-[230px] w-[190px] sm:-mt-14 sm:h-[290px] sm:w-[240px]">
        {cards.map((s, i) => {
          const p = FAN[(i - front + cards.length) % cards.length];
          return (
            <motion.div
              key={s.img}
              initial={{ opacity: 0, y: 60, rotate: 0, x: 0, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, x: p.x, rotate: p.r, scale: p.s }}
              transition={{ duration: 0.9, ease: EASE }}
              style={{ zIndex: p.z }}
              className="absolute inset-0 overflow-hidden rounded-[18px] bg-white shadow-[0_30px_70px_-20px_rgba(0,0,0,0.7)]"
            >
              <img src={s.img} alt={p.z === 5 ? `${s.name} website design` : ""} className="h-full w-full object-cover object-top" draggable={false} />
            </motion.div>
          );
        })}
      </div>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
        className="mt-10 max-w-[310px] text-[15px] leading-snug text-white/85"
      >
        The search-first growth partner for ambitious local and online brands. Websites, SEO, AI search and ads.
      </motion.p>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 2. Brand band: favicons and wordmarks scrolling
// ---------------------------------------------------------------------------

const WORDMARK = [
  "font-semibold tracking-[-0.03em] text-[19px]",
  "uppercase tracking-[0.28em] text-[12px]",
  "font-serif italic text-[21px]",
  "font-black uppercase tracking-[-0.02em] text-[18px]",
];

function Band() {
  const reduce = useReducedMotion();
  const items = [
    ...CLIENTS.map((c) => ({ key: c.slug, name: c.name, c })),
    ...SITES.filter((s) => !s.concept && !s.name.startsWith("Navigate")).map((s) => ({ key: s.img, name: s.name, c: undefined as Client | undefined })),
  ];
  const row = [...items, ...items];
  return (
    <section className={`${BLOCK} mt-3 bg-white py-9`} aria-label="Brands we have worked with">
      <motion.div
        className="flex w-max items-center gap-16 pr-16"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      >
        {row.map((it, i) =>
          it.c ? (
            <span key={`${it.key}-${i}`} className="flex shrink-0 items-center gap-2.5 text-[15px] font-medium" style={{ color: INK }}>
              <Fav c={it.c} size={30} />
              {it.name}
            </span>
          ) : (
            <span key={`${it.key}-${i}`} className={`shrink-0 whitespace-nowrap ${WORDMARK[i % WORDMARK.length]}`} style={{ color: INK }}>
              {it.name}
            </span>
          ),
        )}
      </motion.div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 3. Floating cards + two-tone statement (parallax)
// ---------------------------------------------------------------------------

const EXPERT = [
  { w: "SEO", h: [38, 56, 48, 92] },
  { w: "AI search", h: [30, 44, 70, 88] },
  { w: "Meta Ads", h: [52, 40, 66, 94] },
  { w: "Google Ads", h: [44, 60, 52, 90] },
];

function ExpertCard() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((x) => (x + 1) % EXPERT.length), 2300);
    return () => clearInterval(t);
  }, [reduce]);
  const e = EXPERT[i];
  return (
    <div className="rounded-[18px] bg-white p-4 shadow-[0_30px_60px_-25px_rgba(22,39,198,0.35)]">
      <div className="flex items-center justify-between text-[11px] font-medium" style={{ color: INK }}>
        We are experts in
        <span className="text-[var(--lh-muted)]">
          {i + 1} of {EXPERT.length}
        </span>
      </div>
      <div className="relative mt-1 h-9 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={e.w}
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -36, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="absolute text-[26px] font-semibold tracking-[-0.04em]"
            style={{ color: INK }}
          >
            {e.w}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-5 flex h-[120px] items-end gap-2">
        {e.h.map((h, k) => (
          <motion.div
            key={k}
            className="flex-1 rounded-[6px]"
            animate={{ height: `${h}%` }}
            transition={{ duration: 0.7, ease: EASE }}
            style={{ background: k === 3 ? BLUE : TINT2 }}
          />
        ))}
      </div>
    </div>
  );
}

function Statement() {
  const ref = useRef<HTMLElement>(null);
  const desk = useDesktop();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [140, -140]);
  const y2 = useTransform(scrollYProgress, [0, 1], [60, -220]);
  const y3 = useTransform(scrollYProgress, [0, 1], [220, -80]);
  const y4 = useTransform(scrollYProgress, [0, 1], [280, -160]);
  const st = (y: MotionValue<number>) => (desk ? { y } : undefined);
  return (
    <section ref={ref} className={`${BLOCK} mt-3 px-5 py-20 sm:px-10 sm:py-28`} style={{ background: TINT }}>
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-5 md:grid-cols-2 md:items-start">
          <motion.div style={st(y1)} className="md:ml-[8%] md:mt-24 md:w-[400px]">
            <Link href="#websites" className="block rounded-[18px] bg-white p-4 shadow-[0_30px_60px_-25px_rgba(22,39,198,0.35)]">
              <div className="flex items-center justify-between text-[13px] font-medium" style={{ color: INK }}>
                Websites designed
                <span className="flex h-7 w-7 items-center justify-center rounded-full text-white" style={{ background: INK }}>
                  <Icon name="arrow" className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="mt-2 text-[3.4rem] font-semibold leading-none tracking-[-0.05em]" style={{ color: INK }}>
                <CountUp s={{ v: SITES.length, suffix: "+", label: "" }} />
              </div>
            </Link>
          </motion.div>
          <motion.div style={st(y2)} className="md:ml-auto md:mr-[6%] md:w-[300px]">
            <ExpertCard />
          </motion.div>
        </div>
        <h2 className="my-16 text-center text-[2.5rem] font-semibold leading-[1] tracking-[-0.05em] sm:text-[4.4rem] md:my-24">
          <span className="block text-white">Search-first growth</span>
          <span className="block" style={{ color: INK }}>
            Marketing Agency
          </span>
        </h2>
        <div className="grid gap-5 md:grid-cols-2 md:items-start">
          <motion.div style={st(y3)} className="md:ml-[2%] md:w-[300px]">
            <Link href="/blog/" className="relative block aspect-[1/0.95] overflow-hidden rounded-[18px] shadow-[0_30px_60px_-25px_rgba(11,11,16,0.45)]">
              <img src="/work/boom.jpg" alt="" className="absolute inset-0 h-full w-full object-cover object-top grayscale" />
              <span className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/55" />
              <span className="absolute left-4 top-3 text-[22px] font-semibold tracking-[-0.04em] text-white">Growth insights</span>
              <span className="absolute bottom-4 left-4 flex items-center gap-1.5 text-[12px] font-medium text-white">
                Read the blog <Icon name="arrow" className="h-3 w-3 rotate-45" />
              </span>
            </Link>
          </motion.div>
          <motion.div style={st(y4)} className="md:ml-auto md:mr-[8%] md:mt-10 md:w-[300px]">
            <Link
              href="/contact/"
              className="relative flex aspect-square flex-col justify-between rounded-[18px] p-4 shadow-[0_30px_60px_-25px_rgba(22,39,198,0.45)]"
              style={{ background: `linear-gradient(140deg, ${BLUE} 0%, #6f78f5 45%, #ffffff 100%)` }}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-white" style={{ color: BLUE }}>
                <Icon name="spark" className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[11px]" style={{ color: INK }}>
                  Your next
                </span>
                <span className="block text-[22px] font-semibold leading-tight tracking-[-0.04em]" style={{ color: INK }}>
                  Growth Partner
                </span>
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 4. Clients: copy left, stacked expanding cards right
// ---------------------------------------------------------------------------

const SHADES = [
  { bg: TINT, fg: NAVY },
  { bg: "#ffffff", fg: BLUE },
  { bg: TINT2, fg: INK },
  { bg: INK, fg: "#ffffff" },
  { bg: BLUE, fg: "#ffffff" },
];

function ClientsSection() {
  const stack = SITES.slice(0, 5);
  const [open, setOpen] = useState(stack.length - 1);
  const [hold, setHold] = useState(false);
  const reduce = useReducedMotion();
  const desk = useDesktop();
  useEffect(() => {
    if (hold || reduce) return;
    const t = setTimeout(() => setOpen((o) => (o + 1) % stack.length), 3200);
    return () => clearTimeout(t);
  }, [open, hold, reduce, stack.length]);
  return (
    <section id="websites" className={`${BLOCK} mt-3 scroll-mt-28 px-5 py-20 sm:px-10 sm:py-28`} style={{ background: PAPER }}>
      <div className="mx-auto grid max-w-[1380px] gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="flex items-start text-[3.6rem] font-semibold leading-none tracking-[-0.06em] sm:text-[5rem]" style={{ color: INK }}>
            Clients
            <sup className="ml-1 mt-3 text-[1.2rem] font-normal tracking-[-0.02em] text-[var(--lh-muted)] sm:text-[1.6rem]">10+</sup>
          </h2>
          <p className="mt-5 max-w-[420px] text-[15px] leading-relaxed text-[var(--lh-muted)]">
            We help ambitious businesses get found and get customers. From visa consultants and salons to factories and Shopify stores, we
            design the website, rank it on Google and AI search, and run the ads that fill the calendar.
          </p>
          <Link href="#cases" className="mt-7 inline-flex rounded-full px-5 py-2.5 text-sm font-medium" style={{ background: TINT2, color: INK }}>
            See our work
          </Link>
        </div>
        <div className="flex flex-col gap-1.5" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
          {stack.map((s, i) => {
            const sh = SHADES[i % SHADES.length];
            const isOpen = open === i;
            return (
              <motion.button
                type="button"
                key={s.img}
                onMouseEnter={() => setOpen(i)}
                onClick={() => setOpen(i)}
                animate={{ height: isOpen ? (desk ? 330 : 250) : desk ? 74 : 62 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="flex w-full gap-3 overflow-hidden rounded-[16px] p-2 text-left"
                style={{ background: sh.bg }}
                aria-expanded={isOpen}
              >
                <span className="relative h-full w-[46%] shrink-0 overflow-hidden rounded-[11px] bg-white">
                  <img src={s.img} alt={`${s.name} website design`} className="absolute inset-0 h-full w-full object-cover object-top" draggable={false} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col justify-between py-1 pr-1">
                  <span className="block text-[1.6rem] font-semibold leading-[0.95] tracking-[-0.05em] sm:text-[2.5rem]" style={{ color: sh.fg }}>
                    {s.name}
                  </span>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.span
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, delay: 0.15 }}
                        className="flex flex-col gap-3"
                      >
                        <span className="hidden text-[13px] leading-snug sm:block" style={{ color: sh.fg, opacity: 0.75 }}>
                          {s.industry}
                        </span>
                        <span className="flex flex-wrap gap-1.5">
                          {s.tags.map((t) => (
                            <span key={t} className="rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-medium" style={{ color: INK }}>
                              {t}
                            </span>
                          ))}
                        </span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 5. Services: dark, sticky intro left, expanding cards right
// ---------------------------------------------------------------------------

const SERVICES = [
  {
    t: "SEO & AI search",
    href: "/services/seo/",
    b: "We get you found on Google and named in AI answers from ChatGPT, Gemini and Perplexity. Every project starts with an audit of your site, your competitors and the searches your customers make. Then we fix, write and earn links, month after month.",
    chips: ["Technical SEO", "AEO", "GEO"],
  },
  {
    t: "Website design",
    href: "/services/web-design/",
    b: "Fast, clear websites built to turn visitors into enquiries. Structure, copy and SEO are planned before the first pixel, so the site ranks and sells from day one.",
    chips: ["UX/UI design", "WordPress", "Shopify"],
  },
  {
    t: "Meta Ads",
    href: "/services/meta-ads/",
    b: "Facebook and Instagram campaigns judged by sales and leads, not likes. Proper tracking first, then new hooks and formats tested every week.",
    chips: ["Creative testing", "Retargeting", "Pixel & CAPI"],
  },
  {
    t: "Google Ads",
    href: "/services/google-ads/",
    b: "Search and Performance Max campaigns aimed at people ready to buy, with every lead traced back to the keyword that brought it.",
    chips: ["Search", "Performance Max", "Call tracking"],
  },
  {
    t: "Performance marketing",
    href: "/services/performance-marketing/",
    b: "One plan across search, social and your website, reported in plain numbers: leads, sales and cost per result.",
    chips: ["Strategy", "Reporting", "CRO"],
  },
];

function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section className={`${BLOCK} mt-3 px-5 py-20 text-white sm:px-10 sm:py-28`} style={{ background: INK }}>
      <div className="mx-auto grid max-w-[1380px] gap-12 lg:grid-cols-2">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-[3.6rem] font-semibold leading-none tracking-[-0.06em] sm:text-[5rem]">Services</h2>
          <p className="mt-6 max-w-[520px] text-[16px] leading-relaxed text-white/60">
            We build growth on search. From strategy to design, rankings to ads, we&apos;ve got you covered. One small senior team, clear
            monthly reports, and a partner from first audit to steady leads.
          </p>
          <Link href="/contact/" className="mt-7 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-medium" style={{ color: INK }}>
            Get in touch
          </Link>
        </div>
        <div className="flex flex-col gap-3">
          {SERVICES.map((s, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={s.t}
                layout
                onMouseEnter={() => setOpen(i)}
                onClick={() => setOpen(i)}
                transition={{ duration: 0.5, ease: EASE }}
                className="cursor-pointer rounded-[16px] p-5 sm:p-6"
                style={{ background: isOpen ? PAPER : "#17171f", color: isOpen ? INK : "#ffffff" }}
              >
                <motion.div layout="position" className="flex items-center gap-3">
                  <h3 className="text-[1.7rem] font-semibold tracking-[-0.045em] sm:text-[2rem]">{s.t}</h3>
                  {isOpen && (
                    <Link href={s.href} aria-label={`${s.t} service`} className="flex h-7 w-7 items-center justify-center rounded-full text-white" style={{ background: INK }}>
                      <Icon name="arrow" className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </motion.div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden text-[13px] leading-relaxed text-[var(--lh-muted)]"
                    >
                      <span className="block pt-3">{s.b}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
                <motion.div layout="position" className="mt-4 flex flex-wrap gap-1.5">
                  {s.chips.map((c) => (
                    <span
                      key={c}
                      className="rounded-full px-2.5 py-1 text-[11px] font-medium"
                      style={{ background: isOpen ? TINT : "#2a2a35", color: isOpen ? INK : "#ffffff" }}
                    >
                      {c}
                    </span>
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 7. Highlighted work: stacked cards that scatter as you scroll
// ---------------------------------------------------------------------------

const SCATTER = [
  { s: 0, x: -36, y: 6, r: -7, bg: INK, fg: "#ffffff" },
  { s: 3, x: -18, y: 26, r: -11, bg: TINT2, fg: NAVY },
  { s: 1, x: 0, y: 0, r: 4, bg: BLUE, fg: "#ffffff" },
  { s: 5, x: 18, y: 30, r: -5, bg: TINT, fg: NAVY },
  { s: 2, x: 36, y: 4, r: 6, bg: "#ffffff", fg: INK },
];

function ScatterCard({ p, cfg, i, mult }: { p: MotionValue<number>; cfg: (typeof SCATTER)[number]; i: number; mult: number }) {
  const site = SITES[cfg.s];
  const x = useTransform(p, [0, 1], ["0vw", `${cfg.x * mult}vw`]);
  const y = useTransform(p, [0, 1], [0, cfg.y * 8 * mult]);
  const rotate = useTransform(p, [0, 1], [(i - 2) * 3 + 8, cfg.r]);
  return (
    <motion.div
      style={{ x, y, rotate, background: cfg.bg, zIndex: i === 2 ? 6 : 5 - Math.abs(i - 2) }}
      className="absolute left-1/2 top-[6%] -ml-[90px] flex h-[270px] w-[180px] flex-col rounded-[18px] p-2.5 shadow-[0_30px_60px_-30px_rgba(11,11,16,0.5)] md:-ml-[150px] md:h-[440px] md:w-[300px] md:p-3"
    >
      <span className="px-1.5 pt-1 text-[1rem] font-semibold leading-tight tracking-[-0.04em] md:text-[1.5rem]" style={{ color: cfg.fg }}>
        {site.name}
      </span>
      <span className="relative mt-auto block h-[62%] overflow-hidden rounded-[12px] bg-white">
        <img src={site.img} alt={`${site.name} website design`} className="absolute inset-0 h-full w-full object-cover object-top" draggable={false} />
      </span>
    </motion.div>
  );
}

function Highlighted() {
  const ref = useRef<HTMLDivElement>(null);
  const desk = useDesktop();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  return (
    <section className={`${BLOCK} mt-3 px-4 pt-20 sm:pt-28`} style={{ background: PAPER }}>
      <div className="text-center">
        <h2 className="text-[2.8rem] font-semibold leading-none tracking-[-0.055em] sm:text-[4.6rem]" style={{ color: INK }}>
          Trusted by growing brands
        </h2>
        <span className="mt-5 inline-flex rounded-full px-4 py-1.5 text-xs font-medium" style={{ background: TINT2, color: INK }}>
          Highlighted work
        </span>
      </div>
      <div ref={ref} className="relative mx-auto h-[520px] max-w-[1400px] md:h-[820px]">
        {SCATTER.map((cfg, i) => (
          <ScatterCard key={cfg.s} p={scrollYProgress} cfg={cfg} i={i} mult={desk ? 1 : 0.62} />
        ))}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 8. Built for the ambitious: rows of work tiles sliding with scroll
// ---------------------------------------------------------------------------

const ROWS = [
  { word: "Built", at: 1 },
  { word: "for", at: 2 },
  { word: "the", at: 1 },
  { word: "ambitious", at: 2 },
];

function TileRow({ p, i }: { p: MotionValue<number>; i: number }) {
  const x = useTransform(p, [0, 1], i % 2 ? ["-14%", "2%"] : ["2%", "-14%"]);
  const row = ROWS[i];
  const tiles = Array.from({ length: 6 }, (_, k) => SITES[(i * 3 + k) % SITES.length]);
  const cells: Array<{ kind: "tile"; img: string } | { kind: "word" }> = tiles.map((t) => ({ kind: "tile" as const, img: t.img }));
  cells.splice(row.at, 0, { kind: "word" });
  return (
    <motion.div style={{ x }} className="flex w-max items-center gap-3 sm:gap-4">
      {cells.map((c, k) =>
        c.kind === "word" ? (
          <span key="w" className="whitespace-nowrap px-2 text-[84px] font-bold leading-none tracking-[-0.065em] sm:text-[150px]" style={{ color: INK }}>
            {row.word}
          </span>
        ) : (
          <span key={k} className="relative block h-[96px] w-[170px] shrink-0 overflow-hidden rounded-[12px] sm:h-[150px] sm:w-[320px]" style={{ background: TINT }}>
            <img src={c.img} alt="" className="absolute inset-0 h-full w-full object-cover object-top opacity-95" draggable={false} />
          </span>
        ),
      )}
    </motion.div>
  );
}

function Ambitious() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  return (
    <section ref={ref} className={`${BLOCK} mt-3 py-20 sm:py-28`} style={{ background: PAPER }}>
      <h2 className="sr-only">Built for the ambitious</h2>
      <div className="flex flex-col gap-3 sm:gap-4">
        {ROWS.map((r, i) => (
          <TileRow key={r.word} p={scrollYProgress} i={i} />
        ))}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 9. Partner pill
// ---------------------------------------------------------------------------

function Partner() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30% 0px -30% 0px" });
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (inView) setOn(true);
  }, [inView]);
  return (
    <section className={`${BLOCK} mt-3 px-5 py-20 text-center sm:py-28`} style={{ background: "#e6e7f1" }}>
      <h2 className="mx-auto max-w-[760px] text-[2.3rem] font-semibold leading-[1.02] tracking-[-0.05em] sm:text-[3.6rem]" style={{ color: INK }}>
        Your <span style={{ color: BLUE }}>search-first</span> growth partner
      </h2>
      <div ref={ref} className="mt-12 flex justify-center">
        <button
          type="button"
          onClick={() => setOn((v) => !v)}
          aria-label="Toggle"
          className="flex h-[170px] w-[min(92%,600px)] rounded-full p-3 sm:h-[300px] sm:p-4"
          style={{ background: BLUE, justifyContent: on ? "flex-end" : "flex-start" }}
        >
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
            className="flex aspect-square h-full items-center justify-center rounded-full"
            style={{ background: PAPER }}
          >
            <svg viewBox="0 0 100 100" className="h-[58%] w-[58%]" aria-hidden>
              <circle cx="42" cy="42" r="26" fill="none" stroke={BLUE} strokeWidth="10" />
              <path d="M61 61 L84 84" stroke={NAVY} strokeWidth="12" strokeLinecap="round" />
              <path d="M42 28 L45.5 38.5 L56 42 L45.5 45.5 L42 56 L38.5 45.5 L28 42 L38.5 38.5 Z" fill={BLUE} />
            </svg>
          </motion.span>
        </button>
      </div>
      <p className="mx-auto mt-12 max-w-[720px] text-[1.3rem] font-semibold leading-snug tracking-[-0.03em] sm:text-[1.7rem]" style={{ color: INK }}>
        Not to brag, but we&apos;re really good at getting brands found. Find out why.
      </p>
      <Link href="/services/" className="mt-6 inline-flex rounded-full px-5 py-2.5 text-sm font-medium text-white" style={{ background: BLUE }}>
        Learn more
      </Link>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 10. Common questions (dark)
// ---------------------------------------------------------------------------

const FAQS = [
  {
    q: "What does Boost Web Digital do?",
    a: "We help businesses get found and get customers online: websites, SEO, AI search (AEO and GEO), Google Ads and Meta Ads, all measured by leads and sales.",
  },
  {
    q: "Are the case-study numbers real?",
    a: "Yes. They come from the client's own analytics, and each case study says which dates we compared. We share ratios instead of revenue when a client prefers it.",
  },
  {
    q: "How long does SEO take to show results?",
    a: "Most sites see early movement in 6 to 12 weeks and stronger results in 4 to 6 months. It depends on your competition, your site's health and how much content you need.",
  },
  {
    q: "What are AEO and GEO?",
    a: "Answer engine optimisation and generative engine optimisation. They help your business become the answer that Google's AI Overviews, ChatGPT, Gemini and Perplexity give when people ask about your service.",
  },
  {
    q: "Do you only work with businesses in India?",
    a: "No. We work with businesses in India, Australia, the US and beyond, remotely and around your time zone.",
  },
  {
    q: "How much does a website or campaign cost?",
    a: "It depends on the scope. Book a free growth audit and we'll give you a clear quote, with what's included and what results to expect.",
  },
  {
    q: "How do I get started?",
    a: "Book a free growth audit. We review your website, search visibility and ads, then show you the quickest wins and a plan.",
  },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className={`${BLOCK} mt-3 px-5 py-20 text-white sm:px-10 sm:py-28`} style={{ background: INK }}>
      <div className="mx-auto max-w-[1380px]">
        <h2 className="text-[2.6rem] font-semibold leading-none tracking-[-0.055em] sm:text-[3.6rem]">Common questions</h2>
        <div className="mt-10 flex flex-col gap-2.5">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="rounded-[14px]" style={{ background: "#17171f" }}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left sm:px-6"
                >
                  <span className="text-[1.05rem] font-semibold tracking-[-0.02em] sm:text-[1.3rem]">{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10"
                  >
                    <Icon name="plus" className="h-3.5 w-3.5" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[820px] px-5 pb-6 text-[15px] leading-relaxed text-white/60 sm:px-6">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 11. Closing card
// ---------------------------------------------------------------------------

function Closing() {
  return (
    <section className={`${BLOCK} mt-3 p-3`} style={{ background: PAPER }}>
      <div className="flex min-h-[380px] flex-col justify-between gap-10 rounded-[20px] p-7 sm:p-10" style={{ background: TINT }}>
        <h2 className="text-[19vw] font-bold leading-[0.85] tracking-[-0.065em] sm:text-[9rem]" style={{ color: INK }}>
          Grow next
        </h2>
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <p className="max-w-[420px] text-[14px] font-medium leading-snug" style={{ color: NAVY }}>
            Book a free growth audit. We&apos;ll show you what we&apos;d build for your business and how it brings in more customers.
          </p>
          <form action="/contact/" method="get" className="flex items-center gap-2">
            <label htmlFor="work-website" className="sr-only">
              Your website
            </label>
            <input
              id="work-website"
              name="website"
              placeholder="yourwebsite.com"
              className="h-12 min-w-0 flex-1 rounded-full bg-white px-5 text-[15px] outline-none placeholder:text-[#a3a6c4]"
              style={{ color: INK }}
            />
            <button type="submit" aria-label="Book a free growth audit" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white" style={{ background: INK }}>
              <Icon name="arrow" className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------

export function WorkView() {
  return (
    <div>
      <Hero />
      <Band />
      <Statement />
      <ClientsSection />
      <Services />
      <CaseStudies />
      <Highlighted />
      <Ambitious />
      <Partner />
      <Faq />
      <Closing />
    </div>
  );
}
