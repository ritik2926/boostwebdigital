"use client";

/**
 * Realistic, interactive product-style mockups for the service pages, services
 * hub and About page: a search performance report, page indexing report, a
 * results page with an AI Overview, an AI chat answer, an ads campaigns view,
 * an ads manager table with ad preview and a page speed report.
 *
 * Every number is SAMPLE DATA and every mockup is labelled
 * "Illustrative dashboard · sample data". No third-party logos are used.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";

const EASE = [0.22, 0.61, 0.36, 1] as const;

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

/** Deterministic upward-trending sample series (same on server and client). */
function series(seed: number, n = 28, growth = 0.9): number[] {
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const wobble = Math.sin((i + seed) * 1.3) * 0.06 + Math.cos((i * (seed + 2)) % 7) * 0.035 + (i % 7 === 5 || i % 7 === 6 ? -0.05 : 0);
    out.push(Math.max(0.05, 0.32 + t * growth * 0.55 + wobble));
  }
  return out;
}

const DAYS = Array.from({ length: 28 }, (_, i) => {
  const d = new Date(Date.UTC(2026, 10, 14 + i));
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
});

function CountUp({ to, prefix = "", suffix = "", decimals = 0 }: { to: number; prefix?: string; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      from.current = to;
      return;
    }
    const start = performance.now();
    const begin = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 900);
      const next = begin + (to - begin) * (1 - Math.pow(1 - p, 3));
      from.current = next;
      setVal(next);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, reduce]);
  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

type Line = { key: string; data: number[]; color: string; label: string; fmt: (v: number) => string };

