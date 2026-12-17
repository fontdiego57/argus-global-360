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

// ── Registro de días (el más reciente al final) ──
const DAYS: [string, NewsSeed[]][] = [
  ["2026-12-17", d20261217],
];

export function buildDailyArticles(): Article[] {
  return DAYS.flatMap(([day, seeds]) => buildFrom(seeds, `n-dia-${day.replace(/-/g, "")}`));
}
