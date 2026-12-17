/**
 * Capa de IA. Los modelos SOLO generan borradores que quedan en la cola
 * «Pendiente de revisión»; nunca publican. Proveedores soportados:
 *   - Claude (Anthropic) mediante el SDK oficial @anthropic-ai/sdk
 *   - OpenAI mediante su API REST
 * Si no hay credenciales, las funciones devuelven un error explícito.
 */
import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import type { Article, DraftKind } from "./types";
import { markupToPlain } from "./markup";

export const DRAFT_KIND_LABEL: Record<DraftKind, string> = {
  articulo: "Artículo completo",
  breve: "Noticia breve",
  resumen_diario: "Resumen diario",
  titulares: "Titulares alternativos",
  analisis: "Análisis geopolítico",
  guion_reel: "Guion para reel (30–60 s)",
  historia_ig: "Historia de Instagram",
  carrusel: "Carrusel informativo",
  newsletter: "Newsletter",
  caption_ig: "Descripción para Instagram",
};

export function aiProvider(): "anthropic" | "openai" | null {
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  if (process.env.OPENAI_API_KEY) return "openai";
  return null;
}

const SYSTEM = `Eres asistente de redacción de un medio periodístico en español de México.
Reglas no negociables:
- Usa EXCLUSIVAMENTE la información y las fuentes incluidas en el material proporcionado.
- No inventes hechos, cifras, declaraciones, citas, nombres, fechas ni fuentes.
- Si falta un dato necesario, escribe [FALTA DATO: descripción] en lugar de suponerlo.
- Distingue hechos confirmados, declaraciones atribuidas y análisis.
- Estilo sobrio, preciso, sin adjetivos sensacionalistas ni clickbait.
- Todo lo que generes será revisado por un editor humano antes de publicarse.`;

const INSTRUCTIONS: Record<DraftKind, string> = {
  articulo: "Redacta un artículo completo. Usa los prefijos [HECHO], [DECLARACIÓN: quién], [EN DESARROLLO] y [ANÁLISIS] al inicio de los párrafos correspondientes, y subtítulos con '## '.",
  breve: "Redacta una noticia breve de 120 a 180 palabras con lo esencial.",
  resumen_diario: "Redacta un resumen informativo del día con 5 a 8 puntos, uno por línea, empezando con '• '.",
  titulares: "Propón 6 titulares alternativos, informativos y sin clickbait, uno por línea.",
  analisis: "Redacta un análisis geopolítico: contexto, actores e intereses, escenarios posibles e implicaciones para México. Marca los párrafos de interpretación con [ANÁLISIS].",
  guion_reel: "Escribe un guion para reel de 30 a 60 segundos con marcas de tiempo, texto en pantalla y locución. Cierra invitando a leer la nota completa en el sitio.",
  historia_ig: "Escribe el texto para 3 a 5 pantallas de historia de Instagram (máx. 25 palabras por pantalla), una por línea con el formato 'Pantalla N: ...'.",
  carrusel: "Escribe un carrusel de 6 a 8 diapositivas: portada, contexto, datos clave, por qué importa, impacto para México y cierre. Formato 'Diapositiva N: título — texto'.",
  newsletter: "Escribe una sección de newsletter: título, entradilla de 2 frases y 3 viñetas con lo esencial.",
  caption_ig: "Escribe una descripción para Instagram (máx. 1,200 caracteres): gancho informativo, 2–3 líneas de contexto, fuente principal, llamado a leer la nota completa (enlace en la biografía) y 8 a 12 hashtags relevantes.",
};

function articleBrief(a: Article): string {
  return [
    `TITULAR: ${a.title}`,
    `SUBTÍTULO: ${a.subtitle}`,
    `RESUMEN: ${a.summary.join(" | ")}`,
    `CUERPO:\n${markupToPlain(a.body)}`,
    a.context && `CONTEXTO: ${a.context}`,
    a.whyItMatters && `POR QUÉ IMPORTA: ${a.whyItMatters}`,
    a.mexicoImpact && `IMPACTO PARA MÉXICO: ${a.mexicoImpact}`,
    `FUENTES:\n${a.sources.map((s) => `- ${s.name}: ${s.url}`).join("\n") || "(ninguna)"}`,
  ].filter(Boolean).join("\n\n");
}

export interface AIResult {
  title: string;
  content: string;
  warnings: string[];
  model: string;
}

const OUTPUT_SCHEMA = {
  type: "object",
  properties: {
    title: { type: "string", description: "Título breve del borrador" },
    content: { type: "string", description: "Texto del borrador" },
    warnings: { type: "array", items: { type: "string" }, description: "Datos faltantes o dudas para el editor" },
  },
  required: ["title", "content", "warnings"],
  additionalProperties: false,
} as const;

export async function generateDraft(kind: DraftKind, input: { article?: Article; research?: string }): Promise<AIResult> {
  const provider = aiProvider();
  if (!provider) throw new Error("No hay proveedor de IA configurado (ANTHROPIC_API_KEY u OPENAI_API_KEY).");
  const material = input.article ? articleBrief(input.article) : input.research || "";
  if (!material.trim()) throw new Error("No se proporcionó material de investigación.");
  const user = `${INSTRUCTIONS[kind]}\n\nMATERIAL VERIFICADO DISPONIBLE:\n${material}`;

  if (provider === "anthropic") {
    const client = new Anthropic();
    const model = process.env.AI_MODEL || "claude-opus-5-5";
    const res = await client.beta.messages.create({
      model,
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default", // si el modelo rechaza la petición, la API reintenta con un modelo de respaldo
      output_config: { effort: "high", format: { type: "json_schema", schema: OUTPUT_SCHEMA } },
      system: SYSTEM,
      messages: [{ role: "user", content: user }],
    });
    if (res.stop_reason === "refusal") throw new Error("El modelo declinó generar este contenido.");
    const text = res.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
    const parsed = safeParse(text);
    return { ...parsed, model: res.model };
  }

  const model = process.env.OPENAI_MODEL || "gpt-4.1";
  const r = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({
      model,
      response_format: { type: "json_schema", json_schema: { name: "borrador", strict: true, schema: OUTPUT_SCHEMA } },
      messages: [{ role: "system", content: SYSTEM }, { role: "user", content: user }],
    }),
  });
  if (!r.ok) throw new Error(`OpenAI respondió ${r.status}`);
  const j = await r.json();
  return { ...safeParse(j.choices?.[0]?.message?.content || ""), model };
}

function safeParse(text: string): Omit<AIResult, "model"> {
  try {
    const j = JSON.parse(text);
    return { title: String(j.title || ""), content: String(j.content || ""), warnings: Array.isArray(j.warnings) ? j.warnings.map(String) : [] };
  } catch {
    return { title: "", content: text, warnings: ["La respuesta no tenía el formato esperado; revísala completa."] };
  }
}
