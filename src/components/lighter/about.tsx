"use client";

import Link from "next/link";
import { BrandMark, FadeUp, Icon, Roll, SectionHead } from "./ui";

/** About page body (between the hero/dashboard and the CTA band). */

const JOURNEY = [
  { t: "SEO, from the ground up", b: "Started in an agency doing on-page and off-page SEO: audits, content, links, rankings." },
  { t: "Building websites", b: "Three years designing and building WordPress sites, learning what makes a page fast, findable and convincing." },
  { t: "Leading a dev team", b: "Led a team of WordPress developers, shipping client sites to deadlines and standards." },
  { t: "Marketing and automation", b: "Moved into running marketing, paid ads and automation alongside design, plus freelance SEO the whole way through." },
  { t: "Boost Web Digital", b: "Brought it together into one agency: SEO, AI search visibility and paid growth, run by people who do the work." },
];

const PRINCIPLES = [
  { icon: "chart" as const, t: "Revenue over vanity metrics", b: "Reports lead with leads, sales and cost per result, not impressions and screenshots." },
  { icon: "spark" as const, t: "Built for AI search", b: "Every page we touch is structured for Google, AI Overviews, ChatGPT and Perplexity together." },
  { icon: "doc" as const, t: "Honest by default", b: "No fake reviews, no invented case studies, no guaranteed rankings. If we don't know, we say so." },
  { icon: "target" as const, t: "Month to month", b: "No lock-in contracts. Accounts, sites and data stay in your name. We keep you by getting results." },
];

