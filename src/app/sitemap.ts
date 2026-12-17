import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { publicQuery } from "@/lib/articles";
import { getCategories } from "@/lib/settings";
import { PAGES } from "@/data/pages";

export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ items }, cats] = await Promise.all([publicQuery({ limit: 5000 }), getCategories()]);
  return [
    { url: SITE_URL, changeFrequency: "hourly", priority: 1 },
    { url: `${SITE_URL}/archivo`, changeFrequency: "hourly", priority: 0.7 },
    { url: `${SITE_URL}/lo-mas-relevante-2026`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/mapa`, changeFrequency: "hourly", priority: 0.6 },
    { url: `${SITE_URL}/mercados`, changeFrequency: "hourly", priority: 0.5 },
    ...cats.map((c) => ({ url: `${SITE_URL}/seccion/${c.slug}`, changeFrequency: "hourly" as const, priority: 0.7 })),
    ...items.filter((a) => !a.isDemo).map((a) => ({ url: `${SITE_URL}/noticia/${a.slug}`, lastModified: a.updatedAt, changeFrequency: "daily" as const, priority: 0.8 })),
    ...PAGES.map((p) => ({ url: `${SITE_URL}/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.3 })),
  ];
}
