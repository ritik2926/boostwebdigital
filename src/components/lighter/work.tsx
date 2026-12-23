"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE, FadeUp, Icon } from "./ui";
import { FeaturedCase } from "./case-tweedle";

/**
 * Work page body (2026-12-23, v5). Title, featured case study, website
 * designs in two staggered columns, client list, questions, audit form.
 * Neutral page: the colour comes from the projects, not from us.
 *
 * Honesty rule: clients, website designs and case-study numbers are real.
 * To add a case study, build its page under /case-study/ and place its
 * card next to FeaturedCase.
 */

const INK = "#0b0b10";
const PAPER = "#f7f7fb";
const BLOCK = "relative overflow-hidden rounded-[28px]";
const H2 = "text-balance text-[2.8rem] font-semibold leading-[0.95] tracking-[-0.06em] sm:text-[5rem]";

type Site = { name: string; industry: string; img: string; w: number; h: number; about: string; ground: string; wide?: string };

/** ground = a colour taken from the site itself. wide = width of a screenshot shown whole. */
const LEFT: Site[] = [
  {
    name: "Navigate Visa Consultant",
    industry: "Visa and immigration, Amritsar",
    img: "/work/navigate.jpg",
    w: 558,
    h: 927,
    ground: "#c4262e",
    about: "Study, tourist and work visas each get their own route, and every one ends in an appointment request.",
  },
  {
    name: "Servel India",
    industry: "Cable and wire manufacturer",
    img: "/work/servel.jpg",
    w: 800,
    h: 655,
    ground: "#22335a",
    wide: "84%",
    about: "Products, facilities and certifications in one place, for buyers checking a supplier.",
  },
  {
    name: "Boom Media",
    industry: "Photography and video studio",
    img: "/work/boom.jpg",
    w: 475,
    h: 920,
    ground: "#f2c230",
    about: "The work and the photographers come first. The contact form sits right under them.",
  },
  {
    name: "Melbourne Logistics",
    industry: "Freight and logistics, Melbourne",
    img: "/work/melbourne.jpg",
    w: 680,
    h: 730,
    ground: "#39424a",
    wide: "60%",
    about: "A shipping quote form in the first screen, so nobody has to hunt for a price.",
  },
];

const RIGHT: Site[] = [
  {
    name: "Freshfiber Clean",
    industry: "Cleaning services, Hartford, CT",
    img: "/work/freshfiber.jpg",
    w: 585,
    h: 940,
    ground: "#a9c77b",
    about: "One card per cleaning service, with a call button on the first screen.",
  },
  {
    name: "Babe to Bride",
    industry: "Bridal makeup artist and academy",
    img: "/work/babetobride.jpg",
    w: 600,
    h: 883,
    ground: "#14392b",
    about: "Brides see the looks and the artist first. Bookings and courses follow.",
  },
  {
    name: "Arsh Hair & Beauty Studio",
    industry: "Salon",
    img: "/work/arsh.jpg",
    w: 920,
    h: 555,
    ground: "#e3bdb8",
    wide: "84%",
    about: "An appointment bar built into the first screen.",
  },
  {
    name: "Redome AI",
    industry: "AI calling agent for clinics",
    img: "/work/redome.jpg",
    w: 515,
    h: 770,
    ground: "#a9c4dc",
    about: "Explains an AI phone agent to hospital staff in plain words, then asks for a demo.",
  },
];

const COUNT = LEFT.length + RIGHT.length;

// ---------------------------------------------------------------------------
// 1. Title and featured case study
// ---------------------------------------------------------------------------

