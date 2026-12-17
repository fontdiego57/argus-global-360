import { handle, ok, requireAutomationKey } from "@/lib/api";
import { ingestSchema } from "@/lib/schemas";
import { ingest } from "@/lib/ingest";
import { verifySignature } from "@/lib/webhooks";
import { AuthError } from "@/lib/auth";

/**
 * POST /api/v1/ingest — recibe investigaciones o contenidos generados
 * externamente (n8n, Make, scripts) y los convierte en borradores.
 * Nada se publica: todo queda pendiente de revisión editorial.
 */
export const POST = handle(async (req: Request) => {
  requireAutomationKey(req);
  const raw = await req.text();
  if (process.env.WEBHOOK_SIGNING_SECRET && !verifySignature(raw, req.headers.get("x-argus-signature"), process.env.WEBHOOK_SIGNING_SECRET))
    throw new AuthError(401, "Firma HMAC inválida o ausente.");
  const payload = ingestSchema.parse(JSON.parse(raw));
  const r = await ingest(payload);
  return ok({ status: r.duplicate ? "duplicado" : "recibido", draftId: r.draft.id, articleId: r.draft.articleId, reviewRequired: true }, r.duplicate ? 200 : 201);
});
