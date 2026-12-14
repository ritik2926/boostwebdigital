"use client";

/**
 * Shared light-theme building blocks for inner pages (services, about, etc.).
 * Same look and motion as the homepage (LighterHome.tsx) and lighter.css.
 */

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import "./lighter.css";
import type { IconName, ServiceContent } from "@/content/services";
import type { ServiceExtra } from "@/content/services-extra";
import { ServiceDashboard } from "./dashboards";
import { getConfirmedSocialLinks } from "@/lib/socialLinks";

export const EASE = [0.22, 0.61, 0.36, 1] as const;

export const NAV = [
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Work", href: "/work/" },
  { label: "Blog", href: "/blogs/" },
  { label: "Contact", href: "/contact/" },
];

/** Feeds the Services dropdown in Nav and the footer Services column. */
export const SERVICE_LINKS: Array<{ label: string; href: string; desc: string; icon: IconName }> = [
  { label: "SEO Services", href: "/services/seo/", desc: "Rank higher on Google", icon: "search" },
  { label: "Shopify SEO", href: "/shopify-seo-services/", desc: "Turn store searches into sales", icon: "target" },
  { label: "Technical SEO", href: "/services/technical-seo/", desc: "Speed, indexing and site health", icon: "gear" },
  { label: "AEO", href: "/services/answer-engine-optimization/", desc: "Win answer boxes and AI Overviews", icon: "bubble" },
  { label: "GEO", href: "/services/generative-engine-optimization/", desc: "Get recommended by ChatGPT", icon: "spark" },
  { label: "Performance Marketing", href: "/services/performance-marketing/", desc: "Ads measured in sales", icon: "chart" },
  { label: "Google Ads", href: "/services/google-ads/", desc: "Reach people ready to buy", icon: "target" },
  { label: "Meta Ads", href: "/services/meta-ads/", desc: "Facebook and Instagram ads that sell", icon: "users" },
  { label: "Web Design", href: "/services/web-design/", desc: "Fast sites built to convert", icon: "layout" },
];

