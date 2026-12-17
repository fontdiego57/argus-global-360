/**
 * Servicio editorial: única puerta para crear, editar, cambiar de estado y
 * publicar notas. Aplica permisos por rol, registra historial y emite webhooks.
 */
import "server-only";
import { repo } from "./db";
import type { Article, ArticleQuery, Revision, SessionUser, WorkflowStatus } from "./types";
import { can, isPublic, STATUS_LABEL, validateTransition } from "./workflow";
import { slugify, uid } from "./text";
import { emitEvent } from "./webhooks";
import { getSettings } from "./settings";

export function blankArticle(user?: SessionUser | null): Article {
  const now = new Date().toISOString();
  return {
    id: uid("art"), slug: "", kind: "noticia", title: "", subtitle: "", summary: [], body: "", context: "", whyItMatters: "",
    consequences: "", mexicoImpact: "", category: "geopolitica", regions: [], countries: [], tags: [],
    authorName: user?.name || "Redacción", authorRole: "Equipo editorial", status: "detectada", breaking: false, featured: false,
    developing: false, heroImage: null, gallery: [], videos: [], sources: [], mapEvent: null, corrections: [], aiGenerated: false,
    isDemo: false, views: 0, createdAt: now, updatedAt: now, publishedAt: null, scheduledAt: null, createdBy: user?.id ?? null,
  };
}

const TRACKED: (keyof Article)[] = [
  "title", "subtitle", "summary", "body", "context", "whyItMatters", "consequences", "mexicoImpact", "category", "regions",
  "countries", "tags", "authorName", "breaking", "featured", "developing", "heroImage", "gallery", "videos", "sources", "mapEvent",
  "scheduledAt", "seoTitle", "seoDescription", "kind", "slug",
];

export function diffFields(a: Partial<Article>, b: Partial<Article>): string[] {
  return TRACKED.filter((k) => JSON.stringify(a[k] ?? null) !== JSON.stringify(b[k] ?? null)) as string[];
}

async function record(a: Article, user: SessionUser, note: string, changed: string[]) {
  const r: Revision = { id: uid("rev"), at: new Date().toISOString(), by: user.name, note, changedFields: changed, status: a.status, snapshot: a };
  await repo().addRevision(a.id, r);
}

/** Campos que el editor puede enviar; el resto lo controla el servidor. */
const EDITABLE = new Set<keyof Article>([...TRACKED]);

export async function createArticle(input: Partial<Article>, user: SessionUser, opts: { aiGenerated?: boolean; aiModel?: string | null } = {}) {
  const a = { ...blankArticle(user) };
  for (const [k, v] of Object.entries(input)) if (EDITABLE.has(k as keyof Article)) (a as unknown as Record<string, unknown>)[k] = v;
  a.slug = slugify(input.slug || input.title || a.id);
  a.aiGenerated = !!opts.aiGenerated;
  a.aiModel = opts.aiModel ?? null;
  a.status = input.status && ["detectada", "investigacion", "redaccion"].includes(input.status) ? input.status : "detectada";
  const saved = await repo().saveArticle(await uniqueSlug(a));
  await record(saved, user, opts.aiGenerated ? `Borrador recibido de IA (${opts.aiModel || "modelo externo"})` : "Nota creada", ["*"]);
  return saved;
}

async function uniqueSlug(a: Article): Promise<Article> {
  let slug = a.slug || slugify(a.title) || a.id;
  for (let i = 2; ; i++) {
    const other = await repo().getArticleBySlug(slug);
    if (!other || other.id === a.id) return { ...a, slug };
    slug = `${a.slug}-${i}`;
  }
}

export async function updateArticle(id: string, patch: Partial<Article>, user: SessionUser, opts: { note?: string; publicCorrection?: string } = {}) {
  const r = repo();
  const cur = await r.getArticle(id);
  if (!cur) throw new Error("Nota no encontrada.");
  if (!can.editAny(user.role) && cur.createdBy !== user.id) throw new Error("Solo puedes editar tus propias notas.");
  if (!can.publish(user.role) && ["aprobada", "programada", "publicada"].includes(cur.status))
    throw new Error("Las notas aprobadas o publicadas solo pueden editarlas editores.");
  const next: Article = { ...cur };
  for (const [k, v] of Object.entries(patch)) if (EDITABLE.has(k as keyof Article)) (next as unknown as Record<string, unknown>)[k] = v;
  if (patch.slug !== undefined) next.slug = slugify(patch.slug || next.title);
  const changed = diffFields(cur, next);
  if (!changed.length && !opts.publicCorrection) return cur;
  // Solo editores pueden marcar fuentes como verificadas; registra quién y cuándo.
  const prevById = new Map(cur.sources.map((s) => [s.id, s]));
  next.sources = next.sources.map((s) => {
    const prev = prevById.get(s.id);
    const changedSrc = !prev || prev.url !== s.url || prev.name !== s.name;
    if (!s.verified) return { ...s, verifiedBy: null, verifiedAt: null };
    if (!can.publish(user.role) && (changedSrc || !prev?.verified)) return { ...s, verified: false, verifiedBy: null, verifiedAt: null };
    if (!prev?.verified || changedSrc) return { ...s, verifiedBy: user.name, verifiedAt: new Date().toISOString() };
    return s;
  });
  next.updatedAt = new Date().toISOString();
  if (opts.publicCorrection?.trim()) next.corrections = [...cur.corrections, { at: next.updatedAt, text: opts.publicCorrection.trim() }];
  const saved = await r.saveArticle(await uniqueSlug(next));
  await record(saved, user, opts.publicCorrection ? `Corrección pública: ${opts.publicCorrection}` : opts.note || "Edición", changed);
  if (isPublic(saved)) void emitEvent(opts.publicCorrection ? "article.corrected" : "article.updated", publicPayload(saved));
  return saved;
}

