// Diagnóstico público y sin secretos: de qué rama de GitHub lee el sitio las noticias diarias.
import { NextResponse } from "next/server";
import { newsStatus } from "@/lib/news-remote";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await newsStatus(), { headers: { "Cache-Control": "no-store" } });
}
