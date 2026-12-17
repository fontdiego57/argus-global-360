// Datos públicos del Radar. Lee la "foto" guardada de fuentes externas y le suma las notas publicadas de Argus.
// Solo si la foto está vencida intenta actualizarla (con candado), y la CDN de Netlify sirve la misma respuesta
// a todos los visitantes durante 5 minutos: ningún visitante provoca consultas a terceros.
import { NextResponse } from "next/server";
import { readSnapshot, runIngest } from "@/lib/radar/ingest";
import { articlesToEvents } from "@/lib/radar/argusEvents";
import { publicQuery } from "@/lib/articles";
import type { RadarSnapshot } from "@/lib/radar/types";

export const dynamic = "force-dynamic";

const RANGES: Record<string, number> = { "24h": 1, "7d": 7, "30d": 30 };
const STALE_MS = 30 * 60_000;

export async function GET(req: Request) {
  const range = new URL(req.url).searchParams.get("range") ?? "7d";
  const days = RANGES[range] ?? 7;
  let snap: RadarSnapshot | null = null;
  try {
    snap = await readSnapshot();
    if (!snap || Date.now() - Date.parse(snap.generatedAt) > STALE_MS) {
      await runIngest();
      snap = (await readSnapshot()) ?? snap;
    }
  } catch (err) {
    console.error("[radar] lectura/actualización falló", err);
  }
  let argus: ReturnType<typeof articlesToEvents> = [];
  let argusError: string | undefined;
  try {
    argus = articlesToEvents((await publicQuery({ limit: 300 })).items);
  } catch (err) {
    argusError = err instanceof Error ? err.message : String(err);
  }
  const min = Date.now() - days * 86_400_000;
  const events = [...argus, ...(snap?.events ?? [])]
    .filter((e) => Date.parse(e.occurredAt) >= min)
    .sort((a, b) => Date.parse(b.occurredAt) - Date.parse(a.occurredAt));
  const now = new Date().toISOString();
  const body: RadarSnapshot & { range: string } = {
    version: 1,
    generatedAt: snap?.generatedAt ?? now,
    retentionDays: snap?.retentionDays ?? 30,
    range,
    events,
    sources: [
      { id: "argus", name: "Argus Global 360 (notas publicadas)", url: "/", ok: !argusError, count: argus.length, lastSuccess: argusError ? undefined : now, lastError: argusError },
      ...(snap?.sources ?? []),
    ],
  };
  if (!snap && !argus.length) {
    return NextResponse.json({ error: "Sin datos todavía" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
  return NextResponse.json(body, {
    headers: {
      "Cache-Control": "public, max-age=60",
      "Netlify-CDN-Cache-Control": "public, durable, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
