"use client";

/**
 * Interactive dashboard graphics for inner pages, in the same style as the
 * homepage Dashboard (LighterHome.tsx). Every number here is SAMPLE DATA and
 * every dashboard is labelled "Illustrative dashboard · sample data".
 */

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";

const EASE = [0.22, 0.61, 0.36, 1] as const;
const RANGES = ["7D", "30D", "90D"] as const;
type Range = (typeof RANGES)[number];
const RANGE_IDX: Record<Range, number> = { "7D": 0, "30D": 1, "90D": 2 };

type Kpi = { k: string; v: [number, number, number]; prefix?: string; suffix?: string; decimals?: number; d: string };
type View = { label: string; unit: string; seed: number };

export interface DashboardConfig {
  title: string;
  views: View[];
  kpis: Kpi[];
  panel: React.ReactNode;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Deterministic upward-trending sample series (same on server and client). */
function series(seed: number, range: Range): number[] {
  const n = 12;
  const growth = range === "7D" ? 0.25 : range === "30D" ? 0.6 : 1.2;
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const wobble = Math.sin((i + seed) * 1.7) * 0.07 + Math.cos((i * seed) % 5) * 0.04;
    out.push(Math.max(0.05, 0.35 + t * growth * 0.5 + wobble));
  }
  return out;
}

function CountUp({ to, prefix = "", suffix = "", decimals = 0 }: { to: number; prefix?: string; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(reduce ? to : 0);
  const from = useRef(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    const start = performance.now();
    const begin = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 900);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = begin + (to - begin) * eased;
      from.current = next;
      setVal(next);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, reduce]);

  const text = val.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <span ref={ref}>
      {prefix}
      {text}
      {suffix}
    </span>
  );
}

