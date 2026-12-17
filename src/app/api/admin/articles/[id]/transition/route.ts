import { z } from "zod";
import { handle, ok } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { transitionArticle } from "@/lib/articles";
import { WORKFLOW_STATUSES } from "@/lib/types";
import { revalidatePath } from "next/cache";

export const POST = handle(async (req: Request, { params }: { params: Promise<{ id: string }> }) => {
  const user = await requireUser();
  const { to, note } = z.object({ to: z.enum(WORKFLOW_STATUSES), note: z.string().max(300).optional() }).parse(await req.json());
  const r = await transitionArticle((await params).id, to, user, note);
  if (!r.ok) return ok({ error: r.errors.join(" "), errors: r.errors }, 422);
  if (to === "publicada" || r.article.status === "publicada") {
    revalidatePath("/");
    revalidatePath(`/noticia/${r.article.slug}`);
  }
  return ok(r.article);
});
