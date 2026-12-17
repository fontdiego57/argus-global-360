import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchRss, RSS_FEEDS } from "@/lib/radar/sources/rss";
import { CONFLICT_ZONES, circlePolygon } from "@/lib/radar/layers/conflicts";
import { BASES, CHOKEPOINTS, PORTS } from "@/lib/radar/layers/strategic";
import { SEA_ROUTES } from "@/lib/radar/layers/routes";
import { haversineKm } from "@/lib/radar/text";

afterEach(() => vi.unstubAllGlobals());

const NOW = Date.parse("2026-12-17T20:00:00Z");
const item = (title: string, link: string, date: string, desc = "") =>
  `<item><title>${title}</title><link>${link}</link><description>${desc}</description><guid isPermaLink="true">${link}</guid><pubDate>${date}</pubDate></item>`;

describe("RSS en español", () => {
  it("toma titulares de conflicto ubicables y descarta resúmenes, notas viejas y otros temas", async () => {
    const xml = `<rss><channel>${[
      item("La violencia creciente en el Nilo Azul de Sudán desplaza a miles de personas", "https://news.un.org/es/story/2026/12/1", "Mon, 14 Dec 2026 12:00:00 +0000", "Combates y desplazados.&amp;nbsp;"),
      item("Ucrania, agricultores, colonialismo… Las noticias del lunes", "https://news.un.org/es/story/2026/12/2", "Mon, 14 Dec 2026 12:00:00 +0000"),
      item("Ataque con drones en Gaza deja varios muertos", "https://news.un.org/es/story/2026/12/3", "Mon, 01 Nov 2026 12:00:00 +0000"),
      item("Nueva vacuna contra la gripe", "https://news.un.org/es/story/2026/12/4", "Tue, 15 Dec 2026 12:00:00 +0000"),
      item("<script>alert(1)</script>", "javascript:alert(1)", "Tue, 15 Dec 2026 12:00:00 +0000"),
    ].join("")}</channel></rss>`;
    vi.stubGlobal("fetch", async () => new Response(xml, { status: 200 }));
    const out = await fetchRss(RSS_FEEDS.onu, NOW);
    expect(out).toHaveLength(1);
    expect(out[0].countryIso).toBe("SD");
    expect(out[0].category).toBe("conflictos");
    expect(out[0].summary).not.toContain("&nbsp;");
    expect(out[0].sources[0].kind).toBe("oficial");
  });
});

describe("Capas de referencia", () => {
  it("las zonas tienen datos completos y el círculo respeta el radio", () => {
    const ids = new Set<string>();
    for (const z of CONFLICT_ZONES) {
      expect(ids.has(z.id)).toBe(false);
      ids.add(z.id);
      expect(z.parties.length).toBeGreaterThan(5);
      expect(z.countries.every((c) => /^[A-Z]{2}$/.test(c))).toBe(true);
      const ring = circlePolygon(z.lat, z.lon, z.radiusKm, 16);
      for (const [lon, lat] of ring) expect(Math.abs(haversineKm(lat, lon, z.lat, z.lon) - z.radiusKm)).toBeLessThan(z.radiusKm * 0.02 + 1);
    }
  });
  it("lugares y rutas tienen coordenadas válidas sin saltos absurdos", () => {
    for (const p of [...CHOKEPOINTS, ...BASES, ...PORTS]) {
      expect(Math.abs(p.lat)).toBeLessThanOrEqual(90);
      expect(Math.abs(p.lon)).toBeLessThanOrEqual(180);
      expect(p.note.length).toBeGreaterThan(10);
    }
    for (const r of SEA_ROUTES) {
      expect(r.coords.length).toBeGreaterThan(1);
      for (let i = 1; i < r.coords.length; i++) {
        const [a, b] = [r.coords[i - 1], r.coords[i]];
        expect(Math.abs(a[0] - b[0])).toBeLessThan(181); // las rutas que cruzan el antimeridiano van partidas
      }
    }
  });
});

import { detectEventType } from "@/lib/radar/classify";
describe("tipo de suceso", () => {
  it("reconoce tipos de seguridad y conflicto", () => {
    expect(detectEventType("Ataque con drones contra refinería en Riazán")?.id).toBe("drones");
    expect(detectEventType("Capturan en Culiacán a operador del Cártel de Sinaloa")?.id).toBe("captura");
    expect(detectEventType("Aseguran 300 kilos de fentanilo en Sonora")?.id).toBe("decomiso");
    expect(detectEventType("Balacera en Celaya deja tres muertos")?.id).toBe("enfrentamiento");
    expect(detectEventType("FGR abre investigación por lavado de dinero")?.id).toBe("investigacion");
    expect(detectEventType("Israel y Hamás acuerdan alto el fuego")?.security).toBe(false);
    expect(detectEventType("Banxico deja su tasa sin cambios")).toBeUndefined();
  });
});
describe("tipo de suceso: ataque genérico", () => {
  it("un ataque no se etiqueta como investigación", () => {
    expect(detectEventType("Dos cascos azules mueren en un ataque israelí contra una posición de la ONU; la ONU pide una investigación")?.id).toBe("ataque");
  });
});

import { CONFLICT_CONTEXT } from "@/lib/radar/layers/conflict-context";
import { CONFLICT_ZONES as ZONAS } from "@/lib/radar/layers/conflicts";
it("cada zona de conflicto tiene su explicación", () => {
  for (const z of ZONAS) {
    const c = CONFLICT_CONTEXT[z.id];
    expect(c, z.id).toBeTruthy();
    expect(c.resumen.length, z.id).toBeGreaterThan(80);
    expect(c.claves.length, z.id).toBeGreaterThanOrEqual(2);
  }
});
