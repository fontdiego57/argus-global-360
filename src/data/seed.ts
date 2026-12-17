import type { Article } from "@/lib/types";
import { buildNewsArticles } from "./news";
import { buildDecemberArticles } from "./news-dic";
import { buildYearArticles } from "./news-2026";
import { buildDailyArticles } from "./daily";

/** Notas reales: corte del 16–17 dic, archivo de diciembre, lo más relevante de 2026 y las notas diarias automáticas. */
export function buildSeedArticles(): Article[] {
  return [...buildNewsArticles(), ...buildDecemberArticles(), ...buildYearArticles(), ...buildDailyArticles()];
}
