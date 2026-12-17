/**
 * Implementación del repositorio sobre Supabase (PostgreSQL).
 * Usa la clave service_role SOLO en el servidor. Las políticas RLS
 * (supabase/migrations) protegen el acceso directo desde clientes.
 */
import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Repository } from "./repo";
import type { Article, Category, ContentDraft, MediaAsset, Revision, SiteSettings, User } from "../types";
import { DEFAULT_SETTINGS } from "@/config/site";
import { DEFAULT_CATEGORIES } from "@/config/categories";

let client: SupabaseClient | null = null;
export function adminClient(): SupabaseClient {
  if (!client) {
    client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}

const must = <T,>(r: { data: T; error: { message: string } | null }): T => {
  if (r.error) throw new Error(r.error.message);
  return r.data;
};

const toRow = (a: Article) => ({
  id: a.id,
  slug: a.slug,
  status: a.status,
  kind: a.kind,
  category: a.category,
  regions: a.regions,
  countries: a.countries,
  title: a.title,
  subtitle: a.subtitle,
  breaking: a.breaking,
  featured: a.featured,
  is_demo: a.isDemo,
  ai_generated: a.aiGenerated,
  views: a.views,
  created_at: a.createdAt,
  updated_at: a.updatedAt,
  published_at: a.publishedAt,
  scheduled_at: a.scheduledAt,
  event_date: a.eventDate || a.publishedAt,
  highlight_year: a.highlightYear ?? null,
  data: a,
});
const fromRow = (r: { data: Article; views: number }): Article => ({ ...r.data, views: r.views ?? r.data.views ?? 0 });

export const supabaseRepo: Repository = {
  kind: "supabase",
  async listArticles(q = {}) {
    const db = adminClient();
    let query = db.from("articles").select("data, views", { count: "exact" });
    const nowIso = new Date().toISOString();
    if (q.status) {
      const st = Array.isArray(q.status) ? q.status : [q.status];
      if (st.length === 1 && st[0] === "publicada")
        query = query.or(`status.eq.publicada,and(status.eq.programada,scheduled_at.lte.${nowIso})`);
      else query = query.in("status", st);
    }
    if (q.includeDemo === false) query = query.eq("is_demo", false);
    if (q.category === "ultima-hora") query = query.eq("breaking", true);
    else if (q.category) query = query.or(`category.eq.${q.category},regions.cs.{${q.category}}`);
    if (q.region) query = query.contains("regions", [q.region]);
    if (q.country) query = query.contains("countries", [q.country]);
    if (q.kind) query = query.eq("kind", q.kind);
    if (q.breaking !== undefined) query = query.eq("breaking", q.breaking);
    if (q.featured !== undefined) query = query.eq("featured", q.featured);
    if (q.highlightYear) query = query.eq("highlight_year", q.highlightYear);
    if (q.from) query = query.gte("event_date", q.from);
    if (q.to) query = query.lte("event_date", q.to);
    if (q.q) query = query.textSearch("search", q.q, { type: "websearch", config: "spanish" });
    const sort = q.sort || "recent";
    query = query.order(sort === "views" ? "views" : sort === "updated" ? "updated_at" : "event_date", { ascending: false, nullsFirst: false });
    const off = q.offset || 0;
    if (q.limit) query = query.range(off, off + q.limit - 1);
    const { data, error, count } = await query;
    if (error) throw new Error(error.message);
    return { items: (data || []).map(fromRow), total: count ?? 0 };
  },
  async getArticle(id) {
    const r = must(await adminClient().from("articles").select("data, views").eq("id", id).maybeSingle());
    return r ? fromRow(r) : null;
  },
  async getArticleBySlug(slug) {
    const r = must(await adminClient().from("articles").select("data, views").eq("slug", slug).maybeSingle());
    return r ? fromRow(r) : null;
  },
  async saveArticle(a) {
    const { error } = await adminClient().from("articles").upsert(toRow(a));
    if (error) throw new Error(error.code === "23505" ? "Ya existe una nota con esa URL (slug)." : error.message);
    return a;
  },
  async deleteArticle(id) {
    must(await adminClient().from("articles").delete().eq("id", id));
  },
  async addRevision(articleId, r) {
    must(await adminClient().from("revisions").insert({ id: r.id, article_id: articleId, created_at: r.at, data: r }));
  },
  async listRevisions(articleId) {
    const rows = must(await adminClient().from("revisions").select("data").eq("article_id", articleId).order("created_at", { ascending: false }).limit(100));
    return (rows || []).map((x: { data: Revision }) => x.data);
  },
  async incrementViews(id) {
    await adminClient().rpc("increment_article_views", { p_article_id: id });
  },
  async viewsSince(since) {
    const rows = must(await adminClient().rpc("views_since", { p_since: since.slice(0, 10) }));
    return (rows || []).map((r: { article_id: string; views: number }) => ({ articleId: r.article_id, views: Number(r.views) }));
  },
  async dailyViews(days) {
    const since = new Date(Date.now() - (days - 1) * 86400_000).toISOString().slice(0, 10);
    const rows = must(await adminClient().from("article_views_daily").select("day, count").gte("day", since));
    const m = new Map<string, number>();
    for (const r of rows || []) m.set(r.day, (m.get(r.day) || 0) + r.count);
    return Array.from({ length: days }, (_, i) => {
      const d = new Date(Date.now() - (days - 1 - i) * 86400_000).toISOString().slice(0, 10);
      return { day: d, views: m.get(d) || 0 };
    });
  },
  async listMedia() {
    const rows = must(await adminClient().from("media").select("data").order("created_at", { ascending: false }));
    return (rows || []).map((r: { data: MediaAsset }) => r.data);
  },
  async saveMedia(m) {
    must(await adminClient().from("media").upsert({ id: m.id, created_at: m.createdAt, license: m.license, is_ai_generated: m.isAIGenerated, data: m }));
    return m;
  },
  async deleteMedia(id) {
    must(await adminClient().from("media").delete().eq("id", id));
  },
  async listDrafts(status) {
    let q = adminClient().from("content_drafts").select("data").order("created_at", { ascending: false });
    if (status) q = q.eq("status", status);
    return (must(await q) || []).map((r: { data: ContentDraft }) => r.data);
  },
  async getDraft(id) {
    const r = must(await adminClient().from("content_drafts").select("data").eq("id", id).maybeSingle());
    return r ? (r.data as ContentDraft) : null;
  },
  async saveDraft(d) {
    must(await adminClient().from("content_drafts").upsert({ id: d.id, status: d.status, kind: d.kind, external_id: d.externalId ?? null, article_id: d.articleId, created_at: d.createdAt, data: d }));
    return d;
  },
  async findDraftByExternalId(externalId) {
    const r = must(await adminClient().from("content_drafts").select("data").eq("external_id", externalId).maybeSingle());
    return r ? (r.data as ContentDraft) : null;
  },
  async listUsers() {
    const rows = must(await adminClient().from("profiles").select("id, email, name, role, active, created_at"));
    return (rows || []).map((r: { id: string; email: string; name: string; role: User["role"]; active: boolean; created_at: string }) => ({
      id: r.id, email: r.email, name: r.name, role: r.role, active: r.active, createdAt: r.created_at,
    }));
  },
  async getUserByEmail(email) {
    const r = must(await adminClient().from("profiles").select("id, email, name, role, active, created_at").ilike("email", email).maybeSingle());
    return r ? { id: r.id, email: r.email, name: r.name, role: r.role, active: r.active, createdAt: r.created_at } : null;
  },
  async saveUser(u) {
    must(await adminClient().from("profiles").upsert({ id: u.id, email: u.email, name: u.name, role: u.role, active: u.active }));
    return u;
  },
  async listCategories() {
    const rows = must(await adminClient().from("categories").select("*").order("order"));
    return rows && rows.length ? (rows as Category[]) : DEFAULT_CATEGORIES;
  },
  async saveCategories(c) {
    must(await adminClient().from("categories").upsert(c));
  },
  async getSettings() {
    const r = must(await adminClient().from("settings").select("data").eq("id", 1).maybeSingle());
    const s = (r?.data || {}) as Partial<SiteSettings>;
    return { ...DEFAULT_SETTINGS, ...s, social: { ...DEFAULT_SETTINGS.social, ...(s.social || {}) } };
  },
  async saveSettings(s) {
    must(await adminClient().from("settings").upsert({ id: 1, data: s }));
  },
  async addSubscriber(s) {
    const { error } = await adminClient().from("subscribers").insert({ id: s.id, email: s.email.toLowerCase(), consent: s.consent, source: s.source, created_at: s.createdAt });
    if (error?.code === "23505") return "exists";
    if (error) throw new Error(error.message);
    return "created";
  },
  async listSubscribers() {
    const { data, error } = await adminClient().from("subscribers").select("id,email,consent,source,created_at").order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []).map((r) => ({ id: r.id, email: r.email, consent: r.consent, source: r.source, createdAt: r.created_at }));
  },
  async countSubscribers() {
    const { count } = await adminClient().from("subscribers").select("id", { count: "exact", head: true });
    return count || 0;
  },
};