function Chart({ data, unit, label }: { data: number[]; unit: string; label: string }) {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const W = 480;
  const H = 170;
  const max = Math.max(...data) * 1.1;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * W, H - (v / max) * (H - 10)] as const);
  const line = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${W},${H} L0,${H} Z`;

  function onMove(e: React.MouseEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W;
    setHover(Math.min(data.length - 1, Math.max(0, Math.round((x / W) * (data.length - 1)))));
  }

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 h-40 w-full cursor-crosshair"
        role="img"
        aria-label={`${label} trend, sample data`}
        onMouseMove={onMove}
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id={`lhd-${label.replace(/\W/g, "")}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#2b46e0" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#2b46e0" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[40, 80, 120].map((l) => (
          <line key={l} x1="0" x2={W} y1={l} y2={l} stroke="rgba(11,11,16,0.06)" />
        ))}
        <motion.path d={area} fill={`url(#lhd-${label.replace(/\W/g, "")})`} animate={{ d: area }} transition={{ duration: 0.6, ease: EASE }} />
        <motion.path
          d={line}
          fill="none"
          stroke="#2b46e0"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduce ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          animate={{ d: line }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: EASE }}
        />
        {hover !== null && (
          <>
            <line x1={pts[hover][0]} x2={pts[hover][0]} y1="0" y2={H} stroke="rgba(11,11,16,0.15)" strokeDasharray="3 3" />
            <circle cx={pts[hover][0]} cy={pts[hover][1]} r="5" fill="#fff" stroke="#2b46e0" strokeWidth="2.5" />
          </>
        )}
      </svg>
      {hover !== null && (
        <div
          className="pointer-events-none absolute top-0 -translate-x-1/2 rounded-lg bg-[#0b0b10] px-2.5 py-1.5 text-[11px] text-white shadow-lg"
          style={{ left: `${(pts[hover][0] / W) * 100}%` }}
        >
          {Math.round(data[hover] * 1000).toLocaleString("en-US")} {unit}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Frame
// ---------------------------------------------------------------------------

export function DashboardFrame({ config }: { config: DashboardConfig }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.92, 1]);
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [70, 0]);
  const [range, setRange] = useState<Range>("30D");
  const [view, setView] = useState(0);
  const v = config.views[view];
  const data = useMemo(() => series(v.seed, range), [v.seed, range]);

  return (
    <section ref={ref} className="lh-gradient relative mx-auto mt-4 max-w-[1200px] overflow-hidden rounded-[32px] px-4 pt-10 sm:px-12 sm:pt-16">
      <div aria-hidden className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:18px_18px]" />
      <motion.div style={{ scale, y }} className="relative mx-auto max-w-[920px]">
        <div aria-hidden className="mx-auto h-6 w-[88%] rounded-t-3xl bg-white/40" />
        <div aria-hidden className="mx-auto h-6 w-[94%] rounded-t-3xl bg-white/60" />
        <div className="grid grid-cols-1 gap-3 rounded-t-3xl bg-[#f6f7fb] p-3 text-left shadow-2xl sm:grid-cols-[170px_1fr]">
          <aside className="hidden flex-col gap-1 rounded-2xl bg-[#0b0b10] p-4 text-sm text-white/70 sm:flex">
            <Image src="/logo/logo-dark.svg" alt="" width={973} height={330} unoptimized className="mb-4 h-8 w-auto self-start" />
            {config.views.map((m, i) => (
              <button
                key={m.label}
                type="button"
                onClick={() => setView(i)}
                aria-pressed={i === view}
                className={`rounded-lg px-3 py-2 text-left transition-colors ${i === view ? "bg-white/10 text-white" : "hover:bg-white/5 hover:text-white"}`}
              >
                {m.label}
              </button>
            ))}
          </aside>
          <div className="flex min-w-0 flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3 px-1">
              <div>
                <p className="text-lg font-medium sm:text-xl">{config.title}</p>
                <p className="text-xs text-[var(--lh-muted)]">Illustrative dashboard · sample data</p>
              </div>
              <div className="flex rounded-full bg-white p-1 shadow-sm" role="group" aria-label="Date range">
                {RANGES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRange(r)}
                    aria-pressed={r === range}
                    className={`rounded-full px-3 py-1 text-xs transition-colors ${r === range ? "bg-[#0b0b10] text-white" : "text-[var(--lh-muted)] hover:text-[var(--lh-ink)]"}`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            {/* mobile view switcher (sidebar is hidden on small screens) */}
            <div className="flex gap-2 overflow-x-auto px-1 sm:hidden">
              {config.views.map((m, i) => (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => setView(i)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs ${i === view ? "bg-[#0b0b10] text-white" : "bg-white text-[var(--lh-muted)]"}`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {config.kpis.map((s) => (
                <div key={s.k} className="rounded-2xl bg-white p-3">
                  <p className="text-[11px] text-[var(--lh-muted)]">{s.k}</p>
                  <p className="mt-1 text-lg font-medium">
                    <CountUp to={s.v[RANGE_IDX[range]]} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
                    <span className="ml-1.5 rounded-md bg-[#d8f7ef] px-1.5 py-0.5 text-[10px] text-[#0c7a5c]">{s.d}</span>
                  </p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_230px]">
              <div className="rounded-2xl bg-white p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{v.label}</p>
                  <p className="text-[11px] text-[var(--lh-muted)]">Hover the chart</p>
                </div>
                <Chart data={data} unit={v.unit} label={v.label} />
              </div>
              <div className="min-w-0">{config.panel}</div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Side panels (one per service)
// ---------------------------------------------------------------------------

function PanelCard({ title, children, dark = false }: { title: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`h-full rounded-2xl p-4 ${dark ? "lh-gradient text-white" : "bg-white"}`}>
      <p className={`text-xs ${dark ? "text-white/80" : "text-[var(--lh-muted)]"}`}>{title}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function KeywordTable() {
  const rows = [
    { k: "seo agency", p: 4, c: 3 },
    { k: "seo services pricing", p: 2, c: 5 },
    { k: "technical seo audit", p: 6, c: 4 },
    { k: "aeo vs seo", p: 1, c: 2 },
  ];
  return (
    <PanelCard title="Keyword positions">
      <ul className="flex flex-col gap-2 text-xs">
        {rows.map((r) => (
          <li key={r.k} className="flex items-center justify-between gap-2 rounded-lg bg-[var(--lh-bg)] px-2.5 py-2">
            <span className="truncate">{r.k}</span>
            <span className="shrink-0 font-medium">
              #{r.p} <span className="text-[#0c7a5c]">▲{r.c}</span>
            </span>
          </li>
        ))}
      </ul>
    </PanelCard>
  );
}

function FixChecklist() {
  const [done, setDone] = useState<boolean[]>([true, true, false, false, false]);
  const items = ["Fix redirect chains", "Add canonical tags", "Compress hero images", "Remove noindex on /blog/", "Add Organization schema"];
  const count = done.filter(Boolean).length;
  return (
    <PanelCard title={`Fix checklist · ${count}/${items.length}`}>
      <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-[var(--lh-bg)]">
        <motion.div className="h-full rounded-full bg-[#2b46e0]" animate={{ width: `${(count / items.length) * 100}%` }} transition={{ duration: 0.4, ease: EASE }} />
      </div>
      <ul className="flex flex-col gap-1.5 text-xs">
        {items.map((it, i) => (
          <li key={it}>
            <button
              type="button"
              onClick={() => setDone((d) => d.map((x, j) => (j === i ? !x : x)))}
              aria-pressed={done[i]}
              className="flex w-full items-center gap-2 rounded-lg px-1.5 py-1 text-left hover:bg-[var(--lh-bg)]"
            >
              <span className={`grid h-4 w-4 shrink-0 place-items-center rounded border ${done[i] ? "border-[#2b46e0] bg-[#2b46e0] text-white" : "border-black/20"}`}>
                {done[i] && "✓"}
              </span>
              <span className={done[i] ? "text-[var(--lh-muted)] line-through" : ""}>{it}</span>
            </button>
          </li>
        ))}
      </ul>
    </PanelCard>
  );
}

const ANSWER = "Answer engine optimization (AEO) structures your content so AI Overviews and assistants can quote it as the direct answer.";

function TypingAnswer() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? ANSWER.length : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setN((x) => (x >= ANSWER.length ? x : x + 2)), 28);
    return () => clearInterval(id);
  }, [inView, reduce]);
  return (
    <div ref={ref} className="h-full">
      <PanelCard title="AI answer preview" dark>
        <p className="rounded-lg bg-white/15 px-2.5 py-1.5 text-xs">What is AEO?</p>
        <p className="mt-3 min-h-[5.5rem] text-xs leading-relaxed">
          {ANSWER.slice(0, n)}
          {n < ANSWER.length && <span className="ml-0.5 inline-block h-3 w-1 animate-pulse bg-white align-middle" />}
        </p>
        <p className="mt-2 text-[10px] text-white/70">Source: yourbrand.com</p>
      </PanelCard>
    </div>
  );
}

function MentionBars() {
  const rows = [
    { k: "ChatGPT", v: 72 },
    { k: "Perplexity", v: 58 },
    { k: "Gemini", v: 44 },
    { k: "AI Overviews", v: 63 },
  ];
  return (
    <PanelCard title="Mentions by AI engine">
      <ul className="flex flex-col gap-3 text-xs">
        {rows.map((r, i) => (
          <li key={r.k}>
            <div className="flex justify-between">
              <span>{r.k}</span>
              <span className="text-[var(--lh-muted)]">{r.v}%</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[var(--lh-bg)]">
              <motion.div
                className="lh-gradient h-full rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: `${r.v}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: EASE, delay: i * 0.1 }}
              />
            </div>
          </li>
        ))}
      </ul>
    </PanelCard>
  );
}

