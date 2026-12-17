import type { Article, ArticleQuery } from "../types";
import { isPublic } from "../workflow";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Filtrado en memoria compartido por el almacén local y las pruebas. */
export function filterArticles(all: Article[], q: ArticleQuery = {}, now = new Date()) {
  let items = all.slice();
  if (q.includeDemo === false) items = items.filter((a) => !a.isDemo);
  if (q.status) {
    const st = Array.isArray(q.status) ? q.status : [q.status];
    if (st.length === 1 && st[0] === "publicada") items = items.filter((a) => isPublic(a, now));
    else items = items.filter((a) => st.includes(a.status));
  }
  if (q.category) items = items.filter((a) => a.category === q.category || a.regions.includes(q.category!) || (q.category === "ultima-hora" && a.breaking));
  if (q.region) items = items.filter((a) => a.regions.includes(q.region!));
  if (q.country) items = items.filter((a) => a.countries.includes(q.country!));
  if (q.kind) items = items.filter((a) => a.kind === q.kind);
  if (q.breaking !== undefined) items = items.filter((a) => a.breaking === q.breaking);
  if (q.featured !== undefined) items = items.filter((a) => a.featured === q.featured);
  if (q.highlightYear) items = items.filter((a) => a.highlightYear === q.highlightYear);
  const date = (a: Article) => a.eventDate || a.publishedAt || a.scheduledAt || a.updatedAt;
  if (q.from) items = items.filter((a) => date(a) >= q.from!);
  if (q.to) items = items.filter((a) => date(a) <= q.to!);
  if (q.q) {
    const terms = norm(q.q).split(/\s+/).filter(Boolean);
    items = items.filter((a) => {
      const hay = norm([a.title, a.subtitle, a.summary.join(" "), a.tags.join(" "), a.body].join(" "));
      return terms.every((t) => hay.includes(t));
    });
  }
  const sort = q.sort || "recent";
  items.sort((a, b) =>
    sort === "views" ? b.views - a.views : sort === "updated" ? b.updatedAt.localeCompare(a.updatedAt) : (date(b) || "").localeCompare(date(a) || ""),
  );
  const total = items.length;
  const off = q.offset || 0;
  return { items: items.slice(off, q.limit ? off + q.limit : undefined), total };
}