export function FadeUp({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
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

/** Letter-roll hover text (see lighter.css .lh-roll). */
export function Roll({ children }: { children: string }) {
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

export function Icon({ name, className = "h-5 w-5" }: { name: IconName | "check" | "plus" | "arrow"; className?: string }) {
  const c = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {name === "chart" && <path {...c} d="M4 19V9m6 10V5m6 14v-7m4 7H3" />}
      {name === "search" && (
        <>
          <circle {...c} cx="11" cy="11" r="6" />
          <path {...c} d="m20 20-4.2-4.2" />
        </>
      )}
      {name === "bubble" && <path {...c} d="M5 5h14v10H9l-4 4V5z" />}
      {name === "spark" && <path {...c} d="M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5m7 7L18 18M6 18l2.5-2.5m7-7L18 6" />}
      {name === "gear" && (
        <>
          <circle {...c} cx="12" cy="12" r="3" />
          <path {...c} d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" />
        </>
      )}
      {name === "layout" && (
        <>
          <rect {...c} x="3" y="4" width="18" height="16" rx="2" />
          <path {...c} d="M3 9h18M9 9v11" />
        </>
      )}
      {name === "target" && (
        <>
          <circle {...c} cx="12" cy="12" r="8" />
          <circle {...c} cx="12" cy="12" r="3" />
        </>
      )}
      {name === "users" && (
        <>
          <circle {...c} cx="9" cy="9" r="3" />
          <path {...c} d="M3 19c0-3 3-5 6-5s6 2 6 5M16 6a3 3 0 0 1 0 6M21 19c0-2.4-1.6-4.2-4-4.8" />
        </>
      )}
      {name === "link" && <path {...c} d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />}
      {name === "doc" && <path {...c} d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" />}
      {name === "check" && <path {...c} d="m5 12 4.5 4.5L19 7" />}
      {name === "plus" && <path {...c} d="M12 5v14M5 12h14" />}
      {name === "arrow" && <path {...c} d="M7 17 17 7M8 7h9v9" />}
    </svg>
  );
}

const MARK_PATH =
  "M26.92,42.18v54.1s35.65,54.15,35.65,54.15h103.14s-17.81-27.06-17.81-27.06H62.8v-13.54h64.88c1.11,0,2.14.56,2.75,1.48l7.8,9.55v-12.17s-17.07-25.92-17.07-25.92H45.21v-13.54h55.75c1.11,0,2.14.56,2.75,1.48l7.71,9.41v-12.16s-16.98-25.79-16.98-25.79H26.92Z";

export function BrandMark({ variant = "brand", className = "h-12 w-12" }: { variant?: "brand" | "inverse"; className?: string }) {
  const tile = variant === "brand" ? "#2221ee" : "#ffffff";
  const glyph = variant === "brand" ? "#ffffff" : "#2221ee";
  return (
    <svg viewBox="0 0 192.62 192.62" className={className} aria-hidden>
      <rect width="192.62" height="192.62" rx="22" fill={tile} />
      <path d={MARK_PATH} fill={glyph} />
    </svg>
  );
}

export function Logo({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Boost Web Digital home" className="flex items-center">
      <Image src="/logo/logo-light.svg" alt="Boost Web Digital" width={973} height={330} unoptimized priority className={className} />
    </Link>
  );
}

const PILL_SHADOW = "shadow-[0_0_0_1px_rgba(11,11,16,0.05),0_6px_20px_rgba(11,11,16,0.06)]";

/** Desktop "Services" item: opens on hover, click or keyboard; Escape closes it. */
function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  const show = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hide}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((v) => !v)}
        className={`lh-roll-host flex items-center gap-1 rounded-full px-4 py-1.5 text-sm transition-colors hover:bg-[var(--lh-bg)] ${open ? "bg-[var(--lh-bg)]" : ""}`}
      >
        <Roll>Services</Roll>
        <svg viewBox="0 0 24 24" aria-hidden className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
          <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="services-menu"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="absolute left-1/2 top-full z-50 w-[640px] -translate-x-1/2 pt-3"
          >
            <div className={`rounded-[28px] bg-white p-3 ${PILL_SHADOW}`}>
              <ul className="grid grid-cols-2 gap-1">
                {SERVICE_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-[var(--lh-bg)] focus-visible:bg-[var(--lh-bg)]"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--lh-bg)] text-[var(--lh-brand)] transition-colors group-hover:bg-white">
                        <Icon name={l.icon} className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-sm font-medium">{l.label}</span>
                        <span className="block text-xs text-[var(--lh-muted)]">{l.desc}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/services/"
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-between rounded-2xl bg-[#0b0b10] px-5 py-3.5 text-sm text-white transition-colors hover:bg-[var(--lh-brand)]"
              >
                <span>All services: not sure where to start? We&apos;ll recommend a plan.</span>
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-2 py-1">
        <div className={`rounded-full bg-white/90 px-3 py-1 backdrop-blur ${PILL_SHADOW}`}>
          <Logo className="h-9 w-auto" />
        </div>
        <nav className={`hidden rounded-full bg-white px-2 py-1.5 md:flex ${PILL_SHADOW}`}>
          {NAV.map((n) =>
            n.href === "/services/" ? (
              <ServicesMenu key={n.href} />
            ) : (
              <Link key={n.href} href={n.href} className="lh-roll-host rounded-full px-4 py-1.5 text-sm transition-colors hover:bg-[var(--lh-bg)]">
                <Roll>{n.label}</Roll>
              </Link>
            )
          )}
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
            className="mx-auto mt-2 flex max-h-[calc(100dvh-6rem)] max-w-[1200px] flex-col gap-1 overflow-y-auto overscroll-contain rounded-3xl bg-white p-3 shadow-lg md:hidden"
          >
            {NAV.map((n) =>
              n.href === "/services/" ? (
                <div key={n.href}>
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="mobile-services"
                    onClick={() => setServicesOpen((v) => !v)}
                    className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-base"
                  >
                    Services
                    <motion.span animate={{ rotate: servicesOpen ? 45 : 0 }} transition={{ duration: 0.25 }}>
                      <Icon name="plus" className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {servicesOpen && (
                      <motion.ul
                        id="mobile-services"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="overflow-hidden"
                      >
                        {SERVICE_LINKS.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm hover:bg-[var(--lh-bg)]">
                              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--lh-bg)] text-[var(--lh-brand)]">
                                <Icon name={l.icon} className="h-4 w-4" />
                              </span>
                              {l.label}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link href="/services/" onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-2.5 text-sm font-medium text-[var(--lh-brand)]">
                            All services →
                          </Link>
                        </li>
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-base">
                  {n.label}
                </Link>
              )
            )}
            <Link href="/contact/" className="lh-btn-dark mt-1">
              <Roll>Start a Project</Roll>
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

const FOOTER_CLOCKS = [
  { city: "Amritsar", tz: "Asia/Kolkata" },
  { city: "London", tz: "Europe/London" },
  { city: "New York", tz: "America/New_York" },
  { city: "Sydney", tz: "Australia/Sydney" },
];

function SocialIcon({ id }: { id: string }) {
  const c = { fill: "currentColor" };
  if (id === "linkedin")
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
        <path {...c} d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.3 21 14.7V21h-4v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V21H9z" />
      </svg>
    );
  if (id === "facebook")
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
        <path {...c} d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.45 1.5-1.45h1.6V4.47c-.28-.04-1.22-.12-2.32-.12-2.3 0-3.88 1.4-3.88 3.98v2.17H8v3h2.4V21z" />
      </svg>
    );
  if (id === "instagram")
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="17.2" cy="6.8" r="1.1" {...c} />
      </svg>
    );
  return <Icon name="arrow" className="h-4 w-4" />;
}

/** Live local times for the cities we work across. Blank on the server, filled in after mount. */
function FooterClocks() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-[var(--lh-muted)]">
      {FOOTER_CLOCKS.map((c) => (
        <li key={c.city}>
          {c.city}{" "}
          <span className="tabular-nums text-[var(--lh-ink)]">
            {now ? now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: c.tz }) : "--:--"}
          </span>
        </li>
      ))}
    </ul>
  );
}

