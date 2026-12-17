import { repo } from "@/lib/db";
import { isPublic } from "@/lib/workflow";

const recent = new Map<string, number>(); // limitador simple por IP+nota (mejor esfuerzo)

export async function POST(req: Request) {
  const { id } = await req.json().catch(() => ({ id: null }));
  if (typeof id !== "string" || id.length > 120) return new Response(null, { status: 400 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
  const key = `${ip}:${id}`;
  const now = Date.now();
  if ((recent.get(key) || 0) > now - 30 * 60_000) return new Response(null, { status: 204 });
  recent.set(key, now);
  if (recent.size > 50_000) recent.clear();
  const a = await repo().getArticle(id);
  if (!a || !isPublic(a)) return new Response(null, { status: 404 });
  await repo().incrementViews(id);
  return new Response(null, { status: 204 });
}
