// Zonas de conflicto activas (capa editorial). Cada ficha resume hechos de contexto de fuentes abiertas;
// lo que pasa hoy sale de las noticias del Radar, no de este archivo.
// Áreas dibujadas como círculos aproximados: NO son líneas de frente ni fronteras.
// Revisar y actualizar al menos una vez al mes (ver docs/ARGUS_EDITORIAL.md).

export type Intensity = "alta" | "media" | "baja";

export interface ConflictZone {
  id: string;
  name: string;
  region: string;
  /** Partes principales, en lenguaje neutral. */
  parties: string;
  since: string;
  intensity: Intensity;
  /** Estado general a la fecha de revisión. */
  status: string;
  lat: number;
  lon: number;
  radiusKm: number;
  /** Países (ISO 3166-1 alfa-2) para vincular noticias y fichas de país. */
  countries: string[];
}

export const CONFLICTS_REVIEWED_AT = "2026-12-17";

export const CONFLICT_REFS = [
  { name: "CFR — Global Conflict Tracker", url: "https://www.cfr.org/global-conflict-tracker" },
  { name: "International Crisis Group — CrisisWatch", url: "https://www.crisisgroup.org/crisiswatch" },
  { name: "Noticias ONU — Paz y seguridad", url: "https://news.un.org/es/news/topic/peace-and-security" },
];

export const INTENSITY_COLORS: Record<Intensity, string> = { alta: "#ef4444", media: "#f97316", baja: "#facc15" };

