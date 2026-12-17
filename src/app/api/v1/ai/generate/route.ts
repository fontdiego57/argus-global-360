import { z } from "zod";
import { handle, ok, requireAutomationKey } from "@/lib/api";
import { DRAFT_KINDS } from "@/lib/schemas";
import { repo } from "@/lib/db";
import { generateDraft } from "@/lib/ai";
import { uid } from "@/lib/text";

const schema = z.object({ kind: z.enum(DRAFT_KINDS), articleId: z.string().optional(), research: z.string().max(100_000).optional() });

/** Genera un borrador con el proveedor de IA configurado y lo deja en la cola de revisión. */
export const POST = handle(async (req: Request) => {
  requireAutomationKey(req);
  const p = schema.parse(await req.json());
  const article = p.articleId ? await repo().getArticle(p.articleId) : null;
  const r = await generateDraft(p.kind, { article: article ?? undefined, research: p.research });
  const draft = await repo().saveDraft({
    id: uid("drf"), kind: p.kind, articleId: article?.id ?? null, title: r.title || article?.title || "Borrador IA",
    content: r.content + (r.warnings.length ? `\n\n— Avisos del modelo —\n${r.warnings.map((w) => `• ${w}`).join("\n")}` : ""),
    sources: article?.sources ?? [], model: r.model, origin: "api", status: "pendiente", createdAt: new Date().toISOString(),
  });
  return ok({ draftId: draft.id, status: "pendiente", reviewRequired: true }, 201);
});
