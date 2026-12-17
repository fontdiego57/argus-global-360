import { z } from "zod";
import { handle, ok } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { repo } from "@/lib/db";
import { generateDraft } from "@/lib/ai";
import { DRAFT_KINDS } from "@/lib/schemas";
import { uid } from "@/lib/text";

export const POST = handle(async (req: Request) => {
  const user = await requireUser();
  const p = z.object({ kind: z.enum(DRAFT_KINDS), articleId: z.string().optional(), research: z.string().max(100_000).optional() }).parse(await req.json());
  const article = p.articleId ? await repo().getArticle(p.articleId) : null;
  const r = await generateDraft(p.kind, { article: article ?? undefined, research: p.research });
  const d = await repo().saveDraft({
    id: uid("drf"), kind: p.kind, articleId: article?.id ?? null, title: r.title || article?.title || "Borrador IA",
    content: r.content + (r.warnings.length ? `\n\n— Avisos del modelo —\n${r.warnings.map((w) => `• ${w}`).join("\n")}` : ""),
    sources: article?.sources ?? [], model: r.model, origin: `panel (${user.name})`, status: "pendiente", createdAt: new Date().toISOString(),
  });
  return ok(d, 201);
});