export const CONFLICT_ZONES: ConflictZone[] = [
  { id: "rusia-ucrania", name: "Guerra Rusia–Ucrania", region: "Europa del Este", parties: "Rusia contra Ucrania", since: "2022 (invasión a gran escala)", intensity: "alta", status: "Combates activos; negociaciones sin alto el fuego general", lat: 48.3, lon: 36.0, radiusKm: 420, countries: ["UA", "RU"] },
  { id: "iran-eeuu-israel", name: "Guerra de Irán con Estados Unidos e Israel", region: "Oriente Medio", parties: "Irán contra Estados Unidos e Israel", since: "2026", intensity: "media", status: "Hostilidades activas; ataques a buques en el Golfo y Ormuz", lat: 31.5, lon: 53.5, radiusKm: 650, countries: ["IR"] },
  { id: "gaza", name: "Israel–Palestina (Gaza)", region: "Oriente Medio", parties: "Israel contra Hamás", since: "2023", intensity: "media", status: "Alto el fuego frágil con ataques frecuentes", lat: 31.42, lon: 34.38, radiusKm: 45, countries: ["PS", "IL"] },
  { id: "israel-libano", name: "Israel–Líbano", region: "Oriente Medio", parties: "Israel contra Hezbolá", since: "2023", intensity: "media", status: "Alto el fuego frágil", lat: 33.3, lon: 35.5, radiusKm: 70, countries: ["LB", "IL"] },
  { id: "yemen", name: "Guerra en Yemen", region: "Oriente Medio", parties: "Hutíes contra el gobierno yemení y la coalición encabezada por Arabia Saudita", since: "2014", intensity: "alta", status: "Combates reanudados en 2026 tras años de relativa calma", lat: 15.5, lon: 45.0, radiusKm: 430, countries: ["YE", "SA"] },
  { id: "siria", name: "Conflicto en Siria", region: "Oriente Medio", parties: "Gobierno sirio contra células del Estado Islámico; presencia militar israelí en el sur", since: "2011", intensity: "baja", status: "Violencia de baja intensidad", lat: 35.0, lon: 38.5, radiusKm: 300, countries: ["SY"] },
  { id: "sudan", name: "Guerra en Sudán", region: "África", parties: "Fuerzas Armadas de Sudán contra las Fuerzas de Apoyo Rápido (RSF)", since: "2023", intensity: "alta", status: "Combates en expansión; grave crisis humanitaria", lat: 13.5, lon: 29.0, radiusKm: 650, countries: ["SD"] },
  { id: "sudan-del-sur", name: "Conflicto en Sudán del Sur", region: "África", parties: "Ejército contra el SPLA-IO (fuerzas de Riek Machar)", since: "2013", intensity: "media", status: "Escalada de violencia", lat: 7.5, lon: 30.5, radiusKm: 380, countries: ["SS"] },
  { id: "sahel", name: "Insurgencia en el Sahel", region: "África", parties: "JNIM y Estado Islámico en el Sahel contra los gobiernos de Malí, Burkina Faso y Níger", since: "2012", intensity: "alta", status: "Ataques frecuentes; tendencia al alza", lat: 14.5, lon: -1.5, radiusKm: 800, countries: ["ML", "BF", "NE"] },
  { id: "rd-congo", name: "Conflicto en el este de RD Congo", region: "África", parties: "Ejército congoleño y milicias aliadas contra rebeldes del M23 respaldados por Ruanda", since: "2022", intensity: "alta", status: "Combates activos", lat: -1.5, lon: 28.8, radiusKm: 320, countries: ["CD", "RW"] },
  { id: "etiopia", name: "Conflicto en Etiopía", region: "África", parties: "Fuerzas federales contra fuerzas de Tigré y la insurgencia Fano en Amhara", since: "2023", intensity: "alta", status: "Escalada", lat: 12.5, lon: 38.5, radiusKm: 380, countries: ["ET"] },
  { id: "somalia", name: "Insurgencia en Somalia", region: "África", parties: "Gobierno contra Al Shabab; disputas entre el gobierno federal y estados", since: "2006", intensity: "media", status: "Combates frecuentes", lat: 3.5, lon: 45.0, radiusKm: 450, countries: ["SO"] },
  { id: "nigeria", name: "Insurgencia y bandidaje en Nigeria", region: "África", parties: "Estado contra Boko Haram e ISWAP; bandas armadas en el noroeste", since: "2009", intensity: "media", status: "Violencia persistente", lat: 11.5, lon: 10.0, radiusKm: 550, countries: ["NG"] },
  { id: "rca", name: "Conflicto en República Centroafricana", region: "África", parties: "Grupos armados contra el gobierno; misión de paz de la ONU", since: "2012", intensity: "baja", status: "Violencia de baja intensidad", lat: 6.5, lon: 20.5, radiusKm: 420, countries: ["CF"] },
  { id: "cabo-delgado", name: "Insurgencia en Cabo Delgado", region: "África", parties: "Insurgentes vinculados al Estado Islámico contra Mozambique, con apoyo de tropas de Ruanda", since: "2017", intensity: "baja", status: "Ataques esporádicos", lat: -12.0, lon: 40.0, radiusKm: 200, countries: ["MZ"] },
  { id: "myanmar", name: "Guerra civil en Myanmar", region: "Asia", parties: "Junta militar contra la oposición armada", since: "2021", intensity: "alta", status: "Combates activos", lat: 21.0, lon: 96.0, radiusKm: 500, countries: ["MM"] },
  { id: "pakistan-afganistan", name: "Pakistán–Afganistán", region: "Asia", parties: "Pakistán contra el gobierno talibán (acusado de dar refugio al TTP)", since: "2025", intensity: "media", status: "Enfrentamientos fronterizos", lat: 33.0, lon: 70.0, radiusKm: 330, countries: ["PK", "AF"] },
  { id: "tailandia-camboya", name: "Frontera Tailandia–Camboya", region: "Asia", parties: "Ejércitos de Tailandia y Camboya", since: "2025", intensity: "baja", status: "Alto el fuego frágil", lat: 14.3, lon: 103.5, radiusKm: 120, countries: ["TH", "KH"] },
  { id: "colombia", name: "Conflicto armado en Colombia", region: "América", parties: "Estado contra el ELN y disidencias de las FARC", since: "1964", intensity: "media", status: "Escalada en varias regiones", lat: 5.5, lon: -75.0, radiusKm: 420, countries: ["CO"] },
  { id: "haiti", name: "Violencia de pandillas en Haití", region: "América", parties: "Pandillas armadas contra la policía haitiana y la Fuerza de Supresión de Pandillas respaldada por la ONU", since: "2021", intensity: "media", status: "Violencia persistente; récord de desplazados", lat: 18.7, lon: -72.4, radiusKm: 90, countries: ["HT"] },
];

/** Polígono circular aproximado (para dibujar el área). */
export function circlePolygon(lat: number, lon: number, radiusKm: number, steps = 48): [number, number][] {
  const out: [number, number][] = [];
  const R = 6371;
  const d = radiusKm / R;
  const la = (lat * Math.PI) / 180;
  const lo = (lon * Math.PI) / 180;
  for (let i = 0; i <= steps; i++) {
    const b = (i / steps) * 2 * Math.PI;
    const la2 = Math.asin(Math.sin(la) * Math.cos(d) + Math.cos(la) * Math.sin(d) * Math.cos(b));
    const lo2 = lo + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(la), Math.cos(d) - Math.sin(la) * Math.sin(la2));
    out.push([Number(((lo2 * 180) / Math.PI).toFixed(3)), Number(((la2 * 180) / Math.PI).toFixed(3))]);
  }
  return out;
}
