"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { EASE, FadeUp, Icon, Roll } from "./ui";

/**
 * Work page body (2026-12-13, v3). Calm, light design that matches the rest
 * of the site, told as four chapters: website designs (interactive
 * carousel), then SEO, Meta Ads and Google Ads case studies.
 *
 * Honesty rule: clients and website designs are real. Case-study numbers are
 * placeholders and are labelled "Illustrative figures" on the page until the
 * client approves real ones. Swap them in CASES below.
 */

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
// Hero + chapter bar
// ---------------------------------------------------------------------------

const CHAPTERS = [
  { id: "websites", n: "01", label: "Websites" },
  { id: "seo", n: "02", label: "SEO & AI search" },
  { id: "meta-ads", n: "03", label: "Meta Ads" },
  { id: "google-ads", n: "04", label: "Google Ads" },
  { id: "clients", n: "05", label: "Clients" },
];

function Hero() {
  return (
    <section className="lh-card lh-dots mx-auto max-w-[1200px] px-6 pb-16 pt-16 text-center sm:pb-20 sm:pt-20">
      <FadeUp>
        <span className="lh-pill">Our work</span>
      </FadeUp>
      <motion.h1
        initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1, ease: EASE }}
        className="lh-gradient-text mx-auto mt-7 max-w-4xl text-[2.8rem] font-normal leading-[1.02] tracking-[-0.045em] sm:text-[4.4rem] lg:text-[5.4rem]"
      >
        Real work for real businesses
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--lh-muted)] sm:text-lg"
      >
        Websites we&apos;ve designed, and the SEO, Meta Ads and Google Ads work behind them. Scroll through each chapter to see what we
        did and why.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.32 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-[var(--lh-muted)]"
      >
        <span className="text-xs uppercase tracking-[0.14em]">Trusted by</span>
        {CLIENTS.map((c) => (
          <span key={c.slug} className="flex items-center gap-2 text-[var(--lh-ink)]">
            <Fav c={c} size={26} />
            {c.name}
          </span>
        ))}
      </motion.div>
    </section>
  );
}

