// Ingesta del Radar: consulta las fuentes que tocan, fusiona, deduplica, puntúa y guarda una "foto" única
// que todos los visitantes leen (nunca se consulta a terceros por cada visita).
import { detectEventType } from "./classify";
import { SOURCES, type DraftEvent } from "./sources";
import { openStore } from "./store";
import { scoreEvent } from "./score";
import { haversineKm, jaccard, tokens } from "./text";
import { jitter } from "./geo/geocode";
import type { RadarEvent, RadarSnapshot, SourceStatus } from "./types";

export const RETENTION_DAYS = 30;
const MAX_RAW = 4000;
const LOCK_MS = 90_000;

interface State {
  rotation: number;
  lockUntil: number;
  lastRun: Record<string, number>;
  lastAttempt?: number;
  status: Record<string, SourceStatus>;
}

export interface IngestResult {
  ran: string[];
  skipped?: string;
  events: number;
  errors: Record<string, string>;
  store: string;
}

const now = () => Date.now();

export async function readSnapshot(): Promise<RadarSnapshot | null> {
  const store = await openStore();
  return store.getJSON<RadarSnapshot>("snapshot");
}

export async function runIngest(opts: { force?: boolean } = {}): Promise<IngestResult> {
  const store = await openStore();
  const t0 = now();
  const state: State = (await store.getJSON<State>("state")) ?? { rotation: 0, lockUntil: 0, lastRun: {}, status: {} };
  if (state.lockUntil > t0) return { ran: [], skipped: "otra actualización en curso", events: 0, errors: {}, store: store.kind };
  // Evita reintentos en ráfaga: como mínimo 5 minutos entre intentos (salvo forzado).
  if (!opts.force && state.lastAttempt && t0 - state.lastAttempt < 5 * 60_000)
    return { ran: [], skipped: "intento reciente", events: 0, errors: {}, store: store.kind };
  state.lastAttempt = t0;
  state.lockUntil = t0 + LOCK_MS;
  await store.setJSON("state", state);

  const errors: Record<string, string> = {};
  const ran: string[] = [];
  try {
    const due = SOURCES.filter((s) => opts.force || t0 - (state.lastRun[s.id] ?? 0) >= s.everyMin * 60_000 - 60_000);
    const results = await Promise.allSettled(due.map((s) => s.run({ rotation: state.rotation })));
    const raw = new Map<string, DraftEvent>();
    for (const e of (await store.getJSON<DraftEvent[]>("raw")) ?? []) raw.set(e.id, e);

    results.forEach((r, i) => {
      const s = due[i];
      const st: SourceStatus = state.status[s.id] ?? { id: s.id, name: s.name, url: s.url, ok: false, count: 0 };
      st.name = s.name;
      st.url = s.url;
      st.lastAttempt = new Date(t0).toISOString();
      if (r.status === "fulfilled") {
        // Fuentes que entregan la lista vigente completa: lo que dejó de aparecer dentro de su ventana se retira.
        const windowStart = (r.value as { windowStart?: number }).windowStart;
        if (s.id !== "gdelt" && (r.value.length || windowStart)) {
          const fresh = new Set(r.value.map((e) => e.id));
          // RSS: se usa el periodo que cubre el feed completo (antes de filtrar por tema).
          const from = windowStart ?? Math.min(...r.value.map((e) => Date.parse(e.occurredAt)));
          for (const [id, e] of raw) if (e.origin === s.id && !fresh.has(id) && Date.parse(e.occurredAt) >= from) raw.delete(id);
        }
        for (const e of r.value) raw.set(e.id, e);
        st.ok = true;
        st.count = r.value.length;
        st.lastSuccess = st.lastAttempt;
        delete st.lastError;
        state.lastRun[s.id] = t0;
        ran.push(s.id);
      } else {
        st.ok = false;
        st.lastError = String(r.reason instanceof Error ? r.reason.message : r.reason).slice(0, 200);
        errors[s.id] = st.lastError;
        // Reintento controlado: se vuelve a intentar en la siguiente ejecución, no antes.
      }
      state.status[s.id] = st;
    });
    if (ran.includes("gdelt")) state.rotation = (state.rotation + 1) % 1000;

    // Retención y tope.
    const minTime = t0 - RETENTION_DAYS * 86_400_000;
    const rawList = [...raw.values()]
      .filter((e) => Date.parse(e.occurredAt) >= minTime)
      .sort((a, b) => Date.parse(b.occurredAt) - Date.parse(a.occurredAt))
      .slice(0, MAX_RAW);

    const statuses = SOURCES.map((s) => state.status[s.id] ?? { id: s.id, name: s.name, url: s.url, ok: false, count: 0 });
    if (!ran.length) {
      // Ninguna fuente respondió: se conserva la última foto correcta y solo se actualiza el estado de fuentes.
      const prev = await store.getJSON<RadarSnapshot>("snapshot");
      if (prev) await store.setJSON("snapshot", { ...prev, sources: statuses });
      return { ran, events: prev?.events.length ?? 0, errors, store: store.kind };
    }
    const events = buildView(rawList, t0);
    const snapshot: RadarSnapshot = {
      version: 1,
      generatedAt: new Date(t0).toISOString(),
      events,
      sources: statuses,
      retentionDays: RETENTION_DAYS,
    };
    await store.setJSON("raw", rawList);
    await store.setJSON("snapshot", snapshot);
    return { ran, events: events.length, errors, store: store.kind };
  } finally {
    state.lockUntil = 0;
    await store.setJSON("state", state);
  }
}