export function AboutView() {
  return (
    <>
      {/* Story */}
      <section className="lh-card lh-dots mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <FadeUp>
            <span className="lh-pill">Our story</span>
            <h2 className="mt-6 text-[2.2rem] font-normal leading-[1.05] tracking-[-0.04em] sm:text-[3.2rem]">Search changed. Most agencies didn&apos;t.</h2>
            <div className="mt-6 space-y-4 text-[var(--lh-muted)] sm:text-lg">
              <p>
                Buyers no longer just scroll ten blue links. They read an AI Overview, ask ChatGPT for a recommendation, compare options on
                Perplexity, then click an ad or a result they already trust. Ranking on Google is still essential, but it isn&apos;t the
                whole job anymore.
              </p>
              <p>
                Boost Web Digital was founded by Ritik Malhotra to cover that whole path in one plan: SEO and technical SEO to rank, AEO and
                GEO to be the answer AI tools quote, and Google and Meta Ads to turn demand into revenue now.
              </p>
              <p>
                We&apos;re a small, senior team based in Amritsar, India, working with brands worldwide. You talk to the people doing the
                work, not an account manager relaying messages.
              </p>
            </div>
          </FadeUp>
          <FadeUp delay={0.12} className="lg:sticky lg:top-28">
            <div className="lh-gradient relative overflow-hidden rounded-[28px] p-7 text-white">
              <div aria-hidden className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:18px_18px]" />
              <BrandMark variant="inverse" className="relative h-11 w-11" />
              <p className="relative mt-8 text-sm text-white/80">At a glance</p>
              <ul className="relative mt-3 flex flex-col gap-2.5">
                {["Founded by Ritik Malhotra", "Based in Amritsar, India", "Clients worldwide, priced in USD", "SEO · AEO · GEO · Paid ads · Web", "White-label partner for agencies"].map((o) => (
                  <li key={o} className="flex items-center gap-3 rounded-2xl bg-white/15 px-4 py-3 backdrop-blur">
                    <Icon name="check" className="h-4 w-4 shrink-0" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Founder journey */}
      <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="lh-pill">Founder</span>
            <h2 className="mt-6 text-[2.4rem] font-normal leading-[1.02] tracking-[-0.045em] sm:text-[3.4rem]">
              Ritik Malhotra
              <br />
              <span className="text-[#9a9aa4]">Founder</span>
            </h2>
            <p className="mt-5 max-w-sm text-[var(--lh-muted)]">
              A multimedia and design graduate who has worked in search, websites and marketing his whole career, and still loves the
              data and the consumer psychology behind every click.
            </p>
            <a href="mailto:ritik@boostwebdigital.com" className="lh-btn-light mt-8">
              <Roll>Email Ritik</Roll>
            </a>
          </div>
          <ol className="relative flex flex-col gap-4">
            {JOURNEY.map((j, i) => (
              <FadeUp key={j.t}>
                <li className="rounded-[24px] bg-[var(--lh-bg)] p-7 sm:p-8">
                  <span className="text-sm text-[var(--lh-muted)]">0{i + 1}</span>
                  <h3 className="mt-3 text-2xl font-medium tracking-tight">{j.t}</h3>
                  <p className="mt-2 leading-relaxed text-[var(--lh-muted)]">{j.b}</p>
                </li>
              </FadeUp>
            ))}
          </ol>
        </div>
      </section>

      {/* Principles (dark) */}
      <section className="relative mx-auto mt-4 max-w-[1200px] overflow-hidden rounded-[32px] bg-[#0b0b10] px-6 py-20 text-white sm:px-12 sm:py-24">
        <div aria-hidden className="lh-gradient absolute -bottom-40 -right-40 h-96 w-96 rounded-full opacity-40 blur-3xl" />
        <FadeUp className="relative">
          <span className="inline-flex rounded-[10px] bg-white/10 px-3 py-1.5 text-sm">How we work</span>
          <h2 className="mt-6 max-w-3xl text-[2.2rem] font-normal leading-[1.05] tracking-[-0.04em] sm:text-[3.2rem]">Four things we won&apos;t compromise on</h2>
        </FadeUp>
        <div className="relative mt-12 grid gap-4 md:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <FadeUp key={p.t} delay={(i % 2) * 0.08}>
              <div className="h-full rounded-[24px] bg-white/[0.06] p-7 ring-1 ring-white/10">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10">
                  <Icon name={p.icon} />
                </span>
                <h3 className="mt-6 text-xl font-medium tracking-tight">{p.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{p.b}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Who we work with */}
      <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12 sm:py-24">
        <SectionHead pill="Work with us" title="Two ways to work together" center />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <FadeUp>
            <div className="group flex h-full flex-col rounded-[28px] bg-[var(--lh-bg)] p-8 transition-colors duration-500 hover:bg-[#0b0b10] hover:text-white sm:p-10">
              <p className="text-sm text-[var(--lh-muted)] group-hover:text-white/60">For brands</p>
              <h3 className="mt-4 text-[1.9rem] leading-[1.1] tracking-[-0.03em]">Grow your traffic, AI visibility and leads</h3>
              <p className="mt-4 flex-1 text-[var(--lh-muted)] group-hover:text-white/70">
                One team for SEO, AEO, GEO, paid ads and your website, with one plan and one report tied to revenue.
              </p>
              <Link href="/services/" className="lh-btn-dark mt-8 self-start group-hover:bg-white group-hover:text-[#0b0b10]">
                <Roll>See our services</Roll>
              </Link>
            </div>
          </FadeUp>
          <FadeUp delay={0.08}>
            <div className="group flex h-full flex-col rounded-[28px] bg-[var(--lh-bg)] p-8 transition-colors duration-500 hover:bg-[#0b0b10] hover:text-white sm:p-10">
              <p className="text-sm text-[var(--lh-muted)] group-hover:text-white/60">For agencies</p>
              <h3 className="mt-4 text-[1.9rem] leading-[1.1] tracking-[-0.03em]">White-label SEO, AEO and GEO</h3>
              <p className="mt-4 flex-1 text-[var(--lh-muted)] group-hover:text-white/70">
                You keep the client relationship; we deliver the search work under your brand, with reports you can send as your own.
              </p>
              <Link href="/contact/" className="lh-btn-dark mt-8 self-start group-hover:bg-white group-hover:text-[#0b0b10]">
                <Roll>Become a partner</Roll>
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
