/**
 * Almacén local en archivo JSON (.data/db.json). Pensado para desarrollo y
 * demostraciones. En entornos de solo lectura (p. ej. Vercel sin Supabase)
 * funciona en memoria y los cambios no persisten entre despliegues.
 */
import fs from "node:fs";
import path from "node:path";
import type { Repository } from "./repo";
import type { Article, Category, ContentDraft, MediaAsset, Revision, SiteSettings, Subscriber, User } from "../types";
import { filterArticles } from "./filter";
import { buildSeedArticles } from "@/data/seed";
import { DEFAULT_CATEGORIES } from "@/config/categories";
import { DEFAULT_SETTINGS } from "@/config/site";

interface DB {
  version: number;
  articles: Article[];
  revisions: Record<string, Revision[]>;
  views: { articleId: string; day: string; count: number }[];
  media: MediaAsset[];
  drafts: ContentDraft[];
  users: User[];
  categories: Category[];
  settings: SiteSettings;
  subscribers: Subscriber[];
}

const DIR = process.env.LOCAL_DATA_DIR || path.join(process.cwd(), ".data");
const FILE = path.join(DIR, "db.json");

/** Súbalo cuando cambie el contenido inicial: fuerza la recarga de las notas sembradas. */
export const DB_VERSION = 3;

function fresh(): DB {
  return {
    version: DB_VERSION,
    articles: buildSeedArticles(),
    revisions: {},
    views: [],
    media: [],
    drafts: [],
    users: [],
    categories: DEFAULT_CATEGORIES,
    settings: DEFAULT_SETTINGS,
    subscribers: [],
  };
}

const g = globalThis as unknown as { __ag360db?: DB; __ag360writable?: boolean };

function load(): DB {
  if (g.__ag360db) return g.__ag360db;
  let db: DB;
  try {
    db = JSON.parse(fs.readFileSync(FILE, "utf8"));
    db.settings = { ...DEFAULT_SETTINGS, ...db.settings, social: { ...DEFAULT_SETTINGS.social, ...db.settings?.social } };
    if ((db.version ?? 1) < DB_VERSION) {
      // Contenido inicial nuevo: se quitan las notas de demostración y se siembran las reales,
      // conservando las notas creadas en el panel que no sean de demostración.
      const seeded = buildSeedArticles();
      const ids = new Set(seeded.map((a) => a.id));
      db.articles = [...seeded, ...db.articles.filter((a) => !a.isDemo && !ids.has(a.id))];
      db.settings.showDemoContent = false;
      db.version = DB_VERSION;
    }
  } catch {
    db = fresh();
  }
  g.__ag360db = db;
  persist();
  return db;
}

function persist() {
  if (g.__ag360writable === false) return;
  try {
    fs.mkdirSync(DIR, { recursive: true });
    const tmp = FILE + ".tmp";
    fs.writeFileSync(tmp, JSON.stringify(g.__ag360db, null, 1));
    fs.renameSync(tmp, FILE);
    g.__ag360writable = true;
  } catch {
    g.__ag360writable = false; // sistema de archivos de solo lectura
  }
}

const clone = <T,>(x: T): T => structuredClone(x);
const today = () => new Date().toISOString().slice(0, 10);

export function resetLocalDb(seed = true) {
  g.__ag360db = seed ? fresh() : { ...fresh(), articles: [] };
  persist();
}

