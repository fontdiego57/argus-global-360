// Geocodificación local por diccionario (Natural Earth, dominio público). Sin APIs externas.
import gaz from "./gazetteer.json";
import { normalize } from "../text";
import type { Precision } from "../types";

interface Country { iso: string; iso3?: string; es: string; en: string; lon: number; lat: number; names: string[] }
interface MxState { code: string; name: string; lon: number; lat: number; names: string[] }
interface City { name: string; iso: string; lon: number; lat: number; pop: number; cap: boolean }

const G = gaz as unknown as { countries: Country[]; mxStates: MxState[]; cities: City[] };

export const COUNTRIES = G.countries;
export const MX_STATES = G.mxStates.slice().sort((a, b) => a.name.localeCompare(b.name, "es"));
const countryByIso = new Map(COUNTRIES.map((c) => [c.iso, c]));
const byIso3 = new Map(COUNTRIES.filter((c) => c.iso3).map((c) => [c.iso3 as string, c]));
export const countryByIso3 = (iso3: string) => byIso3.get(iso3.toUpperCase());

/** Alias y gentilicios frecuentes en titulares (es/en). */
const ALIASES: Record<string, string[]> = {
  US: ["eeuu", "ee uu", "estadounidense", "washington", "casa blanca", "white house", "pentagon", "pentagono", "american"],
  MX: ["mexicano", "mexicana", "mexican", "palacio nacional", "sheinbaum", "banxico"],
  RU: ["rusia", "ruso", "rusa", "russian", "kremlin", "moscu", "moscow", "putin"],
  UA: ["ucrania", "ucraniano", "ucraniana", "ukrainian", "kiev", "kyiv", "zelensky", "zelenski"],
  CN: ["china", "chino", "china's", "chinese", "beijing", "pekin", "xi jinping"],
  IL: ["israel", "israeli", "israelies", "netanyahu", "idf", "tel aviv"],
  PS: ["gaza", "franja de gaza", "cisjordania", "west bank", "hamas", "palestino", "palestinian"],
  IR: ["iran", "irani", "iranian", "teheran", "tehran"],
  LB: ["libano", "lebanon", "hezbollah", "hezbola", "beirut"],
  SY: ["siria", "syria", "syrian", "damasco", "damascus"],
  YE: ["yemen", "houthis", "huties", "hutíes"],
  KP: ["corea del norte", "north korea", "pyongyang", "norcoreano"],
  KR: ["corea del sur", "south korea", "seul", "seoul", "surcoreano"],
  TW: ["taiwan", "taipei"],
  GB: ["reino unido", "uk", "britain", "british", "londres", "london"],
  VE: ["venezuela", "venezolano", "caracas", "maduro"],
  CO: ["colombiano", "bogota"],
  CU: ["cubano", "la habana", "havana"],
  SD: ["sudan", "sudanes", "jartum", "khartoum"],
  CD: ["rdc", "drc", "congo", "kinshasa"],
  IN: ["india", "indian", "nueva delhi", "new delhi"],
  PK: ["pakistan", "pakistani"],
  AF: ["afganistan", "afghan", "kabul", "taliban", "talibanes"],
  JP: ["japon", "japones", "japanese", "tokio", "tokyo"],
  DE: ["aleman", "alemana", "german", "berlin"],
  FR: ["frances", "francesa", "french", "paris", "macron"],
  BR: ["brasileno", "brazilian", "brasilia", "lula"],
  AR: ["argentino", "argentine", "buenos aires", "milei"],
  CA: ["canadiense", "canadian", "ottawa", "carney"],
  TR: ["turquia", "turkish", "ankara", "erdogan"],
  SA: ["arabia saudita", "arabia saudi", "saudi", "riad", "riyadh"],
  EG: ["egipto", "egyptian", "el cairo", "cairo"],
  HT: ["haiti", "haitiano", "puerto principe", "port-au-prince"],
  PA: ["canal de panama", "panama canal"],
};

type Entry = { key: string; lat: number; lon: number; precision: Precision; label: string; iso?: string; mxState?: string; weight: number };

