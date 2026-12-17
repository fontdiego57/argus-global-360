import { handle, ok } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { repo } from "@/lib/db";
import { can } from "@/lib/workflow";

export const DELETE = handle(async (_: Request, { params }: { params: Promise<{ id: string }> }) => {
  await requireUser(can.deleteArticle);
  await repo().deleteMedia((await params).id);
  return ok({ ok: true });
});
