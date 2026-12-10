import { getAllPosts } from "@/lib/blog/source";
import { SERVICES } from "@/content/services";

export const SITE_URL = "https://boostwebdigital.com";

export interface SitemapUrlEntry {
  url: string;
  lastModified: string;
}

/**
 * Update the date when you meaningfully change a page. A stale date here is
 * better than a wrong one.
 *
 * 2026-12-10 repositioning: the retired healthcare pages are no longer listed
 * (they now 301-redirect — see next.config.ts) and the new /services/{slug}/
 * pages are generated from src/content/services.ts. Legal pages stay out
 * because they are noindex; /blog/ stays out because it redirects to /blogs/.
 */
const PAGE_DATES: Record<string, string> = {
  "/": "2026-12-10",
  "/about/": "2026-09-10",
  "/contact/": "2026-08-22",
  "/blogs/": "2026-08-22",
  "/pricing/": "2026-08-22",
  "/services/": "2026-12-10",
  "/faq/": "2026-08-22",
  "/tools/": "2026-09-14",
  "/tools/ai-visibility-checker/": "2026-09-01",
  "/tools/review-reply-hipaa-checker/": "2026-09-14",
};

const SERVICES_DATE = "2026-12-10";

export function getStaticPageEntries(): SitemapUrlEntry[] {
  const core = Object.entries(PAGE_DATES).map(([path, lastModified]) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified,
  }));
  const services = SERVICES.map((s) => ({ url: `${SITE_URL}/services/${s.slug}/`, lastModified: SERVICES_DATE }));
  return [...core, ...services];
}

/** Blog post entries are generated from getAllPosts(), so a new post
 * appears here automatically the day it's published. */
export async function getPostSitemapEntries(): Promise<SitemapUrlEntry[]> {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    lastModified: post.updatedAt ?? post.publishedAt,
  }));
}

/** The newest lastmod among a set of entries, returned as its original
 * string. Falls back to today's date if the set is ever empty. */
export function getNewestLastMod(entries: SitemapUrlEntry[]): string {
  if (entries.length === 0) return new Date().toISOString();
  return entries.reduce((newest, entry) =>
    new Date(entry.lastModified).getTime() > new Date(newest.lastModified).getTime() ? entry : newest
  ).lastModified;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const XML_STYLESHEET_PI = `<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>`;

export function renderUrlset(entries: SitemapUrlEntry[]): string {
  const urls = entries
    .map((e) => `  <url>\n    <loc>${escapeXml(e.url)}</loc>\n    <lastmod>${escapeXml(e.lastModified)}</lastmod>\n  </url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n${XML_STYLESHEET_PI}\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function renderSitemapIndex(entries: SitemapUrlEntry[]): string {
  const sitemaps = entries
    .map((e) => `  <sitemap>\n    <loc>${escapeXml(e.url)}</loc>\n    <lastmod>${escapeXml(e.lastModified)}</lastmod>\n  </sitemap>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n${XML_STYLESHEET_PI}\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemaps}\n</sitemapindex>\n`;
}
