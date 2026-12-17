import { z } from "zod";
import { handle, ok } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { repo } from "@/lib/db";
import { can, isPublic } from "@/lib/workflow";
import { instagramConfigured, publishCarousel, publishImage } from "@/lib/instagram";
import { carousel } from "@/lib/social";
import { SITE_URL } from "@/config/site";

/** Publica en Instagram SOLO por acción explícita de un editor y solo notas ya publicadas. */
export const POST = handle(async (req: Request) => {
  await requireUser(can.publish);
  if (!instagramConfigured()) return ok({ error: "Instagram no está configurado. Defina META_ACCESS_TOKEN y META_IG_USER_ID." }, 412);
  const p = z.object({ articleId: z.string(), type: z.enum(["post", "story", "carousel"]), caption: z.string().max(2200), theme: z.enum(["brand", "dark", "light"]).default("brand") }).parse(await req.json());
  const a = await repo().getArticle(p.articleId);
  if (!a || !isPublic(a)) throw new Error("Solo se pueden enviar a Instagram notas ya publicadas.");
  if (a.isDemo) throw new Error("No se publica contenido de demostración en redes sociales.");
  const base = `${SITE_URL}/api/social/${a.id}`;
  const id =
    p.type === "carousel"
      ? await publishCarousel(carousel(a).map((_, i) => `${base}/slide?slide=${i}&theme=${p.theme}`), p.caption)
      : await publishImage(`${base}/${p.type}?theme=${p.theme}`, p.caption, { story: p.type === "story" });
  return ok({ ok: true, mediaId: id });
});
