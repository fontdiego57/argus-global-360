import { describe, expect, it } from "vitest";
import { buildSeedArticles } from "@/data/seed";
import { filterArticles } from "@/lib/db/filter";

describe("notas reales sembradas", () => {
  const all = buildSeedArticles();
  it("no hay contenido demo y slugs/ids son únicos", () => {
    expect(all.every((a) => !a.isDemo)).toBe(true);
    expect(new Set(all.map((a) => a.slug)).size).toBe(all.length);
    expect(new Set(all.map((a) => a.id)).size).toBe(all.length);
  });
  it("cada nota cita al menos dos fuentes distintas", () => {
    for (const a of all) expect(new Set(a.sources.map((s) => s.url)).size, a.slug).toBeGreaterThanOrEqual(2);
  });
  it("ninguna foto es generada por IA y todas tienen crédito y licencia", () => {
    for (const a of all) if (a.heroImage) {
      expect(a.heroImage.isAIGenerated).toBe(false);
      expect(a.heroImage.credit && a.heroImage.license).toBeTruthy();
    }
  });
  it("la fecha del hecho nunca es posterior a la publicación", () => {
    for (const a of all) if (a.eventDate) expect(a.eventDate <= a.publishedAt!, a.slug).toBe(true);
  });
  it("filtra la selección anual y ordena por fecha del hecho", () => {
    const { items } = filterArticles(all, { highlightYear: 2026 });
    expect(items.length).toBeGreaterThanOrEqual(10);
    const dates = items.map((a) => a.eventDate || a.publishedAt || "");
    expect([...dates].sort().reverse()).toEqual(dates);
  });
});