export async function transitionArticle(id: string, to: WorkflowStatus, user: SessionUser, note = "") {
  const r = repo();
  const cur = await r.getArticle(id);
  if (!cur) throw new Error("Nota no encontrada.");
  if (!can.editAny(user.role) && cur.createdBy !== user.id) throw new Error("Solo puedes mover tus propias notas.");
  const v = validateTransition(cur, to, user.role);
  if (!v.ok) return { ok: false as const, errors: v.errors };
  const now = new Date().toISOString();
  const next: Article = { ...cur, status: to, updatedAt: now };
  if (to === "publicada" && !cur.publishedAt) next.publishedAt = now;
  if (to === "programada") next.publishedAt = cur.scheduledAt;
  if (to !== "publicada" && to !== "programada" && cur.status === "publicada") next.publishedAt = cur.publishedAt; // se conserva para el historial
  await r.saveArticle(next);
  await record(next, user, `Estado: ${STATUS_LABEL[cur.status]} → ${STATUS_LABEL[to]}${note ? ` · ${note}` : ""}`, ["status"]);
  if (to === "publicada") void emitEvent("article.published", publicPayload(next));
  return { ok: true as const, article: next };
}

export async function approveAI(id: string, user: SessionUser) {
  if (!can.approveAI(user.role)) throw new Error("Solo editores pueden aprobar contenido generado con IA.");
  const cur = await repo().getArticle(id);
  if (!cur) throw new Error("Nota no encontrada.");
  const next = { ...cur, aiApprovedBy: user.name, aiApprovedAt: new Date().toISOString() };
  await repo().saveArticle(next);
  await record(next, user, "Contenido de IA revisado y aprobado por un editor humano", ["aiApprovedBy"]);
  return next;
}

export async function setFlags(id: string, flags: { breaking?: boolean; featured?: boolean }, user: SessionUser) {
  if (!can.publish(user.role)) throw new Error("Solo editores pueden marcar última hora o destacadas.");
  return updateArticle(id, flags, user, { note: "Cambio de portada" });
}

export async function deleteArticle(id: string, user: SessionUser) {
  if (!can.deleteArticle(user.role)) throw new Error("No tienes permiso para eliminar notas.");
  await repo().deleteArticle(id);
}

/** Publica las notas programadas cuya hora ya llegó (también vía cron). */
export async function publishDueScheduled(now = new Date()) {
  const { items } = await repo().listArticles({ status: "programada" });
  const due = items.filter((a) => a.scheduledAt && new Date(a.scheduledAt) <= now);
  for (const a of due) {
    const next = { ...a, status: "publicada" as const, publishedAt: a.scheduledAt, updatedAt: now.toISOString() };
    await repo().saveArticle(next);
    await repo().addRevision(a.id, { id: uid("rev"), at: now.toISOString(), by: "Sistema", note: "Publicación programada", changedFields: ["status"], status: "publicada", snapshot: next });
    void emitEvent("article.published", publicPayload(next));
  }
  return due.length;
}

// ---------- Lectura pública ----------
export async function publicQuery(q: ArticleQuery = {}) {
  const s = await getSettings();
  return repo().listArticles({ ...q, status: "publicada", includeDemo: s.showDemoContent });
}

export async function getPublicArticle(slug: string): Promise<Article | null> {
  const a = await repo().getArticleBySlug(slug);
  if (!a || !isPublic(a)) return null;
  if (a.isDemo && !(await getSettings()).showDemoContent) return null;
  return a;
}

export async function mostRead(limit = 5, days = 7): Promise<{ items: Article[]; real: boolean }> {
  const since = new Date(Date.now() - days * 86400_000).toISOString();
  const rows = await repo().viewsSince(since);
  const total = rows.reduce((s, r) => s + r.views, 0);
  if (total < 20) return { items: [], real: false }; // datos insuficientes: no simular
  const { items: pub } = await publicQuery({});
  const byId = new Map(pub.map((a) => [a.id, a]));
  return { items: rows.map((r) => byId.get(r.articleId)).filter(Boolean).slice(0, limit) as Article[], real: true };
}

export function publicPayload(a: Article) {
  return {
    id: a.id, slug: a.slug, url: `${process.env.NEXT_PUBLIC_SITE_URL || ""}/noticia/${a.slug}`, title: a.title, subtitle: a.subtitle,
    summary: a.summary, category: a.category, regions: a.regions, countries: a.countries, tags: a.tags, breaking: a.breaking,
    developing: a.developing, kind: a.kind, author: a.authorName, publishedAt: a.publishedAt, updatedAt: a.updatedAt,
    heroImage: a.heroImage ? { url: a.heroImage.url, alt: a.heroImage.alt, credit: a.heroImage.credit, license: a.heroImage.license } : null,
    sources: a.sources.map((s) => ({ name: s.name, url: s.url, type: s.type })), isDemo: a.isDemo,
  };
}