function CampaignTable() {
  const rows = [
    { k: "Search · Brand", cpa: "$12", s: "on" },
    { k: "Search · Services", cpa: "$38", s: "on" },
    { k: "PMax · Leads", cpa: "$45", s: "on" },
    { k: "Display · Broad", cpa: "$96", s: "paused" },
  ];
  return (
    <PanelCard title="Campaigns · cost per lead">
      <ul className="flex flex-col gap-2 text-xs">
        {rows.map((r) => (
          <li key={r.k} className="flex items-center justify-between gap-2 rounded-lg bg-[var(--lh-bg)] px-2.5 py-2">
            <span className="flex min-w-0 items-center gap-1.5">
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${r.s === "on" ? "bg-[#12b886]" : "bg-black/25"}`} />
              <span className="truncate">{r.k}</span>
            </span>
            <span className="shrink-0 font-medium">{r.cpa}</span>
          </li>
        ))}
      </ul>
    </PanelCard>
  );
}

function CreativeTest() {
  const variants = [
    { k: "A", hook: "Problem-led video", ctr: 1.4 },
    { k: "B", hook: "Customer-style UGC", ctr: 2.3 },
    { k: "C", hook: "Static offer", ctr: 1.1 },
  ];
  const [pick, setPick] = useState(1);
  const best = variants.reduce((a, b) => (b.ctr > a.ctr ? b : a));
  return (
    <PanelCard title="Creative test · CTR">
      <div className="flex gap-1.5">
        {variants.map((v, i) => (
          <button
            key={v.k}
            type="button"
            onClick={() => setPick(i)}
            aria-pressed={pick === i}
            className={`flex-1 rounded-lg py-1.5 text-xs font-medium ${pick === i ? "bg-[#0b0b10] text-white" : "bg-[var(--lh-bg)]"}`}
          >
            {v.k}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={pick} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="mt-3">
          <div className="lh-gradient h-14 rounded-lg" aria-hidden />
          <p className="mt-2 text-xs">{variants[pick].hook}</p>
          <p className="mt-1 text-xl font-medium">{variants[pick].ctr}% CTR</p>
          {variants[pick] === best && <span className="mt-1 inline-block rounded-md bg-[#d8f7ef] px-1.5 py-0.5 text-[10px] text-[#0c7a5c]">Winner</span>}
        </motion.div>
      </AnimatePresence>
    </PanelCard>
  );
}

function VitalsRings() {
  const [device, setDevice] = useState<"mobile" | "desktop">("mobile");
  const vals = device === "mobile" ? [{ k: "LCP", v: 0.78, t: "2.1s" }, { k: "INP", v: 0.85, t: "140ms" }, { k: "CLS", v: 0.92, t: "0.04" }] : [{ k: "LCP", v: 0.9, t: "1.3s" }, { k: "INP", v: 0.93, t: "80ms" }, { k: "CLS", v: 0.96, t: "0.02" }];
  const C = 2 * Math.PI * 16;
  return (
    <PanelCard title="Core Web Vitals">
      <div className="mb-3 flex rounded-full bg-[var(--lh-bg)] p-0.5 text-[11px]">
        {(["mobile", "desktop"] as const).map((d) => (
          <button key={d} type="button" onClick={() => setDevice(d)} aria-pressed={device === d} className={`flex-1 rounded-full py-1 capitalize ${device === d ? "bg-white shadow-sm" : "text-[var(--lh-muted)]"}`}>
            {d}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-1 text-center">
        {vals.map((x) => (
          <div key={x.k}>
            <svg viewBox="0 0 40 40" className="mx-auto h-14 w-14 -rotate-90" aria-hidden>
              <circle cx="20" cy="20" r="16" fill="none" stroke="rgba(11,11,16,0.08)" strokeWidth="4" />
              <motion.circle cx="20" cy="20" r="16" fill="none" stroke="#12b886" strokeWidth="4" strokeLinecap="round" strokeDasharray={C} animate={{ strokeDashoffset: C * (1 - x.v) }} initial={{ strokeDashoffset: C }} transition={{ duration: 0.8, ease: EASE }} />
            </svg>
            <p className="mt-1 text-[11px] font-medium">{x.k}</p>
            <p className="text-[10px] text-[var(--lh-muted)]">{x.t}</p>
          </div>
        ))}
      </div>
    </PanelCard>
  );
}

function BudgetSplit() {
  const parts = [
    { k: "Google Search", v: 45, c: "#2b46e0" },
    { k: "Meta prospecting", v: 30, c: "#8fe9f4" },
    { k: "Retargeting", v: 15, c: "#d9c8ff" },
    { k: "Testing", v: 10, c: "#0a1172" },
  ];
  return (
    <PanelCard title="Budget split">
      <div className="flex h-3 overflow-hidden rounded-full">
        {parts.map((p, i) => (
          <motion.div key={p.k} style={{ background: p.c }} initial={{ width: 0 }} whileInView={{ width: `${p.v}%` }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE, delay: i * 0.08 }} />
        ))}
      </div>
      <ul className="mt-3 flex flex-col gap-1.5 text-xs">
        {parts.map((p) => (
          <li key={p.k} className="flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ background: p.c }} />
              {p.k}
            </span>
            <span className="text-[var(--lh-muted)]">{p.v}%</span>
          </li>
        ))}
      </ul>
    </PanelCard>
  );
}

function ServiceMix() {
  return (
    <PanelCard title="Channel mix" dark>
      <p className="text-base font-medium leading-snug">Google · AI answers · Meta · Your website</p>
      <p className="mt-4 text-xs text-white/80">One plan across search, AI and paid ads.</p>
    </PanelCard>
  );
}

// ---------------------------------------------------------------------------
// Configs
// ---------------------------------------------------------------------------

const CONFIGS: Record<string, DashboardConfig> = {
  "performance-marketing": {
    title: "Paid Media Overview",
    views: [{ label: "Revenue", unit: "USD", seed: 1 }, { label: "Leads", unit: "leads", seed: 2 }, { label: "Spend", unit: "USD", seed: 3 }, { label: "ROAS", unit: "pts", seed: 4 }],
    kpis: [
      { k: "Leads", v: [74, 312, 960], d: "+52%" },
      { k: "Cost per lead", v: [41, 38, 35], prefix: "$", d: "−31%" },
      { k: "ROAS", v: [4.1, 4.6, 4.9], suffix: "x", decimals: 1, d: "+1.2x" },
      { k: "Revenue", v: [18, 74, 236], prefix: "$", suffix: "K", d: "+44%" },
    ],
    panel: <BudgetSplit />,
  },
  seo: {
    title: "Organic Search Overview",
    views: [{ label: "Organic clicks", unit: "clicks", seed: 5 }, { label: "Impressions", unit: "views", seed: 6 }, { label: "Top 10 keywords", unit: "kws", seed: 7 }, { label: "Organic leads", unit: "leads", seed: 8 }],
    kpis: [
      { k: "Organic clicks", v: [11.2, 48.2, 139], suffix: "K", decimals: 1, d: "+38%" },
      { k: "Top 10 keywords", v: [182, 214, 260], d: "+41" },
      { k: "Avg. position", v: [9.4, 8.1, 6.7], decimals: 1, d: "▲2.3" },
      { k: "Organic leads", v: [36, 148, 430], d: "+46%" },
    ],
    panel: <KeywordTable />,
  },
  "technical-seo": {
    title: "Site Health",
    views: [{ label: "Indexed pages", unit: "pages", seed: 9 }, { label: "Crawl requests", unit: "req", seed: 10 }, { label: "Errors fixed", unit: "fixes", seed: 11 }],
    kpis: [
      { k: "Health score", v: [86, 91, 94], suffix: "/100", d: "+18" },
      { k: "Indexed pages", v: [1240, 1310, 1420], d: "+22%" },
      { k: "Crawl errors", v: [14, 9, 3], d: "−87%" },
      { k: "LCP (mobile)", v: [2.4, 2.1, 1.9], suffix: "s", decimals: 1, d: "−1.6s" },
    ],
    panel: <FixChecklist />,
  },
  "answer-engine-optimization": {
    title: "Answer Visibility",
    views: [{ label: "Answer appearances", unit: "answers", seed: 12 }, { label: "Snippets won", unit: "snippets", seed: 13 }, { label: "PAA entries", unit: "entries", seed: 14 }],
    kpis: [
      { k: "Featured snippets", v: [18, 24, 31], d: "+9" },
      { k: "AI Overview citations", v: [22, 41, 66], d: "+64%" },
      { k: "PAA entries", v: [37, 52, 70], d: "+28" },
      { k: "Questions covered", v: [64, 80, 96], suffix: "%", d: "+30%" },
    ],
    panel: <TypingAnswer />,
  },
  "generative-engine-optimization": {
    title: "AI Visibility",
    views: [{ label: "Brand mentions", unit: "mentions", seed: 15 }, { label: "Citations", unit: "citations", seed: 16 }, { label: "Share of voice", unit: "pts", seed: 17 }],
    kpis: [
      { k: "AI mentions", v: [34, 126, 340], d: "+64%" },
      { k: "Prompts won", v: [9, 14, 19], suffix: "/25", d: "+8" },
      { k: "Share of voice", v: [18, 24, 31], suffix: "%", d: "+11%" },
      { k: "Sources citing you", v: [12, 27, 48], d: "+21" },
    ],
    panel: <MentionBars />,
  },
  "google-ads": {
    title: "Google Ads Performance",
    views: [{ label: "Conversions", unit: "conv.", seed: 18 }, { label: "Clicks", unit: "clicks", seed: 19 }, { label: "Cost", unit: "USD", seed: 20 }],
    kpis: [
      { k: "Conversions", v: [58, 241, 720], d: "+47%" },
      { k: "Cost per lead", v: [36, 33, 31], prefix: "$", d: "−28%" },
      { k: "CTR", v: [6.2, 7.1, 7.8], suffix: "%", decimals: 1, d: "+2.3%" },
      { k: "Quality Score", v: [7, 8, 8], suffix: "/10", d: "+2" },
    ],
    panel: <CampaignTable />,
  },
  "meta-ads": {
    title: "Meta Ads Performance",
    views: [{ label: "Purchases", unit: "orders", seed: 21 }, { label: "Leads", unit: "leads", seed: 22 }, { label: "Reach", unit: "people", seed: 23 }],
    kpis: [
      { k: "Purchases", v: [92, 388, 1150], d: "+39%" },
      { k: "ROAS", v: [3.4, 3.9, 4.3], suffix: "x", decimals: 1, d: "+0.9x" },
      { k: "Cost per result", v: [14, 12, 11], prefix: "$", d: "−24%" },
      { k: "Creatives tested", v: [4, 12, 34], d: "+12" },
    ],
    panel: <CreativeTest />,
  },
  "web-design": {
    title: "Website Performance",
    views: [{ label: "Conversions", unit: "leads", seed: 24 }, { label: "Sessions", unit: "visits", seed: 25 }, { label: "Page speed", unit: "pts", seed: 26 }],
    kpis: [
      { k: "Conversion rate", v: [3.1, 3.6, 4.0], suffix: "%", decimals: 1, d: "+1.8%" },
      { k: "PageSpeed (mobile)", v: [88, 92, 95], d: "+41" },
      { k: "Leads", v: [41, 176, 520], d: "+58%" },
      { k: "Reply time", v: [3, 2, 2], suffix: " min", d: "−97%" },
    ],
    panel: <VitalsRings />,
  },
  overview: {
    title: "Growth Overview",
    views: [{ label: "Total leads", unit: "leads", seed: 27 }, { label: "Organic clicks", unit: "clicks", seed: 28 }, { label: "AI citations", unit: "citations", seed: 29 }, { label: "Paid revenue", unit: "USD", seed: 30 }],
    kpis: [
      { k: "Organic clicks", v: [11.2, 48.2, 139], suffix: "K", decimals: 1, d: "+38%" },
      { k: "AI citations", v: [34, 126, 340], d: "+64%" },
      { k: "ROAS", v: [4.1, 4.6, 4.9], suffix: "x", decimals: 1, d: "+1.2x" },
      { k: "Leads", v: [74, 312, 960], d: "+52%" },
    ],
    panel: <ServiceMix />,
  },
};

export function ServiceDashboard({ slug }: { slug: string }) {
  const config = CONFIGS[slug] ?? CONFIGS.overview;
  return <DashboardFrame config={config} />;
}
