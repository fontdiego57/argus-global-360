import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { seedsFromJson, DAY_FILE } from "@/data/daily/json";
import { buildSeedArticles } from "@/data/seed";
import { daysToFetch } from "@/lib/news-remote";

const DIR = path.resolve(__dirname, "../content/noticias");
const files = fs.readdirSync(DIR).filter((f) => DAY_FILE.test(f)).sort();
const allDays = new Map(files.map((f) => [f.slice(0, 10), JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"))]));

describe("noticias como datos (content/noticias/*.json)", () => {
  it("todos los archivos son válidos y ninguna nota se descarta", () => {
    for (const [day, raw] of allDays) {
      const seeds = seedsFromJson(raw, day);
      expect(seeds.length, day).toBeGreaterThan(0);
      seeds.forEach((s, i) => expect(s, `${day} nota ${i + 1}`).not.toBeNull());
    }
  });
  it("con todos los días: slugs e ids únicos, 2+ fuentes distintas y fecha del hecho ≤ publicación", () => {
    const all = buildSeedArticles(allDays);
    expect(new Set(all.map((a) => a.slug)).size).toBe(all.length);
    expect(new Set(all.map((a) => a.id)).size).toBe(all.length);
    for (const a of all) {
      expect(new Set(a.sources.map((s) => s.url)).size, a.slug).toBeGreaterThanOrEqual(2);
      if (a.eventDate) expect(a.eventDate <= a.publishedAt!, a.slug).toBe(true);
    }
  });
  it("los ids no cambian respecto al formato anterior", () => {
    const ids = buildSeedArticles(allDays).filter((a) => a.id.startsWith("n-dia-20261217")).map((a) => a.id);
    expect(ids[0]).toBe("n-dia-20261217-01");
  });
  it("una nota inválida se descarta sin mover el id de las siguientes", () => {
    const raw = JSON.parse(JSON.stringify(allDays.get("2026-12-17")));
    raw[0].category = "inventada";
    vi.spyOn(console, "error").mockImplementation(() => {});
    const seeds = seedsFromJson(raw, "2026-12-17");
    expect(seeds[0]).toBeNull();
    const ids = buildSeedArticles(new Map([["2026-12-17", raw]])).filter((a) => a.id.startsWith("n-dia-")).map((a) => a.id);
    expect(ids[0]).toBe("n-dia-20261217-02");
  });
  it("las fotos solo salen de la lista verificada y los enlaces deben ser http(s)", () => {
    const raw = [{ ...allDays.get("2026-12-17")[0], heroImage: { foto: "no-existe", pie: "x" }, sources: [{ name: "a", url: "javascript:alert(1)" }, { name: "b", url: "https://b.example/n" }] }];
    const [s] = seedsFromJson(raw, "2099-01-01");
    expect(s?.heroImage).toBeUndefined();
    expect(s?.sources.map((x) => x.url)).toEqual(["https://b.example/n"]);
  });
});

describe("lectura desde GitHub", () => {
  afterEach(() => vi.unstubAllEnvs());
  it("consulta los últimos días y los posteriores al respaldo, con tope", () => {
    const now = new Date("2026-12-20T18:00:00Z");
    const d = daysToFetch(["2026-12-17"], now);
    expect(d[0]).toBe("2026-12-13");
    expect(d[d.length - 1]).toBe("2026-12-20");
    expect(daysToFetch(["2025-01-01"], now).length).toBeLessThanOrEqual(46);
  });
  it("usa GitHub cuando está habilitado y cae al respaldo si falla", async () => {
    vi.stubEnv("ARGUS_NEWS_REMOTE", "1");
    vi.stubEnv("ARGUS_GITHUB_TOKEN", "prueba");
    const extra = [{ ...allDays.get("2026-12-17")[0], slug: "nota-de-prueba-remota", at: new Date().toISOString() }];
    const today = new Date().toISOString().slice(0, 10);
    const calls: { url: string; auth?: string }[] = [];
    vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
      calls.push({ url, auth: (init.headers as Record<string, string>).Authorization });
      if (url.endsWith(`${today}.json`)) return new Response(JSON.stringify(extra), { status: 200, headers: { etag: "x" } });
      return new Response("no", { status: 404 });
    });
    vi.resetModules();
    const { currentNewsDays } = await import("@/lib/news-remote");
    const days = await currentNewsDays();
    expect(calls.every((c) => c.auth === "Bearer prueba" && c.url.startsWith("https://raw.githubusercontent.com/fontdiego57/argus-global-360/main/content/noticias/"))).toBe(true);
    expect(buildSeedArticles(days).some((a) => a.slug === "nota-de-prueba-remota")).toBe(true);
    expect(days.has("2026-12-17")).toBe(true);
    vi.unstubAllGlobals();
  });
});