function Top() {
  return (
    <section className={`${BLOCK} bg-white px-5 pb-16 pt-12 sm:px-10 sm:pb-24 sm:pt-16`} style={{ color: INK }}>
      <div className="mx-auto max-w-[1380px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="lg:col-span-8">
            <span className="-ml-[0.04em] block text-[34vw] font-semibold leading-[0.8] tracking-[-0.075em] sm:text-[14rem] xl:text-[19rem]">Work</span>{" "}
            <span className="mt-8 block text-[1.35rem] font-medium leading-tight tracking-[-0.03em] sm:text-[2rem]">Ecommerce case studies and website design</span>
          </h1>
          <div className="lg:col-span-4">
            <p className="max-w-[420px] text-[17px] leading-relaxed text-[var(--lh-muted)]">
              Results come from the client&apos;s own dashboards, with the dates we compared. The websites are ones we designed.
            </p>
            <ul className="mt-6 border-t border-black/15 text-[16px] font-medium">
              {[
                { n: 1, label: "Case study", href: "#cases" },
                { n: COUNT, label: "Website designs", href: "#websites" },
              ].map((l) => (
                <li key={l.href} className="border-b border-black/15">
                  <a href={l.href} className="flex items-center gap-4 py-3.5 hover:text-[var(--lh-brand)]">
                    <span className="w-6 tabular-nums">{l.n}</span>
                    {l.label}
                    <Icon name="arrow" className="ml-auto h-4 w-4 rotate-90" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div id="cases" className="mt-12 scroll-mt-28 sm:mt-16">
          <FeaturedCase />
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 2. Website designs
// ---------------------------------------------------------------------------

function SiteCard({ s }: { s: Site }) {
  return (
    <FadeUp>
      <article className="group">
        <div className={`relative overflow-hidden rounded-[20px] ${s.wide ? "aspect-[4/3]" : "aspect-[5/6]"}`} style={{ background: s.ground }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={s.img}
            alt={`${s.name} website design`}
            width={s.w}
            height={s.h}
            loading="lazy"
            style={{ width: s.wide ?? "76%" }}
            className={`absolute left-1/2 h-auto -translate-x-1/2 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.45)] transition-transform duration-700 ease-out motion-reduce:transition-none ${
              s.wide ? "top-1/2 -translate-y-1/2 rounded-[10px]" : "top-[9%] rounded-t-[10px] group-hover:-translate-y-[3%]"
            }`}
          />
        </div>
        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="text-[1.7rem] font-semibold leading-none tracking-[-0.045em] sm:text-[2.2rem]">{s.name}</h3>
          <span className="text-[14px] text-[var(--lh-muted)]">{s.industry}</span>
        </div>
        <p className="mt-3 max-w-[520px] text-[16px] leading-relaxed text-[var(--lh-muted)]">{s.about}</p>
      </article>
    </FadeUp>
  );
}

function Websites() {
  return (
    <section id="websites" className={`${BLOCK} mt-3 scroll-mt-24 px-5 py-20 sm:px-10 sm:py-28`} style={{ background: PAPER, color: INK }}>
      <div className="mx-auto max-w-[1380px]">
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-x-10">
          <div className="flex flex-col gap-14 sm:gap-20">
            <h2 className={H2}>Website design</h2>
            {LEFT.map((s) => (
              <SiteCard key={s.name} s={s} />
            ))}
          </div>
          <div className="flex flex-col gap-14 sm:gap-20">
            {RIGHT.map((s) => (
              <SiteCard key={s.name} s={s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 3. Clients (small marks cropped from each logo)
// ---------------------------------------------------------------------------

const CLIENTS = [
  { name: "Tweedle", industry: "Shopify store", does: "Meta Ads, SEO, blog, social", logo: "/clients/images%201.png", bg: "#ffffff", size: "330%", pos: "3% 55%" },
  { name: "Kaja Hair Studio", industry: "Hair restoration", does: "Website, SEO and AI search, ads, social", logo: "/clients/kaja%20Hair%20Logo.jpg", bg: "#132552", size: "230%", pos: "22% 40%" },
  { name: "Navigate Visa Consultant", industry: "Visa and immigration", does: "Website, SEO and AI search", logo: "/clients/Navigate%20Visa%20Consultant%20logo.jpg", bg: "#ffffff", size: "330%", pos: "48% 40%" },
  { name: "Canbridge", industry: "Immigration and education", does: "Website, social", logo: "/clients/images%205.jpg", bg: "#ffffff", size: "210%", pos: "50% 18%" },
];

function Clients() {
  return (
    <section className={`${BLOCK} mt-3 bg-white px-5 py-20 sm:px-10 sm:py-28`} style={{ color: INK }}>
      <div className="mx-auto grid max-w-[1380px] gap-10 lg:grid-cols-12">
        <h2 className="text-balance text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.055em] sm:text-[4rem] lg:col-span-4">What clients hire us for</h2>
        <ul className="lg:col-span-8">
          {CLIENTS.map((c) => (
            <li key={c.name} className="grid grid-cols-[44px_1fr] items-center gap-x-4 gap-y-1 border-t border-black/15 py-6 last:border-b sm:grid-cols-[44px_1.1fr_1fr]">
              <span
                aria-hidden
                className="h-11 w-11 rounded-full ring-1 ring-black/10"
                style={{ backgroundColor: c.bg, backgroundImage: `url("${c.logo}")`, backgroundSize: c.size, backgroundPosition: c.pos, backgroundRepeat: "no-repeat" }}
              />
              <span>
                <span className="block text-[1.3rem] font-semibold leading-tight tracking-[-0.035em] sm:text-[1.5rem]">{c.name}</span>
                <span className="block text-[14px] text-[var(--lh-muted)]">{c.industry}</span>
              </span>
              <span className="col-start-2 text-[16px] leading-snug sm:col-start-3">{c.does}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 4. Questions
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
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className={`${BLOCK} mt-3 px-5 py-20 sm:px-10 sm:py-28`} style={{ background: PAPER, color: INK }}>
      <div className="mx-auto grid max-w-[1380px] gap-10 lg:grid-cols-12">
        <h2 className="text-balance text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.055em] sm:text-[4rem] lg:col-span-4">Before you get in touch</h2>
        <div className="lg:col-span-8">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-t border-black/15 last:border-b">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-[1.1rem] font-semibold tracking-[-0.025em] sm:text-[1.3rem]"
                  >
                    {f.q}
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }} className="shrink-0">
                      <Icon name="plus" className="h-5 w-5" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[720px] pb-6 text-[16px] leading-relaxed text-[var(--lh-muted)]">{f.a}</p>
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
// 5. Audit form
// ---------------------------------------------------------------------------

function Closing() {
  return (
    <section className={`${BLOCK} mt-3 px-5 py-20 text-white sm:px-10 sm:py-28`} style={{ background: INK }}>
      <div className="mx-auto grid max-w-[1380px] gap-10 lg:grid-cols-12 lg:items-end">
        <h2 className={`${H2} lg:col-span-7`}>Your site could be the next one here</h2>
        <div className="min-w-0 lg:col-span-5">
          <p className="max-w-[460px] text-[17px] leading-relaxed text-white/75">
            Send us your website for a free growth audit. We&apos;ll look at your site, search and ads, and show you what to fix first.
          </p>
          <form action="/contact/" method="get" className="mt-6 flex flex-col gap-2 sm:flex-row">
            <label htmlFor="work-website" className="sr-only">
              Your website
            </label>
            <input
              id="work-website"
              name="website"
              placeholder="yourwebsite.com"
              className="h-14 w-full min-w-0 shrink-0 rounded-full sm:w-auto sm:flex-1 sm:shrink bg-white px-6 text-[16px] text-[#0b0b10] outline-none placeholder:text-[#6c6c78] focus-visible:ring-4 focus-visible:ring-white/40"
            />
            <button type="submit" className="h-14 shrink-0 rounded-full bg-white px-6 text-[16px] font-medium text-[#0b0b10] transition-colors hover:bg-[#dfe3fa]">
              Get my audit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export function WorkView() {
  return (
    <div>
      <Top />
      <Websites />
      <Clients />
      <Faq />
      <Closing />
    </div>
  );
}
