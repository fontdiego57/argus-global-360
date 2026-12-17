/**
 * Firma HMAC-SHA256 para webhooks entrantes y salientes.
 * Cabecera: X-Argus-Signature: t=<unix>,v1=<hex(hmac(secret, `${t}.${body}`))>
 */
import { createHmac, timingSafeEqual } from "node:crypto";

export function signPayload(body: string, secret: string, t = Math.floor(Date.now() / 1000)): string {
  const v1 = createHmac("sha256", secret).update(`${t}.${body}`).digest("hex");
  return `t=${t},v1=${v1}`;
}

export function verifySignature(body: string, header: string | null, secret: string, toleranceSec = 300, now = Date.now()): boolean {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = Number(parts.t);
  if (!t || !parts.v1 || Math.abs(now / 1000 - t) > toleranceSec) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(`${t}.${body}`).digest("hex"));
  const got = Buffer.from(parts.v1);
  return expected.length === got.length && timingSafeEqual(expected, got);
}

export type OutgoingEvent = "article.published" | "article.updated" | "article.corrected" | "draft.created";

/** Envía un evento a OUTGOING_WEBHOOK_URL (n8n, Make…). No bloquea ni lanza. */
export async function emitEvent(event: OutgoingEvent, data: unknown): Promise<"sent" | "skipped" | "failed"> {
  const url = process.env.OUTGOING_WEBHOOK_URL;
  if (!url) return "skipped";
  const body = JSON.stringify({ event, sentAt: new Date().toISOString(), data });
  const headers: Record<string, string> = { "Content-Type": "application/json", "User-Agent": "ArgusGlobal360-Webhooks/1.0" };
  if (process.env.WEBHOOK_SIGNING_SECRET) headers["X-Argus-Signature"] = signPayload(body, process.env.WEBHOOK_SIGNING_SECRET);
  try {
    const r = await fetch(url, { method: "POST", headers, body, signal: AbortSignal.timeout(8000) });
    return r.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
