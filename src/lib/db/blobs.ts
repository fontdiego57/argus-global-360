/**
 * Almacén permanente en Netlify Blobs (se activa solo dentro de Netlify).
 *
 * Las notas sembradas viven en el código (src/data) y se actualizan con cada
 * despliegue. En Blobs se guarda únicamente lo que cambia desde el panel:
 *  - `overlay`: notas creadas o editadas en el panel (sustituyen a la sembrada con el mismo id);
 *  - `deleted`: ids de notas borradas;
 *  - revisiones, medios, borradores, usuarios, secciones, ajustes y suscriptores.
 * Las vistas se guardan en una entrada aparte para no competir con las ediciones.
 *
 * Las escrituras usan ETag (onlyIfMatch) y reintentan si otra instancia escribió antes.
 */
import { blobStore, hasBlobsContext } from "./blobs-client";
import type { Repository } from "./repo";
import type { Article, Category, ContentDraft, MediaAsset, Revision, SiteSettings, Subscriber, User } from "../types";
import { filterArticles } from "./filter";
import { buildSeedArticles } from "@/data/seed";
import { currentNewsDays } from "../news-remote";
import { DEFAULT_CATEGORIES } from "@/config/categories";
import { DEFAULT_SETTINGS } from "@/config/site";

interface State {
  overlay: Article[];
  deleted: string[];
  revisions: Record<string, Revision[]>;
  media: MediaAsset[];
  drafts: ContentDraft[];
  users: User[];
  categories: Category[] | null;
  settings: SiteSettings | null;
  subscribers: Subscriber[];
}
interface Views { rows: { articleId: string; day: string; count: number }[] }

const STATE = "state";
const VIEWS = "views";
const TTL = 3000; // ms que una instancia reutiliza su copia en memoria

const empty = (): State => ({ overlay: [], deleted: [], revisions: {}, media: [], drafts: [], users: [], categories: null, settings: null, subscribers: [] });
const clone = <T,>(x: T): T => structuredClone(x);
const today = () => new Date().toISOString().slice(0, 10);

export const isBlobs = () => hasBlobsContext();
const store = () => blobStore("argus-db");
export const mediaStore = () => blobStore("argus-media", 8000);

/** Ninguna operación de Blobs puede colgar la página: se corta a los pocos segundos. */
export function withTimeout<T>(p: Promise<T>, ms = 4000): Promise<T> {
  return Promise.race([p, new Promise<T>((_, rej) => setTimeout(() => rej(new Error(`Netlify Blobs no respondió en ${ms} ms`)), ms))]);
}

/** Ninguna operación de Blobs puede colgar la página: se corta a los pocos segundos. */


const g = globalThis as unknown as {
  __agBlobs?: { state: State; at: number };
  __agViews?: { rows: Views["rows"]; pending: Map<string, number>; at: number; flushed: number };
  __agSeed?: { days: unknown; articles: Article[] };
};
/** Notas sembradas: las del código más las diarias leídas de GitHub (se reconstruyen solo si cambian). */
async function seeds(): Promise<Article[]> {
  const days = await currentNewsDays();
  if (g.__agSeed?.days !== days) g.__agSeed = { days, articles: buildSeedArticles(days) };
  return g.__agSeed.articles;
}

async function readState(): Promise<{ state: State; etag?: string }> {
  const r = await store().getJSON<Partial<State>>(STATE);
  if (!r) return { state: empty() };
  return { state: { ...empty(), ...r.data }, etag: r.etag ?? undefined };
}

/** Lectura con caché corta. Si Blobs falla en lectura, se muestran las notas sembradas. */
async function state(): Promise<State> {
  const c = g.__agBlobs;
  if (c && Date.now() - c.at < TTL) return c.state;
  try {
    const { state: s } = await readState();
    g.__agBlobs = { state: s, at: Date.now() };
    return s;
  } catch (e) {
    console.error("[blobs] lectura fallida; se usan solo las notas sembradas", e);
    const s = c?.state ?? empty();
    g.__agBlobs = { state: s, at: Date.now() }; // no reintentar en cada consulta durante unos segundos
    return s;
  }
}

