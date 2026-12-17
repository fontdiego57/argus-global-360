// Convierte las notas publicadas de Argus en acontecimientos del Radar (se leen directo de la base del sitio).
import type { Article } from "../types";
import type { CategoryId, RadarEvent } from "./types";
import { classifyText } from "./classify";
import { countryByIso3, geocodeText, jitter } from "./geo/geocode";
import { scoreEvent } from "./score";
import { SITE_URL } from "../../config/site";

const CAT: Record<string, CategoryId> = {
  "politica-mexicana": "mexico",
  seguridad: "mexico",
  mexico: "mexico",
  defensa: "defensa",
  geopolitica: "geopolitica",
  diplomacia: "geopolitica",
  economia: "economia",
  trading: "economia",
  comercio: "economia",
  "metales-preciosos": "energia",
  energia: "energia",
  tecnologia: "tecnologia",
};

export function articlesToEvents(list: Article[], now = Date.now()): RadarEvent[] {
  const out: RadarEvent[] = [];
  for (const a of list) {
    const when = a.eventDate || a.publishedAt;
    if (!when || a.highlightYear) continue;
    const text = `${a.title} ${a.subtitle}`;
    let lat: number, lon: number, precision: RadarEvent["precision"], place: string, countryIso: string | undefined, country: string | undefined, mxState: string | undefined;
    const c3 = a.countries?.[0] ? countryByIso3(a.countries[0]) : undefined;
    if (a.mapEvent && Number.isFinite(a.mapEvent.lat) && Number.isFinite(a.mapEvent.lng)) {
      lat = a.mapEvent.lat;
      lon = a.mapEvent.lng;
      precision = "ciudad";
      place = a.mapEvent.label || c3?.es || "Ubicación de la nota";
      countryIso = c3?.iso;
      country = c3?.es;
    } else {
      const g = geocodeText(a.title, a.subtitle);
      if (g && (!c3 || g.countryIso === c3.iso)) {
        ({ lat, lon, precision, place } = g);
        countryIso = g.countryIso;
        country = g.country;
        mxState = g.mxState;
      } else if (c3) {
        lat = c3.lat;
        lon = c3.lon;
        precision = "pais";
        place = c3.es;
        countryIso = c3.iso;
        country = c3.es;
      } else continue;
    }
    const cls = classifyText(text, { countryIso });
    const category: CategoryId = CAT[a.category] ?? (a.category === "ultima-hora" ? cls.category : cls.category);
    const id = `argus-${a.slug}`;
    const [dx, dy] = jitter(id, precision);
    const url = `${SITE_URL}/noticia/${a.slug}`;
    const base = {
      id,
      title: a.title,
      summary: a.subtitle || a.summary?.[0] || undefined,
      category,
      severity: cls.severity,
      verification: (a.developing ? "en_desarrollo" : a.corrections?.length ? "actualizado" : "confirmado") as RadarEvent["verification"],
      occurredAt: new Date(when).toISOString(),
      updatedAt: new Date(a.updatedAt || when).toISOString(),
      lat: Math.round((lat + dy) * 1000) / 1000,
      lon: Math.round((lon + dx) * 1000) / 1000,
      precision,
      place,
      countryIso,
      country,
      mxState,
      origin: "argus" as const,
      sources: [
        { name: "Argus Global 360", url, kind: "argus" as const },
        ...(a.sources ?? []).slice(0, 8).map((s) => ({ name: s.name, url: s.url, kind: s.type === "oficial" ? ("oficial" as const) : s.type === "datos" ? ("datos" as const) : ("medio" as const) })),
      ],
      url,
      lang: "es",
    };
    out.push({ ...base, relevance: scoreEvent(base, now) });
  }
  return out;
}