export const localRepo: Repository = {
  kind: "local",
  async listArticles(q) {
    const r = filterArticles(load().articles, q);
    return { items: clone(r.items), total: r.total };
  },
  async getArticle(id) {
    return clone(load().articles.find((a) => a.id === id) ?? null);
  },
  async getArticleBySlug(slug) {
    return clone(load().articles.find((a) => a.slug === slug) ?? null);
  },
  async saveArticle(a) {
    const db = load();
    const i = db.articles.findIndex((x) => x.id === a.id);
    if (db.articles.some((x) => x.slug === a.slug && x.id !== a.id)) throw new Error("Ya existe una nota con esa URL (slug).");
    if (i >= 0) db.articles[i] = clone(a);
    else db.articles.push(clone(a));
    persist();
    return clone(a);
  },
  async deleteArticle(id) {
    const db = load();
    db.articles = db.articles.filter((a) => a.id !== id);
    delete db.revisions[id];
    persist();
  },
  async addRevision(articleId, r) {
    const db = load();
    (db.revisions[articleId] ||= []).unshift(clone(r));
    db.revisions[articleId] = db.revisions[articleId].slice(0, 100);
    persist();
  },
  async listRevisions(articleId) {
    return clone(load().revisions[articleId] || []);
  },
  async incrementViews(id) {
    const db = load();
    const a = db.articles.find((x) => x.id === id);
    if (!a) return;
    a.views += 1;
    const d = today();
    const row = db.views.find((v) => v.articleId === id && v.day === d);
    if (row) row.count++;
    else db.views.push({ articleId: id, day: d, count: 1 });
    persist();
  },
  async viewsSince(since) {
    const day = since.slice(0, 10);
    const m = new Map<string, number>();
    for (const v of load().views) if (v.day >= day) m.set(v.articleId, (m.get(v.articleId) || 0) + v.count);
    return [...m].map(([articleId, views]) => ({ articleId, views })).sort((a, b) => b.views - a.views);
  },
  async dailyViews(days) {
    const out: { day: string; views: number }[] = [];
    const db = load();
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400_000).toISOString().slice(0, 10);
      out.push({ day: d, views: db.views.filter((v) => v.day === d).reduce((s, v) => s + v.count, 0) });
    }
    return out;
  },
  async listMedia() {
    return clone(load().media).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },
  async saveMedia(m) {
    const db = load();
    const i = db.media.findIndex((x) => x.id === m.id);
    if (i >= 0) db.media[i] = clone(m);
    else db.media.push(clone(m));
    persist();
    return m;
  },
  async deleteMedia(id) {
    const db = load();
    db.media = db.media.filter((m) => m.id !== id);
    persist();
  },
  async listDrafts(status) {
    return clone(load().drafts.filter((d) => !status || d.status === status)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },
  async getDraft(id) {
    return clone(load().drafts.find((d) => d.id === id) ?? null);
  },
  async saveDraft(d) {
    const db = load();
    const i = db.drafts.findIndex((x) => x.id === d.id);
    if (i >= 0) db.drafts[i] = clone(d);
    else db.drafts.push(clone(d));
    persist();
    return d;
  },
  async findDraftByExternalId(externalId) {
    return clone(load().drafts.find((d) => d.externalId === externalId) ?? null);
  },
  async listUsers() {
    return clone(load().users);
  },
  async getUserByEmail(email) {
    return clone(load().users.find((u) => u.email.toLowerCase() === email.toLowerCase()) ?? null);
  },
  async saveUser(u) {
    const db = load();
    const i = db.users.findIndex((x) => x.id === u.id);
    if (i >= 0) db.users[i] = clone(u);
    else db.users.push(clone(u));
    persist();
    return u;
  },
  async listCategories() {
    return clone(load().categories).sort((a, b) => a.order - b.order);
  },
  async saveCategories(c) {
    load().categories = clone(c);
    persist();
  },
  async getSettings() {
    return clone(load().settings);
  },
  async saveSettings(s) {
    load().settings = clone(s);
    persist();
  },
  async addSubscriber(s) {
    const db = load();
    if (db.subscribers.some((x) => x.email.toLowerCase() === s.email.toLowerCase())) return "exists";
    db.subscribers.push(clone(s));
    persist();
    return "created";
  },
  async listSubscribers() {
    return clone(load().subscribers);
  },
  async countSubscribers() {
    return load().subscribers.length;
  },
};
