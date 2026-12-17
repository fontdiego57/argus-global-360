import { getPublicArticle, publicPayload } from "@/lib/articles";

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const a = await getPublicArticle((await params).slug);
  if (!a) return Response.json({ error: "No encontrada" }, { status: 404 });
  return Response.json({ ...publicPayload(a), body: a.body, context: a.context, whyItMatters: a.whyItMatters, consequences: a.consequences, mexicoImpact: a.mexicoImpact, corrections: a.corrections });
}
