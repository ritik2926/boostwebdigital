"use client";

/**
 * /shopify-seo-services/ page body. Copy lives in src/content/shopify-seo.ts.
 * Built from the shared light-theme pieces in ./ui so it matches every other
 * service page.
 */

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SHOPIFY_SEO as C, TWEEDLE_RESULTS } from "@/content/shopify-seo";
import { ServiceDashboard } from "./dashboards";
import { BrandMark, EASE, FadeUp, FaqList, Icon, PageHero, Roll, SectionHead } from "./ui";

const CARD = "lh-card mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12 sm:py-24";

function TrustStrip() {
  return (
    <section className="lh-card mx-auto mt-4 flex max-w-[1200px] flex-col items-center gap-5 px-6 py-8 sm:flex-row sm:justify-between sm:px-12">
      <ul className="flex flex-wrap justify-center gap-2 sm:justify-start">
        {C.hero.trust.map((t) => (
          <li key={t} className="flex items-center gap-2 rounded-full bg-[var(--lh-bg)] px-4 py-2 text-sm">
            <Icon name="check" className="h-4 w-4 text-[var(--lh-brand)]" />
            {t}
          </li>
        ))}
      </ul>
      <p className="shrink-0 text-xs text-[var(--lh-muted)]">
        Reviewed by{" "}
        <Link href="/about/" className="underline underline-offset-2 hover:text-[var(--lh-ink)]">
          Ritik Malhotra
        </Link>
        , Founder · Last updated <time dateTime={C.updated}>{C.updatedLabel}</time>
      </p>
    </section>
  );
}

