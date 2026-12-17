/**
 * Generación determinista (sin IA) de piezas para Instagram a partir de una
 * nota. Solo reutiliza el texto ya verificado de la nota; no añade datos.
 */
import type { Article, SiteSettings } from "./types";
import { excerpt, slugify } from "./text";
import { DEFAULT_CATEGORIES } from "@/config/categories";
import { SITE_URL } from "@/config/site";

export const SOCIAL_FORMATS = {
  story: { w: 1080, h: 1920, label: "Historia 1080×1920" },
  post: { w: 1080, h: 1350, label: "Publicación 1080×1350" },
  slide: { w: 1080, h: 1350, label: "Diapositiva de carrusel 1080×1350" },
} as const;
export type SocialFormat = keyof typeof SOCIAL_FORMATS;

export const categoryName = (slug: string) => DEFAULT_CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;

export function hashtags(a: Article, s: Pick<SiteSettings, "defaultHashtags">, max = 12): string[] {
  const fromTags = a.tags.map((t) => "#" + slugify(t).split("-").map((w, i) => (i ? w.charAt(0).toUpperCase() + w.slice(1) : w.charAt(0).toUpperCase() + w.slice(1))).join(""));
  const cat = "#" + categoryName(a.category).split(/\s+/)[0].normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return [...new Set([...fromTags, cat, ...s.defaultHashtags])].filter((h) => h.length > 2).slice(0, max);
}

export function articleUrl(a: Pick<Article, "slug">) {
  return `${SITE_URL}/noticia/${a.slug}`;
}

export function caption(a: Article, s: Pick<SiteSettings, "defaultHashtags" | "siteName">): string {
  const main = a.sources[0];
  return [
    a.breaking ? "🔴 ÚLTIMA HORA" : categoryName(a.category).toUpperCase(),
    "",
    a.title,
    "",
    ...a.summary.slice(0, 3).map((p) => `▪️ ${p}`),
    "",
    a.whyItMatters ? `¿Por qué importa? ${excerpt(a.whyItMatters, 220)}` : "",
    main ? `Fuente: ${main.name.replace(/\s*\(fuente ficticia de ejemplo\)/, "")}` : "",
    "",
    `📲 Lee la nota completa en ${s.siteName} (enlace en la biografía).`,
    a.isDemo ? "\n⚠️ CONTENIDO DE DEMOSTRACIÓN — FICTICIO" : "",
    "",
    hashtags(a, s).join(" "),
  ].filter((l, i, arr) => !(l === "" && arr[i - 1] === "")).join("\n").trim();
}

export interface Slide {
  kicker: string;
  title: string;
  text: string;
}

export function carousel(a: Article): Slide[] {
  const slides: Slide[] = [{ kicker: categoryName(a.category), title: a.title, text: a.subtitle }];
  if (a.summary.length) slides.push({ kicker: "Lo esencial", title: "Lo que sabemos", text: a.summary.map((s) => `• ${s}`).join("\n") });
  if (a.context) slides.push({ kicker: "Contexto", title: "¿Cómo llegamos aquí?", text: excerpt(a.context, 320) });
  if (a.whyItMatters) slides.push({ kicker: "Por qué importa", title: "¿Por qué importa?", text: excerpt(a.whyItMatters, 320) });
  if (a.consequences) slides.push({ kicker: "Escenarios", title: "Posibles consecuencias", text: excerpt(a.consequences, 320) });
  if (a.mexicoImpact) slides.push({ kicker: "México", title: "Impacto para México", text: excerpt(a.mexicoImpact, 320) });
  slides.push({ kicker: "Fuentes", title: "Lee la nota completa", text: `${a.sources.slice(0, 3).map((s) => s.name).join(" · ") || "Fuentes en la nota"}\n\nEnlace en la biografía.` });
  return slides.slice(0, 10);
}

export function reelScript(a: Article): string {
  const lines = [
    `[0–3 s] GANCHO (texto en pantalla): ${excerpt(a.title, 80)}`,
    `[3–12 s] LOCUCIÓN: ${a.subtitle}`,
    ...a.summary.slice(0, 3).map((p, i) => `[${12 + i * 8}–${20 + i * 8} s] DATO ${i + 1}: ${p}`),
    a.whyItMatters ? `[36–48 s] POR QUÉ IMPORTA: ${excerpt(a.whyItMatters, 200)}` : "",
    `[48–55 s] CIERRE: Lee el análisis completo en nuestro sitio. Enlace en la biografía.`,
    `IMÁGENES: usar solo material con licencia (ver créditos en la nota). Fuente en pantalla: ${a.sources[0]?.name ?? "—"}`,
  ];
  return lines.filter(Boolean).join("\n");
}

export function storyFrames(a: Article): string[] {
  return [a.title, ...a.summary.slice(0, 2), "Lee la nota completa → enlace en la biografía"];
}
