import Link from "next/link";
import { BrandMark, Shell } from "@/components/lighter/ui";

export default function NotFound() {
  return (
    <Shell>
      <section className="lh-card lh-dots mx-auto flex min-h-[70vh] max-w-[1200px] flex-col items-center justify-center px-6 py-24 text-center">
        <BrandMark className="h-12 w-12" />
        <p className="mt-8 text-sm text-[var(--lh-muted)]">Error 404</p>
        <h1 className="lh-gradient-text mt-3 text-[3rem] leading-[1] tracking-[-0.045em] sm:text-[5rem]">Page not found</h1>
        <p className="mt-5 max-w-md text-[var(--lh-muted)]">The page you&apos;re looking for has moved or no longer exists.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/services/" className="lh-btn-light">
            Our services
          </Link>
          <Link href="/" className="lh-btn-dark">
            Back to home
          </Link>
        </div>
      </section>
    </Shell>
  );
}
