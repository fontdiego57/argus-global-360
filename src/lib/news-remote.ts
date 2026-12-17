/**
 * Lee las notas diarias (content/noticias/AAAA-MM-DD.json) directamente del repositorio en GitHub,
 * para que una nota nueva aparezca en el sitio SIN volver a publicarlo (cada publicación a
 * producción cuesta créditos de Netlify).
 *
 * - Repositorio y rama: ARGUS_NEWS_REPO (por omisión fontdiego57/argus-global-360) y ARGUS_NEWS_BRANCH (main;
 *   en una vista previa por rama, la rama de la vista previa).
 * - Repositorio privado: requiere ARGUS_GITHUB_TOKEN (llave de GitHub de SOLO LECTURA de contenido),
 *   guardada como variable de entorno en Netlify. Nunca se envía al navegador.
 * - Se consultan solo los días recientes (los que pudieron cambiar) y se guardan en memoria unos minutos.
 * - Si GitHub falla o no hay llave, se usa la copia incluida en el build: la página nunca se rompe.
 */
import "server-only";
import { bundledDays, type RawDays } from "@/data/daily";
import { hasBlobsContext } from "./db/blobs-client";

const TTL_MS = 120_000;
const TIMEOUT_MS = 3500;
const RECENT_DAYS = 7;
const MAX_DAYS = 45;

interface DayCache { etag?: string; data?: unknown; missing?: boolean }
const g = globalThis as unknown as {
  __agNews?: { days: RawDays; at: number };
  __agNewsPending?: Promise<RawDays>;
  __agNewsDay?: Map<string, DayCache>;
};

const env = (k: string) => (process.env[k] ?? "").trim();
export const remoteNewsEnabled = () =>
  env("ARGUS_NEWS_REMOTE") !== "0" && (env("ARGUS_NEWS_REMOTE") === "1" || env("NETLIFY") === "true" || hasBlobsContext());
const newsRepo = () => env("ARGUS_NEWS_REPO") || "fontdiego57/argus-global-360";
const newsBranch = () => env("ARGUS_NEWS_BRANCH") || (process.env.ARGUS_BUILD_BRANCH ?? "").trim() || "main";

const isoDay = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (day: string, n: number) => isoDay(new Date(Date.parse(`${day}T12:00:00Z`) + n * 86_400_000));

/** Días que se consultan: los últimos RECENT_DAYS y todos los posteriores al último día del respaldo. */
export function daysToFetch(bundled: string[], now = new Date()): string[] {
  const last = isoDay(now); // el día del centro de México nunca va adelante del día UTC
  const recentStart = addDays(last, -RECENT_DAYS);
  const afterBundle = bundled.length ? addDays(bundled[bundled.length - 1], 1) : recentStart;
  let from = afterBundle < recentStart ? afterBundle : recentStart;
  const floor = addDays(last, -MAX_DAYS);
  if (from < floor) from = floor;
  const out: string[] = [];
  for (let d = from; d <= last; d = addDays(d, 1)) out.push(d);
  return out;
}

async function fetchDay(day: string): Promise<DayCache> {
  const cache = (g.__agNewsDay ||= new Map());
  const prev = cache.get(day);
  const repo = newsRepo();
  const branch = newsBranch();
  const token = env("ARGUS_GITHUB_TOKEN");
  const headers: Record<string, string> = { "User-Agent": "argus-global-360" };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (prev?.etag) headers["If-None-Match"] = prev.etag;
  const url = `https://raw.githubusercontent.com/${repo}/${encodeURIComponent(branch)}/content/noticias/${day}.json`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const r = await fetch(url, { headers, signal: ctrl.signal, cache: "no-store" });
    if (r.status === 304 && prev) return prev;
    if (r.status === 404) {
      const v = { missing: true };
      cache.set(day, v);
      return v;
    }
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const text = await r.text();
    if (text.length > 3_000_000) throw new Error("archivo demasiado grande");
    const v: DayCache = { etag: r.headers.get("etag") ?? undefined, data: JSON.parse(text) };
    cache.set(day, v);
    return v;
  } finally {
    clearTimeout(timer);
  }
}

async function load(): Promise<RawDays> {
  const days = bundledDays();
  const wanted = daysToFetch([...days.keys()].sort());
  const results = await Promise.allSettled(wanted.map((d) => fetchDay(d)));
  let failed = 0;
  results.forEach((r, i) => {
    const day = wanted[i];
    if (r.status === "fulfilled") {
      if (r.value.data !== undefined) days.set(day, r.value.data);
    } else {
      failed++;
      const prev = g.__agNewsDay?.get(day);
      if (prev?.data !== undefined) days.set(day, prev.data); // último contenido conocido
    }
  });
  if (failed) console.error(`[noticias] GitHub no respondió para ${failed} de ${wanted.length} día(s); se usa la copia conocida`);
  return days;
}

/** Días de noticias vigentes: GitHub (si está habilitado) sobre la copia del build. */
export async function currentNewsDays(): Promise<RawDays> {
  if (!remoteNewsEnabled()) return bundledDays();
  const c = g.__agNews;
  if (c && Date.now() - c.at < TTL_MS) return c.days;
  if (!g.__agNewsPending) {
    g.__agNewsPending = load()
      .then((days) => {
        g.__agNews = { days, at: Date.now() };
        return days;
      })
      .catch((e) => {
        console.error("[noticias] no se pudieron leer de GitHub", e);
        const days = c?.days ?? bundledDays();
        g.__agNews = { days, at: Date.now() };
        return days;
      })
      .finally(() => {
        g.__agNewsPending = undefined;
      });
  }
  return g.__agNewsPending;
}

/** Estado para diagnóstico (sin secretos): de dónde se leen las noticias y qué días se encontraron. */
export async function newsStatus() {
  const days = await currentNewsDays();
  const cache = g.__agNewsDay ?? new Map<string, DayCache>();
  return {
    remote: remoteNewsEnabled(),
    repo: newsRepo(),
    branch: newsBranch(),
    withToken: !!env("ARGUS_GITHUB_TOKEN"),
    checkedAt: g.__agNews ? new Date(g.__agNews.at).toISOString() : null,
    days: [...days.keys()].sort(),
    fromGitHub: [...cache.entries()].filter(([, v]) => v.data !== undefined).map(([d]) => d).sort(),
  };
}
