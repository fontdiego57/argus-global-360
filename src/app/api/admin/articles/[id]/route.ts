import { z } from "zod";
import { handle, ok } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { repo } from "@/lib/db";
import { deleteArticle, updateArticle } from "@/lib/articles";
import { articleInputSchema } from "@/lib/schemas";

type C = { params: Promise<{ id: string }> };

export const GET = handle(async (_: Request, { params }: C) => {
  await requireUser();
  const a = await repo().getArticle((await params).id);
  return a ? ok(a) : ok({ error: "No encontrada" }, 404);
});

const putSchema = z.object({ article: articleInputSchema, note: z.string().max(300).optional(), publicCorrection: z.string().max(1000).optional() });

export const PUT = handle(async (req: Request, { params }: C) => {
  const user = await requireUser();
  const { article, note, publicCorrection } = putSchema.parse(await req.json());
  const { status: _ignored, ...patch } = article; // el estado solo cambia vía /transition
  const a = await updateArticle((await params).id, patch, user, { note, publicCorrection });
  return ok(a);
});

export const DELETE = handle(async (_: Request, { params }: C) => {
  const user = await requireUser();
  await deleteArticle((await params).id, user);
  return ok({ ok: true });
});
