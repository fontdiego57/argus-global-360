import { ImageResponse } from "next/og";
import { repo } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import { carousel, SOCIAL_FORMATS, type SocialFormat } from "@/lib/social";
import { SocialCard, type Theme } from "@/components/SocialTemplate";
import { ogFonts } from "@/lib/ogFonts";
import { isPublic } from "@/lib/workflow";

export const runtime = "nodejs";

/**
 * GET /api/social/:id/:format?theme=brand|dark|light&slide=N&download=1
 * Formatos: story (1080×1920), post (1080×1350), slide (carrusel 1080×1350).
 * Notas no publicadas solo son accesibles con sesión del panel.
 */
export async function GET(req: Request, { params }: { params: Promise<{ id: string; format: string }> }) {
  const { id, format } = await params;
  if (!(format in SOCIAL_FORMATS)) return new Response("Formato no válido", { status: 400 });
  const a = (await repo().getArticle(id)) ?? (await repo().getArticleBySlug(id));
  if (!a) return new Response("No encontrado", { status: 404 });
  if (!isPublic(a) && !(await getSessionUser())) return new Response("No autorizado", { status: 401 });
  const url = new URL(req.url);
  const theme = (["brand", "dark", "light"].includes(url.searchParams.get("theme") || "") ? url.searchParams.get("theme") : "brand") as Theme;
  const s = await getSettings();
  const f = format as SocialFormat;
  const slides = carousel(a);
  const idx = Math.min(Math.max(0, Number(url.searchParams.get("slide")) || 0), slides.length - 1);
  const { w, h } = SOCIAL_FORMATS[f];
  const img = new ImageResponse(
    f === "slide"
      ? <SocialCard a={a} s={s} format={f} theme={theme} slide={slides[idx]} slideIndex={idx} slideCount={slides.length} />
      : <SocialCard a={a} s={s} format={f} theme={theme} />,
    { width: w, height: h, fonts: await ogFonts() },
  );
  const headers = new Headers(img.headers);
  headers.set("Cache-Control", isPublic(a) ? "public, max-age=300" : "private, no-store");
  if (url.searchParams.get("download")) headers.set("Content-Disposition", `attachment; filename="${a.slug}-${f}${f === "slide" ? `-${idx + 1}` : ""}.png"`);
  return new Response(img.body, { status: 200, headers });
}