function ChapterBar() {
  const [active, setActive] = useState("websites");
  useEffect(() => {
    const els = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="sticky top-20 z-30 mx-auto mt-4 flex max-w-full justify-center px-2">
      <nav aria-label="Chapters" className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-white/90 p-1.5 shadow-[0_0_0_1px_rgba(11,11,16,0.06),0_10px_30px_rgba(11,11,16,0.08)] backdrop-blur">
        {CHAPTERS.map((c) => {
          const on = active === c.id;
          return (
            <a
              key={c.id}
              href={`#${c.id}`}
              className={`relative flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-colors ${on ? "text-white" : "text-[var(--lh-muted)] hover:text-[var(--lh-ink)]"}`}
            >
              {on && <motion.span layoutId="chapter-pill" className="absolute inset-0 rounded-full bg-[#0b0b10]" transition={{ duration: 0.4, ease: EASE }} />}
              <span className="relative text-[11px] opacity-60">{c.n}</span>
              <span className="relative">{c.label}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}

function ChapterHead({ n, label, title, sub }: { n: string; label: string; title: string; sub: string }) {
  return (
    <FadeUp className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="flex items-center gap-3 text-sm text-[var(--lh-muted)]">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--lh-bg)] text-xs text-[var(--lh-ink)]">{n}</span>
          {label}
        </p>
        <h2 className="mt-5 max-w-2xl text-[2.2rem] font-normal leading-[1.05] tracking-[-0.04em] sm:text-[3.2rem]">{title}</h2>
      </div>
      <p className="max-w-sm text-[var(--lh-muted)]">{sub}</p>
    </FadeUp>
  );
}

// ---------------------------------------------------------------------------
// 01 Websites: interactive showcase carousel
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

const FRAME = 10 / 16; // frame height / width

function SiteFrame({ s, play }: { s: Site; play: boolean }) {
  const reduce = useReducedMotion();
  const tall = s.h / s.w > FRAME + 0.05;
  const pan = tall ? (1 - (FRAME * s.w) / s.h) * 100 : 0;
  return (
    <div className="overflow-hidden rounded-[18px] bg-white shadow-[0_30px_80px_rgba(11,11,16,0.16)] ring-1 ring-black/5">
      <div className="flex items-center gap-2 border-b border-black/5 bg-[#f6f7fb] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
        </span>
        <span className="mx-auto truncate rounded-md bg-white px-4 py-0.5 text-[11px] text-[var(--lh-muted)] ring-1 ring-black/5">{s.name}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-[#f6f7fb]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <motion.img
          src={s.img}
          alt={`${s.name} website design`}
          className={`absolute left-0 top-0 w-full ${tall ? "h-auto" : "h-full object-cover object-top"}`}
          initial={{ y: "0%" }}
          animate={tall && play && !reduce ? { y: ["0%", `-${pan}%`, `-${pan}%`, "0%"] } : { y: "0%" }}
          transition={tall && play && !reduce ? { duration: 11, times: [0, 0.55, 0.8, 1], ease: "easeInOut", repeat: Infinity } : { duration: 0.4 }}
          draggable={false}
        />
      </div>
    </div>
  );
}

function Websites() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const reduce = useReducedMotion();
  const go = (n: number) => {
    setDir(n > i || (i === SITES.length - 1 && n === 0) ? 1 : -1);
    setI((n + SITES.length) % SITES.length);
  };
  useEffect(() => {
    if (!inView || paused || reduce) return;
    const t = setTimeout(() => go(i + 1), 7000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, inView, paused, reduce]);
  const s = SITES[i];
  return (
    <section id="websites" className="lh-card mx-auto mt-4 max-w-[1200px] scroll-mt-36 px-6 py-16 sm:px-12 sm:py-24">
      <ChapterHead
        n="01"
        label="Website design"
        title="Websites built to be found and to convert"
        sub="Nine recent designs across services, retail, manufacturing and SaaS. Swipe, use the arrows or pick a thumbnail."
      />
      <div ref={ref} className="mt-12 grid gap-10 lg:grid-cols-[0.75fr_1.6fr] lg:items-center" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="order-2 lg:order-1">
          <AnimatePresence mode="wait">
            <motion.div key={s.name} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE }}>
              <p className="text-sm text-[var(--lh-muted)]">
                <span className="text-[var(--lh-ink)]">{String(i + 1).padStart(2, "0")}</span> / {String(SITES.length).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-[1.9rem] leading-[1.05] tracking-[-0.03em] sm:text-[2.3rem]">{s.name}</h3>
              <p className="mt-2 text-sm text-[var(--lh-muted)]">{s.industry}</p>
              <p className="mt-5 leading-relaxed text-[var(--lh-muted)]">{s.about}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span key={t} className={`rounded-full px-3 py-1 text-xs ${s.concept && t === "Concept" ? "bg-[#0b0b10] text-white" : "bg-[var(--lh-bg)]"}`}>
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex items-center gap-3">
            <button type="button" onClick={() => go(i - 1)} aria-label="Previous design" className="grid h-11 w-11 place-items-center rounded-full bg-[var(--lh-bg)] transition-colors hover:bg-[#0b0b10] hover:text-white">
              <Icon name="arrow" className="h-4 w-4 -rotate-[135deg]" />
            </button>
            <button type="button" onClick={() => go(i + 1)} aria-label="Next design" className="grid h-11 w-11 place-items-center rounded-full bg-[#0b0b10] text-white transition-colors hover:bg-[var(--lh-brand)]">
              <Icon name="arrow" className="h-4 w-4 rotate-45" />
            </button>
            <div className="ml-2 h-0.5 flex-1 overflow-hidden rounded bg-black/10">
              {!reduce && (
                <motion.div
                  key={`${i}-${paused}-${inView}`}
                  className="h-full bg-[#0b0b10]"
                  initial={{ width: "0%" }}
                  animate={{ width: inView && !paused ? "100%" : "0%" }}
                  transition={{ duration: inView && !paused ? 7 : 0.2, ease: "linear" }}
                />
              )}
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={s.img}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: dir * -60, scale: 0.98 }}
              transition={{ duration: 0.55, ease: EASE }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) go(i + 1);
                else if (info.offset.x > 80) go(i - 1);
              }}
              className="cursor-grab active:cursor-grabbing"
            >
              <SiteFrame s={s} play={inView} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="mt-10 flex gap-3 overflow-x-auto pb-2" role="tablist" aria-label="Website designs">
        {SITES.map((x, k) => (
          <button
            key={x.img}
            type="button"
            role="tab"
            aria-selected={k === i}
            aria-label={x.name}
            onClick={() => go(k)}
            className={`relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl bg-[var(--lh-bg)] transition-all sm:w-32 ${k === i ? "ring-2 ring-[#0b0b10]" : "opacity-55 ring-1 ring-black/5 hover:opacity-100"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={x.img} alt="" className="absolute inset-0 h-full w-full object-cover object-top" loading="lazy" />
          </button>
        ))}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Case studies (02-04): story steps + live visual + stats
// ---------------------------------------------------------------------------

type Stat = { v: number; prefix?: string; suffix?: string; d?: number; label: string };
type CaseData = {
  id: string;
  n: string;
  label: string;
  client: string;
  title: string;
  sub: string;
  steps: Array<{ t: string; b: string }>;
  stats: Stat[];
  visual: "seo" | "meta" | "google";
};

const CASES: CaseData[] = [
  {
    id: "seo",
    n: "02",
    label: "SEO & AI search case study",
    client: "navigate",
    title: "From page two to the answer people see first",
    sub: "How a visa consultancy started showing up on Google and in AI answers for the searches that bring real applicants.",
    steps: [
      { t: "The challenge", b: "Good service, but invisible online. Competitors and directories took the top spots and AI tools never named the business." },
      { t: "What we did", b: "Rebuilt the site structure, wrote clear answer-first pages for each visa type, added schema, and earned mentions on trusted sites." },
      { t: "The result", b: "Page-one rankings for high-intent visa searches, more appointment requests, and the brand named in AI answers." },
    ],
    stats: [
      { v: 212, prefix: "+", suffix: "%", label: "Organic visits in six months" },
      { v: 38, label: "Keywords on page one" },
      { v: 4, suffix: "/5", label: "AI tools that name the brand" },
    ],
    visual: "seo",
  },
  {
    id: "meta-ads",
    n: "03",
    label: "Meta Ads case study",
    client: "tweedle",
    title: "Ads that sell, not just get likes",
    sub: "How a Shopify store turned Facebook and Instagram ads into a steady source of orders.",
    steps: [
      { t: "The challenge", b: "Boosted posts got likes but few sales, and nobody could tell which ads actually paid for themselves." },
      { t: "What we did", b: "Set up proper purchase tracking, split prospecting from retargeting, and tested new hooks and formats every week." },
      { t: "The result", b: "A clear winner set of ads, lower cost per purchase, and budget moved to what really sells." },
    ],
    stats: [
      { v: 4.2, suffix: "x", d: 1, label: "Return on ad spend" },
      { v: 38, prefix: "−", suffix: "%", label: "Cost per purchase" },
      { v: 2.6, suffix: "%", d: 1, label: "Click-through rate" },
    ],
    visual: "meta",
  },
  {
    id: "google-ads",
    n: "04",
    label: "Google Ads case study",
    client: "kaja",
    title: "More enquiries from people ready to book",
    sub: "How a hair restoration studio reached people actively searching for treatment, at a lower cost per lead.",
    steps: [
      { t: "The challenge", b: "Ad spend leaked into broad, low-intent searches, and calls and form fills weren't tracked properly." },
      { t: "What we did", b: "Rebuilt campaigns around treatment-intent keywords, added negative keywords, fixed call and form tracking, and matched landing pages." },
      { t: "The result", b: "More enquiries from ready-to-book searchers, and every lead traced back to the keyword that brought it." },
    ],
    stats: [
      { v: 3, suffix: "x", label: "More enquiries" },
      { v: 41, prefix: "−", suffix: "%", label: "Cost per lead" },
      { v: 62, suffix: "%", label: "Leads from search" },
    ],
    visual: "google",
  },
];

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

// --- Visuals (neutral, product-style mockups) ------------------------------

function SeoVisual({ step }: { step: number }) {
  const navigate = { id: "n", title: "Navigate Visa Consultant · Study, tourist & work visas", url: "navigatevisaconsultant.com", ours: true };
  const others = [
    { id: "a", title: "Top 10 visa consultants near you (2026 list)", url: "directory-site.com" },
    { id: "b", title: "Visa services · Book a consultation", url: "competitor-one.com" },
    { id: "c", title: "Study visa guide for Canada and the UK", url: "visa-forum.com" },
  ];
  const order = step === 0 ? [...others, navigate] : step === 1 ? [others[0], navigate, others[1], others[2]] : [navigate, ...others];
  return (
    <div className="rounded-[20px] bg-white p-5 shadow-[0_24px_60px_rgba(11,11,16,0.12)] ring-1 ring-black/5 sm:p-6">
      <div className="flex items-center gap-3 rounded-full border border-[#dfe1e5] px-4 py-2.5 text-[14px]">
        <Icon name="search" className="h-4 w-4 text-[var(--lh-muted)]" />
        visa consultant amritsar
      </div>
      <AnimatePresence>
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="mt-4 rounded-2xl bg-[#f6f7fb] p-4 text-[13px] leading-relaxed">
              <p className="flex items-center gap-1.5 text-xs font-medium">
                <Icon name="spark" className="h-3.5 w-3.5 text-[var(--lh-brand)]" />
                AI Overview
              </p>
              <p className="mt-2 text-[var(--lh-muted)]">
                For study, tourist and work visas in Amritsar, <span className="text-[var(--lh-ink)]">Navigate Visa Consultant</span> is a well-reviewed
                option that explains each visa route clearly.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <ol className="mt-4 flex flex-col gap-2">
        {order.map((r, k) => (
          <motion.li
            key={r.id}
            layout
            transition={{ duration: 0.6, ease: EASE }}
            className={`flex items-start gap-3 rounded-xl p-3 ${"ours" in r ? "bg-[#eef1ff] ring-1 ring-[#c9d1ff]" : ""}`}
          >
            <span className="mt-0.5 w-5 shrink-0 text-xs text-[var(--lh-muted)]">#{k + 1 + (step === 0 && "ours" in r ? 7 : 0)}</span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] text-[#1a0dab]">{r.title}</span>
              <span className="block text-[11px] text-[var(--lh-muted)]">{r.url}</span>
            </span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

function MetaVisual({ step }: { step: number }) {
  const c = C("tweedle");
  const bars = [
    [0.3, 0.35, 0.25, 0.4, 0.3, 0.35],
    [0.35, 0.45, 0.5, 0.55, 0.6, 0.65],
    [0.5, 0.6, 0.7, 0.8, 0.85, 1],
  ][step];
  return (
    <div className="grid gap-4 sm:grid-cols-[230px_1fr]">
      <div className="mx-auto w-[230px] rounded-[28px] bg-[#0b0b10] p-2 shadow-[0_24px_60px_rgba(11,11,16,0.2)]">
        <div className="overflow-hidden rounded-[22px] bg-white">
          <div className="flex items-center gap-2 px-3 py-2.5">
            <Fav c={c} size={24} />
            <span className="text-[11px] font-medium leading-tight">
              tweedle
              <span className="block text-[9px] font-normal text-[var(--lh-muted)]">Sponsored</span>
            </span>
          </div>
          <div className="relative grid aspect-square place-items-center bg-[#f6f2ea]">
            <div className="h-1/2 w-3/4 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url("${c.logo}")` }} />
            <AnimatePresence mode="wait">
              <motion.span
                key={step}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute bottom-3 left-3 right-3 rounded-lg bg-white/90 px-2.5 py-1.5 text-center text-[11px] font-medium backdrop-blur"
              >
                {["Shop the new collection", "Back in stock: your favourites", "Best seller · Free delivery today"][step]}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-between px-3 py-2.5">
            <span className="text-[10px] text-[var(--lh-muted)]">tweedle.in</span>
            <span className="rounded-md bg-[#0b0b10] px-2.5 py-1 text-[10px] text-white">Shop now</span>
          </div>
        </div>
      </div>
      <div className="rounded-[20px] bg-white p-5 shadow-[0_24px_60px_rgba(11,11,16,0.12)] ring-1 ring-black/5">
        <p className="text-sm font-medium">Return on ad spend</p>
        <p className="text-xs text-[var(--lh-muted)]">Weekly · illustrative</p>
        <div className="mt-6 flex h-40 items-end gap-2">
          {bars.map((b, k) => (
            <motion.div key={k} className={`flex-1 rounded-md ${k === bars.length - 1 ? "bg-[#0b0b10]" : "bg-[var(--lh-bg)]"}`} animate={{ height: `${b * 100}%` }} transition={{ duration: 0.7, ease: EASE, delay: k * 0.04 }} />
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
          {["Prospecting", "Retargeting", "Creative tests"].map((t, k) => (
            <span key={t} className={`rounded-full px-2.5 py-1 ${k <= step ? "bg-[#0b0b10] text-white" : "bg-[var(--lh-bg)] text-[var(--lh-muted)]"}`}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const LEAD_PATH = "M0,110 C40,108 70,104 100,100 C140,95 170,92 200,80 C240,64 270,56 300,40 C330,26 360,18 400,8";

function GoogleVisual({ step }: { step: number }) {
  const c = C("kaja");
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-[20px] bg-white p-5 shadow-[0_24px_60px_rgba(11,11,16,0.12)] ring-1 ring-black/5">
        <div className="flex items-center gap-3 rounded-full border border-[#dfe1e5] px-4 py-2.5 text-[14px]">
          <Icon name="search" className="h-4 w-4 text-[var(--lh-muted)]" />
          hair transplant clinic near me
        </div>
        <div className="mt-4 flex items-start gap-3 rounded-xl p-3 ring-1 ring-black/5">
          <Fav c={c} size={28} />
          <div className="min-w-0">
            <p className="text-[11px] text-[var(--lh-muted)]">
              <span className="font-semibold text-[var(--lh-ink)]">Sponsored</span> · Kaja Hair Studio
            </p>
            <p className="mt-0.5 text-[14px] text-[#1a0dab]">Hair Restoration Consultation · Book a Free Assessment</p>
            <AnimatePresence mode="wait">
              <motion.p key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-1 text-[12px] text-[var(--lh-muted)]">
                {["Generic ad copy, shown for broad searches.", "Treatment-specific copy, shown only for high-intent searches.", "Matched landing page · Call and form tracking on."][step]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <div className="rounded-[20px] bg-white p-5 shadow-[0_24px_60px_rgba(11,11,16,0.12)] ring-1 ring-black/5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Enquiries per week</p>
          <span className="text-xs text-[var(--lh-muted)]">illustrative</span>
        </div>
        <svg viewBox="0 0 400 120" className="mt-3 h-32 w-full" aria-hidden>
          {[30, 60, 90].map((y) => (
            <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="rgba(11,11,16,0.06)" />
          ))}
          <motion.path d={LEAD_PATH} fill="none" stroke="#0b0b10" strokeWidth="2.5" strokeLinecap="round" animate={{ pathLength: [0.25, 0.6, 1][step] }} transition={{ duration: 0.9, ease: EASE }} />
        </svg>
      </div>
    </div>
  );
}

function CaseStudy({ c }: { c: CaseData }) {
  const client = C(c.client);
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-25% 0px -25% 0px" });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView || !auto || reduce) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % c.steps.length), 4200);
    return () => clearTimeout(t);
  }, [step, inView, auto, reduce, c.steps.length]);
  return (
    <section id={c.id} className="lh-card mx-auto mt-4 max-w-[1200px] scroll-mt-36 px-6 py-16 sm:px-12 sm:py-24">
      <ChapterHead n={c.n} label={c.label} title={c.title} sub={c.sub} />
      <FadeUp className="mt-8 flex flex-wrap items-center gap-3">
        <span className="flex items-center gap-2 rounded-full bg-[var(--lh-bg)] py-1 pl-1 pr-3 text-sm">
          <Fav c={client} size={26} />
          {client.name}
        </span>
        <span className="text-sm text-[var(--lh-muted)]">{client.industry}</span>
      </FadeUp>
      <div ref={ref} className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <ol className="flex flex-col gap-3">
          {c.steps.map((s, k) => {
            const on = k === step;
            return (
              <li key={s.t}>
                <button
                  type="button"
                  onClick={() => {
                    setStep(k);
                    setAuto(false);
                  }}
                  aria-current={on ? "step" : undefined}
                  className={`relative w-full overflow-hidden rounded-[20px] p-6 text-left transition-colors duration-500 ${on ? "bg-[#0b0b10] text-white" : "bg-[var(--lh-bg)] hover:bg-[#e9e9ec]"}`}
                >
                  <span className={`text-xs ${on ? "text-white/50" : "text-[var(--lh-muted)]"}`}>0{k + 1}</span>
                  <span className="mt-2 block text-xl tracking-tight">{s.t}</span>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.span
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="block overflow-hidden"
                      >
                        <span className="mt-2 block text-sm leading-relaxed text-white/70">{s.b}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {on && auto && inView && !reduce && (
                    <motion.span
                      key={`bar-${step}`}
                      className="absolute bottom-0 left-0 h-0.5 bg-white/60"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 4.2, ease: "linear" }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ol>
        <div className="rounded-[28px] bg-[var(--lh-bg)] p-4 sm:p-8">
          {c.visual === "seo" && <SeoVisual step={step} />}
          {c.visual === "meta" && <MetaVisual step={step} />}
          {c.visual === "google" && <GoogleVisual step={step} />}
        </div>
      </div>
      <div className="mt-10 grid gap-3 sm:grid-cols-3">
        {c.stats.map((s, k) => (
          <FadeUp key={s.label} delay={k * 0.06}>
            <div className="rounded-[20px] bg-[var(--lh-bg)] p-6">
              <p className="text-[2.6rem] font-normal leading-none tracking-[-0.04em]">
                <CountUp s={s} />
              </p>
              <p className="mt-3 text-sm text-[var(--lh-muted)]">{s.label}</p>
            </div>
          </FadeUp>
        ))}
      </div>
      <p className="mt-4 text-xs text-[var(--lh-muted)]">Illustrative figures. Real results are added once the client approves them.</p>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 05 Clients at a glance
// ---------------------------------------------------------------------------

function Clients() {
  return (
    <section id="clients" className="lh-card mx-auto mt-4 max-w-[1200px] scroll-mt-36 px-6 py-16 sm:px-12 sm:py-24">
      <ChapterHead n="05" label="Clients" title="Every client, at a glance" sub="What we do for each business we work with. More case studies are on the way." />
      <div className="mt-10 divide-y divide-[var(--lh-line)] border-y border-[var(--lh-line)]">
        {CLIENTS.map((c, k) => (
          <FadeUp key={c.slug} delay={k * 0.05}>
            <div className="grid items-center gap-3 py-5 sm:grid-cols-[1.2fr_1fr_1.6fr]">
              <span className="flex items-center gap-3 text-lg tracking-tight">
                <Fav c={c} size={36} />
                {c.name}
              </span>
              <span className="text-sm text-[var(--lh-muted)]">{c.industry}</span>
              <span className="flex flex-wrap gap-2 sm:justify-end">
                {c.services.map((s) => (
                  <span key={s} className="rounded-full bg-[var(--lh-bg)] px-3 py-1 text-xs">
                    {s}
                  </span>
                ))}
              </span>
            </div>
          </FadeUp>
        ))}
        <FadeUp>
          <div className="flex flex-wrap items-center justify-between gap-4 py-5">
            <span className="flex items-center gap-3 text-lg tracking-tight text-[var(--lh-muted)]">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-dashed border-black/20 text-base">+</span>
              Your business
            </span>
            <Link href="/contact/" className="lh-btn-dark !px-5 !py-2.5">
              <Roll>Start a Project</Roll>
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/** Work page body (everything between the nav and the CTA band). */
export function WorkView() {
  return (
    <>
      <Hero />
      <ChapterBar />
      <Websites />
      {CASES.map((c) => (
        <CaseStudy key={c.id} c={c} />
      ))}
      <Clients />
    </>
  );
}
