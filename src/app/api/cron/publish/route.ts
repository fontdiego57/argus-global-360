import { publishDueScheduled } from "@/lib/articles";

/** Llamado por Vercel Cron (vercel.json) o cualquier programador externo. */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return new Response("No autorizado", { status: 401 });
  const published = await publishDueScheduled();
  return Response.json({ published });
}
