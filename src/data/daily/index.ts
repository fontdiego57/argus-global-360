/**
 * NOTICIAS DIARIAS — las agrega la actualización automática (docs/ACTUALIZACION-AUTOMATICA.md).
 *
 * Un archivo por día del centro de México: `AAAA-MM-DD.ts`, que exporta por omisión un
 * arreglo de NewsSeed. Para registrar un día nuevo, importe su archivo y agréguelo a DAYS.
 * Las notas nuevas de un mismo día se AGREGAN AL FINAL del arreglo: el id depende de la
 * posición, y moverlas cambiaría los ids ya publicados.
 */
import type { Article } from "@/lib/types";
import { buildFrom, type NewsSeed } from "../news";
import d20261217 from "./2026-12-17";
import d20261218 from "./2026-12-18";
import d20261219 from "./2026-12-19";
import d20261220 from "./2026-12-20";
import d20261221 from "./2026-12-21";
import d20261222 from "./2026-12-22";
import d20261223 from "./2026-12-23";
import d20261224 from "./2026-12-24";
import d20261225 from "./2026-12-25";
import d20261226 from "./2026-12-26";
import d20261227 from "./2026-12-27";
import d20261228 from "./2026-12-28";
import d20261229 from "./2026-12-29";
import d20261230 from "./2026-12-30";
import d20261231 from "./2026-12-31";
import d20270101 from "./2027-01-01";
import d20270102 from "./2027-01-02";

// ── Registro de días (el más reciente al final) ──
const DAYS: [string, NewsSeed[]][] = [
  ["2026-12-17", d20261217],
  ["2026-12-18", d20261218],
  ["2026-12-19", d20261219],
  ["2026-12-20", d20261220],
  ["2026-12-21", d20261221],
  ["2026-12-22", d20261222],
  ["2026-12-23", d20261223],
  ["2026-12-24", d20261224],
  ["2026-12-25", d20261225],
  ["2026-12-26", d20261226],
  ["2026-12-27", d20261227],
  ["2026-12-28", d20261228],
  ["2026-12-29", d20261229],
  ["2026-12-30", d20261230],
  ["2026-12-31", d20261231],
  ["2027-01-01", d20270101],
  ["2027-01-02", d20270102],
];

export function buildDailyArticles(): Article[] {
  return DAYS.flatMap(([day, seeds]) => buildFrom(seeds, `n-dia-${day.replace(/-/g, "")}`));
}