/** Lee–modifica–escribe con control de concurrencia. Si no puede leer, no escribe. */
async function mutate<T>(fn: (s: State) => T): Promise<T> {
  for (let i = 0; i < 6; i++) {
    const { state: s, etag } = await readState();
    const out = fn(s);
    const done = await store().setJSON(STATE, s, etag ? { onlyIfMatch: etag } : { onlyIfNew: true });
    if (done) {
      g.__agBlobs = { state: s, at: Date.now() };
      return out;
    }
    await new Promise((r) => setTimeout(r, 50 * (i + 1)));
  }
  throw new Error("No se pudo guardar: hubo cambios simultáneos. Intenta de nuevo.");
}

async function views() {
  const v = g.__agViews;
  if (v && Date.now() - v.at < 30_000) return v;
  let rows: Views["rows"] = [];
  try {
    rows = (await store().getJSON<Views>(VIEWS))?.data.rows || [];
  } catch { /* sin vistas */ }
  const next = { rows, pending: v?.pending || new Map<string, number>(), at: Date.now(), flushed: v?.flushed || 0 };
  g.__agViews = next;
  return next;
}

async function flushViews(force = false) {
  const v = g.__agViews;
  if (!v || !v.pending.size || (!force && Date.now() - v.flushed < 10_000)) return;
  const pending = v.pending;
  v.pending = new Map();
  v.flushed = Date.now();
  try {
    const cur = (await store().getJSON<Views>(VIEWS))?.data.rows || [];
    for (const [k, n] of pending) {
      const [articleId, day] = k.split("|");
      const row = cur.find((r) => r.articleId === articleId && r.day === day);
      if (row) row.count += n;
      else cur.push({ articleId, day, count: n });
    }
    const cutoff = new Date(Date.now() - 400 * 86400_000).toISOString().slice(0, 10);
    const rows = cur.filter((r) => r.day >= cutoff);
    await store().setJSON(VIEWS, { rows });
    v.rows = rows;
    v.at = Date.now();
  } catch (e) {
    console.error("[blobs] no se pudieron guardar vistas", e);
  }
}

function merged(seedList: Article[], s: State, viewRows: Views["rows"], pending: Map<string, number>): Article[] {
  const del = new Set(s.deleted);
  const over = new Map(s.overlay.map((a) => [a.id, a]));
  const totals = new Map<string, number>();
  for (const r of viewRows) totals.set(r.articleId, (totals.get(r.articleId) || 0) + r.count);
  for (const [k, n] of pending) { const id = k.split("|")[0]; totals.set(id, (totals.get(id) || 0) + n); }
  const base = seedList.map((a) => over.get(a.id) ?? a);
  const ids = new Set(base.map((a) => a.id));
  return [...base, ...s.overlay.filter((a) => !ids.has(a.id))]
    .filter((a) => !del.has(a.id))
    .map((a) => ({ ...a, views: totals.get(a.id) || 0 }));
}

async function articles(): Promise<Article[]> {
  const [list, s, v] = await Promise.all([seeds(), state(), views()]);
  return merged(list, s, v.rows, v.pending);
}

const upsert = <T extends { id: string }>(list: T[], x: T) => {
  const i = list.findIndex((y) => y.id === x.id);
  if (i >= 0) list[i] = clone(x);
  else list.push(clone(x));
};

