import { handle, ok } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { repo } from "@/lib/db";
import { createArticle } from "@/lib/articles";
import { articleInputSchema } from "@/lib/schemas";
import type { WorkflowStatus } from "@/lib/types";

export const GET = handle(async (req: Request) => {
  await requireUser();
  const u = new URL(req.url);
  const status = u.searchParams.get("status") as WorkflowStatus | null;
  const r = await repo().listArticles({ status: status || undefined, q: u.searchParams.get("q") || undefined, sort: "updated", limit: 200 });
  return ok(r);
});

export const POST = handle(async (req: Request) => {
  const user = await requireUser();
  const input = articleInputSchema.parse(await req.json());
  const a = await createArticle(input, user);
  return ok(a, 201);
});
