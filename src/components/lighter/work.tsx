"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SERVICES } from "@/content/services";
import { BrandMark, EASE, FadeUp, Icon, Roll, SectionHead, ServiceCard } from "./ui";

/**
 * Work / portfolio page body (2026-12-13).
 * Honesty rule: real clients only, with the work we actually did for them.
 * Empty logo slots are clearly labelled as open slots (no invented brands),
 * and case-study numbers are only added once the client has approved them.
 * To add a client: drop the logo in /public/clients/ and add an entry below.
 */

type Tag = "Website design" | "SEO & AI search" | "Paid ads" | "Content & social";

type Project = {
  client: string;
  industry: string;
  logo: string;
  panel: string; // background behind the browser window
  tile: string; // background behind the logo
  fit: "contain" | "cover";
  position?: string;
  summary: string;
  tags: Tag[];
  services: string[];
};

const PROJECTS: Project[] = [
  {
    client: "Kaja",
    industry: "Hair studio · Hair restoration",
    logo: "/clients/kaja%20Hair%20Logo.jpg",
    panel: "linear-gradient(135deg,#0d1a3d 0%,#1c3170 55%,#c9a24a 130%)",
    tile: "#132552",
    fit: "cover",
    summary:
      "Our full-service client. A new website, SEO and AI search visibility, Google and Meta ads, and social content, all run as one growth plan.",
    tags: ["Website design", "SEO & AI search", "Paid ads", "Content & social"],
    services: ["Website design", "SEO · AEO · GEO", "Google & Meta Ads", "Social & content"],
  },
  {
    client: "Tweedle",
    industry: "Ecommerce · Shopify store",
    logo: "/clients/images%201.png",
    panel: "linear-gradient(135deg,#fbf4e8 0%,#f0dcb8 100%)",
    tile: "#ffffff",
    fit: "contain",
    summary:
      "A Shopify store design, an SEO blog that brings shoppers in from Google, and Google and Meta ads that turn visitors into orders.",
    tags: ["Website design", "SEO & AI search", "Paid ads", "Content & social"],
    services: ["Shopify design", "SEO & blog content", "Meta Ads", "Google Ads"],
  },
  {
    client: "Navigate Visa Consultant",
    industry: "Visa consultancy",
    logo: "/clients/Navigate%20Visa%20Consultant%20logo.jpg",
    panel: "linear-gradient(135deg,#f4f5f9 0%,#dfe3ee 100%)",
    tile: "#ffffff",
    fit: "cover",
    position: "center 40%",
    summary:
      "A clear, fast website built to rank, plus SEO and AI search work so people asking Google or ChatGPT about visas can find them.",
    tags: ["Website design", "SEO & AI search"],
    services: ["Website design", "SEO · AEO · GEO"],
  },
  {
    client: "Canbridge",
    industry: "Immigration · Education · Resettlement",
    logo: "/clients/images%205.jpg",
    panel: "linear-gradient(135deg,#eef1f8 0%,#d9dff0 100%)",
    tile: "#ffffff",
    fit: "contain",
    summary:
      "A website that explains each service simply, and social content that keeps the brand in front of families planning a move.",
    tags: ["Website design", "Content & social"],
    services: ["Website design", "Social & content"],
  },
];

const FILTERS: Array<"All" | Tag> = ["All", "Website design", "SEO & AI search", "Paid ads", "Content & social"];

// Open logo slots, shown as clearly labelled placeholders until real logos are added.
const OPEN_SLOTS = 4;

