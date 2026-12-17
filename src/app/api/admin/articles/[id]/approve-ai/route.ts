import { handle, ok } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { approveAI } from "@/lib/articles";

export const POST = handle(async (_: Request, { params }: { params: Promise<{ id: string }> }) => {
  const user = await requireUser();
  return ok(await approveAI((await params).id, user));
});