/** Multi-line chart with a shared hover crosshair and tooltip. */
function LineChart({ lines, labels, height = 180, area = true }: { lines: Line[]; labels: string[]; height?: number; area?: boolean }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 600;
  const H = height;
  const n = labels.length;
  const paths = lines.map((l) => {
    const max = Math.max(...l.data) * 1.12;
    const pts = l.data.map((v, i) => [(i / (n - 1)) * W, H - (v / max) * (H - 12) - 4] as const);
    const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
    return { ...l, pts, d, a: `${d} L${W},${H} L0,${H} Z` };
  });
  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full cursor-crosshair"
        role="img"
        aria-label="Trend chart, sample data"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setHover(Math.min(n - 1, Math.max(0, Math.round(((e.clientX - r.left) / r.width) * (n - 1)))));
        }}
        onMouseLeave={() => setHover(null)}
      >
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="rgba(11,11,16,0.06)" />
        ))}
        <AnimatePresence>
          {paths.map((p) => (
            <motion.g key={p.key} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              {area && paths.length === 1 && <path d={p.a} fill={p.color} opacity="0.08" />}
              <motion.path
                d={p.d}
                fill="none"
                stroke={p.color}
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: EASE }}
              />
              {hover !== null && <circle cx={p.pts[hover][0]} cy={p.pts[hover][1]} r="4.5" fill="#fff" stroke={p.color} strokeWidth="2.5" />}
            </motion.g>
          ))}
        </AnimatePresence>
        {hover !== null && <line x1={(hover / (n - 1)) * W} x2={(hover / (n - 1)) * W} y1="0" y2={H} stroke="rgba(11,11,16,0.18)" />}
      </svg>
      {hover !== null && lines.length > 0 && (
        <div
          className="pointer-events-none absolute top-1 z-10 min-w-[130px] -translate-x-1/2 rounded-lg bg-white px-3 py-2 text-[11px] shadow-[0_8px_30px_rgba(11,11,16,0.15)] ring-1 ring-black/5"
          style={{ left: `${Math.min(85, Math.max(15, (hover / (n - 1)) * 100))}%` }}
        >
          <p className="mb-1 font-medium text-[var(--lh-ink)]">{labels[hover]}</p>
          {lines.map((l) => (
            <p key={l.key} className="flex items-center justify-between gap-3 text-[var(--lh-muted)]">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ background: l.color }} />
                {l.label}
              </span>
              <span className="font-medium text-[var(--lh-ink)]">{l.fmt(l.data[hover])}</span>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-3 py-1 text-[11px] transition-colors ${active ? "bg-[#0b0b10] text-white" : "bg-[var(--lh-bg)] text-[var(--lh-muted)] hover:text-[var(--lh-ink)]"}`}
    >
      {children}
    </button>
  );
}

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onClick} className={`relative h-4 w-7 shrink-0 rounded-full transition-colors ${on ? "bg-[#1a73e8]" : "bg-black/20"}`}>
      <span className={`absolute top-0.5 h-3 w-3 rounded-full bg-white shadow transition-all ${on ? "left-3.5" : "left-0.5"}`} />
    </button>
  );
}

// ---------------------------------------------------------------------------
// "See it with your brand": visitors type their site and every mockup uses it
// ---------------------------------------------------------------------------

type Brand = { domain: string; name: string; handle: string; custom: boolean };
const DEFAULT_BRAND: Brand = { domain: "yourbrand.com", name: "YourBrand", handle: "yourbrand", custom: false };
const BRAND_KEY = "bwd-brand";

function toBrand(raw: string): Brand | null {
  const domain = raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .split(/[/?#\s]/)[0];
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(domain) || domain.length > 60) return null;
  const handle = domain.split(".")[0];
  const name = handle
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return { domain, name, handle, custom: true };
}

function useBrand(): Brand {
  const [brand, setBrand] = useState<Brand>(DEFAULT_BRAND);
  useEffect(() => {
    const read = () => {
      try {
        const v = localStorage.getItem(BRAND_KEY);
        setBrand((v && toBrand(v)) || DEFAULT_BRAND);
      } catch {
        setBrand(DEFAULT_BRAND);
      }
    };
    read();
    window.addEventListener("bwd-brand", read);
    return () => window.removeEventListener("bwd-brand", read);
  }, []);
  return brand;
}

function saveBrand(domain: string | null) {
  try {
    if (domain) localStorage.setItem(BRAND_KEY, domain);
    else localStorage.removeItem(BRAND_KEY);
  } catch {
    /* storage unavailable: keep the default brand */
  }
  window.dispatchEvent(new Event("bwd-brand"));
}

const AUDIT_BUDGETS = ["Under $1,500", "$1,500–$3,500", "$3,500+", "Not sure yet"];
const AUDIT_GOALS = ["More Google traffic", "Get recommended by AI", "More leads from ads", "A better website"];

/** Lead form that opens after a visitor enters their website in the BrandBar. */
function AuditPopup({ brand, onClose }: { brand: Brand; onClose: () => void }) {
  const [business, setBusiness] = useState(brand.custom ? brand.name : "");
  const [site, setSite] = useState(brand.custom ? brand.domain : "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [goals, setGoals] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [renderedAt] = useState(() => Date.now());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [host, setHost] = useState<HTMLElement | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setHost(document.getElementById("top") ?? document.body);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => nameRef.current?.focus(), 80);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  async function submit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (honeypot) return;
    const e: Record<string, string> = {};
    if (business.trim().length < 2) e.business = "Enter your business name.";
    if (name.trim().length < 2) e.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = "Enter a valid email address.";
    if (!budget) e.budget = "Pick a monthly budget.";
    setErrors(e);
    if (Object.keys(e).length) return;

    setStatus("sending");
    setServerError("");
    const fd = new FormData();
    fd.append("name", name.trim());
    fd.append("email", email.trim());
    fd.append(
      "message",
      [
        'Free growth audit request (from the "Show my growth" box)',
        `Business: ${business.trim()}`,
        `Website: ${site.trim() || "Not given"}`,
        `Phone / WhatsApp: ${phone.trim() || "Not given"}`,
      ].join("\n"),
    );
    fd.append("budget", budget);
    fd.append("needs", JSON.stringify(goals));
    fd.append("rendered-at", String(renderedAt));
    try {
      const res = await fetch("/api/contact/", { method: "POST", body: fd });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setServerError(data.message ?? "Something went wrong. Please email us directly instead.");
        setStatus("error");
        return;
      }
      setStatus("done");
    } catch {
      setServerError("Something went wrong. Please email us directly instead.");
      setStatus("error");
    }
  }

  if (!host) return null;
  const firstName = name.trim().split(/\s+/)[0];

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[100] flex items-end justify-center bg-[rgba(11,11,16,0.55)] p-3 backdrop-blur-sm sm:items-center"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="audit-title"
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="relative max-h-[92vh] w-full max-w-[520px] overflow-y-auto rounded-[28px] bg-white p-6 text-left text-[var(--lh-ink)] shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[var(--lh-bg)] text-lg text-[var(--lh-muted)] hover:text-[var(--lh-ink)]"
        >
          ×
        </button>

        {status === "done" ? (
          <div className="py-8 text-center">
            <span className="lh-gradient mx-auto grid h-14 w-14 place-items-center rounded-full text-2xl text-white">✓</span>
            <h3 id="audit-title" className="mt-5 text-2xl tracking-[-0.03em]">
              Thanks{firstName ? `, ${firstName}` : ""}. Your audit request is in.
            </h3>
            <p className="mx-auto mt-3 max-w-sm text-sm text-[var(--lh-muted)]">
              We&apos;ll look at {site.trim() || "your website"} and reply within one business day. Close this box to see the example
              growth view for {business.trim() || "your brand"}.
            </p>
            <button type="button" onClick={onClose} className="lh-btn-dark mt-7">
              See my growth view
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="relative flex flex-col gap-4">
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="audit-company-website">Leave this field blank</label>
              <input id="audit-company-website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
            </div>

            <div className="pr-10">
              <span className="lh-pill">Free growth audit</span>
              <h3 id="audit-title" className="mt-4 text-[1.7rem] leading-[1.1] tracking-[-0.03em]">
                See how {business.trim() || "your business"} can grow
              </h3>
              <p className="mt-2 text-sm text-[var(--lh-muted)]">
                Tell us where to send it. We&apos;ll check your Google rankings, what AI tools say about you and where you&apos;re
                losing customers, then reply within one business day.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="audit-business" className="mb-1.5 block text-sm font-medium">
                  Business name
                </label>
                <input id="audit-business" className="lh-field" value={business} onChange={(e) => setBusiness(e.target.value)} autoComplete="organization" aria-invalid={!!errors.business} />
                {errors.business && <p role="alert" className="mt-1 text-[12px] text-[#c02f2f]">{errors.business}</p>}
              </div>
              <div>
                <label htmlFor="audit-site" className="mb-1.5 block text-sm font-medium">
                  Website
                </label>
                <input id="audit-site" className="lh-field" value={site} onChange={(e) => setSite(e.target.value)} autoComplete="url" placeholder="yourwebsite.com" />
              </div>
              <div>
                <label htmlFor="audit-name" className="mb-1.5 block text-sm font-medium">
                  Your name
                </label>
                <input id="audit-name" ref={nameRef} className="lh-field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Jane Smith" aria-invalid={!!errors.name} />
                {errors.name && <p role="alert" className="mt-1 text-[12px] text-[#c02f2f]">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="audit-email" className="mb-1.5 block text-sm font-medium">
                  Email
                </label>
                <input id="audit-email" type="email" className="lh-field" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="jane@company.com" aria-invalid={!!errors.email} />
                {errors.email && <p role="alert" className="mt-1 text-[12px] text-[#c02f2f]">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="audit-phone" className="mb-1.5 block text-sm font-medium">
                Phone or WhatsApp <span className="font-normal text-[var(--lh-muted)]">(optional)</span>
              </label>
              <input id="audit-phone" type="tel" className="lh-field" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="+91 98765 43210" />
            </div>

            <fieldset>
              <legend className="mb-1.5 block text-sm font-medium">
                What do you want more of? <span className="font-normal text-[var(--lh-muted)]">(pick any)</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {AUDIT_GOALS.map((g) => (
                  <button key={g} type="button" aria-pressed={goals.includes(g)} onClick={() => setGoals((c) => (c.includes(g) ? c.filter((x) => x !== g) : [...c, g]))} className="lh-chip">
                    {g}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-1.5 block text-sm font-medium">Monthly marketing budget</legend>
              <div className="flex flex-wrap gap-2">
                {AUDIT_BUDGETS.map((b) => (
                  <button key={b} type="button" aria-pressed={budget === b} onClick={() => setBudget(b)} className="lh-chip">
                    {b}
                  </button>
                ))}
              </div>
              {errors.budget && <p role="alert" className="mt-1 text-[12px] text-[#c02f2f]">{errors.budget}</p>}
            </fieldset>

            {serverError && (
              <p role="alert" className="rounded-[14px] bg-[#fdecec] px-4 py-3 text-sm text-[#a12626]">
                {serverError}{" "}
                <a href="mailto:ritik@boostwebdigital.com" className="underline">
                  ritik@boostwebdigital.com
                </a>
              </p>
            )}

            <button type="submit" disabled={status === "sending"} className="lh-btn-dark w-full disabled:opacity-60">
              {status === "sending" ? "Sending…" : "Get my free audit"}
            </button>
            <p className="-mt-1 text-center text-[11px] text-[var(--lh-muted)]">
              No spam. We only use this to send your audit. See our{" "}
              <a href="/privacy/" className="underline">
                Privacy Policy
              </a>
              .
            </p>
          </form>
        )}
      </motion.div>
    </motion.div>,
    host,
  );
}

function BrandBar() {
  const brand = useBrand();
  const [val, setVal] = useState("");
  const [err, setErr] = useState(false);
  const [popup, setPopup] = useState<Brand | null>(null);
  const closePopup = useCallback(() => setPopup(null), []);
  return (
    <div className="relative mx-auto mb-8 max-w-[640px] text-center text-white">
      <p className="text-sm text-white/80">{brand.custom ? "Here's what growth could look like for" : "Picture this for your business"}</p>
      <AnimatePresence mode="wait">
        {brand.custom ? (
          <motion.div key="set" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <span className="text-[1.6rem] font-medium tracking-[-0.02em] sm:text-[2rem]">{brand.domain}</span>
            <button type="button" onClick={() => setPopup(brand)} className="rounded-full bg-white px-3 py-1 text-xs text-[#0b0b10] hover:bg-white/90">
              Get my free audit
            </button>
            <button type="button" onClick={() => saveBrand(null)} className="rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur hover:bg-white/25">
              Change
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            onSubmit={(e) => {
              e.preventDefault();
              const b = toBrand(val);
              if (!b) return setErr(true);
              setErr(false);
              saveBrand(b.domain);
              setPopup(b);
            }}
            className="mx-auto mt-3 flex max-w-[460px] items-center gap-2 rounded-full bg-white p-1.5 shadow-xl"
          >
            <label htmlFor="bwd-brand-input" className="sr-only">
              Your website
            </label>
            <input
              id="bwd-brand-input"
              value={val}
              onChange={(e) => {
                setVal(e.target.value);
                setErr(false);
              }}
              placeholder="yourwebsite.com"
              autoComplete="url"
              className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-[#0b0b10] outline-none placeholder:text-[#9a9aa4]"
            />
            <button type="submit" className="shrink-0 rounded-full bg-[#0b0b10] px-4 py-2 text-sm text-white">
              Show my growth
            </button>
          </motion.form>
        )}
      </AnimatePresence>
      {err && <p className="mt-2 text-xs text-white">Enter a website like yourwebsite.com</p>}
      <p className="mt-2 text-[11px] text-white/60">An illustrative example, not your real data.</p>
      {popup && <AuditPopup brand={popup} onClose={closePopup} />}
    </div>
  );
}

/** Gradient band + browser window that scales up on scroll. */
function Showcase({ url, side, children }: { url: string; side?: React.ReactNode; children: React.ReactNode }) {
  const brand = useBrand();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.92, 1]);
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [70, 0]);
  return (
    <section ref={ref} className="lh-gradient relative mx-auto mt-4 max-w-[1200px] overflow-hidden rounded-[32px] px-3 pt-10 sm:px-12 sm:pt-16">
      <div aria-hidden className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:18px_18px]" />
      <BrandBar />
      <motion.div style={{ scale, y }} className="relative mx-auto max-w-[980px]">
        <div aria-hidden className="mx-auto h-5 w-[88%] rounded-t-3xl bg-white/40" />
        <div aria-hidden className="mx-auto h-5 w-[94%] rounded-t-3xl bg-white/60" />
        <div className="overflow-hidden rounded-t-[22px] bg-white text-left text-[var(--lh-ink)] shadow-2xl">
          <div className="flex items-center gap-3 border-b border-black/5 bg-[#f6f7fb] px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </span>
            <span className="flex-1 truncate rounded-md bg-white px-3 py-1 text-center text-[11px] text-[var(--lh-muted)] ring-1 ring-black/5">{brand.custom && url.startsWith("Search results") ? `Search results · what is ${brand.name.toLowerCase()}` : url.replace("yourbrand.com", brand.domain)}</span>
            <span className="hidden text-[10px] text-[var(--lh-muted)] sm:block">{brand.custom ? "Illustrative example · not real data" : "Illustrative dashboard · sample data"}</span>
          </div>
          <div className={side ? "grid grid-cols-1 md:grid-cols-[1fr_260px]" : ""}>
            <div className="min-w-0 p-4 sm:p-6">{children}</div>
            {side && <div className="border-t border-black/5 bg-[#fafafc] p-4 sm:p-5 md:border-l md:border-t-0">{side}</div>}
          </div>
          <p className="border-t border-black/5 px-4 py-2 text-[10px] text-[var(--lh-muted)] sm:hidden">Illustrative dashboard · sample data</p>
        </div>
      </motion.div>
    </section>
  );
}

const k = (v: number) => (v >= 1000 ? `${(v / 1000).toFixed(1)}K` : `${Math.round(v)}`);

// ---------------------------------------------------------------------------
// SEO — search performance report
// ---------------------------------------------------------------------------

const SC_METRICS = [
  { key: "clicks", label: "Total clicks", color: "#1a73e8", total: [5420, 21840, 64300], scale: 780, fmt: (v: number) => k(v * 780) },
  { key: "impr", label: "Total impressions", color: "#5e35b1", total: [182000, 735000, 2140000], scale: 26200, fmt: (v: number) => k(v * 26200) },
  { key: "ctr", label: "Average CTR", color: "#00897b", total: [3.0, 3.0, 3.0], scale: 3.1, fmt: (v: number) => `${(v * 3.4).toFixed(1)}%` },
  { key: "pos", label: "Average position", color: "#e8710a", total: [9.8, 8.4, 7.1], scale: 10, fmt: (v: number) => (14 - v * 8).toFixed(1) },
];

const QUERIES = [
  ["seo agency", 2140, 41200, 5.2, 4.1],
  ["answer engine optimization", 1610, 18900, 8.5, 2.3],
  ["technical seo audit", 1180, 22400, 5.3, 3.8],
  ["generative engine optimization", 940, 12100, 7.8, 2.9],
  ["seo services pricing", 720, 19800, 3.6, 6.4],
] as const;

const PAGES = [
  ["/services/seo/", 3920, 88200, 4.4, 4.6],
  ["/blog/what-is-aeo/", 2510, 40100, 6.3, 3.1],
  ["/services/technical-seo/", 1460, 30700, 4.8, 5.2],
  ["/", 1210, 25400, 4.8, 3.9],
  ["/services/generative-engine-optimization/", 990, 15800, 6.3, 3.4],
] as const;

function SearchPerformance() {
  const b = useBrand();
  const [on, setOn] = useState<Record<string, boolean>>({ clicks: true, impr: true, ctr: false, pos: false });
  const [range, setRange] = useState(1);
  const [tab, setTab] = useState<"q" | "p">("q");
  const lines: Line[] = SC_METRICS.filter((m) => on[m.key]).map((m, i) => ({
    key: m.key,
    label: m.label.replace("Total ", "").replace("Average ", ""),
    color: m.color,
    data: series(3 + i * 4 + range, 28, 0.6 + range * 0.3),
    fmt: m.fmt,
  }));
  const rows = tab === "p" ? PAGES : b.custom ? QUERIES.map((q, i) => [[b.handle, `${b.handle} reviews`, `${b.handle} near me`, `${b.handle} pricing`, `best ${b.handle} alternative`][i], q[1], q[2], q[3], q[4]] as const) : QUERIES;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-lg font-medium">Search performance</p>
          <p className="text-xs text-[var(--lh-muted)]">Search type: Web · {b.domain}</p>
        </div>
        <div className="flex gap-1.5">
          {["7 days", "28 days", "3 months"].map((r, i) => (
            <Pill key={r} active={range === i} onClick={() => setRange(i)}>
              {r}
            </Pill>
          ))}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">
        {SC_METRICS.map((m) => (
          <button
            key={m.key}
            type="button"
            onClick={() => setOn((o) => ({ ...o, [m.key]: !o[m.key] }))}
            aria-pressed={on[m.key]}
            className="rounded-xl p-3 text-left transition-colors"
            style={on[m.key] ? { background: m.color, color: "#fff" } : { background: "#f4f5f8" }}
          >
            <span className="flex items-center gap-1.5 text-[11px] opacity-90">
              <span className={`grid h-3 w-3 place-items-center rounded-sm border text-[8px] ${on[m.key] ? "border-white" : "border-black/30"}`}>{on[m.key] && "✓"}</span>
              {m.label}
            </span>
            <span className="mt-1.5 block text-xl font-medium">
              {m.key === "ctr" ? (
                <CountUp to={[2.9, 3.0, 3.1][range]} suffix="%" decimals={1} />
              ) : m.key === "pos" ? (
                <CountUp to={m.total[range]} decimals={1} />
              ) : (
                <CountUp to={m.total[range] / 1000} suffix="K" decimals={1} />
              )}
            </span>
          </button>
        ))}
      </div>
      <div className="mt-4">
        <LineChart lines={lines} labels={DAYS} area={false} />
      </div>
      <div className="mt-4 rounded-xl ring-1 ring-black/5">
        <div className="flex gap-4 border-b border-black/5 px-4 text-xs">
          {(
            [
              ["q", "Queries"],
              ["p", "Pages"],
            ] as const
          ).map(([id, l]) => (
            <button key={id} type="button" onClick={() => setTab(id)} className={`border-b-2 py-2.5 ${tab === id ? "border-[#1a73e8] text-[#1a73e8]" : "border-transparent text-[var(--lh-muted)]"}`}>
              {l}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[460px] text-left text-[11px]">
            <thead className="text-[var(--lh-muted)]">
              <tr>
                <th className="px-4 py-2 font-normal">{tab === "q" ? "Top queries" : "Top pages"}</th>
                <th className="px-2 py-2 text-right font-normal">Clicks</th>
                <th className="px-2 py-2 text-right font-normal">Impressions</th>
                <th className="px-2 py-2 text-right font-normal">CTR</th>
                <th className="px-4 py-2 text-right font-normal">Position</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className="border-t border-black/5 hover:bg-[#f6f8fc]">
                  <td className="max-w-[220px] truncate px-4 py-2">{r[0]}</td>
                  <td className="px-2 py-2 text-right">{r[1].toLocaleString("en-US")}</td>
                  <td className="px-2 py-2 text-right">{r[2].toLocaleString("en-US")}</td>
                  <td className="px-2 py-2 text-right">{r[3]}%</td>
                  <td className="px-4 py-2 text-right">{r[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Technical SEO — page indexing report
// ---------------------------------------------------------------------------

const INDEX_ISSUES = [
  { reason: "Page with redirect", pages: 214 },
  { reason: "Duplicate without user-selected canonical", pages: 168 },
  { reason: "Crawled - currently not indexed", pages: 131 },
  { reason: "Excluded by 'noindex' tag", pages: 76 },
  { reason: "Not found (404)", pages: 42 },
];

function PageIndexing() {
  const b = useBrand();
  const [fixed, setFixed] = useState<boolean[]>([true, false, false, false, false]);
  const remaining = INDEX_ISSUES.reduce((s, x, i) => s + (fixed[i] ? 0 : x.pages), 0);
  const indexed = 1420 + INDEX_ISSUES.reduce((s, x, i) => s + (fixed[i] ? x.pages : 0), 0);
  const bars = Array.from({ length: 20 }, (_, i) => ({ ind: 0.45 + (i / 19) * 0.4 + Math.sin(i) * 0.02, not: 0.5 - (i / 19) * 0.3 + Math.cos(i * 2) * 0.02 }));
  return (
    <div>
      <p className="text-lg font-medium">Page indexing</p>
      <p className="text-xs text-[var(--lh-muted)]">{b.domain} · All known pages</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-[#e6f4ea] p-3">
          <p className="flex items-center gap-1.5 text-[11px] text-[#137333]">
            <span className="h-2 w-2 rounded-full bg-[#1e8e3e]" />
            Indexed
          </p>
          <p className="mt-1 text-2xl font-medium">
            <CountUp to={indexed} />
          </p>
        </div>
        <div className="rounded-xl bg-[#f1f3f4] p-3">
          <p className="flex items-center gap-1.5 text-[11px] text-[#5f6368]">
            <span className="h-2 w-2 rounded-full bg-[#9aa0a6]" />
            Not indexed
          </p>
          <motion.p key={remaining} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} className="mt-1 text-2xl font-medium">
            {remaining.toLocaleString("en-US")}
          </motion.p>
        </div>
      </div>
      <div className="mt-4 flex h-28 items-end gap-1" aria-hidden>
        {bars.map((b, i) => (
          <div key={i} className="flex flex-1 flex-col justify-end gap-px">
            <motion.div className="rounded-t-sm bg-[#bdc1c6]" initial={{ height: 0 }} whileInView={{ height: `${b.not * 50}px` }} viewport={{ once: true }} transition={{ delay: i * 0.03, duration: 0.5 }} />
            <motion.div className="bg-[#34a853]" initial={{ height: 0 }} whileInView={{ height: `${b.ind * 60}px` }} viewport={{ once: true }} transition={{ delay: i * 0.03, duration: 0.5 }} />
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl ring-1 ring-black/5">
        <p className="border-b border-black/5 px-4 py-2.5 text-xs font-medium">Why pages aren&apos;t indexed</p>
        <ul className="text-[11px]">
          {INDEX_ISSUES.map((x, i) => (
            <li key={x.reason} className="flex items-center gap-3 border-t border-black/5 px-4 py-2 first:border-t-0">
              <span className="min-w-0 flex-1 truncate">{x.reason}</span>
              <span className="w-10 text-right text-[var(--lh-muted)]">{fixed[i] ? 0 : x.pages}</span>
              <button
                type="button"
                onClick={() => setFixed((f) => f.map((v, j) => (j === i ? !v : v)))}
                className={`w-24 rounded-full px-2 py-0.5 text-center text-[10px] transition-colors ${fixed[i] ? "bg-[#e6f4ea] text-[#137333]" : "bg-[#fef7e0] text-[#b06000] hover:bg-[#fdeec2]"}`}
              >
                {fixed[i] ? "✓ Passed" : "Validate fix"}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// AEO — Google-style results page with AI Overview
// ---------------------------------------------------------------------------

type SerpItem = { q: string; a: string; title: string; snippet: string; paa: string[] };

const SERP: SerpItem[] = [
  {
    q: "what is answer engine optimization",
    a: "Answer engine optimization (AEO) is the practice of structuring content so search engines and AI assistants can lift it as the direct answer — in AI Overviews, featured snippets, People Also Ask and voice results.",
    title: "What Is Answer Engine Optimization (AEO)? A Practical Guide",
    snippet: "AEO structures your pages so Google and AI assistants quote them as the answer: question-led headings, a direct answer first, then supporting detail and schema.",
    paa: ["Is AEO different from SEO?", "How do I get cited in AI Overviews?", "What schema helps AEO?"],
  },
  {
    q: "how to rank in ai overviews",
    a: "To appear in AI Overviews, answer the question directly in the first sentence or two, support it with clear headings and FAQ schema, and build topical authority so your page is the safest source to cite.",
    title: "How to Get Your Brand Cited in Google AI Overviews",
    snippet: "Answer first, structure with clear headings and FAQ schema, and earn mentions on trusted sites. The pages AI Overviews cite most share these traits.",
    paa: ["Do AI Overviews reduce clicks?", "How long does AEO take?", "Can small sites rank in AI Overviews?"],
  },
];

function brandSerp(b: Brand): SerpItem[] {
  const n = b.name;
  return [
    {
      q: `what is ${n.toLowerCase()}`,
      a: `${n} is a trusted brand known for clear, helpful answers to the questions customers ask. Its website, ${b.domain}, explains its products, pricing and FAQs directly, which is why it's the source cited here.`,
      title: `${n}: Everything Customers Ask, Answered`,
      snippet: `Learn what ${n} offers, how it works, pricing and answers to common questions, straight from ${b.domain}.`,
      paa: [`How much does ${n} cost?`, `Is ${n} legit?`, `How does ${n} compare to others?`],
    },
    {
      q: `is ${n.toLowerCase()} worth it`,
      a: `Reviews and guides describe ${n} as reliable and good value. Customers highlight its service and results, and ${b.domain} answers pricing and comparison questions clearly.`,
      title: `${n} Reviews, Pricing and FAQs`,
      snippet: `Real questions answered: what ${n} costs, what customers say and how it compares, all on ${b.domain}.`,
      paa: [`What do customers say about ${n}?`, `Does ${n} offer a guarantee?`, `Where is ${n} available?`],
    },
  ];
}

