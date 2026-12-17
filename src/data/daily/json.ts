/**
 * Notas diarias en formato de DATOS (JSON), en `content/noticias/AAAA-MM-DD.json`.
 *
 * La actualización automática solo escribe estos archivos y los sube a GitHub: la página los lee
 * desde el repositorio al momento (src/lib/news-remote.ts), sin volver a publicar el sitio.
 * Cada archivo es un arreglo de notas. Formato de una nota (los campos son los de NewsSeed):
 *   sources:   [{ "name": "Medio — Título", "url": "https://…", "type": "oficial" }]  (type opcional; por omisión "medio")
 *   heroImage: foto PROPIA de la nota, de Wikimedia Commons con licencia libre:
 *              { "archivo": "Nombre en Commons.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/…",
 *                "autor": "…", "licencia": "CC BY-SA 4.0", "alt": "…", "pie": "… Foto de archivo." }
 *              (también se acepta { "foto": "<clave de PHOTOS>", "pie": "…" }, pero no repetir fotos)
 * Lo que no cumpla el formato se descarta (y se registra en el log), nunca rompe la página.
 */
import type { Article, MapEvent, Source, SourceType } from "@/lib/types";
import { DEFAULT_CATEGORIES } from "@/config/categories";
import { commonsPhoto, DESK, PHOTOS, photo, VERIFIED_AT, type NewsSeed, type PhotoKey } from "../news";

const CATS = new Set(DEFAULT_CATEGORIES.map((c) => c.slug));
const KINDS = new Set(["noticia", "analisis", "breve", "explicador", "opinion"]);
const SRC_TYPES = new Set<SourceType>(["oficial", "primaria", "agencia", "medio", "academica", "datos"]);
const MAP_KINDS = new Set<MapEvent["kind"]>(["conflicto", "tension", "diplomacia", "evento", "economia"]);

const str = (v: unknown, max = 20_000): string | undefined => (typeof v === "string" && v.trim() ? v.slice(0, max) : undefined);
const strList = (v: unknown, max = 40): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && !!x.trim()).slice(0, max).map((x) => x.slice(0, 2000)) : [];
const isoOk = (v: unknown) => typeof v === "string" && Number.isFinite(Date.parse(v));
const httpsUrl = (v: unknown) => {
  if (typeof v !== "string") return undefined;
  try {
    const u = new URL(v);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : undefined;
  } catch {
    return undefined;
  }
};

export const DAY_FILE = /^(\d{4}-\d{2}-\d{2})\.json$/;

/** Convierte el contenido de un archivo del día en semillas válidas. */
export function seedsFromJson(raw: unknown, day: string): (NewsSeed | null)[] {
  if (!Array.isArray(raw)) {
    console.error(`[noticias] ${day}: el archivo no es un arreglo`);
    return [];
  }
  const out: (NewsSeed | null)[] = [];
  raw.forEach((r, i) => {
    const s = parseOne(r, `${day}-${String(i + 1).padStart(2, "0")}`);
    if (typeof s === "string") console.error(`[noticias] ${day} nota ${i + 1} descartada: ${s}`);
    // Se conserva el hueco para que los ids (que dependen de la posición) no cambien.
    out.push(typeof s === "string" ? null : s);
  });
  return out;
}

function parseOne(r: unknown, key: string): NewsSeed | string {
  if (!r || typeof r !== "object") return "no es un objeto";
  const o = r as Record<string, unknown>;
  const slug = str(o.slug, 160);
  if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return "slug inválido";
  if (!isoOk(o.at)) return "fecha `at` inválida";
  const title = str(o.title, 300), subtitle = str(o.subtitle, 600), body = str(o.body, 60_000);
  if (!title || !subtitle || !body) return "faltan title, subtitle o body";
  const category = str(o.category, 60);
  if (!category || !CATS.has(category)) return `categoría desconocida: ${String(o.category)}`;
  const sources: Source[] = [];
  if (Array.isArray(o.sources)) {
    o.sources.forEach((x, j) => {
      const z = (x ?? {}) as Record<string, unknown>;
      const url = httpsUrl(z.url), name = str(z.name, 300);
      if (!url || !name) return;
      const type = SRC_TYPES.has(z.type as SourceType) ? (z.type as SourceType) : "medio";
      sources.push({ id: `src-${key}-${j + 1}`, name, url, type, verified: true, verifiedBy: DESK, verifiedAt: VERIFIED_AT });
    });
  }
  if (!sources.length) return "sin fuentes válidas";

  const seed: NewsSeed = { at: o.at as string, slug, title, subtitle, body, category, sources };
  const kind = str(o.kind);
  if (kind && KINDS.has(kind)) seed.kind = kind as Article["kind"];
  for (const k of ["context", "whyItMatters", "consequences", "mexicoImpact", "authorName", "authorRole"] as const) {
    const v = str(o[k], 8000);
    if (v) seed[k] = v;
  }
  for (const k of ["summary", "regions", "countries", "tags"] as const) {
    const v = strList(o[k]);
    if (v.length) seed[k] = v;
  }
  for (const k of ["featured", "breaking", "developing"] as const) if (typeof o[k] === "boolean") seed[k] = o[k] as boolean;
  if (isoOk(o.eventDate)) seed.eventDate = o.eventDate as string;
  if (isoOk(o.updatedAt)) seed.updatedAt = o.updatedAt as string;
  const m = o.mapEvent as Record<string, unknown> | undefined;
  if (m && typeof m.lat === "number" && typeof m.lng === "number" && Math.abs(m.lat) <= 90 && Math.abs(m.lng) <= 180) {
    seed.mapEvent = {
      lat: m.lat,
      lng: m.lng,
      kind: MAP_KINDS.has(m.kind as MapEvent["kind"]) ? (m.kind as MapEvent["kind"]) : "evento",
      ...(str(m.label, 120) ? { label: str(m.label, 120) } : {}),
    };
  }
  const h = o.heroImage as Record<string, unknown> | undefined;
  if (h && typeof h.foto === "string" && h.foto in PHOTOS && str(h.pie, 400)) seed.heroImage = photo(h.foto as PhotoKey, str(h.pie, 400)!);
  else if (h && typeof h.url === "string") {
    const c = commonsPhoto(h);
    if (c) seed.heroImage = c;
    else console.error(`[noticias] foto descartada en ${seed.slug} (enlace, licencia o crédito no válidos)`);
  }
  return seed;
}