function Problems() {
  return (
    <section className={CARD}>
      <SectionHead pill="Sound familiar?" title={C.problems.title} sub={C.problems.sub} />
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {C.problems.items.map((p, i) => (
          <FadeUp key={p.title} delay={(i % 3) * 0.06} className={i === 6 ? "md:col-span-2 lg:col-span-3" : undefined}>
            <div className={`flex h-full gap-5 rounded-[24px] p-7 ${i === 6 ? "bg-[#0b0b10] text-white" : "bg-[var(--lh-bg)]"}`}>
              <span
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-medium shadow-sm ${i === 6 ? "bg-white/10 text-white" : "bg-white text-[var(--lh-brand)]"}`}
              >
                0{i + 1}
              </span>
              <div>
                <h3 className="text-xl font-medium tracking-tight">{p.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${i === 6 ? "text-white/70" : "text-[var(--lh-muted)]"}`}>{p.body}</p>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function Included() {
  return (
    <section className={CARD}>
      <SectionHead pill="What you get" title={C.included.title} sub={C.included.sub} center />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {C.included.items.map((it, i) => (
          <FadeUp key={it.title} delay={(i % 4) * 0.06}>
            <div className="group relative h-full overflow-hidden rounded-[24px] bg-[var(--lh-bg)] p-7 transition-colors duration-500 hover:bg-[#0b0b10] hover:text-white">
              <div aria-hidden className="lh-gradient absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-70" />
              <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-white text-[var(--lh-brand)] shadow-sm">
                <Icon name={it.icon} />
              </span>
              <h3 className="relative mt-8 text-lg font-medium tracking-tight">{it.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-[var(--lh-muted)] group-hover:text-white/75">{it.body}</p>
            </div>
          </FadeUp>
        ))}
      </div>
      <div className="mt-12 text-center">
        <a href="#audit" className="lh-btn-dark">
          <Roll>Get a Free Shopify SEO Audit</Roll>
        </a>
      </div>
    </section>
  );
}

function CaseStudy() {
  return (
    <section id="results" className="relative mx-auto mt-4 max-w-[1200px] scroll-mt-24 overflow-hidden rounded-[32px] bg-[#0b0b10] px-6 py-20 text-white sm:px-12 sm:py-24">
      <div aria-hidden className="lh-gradient absolute -bottom-40 -right-40 h-96 w-96 rounded-full opacity-40 blur-3xl" />
      <div className="relative grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <FadeUp>
          <span className="inline-flex rounded-[10px] bg-white/10 px-3 py-1.5 text-sm">{C.caseStudy.label}</span>
          <h2 className="mt-6 text-[2.2rem] font-normal leading-[1.05] tracking-[-0.04em] sm:text-[3.2rem]">{C.caseStudy.title}</h2>
          {TWEEDLE_RESULTS.length > 0 && (
            <dl className="mt-10 grid grid-cols-3 gap-3">
              {TWEEDLE_RESULTS.map((r) => (
                <div key={r.label} className="rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
                  <dt className="text-xs text-white/60">{r.label}</dt>
                  <dd className="mt-2 text-3xl tracking-tight">{r.v}</dd>
                </div>
              ))}
            </dl>
          )}
          <Link href="/work/" className="lh-btn-light mt-10">
            <Roll>Read the full case study</Roll>
          </Link>
        </FadeUp>
        <ol className="flex flex-col gap-4">
          {C.caseStudy.steps.map((s, i) => (
            <FadeUp key={s.t} delay={i * 0.08}>
              <li className="rounded-[24px] bg-white/[0.06] p-7 ring-1 ring-white/10">
                <span className="text-sm text-white/40">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-medium tracking-tight">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{s.b}</p>
              </li>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className={CARD}>
      <SectionHead pill="Process" title="How our Shopify SEO service works" />
      <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {C.process.map((p, i) => (
          <FadeUp key={p.title} delay={i * 0.08}>
            <li className="relative h-full rounded-[24px] bg-[var(--lh-bg)] p-7">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--lh-ink)] text-sm text-white">{i + 1}</span>
              <p className="mt-6 text-sm text-[var(--lh-muted)]">{p.when}</p>
              <h3 className="mt-1 text-xl font-medium tracking-tight">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--lh-muted)]">{p.body}</p>
            </li>
          </FadeUp>
        ))}
      </ol>
    </section>
  );
}

function Why() {
  return (
    <section className={`${CARD} lh-dots`}>
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <SectionHead pill="Why us" title={C.why.title} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {C.why.points.map((p, i) => (
              <FadeUp key={p.title} delay={(i % 2) * 0.08}>
                <div className="h-full rounded-[24px] bg-white p-7 shadow-[0_0_0_1px_rgba(11,11,16,0.06)]">
                  <h3 className="text-lg font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--lh-muted)]">{p.body}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
        <FadeUp delay={0.12} className="lg:self-end">
          <aside aria-label="About the reviewer" className="lh-gradient relative overflow-hidden rounded-[28px] p-7 text-white">
            <div aria-hidden className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:18px_18px]" />
            <div className="relative flex items-center gap-4">
              <Image
                src="/images/ritik-malhotra.webp"
                alt="Ritik Malhotra, founder of Boost Web Digital"
                width={64}
                height={64}
                className="h-16 w-16 rounded-full object-cover ring-2 ring-white/40"
              />
              <div>
                <p className="text-lg font-medium">Ritik Malhotra</p>
                <p className="text-sm text-white/75">Founder, Boost Web Digital</p>
              </div>
            </div>
            <p className="relative mt-6 text-sm leading-relaxed text-white/85">
              Started in agency SEO, spent three years building websites, led a web development team, then brought it all together in Boost
              Web Digital. Ritik reviews every Shopify SEO audit we send out.
            </p>
            <div className="relative mt-6 flex flex-wrap gap-2">
              <Link href="/about/" className="rounded-full bg-white px-4 py-2 text-sm text-[var(--lh-ink)]">
                About Ritik
              </Link>
              <a href="https://www.linkedin.com/company/boostwebdigital" target="_blank" rel="noopener" className="rounded-full bg-white/15 px-4 py-2 text-sm">
                LinkedIn
              </a>
            </div>
          </aside>
        </FadeUp>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className={CARD}>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:items-center">
        <FadeUp>
          <span className="lh-pill">Pricing</span>
          <h2 className="mt-6 text-[2.2rem] font-normal leading-[1.05] tracking-[-0.04em] sm:text-[3rem]">Shopify SEO pricing</h2>
          <p className="mt-5 max-w-sm text-[var(--lh-muted)]">Simple monthly plans. No setup fees, no long contracts. Not sure which fits? Start with a free audit.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#pricing" className="lh-btn-light">
              <Roll>Compare all plans</Roll>
            </Link>
            <a href="#audit" className="lh-btn-dark">
              <Roll>Get a Free Audit</Roll>
            </a>
          </div>
        </FadeUp>
        <div className="grid gap-4 sm:grid-cols-3">
          {C.plans.map((p, i) => (
            <FadeUp key={p.name} delay={i * 0.08}>
              <div className={`h-full rounded-[24px] p-7 ${i === 1 ? "bg-[#0b0b10] text-white" : "bg-[var(--lh-bg)]"}`}>
                <p className={`text-sm ${i === 1 ? "text-white/60" : "text-[var(--lh-muted)]"}`}>{p.name}</p>
                <p className="mt-4 text-4xl tracking-tight">
                  ${p.price.toLocaleString("en-US")}
                  <span className={`text-sm ${i === 1 ? "text-white/60" : "text-[var(--lh-muted)]"}`}>/mo</span>
                </p>
                <p className={`mt-4 text-sm leading-relaxed ${i === 1 ? "text-white/75" : "text-[var(--lh-muted)]"}`}>{p.fit}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function Compare() {
  return (
    <section className={`${CARD} lh-dots`}>
      <SectionHead pill="Compare" title={C.compare.title} />
      <FadeUp className="mt-10">
        <div className="overflow-x-auto rounded-[24px] bg-white shadow-[0_0_0_1px_rgba(11,11,16,0.06)]">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--lh-line)]">
                <th scope="col" className="px-6 py-4 font-normal">
                  <span className="sr-only">Compare</span>
                </th>
                {C.compare.cols.map((c, i) => (
                  <th key={c} scope="col" className={`px-6 py-4 ${i === 0 ? "font-medium text-[var(--lh-brand)]" : "font-normal text-[var(--lh-muted)]"}`}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {C.compare.rows.map((r) => (
                <tr key={r.label} className="border-b border-[var(--lh-line)] last:border-0">
                  <th scope="row" className="sticky left-0 bg-white px-6 py-4 font-medium">
                    {r.label}
                  </th>
                  {r.v.map((v, i) => (
                    <td key={i} className={`px-6 py-4 ${i === 0 ? "bg-[#2221ee]/[0.04]" : "text-[var(--lh-muted)]"}`}>
                      {i === 0 ? (
                        <span className="flex items-start gap-2">
                          <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--lh-brand)]" />
                          {v}
                        </span>
                      ) : (
                        v
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-2xl text-[var(--lh-muted)]">{C.compare.note}</p>
      </FadeUp>
    </section>
  );
}

/** Short audit form. Posts to the existing /api/contact/ route. */
function AuditForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [store, setStore] = useState("");
  const [revenue, setRevenue] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [renderedAt] = useState(() => Date.now());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (honeypot) return;
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address.";
    if (store.trim().length < 4) e.store = "Enter your store URL.";
    if (!revenue) e.revenue = "Pick a revenue range.";
    setErrors(e);
    if (Object.keys(e).length) return;

    setStatus("submitting");
    setServerError("");
    const fd = new FormData();
    fd.append("name", name);
    fd.append("email", email);
    fd.append("message", `Free Shopify SEO audit request.\nStore URL: ${store.trim()}\nMonthly revenue: ${revenue}`);
    fd.append("budget", `Store revenue ${revenue}/month`);
    fd.append("needs", JSON.stringify(["Shopify SEO audit"]));
    fd.append("rendered-at", String(renderedAt));
    try {
      const res = await fetch("/api/contact/", { method: "POST", body: fd });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setServerError(data.message ?? "Something went wrong. Please email ritik@boostwebdigital.com instead.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setServerError("Something went wrong. Please email ritik@boostwebdigital.com instead.");
      setStatus("error");
    }
  }

  const field = "mt-1.5 w-full rounded-2xl bg-[var(--lh-bg)] px-4 py-3 text-[var(--lh-ink)] outline-none ring-[var(--lh-brand)] focus:ring-2";
  const err = (k: string) => errors[k] && <p className="mt-1 text-xs text-red-600">{errors[k]}</p>;

  return (
    <div className="rounded-[28px] bg-white p-6 text-left text-[var(--lh-ink)] shadow-xl sm:p-8">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: EASE }} className="py-10 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[var(--lh-bg)] text-[var(--lh-brand)]">
              <Icon name="check" className="h-7 w-7" />
            </span>
            <p className="mt-5 text-2xl tracking-tight">Audit request received</p>
            <p className="mt-2 text-sm text-[var(--lh-muted)]">We&apos;ll reply within one working day.</p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
            <div className="hidden" aria-hidden>
              <label htmlFor="audit-company-website">Leave this empty</label>
              <input id="audit-company-website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
            </div>
            <div>
              <label htmlFor="audit-name" className="text-sm">Name</label>
              <input id="audit-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} aria-invalid={!!errors.name} />
              {err("name")}
            </div>
            <div>
              <label htmlFor="audit-email" className="text-sm">Email</label>
              <input id="audit-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} aria-invalid={!!errors.email} />
              {err("email")}
            </div>
            <div>
              <label htmlFor="audit-store" className="text-sm">Store URL</label>
              <input id="audit-store" inputMode="url" placeholder="yourstore.com" value={store} onChange={(e) => setStore(e.target.value)} className={field} aria-invalid={!!errors.store} />
              {err("store")}
            </div>
            <fieldset>
              <legend className="text-sm">Monthly revenue</legend>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {C.revenueRanges.map((r) => (
                  <button
                    key={r}
                    type="button"
                    aria-pressed={revenue === r}
                    onClick={() => setRevenue(r)}
                    className={`rounded-2xl px-3 py-2.5 text-sm transition-colors ${revenue === r ? "bg-[var(--lh-ink)] text-white" : "bg-[var(--lh-bg)] hover:bg-[#e6e6ea]"}`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              {err("revenue")}
            </fieldset>
            {serverError && <p className="text-sm text-red-600">{serverError}</p>}
            <button type="submit" disabled={status === "submitting"} className="lh-btn-dark mt-2 w-full justify-center disabled:opacity-60">
              <Roll>{status === "submitting" ? "Sending…" : "Get My Free Shopify SEO Audit"}</Roll>
            </button>
            <p className="text-center text-xs text-[var(--lh-muted)]">No obligation, no sales pressure. We reply within one working day.</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function FinalCta() {
  return (
    <section id="audit" className="relative mx-auto mt-4 max-w-[1200px] scroll-mt-24 overflow-hidden rounded-[32px] bg-[#0b0b10] px-6 py-20 text-white sm:px-12 sm:py-24">
      <div aria-hidden className="lh-gradient absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full opacity-50 blur-3xl" />
      <div aria-hidden className="lh-gradient absolute -bottom-48 -left-40 h-96 w-96 rounded-full opacity-30 blur-3xl" />
      <div className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <FadeUp>
          <BrandMark variant="inverse" className="h-14 w-14" />
          <h2 className="mt-6 text-[2.4rem] font-normal leading-[1.02] tracking-[-0.045em] sm:text-[3.8rem]">Find out what&apos;s stopping your store from ranking</h2>
          <p className="mt-6 max-w-md text-white/75">
            Get a free Shopify SEO audit. We&apos;ll show you the biggest issues and the quickest wins, in plain English.
          </p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <AuditForm />
        </FadeUp>
      </div>
    </section>
  );
}

export function ShopifySeoView() {
  return (
    <>
      <PageHero
        eyebrow={C.hero.eyebrow}
        title={C.hero.title}
        sub={C.hero.sub}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: "Shopify SEO Services" }]}
        primary={{ label: "Get a Free Shopify SEO Audit", href: "#audit" }}
        secondary={{ label: "See Our Results", href: "#results" }}
      />
      <TrustStrip />
      <ServiceDashboard slug="technical-seo" />
      <Problems />
      <Included />
      <CaseStudy />
      <Process />
      <Why />
      <Pricing />
      <Compare />
      <FaqList faqs={C.faqs} title="Shopify SEO FAQs" />
      <FinalCta />
    </>
  );
}
