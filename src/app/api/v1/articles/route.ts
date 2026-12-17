import { publicPayload, publicQuery } from "@/lib/articles";

/** API pública de solo lectura: notas publicadas (para apps, n8n, etc.). */
export async function GET(req: Request) {
  const u = new URL(req.url);
  const limit = Math.min(Number(u.searchParams.get("limit")) || 20, 100);
  const { items, total } = await publicQuery({
    category: u.searchParams.get("category") || undefined, country: u.searchParams.get("country") || undefined,
    q: u.searchParams.get("q") || undefined, from: u.searchParams.get("from") || undefined, limit,
    offset: Number(u.searchParams.get("offset")) || 0,
  });
  return Response.json({ total, items: items.map(publicPayload) }, { headers: { "Cache-Control": "public, s-maxage=60" } });
}
