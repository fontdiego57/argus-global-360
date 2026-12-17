// USGS: sismos M4.5+ de la última semana. Datos de dominio público (gobierno de EE. UU.).
import { fetchJson } from "./http";
import { countryFromText } from "../geo/geocode";
import { plainText, safeUrl } from "../text";
import type { DraftEvent } from "./index";
import type { Severity } from "../types";

const URL_FEED = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_week.geojson";

interface UsgsFeature {
  id: string;
  properties: { mag: number | null; place: string | null; time: number; updated: number; url: string; alert: string | null; status: string; tsunami: number; magType: string };
  geometry: { coordinates: [number, number, number] };
}

export async function fetchUsgs(): Promise<DraftEvent[]> {
  const data = await fetchJson<{ features: UsgsFeature[] }>(URL_FEED);
  const out: DraftEvent[] = [];
  for (const f of data.features ?? []) {
    const p = f.properties;
    const [lon, lat, depth] = f.geometry?.coordinates ?? [];
    if (typeof lat !== "number" || typeof lon !== "number" || p.mag == null) continue;
    const place = plainText(p.place ?? "Ubicación sin nombre", 160);
    const country = countryFromText(place.split(",").pop() ?? place);
    let severity: Severity = "info";
    if (p.alert === "red") severity = "critico";
    else if (p.alert === "orange" || p.mag >= 7) severity = "importante";
    else if (p.alert === "yellow" || p.mag >= 5.5) severity = "alerta";
    const url = safeUrl(p.url) ?? "https://earthquake.usgs.gov/";
    const parts = [
      `Magnitud ${p.mag.toFixed(1)} (${p.magType}), profundidad ${Math.round(depth ?? 0)} km.`,
      p.status === "reviewed" ? "Parámetros revisados por un sismólogo de USGS." : "Cálculo automático de USGS; puede cambiar.",
    ];
    if (p.alert) parts.push(`Nivel PAGER de USGS: ${p.alert}.`);
    if (p.tsunami === 1) parts.push("USGS marca el evento como oceánico grande; consulte los centros de alerta de tsunami (no es una alerta oficial).");
    out.push({
      id: `usgs-${f.id}`,
      title: `Sismo M${p.mag.toFixed(1)}: ${place}`,
      summary: parts.join(" "),
      category: "desastres",
      subcategory: "Terremoto",
      severity,
      verification: p.status === "reviewed" ? "confirmado" : "en_desarrollo",
      occurredAt: new Date(p.time).toISOString(),
      updatedAt: new Date(p.updated).toISOString(),
      lat,
      lon,
      precision: "exacta",
      place,
      countryIso: country?.iso,
      country: country?.name,
      origin: "usgs",
      sources: [{ name: "USGS", url, kind: "oficial" }],
      url,
    });
  }
  return out;
}
