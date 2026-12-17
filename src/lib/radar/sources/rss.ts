// Titulares de medios y organismos en español mediante sus feeds RSS públicos.
// Solo se guarda titular, un resumen breve del propio feed (recortado) y el enlace: nunca el texto completo.
import { fetchText, xmlItems, xmlTag } from "./http";
import { geocodeText } from "../geo/geocode";
import { classifyText, detectEventType } from "../classify";
import { hashId, plainText, safeUrl } from "../text";
import type { CategoryId, OriginId, RadarSourceRef } from "../types";
import type { DraftEvent } from "./index";

export interface RssFeed {
  origin: OriginId;
  url: string;
  name: string;
  kind: RadarSourceRef["kind"];
  /** Solo se conservan estas categorías (el resto del feed no aporta al Radar). */
  keep: CategoryId[];
  /** Días hacia atrás que se aceptan. */
  maxAgeDays: number;
  /** Solo notas con un tipo de suceso de seguridad (ataque, homicidio, captura, decomiso, investigación…). */
  requireSecurity?: boolean;
  /** Solo enlaces que cumplan este patrón (p. ej. notas, no perfiles). */
  linkMust?: RegExp;
  /** El enlace principal es el guid (cuando el feed lo da como URL permanente). */
  preferGuid?: boolean;
  /** Tamaño máximo del feed (bytes). */
  maxBytes?: number;
}

const CONFLICT_CATS: CategoryId[] = ["conflictos", "geopolitica", "defensa", "maritimo"];

export const RSS_FEEDS: Record<"onu" | "f24" | "insight" | "infobae", RssFeed> = {
  onu: {
    origin: "onu",
    url: "https://news.un.org/feed/subscribe/es/news/topic/peace-and-security/feed/rss.xml",
    name: "Noticias ONU",
    kind: "oficial",
    keep: [...CONFLICT_CATS, "desastres", "salud"],
    maxAgeDays: 10,
    preferGuid: true,
  },
  f24: {
    origin: "f24",
    url: "https://www.france24.com/es/rss",
    name: "France 24",
    kind: "medio",
    // France 24 publica mucha política general: solo se conserva lo de conflictos, defensa y comercio marítimo.
    keep: ["conflictos", "defensa", "maritimo"],
    maxAgeDays: 3,
    preferGuid: true,
  },
  insight: {
    origin: "insight",
    url: "https://insightcrime.org/es/feed/",
    name: "InSight Crime",
    kind: "medio",
    // Crimen organizado en América Latina: narcotráfico, pandillas, capturas, extradiciones.
    keep: ["mexico", "conflictos", "geopolitica", "defensa", "maritimo", "economia"],
    maxAgeDays: 21,
    linkMust: /\/es\/noticias\//,
  },
  infobae: {
    origin: "infobae",
    url: "https://www.infobae.com/arc/outboundfeeds/rss/category/mexico/",
    name: "Infobae México",
    kind: "medio",
    // Feed general de México: solo se conservan sucesos de seguridad (ataques, homicidios, capturas, decomisos, investigaciones).
    keep: ["mexico", "conflictos", "geopolitica", "defensa", "maritimo", "economia", "energia", "tecnologia", "salud"],
    maxAgeDays: 2,
    requireSecurity: true,
    maxBytes: 6_000_000,
  },
};

// Resúmenes de varios temas en una sola nota: no se pueden ubicar en un solo punto.
const ROUNDUP = /\blas noticias del\b|\bresumen de noticias\b|^en vivo\b|^en directo\b/i;

export async function fetchRss(feed: RssFeed, now = Date.now()): Promise<DraftEvent[]> {
  const xml = await fetchText(feed.url, { timeoutMs: 9000, maxBytes: feed.maxBytes ?? 2_000_000 });
  const out: DraftEvent[] = [];
  const seen = new Set<string>();
  let windowStart = now;
  for (const item of xmlItems(xml)) {
    const title = plainText(xmlTag(item, "title"), 220);
    const guid = xmlTag(item, "guid") ?? "";
    const rawLink = xmlTag(item, "link");
    const link = safeUrl(feed.preferGuid && /^https?:\/\//.test(guid) ? guid : rawLink || guid);
    const t = Date.parse(xmlTag(item, "pubDate") ?? "");
    if (Number.isFinite(t)) windowStart = Math.min(windowStart, t);
    if (!title || !link || !Number.isFinite(t) || ROUNDUP.test(title)) continue;
    if (feed.linkMust && !feed.linkMust.test(link)) continue;
    if (t > now + 3_600_000 || now - t > feed.maxAgeDays * 86_400_000) continue;
    const id = `${feed.origin}-${hashId(link)}`;
    if (seen.has(id)) continue;
    const desc = plainText(xmlTag(item, "description"), 600);
    const geo = geocodeText(title, desc);
    if (!geo) continue; // Sin ubicación identificable: no se coloca en el mapa.
    const cls = classifyText(`${title} ${desc}`, { countryIso: geo.countryIso });
    if (!feed.keep.includes(cls.category)) continue;
    const type = detectEventType(`${title} ${desc}`);
    if (feed.requireSecurity && !type?.security) continue;
    seen.add(id);
    const iso = new Date(t).toISOString();
    out.push({
      id,
      title,
      summary: desc ? plainText(desc, 240) : undefined,
      category: cls.category,
      subcategory: type?.label,
      severity: cls.severity,
      verification: "pendiente",
      occurredAt: iso,
      updatedAt: iso,
      timeIsDetection: true,
      lat: geo.lat,
      lon: geo.lon,
      precision: geo.precision,
      place: geo.place,
      countryIso: geo.countryIso,
      country: geo.country,
      mxState: geo.mxState,
      origin: feed.origin,
      sources: [{ name: feed.name, url: link, kind: feed.kind }],
      url: link,
      lang: "es",
    });
  }
  // Periodo que cubre el feed completo (antes de filtrar): lo guardado de este periodo que ya no aparece se retira.
  return Object.assign(out, { windowStart: Math.max(windowStart, now - feed.maxAgeDays * 86_400_000) });
}
