/**
 * Integración preparada con Instagram Graph API (Meta).
 * Requisitos: cuenta profesional de Instagram vinculada a una página de
 * Facebook, app de Meta con permisos instagram_basic e
 * instagram_content_publish, y un token de acceso de larga duración.
 * La imagen debe estar en una URL pública (p. ej. /api/social/... de una nota publicada).
 */
import "server-only";

const GRAPH = "https://graph.facebook.com/v21.0";

export function instagramConfigured() {
  return !!(process.env.META_ACCESS_TOKEN && process.env.META_IG_USER_ID);
}

async function call(path: string, params: Record<string, string>) {
  const body = new URLSearchParams({ ...params, access_token: process.env.META_ACCESS_TOKEN! });
  const r = await fetch(`${GRAPH}/${path}`, { method: "POST", body, signal: AbortSignal.timeout(20000) });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error(j.error?.message || `Meta respondió ${r.status}`);
  return j;
}

/** Publica una imagen individual con descripción. Devuelve el id de la publicación. */
export async function publishImage(imageUrl: string, captionText: string, opts: { story?: boolean } = {}): Promise<string> {
  if (!instagramConfigured()) throw new Error("Instagram no está configurado (META_ACCESS_TOKEN y META_IG_USER_ID).");
  const ig = process.env.META_IG_USER_ID!;
  const container = await call(`${ig}/media`, opts.story ? { image_url: imageUrl, media_type: "STORIES" } : { image_url: imageUrl, caption: captionText });
  const pub = await call(`${ig}/media_publish`, { creation_id: container.id });
  return pub.id;
}

/** Publica un carrusel (2–10 imágenes). */
export async function publishCarousel(imageUrls: string[], captionText: string): Promise<string> {
  if (!instagramConfigured()) throw new Error("Instagram no está configurado.");
  const ig = process.env.META_IG_USER_ID!;
  const children: string[] = [];
  for (const url of imageUrls.slice(0, 10)) children.push((await call(`${ig}/media`, { image_url: url, is_carousel_item: "true" })).id);
  const container = await call(`${ig}/media`, { media_type: "CAROUSEL", children: children.join(","), caption: captionText });
  return (await call(`${ig}/media_publish`, { creation_id: container.id })).id;
}
