import type {
  Article, ArticleQuery, Category, ContentDraft, MediaAsset, Revision, SiteSettings, Subscriber, User,
} from "../types";

export interface Repository {
  readonly kind: "local" | "supabase" | "blobs";
  listArticles(q?: ArticleQuery): Promise<{ items: Article[]; total: number }>;
  getArticle(id: string): Promise<Article | null>;
  getArticleBySlug(slug: string): Promise<Article | null>;
  saveArticle(a: Article): Promise<Article>;
  deleteArticle(id: string): Promise<void>;
  addRevision(articleId: string, r: Revision): Promise<void>;
  listRevisions(articleId: string): Promise<Revision[]>;
  incrementViews(id: string): Promise<void>;
  viewsSince(sinceIso: string): Promise<{ articleId: string; views: number }[]>;
  dailyViews(days: number): Promise<{ day: string; views: number }[]>;

  listMedia(): Promise<MediaAsset[]>;
  saveMedia(m: MediaAsset): Promise<MediaAsset>;
  deleteMedia(id: string): Promise<void>;

  listDrafts(status?: ContentDraft["status"]): Promise<ContentDraft[]>;
  getDraft(id: string): Promise<ContentDraft | null>;
  saveDraft(d: ContentDraft): Promise<ContentDraft>;
  findDraftByExternalId(externalId: string): Promise<ContentDraft | null>;

  listUsers(): Promise<User[]>;
  getUserByEmail(email: string): Promise<User | null>;
  saveUser(u: User): Promise<User>;

  listCategories(): Promise<Category[]>;
  saveCategories(c: Category[]): Promise<void>;

  getSettings(): Promise<SiteSettings>;
  saveSettings(s: SiteSettings): Promise<void>;

  addSubscriber(s: Subscriber): Promise<"created" | "exists">;
  countSubscribers(): Promise<number>;
  listSubscribers(): Promise<Subscriber[]>;
}
