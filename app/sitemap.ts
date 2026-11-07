import type { MetadataRoute } from "next";

const SITE_URL = "https://rentrant.co.uk";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/how-it-works", priority: 0.8, changeFrequency: "monthly" },
    { path: "/reviews", priority: 0.9, changeFrequency: "daily" },
    { path: "/renters-rights", priority: 0.9, changeFrequency: "monthly" },
    { path: "/rooms", priority: 0.7, changeFrequency: "weekly" },
    { path: "/for-landlords", priority: 0.6, changeFrequency: "monthly" },
    { path: "/about", priority: 0.5, changeFrequency: "monthly" },
  ];

  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
