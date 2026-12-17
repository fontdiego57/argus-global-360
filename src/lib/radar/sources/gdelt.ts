// GDELT DOC 2.0: titulares y enlaces de medios (sin texto completo). Una consulta por ejecución, en rotación,
// para respetar el límite del servicio (1 solicitud cada 5 s) y minimizar cómputo.
import { fetchJson } from "./http";
import { geocodeText } from "../geo/geocode";
import { classifyText } from "../classify";
import { hashId, plainText, safeUrl } from "../text";
import type { DraftEvent } from "./index";

export const GDELT_QUERIES: { id: string; q: string }[] = [
  { id: "conflictos-en", q: '(war OR airstrike OR missile OR ceasefire OR "peace talks" OR militants OR shelling OR "drone attack") sourcelang:english' },
  { id: "mexico-es", q: '(cártel OR "crimen organizado" OR detenido OR decomiso OR "Guardia Nacional" OR Sheinbaum OR aranceles OR "T-MEC") sourcecountry:mexico sourcelang:spanish' },
  { id: "conflictos-es", q: '(bombardeo OR ofensiva OR "ataque con drones" OR misiles OR insurgentes OR milicias OR combates OR "fuerzas armadas") sourcelang:spanish' },
  { id: "economia-en", q: '(tariffs OR "central bank" OR "interest rates" OR OPEC OR "oil prices" OR "gold prices" OR sanctions OR inflation) sourcelang:english' },
  { id: "conflictos-zonas-en", q: '(Ukraine OR Gaza OR Sudan OR Yemen OR Sahel OR Myanmar OR Congo OR Haiti OR Hormuz OR Somalia) (attack OR fighting OR strike OR killed OR offensive) sourcelang:english' },
  { id: "geopolitica-es", q: '(guerra OR ataque OR "alto el fuego" OR sanciones OR cumbre OR elecciones OR "golpe de estado") sourcelang:spanish' },
  { id: "desastres-salud-tec-en", q: '(outbreak OR epidemic OR cyberattack OR semiconductors OR hurricane OR flood OR "Strait of Hormuz" OR "Red Sea" OR "Panama Canal") sourcelang:english' },
];

interface Art { url: string; title: string; seendate: string; domain: string; language: string; sourcecountry: string }

function parseSeen(s: string): string | null {
  const m = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/.exec(s ?? "");
  return m ? `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}Z` : null;
}

export async function fetchGdelt(query: { id: string; q: string }): Promise<DraftEvent[]> {
  const url =
    "https://api.gdeltproject.org/api/v2/doc/doc?" +
    new URLSearchParams({ query: query.q, mode: "artlist", format: "json", maxrecords: "75", timespan: "12h", sort: "datedesc" }).toString();
  const data = await fetchJson<{ articles?: Art[] }>(url, { timeoutMs: 12000 });
  const out: DraftEvent[] = [];
  for (const a of data.articles ?? []) {
    const link = safeUrl(a.url);
    const title = plainText(a.title, 220);
    const seen = parseSeen(a.seendate);
    if (!link || !title || !seen) continue;
    const geo = geocodeText(title);
    if (!geo) continue; // Sin ubicación identificable: no se coloca en el mapa.
    const cls = classifyText(title, { countryIso: geo.countryIso });
    const domain = plainText(a.domain, 80).replace(/^www\./, "");
    out.push({
      id: `gdelt-${hashId(link)}`,
      title,
      category: cls.category,
      severity: cls.severity,
      verification: "pendiente",
      occurredAt: seen,
      updatedAt: seen,
      timeIsDetection: true,
      lat: geo.lat,
      lon: geo.lon,
      precision: geo.precision,
      place: geo.place,
      countryIso: geo.countryIso,
      country: geo.country,
      mxState: geo.mxState,
      origin: "gdelt",
      sources: [{ name: domain || "Medio", url: link, kind: "medio" }],
      url: link,
      lang: a.language,
    });
  }
  return out;
}
