// Índice de relevancia editorial (0-100). Orientativo; documentado en ARGUS_EDITORIAL.md.
import type { RadarEvent, Severity } from "./types";
import { normalize } from "./text";

export const WEIGHTS = {
  internacional: 25,
  economico: 20,
  humanitario: 20,
  mexico: 15,
  escalamiento: 10,
  urgencia: 10,
} as const;

const ECON = ["arancel", "tariff", "petroleo", "oil", "oro", "gold", "plata", "silver", "tasas", "rates", "inflacion", "inflation", "mercados", "markets", "bolsa", "stocks", "suministro", "supply", "canal", "strait", "estrecho", "opep", "opec", "sanciones", "sanctions"];
const HUMAN = ["muertos", "killed", "dead", "heridos", "injured", "desplazados", "displaced", "refugiados", "refugees", "evacu", "hambruna", "famine", "victimas", "victims", "brote", "outbreak"];
const ESCAL = ["movilizacion", "mobiliz", "escalada", "escalation", "amenaza", "threat", "nuclear", "invasion", "ultimatum", "despliegue", "deploy", "represalia", "retaliat"];
const GLOBAL = ["onu", "united nations", "otan", "nato", "g20", "g7", "estados unidos", "eeuu", "china", "rusia", "russia", "union europea", "european union", "global", "mundial", "world"];

const sevBase: Record<Severity, number> = { critico: 1, importante: 0.7, alerta: 0.45, estabilizacion: 0.4, info: 0.25 };

function has(t: string, list: string[]) {
  let n = 0;
  for (const k of list) if (t.includes(k)) n++;
  return Math.min(1, n / 2);
}

export function scoreEvent(e: Pick<RadarEvent, "title" | "summary" | "severity" | "countryIso" | "sources" | "occurredAt" | "category">, now = Date.now()): number {
  const t = normalize(`${e.title} ${e.summary ?? ""}`);
  const sev = sevBase[e.severity];
  const independent = new Set(e.sources.map((s) => { try { return new URL(s.url).hostname.replace(/^www\./, ""); } catch { return s.name; } })).size;
  const internacional = Math.min(1, 0.3 * sev + 0.35 * has(t, GLOBAL) + 0.15 * Math.min(independent, 4) / 2);
  const economico = Math.max(has(t, ECON), e.category === "economia" || e.category === "energia" || e.category === "maritimo" ? 0.6 : 0);
  const humanitario = Math.max(has(t, HUMAN), e.category === "desastres" || e.category === "salud" ? sev : 0);
  const mexico = e.countryIso === "MX" || t.includes("mexic") ? 1 : 0;
  const escalamiento = Math.max(has(t, ESCAL), e.category === "conflictos" ? 0.5 * sev : 0);
  const ageH = Math.max(0, (now - Date.parse(e.occurredAt)) / 3.6e6);
  const urgencia = ageH <= 3 ? 1 : ageH <= 12 ? 0.7 : ageH <= 48 ? 0.4 : 0.1;
  const total =
    WEIGHTS.internacional * internacional +
    WEIGHTS.economico * economico +
    WEIGHTS.humanitario * humanitario +
    WEIGHTS.mexico * mexico +
    WEIGHTS.escalamiento * escalamiento +
    WEIGHTS.urgencia * urgencia;
  return Math.max(0, Math.min(100, Math.round(total)));
}