function LogoImage({ p, sizes, pad = "p-6" }: { p: Project; sizes: string; pad?: string }) {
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

function LogoWall() {
  return (
    <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-16 sm:px-12">
      <FadeUp className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="lh-pill">Brands we work with</span>
          <h2 className="mt-5 max-w-xl text-[2rem] leading-[1.05] tracking-[-0.035em] sm:text-[2.6rem]">Real businesses, real work</h2>
        </div>
        <p className="max-w-sm text-sm text-[var(--lh-muted)]">Every logo here is a client we&apos;ve worked with. More are on the way.</p>
      </FadeUp>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {PROJECTS.map((p, i) => (
          <FadeUp key={p.client} delay={i * 0.05}>
            <div className="relative aspect-[3/2] overflow-hidden rounded-[20px] ring-1 ring-black/5" style={{ background: p.tile }}>
              <LogoImage p={p} sizes="(min-width: 640px) 25vw, 50vw" pad="p-4" />
            </div>
          </FadeUp>
        ))}
        {Array.from({ length: OPEN_SLOTS }, (_, i) => (
          <FadeUp key={`slot-${i}`} delay={(PROJECTS.length + i) * 0.05}>
            <Link
              href="/contact/"
              className="group grid aspect-[3/2] place-items-center rounded-[20px] border border-dashed border-[rgba(11,11,16,0.16)] bg-[var(--lh-bg)] text-center transition-colors hover:border-[var(--lh-brand)]"
            >
              <span className="text-sm text-[var(--lh-muted)] group-hover:text-[var(--lh-ink)]">
                Your logo here
                <span className="mt-1 block text-[11px]">Become our next client</span>
              </span>
            </Link>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] p-5 sm:p-9" style={{ background: p.panel }}>
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl bg-white shadow-[0_24px_60px_rgba(11,11,16,0.22)] transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.015]">
          <div className="flex shrink-0 items-center gap-2 border-b border-black/5 bg-[#f6f7fb] px-3 py-2">
            <span className="flex gap-1" aria-hidden>
              <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
              <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
              <span className="h-2 w-2 rounded-full bg-[#28c840]" />
            </span>
            <span className="mx-auto truncate rounded-md bg-white px-3 py-0.5 text-[10px] text-[var(--lh-muted)] ring-1 ring-black/5">{p.client}</span>
          </div>
          <div className="relative flex-1" style={{ background: p.tile }}>
            <LogoImage p={p} sizes="(min-width: 768px) 45vw, 90vw" pad="p-8 sm:p-12" />
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col px-1 pt-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-2xl font-medium tracking-tight">{p.client}</h3>
          <span className="text-sm text-[var(--lh-muted)]">{p.industry}</span>
        </div>
        <p className="mt-3 flex-1 leading-relaxed text-[var(--lh-muted)]">{p.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.services.map((s) => (
            <span key={s} className="rounded-full bg-[var(--lh-bg)] px-3 py-1 text-xs">
              {s}
            </span>
          ))}
        </div>
        <p className="mt-4 text-xs text-[var(--lh-muted)]">Full case study coming soon</p>
      </div>
    </article>
  );
}

function NextProjectCard() {
  return (
    <article className="flex h-full flex-col">
      <Link
        href="/contact/"
        className="group relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[24px] border border-dashed border-[rgba(11,11,16,0.16)] bg-[var(--lh-bg)] p-8 text-center transition-colors hover:border-[var(--lh-brand)]"
      >
        <div>
          <BrandMark className="mx-auto h-12 w-12" />
          <p className="mt-5 text-2xl tracking-[-0.02em]">Your business could be next</p>
          <p className="mx-auto mt-2 max-w-xs text-sm text-[var(--lh-muted)]">Tell us what you want more of and we&apos;ll show you how we&apos;d get it.</p>
          <span className="lh-btn-dark mt-6">
            <Roll>Start a Project</Roll>
          </span>
        </div>
      </Link>
      <div className="px-1 pt-5">
        <h3 className="text-2xl font-medium tracking-tight">Your brand</h3>
        <p className="mt-3 leading-relaxed text-[var(--lh-muted)]">Websites, SEO, AI search, ads and content, planned around your goals.</p>
      </div>
    </article>
  );
}

function ProjectGrid() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const shown = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(filter));
  return (
    <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12 sm:py-24">
      <SectionHead
        pill="Selected work"
        title="Websites and growth we've delivered"
        sub="Filter by the kind of work you need. Each project shows exactly what we did for that business."
      />
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-lg px-3.5 py-2 text-sm transition-colors ${filter === f ? "bg-[#0b0b10] text-white" : "bg-[var(--lh-bg)] text-[var(--lh-muted)] hover:text-[var(--lh-ink)]"}`}
          >
            {f}
          </button>
        ))}
      </div>
      <motion.div layout className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.div key={p.client} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.4, ease: EASE }}>
              <ProjectCard p={p} />
            </motion.div>
          ))}
          <motion.div key="next" layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, ease: EASE }}>
            <NextProjectCard />
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

const KAJA_STEPS = [
  { t: "Website design", b: "A new website that explains each service clearly and makes it easy to book or enquire." },
  { t: "SEO, AEO and GEO", b: "Work to help Kaja show up on Google, in Google's AI answers and in tools like ChatGPT when people look for hair restoration." },
  { t: "Google and Meta ads", b: "Ads that reach people actively looking for hair treatments, with tracking so every enquiry can be traced back." },
  { t: "Social and content", b: "Regular content that keeps the brand visible and builds trust before people get in touch." },
];

function FeaturedCase() {
  const kaja = PROJECTS[0];
  return (
    <section className="relative mx-auto mt-4 max-w-[1200px] overflow-hidden rounded-[32px] bg-[#0b0b10] px-6 py-20 text-white sm:px-12 sm:py-24">
      <div aria-hidden className="lh-gradient absolute -bottom-40 -right-40 h-96 w-96 rounded-full opacity-40 blur-3xl" />
      <div className="relative grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <FadeUp className="lg:sticky lg:top-28">
          <span className="inline-flex rounded-[10px] bg-white/10 px-3 py-1.5 text-sm">Featured case study</span>
          <h2 className="mt-6 text-[2.2rem] font-normal leading-[1.05] tracking-[-0.04em] sm:text-[3.2rem]">
            Kaja: one partner for the whole growth journey
          </h2>
          <p className="mt-5 max-w-md text-white/65">
            Instead of hiring a web designer, an SEO agency and an ads freelancer separately, Kaja works with one team. Every channel is
            planned together, so the website, search, ads and content all push in the same direction.
          </p>
          <div className="relative mt-8 aspect-[4/3] max-w-sm overflow-hidden rounded-[24px] ring-1 ring-white/10" style={{ background: kaja.tile }}>
            <LogoImage p={kaja} sizes="384px" />
          </div>
        </FadeUp>
        <div className="flex flex-col gap-4">
          <p className="text-sm text-white/50">What we did</p>
          {KAJA_STEPS.map((s, i) => (
            <FadeUp key={s.t} delay={i * 0.06}>
              <div className="rounded-[24px] bg-white/[0.06] p-7 ring-1 ring-white/10">
                <span className="text-sm text-white/40">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-medium tracking-tight">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{s.b}</p>
              </div>
            </FadeUp>
          ))}
          <FadeUp>
            <div className="lh-gradient flex items-start gap-4 rounded-[24px] p-7">
              <Icon name="chart" className="mt-0.5 h-6 w-6 shrink-0" />
              <div>
                <h3 className="text-xl font-medium tracking-tight">Results</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  Full results are coming soon. We only publish numbers our clients have approved, so you can trust every figure you see here.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function ServicesStrip() {
  return (
    <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12 sm:py-24">
      <SectionHead pill="What we can do for you" title="The same work, for your business" sub="Every project above is built from these services. Pick one, or combine them into one growth plan." center />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => (
          <ServiceCard key={s.slug} s={s} delay={(i % 4) * 0.05} />
        ))}
      </div>
    </section>
  );
}

/** Work page body (between the hero and the CTA band). */
export function WorkView() {
  return (
    <>
      <LogoWall />
      <ProjectGrid />
      <FeaturedCase />
      <ServicesStrip />
    </>
  );
}
