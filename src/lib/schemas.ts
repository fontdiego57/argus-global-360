import { z } from "zod";
import { WORKFLOW_STATUSES } from "./types";

const url = z.string().trim().url().max(2000);
export const sourceSchema = z.object({
  id: z.string().max(80).optional(),
  name: z.string().trim().min(1).max(300),
  url,
  type: z.enum(["oficial", "primaria", "agencia", "medio", "academica", "datos"]).default("medio"),
  verified: z.boolean().default(false),
  note: z.string().max(500).optional(),
});

const media = z.object({
  id: z.string(), url: z.string().max(2000), kind: z.enum(["image", "video"]).default("image"), alt: z.string().max(500),
  caption: z.string().max(1000).optional(), credit: z.string().max(300), source: z.string().max(300), sourceUrl: z.string().max(2000).optional(),
  license: z.string().max(200), isAIGenerated: z.boolean().default(false), createdAt: z.string(), width: z.number().optional(), height: z.number().optional(),
});

export const articleInputSchema = z.object({
  slug: z.string().max(120).optional(),
  kind: z.enum(["noticia", "analisis", "breve", "explicador", "opinion"]).optional(),
  title: z.string().max(300).optional(),
  subtitle: z.string().max(600).optional(),
  summary: z.array(z.string().max(500)).max(10).optional(),
  body: z.string().max(200_000).optional(),
  context: z.string().max(10_000).optional(),
  whyItMatters: z.string().max(5_000).optional(),
  consequences: z.string().max(5_000).optional(),
  mexicoImpact: z.string().max(5_000).optional(),
  category: z.string().max(60).optional(),
  regions: z.array(z.string().max(60)).max(20).optional(),
  countries: z.array(z.string().length(3)).max(40).optional(),
  tags: z.array(z.string().max(60)).max(30).optional(),
  authorName: z.string().max(120).optional(),
  authorRole: z.string().max(120).optional(),
  breaking: z.boolean().optional(),
  featured: z.boolean().optional(),
  developing: z.boolean().optional(),
  heroImage: media.nullable().optional(),
  gallery: z.array(media).max(30).optional(),
  videos: z.array(z.object({ url: z.string().max(2000), title: z.string().max(300), credit: z.string().max(300).optional() })).max(10).optional(),
  sources: z.array(sourceSchema.extend({ id: z.string(), verifiedBy: z.string().nullable().optional(), verifiedAt: z.string().nullable().optional() })).max(50).optional(),
  mapEvent: z.object({ lat: z.number().min(-90).max(90), lng: z.number().min(-180).max(180), kind: z.enum(["conflicto", "tension", "diplomacia", "evento", "economia"]), label: z.string().max(120).optional() }).nullable().optional(),
  scheduledAt: z.string().datetime({ offset: true }).nullable().optional(),
  seoTitle: z.string().max(120).optional(),
  seoDescription: z.string().max(300).optional(),
  status: z.enum(WORKFLOW_STATUSES).optional(),
});

export const DRAFT_KINDS = ["articulo", "breve", "resumen_diario", "titulares", "analisis", "guion_reel", "historia_ig", "carrusel", "newsletter", "caption_ig"] as const;

/** Carga útil que n8n / Make / scripts envían a /api/v1/ingest. */
export const ingestSchema = z.object({
  kind: z.enum(DRAFT_KINDS),
  externalId: z.string().max(200).optional(),
  articleId: z.string().max(120).optional(),
  model: z.string().max(120).optional(),
  origin: z.string().max(60).default("api"),
  title: z.string().trim().min(1).max(300),
  subtitle: z.string().max(600).optional(),
  summary: z.array(z.string().max(500)).max(10).optional(),
  content: z.string().min(1).max(200_000),
  context: z.string().max(10_000).optional(),
  whyItMatters: z.string().max(5_000).optional(),
  consequences: z.string().max(5_000).optional(),
  mexicoImpact: z.string().max(5_000).optional(),
  category: z.string().max(60).optional(),
  regions: z.array(z.string()).max(20).optional(),
  countries: z.array(z.string().length(3)).max(40).optional(),
  tags: z.array(z.string().max(60)).max(30).optional(),
  sources: z.array(sourceSchema.omit({ verified: true })).min(1, "Se requiere al menos una fuente verificable.").max(50),
});
export type IngestPayload = z.infer<typeof ingestSchema>;
