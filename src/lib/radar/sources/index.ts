// Fuentes conectadas en la versión 1. Todas gratuitas, públicas y sin clave.
import type { OriginId, RadarEvent } from "../types";
import { fetchUsgs } from "./usgs";
import { fetchGdacs } from "./gdacs";
import { fetchEonet } from "./eonet";
import { fetchGdelt, GDELT_QUERIES } from "./gdelt";
import { fetchRss, RSS_FEEDS } from "./rss";

/** Evento sin relevancia calculada todavía. */
export type DraftEvent = Omit<RadarEvent, "relevance">;

export interface SourceDef {
  id: OriginId;
  name: string;
  url: string;
  /** Minutos mínimos entre consultas (respeta límites del proveedor y la cuota de cómputo). */
  everyMin: number;
  run: (ctx: { rotation: number }) => Promise<DraftEvent[]>;
}

export const SOURCES: SourceDef[] = [
  { id: "usgs", name: "USGS Earthquake Hazards Program", url: "https://earthquake.usgs.gov/earthquakes/feed/", everyMin: 15, run: () => fetchUsgs() },
  { id: "gdacs", name: "GDACS (ONU / Comisión Europea)", url: "https://www.gdacs.org/", everyMin: 15, run: () => fetchGdacs() },
  { id: "eonet", name: "NASA EONET", url: "https://eonet.gsfc.nasa.gov/", everyMin: 60, run: () => fetchEonet() },
  {
    id: "gdelt",
    name: "GDELT Project (DOC 2.0)",
    url: "https://www.gdeltproject.org/",
    everyMin: 30,
    run: ({ rotation }) => fetchGdelt(GDELT_QUERIES[rotation % GDELT_QUERIES.length]),
  },
  { id: "onu", name: "Noticias ONU — Paz y seguridad (RSS)", url: "https://news.un.org/es/news/topic/peace-and-security", everyMin: 60, run: () => fetchRss(RSS_FEEDS.onu) },
  { id: "f24", name: "France 24 en español (RSS)", url: "https://www.france24.com/es/", everyMin: 30, run: () => fetchRss(RSS_FEEDS.f24) },
  { id: "insight", name: "InSight Crime — crimen organizado (RSS)", url: "https://insightcrime.org/es/", everyMin: 120, run: () => fetchRss(RSS_FEEDS.insight) },
  { id: "infobae", name: "Infobae México — seguridad (RSS)", url: "https://www.infobae.com/mexico/", everyMin: 30, run: () => fetchRss(RSS_FEEDS.infobae) },
];
