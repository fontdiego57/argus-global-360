import { describe, expect, it, vi, afterEach } from "vitest";
import { geocodeText } from "@/lib/radar/geo/geocode";
import { classifyText } from "@/lib/radar/classify";
import { fetchUsgs } from "@/lib/radar/sources/usgs";
import { fetchGdacs } from "@/lib/radar/sources/gdacs";
import { fetchGdelt, GDELT_QUERIES } from "@/lib/radar/sources/gdelt";
import { buildView } from "@/lib/radar/ingest";
import { plainText, safeUrl } from "@/lib/radar/text";
import { articlesToEvents } from "@/lib/radar/argusEvents";
import type { Article } from "@/lib/types";

afterEach(() => vi.unstubAllGlobals());

function stubFetch(map: Record<string, string>) {
  vi.stubGlobal("fetch", async (u: string) => {
    const body = map[new URL(u).hostname];
    return body ? new Response(body, { status: 200 }) : new Response("no", { status: 404 });
  });
}

describe("geocodificación local", () => {
  it("prefiere la ciudad sobre el país mencionado antes", () => {
    expect(geocodeText("Rusia lanza ataque con drones contra Kiev")?.place).toBe("Kyiv, Ucrania");
  });
  it("identifica entidades federativas", () => {
    const g = geocodeText("Huracán amenaza Baja California Sur");
    expect(g?.mxState).toBe("MX-BCS");
    expect(g?.precision).toBe("estado");
  });
  it("no confunde palabras comunes con ciudades", () => {
    expect(geocodeText("Bitcoin cae por la fortaleza del dólar")).toBeNull();
  });
});

describe("clasificación", () => {
  it("sismo en México es desastre, no seguridad", () => {
    expect(classifyText("Sismo de magnitud 5.8 sacude Oaxaca", { countryIso: "MX" }).category).toBe("desastres");
  });
  it("cese al fuego es estabilización", () => {
    expect(classifyText("Israel and Hamas agree to ceasefire in Gaza").severity).toBe("estabilizacion");
  });
});

describe("saneamiento", () => {
  it("quita HTML y rechaza URL no http", () => {
    expect(plainText("<b>Hola</b> &amp; <script>x</script>adiós")).toBe("Hola & adiós");
    expect(safeUrl("javascript:alert(1)")).toBeNull();
  });
});

describe("fuentes y fusión", () => {
  it("USGS + GDACS del mismo sismo se fusionan y GDELT agrupa titulares iguales", async () => {
    const t = Date.now();
    stubFetch({
      "earthquake.usgs.gov": JSON.stringify({ features: [{ id: "us1", properties: { mag: 6.1, place: "45 km SW of Pinotepa Nacional, Mexico", time: t - 3.6e6, updated: t, url: "https://earthquake.usgs.gov/x", alert: "yellow", status: "reviewed", tsunami: 0, magType: "mww" }, geometry: { coordinates: [-98.4, 16.1, 20] } }] }),
      "www.gdacs.org": `<rss><item><title>Orange earthquake alert in Mexico</title><link>https://www.gdacs.org/r?e=1</link><pubDate>${new Date(t - 3.5e6).toUTCString()}</pubDate><gdacs:eventtype>EQ</gdacs:eventtype><gdacs:alertlevel>Orange</gdacs:alertlevel><gdacs:eventid>1</gdacs:eventid><gdacs:country>Mexico</gdacs:country><geo:Point><geo:lat>16.0</geo:lat><geo:long>-98.3</geo:long></geo:Point></item></rss>`,
      "api.gdeltproject.org": JSON.stringify({ articles: [
        { url: "https://a.com/1", title: "Russia launches massive drone attack on Kyiv", seendate: "20261217T120000Z", domain: "a.com", language: "English", sourcecountry: "US" },
        { url: "https://b.com/2", title: "Russia launches massive drone attack on Kyiv overnight", seendate: "20261217T121500Z", domain: "b.com", language: "English", sourcecountry: "UK" },
      ] }),
    });
    const usgs = await fetchUsgs();
    const gdacs = await fetchGdacs();
    const gdelt = await fetchGdelt(GDELT_QUERIES[0]);
    expect(usgs[0].country).toBe("México");
    const view = buildView([...usgs, ...gdacs, ...gdelt], t);
    const quake = view.find((e) => e.id === "usgs-us1");
    expect(quake?.sources.map((s) => s.name)).toEqual(["USGS", "GDACS"]);
    expect(quake?.severity).toBe("importante");
    const kyiv = view.filter((e) => e.origin === "gdelt");
    expect(kyiv).toHaveLength(1);
    expect(kyiv[0].verification).toBe("en_desarrollo");
    for (const e of view) expect(e.relevance).toBeGreaterThanOrEqual(0);
  });
});

describe("notas de Argus en el Radar", () => {
  it("usa mapEvent, o el país de la nota, y enlaza a la nota propia", () => {
    const base = { kind: "noticia", subtitle: "", summary: [], body: "", context: "", whyItMatters: "", consequences: "", mexicoImpact: "", regions: [], tags: [], authorName: "", authorRole: "", status: "publicada", breaking: false, featured: false, developing: false, heroImage: null, gallery: [], videos: [], sources: [], corrections: [], aiGenerated: false, isDemo: false, views: 0, createdAt: "2026-12-17T10:00:00Z", updatedAt: "2026-12-17T10:00:00Z", publishedAt: "2026-12-17T10:00:00Z", scheduledAt: null } as unknown as Article;
    const ev = articlesToEvents([
      { ...base, id: "1", slug: "ormuz", title: "Ataques a buques en Ormuz", category: "energia", countries: ["IRN"], mapEvent: { lat: 26.5, lng: 56.2, kind: "conflicto", label: "Estrecho de Ormuz" } },
      { ...base, id: "2", slug: "banxico", title: "Banxico mantiene su tasa", category: "economia", countries: ["MEX"], mapEvent: null },
      { ...base, id: "3", slug: "sin-lugar", title: "Explicador general", category: "economia", countries: [], mapEvent: null },
    ]);
    expect(ev.map((e) => e.id)).toEqual(["argus-ormuz", "argus-banxico"]);
    expect(ev[0].place).toBe("Estrecho de Ormuz");
    expect(ev[1].countryIso).toBe("MX");
    for (const e of ev) expect(e.url).toContain("/noticia/");
  });
});

describe("nombres compartidos", () => {
  it("Australia es Australia", () => {
    expect(geocodeText("Bushfire in Australia")?.countryIso).toBe("AU");
    expect(geocodeText("Bushfire in Australia")?.place).toBe("Australia");
  });
});
