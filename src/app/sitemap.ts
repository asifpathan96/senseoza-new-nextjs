import type { MetadataRoute } from "next";
import { getServiceSlugs } from "@/data/service-pages";
import { liveBlogPosts } from "@/data/live-blog";
import { siteConfig } from "@/lib/seo";

// Bump this when page content changes, so search engines recrawl.
const PAGES_UPDATED = "2026-12-28";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${siteConfig.url}${path}`;

  const page = (
    path: string,
    changeFrequency: "weekly" | "monthly" | "yearly",
    priority: number
  ) => ({ url: url(path), lastModified: PAGES_UPDATED, changeFrequency, priority });

  const pages: MetadataRoute.Sitemap = [
    page("", "weekly", 1),
    page("/services", "monthly", 0.9),
    page("/real-estate-marketing-pune", "monthly", 0.9),
    page("/about", "monthly", 0.7),
    page("/case-studies", "monthly", 0.7),
    page("/contact", "yearly", 0.7),
    page("/blog", "weekly", 0.7),
    page("/testimonials", "monthly", 0.5),
  ];

  const services: MetadataRoute.Sitemap = getServiceSlugs().map((slug) => ({
    url: url(`/services/${slug}`),
    lastModified: PAGES_UPDATED,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const posts: MetadataRoute.Sitemap = liveBlogPosts.map((post) => ({
    url: url(`/blog/${post.slug}`),
    lastModified: post.publishedAt,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...pages, ...services, ...posts];
}
