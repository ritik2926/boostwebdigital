import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";
import { getAllNavItems } from "./src/lib/navigation";
import { SERVICES as SERVICE_PAGES } from "./src/content/services";

/**
 * Build-time assertion (sitewide nav map): every `live: true` href declared
 * in src/lib/navigation.ts must resolve to a real src/app/<route>/page.tsx,
 * so a broken mapping fails the build instead of shipping a 404.
 */
function assertLiveNavRoutesExist(): void {
  const appDir = path.join(__dirname, "src", "app");
  const missing: string[] = [];

  // /services/<slug>/ pages come from the dynamic route src/app/services/[slug]/
  const dynamicServiceHrefs = new Set(SERVICE_PAGES.map((s) => `/services/${s.slug}/`));

  for (const item of getAllNavItems()) {
    if (!item.live) continue;
    if (dynamicServiceHrefs.has(item.href)) continue;
    const relative = item.href.replace(/^\/+|\/+$/g, "");
    const pagePath = path.join(appDir, relative, "page.tsx");
    if (!fs.existsSync(pagePath)) {
      missing.push(`"${item.href}" (expected src/app/${relative}/page.tsx)`);
    }
  }

  if (missing.length > 0) {
    throw new Error(
      `[src/lib/navigation.ts] ${missing.length} live nav href(s) have no matching route:\n - ${missing.join(
        "\n - "
      )}\nEither build the missing page(s) or set live: false until they exist.`
    );
  }
}

assertLiveNavRoutesExist();

/**
 * 2026-12-10 repositioning: the site moved from healthcare-only to a general
 * SEO / AEO / GEO / performance marketing agency. Every retired healthcare
 * page 301-redirects to its closest new service page so existing rankings
 * and backlinks carry over. Keep these permanently.
 */
const RETIRED_HEALTHCARE_PAGES: Array<[string, string]> = [
  ["/dental-marketing/", "/services/"],
  ["/dermatology-marketing/", "/services/"],
  ["/med-spa-marketing/", "/services/"],
  ["/hair-restoration-marketing/", "/services/"],
  ["/hair-restoration-seo/", "/services/seo/"],
  ["/hair-restoration-google-ads/", "/services/google-ads/"],
  ["/hair-restoration-website-design/", "/services/web-design/"],
  ["/healthcare-seo/", "/services/seo/"],
  ["/healthcare-reputation-management/", "/services/"],
  ["/healthcare-social-media-management/", "/services/meta-ads/"],
  ["/medical-website-design/", "/services/web-design/"],
  ["/ai-visibility-geo/", "/services/generative-engine-optimization/"],
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    // Headless WordPress media + WordPress author avatars render through next/image.
    remotePatterns: [
      { protocol: "https", hostname: "blog.boostwebdigital.com" },
      { protocol: "https", hostname: "secure.gravatar.com" },
    ],
  },
  async redirects() {
    return [
      // With trailingSlash:true, "/blog" first normalizes to "/blog/", then matches this rule.
      { source: "/blog/", destination: "/blogs/", permanent: true },
      // Keeps the sitemap URL already submitted in Search Console resolving.
      { source: "/sitemap.xml", destination: "/sitemap_index.xml", permanent: true },
      ...RETIRED_HEALTHCARE_PAGES.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
