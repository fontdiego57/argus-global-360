import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { signSession, verifySession } from "@/lib/auth/session";
import { signPayload, verifySignature } from "@/lib/webhooks";
import { ingestSchema } from "@/lib/schemas";
import { sanitizeSettings, DEFAULT_SETTINGS } from "@/lib/settings";

describe("seguridad", () => {
  it("hash de contraseñas con scrypt", () => {
    const h = hashPassword("una-clave-segura");
    expect(h.startsWith("scrypt$")).toBe(true);
    expect(verifyPassword("una-clave-segura", h)).toBe(true);
    expect(verifyPassword("otra", h)).toBe(false);
  });
  it("sesiones firmadas rechazan manipulación", async () => {
    const t = await signSession({ sub: "u1", email: "a@b.mx", name: "A", role: "editor" });
    expect((await verifySession(t))?.role).toBe("editor");
    const [h, p, s] = t.split(".");
    const forged = Buffer.from(JSON.stringify({ ...JSON.parse(Buffer.from(p, "base64url").toString()), role: "admin" })).toString("base64url");
    expect(await verifySession(`${h}.${forged}.${s}`)).toBeNull();
  });
  it("firma HMAC de webhooks", () => {
    const body = JSON.stringify({ a: 1 });
    const sig = signPayload(body, "secreto");
    expect(verifySignature(body, sig, "secreto")).toBe(true);
    expect(verifySignature(body + " ", sig, "secreto")).toBe(false);
    expect(verifySignature(body, sig, "otro")).toBe(false);
    const old = signPayload(body, "secreto", Math.floor(Date.now() / 1000) - 3600);
    expect(verifySignature(body, old, "secreto")).toBe(false);
  });
  it("la ingesta exige fuentes verificables", () => {
    const base = { kind: "articulo", title: "T", content: "C" };
    expect(ingestSchema.safeParse({ ...base, sources: [] }).success).toBe(false);
    expect(ingestSchema.safeParse({ ...base, sources: [{ name: "X", url: "no-es-url" }] }).success).toBe(false);
    expect(ingestSchema.safeParse({ ...base, sources: [{ name: "X", url: "https://x.org" }] }).success).toBe(true);
  });
  it("la configuración rechaza colores y URLs inválidas", () => {
    const s = sanitizeSettings({ colorBrand: "red;}", logoUrl: "javascript:alert(1)", siteName: "Nuevo" }, DEFAULT_SETTINGS);
    expect(s.colorBrand).toBe(DEFAULT_SETTINGS.colorBrand);
    expect(s.logoUrl).toBe(DEFAULT_SETTINGS.logoUrl);
    expect(s.siteName).toBe("Nuevo");
  });
});
