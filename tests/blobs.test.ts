import { describe, it, expect, vi, beforeEach } from "vitest";

// Almacén en memoria que imita getStore de @netlify/blobs (con ETag).
const mem = new Map<string, { v: unknown; etag: string }>();
let n = 0;
vi.mock("@/lib/db/blobs-client", () => ({
  hasBlobsContext: () => true,
  blobStore: () => {
    const st = {
      async get(k: string) { const e = mem.get(k); return e ? { body: new TextEncoder().encode(JSON.stringify(e.v)).buffer, etag: e.etag, contentType: null } : null; },
      async getJSON(k: string) { const e = mem.get(k); return e ? { data: structuredClone(e.v), etag: e.etag } : null; },
      async set() { return true; },
      async setJSON(k: string, v: unknown, o: { onlyIfMatch?: string; onlyIfNew?: boolean } = {}) {
        const e = mem.get(k);
        if (o.onlyIfNew && e) return false;
        if (o.onlyIfMatch && (!e || e.etag !== o.onlyIfMatch)) return false;
        mem.set(k, { v: structuredClone(v), etag: `e${++n}` }); return true;
      },
    };
    return st;
  },
}));

const fresh = async () => {
  (globalThis as Record<string, unknown>).__agBlobs = undefined;
  (globalThis as Record<string, unknown>).__agViews = undefined;
  return (await import("@/lib/db/blobs")).blobsRepo;
};

describe("Netlify Blobs repo", () => {
  beforeEach(() => mem.clear());

  it("conserva notas creadas, ediciones y borrados entre instancias (como tras un nuevo deploy)", async () => {
    let r = await fresh();
    const { items } = await r.listArticles({ limit: 1000 });
    const base = items.length;
    const seed = items[0];
    await r.saveArticle({ ...seed, id: "art-panel-1", slug: "nota-desde-panel", title: "Nota del panel" });
    await r.saveArticle({ ...seed, title: "Título editado" });
    await r.deleteArticle(items[1].id);

    r = await fresh(); // instancia nueva: solo lo que quedó en Blobs
    const after = (await r.listArticles({ limit: 1000 })).items;
    expect(after.length).toBe(base); // +1 creada, −1 borrada
    expect((await r.getArticleBySlug("nota-desde-panel"))?.title).toBe("Nota del panel");
    expect((await r.getArticle(seed.id))?.title).toBe("Título editado");
    expect(await r.getArticle(items[1].id)).toBeNull();
  });

  it("rechaza slugs duplicados y guarda ajustes y suscriptores", async () => {
    let r = await fresh();
    const [a, b] = (await r.listArticles({ limit: 2 })).items;
    await expect(r.saveArticle({ ...b, slug: a.slug })).rejects.toThrow(/slug/);
    await r.saveSettings({ ...(await r.getSettings()), siteName: "Prueba" } as never);
    expect(await r.addSubscriber({ id: "s1", email: "x@y.com", createdAt: "", status: "activo" } as never)).toBe("created");
    r = await fresh();
    expect((await r.getSettings() as unknown as { siteName: string }).siteName).toBe("Prueba");
    expect(await r.countSubscribers()).toBe(1);
  });
});
