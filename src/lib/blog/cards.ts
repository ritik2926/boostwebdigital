import type { BlogPost } from "./types";
import type { PostCardData } from "@/components/lighter/blog";

/** Formats a post date the same way on server and client (UTC). */
export function formatPostDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/** The small, serializable slice of a post that list/card UIs need. */
export function toCard(post: BlogPost): PostCardData {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    image: post.featuredImage,
    dateLabel: formatPostDate(post.publishedAt),
    readingTime: post.readingTime,
  };
}
