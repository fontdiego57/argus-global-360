import { z } from "zod";
import { handle, ok } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { repo } from "@/lib/db";
import { approveAI } from "@/lib/articles";
import { can } from "@/lib/workflow";

/** Aprobar o rechazar un borrador de IA. Aprobar NO publica. */
export const POST = handle(async (req: Request, { params }: { params: Promise<{ id: string }> }) => {
  const user = await requireUser(can.approveAI);
  const { action, note, content } = z.object({ action: z.enum(["aprobar", "rechazar"]), note: z.string().max(500).optional(), content: z.string().max(200_000).optional() }).parse(await req.json());
  const d = await repo().getDraft((await params).id);
  if (!d) return ok({ error: "No encontrado" }, 404);
  const next = { ...d, content: content ?? d.content, status: action === "aprobar" ? "aprobado" as const : "rechazado" as const, reviewNote: note, reviewedBy: user.name, reviewedAt: new Date().toISOString() };
  await repo().saveDraft(next);
  if (action === "aprobar" && d.articleId && ["articulo", "analisis", "breve"].includes(d.kind)) await approveAI(d.articleId, user);
  return ok(next);
});
