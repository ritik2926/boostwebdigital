"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { EASE, FadeUp, Icon, Roll } from "./ui";
import { TWEEDLE as T, shot } from "@/content/tweedle";

// Same palette and block shape as the Work page (work.tsx).
const INK = "#0b0b10";
const PAPER = "#f7f7fb";
// Tweedle's own colours: rust from its studio photos, maroon from its store.
const RUST = "#a3451c";
const MAROON = "#3d0a14";
const SAND = "#f4ede4";
const SOFT = "#ead9cc";
const BLOCK = "relative overflow-hidden rounded-[28px]";
const PAD = "px-5 py-20 sm:px-10 sm:py-28";
const H2 = "text-balance text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.055em] sm:text-[4rem]";

/** Product photo from Tweedle's Shopify CDN, which resizes and serves WebP. */
export function Shot({ file, alt, className = "", eager = false, sizes }: { file: string; alt: string; className?: string; eager?: boolean; sizes: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={shot(file, 800)}
      srcSet={[400, 800, 1400, 2200].map((w) => `${shot(file, w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      className={`object-cover ${className}`}
    />
  );
}

function Hero() {
  return (
    <section className={`${BLOCK} text-white`} style={{ background: INK }}>
      <div className="mx-auto max-w-[1460px] px-5 pt-10 sm:px-10">
        <nav aria-label="Breadcrumb" className="text-[13px] text-white/60">
          <Link href="/work/" className="hover:text-white">
            Work
          </Link>
          <span aria-hidden className="mx-2">
            /
          </span>
          <span aria-current="page" className="text-white">
            Tweedle
          </span>
        </nav>
        <div className="mt-8 grid gap-10 pb-12 lg:grid-cols-12 lg:items-end">
          <motion.h1
            initial={{ y: 30 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="font-semibold leading-[0.86] tracking-[-0.06em] lg:col-span-8"
          >
            <span className="mb-6 block text-[1.35rem] font-medium leading-none tracking-[-0.03em] text-white/85 sm:text-[2.3rem]">Tweedle ecommerce case study</span>{" "}
            <span className="-ml-[0.05em] block text-[29vw] sm:text-[11rem] xl:text-[14rem]">18.5x</span>{" "}
            <span className="mt-4 block text-[2.3rem] leading-none tracking-[-0.05em] sm:text-[4rem]">the orders of last winter</span>
          </motion.h1>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="text-[17px] leading-snug text-white/85">
              Tweedle is a Shopify store selling shawls, stoles and mufflers across India. We took over its Meta Ads and SEO on 1 November, at the start of a season that
              lasts about three months.
            </p>
            <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-5 text-[14px]">
              {[
                ["Client", "Tweedle, tweedle.in"],
                ["Store", "Shopify, India"],
                ["Services", T.services],
                ["Results period", "1 Nov – 22 Dec 2026"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-white/55">{k}</dt>
                  <dd className="mt-0.5 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <div className="flex h-[300px] bg-[#8a421f] sm:h-[400px] 2xl:h-[560px]">
        {T.rust.map((p, i) => (
          <Shot
            key={p.file}
            file={p.file}
            alt={p.alt}
            eager
            sizes="(min-width: 768px) 20vw, 50vw"
            className={`h-full min-w-0 flex-1 object-[50%_3%] ${i > 2 ? "hidden md:block" : i > 1 ? "hidden sm:block" : ""}`}
          />
        ))}
      </div>
    </section>
  );
}

function Results() {
  return (
    <section className={`${BLOCK} mt-3 px-5 py-14 sm:px-10 sm:py-20`} style={{ background: "#fff", color: INK }}>
      <div className="mx-auto max-w-[1380px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="text-balance text-[1.9rem] font-semibold leading-[1.03] tracking-[-0.045em] sm:text-[2.6rem]">Meta Ads results: every rupee now brings back 4.5 in sales</h2>
            <ol className="mt-8 space-y-3">
              {T.roas.map(([month, x], i) => (
                <li key={month} className="grid grid-cols-[84px_1fr] items-center gap-3 text-[15px]">
                  <span>{month}</span>
                  <span
                    className="flex h-12 items-center justify-end rounded-[10px] px-3 text-[1.3rem] font-semibold tracking-[-0.04em]"
                    style={{ width: `${(x / 4.5) * 100}%`, background: i === 2 ? RUST : SOFT, color: i === 2 ? "#fff" : INK }}
                  >
                    {x}x
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <dl className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 sm:gap-x-8 lg:col-span-7 lg:content-end">
            {T.results.map((r) => (
              <div key={r.label} className="flex flex-col-reverse justify-end border-t border-black/15 pt-5">
                <dt>
                  <span className="mt-4 block text-[17px] font-semibold leading-tight">{r.label}</span>
                  <span className="mt-1 block text-[14px] leading-snug text-[var(--lh-muted)]">{r.note}</span>
                </dt>
                <dd className="text-[3.4rem] font-semibold leading-none tracking-[-0.06em] sm:text-[4.6rem]">{r.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Season() {
  return (
    <section className={`${BLOCK} mt-3 ${PAD}`} style={{ background: PAPER }}>
      <div className="mx-auto grid max-w-[1380px] gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <h2 className={H2}>A three-month season leaves no time to warm up</h2>
          <div className="mt-7 max-w-[560px] space-y-4 text-[17px] leading-relaxed text-[var(--lh-muted)]">
            <p>
              Shawls and mufflers sell mostly from November to January. If the ads take six weeks to settle, half the season is gone.
            </p>
            <p>
              Tweedle had good products and photos, but few online orders the winter before. Search brought only a trickle of
              visitors.
            </p>
            <p className="font-medium text-[var(--lh-ink)]">So we ran two jobs at once: ads for orders this week, and search for orders that don&apos;t need an ad.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:col-span-6">
          <Shot file="Shawls_2.png" alt="Man in a Tweedle Jamawar shawl" sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[3/4] w-full rounded-[18px] bg-[#e6c79a]" />
          <Shot file="Mufflers.jpg" alt="Man in a maroon Tweedle muffler and sunglasses" sizes="(min-width: 1024px) 25vw, 50vw" className="mt-10 aspect-[3/4] w-full rounded-[18px] bg-[#e6c79a]" />
        </div>
      </div>
    </section>
  );
}

const SCREENS = [
  { file: "tweedle-home", alt: "Tweedle Shopify website homepage with the Royal Signature men's shawl banner", cap: "Homepage: one product story, with every category in the menu above it" },
  { file: "tweedle-categories", alt: "Shop by Category and best sellers on the Tweedle Shopify homepage", cap: "Next scroll: six categories by photo, then the best sellers" },
  { file: "tweedle-collection", alt: "Shawls for Men collection page on tweedle.in with filters and product photos", cap: "Collection page: filters for price, colour and stock beside large photos" },
];

function StoreDesign() {
  return (
    <section className={`${BLOCK} mt-3 ${PAD}`} style={{ background: SAND }}>
      <div className="mx-auto max-w-[1380px]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className={`${H2} lg:col-span-7`}>Shopify website design that gets shoppers to a product fast</h2>
          <p className="text-[17px] leading-relaxed text-[var(--lh-muted)] lg:col-span-5">
            Ads and search only pay off if the store does its job. On tweedle.in the photos do the selling, and any category is one tap from the homepage.
          </p>
        </div>
        <div className="mt-12 grid gap-x-4 gap-y-8 md:grid-cols-2">
          {SCREENS.map((s, i) => (
            <figure key={s.file} className={i === 0 ? "md:col-span-2" : ""}>
              <div className="overflow-hidden rounded-[16px] bg-white ring-1 ring-black/10">
                <div aria-hidden className="flex h-9 items-center gap-1.5 border-b border-black/10 px-4">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-2.5 w-2.5 rounded-full bg-black/15" />
                  ))}
                  <span className="ml-3 text-[12px] text-[var(--lh-muted)]">tweedle.in</span>
                </div>
                {/* The first box trims the browser edge; the other two crop the empty side margins. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/work/${s.file}.jpg`} alt={s.alt} width={1568} height={778} loading="lazy" className={`w-full object-cover ${i === 0 ? "aspect-[1540/778] object-left" : "aspect-[1000/778] object-center"}`} />
              </div>
              <figcaption className="mt-3 text-[15px] leading-snug text-[var(--lh-muted)]">{s.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ title, body, children, className = "" }: { title: string; body: string; children: React.ReactNode; className?: string }) {
  return (
    <FadeUp className={className}>
      <article className="flex h-full flex-col rounded-[20px] bg-white p-6 sm:p-9">
        <h3 className="text-[1.7rem] font-semibold leading-[1.05] tracking-[-0.045em] sm:text-[2.1rem]">{title}</h3>
        <p className="mt-3 max-w-[560px] text-[16px] leading-relaxed text-[var(--lh-muted)]">{body}</p>
        <div className="mt-auto pt-8">{children}</div>
      </article>
    </FadeUp>
  );
}

function Strategy() {
  const reduce = useReducedMotion();
  return (
    <section className={`${BLOCK} mt-3 ${PAD}`} style={{ background: PAPER }}>
      <div className="mx-auto max-w-[1380px]">
        <h2 className={`${H2} max-w-[900px]`}>What we did: Meta Ads, Shopify SEO and social</h2>
        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <Card
            className="lg:col-span-7"
            title="Meta Ads: one job per campaign"
            body="We judge campaigns on what an order costs, not on likes, and switch off the weak ones. Of 14 sales campaigns since October, 5 are still running. These four bring most of the orders."
          >
            <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4">
              {T.campaigns.map((c) => (
                <li key={c.name}>
                  <Shot file={c.file} alt="" sizes="(min-width: 1024px) 17vw, 30vw" className="aspect-[4/5] w-full rounded-[12px] bg-[#e6c79a]" />
                  <span className="mt-3 block text-[1.9rem] font-semibold leading-none tracking-[-0.05em]" style={{ color: RUST }}>
                    {c.roas}
                  </span>
                  <span className="mt-2 block text-[15px] font-semibold leading-tight">{c.name}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-[var(--lh-muted)]">{c.job}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[13px] text-[var(--lh-muted)]">Sales for every rupee spent, 1 Oct – 23 Dec 2026.</p>
          </Card>
          <Card
            className="lg:col-span-5"
            title="Shopify SEO: pages where buyers land"
            body="People search for “shawl for men”, not for a brand they don't know yet. So category pages come first. In December they passed the homepage for Google clicks."
          >
            <p className="text-[4.2rem] font-semibold leading-none tracking-[-0.06em]" style={{ color: RUST }}>
              2x
            </p>
            <p className="mt-2 text-[15px] leading-snug">clicks a day from searches that don&apos;t mention Tweedle, December against November</p>
            <div className="mt-8 space-y-5 text-[14px]">
              {T.clickShare.map((c, i) => (
                <div key={c.name}>
                  <p className="font-medium">{c.name}</p>
                  {[c.nov, c.dec].map((w, k) => (
                    <div key={k} className="mt-1.5 grid grid-cols-[34px_1fr_40px] items-center gap-2">
                      <span className="text-[var(--lh-muted)]">{k ? "Dec" : "Nov"}</span>
                      <span className="block h-4 rounded-[5px]" style={{ background: PAPER }}>
                        <motion.span
                          className="block h-4 origin-left rounded-[5px]"
                          style={{ width: `${(w / 52) * 100}%`, background: i === 0 && k ? RUST : SOFT }}
                          initial={reduce ? false : { scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: EASE, delay: k * 0.08 }}
                        />
                      </span>
                      <span className="text-right font-medium">{w}%</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <p className="mt-4 text-[13px] text-[var(--lh-muted)]">Share of Google Search clicks.</p>
          </Card>
          <FadeUp className="lg:col-span-12">
            <article className="grid gap-10 rounded-[20px] p-6 text-white sm:p-9 lg:grid-cols-12 lg:items-end" style={{ background: MAROON }}>
              <div className="lg:col-span-6">
                <h3 className="text-[1.7rem] font-semibold leading-[1.05] tracking-[-0.045em] sm:text-[2.1rem]">Instagram: the reel format people save</h3>
                <p className="mt-3 max-w-[560px] text-[16px] leading-relaxed text-white/85">
                  One styling reel, a shrug in five steps, was saved more often than it was liked. It brought in about 82% of the followers Tweedle has
                  today. So the next reels are tutorials too, each built around one product and ending with a clear next step.
                </p>
              </div>
              <div className="lg:col-span-6">
                <dl className="grid grid-cols-3 gap-4 sm:gap-8">
                  {[
                    ["5.5x", "Views a day"],
                    ["9.6x", "Interactions a day"],
                    ["3.3x", "Profile visits a day"],
                  ].map(([n, label]) => (
                    <div key={label} className="flex flex-col-reverse justify-end border-t border-white/30 pt-4">
                      <dt className="mt-3 text-[14px] font-medium leading-snug sm:text-[15px]">{label}</dt>
                      <dd className="text-[2.1rem] font-semibold leading-none tracking-[-0.055em] sm:text-[3.8rem]">{n}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-[13px] text-white/80">Instagram, last 30 days against the 60 days before.</p>
              </div>
            </article>
          </FadeUp>
          <Card
            className="lg:col-span-5"
            title="AI search: showing up in ChatGPT"
            body="Shoppers now ask AI what to buy, and more of them are reaching Tweedle that way."
          >
            <p className="text-[5rem] font-semibold leading-none tracking-[-0.06em] sm:text-[6.5rem]" style={{ color: RUST }}>
              2.1x
            </p>
            <p className="mt-3 text-[15px] text-[var(--lh-muted)]">visits from ChatGPT in November, compared with October</p>
          </Card>
          <Card
            className="lg:col-span-7"
            title="Content: buying guides, not company news"
            body="Each guide settles a real decision and links straight to the products it talks about."
          >
            <ul>
              {T.guides.map((g) => (
                <li key={g.href} className="border-t border-black/10">
                  <a href={g.href} target="_blank" rel="noopener" className="group flex items-center justify-between gap-6 py-4 text-[16px] font-medium leading-snug hover:text-[var(--lh-brand)] sm:text-[18px]">
                    {g.t}
                    <Icon name="arrow" className="h-5 w-5 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <p className="mt-10 max-w-[760px] text-[17px] leading-relaxed text-[var(--lh-muted)]">
          Every week Tweedle gets one short report: what each ad sold, what a customer cost, and what we&apos;re changing next.
        </p>
      </div>
    </section>
  );
}

function Weeks() {
  const reduce = useReducedMotion();
  const max = Math.max(...T.weeks.map(([, v]) => v));
  return (
    <section className={`${BLOCK} mt-3 ${PAD} text-white`} style={{ background: INK }}>
      <div className="mx-auto max-w-[1380px]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className={`${H2} lg:col-span-8`}>By mid-December, one week took more orders than ten October weeks</h2>
          <p className="text-[16px] leading-relaxed text-white/75 lg:col-span-4">
            It wasn&apos;t a straight line, and some weeks dipped. Tweedle&apos;s Christmas offer also helped in December.
          </p>
        </div>
        <ol className="mt-14 flex h-[280px] items-end gap-1.5 sm:h-[380px] sm:gap-3" aria-label="Orders per week, as a multiple of an average October week">
          {T.weeks.map(([w, v], i) => (
            <li key={w} className="flex h-full min-w-0 flex-1 flex-col justify-end text-center">
              <span className={`mb-2 font-semibold tracking-[-0.04em] ${i === T.weeks.length - 1 ? "self-end text-[1rem] sm:self-center sm:text-[2.4rem]" : "text-[11px] text-white/80 sm:text-[17px]"}`}>{v.toFixed(1)}x</span>
              <motion.span
                className="block origin-bottom rounded-[5px] sm:rounded-[10px]"
                style={{ height: `${(v / max) * 76}%`, background: i < 5 ? "#4a4a5c" : i === T.weeks.length - 1 ? "#ffffff" : "#c8642f" }}
                initial={reduce ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.04 }}
              />
              <span className={`mt-3 text-[10px] leading-tight text-white/65 sm:text-[13px] ${i % 2 ? "invisible sm:visible" : ""}`}>{w}</span>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[14px] text-white/75">
          <span className="flex items-center gap-2">
            <span aria-hidden className="h-3 w-3 rounded-[3px] bg-[#4a4a5c]" /> Before we started (October average = 1.0x)
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden className="h-3 w-3 rounded-[3px] bg-[#c8642f]" /> After we started on 1 November
          </span>
          <span>Orders per week, week starting Monday</span>
        </div>
      </div>
    </section>
  );
}

function Lessons() {
  return (
    <section className={`${BLOCK} mt-3 bg-white ${PAD}`}>
      <div className="mx-auto grid max-w-[1380px] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className={H2}>Sound like your business?</h2>
        </div>
        <ul className="lg:col-span-8">
          {T.lessons.map((l) => (
            <li key={l.q} className="border-t border-black/10 last:border-b">
              <Link href={l.href} className="group grid gap-2 py-7 sm:grid-cols-[1fr_1fr_auto] sm:items-center sm:gap-8">
                <span className="text-[1.45rem] font-semibold leading-tight tracking-[-0.035em]">{l.q}</span>
                <span className="text-[16px] leading-relaxed text-[var(--lh-muted)]">{l.a}</span>
                <span className="mt-2 inline-flex w-fit items-center gap-2 text-[15px] font-medium text-[var(--lh-brand)] group-hover:underline sm:mt-0 sm:w-[125px]">
                  {l.l}
                  <Icon name="arrow" className="h-4 w-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="rounded-[18px] p-6 text-[15px] leading-relaxed text-[var(--lh-muted)] sm:p-8 lg:col-span-12" style={{ background: PAPER }}>
          <h3 className="font-semibold text-[var(--lh-ink)]">How we measured this</h3>
          <p className="mt-2 max-w-[980px]">
            Orders and visits come from Tweedle&apos;s Shopify Analytics, ad figures from Meta Ads Manager, search clicks from Google Search Console and social figures from Instagram, all read on 23 December 2026. The 18.5x compares orders placed from 1 November to 22 December 2026
            with the same dates in 2025, so the winter season is in both sides. Tweedle was selling little online last winter, so growth starts from a small
            base. Ad sales are the ones Meta links to an ad, before returns and cancellations, and they are not profit. We share ratios because revenue and ad
            spend belong to the client. Shopify and Search Console count Google visits differently, so those two figures won&apos;t match.
          </p>
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className={`${BLOCK} mt-3 px-5 py-20 sm:px-10 sm:py-24`} style={{ background: SAND }}>
      <div className="mx-auto flex max-w-[1380px] flex-col gap-9 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="max-w-[820px] text-balance text-[2.8rem] font-semibold leading-[0.95] tracking-[-0.06em] sm:text-[5rem]">See what we&apos;d change first</h2>
          <p className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-[var(--lh-muted)]">
            Book a free growth audit. We&apos;ll look at your ads, your website and your Google visibility, and show you the quickest wins.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link href="/contact/" className="lh-btn-dark">
            <Roll>Get a Free Growth Audit</Roll>
          </Link>
          <Link href="/work/" className="lh-btn-light">
            <Roll>Back to Work</Roll>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function TweedleView() {
  return (
    <div>
      <Hero />
      <Results />
      <Season />
      <StoreDesign />
      <Strategy />
      <Weeks />
      <Lessons />
      <Cta />
    </div>
  );
}

/** Featured card on /work/: one big photo, client name, services and results. */
export function CaseStudies() {
  const stats = [
    { v: "18.5x", label: "Orders", note: "against last winter" },
    { v: "4.5x", label: "Return on ad spend", note: "in December, up from 1.6x in October" },
    T.results[0],
  ];
  return (
    <section id="cases" className={`${BLOCK} mt-3 scroll-mt-24 px-5 py-20 sm:px-10 sm:py-28`} style={{ background: PAPER }}>
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-[17vw] font-semibold leading-[0.85] tracking-[-0.065em] sm:text-[8.5rem]" style={{ color: INK }}>
            Growth stories
          </h2>
          <p className="mt-8 max-w-[440px] text-[17px] leading-snug text-[var(--lh-muted)]">Real clients and real numbers, taken from their own dashboards.</p>
        </div>
        <Link href={T.path} className="group mt-14 block sm:mt-20" style={{ color: INK }}>
          <div className="flex aspect-[4/5] overflow-hidden rounded-[20px] bg-[#8a421f] sm:aspect-[2/1]">
            {T.rust.slice(0, 3).map((p, i) => (
              <div key={p.file} className={`h-full min-w-0 flex-1 overflow-hidden ${i ? "hidden sm:block" : ""}`}>
                <Shot file={p.file} alt={p.alt} sizes="(min-width: 640px) 33vw, 100vw" className="h-full w-full object-[50%_15%] transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h3 className="text-[3rem] font-semibold leading-none tracking-[-0.055em] sm:text-[4.6rem]">Tweedle</h3>
            <span className="text-[15px] text-[var(--lh-muted)]">{T.services} / 2026</span>
          </div>
          <div className="mt-8 grid gap-8 border-t border-black/10 pt-7 lg:grid-cols-[1fr_auto] lg:items-end">
            <dl className="grid grid-cols-3 gap-4 sm:gap-10">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-[13px] leading-snug sm:text-[15px]">
                    <span className="block font-medium">{s.label}</span>
                    <span className="hidden text-[var(--lh-muted)] sm:block">{s.note}</span>
                  </dt>
                  <dd className="text-[2rem] font-semibold leading-none tracking-[-0.055em] sm:text-[3.4rem]">
                    {s.v}
                  </dd>
                </div>
              ))}
            </dl>
            <span className="inline-flex h-14 w-fit items-center gap-3 rounded-full px-7 text-[16px] font-medium text-white transition-colors bg-[#0b0b10] group-hover:bg-[#2221ee]">
              Read the case study
              <Icon name="arrow" className="h-5 w-5" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