export const blobsRepo: Repository = {
  kind: "blobs",
  async listArticles(q) {
    const r = filterArticles(await articles(), q);
    return { items: clone(r.items), total: r.total };
  },
  async getArticle(id) {
    return clone((await articles()).find((a) => a.id === id) ?? null);
  },
  async getArticleBySlug(slug) {
    return clone((await articles()).find((a) => a.slug === slug) ?? null);
  },
  async saveArticle(a) {
    const list = await seeds();
    await mutate((s) => {
      const all = merged(list, s, [], new Map());
      if (all.some((x) => x.slug === a.slug && x.id !== a.id)) throw new Error("Ya existe una nota con esa URL (slug).");
      upsert(s.overlay, a);
      s.deleted = s.deleted.filter((id) => id !== a.id);
    });
    return clone(a);
  },
  async deleteArticle(id) {
    const list = await seeds();
    await mutate((s) => {
      s.overlay = s.overlay.filter((a) => a.id !== id);
      if (list.some((a) => a.id === id) && !s.deleted.includes(id)) s.deleted.push(id);
      delete s.revisions[id];
    });
  },
  async addRevision(articleId, r) {
    await mutate((s) => {
      s.revisions[articleId] = [clone(r), ...(s.revisions[articleId] || [])].slice(0, 50);
    });
  },
  async listRevisions(articleId) {
    return clone((await state()).revisions[articleId] || []);
  },
  async incrementViews(id) {
    const v = await views();
    const k = `${id}|${today()}`;
    v.pending.set(k, (v.pending.get(k) || 0) + 1);
    await flushViews();
  },
  async viewsSince(since) {
    const day = since.slice(0, 10);
    const v = await views();
    const m = new Map<string, number>();
    for (const r of v.rows) if (r.day >= day) m.set(r.articleId, (m.get(r.articleId) || 0) + r.count);
    for (const [k, n] of v.pending) { const [id, d] = k.split("|"); if (d >= day) m.set(id, (m.get(id) || 0) + n); }
    return [...m].map(([articleId, views]) => ({ articleId, views })).sort((a, b) => b.views - a.views);
  },
  async dailyViews(days) {
    const v = await views();
    const out: { day: string; views: number }[] = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400_000).toISOString().slice(0, 10);
      let n = v.rows.filter((r) => r.day === d).reduce((s, r) => s + r.count, 0);
      for (const [k, c] of v.pending) if (k.endsWith(`|${d}`)) n += c;
      out.push({ day: d, views: n });
    }
    return out;
  },
  async listMedia() {
    return clone((await state()).media).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },
  async saveMedia(m) {
    await mutate((s) => upsert(s.media, m));
    return m;
  },
  async deleteMedia(id) {
    await mutate((s) => { s.media = s.media.filter((m) => m.id !== id); });
  },
  async listDrafts(status) {
    return clone((await state()).drafts.filter((d) => !status || d.status === status)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },
  async getDraft(id) {
    return clone((await state()).drafts.find((d) => d.id === id) ?? null);
  },
  async saveDraft(d) {
    await mutate((s) => upsert(s.drafts, d));
    return d;
  },
  async findDraftByExternalId(externalId) {
    return clone((await state()).drafts.find((d) => d.externalId === externalId) ?? null);
  },
  async listUsers() {
    return clone((await state()).users);
  },
  async getUserByEmail(email) {
    return clone((await state()).users.find((u) => u.email.toLowerCase() === email.toLowerCase()) ?? null);
  },
  async saveUser(u) {
    await mutate((s) => upsert(s.users, u));
    return u;
  },
  async listCategories() {
    return clone((await state()).categories || DEFAULT_CATEGORIES).sort((a, b) => a.order - b.order);
  },
  async saveCategories(c) {
    await mutate((s) => { s.categories = clone(c); });
  },
  async getSettings() {
    const s = (await state()).settings;
    return clone(s ? { ...DEFAULT_SETTINGS, ...s, social: { ...DEFAULT_SETTINGS.social, ...s.social } } : DEFAULT_SETTINGS);
  },
  async saveSettings(x) {
    await mutate((s) => { s.settings = clone(x); });
  },
  async addSubscriber(sub) {
    return mutate((s) => {
      if (s.subscribers.some((x) => x.email.toLowerCase() === sub.email.toLowerCase())) return "exists" as const;
      s.subscribers.push(clone(sub));
      return "created" as const;
    });
  },
  async listSubscribers() {
    return clone((await state()).subscribers);
  },
  async countSubscribers() {
    return (await state()).subscribers.length;
  },
};
