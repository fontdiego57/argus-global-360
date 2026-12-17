import type { Article } from "@/lib/types";
import { buildNewsArticles } from "./news";
import { buildDecemberArticles } from "./news-dic";
import { buildYearArticles } from "./news-2026";
import { buildDailyArticles, type RawDays } from "./daily";

/** Notas fijas del código: corte del 16–17 dic, archivo de diciembre y lo más relevante de 2026. */
export function buildStaticArticles(): Article[] {
  return [...buildNewsArticles(), ...buildDecemberArticles(), ...buildYearArticles()];
}

/** Notas fijas + notas diarias (por omisión, la copia incluida en el build). */
export function buildSeedArticles(days?: RawDays): Article[] {
  return [...buildStaticArticles(), ...buildDailyArticles(days)];
}
