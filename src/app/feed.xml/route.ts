import { SITE_URL } from "@/config/site";
import { publicQuery } from "@/lib/articles";
import { getSettings } from "@/lib/settings";
import { escapeXml } from "@/lib/text";
import { categoryName } from "@/lib/social";

export const revalidate = 300;

export async function GET() {
  const s = await getSettings();
  const { items } = await publicQuery({ limit: 50 });
  const entries = items.map((a) => `<item><title>${escapeXml((a.isDemo ? "[DEMOSTRACIÓN] " : "") + a.title)}</title><link>${SITE_URL}/noticia/${a.slug}</link><guid isPermaLink="true">${SITE_URL}/noticia/${a.slug}</guid><pubDate>${new Date(a.publishedAt!).toUTCString()}</pubDate><category>${escapeXml(categoryName(a.category))}</category><description>${escapeXml(a.subtitle)}</description></item>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(s.siteName)}</title><link>${SITE_URL}</link><description>${escapeXml(s.tagline)}</description><language>es-mx</language>${entries.join("")}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
