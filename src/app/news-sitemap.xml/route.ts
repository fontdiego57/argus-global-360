import { SITE_URL } from "@/config/site";
import { publicQuery } from "@/lib/articles";
import { getSettings } from "@/lib/settings";
import { escapeXml } from "@/lib/text";

export const revalidate = 300;

/** Sitemap de Google News: notas de las últimas 48 horas (excluye demostración). */
export async function GET() {
  const s = await getSettings();
  const { items } = await publicQuery({ from: new Date(Date.now() - 48 * 3600_000).toISOString(), limit: 1000 });
  const urls = items.filter((a) => !a.isDemo).map((a) => `<url><loc>${SITE_URL}/noticia/${a.slug}</loc><news:news><news:publication><news:name>${escapeXml(s.siteName)}</news:name><news:language>es</news:language></news:publication><news:publication_date>${a.publishedAt}</news:publication_date><news:title>${escapeXml(a.title)}</news:title></news:news></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${urls.join("")}</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
