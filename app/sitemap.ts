import type { MetadataRoute } from "next";
import { LEGAL } from "./_components/LegalPage";
import { COMPARE_CHECKED, SITE_URL } from "./_lib/site";
import { POSTS } from "./_lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  // Parse as UTC so the build machine's timezone can't shift the day.
  const legalUpdated = new Date(`${LEGAL.effectiveDate} UTC`);
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/privacy`, lastModified: legalUpdated, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: legalUpdated, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/compare`, lastModified: new Date(`${COMPARE_CHECKED} UTC`), changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/support`, changeFrequency: "monthly", priority: 0.4 },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(`${POSTS.map((p) => p.updated).sort().at(-1)} UTC`),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...POSTS.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: new Date(`${p.updated} UTC`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