/** Fusiona duplicados y agrupa notas sobre un mismo acontecimiento. */
export function buildView(rawList: DraftEvent[], t0 = now()): RadarEvent[] {
  const hazards = rawList.filter((e) => e.origin === "usgs" || e.origin === "gdacs" || e.origin === "eonet");
  const news = rawList.filter((e) => !(e.origin === "usgs" || e.origin === "gdacs" || e.origin === "eonet"));

  // 1) Desastres: un sismo GDACS naranja/rojo cerca de uno de USGS es el mismo evento.
  const merged: DraftEvent[] = [];
  for (const e of hazards.sort((a, b) => (a.origin === "usgs" ? -1 : 1) - (b.origin === "usgs" ? -1 : 1))) {
    const twin = merged.find(
      (m) =>
        m.origin !== e.origin &&
        m.subcategory === e.subcategory &&
        Math.abs(Date.parse(m.occurredAt) - Date.parse(e.occurredAt)) < 6 * 3.6e6 &&
        haversineKm(m.lat, m.lon, e.lat, e.lon) < 150,
    );
    if (twin) {
      twin.sources = dedupeSources([...twin.sources, ...e.sources]);
      if (rank(e.severity) > rank(twin.severity)) twin.severity = e.severity;
    } else merged.push({ ...e, sources: [...e.sources] });
  }

  // 2) Noticias: agrupar titulares similares del mismo país en una ventana de 36 h.
  const groups: { lead: DraftEvent; toks: string[]; members: DraftEvent[] }[] = [];
  const ordered = news.sort((a, b) => Date.parse(a.occurredAt) - Date.parse(b.occurredAt));
  for (const e of ordered) {
    const tk = tokens(e.title);
    const g = groups.find(
      (g) =>
        g.lead.countryIso === e.countryIso &&
        Math.abs(Date.parse(g.lead.occurredAt) - Date.parse(e.occurredAt)) < 36 * 3.6e6 &&
        jaccard(g.toks, tk) >= 0.42,
    );
    if (g) g.members.push(e);
    else groups.push({ lead: e, toks: tk, members: [e] });
  }
  for (const g of groups) {
    const argus = g.members.find((m) => m.origin === "argus");
    const base = { ...(argus ?? g.lead) };
    base.sources = dedupeSources(g.members.flatMap((m) => m.sources));
    const domains = new Set(base.sources.filter((s) => s.kind === "medio").map((s) => host(s.url)));
    if (!argus) base.verification = domains.size >= 2 ? "en_desarrollo" : "pendiente";
    base.updatedAt = g.members.map((m) => m.updatedAt).sort().at(-1) ?? base.updatedAt;
    if (!base.subcategory) base.subcategory = detectEventType(`${base.title} ${base.summary ?? ""}`)?.label;
    if (rank(g.members.reduce((s, m) => (rank(m.severity) > rank(s) ? m.severity : s), base.severity)) > rank(base.severity))
      base.severity = g.members.reduce((s, m) => (rank(m.severity) > rank(s) ? m.severity : s), base.severity);
    merged.push(base);
  }

  return merged
    .map((e) => {
      const [dx, dy] = jitter(e.id, e.precision);
      return { ...e, lon: round(e.lon + dx), lat: round(e.lat + dy), relevance: scoreEvent(e, t0) } as RadarEvent;
    })
    .sort((a, b) => Date.parse(b.occurredAt) - Date.parse(a.occurredAt));
}

const SEV_RANK = { info: 0, estabilizacion: 1, alerta: 2, importante: 3, critico: 4 } as const;
const rank = (s: keyof typeof SEV_RANK) => SEV_RANK[s];
const round = (n: number) => Math.round(n * 1000) / 1000;
function host(u: string) {
  try {
    return new URL(u).hostname.replace(/^www\./, "");
  } catch {
    return u;
  }
}
function dedupeSources<T extends { url: string }>(list: T[]): T[] {
  const seen = new Set<string>();
  return list.filter((s) => (seen.has(s.url) ? false : (seen.add(s.url), true)));
}
