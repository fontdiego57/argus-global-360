import fs from "node:fs/promises";
import path from "node:path";
import { handle, ok } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { repo } from "@/lib/db";
import { isNetlifyBlobs, isSupabase } from "@/lib/env";
import { slugify, uid } from "@/lib/text";
import type { MediaAsset } from "@/lib/types";

const MAX = 25 * 1024 * 1024;
const BLOB_MAX = 4 * 1024 * 1024; // límite práctico del cuerpo de una función en Netlify
const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif", "video/mp4": "mp4", "video/webm": "webm" };

export const GET = handle(async () => {
  await requireUser();
  return ok(await repo().listMedia());
});

/** Subida con metadatos obligatorios de autoría, procedencia y licencia. */
export const POST = handle(async (req: Request) => {
  const user = await requireUser();
  const fd = await req.formData();
  const file = fd.get("file");
  const meta = {
    alt: String(fd.get("alt") || "").trim(), caption: String(fd.get("caption") || "").trim(), credit: String(fd.get("credit") || "").trim(),
    source: String(fd.get("source") || "").trim(), sourceUrl: String(fd.get("sourceUrl") || "").trim(), license: String(fd.get("license") || "").trim(),
    isAIGenerated: fd.get("isAIGenerated") === "true", externalUrl: String(fd.get("url") || "").trim(),
  };
  if (!meta.alt || !meta.credit || !meta.license || !meta.source) throw new Error("Texto alternativo, autoría, procedencia y licencia son obligatorios.");

  let url = meta.externalUrl;
  let kind: MediaAsset["kind"] = /\.(mp4|webm)(\?|$)/i.test(url) || /youtu|vimeo/.test(url) ? "video" : "image";
  if (file instanceof File && file.size > 0) {
    const ext = TYPES[file.type];
    if (!ext) throw new Error("Formato no permitido (JPG, PNG, WebP, AVIF, MP4, WebM).");
    if (file.size > MAX) throw new Error("Archivo demasiado grande (máx. 25 MB).");
    kind = file.type.startsWith("video") ? "video" : "image";
    const name = `${new Date().toISOString().slice(0, 7)}/${slugify(file.name.replace(/\.[^.]+$/, "")) || "archivo"}-${uid().slice(0, 8)}.${ext}`;
    const buf = Buffer.from(await file.arrayBuffer());
    if (isSupabase()) {
      const { adminClient } = await import("@/lib/db/supabase");
      const { error } = await adminClient().storage.from("media").upload(name, buf, { contentType: file.type, upsert: false });
      if (error) throw new Error(error.message);
      url = adminClient().storage.from("media").getPublicUrl(name).data.publicUrl;
    } else if (isNetlifyBlobs()) {
      if (buf.length > BLOB_MAX) throw new Error("En Netlify el máximo por archivo es 4 MB. Comprime la imagen o enlaza el video por URL.");
      const { mediaStore } = await import("@/lib/db/blobs");
      await mediaStore().set(name, new Uint8Array(buf), { contentType: file.type });
      url = `/media/${name}`;
    } else {
      const dest = path.join(process.cwd(), "public", "uploads", name);
      await fs.mkdir(path.dirname(dest), { recursive: true });
      await fs.writeFile(dest, buf);
      url = `/uploads/${name}`;
    }
  }
  if (!url) throw new Error("Sube un archivo o indica una URL.");
  const m: MediaAsset = {
    id: uid("med"), url, kind, alt: meta.alt, caption: meta.caption, credit: meta.credit, source: meta.source, sourceUrl: meta.sourceUrl || undefined,
    license: meta.license, isAIGenerated: meta.isAIGenerated, createdAt: new Date().toISOString(), uploadedBy: user.name,
  };
  return ok(await repo().saveMedia(m), 201);
});