function buildIndex(): Entry[] {
  const out: Entry[] = [];
  const countryKeys = new Map<string, { exact: boolean; e: Entry }>();
  for (const c of COUNTRIES) {
    const names = new Set([...c.names, c.es, c.en].map(normalize));
    for (const a of ALIASES[c.iso] ?? []) names.add(normalize(a));
    for (const n of names) {
      if (n.length < 3) continue;
      const exact = n === normalize(c.es) || n === normalize(c.en);
      const prev = countryKeys.get(n);
      // Si dos territorios comparten un nombre (p. ej. "Australia"), gana el que se llama exactamente así.
      if (prev && !(exact && !prev.exact)) continue;
      countryKeys.set(n, { exact, e: { key: n, lat: c.lat, lon: c.lon, precision: "pais", label: c.es, iso: c.iso, weight: 1 } });
    }
  }
  for (const { e } of countryKeys.values()) out.push(e);
  for (const s of G.mxStates) {
    for (const n of new Set(s.names.map(normalize))) {
      // "Mexico" a secas se interpreta como país.
      if (n === "mexico") continue;
      out.push({ key: n, lat: s.lat, lon: s.lon, precision: "estado", label: `${s.name}, México`, iso: "MX", mxState: s.code, weight: 2 });
    }
  }
  const CITY_ALIASES: Record<string, string> = {
    Kyiv: "Kiev", "Ciudad de México": "CDMX", Beijing: "Pekín", Moscow: "Moscú", London: "Londres", "New York": "Nueva York",
    Tehran: "Teherán", Jerusalem: "Jerusalén", Damascus: "Damasco", Cairo: "El Cairo", Warsaw: "Varsovia", Berlin: "Berlín",
  };
  for (const c of G.cities) {
    const alias = CITY_ALIASES[c.name];
    if (alias) {
      const country = countryByIso.get(c.iso);
      out.push({ key: normalize(alias), lat: c.lat, lon: c.lon, precision: "ciudad", label: country ? `${c.name}, ${country.es}` : c.name, iso: c.iso, weight: 3 });
    }
    const n = normalize(c.name);
    if (n.length < 4) continue;
    const country = countryByIso.get(c.iso);
    out.push({ key: n, lat: c.lat, lon: c.lon, precision: "ciudad", label: country ? `${c.name}, ${country.es}` : c.name, iso: c.iso, weight: 3 });
  }
  // Más largos primero: "Papua New Guinea" antes que "Guinea", "Baja California Sur" antes que "Baja California".
  out.sort((a, b) => b.key.length - a.key.length || b.weight - a.weight);
  return out;
}

let INDEX: Entry[] | null = null;

function deaccent(s: string): string {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[“”«»"']/g, " ");
}

export interface GeoHit {
  lat: number;
  lon: number;
  precision: Precision;
  place: string;
  countryIso?: string;
  country?: string;
  mxState?: string;
}

/**
 * Busca la primera ubicación mencionada en el texto (prioriza el titular).
 * Devuelve null si no hay coincidencia: en ese caso el acontecimiento no se coloca en el mapa.
 */
export function geocodeText(title: string, extra = ""): GeoHit | null {
  INDEX ??= buildIndex();
  for (const text of [title, extra]) {
    if (!text) continue;
    let t = " " + normalize(text).replace(/[^a-z0-9ñ\s-]/g, " ") + " ";
    // Versión con mayúsculas conservadas y misma longitud, para exigir nombre propio en ciudades.
    const cased = " " + deaccent(text).replace(/\s+/g, " ").trim().replace(/[^A-Za-z0-9ñÑ\s-]/g, " ") + " ";
    const baseLen = t.length;
    // "US" / "U.S." en mayúsculas en titulares en inglés
    if (/\bU\.?S\.?\b/.test(text)) t += " eeuu ";
    const hits: { pos: number; e: Entry }[] = [];
    for (const e of INDEX) {
      const idx = t.indexOf(` ${e.key} `);
      if (idx >= 0) {
        if (e.precision === "ciudad" && cased.length === baseLen && !/[A-Z]/.test(cased[idx + 1] ?? "")) continue;
        hits.push({ pos: idx, e });
        t = t.slice(0, idx + 1) + " ".repeat(e.key.length) + t.slice(idx + 1 + e.key.length);
      }
    }
    if (!hits.length) continue;
    // Preferir la ubicación más precisa entre las del mismo país mencionado primero.
    // Lo más preciso primero (ciudad > entidad > país); a igual precisión, lo mencionado antes.
    hits.sort((a, b) => b.e.weight - a.e.weight || a.pos - b.pos);
    const first = hits[0].e;
    const refined = hits
      .filter((h) => h.e.iso && h.e.iso === first.iso)
      .sort((a, b) => b.e.weight - a.e.weight)[0]?.e ?? first;
    const country = refined.iso ? countryByIso.get(refined.iso) : undefined;
    return {
      lat: refined.lat,
      lon: refined.lon,
      precision: refined.precision,
      place: refined.label,
      countryIso: refined.iso,
      country: country?.es,
      mxState: refined.mxState ?? findMxStateForCity(refined),
    };
  }
  return null;
}

function findMxStateForCity(e: Entry): string | undefined {
  if (e.iso !== "MX" || e.precision !== "ciudad") return undefined;
  let best: MxState | undefined;
  let bestD = Infinity;
  for (const s of G.mxStates) {
    const d = (s.lat - e.lat) ** 2 + (s.lon - e.lon) ** 2;
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  return best?.code;
}

/** Nombre de país por ISO-2. */
export function countryName(iso?: string): string | undefined {
  return iso ? countryByIso.get(iso)?.es : undefined;
}

/** Busca país por coordenadas aproximadas no está disponible sin polígonos: se usa el texto de la fuente. */
export function countryFromText(text: string): { iso: string; name: string } | null {
  const hit = geocodeText(text);
  return hit?.countryIso ? { iso: hit.countryIso, name: hit.country ?? hit.countryIso } : null;
}

/** Desplazamiento determinista pequeño para que eventos con la misma ubicación aproximada no se encimen. */
export function jitter(id: string, precision: Precision): [number, number] {
  if (precision === "exacta") return [0, 0];
  const amp = precision === "pais" ? 0.6 : precision === "estado" ? 0.25 : 0.06;
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  const a = ((h & 0xffff) / 0xffff) * 2 * Math.PI;
  const r = (((h >>> 16) & 0xffff) / 0xffff) * amp;
  return [Math.cos(a) * r, Math.sin(a) * r];
}
