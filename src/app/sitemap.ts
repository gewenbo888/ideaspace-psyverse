import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ideaspace.psyverse.fun";
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    { url: `${base}/graph`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/synthesize`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/innovation`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/expand`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
}
