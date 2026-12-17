import { mediaStore } from "@/lib/db/blobs";

const TYPES: Record<string, string> = { jpg: "image/jpeg", png: "image/png", webp: "image/webp", avif: "image/avif", mp4: "video/mp4", webm: "video/webm" };

/** Sirve los archivos subidos desde el panel y guardados en Netlify Blobs. */
export async function GET(_req: Request, { params }: { params: Promise<{ key: string[] }> }) {
  const { key } = await params;
  const name = key.map(decodeURIComponent).join("/");
  const ext = name.split(".").pop()?.toLowerCase() || "";
  if (!/^[\w./-]+$/.test(name) || name.includes("..") || !TYPES[ext]) return new Response("No encontrado", { status: 404 });
  try {
    const r = await mediaStore().get(name);
    if (!r) return new Response("No encontrado", { status: 404 });
    return new Response(r.body, {
      headers: { "Content-Type": TYPES[ext], "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" },
    });
  } catch {
    return new Response("No disponible", { status: 503 });
  }
}
