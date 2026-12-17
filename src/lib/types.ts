// Modelo de dominio de la plataforma. Estas interfaces se reflejan 1:1 en el
// esquema SQL de supabase/migrations/0001_init.sql.

export const WORKFLOW_STATUSES = [
  "detectada",
  "investigacion",
  "redaccion",
  "verificacion",
  "produccion",
  "pendiente",
  "aprobada",
  "programada",
  "publicada",
] as const;
export type WorkflowStatus = (typeof WORKFLOW_STATUSES)[number];

export type Role = "admin" | "editor" | "reportero" | "colaborador";

export type ArticleKind = "noticia" | "analisis" | "breve" | "explicador" | "opinion";

export type SourceType = "oficial" | "primaria" | "agencia" | "medio" | "academica" | "datos";

export interface Source {
  id: string;
  name: string;
  url: string;
  type: SourceType;
  verified: boolean;
  verifiedBy?: string | null;
  verifiedAt?: string | null;
  note?: string;
}

export interface MediaAsset {
  id: string;
  url: string; // vacío => se usa ilustración de marcador de posición
  kind: "image" | "video";
  alt: string;
  caption?: string;
  credit: string; // autoría
  source: string; // procedencia (agencia, archivo propio, etc.)
  sourceUrl?: string;
  license: string; // p. ej. "Propia", "CC BY 4.0", "Licencia Reuters Connect"
  isAIGenerated: boolean; // nunca se presenta como fotografía documental
  width?: number;
  height?: number;
  createdAt: string;
  uploadedBy?: string;
}

export interface VideoEmbed {
  url: string; // YouTube / Vimeo / archivo propio
  title: string;
  credit?: string;
  durationSec?: number;
}

export interface MapEvent {
  lat: number;
  lng: number;
  kind: "conflicto" | "tension" | "diplomacia" | "evento" | "economia";
  label?: string;
}

export interface Revision {
  id: string;
  at: string;
  by: string;
  note: string;
  changedFields: string[];
  status: WorkflowStatus;
  snapshot: Partial<Article>;
}

export interface Correction {
  at: string;
  text: string;
}

export interface Article {
  id: string;
  slug: string;
  kind: ArticleKind;
  title: string;
  subtitle: string;
  summary: string[]; // resumen ejecutivo (viñetas)
  body: string; // formato "Formato Argus", ver src/lib/markup.ts
  context: string; // contexto histórico y geopolítico
  whyItMatters: string;
  consequences: string;
  mexicoImpact: string;
  category: string; // slug de categoría temática
  regions: string[]; // slugs de región
  countries: string[]; // ISO 3166-1 alfa-3
  tags: string[];
  authorName: string;
  authorRole: string;
  status: WorkflowStatus;
  breaking: boolean;
  featured: boolean;
  developing: boolean;
  heroImage: MediaAsset | null;
  gallery: MediaAsset[];
  videos: VideoEmbed[];
  sources: Source[];
  mapEvent: MapEvent | null;
  corrections: Correction[];
  aiGenerated: boolean;
  aiModel?: string | null;
  aiApprovedBy?: string | null;
  aiApprovedAt?: string | null;
  seoTitle?: string;
  seoDescription?: string;
  isDemo: boolean;
  views: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  scheduledAt: string | null;
  /** Fecha en que ocurrió el hecho, si es anterior a la publicación (notas de archivo o recuentos). */
  eventDate?: string | null;
  /** Año en cuya selección "Lo más relevante del año" figura la nota. */
  highlightYear?: number | null;
  createdBy?: string | null;
}

export type DraftKind =
  | "articulo"
  | "breve"
  | "resumen_diario"
  | "titulares"
  | "analisis"
  | "guion_reel"
  | "historia_ig"
  | "carrusel"
  | "newsletter"
  | "caption_ig";

export interface ContentDraft {
  id: string;
  kind: DraftKind;
  articleId: string | null;
  title: string;
  content: string; // texto o JSON serializado
  sources: Source[];
  model: string | null;
  origin: string; // "n8n", "make", "api", "panel"
  externalId?: string | null;
  status: "pendiente" | "aprobado" | "rechazado";
  reviewNote?: string;
  reviewedBy?: string | null;
  reviewedAt?: string | null;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  active: boolean;
  passwordHash?: string; // solo en modo local
  createdAt: string;
}

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export interface Category {
  slug: string;
  name: string;
  group: "region" | "tema";
  description: string;
  order: number;
  active: boolean;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  logoText: string;
  logoUrl: string;
  colorBrand: string; // hex
  colorAlert: string; // hex
  colorInk: string; // hex
  contactEmail: string;
  social: {
    instagram: string;
    x: string;
    youtube: string;
    tiktok: string;
    whatsapp: string;
    telegram: string;
    facebook: string;
  };
  showDemoContent: boolean;
  adsEnabled: boolean;
  defaultHashtags: string[];
}

export interface Subscriber {
  id: string;
  email: string;
  createdAt: string;
  consent: boolean;
  source: string;
}

export interface ArticleQuery {
  status?: WorkflowStatus | WorkflowStatus[];
  category?: string;
  region?: string;
  country?: string;
  kind?: ArticleKind;
  q?: string;
  breaking?: boolean;
  featured?: boolean;
  from?: string;
  to?: string;
  limit?: number;
  offset?: number;
  includeDemo?: boolean;
  highlightYear?: number;
  sort?: "recent" | "views" | "updated";
}
