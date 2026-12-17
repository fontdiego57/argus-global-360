/**
 * Cliente mínimo de Netlify Blobs sobre fetch, usando el contexto que Netlify inyecta en
 * las funciones (NETLIFY_BLOBS_CONTEXT). Lo usamos en lugar de la librería oficial porque,
 * dentro del adaptador de Next.js, ésta se quedaba reintentando y bloqueaba la página.
 * El token nunca sale del servidor.
 */
type Ctx = { edgeURL: string; uncachedEdgeURL?: string; token: string; siteID: string };

function ctx(): Ctx | null {
  const raw = process.env.NETLIFY_BLOBS_CONTEXT;
  if (!raw) return null;
  try {
    const c = JSON.parse(Buffer.from(raw, "base64").toString("utf8"));
    return c.edgeURL && c.token && c.siteID ? c : null;
  } catch {
    return null;
  }
}

export const hasBlobsContext = () => !!ctx();

function timeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return Promise.race([p, new Promise<T>((_, rej) => setTimeout(() => rej(new Error(`Netlify Blobs no respondió en ${ms} ms`)), ms))]);
}

export interface BlobStore {
  get(key: string): Promise<{ body: ArrayBuffer; etag: string | null; contentType: string | null } | null>;
  getJSON<T>(key: string): Promise<{ data: T; etag: string | null } | null>;
  /** Devuelve false si no se cumplió la condición (otra instancia escribió antes). */
  set(key: string, body: BodyInit, opts?: { onlyIfMatch?: string; onlyIfNew?: boolean; contentType?: string }): Promise<boolean>;
  setJSON(key: string, value: unknown, opts?: { onlyIfMatch?: string; onlyIfNew?: boolean }): Promise<boolean>;
}

export function blobStore(name: string, ms = 5000): BlobStore {
  const url = (key: string) => {
    const c = ctx();
    if (!c) throw new Error("Netlify Blobs no está disponible en este entorno.");
    return { u: `${c.uncachedEdgeURL || c.edgeURL}/${c.siteID}/site:${name}/${key.split("/").map(encodeURIComponent).join("/")}`, token: c.token };
  };
  const req = (key: string, init: RequestInit) => {
    const { u, token } = url(key);
    return timeout(fetch(u, { ...init, cache: "no-store", headers: { authorization: `Bearer ${token}`, ...(init.headers as Record<string, string>) } }), ms);
  };
  const store: BlobStore = {
    async get(key) {
      const r = await req(key, { method: "GET" });
      if (r.status === 404) return null;
      if (!r.ok) throw new Error(`Netlify Blobs respondió ${r.status}`);
      return { body: await r.arrayBuffer(), etag: r.headers.get("etag"), contentType: r.headers.get("content-type") };
    },
    async getJSON<T>(key: string) {
      const r = await store.get(key);
      return r ? { data: JSON.parse(new TextDecoder().decode(r.body)) as T, etag: r.etag } : null;
    },
    async set(key, body, o = {}) {
      const headers: Record<string, string> = { "cache-control": "max-age=0, stale-while-revalidate=60" };
      if (o.contentType) headers["content-type"] = o.contentType;
      if (o.onlyIfMatch) headers["if-match"] = o.onlyIfMatch;
      else if (o.onlyIfNew) headers["if-none-match"] = "*";
      const r = await req(key, { method: "PUT", body, headers });
      if (r.status === 412) return false;
      if (!r.ok) throw new Error(`Netlify Blobs respondió ${r.status} al guardar`);
      return true;
    },
    setJSON(key, value, o) {
      return store.set(key, JSON.stringify(value), { ...o, contentType: "application/json" });
    },
  };
  return store;
}
