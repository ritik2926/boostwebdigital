import type { NextConfig } from "next";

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

/**
 * 2026-12-11 simplification: the site is now Home, Services, About, Contact,
 * Blog and Privacy. Every other page that used to exist redirects here.
 */
const RETIRED_PAGES: Array<[string, string]> = [
  ["/pricing/", "/#pricing"],
  ["/faq/", "/"],
  ["/terms/", "/privacy/"],
  ["/cookie-policy/", "/privacy/"],
  ["/refund-policy/", "/privacy/"],
  ["/disclaimer/", "/privacy/"],
  ["/tools/", "/services/generative-engine-optimization/"],
  ["/tools/:path*", "/services/generative-engine-optimization/"],
  ["/newsletter/:path*", "/blogs/"],
  ["/handbook/", "/"],
  ["/design-lab/:path*", "/"],
];

/**
 * 2026-12-15: old healthcare blog posts were trashed in WordPress. Send their
 * URLs (and any backlinks) to the closest live page.
 */
const RETIRED_POSTS: Array<[string, string]> = [
  ["/blog/why-healthcare-practices-are-invisible-in-ai-search/", "/blog/how-to-get-recommended-by-chatgpt/"],
  ["/blog/why-ai-names-a-directory-instead-of-your-practice/", "/blog/how-to-get-recommended-by-chatgpt/"],
  ["/blog/how-often-do-ai-tools-recrawl-your-practice/", "/blogs/"],
  ["/blog/the-ultimate-guide-to-med-spa-marketing-2026/", "/blogs/"],
  ["/blog/medical-vs-cosmetic-dermatology-website-structure/", "/blogs/"],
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
      // No case-study index page yet, so the Work page stands in for it.
      { source: "/case-study/", destination: "/work/", permanent: false },
      ...RETIRED_HEALTHCARE_PAGES.map(([source, destination]) => ({ source, destination, permanent: true })),
      ...RETIRED_PAGES.map(([source, destination]) => ({ source, destination, permanent: true })),
      ...RETIRED_POSTS.map(([source, destination]) => ({ source, destination, permanent: true })),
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