function FooterCol({ title, links }: { title: string; links: Array<{ label: string; href: string }> }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.14em] text-[var(--lh-muted)]">{title}</p>
      <ul className="mt-4 flex flex-col gap-2.5 text-sm">
        {links.map((n) => (
          <li key={n.href}>
            <Link href={n.href} className="lh-roll-host hover:text-[var(--lh-brand)]">
              <Roll>{n.label}</Roll>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Site footer: link columns, a status row with live local times, and a giant
 * "boostweb" wordmark (with a soft reflection) that rises into view as the
 * footer scrolls in. Shared by every page, homepage included.
 */
export function Footer() {
  const reduce = useReducedMotion();
  const socials = getConfirmedSocialLinks();
  const reveal = {
    initial: reduce ? false : { y: "60%", opacity: 0 },
    whileInView: { y: "0%", opacity: 1 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: 1.4, ease: EASE },
  } as const;

  return (
    <footer className="px-3 pb-3 pt-4 sm:px-4 sm:pb-4">
      {/* Full-width card like every page section; content stays in the centred 1200px column. */}
      <div className="lh-card relative overflow-hidden px-6 pt-14 sm:px-12 sm:pt-16">
        <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo className="-ml-1 h-10 w-auto" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--lh-muted)]">
              Boost Web Digital helps growing businesses get found on Google, recommended by AI and chosen through ads, with one team,
              one plan and one simple monthly report.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/contact/" className="lh-btn-dark">
                <Roll>Get a Free Audit</Roll>
              </Link>
              <a href="mailto:ritik@boostwebdigital.com" className="lh-roll-host text-sm hover:text-[var(--lh-brand)]">
                <Roll>ritik@boostwebdigital.com</Roll>
              </a>
            </div>
          </div>
          <FooterCol title="Services" links={SERVICE_LINKS.slice(0, 5)} />
          <FooterCol title="Paid & Web" links={[...SERVICE_LINKS.slice(5), { label: "All Services", href: "/services/" }]} />
          <FooterCol title="Company" links={[{ label: "Home", href: "/" }, ...NAV.filter((n) => n.href !== "/services/"), { label: "Privacy Policy", href: "/privacy/" }]} />
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--lh-line)] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Replies within one working day
          </p>
          <FooterClocks />
        </div>

        <div aria-hidden className="relative mt-10 select-none text-[clamp(3rem,18.5vw,16.25rem)] font-semibold leading-[0.8] tracking-[-0.07em] sm:mt-14">
          <motion.div {...reveal}>
            <p className="whitespace-nowrap bg-[linear-gradient(180deg,#2b46e0_0%,#2221ee_45%,#0a1172_100%)] bg-clip-text pb-[0.02em] text-transparent">boostweb</p>
          </motion.div>
          <div className="relative h-[0.3em] overflow-hidden border-t border-[var(--lh-line)]">
            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 0.22 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.4 }}
              className="-mt-[0.5em] -scale-y-100 whitespace-nowrap bg-[linear-gradient(0deg,#2221ee_0%,#2221ee_30%,transparent_75%)] bg-clip-text text-transparent"
            >
              boostweb
            </motion.p>
          </div>
        </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[calc(1200px+6rem)] flex-col gap-4 px-6 pb-2 pt-5 text-xs text-[var(--lh-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-12">
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          <span>© {new Date().getFullYear()} Boost Web Digital</span>
          <Link href="/privacy/" className="hover:text-[var(--lh-ink)]">
            Privacy
          </Link>
          <a href="#top" className="hover:text-[var(--lh-ink)]">
            Back to top ↑
          </a>
        </p>
        {socials.length > 0 && (
          <ul className="flex gap-2">
            {socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Boost Web Digital on ${s.platform}`}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white text-[var(--lh-ink)] shadow-[0_0_0_1px_rgba(11,11,16,0.06)] transition-colors hover:bg-[var(--lh-brand)] hover:text-white"
                >
                  <SocialIcon id={s.id} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  );
}

/** Page wrapper: light background, nav, main, footer. */
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div id="top" className="lh-root font-sans">
      <Nav />
      <main className="px-3 pt-4 sm:px-4">{children}</main>
      <Footer />
    </div>
  );
}

export function Breadcrumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-[var(--lh-muted)]">
      <ol className="flex flex-wrap items-center justify-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1.5">
            {it.href ? (
              <Link href={it.href} className="hover:text-[var(--lh-ink)]">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-[var(--lh-ink)]">
                {it.label}
              </span>
            )}
            {i < items.length - 1 && <span aria-hidden>/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  sub,
  crumbs,
  primary = { label: "Get a Free Growth Audit", href: "/contact/" },
  secondary = { label: "Explore Services", href: "/services/" },
}: {
  eyebrow: string;
  title: string;
  sub: string;
  crumbs?: Array<{ label: string; href?: string }>;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <section className="lh-card lh-dots mx-auto max-w-[1200px] px-6 pb-20 pt-14 text-center sm:pt-16">
      {crumbs && <Breadcrumbs items={crumbs} />}
      <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: EASE }} className="relative mx-auto mb-6 mt-8 w-fit">
        <span aria-hidden className="lh-ripple pointer-events-none absolute -inset-8 rounded-full border border-[#2221ee]/15" />
        <BrandMark className="relative h-12 w-12 drop-shadow-[0_12px_24px_rgba(34,33,238,0.35)]" />
      </motion.div>
      <span className="lh-pill">{eyebrow}</span>
      <motion.h1
        initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1, ease: EASE, delay: 0.1 }}
        className="lh-gradient-text mx-auto mt-7 max-w-4xl text-[2.6rem] font-normal leading-[1.02] tracking-[-0.045em] sm:text-[4.2rem] lg:text-[5rem]"
      >
        {title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
        className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-[var(--lh-muted)] sm:text-lg"
      >
        {sub}
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.38 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-3"
      >
        {secondary && (
          <Link href={secondary.href} className="lh-btn-light">
            <Roll>{secondary.label}</Roll>
          </Link>
        )}
        <Link href={primary.href} className="lh-btn-dark">
          <Roll>{primary.label}</Roll>
        </Link>
      </motion.div>
    </section>
  );
}

export function FaqList({ faqs, title = "Frequently asked questions" }: { faqs: Array<{ q: string; a: string }>; title?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <FadeUp>
          <span className="lh-pill">FAQs</span>
          <h2 className="mt-6 text-[2.4rem] leading-[1.04] tracking-[-0.045em] sm:text-[3.2rem]">{title}</h2>
          <p className="mt-5 max-w-xs text-[var(--lh-muted)]">Still have questions? Ask us directly.</p>
          <Link href="/contact/" className="lh-btn-dark mt-7">
            <Roll>Contact Us</Roll>
          </Link>
        </FadeUp>
        <div className="flex flex-col gap-3">
          {faqs.map((f, i) => {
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

export function CtaBand({
  title = "Ready to get more customers from search?",
  sub = "Book a free growth audit. We'll show you where you're losing customers today and the simplest way to win them back. No pressure, no jargon.",
  button = "Get My Free Audit",
}: {
  title?: string;
  sub?: string;
  button?: string;
}) {
  return (
    <section className="lh-gradient relative mx-auto mt-4 max-w-[1200px] overflow-hidden rounded-[32px] px-6 py-24 text-center text-white sm:py-28">
      <div aria-hidden className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:18px_18px]" />
      <FadeUp className="relative">
        <BrandMark variant="inverse" className="mx-auto mb-6 h-14 w-14" />
        <h2 className="mx-auto max-w-4xl text-[2.6rem] font-normal leading-[1] tracking-[-0.045em] sm:text-[4.6rem]">{title}</h2>
        <p className="mx-auto mt-6 max-w-lg text-white/80">{sub}</p>
        <Link href="/contact/" className="lh-btn-light mt-10">
          <Roll>{button}</Roll>
        </Link>
      </FadeUp>
    </section>
  );
}

export function ServiceCard({ s, tag, delay = 0 }: { s: Pick<ServiceContent, "slug" | "short" | "card" | "icon">; tag?: string; delay?: number }) {
  return (
    <FadeUp delay={delay}>
      <Link
        href={`/services/${s.slug}/`}
        className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-[var(--lh-bg)] p-7 transition-colors duration-500 hover:bg-[#0b0b10] hover:text-white"
      >
        <div aria-hidden className="lh-gradient absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-70" />
        <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-white text-[var(--lh-brand)] shadow-sm">
          <Icon name={s.icon} />
        </span>
        <h3 className="relative mt-10 text-xl font-medium tracking-tight">{s.short}</h3>
        {tag && <p className="relative mt-1 text-sm text-[var(--lh-muted)] group-hover:text-white/60">{tag}</p>}
        <p className="relative mt-3 flex-1 text-sm leading-relaxed text-[var(--lh-muted)] group-hover:text-white/75">{s.card}</p>
        <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
          Learn more <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </Link>
    </FadeUp>
  );
}

export function SectionHead({ pill, title, sub, center = false }: { pill: string; title: string; sub?: string; center?: boolean }) {
  return (
    <FadeUp className={center ? "text-center" : undefined}>
      <span className="lh-pill">{pill}</span>
      <h2 className={`mt-6 max-w-3xl text-[2.2rem] font-normal leading-[1.05] tracking-[-0.04em] sm:text-[3.2rem] ${center ? "mx-auto" : ""}`}>{title}</h2>
      {sub && <p className={`mt-5 max-w-2xl text-[var(--lh-muted)] ${center ? "mx-auto" : ""}`}>{sub}</p>}
    </FadeUp>
  );
}

const SERVICE_FILTERS = [
  { label: "All", slugs: null },
  { label: "Rank on Google", slugs: ["seo", "technical-seo"] },
  { label: "Get cited by AI", slugs: ["answer-engine-optimization", "generative-engine-optimization"] },
  { label: "Paid ads", slugs: ["performance-marketing", "google-ads", "meta-ads"] },
  { label: "Website", slugs: ["web-design"] },
] as const;

/** Homepage-style services grid with filter chips (services hub). */
export function ServicesGrid({ services, tags }: { services: ServiceContent[]; tags: Record<string, string> }) {
  const [filter, setFilter] = useState(0);
  const f = SERVICE_FILTERS[filter];
  const shown = f.slugs ? services.filter((s) => (f.slugs as readonly string[]).includes(s.slug)) : services;
  return (
    <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12 sm:py-24">
      <SectionHead
        pill="All services"
        title="Choose what your business needs"
        sub="Start with one service, or combine them into one growth plan. Not sure where to start? The free audit will tell you."
        center
      />
      <div className="mt-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter services">
        {SERVICE_FILTERS.map((x, i) => (
          <button
            key={x.label}
            type="button"
            onClick={() => setFilter(i)}
            aria-pressed={filter === i}
            className={`rounded-lg px-3.5 py-2 text-sm transition-colors ${filter === i ? "bg-[#0b0b10] text-white" : "bg-[var(--lh-bg)] text-[var(--lh-muted)] hover:text-[var(--lh-ink)]"}`}
          >
            {x.label}
          </button>
        ))}
      </div>
      <motion.div layout className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((s) => (
            <motion.div key={s.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35, ease: EASE }}>
              <ServiceCard s={s} tag={tags[s.slug]} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

/** Month-by-month timeline whose line fills as you scroll. */
function Timeline({ items }: { items: ServiceExtra["timeline"] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const fill = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0, 1]);
  return (
    <ol ref={ref} className="relative mt-12 flex flex-col gap-8 pl-10">
      <span aria-hidden className="absolute bottom-2 left-[11px] top-2 w-0.5 rounded-full bg-[var(--lh-line)]" />
      <motion.span aria-hidden style={{ scaleY: fill }} className="lh-gradient absolute bottom-2 left-[11px] top-2 w-0.5 origin-top rounded-full" />
      {items.map((t) => (
        <li key={t.when} className="relative">
          <span aria-hidden className="absolute -left-10 top-1 grid h-6 w-6 place-items-center rounded-full bg-white shadow-[0_0_0_1px_rgba(11,11,16,0.1)]">
            <span className="h-2 w-2 rounded-full bg-[var(--lh-brand)]" />
          </span>
          <FadeUp>
            <p className="text-sm text-[var(--lh-muted)]">{t.when}</p>
            <h3 className="mt-1 text-xl font-medium tracking-tight">{t.title}</h3>
            <p className="mt-2 max-w-xl leading-relaxed text-[var(--lh-muted)]">{t.body}</p>
          </FadeUp>
        </li>
      ))}
    </ol>
  );
}

/** Full service page body (everything between Nav and Footer). */
export function ServiceView({ s, x, related, relatedTags }: { s: ServiceContent; x: ServiceExtra; related: ServiceContent[]; relatedTags: Record<string, string> }) {
  const faqs = [...s.faqs, ...x.extraFaqs];
  return (
    <>
      <PageHero
        eyebrow={s.eyebrow}
        title={s.name}
        sub={s.heroSub}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: s.short }]}
      />

      <ServiceDashboard slug={s.slug} />

      {/* Overview */}
      <section className="lh-card lh-dots mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <FadeUp>
            <span className="lh-pill">The basics</span>
            <h2 className="mt-6 text-[2.2rem] font-normal leading-[1.05] tracking-[-0.04em] sm:text-[3.2rem]">{s.whatIs.title}</h2>
            <p className="mt-4 text-lg text-[var(--lh-ink)]">{x.tagline}.</p>
            <div className="mt-6 space-y-4 text-[var(--lh-muted)] sm:text-lg">
              {[...s.whatIs.paragraphs, ...x.moreWhatIs].map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </FadeUp>
          <FadeUp delay={0.12} className="lg:sticky lg:top-28">
            <div className="lh-gradient relative overflow-hidden rounded-[28px] p-7 text-white">
              <div aria-hidden className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:18px_18px]" />
              <BrandMark variant="inverse" className="relative h-11 w-11" />
              <p className="relative mt-8 text-sm text-white/80">What you get</p>
              <ul className="relative mt-3 flex flex-col gap-2.5">
                {s.whatIs.outcomes.map((o) => (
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

      {/* Problems */}
      <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12 sm:py-24">
        <SectionHead pill="Sound familiar?" title={`Problems we fix with ${s.short}`} />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {x.problems.map((p, i) => (
            <FadeUp key={p.title} delay={(i % 2) * 0.08}>
              <div className="flex h-full gap-5 rounded-[24px] bg-[var(--lh-bg)] p-7">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-sm font-medium text-[var(--lh-brand)] shadow-sm">0{i + 1}</span>
                <div>
                  <h3 className="text-xl font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--lh-muted)]">{p.body}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="relative mx-auto mt-4 max-w-[1200px] overflow-hidden rounded-[32px] bg-[#0b0b10] px-6 py-20 text-white sm:px-12 sm:py-24">
        <div aria-hidden className="lh-gradient absolute -bottom-40 -right-40 h-96 w-96 rounded-full opacity-40 blur-3xl" />
        <FadeUp className="relative">
          <span className="inline-flex rounded-[10px] bg-white/10 px-3 py-1.5 text-sm">Why it matters</span>
          <h2 className="mt-6 max-w-3xl text-[2.2rem] font-normal leading-[1.05] tracking-[-0.04em] sm:text-[3.2rem]">{s.why.title}</h2>
        </FadeUp>
        <div className="relative mt-12 grid gap-4 md:grid-cols-3">
          {s.why.points.map((p, i) => (
            <FadeUp key={p.title} delay={i * 0.08}>
              <div className="h-full rounded-[24px] bg-white/[0.06] p-7 ring-1 ring-white/10">
                <span className="text-sm text-white/40">0{i + 1}</span>
                <h3 className="mt-6 text-xl font-medium tracking-tight">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{p.body}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Included */}
      <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12 sm:py-24">
        <SectionHead pill="What you get" title={s.included.title} center />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.included.items.map((it, i) => (
            <FadeUp key={it.title} delay={(i % 3) * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-[24px] bg-[var(--lh-bg)] p-7 transition-colors duration-500 hover:bg-[#0b0b10] hover:text-white">
                <div aria-hidden className="lh-gradient absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-70" />
                <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-white text-[var(--lh-brand)] shadow-sm">
                  <Icon name={it.icon} />
                </span>
                <h3 className="relative mt-8 text-xl font-medium tracking-tight">{it.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-[var(--lh-muted)] group-hover:text-white/75">{it.body}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Platforms + comparison */}
      <section className="lh-card lh-dots mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12 sm:py-24">
        <SectionHead pill="Platforms" title="Platforms and tools we work with" />
        <FadeUp className="mt-8 flex flex-wrap gap-2">
          {x.platforms.map((p) => (
            <span key={p} className="rounded-full bg-white px-4 py-2 text-sm shadow-[0_0_0_1px_rgba(11,11,16,0.08)]">
              {p}
            </span>
          ))}
        </FadeUp>
        <FadeUp className="mt-16">
          <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">Boost Web Digital vs a typical agency</h3>
          <div className="mt-6 overflow-x-auto rounded-[24px] bg-white shadow-[0_0_0_1px_rgba(11,11,16,0.06)]">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--lh-line)]">
                  <th scope="col" className="px-6 py-4 font-normal text-[var(--lh-muted)]">
                    <span className="sr-only">Area</span>
                  </th>
                  <th scope="col" className="px-6 py-4 font-medium text-[var(--lh-brand)]">Boost Web Digital</th>
                  <th scope="col" className="px-6 py-4 font-normal text-[var(--lh-muted)]">Typical agency</th>
                </tr>
              </thead>
              <tbody>
                {x.compare.map((r) => (
                  <tr key={r.label} className="border-b border-[var(--lh-line)] last:border-0">
                    <th scope="row" className="px-6 py-4 font-medium">{r.label}</th>
                    <td className="px-6 py-4">
                      <span className="flex items-start gap-2">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--lh-brand)]" />
                        {r.us}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[var(--lh-muted)]">{r.typical}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeUp>
      </section>

      {/* Process + timeline */}
      <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="lh-pill">Process</span>
            <h2 className="mt-6 text-[2.4rem] font-normal leading-[1.02] tracking-[-0.045em] sm:text-[3.6rem]">
              How we deliver
              <br />
              <span className="text-[#9a9aa4]">{s.short}</span>
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            {s.process.map((p, i) => (
              <FadeUp key={p.title}>
                <div className="rounded-[24px] bg-[var(--lh-bg)] p-7 sm:p-9">
                  <span className="text-sm text-[var(--lh-muted)]">Step 0{i + 1}</span>
                  <h3 className="mt-4 text-2xl font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-[var(--lh-muted)]">{p.body}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
        <div className="mt-20 border-t border-[var(--lh-line)] pt-16">
          <SectionHead pill="Timeline" title="What to expect, month by month" />
          <Timeline items={x.timeline} />
        </div>
      </section>

      {/* Cost factors */}
      <section className="lh-card lh-dots mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <FadeUp>
            <span className="lh-pill">Pricing</span>
            <h2 className="mt-6 text-[2.2rem] font-normal leading-[1.05] tracking-[-0.04em] sm:text-[3rem]">What affects the cost of {s.short}?</h2>
            <p className="mt-5 max-w-sm text-[var(--lh-muted)]">
              Every plan is month to month with no setup fee. These are the things that move the price up or down.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#pricing" className="lh-btn-light">
                <Roll>View Pricing</Roll>
              </Link>
              <Link href="/contact/" className="lh-btn-dark">
                <Roll>Get a Quote</Roll>
              </Link>
            </div>
          </FadeUp>
          <div className="grid gap-4 sm:grid-cols-2">
            {x.costFactors.map((c, i) => (
              <FadeUp key={c.title} delay={(i % 2) * 0.08}>
                <div className="h-full rounded-[24px] bg-white p-7 shadow-[0_0_0_1px_rgba(11,11,16,0.06)]">
                  <h3 className="text-lg font-medium tracking-tight">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--lh-muted)]">{c.body}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title={`${s.short} questions, answered`} />

      {/* Related */}
      <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-20 sm:px-12">
        <SectionHead pill="Related services" title="Services that work well together" />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {related.map((r, i) => (
            <ServiceCard key={r.slug} s={r} tag={relatedTags[r.slug]} delay={i * 0.06} />
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
