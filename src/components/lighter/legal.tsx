import type { ReactNode } from "react";
import { Breadcrumbs, Shell } from "./ui";

/**
 * Light-theme legal page layout (Privacy Policy). Same API as the old dark
 * LegalLayout so the policy text could move over unchanged.
 */

export type LegalSection = {
  id: string;
  heading: string;
  content: ReactNode;
};

/** Hand-update the day the policy text changes. */
export const LEGAL_LAST_UPDATED = "December 11, 2026";

export function Fill({ children }: { children: ReactNode }) {
  return <span className="rounded bg-[#1627c6]/10 px-1.5 py-0.5 font-mono text-[0.8em] text-[var(--lh-brand)]">[FILL: {children}]</span>;
}

export function LegalP({ children }: { children: ReactNode }) {
  return <p className="text-[15px] leading-relaxed text-[#4a4a55]">{children}</p>;
}

export function LegalH3({ children }: { children: ReactNode }) {
  return <h3 className="mt-2 text-base font-medium text-[var(--lh-ink)] sm:text-[1.05rem]">{children}</h3>;
}

export function LegalUL({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-3 pl-5 text-[15px] leading-relaxed text-[#4a4a55] marker:text-[var(--lh-brand)]">{children}</ul>;
}

export function LegalOL({ children }: { children: ReactNode }) {
  return <ol className="list-decimal space-y-3 pl-5 text-[15px] leading-relaxed text-[#4a4a55] marker:text-[var(--lh-muted)]">{children}</ol>;
}

/** Class for links inside policy text. */
export const LEGAL_LINK = "text-[var(--lh-brand)] underline decoration-[#1627c6]/30 underline-offset-2 hover:decoration-[#1627c6]";

export function LegalLayout({
  kicker,
  title,
  subtitle,
  lastUpdated,
  intro,
  sections,
}: {
  kicker: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  intro?: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <Shell>
      <section className="lh-card lh-dots mx-auto max-w-[1200px] px-6 pb-16 pt-14 text-center sm:pt-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: title }]} />
        <span className="lh-pill mt-8">{kicker}</span>
        <h1 className="lh-gradient-text mx-auto mt-6 max-w-3xl text-[2.6rem] font-normal leading-[1.02] tracking-[-0.045em] sm:text-[4rem]">{title}</h1>
        <p className="mx-auto mt-5 max-w-xl text-[var(--lh-muted)]">{subtitle}</p>
        <p className="mt-5 text-xs uppercase tracking-[0.14em] text-[var(--lh-muted)]">Last updated: {lastUpdated}</p>
      </section>

      <section className="lh-card mx-auto mt-4 max-w-[1200px] px-6 py-16 sm:px-12 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[260px_1fr]">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--lh-muted)]">On this page</p>
            <ol className="mt-4 flex flex-col gap-2 text-sm">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex gap-2.5 text-[var(--lh-muted)] transition-colors hover:text-[var(--lh-brand)]">
                    <span className="tabular-nums text-[#b0b0b8]">{String(i + 1).padStart(2, "0")}</span>
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="max-w-[46rem]">
            {intro && <div className="mb-10 flex flex-col gap-4">{intro}</div>}
            <div className="flex flex-col gap-10">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-[var(--lh-line)] pt-10 first:border-t-0 first:pt-0">
                  <h2 className="text-2xl font-medium tracking-[-0.025em] sm:text-[1.75rem]">
                    <span className="mr-3 text-base font-normal tabular-nums text-[#b0b0b8]">{String(i + 1).padStart(2, "0")}</span>
                    {s.heading}
                  </h2>
                  <div className="mt-5 flex flex-col gap-5">{s.content}</div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
