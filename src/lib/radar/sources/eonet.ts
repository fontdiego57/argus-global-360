// NASA EONET v3: eventos naturales abiertos (incendios, tormentas, volcanes...). Público y sin clave.
import { fetchJson } from "./http";
import { countryFromText } from "../geo/geocode";
import { plainText, safeUrl } from "../text";
import type { DraftEvent } from "./index";
import type { Severity } from "../types";

const URL_API = "https://eonet.gsfc.nasa.gov/api/v3/events?status=open&days=10";

const CATS: Record<string, string> = {
  wildfires: "Incendio forestal",
  severeStorms: "Tormenta severa",
  volcanoes: "Volcán",
  floods: "Inundación",
  landslides: "Deslave",
  drought: "Sequía",
  tempExtremes: "Temperatura extrema",
  dustHaze: "Polvo y bruma",
};

interface Geo { date: string; type: string; coordinates: unknown; magnitudeValue?: number | null; magnitudeUnit?: string | null }
interface Ev { id: string; title: string; categories: { id: string }[]; sources: { id: string; url: string }[]; geometry: Geo[] }

function point(g: Geo): [number, number] | null {
  if (g.type === "Point" && Array.isArray(g.coordinates)) {
    const [lon, lat] = g.coordinates as number[];
    return Number.isFinite(lat) && Number.isFinite(lon) ? [lon, lat] : null;
  }
  if (g.type === "Polygon" && Array.isArray(g.coordinates)) {
    const ring = (g.coordinates as number[][][])[0] ?? [];
    if (!ring.length) return null;
    const lon = ring.reduce((s, p) => s + p[0], 0) / ring.length;
    const lat = ring.reduce((s, p) => s + p[1], 0) / ring.length;
    return [lon, lat];
  }
  return null;
}

export async function fetchEonet(): Promise<DraftEvent[]> {
  const data = await fetchJson<{ events: Ev[] }>(URL_API);
  const out: DraftEvent[] = [];
  const fires: DraftEvent[] = [];
  for (const e of data.events ?? []) {
    const cat = e.categories?.[0]?.id;
    if (!cat || !CATS[cat]) continue;
    const geos = (e.geometry ?? []).slice().sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
    const last = geos[geos.length - 1];
    const first = geos[0];
    if (!last) continue;
    const pt = point(last);
    if (!pt) continue;
    const title = plainText(e.title, 180);
    const country = countryFromText(title);
    const src = e.sources?.find((s) => safeUrl(s.url));
    const url = safeUrl(src?.url) ?? `https://eonet.gsfc.nasa.gov/api/v3/events/${encodeURIComponent(e.id)}`;
    const mag = last.magnitudeValue != null ? `${last.magnitudeValue} ${last.magnitudeUnit ?? ""}`.trim() : "";
    let severity: Severity = "alerta";
    if (cat === "severeStorms" && (last.magnitudeValue ?? 0) >= 96) severity = "importante"; // >= huracán cat. 3 (kts)
    if (cat === "volcanoes") severity = "importante";
    const ev: DraftEvent = {
      id: `eonet-${e.id}`,
      title: `${CATS[cat]}: ${title}`,
      summary: [`Evento natural abierto registrado por NASA EONET${src ? ` (fuente: ${src.id})` : ""}.`, mag ? `Última magnitud reportada: ${mag}.` : ""].filter(Boolean).join(" "),
      category: "desastres",
      subcategory: CATS[cat],
      severity,
      verification: "confirmado",
      occurredAt: new Date(first.date).toISOString(),
      updatedAt: new Date(last.date).toISOString(),
      lat: pt[1],
      lon: pt[0],
      precision: last.type === "Point" ? "exacta" : "ciudad",
      place: country?.name ?? title,
      countryIso: country?.iso,
      country: country?.name,
      origin: "eonet",
      sources: [{ name: src ? `NASA EONET / ${src.id}` : "NASA EONET", url, kind: "datos" }],
      url,
    };
    if (cat === "wildfires") {
      (ev as DraftEvent & { _mag?: number })._mag = last.magnitudeValue ?? 0;
      fires.push(ev);
    } else out.push(ev);
  }
  // Limitar incendios a los 40 de mayor extensión reportada para no saturar el mapa.
  fires.sort((a, b) => ((b as { _mag?: number })._mag ?? 0) - ((a as { _mag?: number })._mag ?? 0));
  for (const f of fires.slice(0, 40)) {
    delete (f as { _mag?: number })._mag;
    out.push(f);
  }
  return out;
}
