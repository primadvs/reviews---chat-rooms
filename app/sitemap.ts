import type { MetadataRoute } from "next";
import { CITIES } from "./cities";
import { ARTICLES } from "./renters-rights/articles";

const SITE_URL = "https://rentrant.co.uk";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/how-it-works", priority: 0.8, changeFrequency: "monthly" },
    { path: "/reviews", priority: 0.9, changeFrequency: "daily" },
    { path: "/renters-rights", priority: 0.9, changeFrequency: "monthly" },
    { path: "/renting", priority: 0.8, changeFrequency: "weekly" },
    { path: "/rooms", priority: 0.7, changeFrequency: "weekly" },
    { path: "/for-landlords", priority: 0.6, changeFrequency: "monthly" },
    { path: "/about", priority: 0.5, changeFrequency: "monthly" },
    // One page per city (the programmatic SEO surface)
    ...CITIES.map((c) => ({
      path: `/renting/${c.slug}`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    })),
    // Renters' rights deep-dive articles (the "rights" search cluster)
    ...ARTICLES.map((a) => ({
      path: `/renters-rights/${a.slug}`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    })),
  ];

  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
