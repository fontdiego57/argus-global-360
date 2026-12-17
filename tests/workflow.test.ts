import { describe, expect, it } from "vitest";
import { validateTransition, isPublic } from "@/lib/workflow";
import type { Article } from "@/lib/types";

const base = (p: Partial<Article> = {}) => ({
  status: "verificacion" as const, sources: [{ id: "1", name: "Fuente", url: "https://example.org", type: "oficial" as const, verified: true }],
  aiGenerated: false, aiApprovedBy: null, scheduledAt: null, title: "T", summary: ["s"], body: "b", heroImage: null, category: "geopolitica", ...p,
});

describe("flujo editorial", () => {
  it("bloquea avanzar con fuentes sin verificar", () => {
    const r = validateTransition(base({ sources: [{ id: "1", name: "F", url: "https://x.org", type: "medio", verified: false }] }), "produccion", "editor");
    expect(r.ok).toBe(false);
    expect(r.errors.join()).toMatch(/sin verificar/);
  });
  it("exige al menos una fuente", () => {
    expect(validateTransition(base({ sources: [] }), "produccion", "editor").ok).toBe(false);
  });
  it("un reportero no puede publicar", () => {
    expect(validateTransition(base({ status: "pendiente" }), "publicada", "reportero").ok).toBe(false);
  });
  it("un reportero solo avanza un paso", () => {
    expect(validateTransition(base({ status: "redaccion" }), "produccion", "reportero").ok).toBe(false);
    expect(validateTransition(base({ status: "redaccion" }), "verificacion", "reportero").ok).toBe(true);
  });
  it("contenido de IA requiere aprobación humana para aprobarse", () => {
    expect(validateTransition(base({ status: "pendiente", aiGenerated: true }), "aprobada", "editor").ok).toBe(false);
    expect(validateTransition(base({ status: "pendiente", aiGenerated: true, aiApprovedBy: "Editora" }), "aprobada", "editor").ok).toBe(true);
  });
  it("programar exige fecha futura", () => {
    const now = new Date("2026-01-01T00:00:00Z");
    expect(validateTransition(base({ status: "aprobada", scheduledAt: "2025-12-31T00:00:00Z" }), "programada", "editor", now).ok).toBe(false);
    expect(validateTransition(base({ status: "aprobada", scheduledAt: "2026-01-02T00:00:00Z" }), "programada", "editor", now).ok).toBe(true);
  });
  it("retroceder siempre está permitido", () => {
    expect(validateTransition(base({ status: "publicada", sources: [] }), "redaccion", "editor").ok).toBe(true);
  });
  it("foto principal exige crédito y licencia", () => {
    const img = { id: "m", url: "/x.jpg", kind: "image" as const, alt: "a", credit: "", source: "s", license: "", isAIGenerated: false, createdAt: "" };
    expect(validateTransition(base({ status: "pendiente", heroImage: img }), "aprobada", "editor").ok).toBe(false);
  });
  it("las programadas se vuelven públicas al llegar su hora", () => {
    const now = new Date("2026-01-02T00:00:00Z");
    expect(isPublic({ status: "programada", publishedAt: null, scheduledAt: "2026-01-01T00:00:00Z" }, now)).toBe(true);
    expect(isPublic({ status: "programada", publishedAt: null, scheduledAt: "2026-01-03T00:00:00Z" }, now)).toBe(false);
    expect(isPublic({ status: "aprobada", publishedAt: null, scheduledAt: null }, now)).toBe(false);
  });
});
