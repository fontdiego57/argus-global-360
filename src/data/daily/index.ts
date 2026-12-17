/**
 * NOTICIAS DIARIAS — las agrega la actualización automática (docs/ACTUALIZACION-AUTOMATICA.md)
 * como DATOS en `content/noticias/AAAA-MM-DD.json` (un archivo por día del centro de México).
 *
 * En Netlify la página lee esos archivos desde GitHub al momento (src/lib/news-remote.ts), así
 * que una nota nueva aparece sin volver a publicar el sitio. El build incluye además una copia de
 * respaldo (bundled.ts, generado) por si GitHub no responde.
 * Las notas nuevas de un mismo día se AGREGAN AL FINAL del arreglo: el id depende de la posición.
 */
import type { Article } from "@/lib/types";
import { buildFrom } from "../news";
import { BUNDLED_DAYS } from "./bundled";
import { seedsFromJson } from "./json";

/** Días con su contenido crudo (JSON ya parseado). Los días remotos sustituyen a los del respaldo. */
export type RawDays = Map<string, unknown>;

export function bundledDays(): RawDays {
  return new Map(BUNDLED_DAYS);
}

export function buildDailyArticles(days: RawDays = bundledDays()): Article[] {
  return [...days.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .flatMap(([day, raw]) => buildFrom(seedsFromJson(raw, day), `n-dia-${day.replace(/-/g, "")}`));
}
