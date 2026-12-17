import "server-only";
import type { ContentDraft, SessionUser } from "./types";
import type { IngestPayload } from "./schemas";
import { repo } from "./db";
import { createArticle } from "./articles";
import { uid } from "./text";
import { emitEvent } from "./webhooks";

const SYSTEM_USER: SessionUser = { id: "system", email: "automatizacion@local", name: "Automatización (IA)", role: "colaborador" };

/**
 * Convierte una investigación externa en un borrador:
 *  - kind "articulo" | "analisis" | "breve" => nota en estado «Redacción», marcada como IA, fuentes SIN verificar.
 *  - el resto => ContentDraft en la cola de revisión.
 * Idempotente por externalId.
 */
export async function ingest(p: IngestPayload) {
  if (p.externalId) {
    const prev = await repo().findDraftByExternalId(p.externalId);
    if (prev) return { duplicate: true as const, draft: prev };
  }
  const sources = p.sources.map((s) => ({ ...s, id: uid("src"), verified: false, verifiedBy: null, verifiedAt: null }));
  let articleId = p.articleId ?? null;

  if (p.kind === "articulo" || p.kind === "analisis" || p.kind === "breve") {
    const art = await createArticle(
      {
        title: p.title, subtitle: p.subtitle || "", summary: p.summary || [], body: p.content, context: p.context || "",
        whyItMatters: p.whyItMatters || "", consequences: p.consequences || "", mexicoImpact: p.mexicoImpact || "",
        category: p.category || "geopolitica", regions: p.regions || [], countries: p.countries || [], tags: p.tags || [],
        kind: p.kind === "articulo" ? "noticia" : p.kind, sources, status: "redaccion", authorName: "Redacción",
      },
      SYSTEM_USER,
      { aiGenerated: true, aiModel: p.model || null },
    );
    articleId = art.id;
  }

  const draft: ContentDraft = {
    id: uid("drf"), kind: p.kind, articleId, title: p.title, content: p.content, sources, model: p.model || null,
    origin: p.origin, externalId: p.externalId ?? null, status: "pendiente", createdAt: new Date().toISOString(),
  };
  await repo().saveDraft(draft);
  void emitEvent("draft.created", { id: draft.id, kind: draft.kind, articleId, title: draft.title });
  return { duplicate: false as const, draft };
}