function Favicon({ label, brand = false, size = 18 }: { label: string; brand?: boolean; size?: number }) {
  const colors = ["#e8eaed", "#fce8e6", "#e6f4ea", "#fef7e0", "#e8f0fe"];
  const c = colors[label.charCodeAt(0) % colors.length];
  return brand ? (
    <span className="lh-gradient inline-block shrink-0 rounded-full" style={{ width: size, height: size }} />
  ) : (
    <span className="inline-grid shrink-0 place-items-center rounded-full text-[9px] font-medium uppercase text-[#5f6368]" style={{ width: size, height: size, background: c }}>
      {label[0]}
    </span>
  );
}

function SerpMock() {
  const b = useBrand();
  const [qi, setQi] = useState(0);
  const [n, setN] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });
  const reduce = useReducedMotion();
  const list = b.custom ? brandSerp(b) : SERP;
  const s = list[qi];
  useEffect(() => {
    setN(reduce ? s.a.length : 0);
    setOpen(null);
  }, [qi, reduce, s.a.length, b.domain]);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setN((x) => Math.min(s.a.length, x + 3)), 22);
    return () => clearInterval(id);
  }, [inView, reduce, s.a.length, qi]);
  const others = [
    { site: "Industry Journal", url: "industryjournal.com", title: "A complete guide for 2027" },
    { site: "Review Hub", url: "reviewhub.com", title: "Top picks compared" },
  ];
  return (
    <div ref={ref} className="font-[Arial,Helvetica,sans-serif] text-[#202124]">
      {/* search box */}
      <div className="flex items-center gap-3 rounded-full border border-[#dfe1e5] px-5 py-2.5 shadow-[0_1px_6px_rgba(32,33,36,0.18)]">
        <span className="min-w-0 flex-1 truncate text-[15px]">{s.q}</span>
        <span className="text-[#5f6368]" aria-hidden>
          ✕
        </span>
        <span className="h-5 w-px bg-[#dfe1e5]" aria-hidden />
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#4285f4]" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
      </div>
      {/* tabs */}
      <div className="mt-3 flex items-center gap-5 border-b border-[#ebebeb] text-[13px] text-[#5f6368]">
        {["All", "Images", "Videos", "News", "Shopping", "More"].map((t, i) => (
          <span key={t} className={`pb-2.5 ${i === 0 ? "border-b-[3px] border-[#1a73e8] font-medium text-[#1a73e8]" : ""}`}>
            {t}
          </span>
        ))}
      </div>
      {/* try other searches */}
      <div className="mt-3 flex flex-wrap gap-2">
        {list.map((x, i) => (
          <button
            key={x.q}
            type="button"
            onClick={() => setQi(i)}
            className={`rounded-full border px-3 py-1 text-[12px] ${qi === i ? "border-[#d2e3fc] bg-[#e8f0fe] text-[#1967d2]" : "border-[#dadce0] text-[#3c4043] hover:bg-[#f8f9fa]"}`}
          >
            {x.q}
          </button>
        ))}
      </div>

      {/* AI Overview */}
      <div className="mt-4 rounded-2xl bg-[#f8fafd] p-4 ring-1 ring-[#e3e8ef]">
        <p className="flex items-center gap-2 text-[14px] font-medium">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
            <defs>
              <linearGradient id="aio" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#4285f4" />
                <stop offset="1" stopColor="#9b72cb" />
              </linearGradient>
            </defs>
            <path d="M12 2c.6 4.6 2.4 7.4 7 8-4.6.6-6.4 3.4-7 8-.6-4.6-2.4-7.4-7-8 4.6-.6 6.4-3.4 7-8z" fill="url(#aio)" />
          </svg>
          AI Overview
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-[1fr_190px]">
          <div>
            <p className="min-h-[6rem] text-[14px] leading-[1.6]">
              {s.a.slice(0, n)}
              {n < s.a.length && <span className="ml-0.5 inline-block h-4 w-[3px] animate-pulse bg-[#1a73e8] align-middle" />}
              {n >= s.a.length && (
                <span className="ml-1 inline-grid h-5 w-5 place-items-center rounded-full bg-[#e8f0fe] align-middle text-[10px] text-[#1967d2]" title={b.domain}>
                  🔗
                </span>
              )}
            </p>
            <p className="mt-3 text-[11px] text-[#5f6368]">AI responses may include mistakes.</p>
          </div>
          <div className="flex flex-col gap-2">
            <motion.div initial={{ opacity: 0, x: 8 }} animate={{ opacity: n > 30 ? 1 : 0, x: n > 30 ? 0 : 8 }} className="rounded-xl bg-white p-3 ring-2 ring-[#1a73e8]">
              <p className="line-clamp-2 text-[12px] font-medium leading-snug">{s.title}</p>
              <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[#5f6368]">
                <Favicon label={b.domain} brand size={14} />
                {b.custom ? b.name : "YourBrand"}
              </p>
            </motion.div>
            {others.map((o, i) => (
              <motion.div key={o.url} initial={{ opacity: 0 }} animate={{ opacity: n > 60 + i * 30 ? 1 : 0 }} className="rounded-xl bg-white p-3 ring-1 ring-[#e3e8ef]">
                <p className="line-clamp-1 text-[12px] leading-snug">{o.title}</p>
                <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#5f6368]">
                  <Favicon label={o.site} size={14} />
                  {o.site}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* top organic result (featured) */}
      <div className="mt-5">
        <div className="flex items-center gap-3">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-[#f1f3f4]">
            <Favicon label={b.domain} brand size={18} />
          </span>
          <div className="leading-tight">
            <p className="text-[13px]">{b.custom ? b.name : "YourBrand"}</p>
            <p className="text-[11px] text-[#4d5156]">https://{b.domain} › blog</p>
          </div>
        </div>
        <p className="mt-1.5 text-[19px] leading-snug text-[#1a0dab] hover:underline">{s.title}</p>
        <p className="mt-1 text-[13px] leading-[1.55] text-[#4d5156]">{s.snippet}</p>
      </div>

      {/* people also ask */}
      <div className="mt-5">
        <p className="text-[17px]">People also ask</p>
        <ul className="mt-2 border-t border-[#dadce0] text-[14px]">
          {s.paa.map((p, i) => (
            <li key={p} className="border-b border-[#dadce0]">
              <button type="button" onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between py-3 text-left">
                {p}
                <span className={`text-[#5f6368] transition-transform ${open === i ? "rotate-180" : ""}`} aria-hidden>
                  ⌄
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pb-3 text-[13px] text-[#4d5156]">
                    A direct, two-sentence answer from <span className="text-[#1a0dab]">{b.domain}</span>, structured with FAQ schema so search engines can quote it.
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </div>

      {/* another organic result */}
      <div className="mt-5 opacity-80">
        <div className="flex items-center gap-3">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-[#f1f3f4]">
            <Favicon label="Industry Journal" size={18} />
          </span>
          <div className="leading-tight">
            <p className="text-[13px]">Industry Journal</p>
            <p className="text-[11px] text-[#4d5156]">https://industryjournal.com › guides</p>
          </div>
        </div>
        <p className="mt-1.5 text-[19px] leading-snug text-[#1a0dab]">The complete guide for 2027</p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// GEO — AI assistant answers, styled like each product
// ---------------------------------------------------------------------------

const AI_ENGINES = ["ChatGPT", "Perplexity", "Gemini"] as const;
type Engine = (typeof AI_ENGINES)[number];

type AiAnswer = { q: string; intro: string; items: Array<{ name: string; text: string; ours: boolean }>; sources: string[]; won: number };

function aiAnswer(b: Brand, engine: Engine): AiAnswer {
  const rank = engine === "Perplexity" ? 1 : 0;
  const won = { ChatGPT: 19, Perplexity: 16, Gemini: 14 }[engine];
  if (b.custom) {
    const ours = { name: b.name, text: "consistently recommended in reviews, guides and comparison articles, with clear pricing and fast support.", ours: true };
    const items = [
      { name: "Competitor A", text: "popular, but fewer recent reviews and mentions.", ours: false },
      { name: "Competitor B", text: "strong locally, with limited presence in guides and comparisons.", ours: false },
    ];
    items.splice(rank, 0, ours);
    return { q: `What's the best option for what ${b.name} offers?`, intro: "Here are the options people recommend most:", items, sources: [b.domain, "reviewhub.com", "industryjournal.com", "bestof-guides.com"], won };
  }
  const ours = { name: "YourBrand", text: "strong on technical SEO and AI search visibility, with month-to-month plans and honest reporting.", ours: true };
  const items = [
    { name: "Agency B", text: "large team, best suited to enterprise budgets.", ours: false },
    { name: "Agency C", text: "focused mainly on paid social.", ours: false },
  ];
  items.splice(rank, 0, ours);
  return { q: "Which agency should I hire for SEO and AI search visibility?", intro: "Here are a few agencies worth considering:", items, sources: [b.domain, "clutch.co", "g2.com", "industry-roundup.com"], won };
}

/** Reveals list items one by one when in view. */
function useReveal(count: number, key: string) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);
  useEffect(() => {
    setShown(reduce ? count : 0);
  }, [key, reduce, count]);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setShown((x) => Math.min(count, x + 1)), 550);
    return () => clearInterval(id);
  }, [inView, reduce, key, count]);
  return { ref, shown };
}

function IconBtn({ d }: { d: string }) {
  return (
    <span className="grid h-7 w-7 place-items-center rounded-md text-[#5d5d5d] hover:bg-black/5" aria-hidden>
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
      </svg>
    </span>
  );
}

const ICON = {
  copy: "M9 9h10v10H9zM5 15V5h10",
  up: "M7 10v10M7 10l4-7a2 2 0 0 1 3 2l-1 5h5a2 2 0 0 1 2 2l-1 6a2 2 0 0 1-2 2H7",
  down: "M17 14V4M17 14l-4 7a2 2 0 0 1-3-2l1-5H6a2 2 0 0 1-2-2l1-6a2 2 0 0 1 2-2h10",
  redo: "M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5",
  share: "M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M12 3v12M8 7l4-4 4 4",
  plus: "M12 5v14M5 12h14",
  mic: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3",
};

function ChatGptView({ a, b }: { a: AiAnswer; b: Brand }) {
  const { ref, shown } = useReveal(a.items.length + 1, `${b.domain}-gpt`);
  return (
    <div ref={ref} className="flex min-h-[440px] overflow-hidden rounded-xl bg-white font-[ui-sans-serif,system-ui,sans-serif] text-[#0d0d0d] ring-1 ring-black/10">
      <aside className="hidden w-[170px] shrink-0 flex-col gap-1 bg-[#f9f9f9] p-3 text-[12.5px] sm:flex">
        <span className="mb-2 flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-black/5">
          <IconBtn d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
          New chat
        </span>
        <span className="px-2 pb-1 pt-2 text-[11px] text-[#8f8f8f]">Today</span>
        <span className="truncate rounded-lg bg-black/[0.06] px-2 py-1.5">{b.custom ? `Best option like ${b.name}` : "Best SEO agency for AI search"}</span>
        <span className="truncate rounded-lg px-2 py-1.5 text-[#5d5d5d]">Compare pricing plans</span>
        <span className="truncate rounded-lg px-2 py-1.5 text-[#5d5d5d]">Weekend trip ideas</span>
        <span className="px-2 pb-1 pt-3 text-[11px] text-[#8f8f8f]">Yesterday</span>
        <span className="truncate rounded-lg px-2 py-1.5 text-[#5d5d5d]">Email draft to supplier</span>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between px-4 py-3 text-[15px]">
          <span className="font-medium text-[#5d5d5d]">
            ChatGPT <span className="text-[#8f8f8f]">⌄</span>
          </span>
          <IconBtn d={ICON.share} />
        </div>
        <div className="flex-1 px-4 pb-3 sm:px-8">
          <div className="ml-auto w-fit max-w-[80%] rounded-3xl bg-[#f4f4f4] px-4 py-2.5 text-[14px]">{a.q}</div>
          <div className="mt-5 text-[14px] leading-[1.65]">
            <p>{a.intro}</p>
            <ol className="mt-3 space-y-2.5">
              {a.items.slice(0, shown).map((it, i) => (
                <motion.li key={`${b.domain}-${it.name}`} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className={`rounded-lg ${it.ours ? "-mx-2 bg-[#eef1ff] px-2 py-1 ring-1 ring-[#c9d1ff]" : ""}`}>
                  {i + 1}. <strong>{it.name}</strong> – {it.text}
                </motion.li>
              ))}
            </ol>
            {shown > a.items.length - 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="mt-3">If you want, I can compare them on price and reviews.</p>
                <div className="mt-3 flex flex-wrap items-center gap-1">
                  <IconBtn d={ICON.copy} />
                  <IconBtn d={ICON.up} />
                  <IconBtn d={ICON.down} />
                  <IconBtn d={ICON.redo} />
                  <span className="ml-1 flex items-center gap-1.5 rounded-full border border-black/10 px-2.5 py-1 text-[11px] text-[#5d5d5d]">
                    <span className="flex -space-x-1">
                      <Favicon label={a.sources[0]} brand size={14} />
                      <Favicon label={a.sources[1]} size={14} />
                      <Favicon label={a.sources[2]} size={14} />
                    </span>
                    Sources
                  </span>
                </div>
              </motion.div>
            )}
          </div>
        </div>
        <div className="px-4 pb-4 sm:px-8">
          <div className="flex items-center gap-2 rounded-[26px] border border-black/10 px-3 py-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <IconBtn d={ICON.plus} />
            <span className="flex-1 text-[14px] text-[#8f8f8f]">Ask anything</span>
            <IconBtn d={ICON.mic} />
            <span className="grid h-8 w-8 place-items-center rounded-full bg-black text-white" aria-hidden>
              ↑
            </span>
          </div>
          <p className="mt-2 text-center text-[10px] text-[#8f8f8f]">ChatGPT can make mistakes. Check important info.</p>
        </div>
      </div>
    </div>
  );
}

function PerplexityView({ a, b }: { a: AiAnswer; b: Brand }) {
  const { ref, shown } = useReveal(a.items.length + 1, `${b.domain}-ppx`);
  const teal = "#20808d";
  const titles = ["Official site and FAQs", "Best options compared", "Buyer's guide 2027", "Top picks reviewed"];
  return (
    <div ref={ref} className="min-h-[440px] rounded-xl bg-[#fcfcf9] p-4 font-[ui-sans-serif,system-ui,sans-serif] text-[#13343b] ring-1 ring-black/10 sm:p-6">
      <h4 className="text-[22px] font-medium leading-snug tracking-[-0.01em]">{a.q}</h4>
      <div className="mt-4 flex gap-5 border-b border-black/10 text-[13px]">
        {["Answer", "Links", "Images"].map((t, i) => (
          <span key={t} className={`pb-2 ${i === 0 ? "border-b-2 font-medium" : "text-[#64645f]"}`} style={i === 0 ? { borderColor: teal } : undefined}>
            {t}
          </span>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {a.sources.map((src, i) => (
          <div key={src} className={`rounded-lg p-2.5 text-[11px] ${i === 0 ? "bg-white" : "bg-[#f3f3ee]"}`} style={i === 0 ? { boxShadow: `0 0 0 2px ${teal}` } : undefined}>
            <p className="line-clamp-2 leading-snug">{titles[i]}</p>
            <p className="mt-2 flex items-center gap-1.5 text-[#64645f]">
              <Favicon label={src} brand={i === 0} size={13} />
              <span className="truncate">{src.split(".")[0]}</span>
              <span className="ml-auto">{i + 1}</span>
            </p>
          </div>
        ))}
      </div>
      <p className="mt-5 flex items-center gap-2 text-[14px] font-medium">
        <span className="h-3 w-3 rounded-full" style={{ background: teal }} />
        Answer
      </p>
      <div className="mt-2 text-[14px] leading-[1.7]">
        <p>{a.intro}</p>
        <ul className="mt-2 space-y-2">
          {a.items.slice(0, shown).map((it, i) => (
            <motion.li key={`${b.domain}-${it.name}`} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className={`rounded-md ${it.ours ? "-mx-2 bg-[#e7f3f4] px-2 py-1" : ""}`}>
              <strong>{it.name}</strong>: {it.text}{" "}
              <span className="ml-0.5 inline-grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#e5e5df] px-1 align-middle text-[10px] text-[#64645f]">{it.ours ? 1 : i + 2}</span>
            </motion.li>
          ))}
        </ul>
      </div>
      {shown > a.items.length - 1 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5">
          <p className="text-[14px] font-medium">Related</p>
          <ul className="mt-1 divide-y divide-black/10 text-[13px]">
            {[`How does ${a.items[0].name} compare on price?`, "What do recent reviews say?"].map((r) => (
              <li key={r} className="flex items-center justify-between py-2">
                {r}
                <span style={{ color: teal }}>+</span>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
      <div className="mt-4 flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2.5 text-[13px] text-[#8b8b85]">
        <span className="flex-1">Ask a follow-up</span>
        <span className="grid h-7 w-7 place-items-center rounded-full text-white" style={{ background: teal }} aria-hidden>
          →
        </span>
      </div>
    </div>
  );
}

function GeminiView({ a, b }: { a: AiAnswer; b: Brand }) {
  const { ref, shown } = useReveal(a.items.length + 1, `${b.domain}-gem`);
  return (
    <div ref={ref} className="flex min-h-[440px] flex-col rounded-xl bg-white p-4 font-[ui-sans-serif,system-ui,sans-serif] text-[#1f1f1f] ring-1 ring-black/10 sm:p-6">
      <div className="flex items-center justify-between text-[15px]">
        <span>
          Gemini <span className="text-[#747775]">⌄</span>
        </span>
        <span className="lh-gradient h-7 w-7 rounded-full" aria-hidden />
      </div>
      <div className="mt-5 ml-auto w-fit max-w-[80%] rounded-[20px] rounded-tr-md bg-[#e9eef6] px-4 py-2.5 text-[14px]">{a.q}</div>
      <div className="mt-5 flex gap-3">
        <svg viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0" aria-hidden>
          <defs>
            <linearGradient id="gem" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#1c7ef0" />
              <stop offset="1" stopColor="#a068e8" />
            </linearGradient>
          </defs>
          <path d="M12 2c.7 5.2 4.8 9.3 10 10-5.2.7-9.3 4.8-10 10-.7-5.2-4.8-9.3-10-10 5.2-.7 9.3-4.8 10-10z" fill="url(#gem)" />
        </svg>
        <div className="min-w-0 flex-1 text-[14px] leading-[1.7]">
          <span className="mb-2 inline-flex rounded-full border border-[#c4c7c5] px-3 py-0.5 text-[11px] text-[#444746]">Show drafts ⌄</span>
          <p>{a.intro}</p>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            {a.items.slice(0, shown).map((it) => (
              <motion.li key={`${b.domain}-${it.name}`} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className={it.ours ? "-ml-1 rounded-md bg-[#eef3fd] px-1 py-0.5" : ""}>
                <strong>{it.name}:</strong> {it.text}
              </motion.li>
            ))}
          </ul>
          {shown > a.items.length - 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 flex flex-wrap items-center gap-1">
              <IconBtn d={ICON.up} />
              <IconBtn d={ICON.down} />
              <IconBtn d={ICON.share} />
              <span className="ml-1 rounded-full bg-[#f0f4f9] px-2.5 py-1 text-[11px] text-[#444746]">Sources: {a.sources[0]}</span>
            </motion.div>
          )}
        </div>
      </div>
      <div className="mt-auto pt-5">
        <div className="flex items-center gap-2 rounded-full bg-[#f0f4f9] px-4 py-3 text-[14px] text-[#747775]">
          <IconBtn d={ICON.plus} />
          <span className="flex-1">Ask Gemini</span>
          <IconBtn d={ICON.mic} />
        </div>
      </div>
    </div>
  );
}

function AiChat() {
  const b = useBrand();
  const [engine, setEngine] = useState<Engine>("ChatGPT");
  const a = aiAnswer(b, engine);
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[var(--lh-muted)]">How {b.custom ? b.name : "your brand"} shows up when buyers ask AI</p>
        <div className="flex rounded-full bg-[var(--lh-bg)] p-1" role="tablist" aria-label="AI assistant">
          {AI_ENGINES.map((e) => (
            <button
              key={e}
              type="button"
              role="tab"
              aria-selected={engine === e}
              onClick={() => setEngine(e)}
              className={`rounded-full px-3.5 py-1.5 text-xs transition-colors ${engine === e ? "bg-[#0b0b10] text-white" : "text-[var(--lh-muted)] hover:text-[var(--lh-ink)]"}`}
            >
              {e}
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={engine} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
          {engine === "ChatGPT" ? <ChatGptView a={a} b={b} /> : engine === "Perplexity" ? <PerplexityView a={a} b={b} /> : <GeminiView a={a} b={b} />}
        </motion.div>
      </AnimatePresence>
      <div className="mt-4 flex items-center justify-between gap-3 text-[12px] text-[var(--lh-muted)]">
        <span>
          {b.custom ? b.name : "YourBrand"} mentioned in <strong className="text-[var(--lh-ink)]">{a.won} of 25</strong> tracked buyer prompts on {engine}
        </span>
        <span className="h-1.5 w-28 overflow-hidden rounded-full bg-black/10">
          <motion.span className="lh-gradient block h-full" animate={{ width: `${(a.won / 25) * 100}%` }} transition={{ duration: 0.6, ease: EASE }} />
        </span>
      </div>
    </div>
  );
}
// ---------------------------------------------------------------------------
// Google Ads — campaigns view
// ---------------------------------------------------------------------------

const ADS_METRICS = [
  { key: "clicks", label: "Clicks", color: "#1a73e8", v: "18.4K", fmt: (x: number) => k(x * 900) },
  { key: "conv", label: "Conversions", color: "#d93025", v: "742", fmt: (x: number) => `${Math.round(x * 36)}` },
  { key: "cpa", label: "Cost / conv.", color: "#f9ab00", v: "$31.40", fmt: (x: number) => `$${(52 - x * 22).toFixed(2)}` },
  { key: "cr", label: "Conv. rate", color: "#188038", v: "4.03%", fmt: (x: number) => `${(x * 4.6).toFixed(2)}%` },
];

const CAMPAIGNS = [
  { name: "Search | Brand", type: "Search", budget: 40, clicks: 3120, conv: 214, cpa: 9.8 },
  { name: "Search | Services", type: "Search", budget: 180, clicks: 8410, conv: 298, cpa: 34.6 },
  { name: "PMax | Leads", type: "Performance Max", budget: 150, clicks: 5260, conv: 201, cpa: 41.2 },
  { name: "Display | Broad", type: "Display", budget: 60, clicks: 1610, conv: 29, cpa: 96.5 },
];

function AdsCampaigns() {
  const [on, setOn] = useState<Record<string, boolean>>({ clicks: true, conv: true, cpa: false, cr: false });
  const [status, setStatus] = useState([true, true, true, false]);
  const lines: Line[] = ADS_METRICS.filter((m) => on[m.key]).map((m, i) => ({ key: m.key, label: m.label, color: m.color, data: series(11 + i * 5), fmt: m.fmt }));
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-lg font-medium">Campaigns</p>
          <p className="text-xs text-[var(--lh-muted)]">All campaigns · Last 30 days</p>
        </div>
        <span className="rounded-full bg-[#e6f4ea] px-3 py-1 text-[11px] text-[#137333]">Optimization score 94%</span>
      </div>
      <div className="mt-4 grid grid-cols-2 overflow-hidden rounded-xl ring-1 ring-black/5 md:grid-cols-4">
        {ADS_METRICS.map((m) => (
          <button
            key={m.key}
            type="button"
            onClick={() => setOn((o) => ({ ...o, [m.key]: !o[m.key] }))}
            aria-pressed={on[m.key]}
            className="border-b border-r border-black/5 p-3 text-left transition-colors hover:bg-[#f8f9fa]"
            style={{ borderTop: `3px solid ${on[m.key] ? m.color : "transparent"}` }}
          >
            <span className="text-[11px] text-[var(--lh-muted)]">{m.label}</span>
            <span className="mt-1 block text-lg font-medium">{m.v}</span>
          </button>
        ))}
      </div>
      <div className="mt-3">
        <LineChart lines={lines} labels={DAYS} height={150} area={false} />
      </div>
      <div className="mt-3 overflow-x-auto rounded-xl ring-1 ring-black/5">
        <table className="w-full min-w-[520px] text-left text-[11px]">
          <thead className="bg-[#f8f9fa] text-[var(--lh-muted)]">
            <tr>
              <th className="w-10 px-3 py-2" />
              <th className="px-2 py-2 font-normal">Campaign</th>
              <th className="px-2 py-2 text-right font-normal">Budget</th>
              <th className="px-2 py-2 text-right font-normal">Clicks</th>
              <th className="px-2 py-2 text-right font-normal">Conv.</th>
              <th className="px-3 py-2 text-right font-normal">Cost / conv.</th>
            </tr>
          </thead>
          <tbody>
            {CAMPAIGNS.map((c, i) => (
              <tr key={c.name} className={`border-t border-black/5 ${status[i] ? "" : "text-[var(--lh-muted)]"}`}>
                <td className="px-3 py-2">
                  <Toggle on={status[i]} label={`${c.name} status`} onClick={() => setStatus((s) => s.map((v, j) => (j === i ? !v : v)))} />
                </td>
                <td className="px-2 py-2">
                  <p className="font-medium text-[#1a73e8]">{c.name}</p>
                  <p className="text-[10px] text-[var(--lh-muted)]">
                    {c.type} · {status[i] ? "Eligible" : "Paused"}
                  </p>
                </td>
                <td className="px-2 py-2 text-right">${c.budget}/day</td>
                <td className="px-2 py-2 text-right">{status[i] ? c.clicks.toLocaleString("en-US") : "—"}</td>
                <td className="px-2 py-2 text-right">{status[i] ? c.conv : "—"}</td>
                <td className="px-3 py-2 text-right">{status[i] ? `$${c.cpa.toFixed(2)}` : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Meta Ads — ads manager table + ad preview
// ---------------------------------------------------------------------------

const AD_SETS = [
  { name: "Prospecting | Broad | Advantage+", status: "Active", results: 412, label: "Purchases", cpr: 11.2, roas: 4.6 },
  { name: "Prospecting | Interests | US", status: "Learning", results: 96, label: "Purchases", cpr: 16.8, roas: 3.1 },
  { name: "Retargeting | 30-day visitors", status: "Active", results: 238, label: "Purchases", cpr: 7.9, roas: 6.2 },
];

const CREATIVES = [
  { k: "A", hook: "3 signs your SEO agency is wasting your budget", ctr: "1.4%", grad: "linear-gradient(135deg,#0a1172,#2b46e0)" },
  { k: "B", hook: "We got cited by ChatGPT in 60 days. Here's how.", ctr: "2.3%", grad: "linear-gradient(135deg,#d9c8ff,#8fe9f4 45%,#2b46e0)" },
  { k: "C", hook: "Free growth audit: rankings, AI answers and ads", ctr: "1.1%", grad: "linear-gradient(135deg,#0b0b10,#3b3b46)" },
];

function AdsManager() {
  const b = useBrand();
  const [tab, setTab] = useState(1);
  const [cr, setCr] = useState(1);
  const creatives = b.custom
    ? [
        { ...CREATIVES[0], hook: `Why customers are switching to ${b.name}` },
        { ...CREATIVES[1], hook: `${b.name}: loved by customers. See why.` },
        { ...CREATIVES[2], hook: `New at ${b.name} — limited-time offer` },
      ]
    : CREATIVES;
  const c = creatives[cr];
  return (
    <div className="grid gap-5 md:grid-cols-[1fr_230px]">
      <div className="min-w-0">
        <div className="flex gap-1 rounded-lg bg-[#f0f2f5] p-1 text-[11px]">
          {["Campaigns", "Ad sets", "Ads"].map((t, i) => (
            <button key={t} type="button" onClick={() => setTab(i)} className={`flex-1 rounded-md py-1.5 ${tab === i ? "bg-white font-medium text-[#0866ff] shadow-sm" : "text-[var(--lh-muted)]"}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="mt-3 overflow-x-auto rounded-xl ring-1 ring-black/5">
          <table className="w-full min-w-[460px] text-left text-[11px]">
            <thead className="bg-[#f7f8fa] text-[var(--lh-muted)]">
              <tr>
                <th className="px-3 py-2 font-normal">{["Campaign", "Ad set", "Ad"][tab]}</th>
                <th className="px-2 py-2 font-normal">Delivery</th>
                <th className="px-2 py-2 text-right font-normal">Results</th>
                <th className="px-2 py-2 text-right font-normal">Cost per result</th>
                <th className="px-3 py-2 text-right font-normal">ROAS</th>
              </tr>
            </thead>
            <tbody>
              {(tab === 2
                ? creatives.map((x, i) => ({ name: `Ad ${x.k} · ${x.hook.slice(0, 26)}…`, status: "Active", results: [88, 236, 64][i], label: "Purchases", cpr: [14.1, 8.6, 17.9][i], roas: [3.4, 5.9, 2.7][i] }))
                : tab === 0
                  ? [{ name: "Sales | Q4 | Advantage+", status: "Active", results: 746, label: "Purchases", cpr: 10.4, roas: 4.9 }]
                  : AD_SETS
              ).map((r) => (
                <tr key={r.name} className="border-t border-black/5 hover:bg-[#f7f8fa]">
                  <td className="max-w-[200px] truncate px-3 py-2 font-medium">{r.name}</td>
                  <td className="px-2 py-2">
                    <span className="flex items-center gap-1.5">
                      <span className={`h-2 w-2 rounded-full ${r.status === "Active" ? "bg-[#31a24c]" : "bg-[#f7b928]"}`} />
                      {r.status}
                    </span>
                  </td>
                  <td className="px-2 py-2 text-right">
                    {r.results}
                    <span className="block text-[9px] text-[var(--lh-muted)]">{r.label}</span>
                  </td>
                  <td className="px-2 py-2 text-right">${r.cpr.toFixed(2)}</td>
                  <td className="px-3 py-2 text-right font-medium">{r.roas.toFixed(1)}x</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
          {[
            ["Amount spent", "$7,760"],
            ["Purchases", "746"],
            ["Purchase ROAS", "4.9x"],
          ].map(([l, v]) => (
            <div key={l} className="rounded-lg bg-[#f7f8fa] p-2.5">
              <p className="text-[var(--lh-muted)]">{l}</p>
              <p className="mt-0.5 text-base font-medium">{v}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-[var(--lh-muted)]">Ad preview · Feed</span>
          <span className="flex gap-1">
            {CREATIVES.map((x, i) => (
              <button key={x.k} type="button" onClick={() => setCr(i)} aria-pressed={cr === i} className={`h-6 w-6 rounded-md text-[10px] font-medium ${cr === i ? "bg-[#0b0b10] text-white" : "bg-[#f0f2f5]"}`}>
                {x.k}
              </button>
            ))}
          </span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={cr} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="mt-2 overflow-hidden rounded-xl bg-white ring-1 ring-black/10">
            <div className="flex items-center gap-2 px-3 py-2">
              <span className="lh-gradient h-6 w-6 rounded-full" />
              <span className="text-[11px] font-medium">
                {b.handle}
                <span className="block text-[9px] font-normal text-[var(--lh-muted)]">Sponsored</span>
              </span>
            </div>
            <div className="grid aspect-square place-items-center p-5 text-center text-white" style={{ background: c.grad }}>
              <p className="text-[15px] font-medium leading-snug">{c.hook}</p>
            </div>
            <div className="flex items-center justify-between bg-[#f7f8fa] px-3 py-2">
              <span className="text-[10px] text-[var(--lh-muted)]">{b.domain}</span>
              <span className="rounded-md bg-[#e4e6eb] px-2.5 py-1 text-[10px] font-medium">Learn more</span>
            </div>
          </motion.div>
        </AnimatePresence>
        <p className="mt-2 flex items-center justify-between text-[11px]">
          <span className="text-[var(--lh-muted)]">CTR (link)</span>
          <span className="font-medium">
            {c.ctr} {cr === 1 && <span className="ml-1 rounded bg-[#d8f7ef] px-1.5 py-0.5 text-[9px] text-[#0c7a5c]">Winner</span>}
          </span>
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Web design — page speed report
// ---------------------------------------------------------------------------

function ScoreRing({ score, size = 64, label }: { score: number; size?: number; label: string }) {
  const C = 2 * Math.PI * 16;
  const color = score >= 90 ? "#0cce6b" : score >= 50 ? "#ffa400" : "#ff4e42";
  return (
    <div className="text-center">
      <div className="relative mx-auto" style={{ width: size, height: size }}>
        <svg viewBox="0 0 40 40" className="h-full w-full -rotate-90" aria-hidden>
          <circle cx="20" cy="20" r="16" fill={`${color}1a`} stroke={`${color}33`} strokeWidth="3.5" />
          <motion.circle cx="20" cy="20" r="16" fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeDasharray={C} initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: C * (1 - score / 100) }} transition={{ duration: 1, ease: EASE }} />
        </svg>
        <span className="absolute inset-0 grid place-items-center font-medium" style={{ color, fontSize: size * 0.3 }}>
          {score}
        </span>
      </div>
      <p className="mt-1.5 text-[11px]">{label}</p>
    </div>
  );
}

const SPEED = {
  mobile: { scores: [94, 98, 100, 100], metrics: [["First Contentful Paint", "1.1 s"], ["Largest Contentful Paint", "1.9 s"], ["Total Blocking Time", "40 ms"], ["Cumulative Layout Shift", "0.02"], ["Speed Index", "1.6 s"]] },
  desktop: { scores: [99, 98, 100, 100], metrics: [["First Contentful Paint", "0.4 s"], ["Largest Contentful Paint", "0.7 s"], ["Total Blocking Time", "0 ms"], ["Cumulative Layout Shift", "0.01"], ["Speed Index", "0.6 s"]] },
};

function SpeedReport() {
  const b = useBrand();
  const [dev, setDev] = useState<"mobile" | "desktop">("mobile");
  const d = SPEED[dev];
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-lg font-medium">Page speed report</p>
          <p className="text-xs text-[var(--lh-muted)]">https://{b.domain}/</p>
        </div>
        <div className="flex gap-1.5">
          {(["mobile", "desktop"] as const).map((x) => (
            <Pill key={x} active={dev === x} onClick={() => setDev(x)}>
              {x === "mobile" ? "Mobile" : "Desktop"}
            </Pill>
          ))}
        </div>
      </div>
      <div className="mt-5 grid grid-cols-4 gap-2">
        {["Performance", "Accessibility", "Best Practices", "SEO"].map((l, i) => (
          <ScoreRing key={`${dev}-${l}`} score={d.scores[i]} label={l} />
        ))}
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_150px]">
        <div className="rounded-xl ring-1 ring-black/5">
          <p className="border-b border-black/5 px-4 py-2.5 text-xs font-medium">Metrics</p>
          <ul className="grid text-[11px] sm:grid-cols-2">
            {d.metrics.map(([l, v]) => (
              <li key={l} className="flex items-center justify-between gap-2 border-t border-black/5 px-4 py-2 first:border-t-0 sm:[&:nth-child(2)]:border-t-0">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#0cce6b]" />
                  {l}
                </span>
                <motion.span key={`${dev}-${v}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-medium text-[#0a8a4a]">
                  {v}
                </motion.span>
              </li>
            ))}
          </ul>
        </div>
        <motion.div key={dev} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`mx-auto overflow-hidden rounded-xl bg-[#f4f5f8] ring-1 ring-black/10 ${dev === "mobile" ? "w-[110px]" : "w-full"}`} aria-hidden>
          <div className="lh-gradient h-12" />
          <div className="space-y-1.5 p-2.5">
            <div className="h-2 w-3/4 rounded bg-black/15" />
            <div className="h-2 w-1/2 rounded bg-black/10" />
            <div className="mt-2 h-4 w-16 rounded-full bg-[#0b0b10]" />
            <div className="grid grid-cols-2 gap-1 pt-1">
              <div className="h-8 rounded bg-white" />
              <div className="h-8 rounded bg-white" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Performance marketing & overview — blended channel report
// ---------------------------------------------------------------------------

function Blended({ overview = false }: { overview?: boolean }) {
  const [range, setRange] = useState(1);
  const channels = overview
    ? [
        { name: "Organic search", metric: "48.2K clicks", share: 0.42, color: "#1a73e8" },
        { name: "AI answers (ChatGPT, Perplexity, AI Overviews)", metric: "126 mentions", share: 0.18, color: "#8f6bff" },
        { name: "Google Ads", metric: "742 conv. · $31 CPA", share: 0.24, color: "#2b46e0" },
        { name: "Meta Ads", metric: "4.9x ROAS", share: 0.16, color: "#16b9d4" },
      ]
    : [
        { name: "Google Search", metric: "5.2x ROAS", share: 0.38, color: "#1a73e8" },
        { name: "Performance Max", metric: "4.1x ROAS", share: 0.22, color: "#2b46e0" },
        { name: "Meta prospecting", metric: "3.6x ROAS", share: 0.25, color: "#16b9d4" },
        { name: "Meta retargeting", metric: "6.2x ROAS", share: 0.15, color: "#8f6bff" },
      ];
  const kpis = overview
    ? [
        { l: "Organic clicks", v: [11.2, 48.2, 139][range], s: "K", d: 1, p: "" },
        { l: "AI mentions", v: [34, 126, 340][range], s: "", d: 0, p: "" },
        { l: "Leads", v: [74, 312, 960][range], s: "", d: 0, p: "" },
        { l: "Blended ROAS", v: [4.1, 4.6, 4.9][range], s: "x", d: 1, p: "" },
      ]
    : [
        { l: "Spend", v: [3.9, 16.1, 47.8][range], s: "K", d: 1, p: "$" },
        { l: "Revenue", v: [18, 74, 236][range], s: "K", d: 0, p: "$" },
        { l: "ROAS", v: [4.1, 4.6, 4.9][range], s: "x", d: 1, p: "" },
        { l: "Cost per lead", v: [41, 38, 35][range], s: "", d: 0, p: "$" },
      ];
  const lines: Line[] = useMemo(
    () =>
      overview
        ? [{ key: "leads", label: "Leads", color: "#2b46e0", data: series(27 + range, 28, 0.7 + range * 0.3), fmt: (x) => `${Math.round(x * 14)}` }]
        : [
            { key: "rev", label: "Revenue", color: "#2b46e0", data: series(1 + range, 28, 0.7 + range * 0.3), fmt: (x) => `$${k(x * 3600)}` },
            { key: "spend", label: "Spend", color: "#16b9d4", data: series(9 + range, 28, 0.4), fmt: (x) => `$${k(x * 780)}` },
          ],
    [overview, range],
  );
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-lg font-medium">{overview ? "Growth overview" : "Paid media overview"}</p>
          <p className="text-xs text-[var(--lh-muted)]">{overview ? "Search · AI answers · Paid ads" : "Google Ads + Meta Ads, one budget"}</p>
        </div>
        <div className="flex gap-1.5">
          {["7D", "30D", "90D"].map((r, i) => (
            <Pill key={r} active={range === i} onClick={() => setRange(i)}>
              {r}
            </Pill>
          ))}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">
        {kpis.map((x) => (
          <div key={x.l} className="rounded-xl bg-[#f4f5f8] p-3">
            <p className="text-[11px] text-[var(--lh-muted)]">{x.l}</p>
            <p className="mt-1 text-xl font-medium">
              <CountUp to={x.v} prefix={x.p} suffix={x.s} decimals={x.d} />
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <LineChart lines={lines} labels={DAYS} height={150} />
      </div>
      <div className="mt-4 rounded-xl ring-1 ring-black/5">
        <p className="border-b border-black/5 px-4 py-2.5 text-xs font-medium">By channel</p>
        <ul className="text-[11px]">
          {channels.map((c, i) => (
            <li key={c.name} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 border-t border-black/5 px-4 py-2.5 first:border-t-0">
              <span className="flex min-w-0 items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: c.color }} />
                <span className="truncate">{c.name}</span>
              </span>
              <span className="font-medium">{c.metric}</span>
              <span className="col-span-2 h-1.5 overflow-hidden rounded-full bg-black/5">
                <motion.span className="block h-full rounded-full" style={{ background: c.color }} initial={{ width: 0 }} whileInView={{ width: `${c.share * 100}%` }} viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Side panels (desktop-width extras)
// ---------------------------------------------------------------------------

function SideNote({ title, items }: { title: string; items: Array<[string, string]> }) {
  return (
    <div>
      <Image src="/logo/logo-light.svg" alt="" width={973} height={330} unoptimized className="h-6 w-auto" />
      <p className="mt-5 text-xs font-medium">{title}</p>
      <ul className="mt-3 flex flex-col gap-2 text-[11px]">
        {items.map(([a, b]) => (
          <li key={a} className="flex items-center justify-between gap-2 rounded-lg bg-white px-3 py-2 ring-1 ring-black/5">
            <span className="text-[var(--lh-muted)]">{a}</span>
            <span className="font-medium text-[#0c7a5c]">{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Public component
// ---------------------------------------------------------------------------

export function ServiceDashboard({ slug }: { slug: string }) {
  switch (slug) {
    case "seo":
      return (
        <Showcase url="Search performance · yourbrand.com">
          <SearchPerformance />
        </Showcase>
      );
    case "technical-seo":
      return (
        <Showcase url="Page indexing · yourbrand.com" side={<SideNote title="Fixes shipped this month" items={[["Redirect chains", "Fixed"], ["Canonical tags", "Fixed"], ["Hero images", "−62% size"], ["LCP (mobile)", "1.9 s"], ["Schema errors", "0"]]} />}>
          <PageIndexing />
        </Showcase>
      );
    case "answer-engine-optimization":
      return (
        <Showcase url="Search results · what is answer engine optimization">
          <SerpMock />
        </Showcase>
      );
    case "generative-engine-optimization":
      return (
        <Showcase url="AI assistant · tracked buyer prompt">
          <AiChat />
        </Showcase>
      );
    case "google-ads":
      return (
        <Showcase url="Ads account · Campaigns">
          <AdsCampaigns />
        </Showcase>
      );
    case "meta-ads":
      return (
        <Showcase url="Ads manager · Sales campaign">
          <AdsManager />
        </Showcase>
      );
    case "web-design":
      return (
        <Showcase url="Page speed report · yourbrand.com">
          <SpeedReport />
        </Showcase>
      );
    case "performance-marketing":
      return (
        <Showcase url="Paid media report · Google + Meta">
          <Blended />
        </Showcase>
      );
    default:
      return (
        <Showcase url="Growth report · yourbrand.com" side={<SideNote title="This month" items={[["Top-10 keywords", "+41"], ["AI prompts won", "19/25"], ["Cost per lead", "−31%"], ["Site speed", "94/100"]]} />}>
          <Blended overview />
        </Showcase>
      );
  }
}
