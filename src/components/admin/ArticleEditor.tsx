"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Article, Category, MediaAsset, Revision, Role, Source, WorkflowStatus } from "@/lib/types";
import { WORKFLOW_STATUSES } from "@/lib/types";
import { STATUS_LABEL, can, statusIndex, validateTransition } from "@/lib/workflow";
import { COUNTRIES } from "@/data/geo";
import { readingTime, slugify, uid } from "@/lib/text";
import { api, StatusBadge, Toast } from "./ui";

type Tab = "texto" | "fuentes" | "multimedia" | "clasificacion" | "seo";
const TABS: { k: Tab; label: string }[] = [
  { k: "texto", label: "Texto" }, { k: "fuentes", label: "Fuentes" }, { k: "multimedia", label: "Multimedia" },
  { k: "clasificacion", label: "Clasificación y mapa" }, { k: "seo", label: "SEO y URL" },
];

const SNIPPETS = [
  { label: "Subtítulo", text: "## Subtítulo" },
  { label: "Hecho", text: "[HECHO] " },
  { label: "Declaración", text: "[DECLARACIÓN: Nombre, cargo] «…»" },
  { label: "En desarrollo", text: "[EN DESARROLLO] " },
  { label: "Análisis", text: "[ANÁLISIS] " },
  { label: "Cita", text: "> Texto de la cita — Autor" },
  { label: "Imagen", text: "[IMAGEN: https://… | Pie de foto | Autor | Licencia]" },
  { label: "Video", text: "[VIDEO: https://www.youtube.com/watch?v=… | Título]" },
  { label: "Gráfica", text: "[GRÁFICA: Título | Etiqueta A=10, Etiqueta B=20 | Fuente | %]" },
];

const toLocal = (iso: string | null) => (iso ? new Date(new Date(iso).getTime() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16) : "");
const fromLocal = (v: string) => (v ? new Date(v).toISOString() : null);

export default function ArticleEditor({ initial, role, categories, revisions, isNew }: {
  initial: Article; role: Role; categories: Category[]; revisions: Revision[]; isNew: boolean;
}) {
  const router = useRouter();
  const [a, setA] = useState<Article>(initial);
  const [saved, setSaved] = useState<Article>(initial);
  const [tab, setTab] = useState<Tab>("texto");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" }>({ msg: "" });
  const [correction, setCorrection] = useState("");
  const [note, setNote] = useState("");
  const [persisted, setPersisted] = useState(!isNew);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const dirty = useMemo(() => JSON.stringify(a) !== JSON.stringify(saved), [a, saved]);
  const editor = can.publish(role);

  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => { if (dirty) e.preventDefault(); };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const set = <K extends keyof Article>(k: K, v: Article[K]) => setA((p) => ({ ...p, [k]: v }));
  const notify = (msg: string, tone: "ok" | "error" = "ok") => setToast({ msg, tone });

  function payload() {
    const { id: _i, status: _s, views: _v, createdAt: _c, updatedAt: _u, publishedAt: _p, corrections: _co, aiGenerated: _ai, aiModel: _am, aiApprovedBy: _ab, aiApprovedAt: _at, isDemo: _d, createdBy: _cb, ...rest } = a;
    return rest;
  }

  async function save(): Promise<Article | null> {
    setBusy(true);
    try {
      if (!persisted) {
        const created = await api<Article>("/api/admin/articles", { method: "POST", json: payload() });
        setA(created); setSaved(created); setPersisted(true);
        notify("Nota creada.");
        router.replace(`/admin/notas/${created.id}`);
        return created;
      }
      const updated = await api<Article>(`/api/admin/articles/${a.id}`, { method: "PUT", json: { article: payload(), note: note || undefined, publicCorrection: correction || undefined } });
      setA(updated); setSaved(updated); setCorrection(""); setNote("");
      notify("Cambios guardados.");
      router.refresh();
      return updated;
    } catch (e) {
      notify((e as Error).message, "error");
      return null;
    } finally {
      setBusy(false);
    }
  }

  async function move(to: WorkflowStatus) {
    let cur: Article | null = a;
    if (dirty || !persisted) cur = await save();
    if (!cur) return;
    setBusy(true);
    try {
      const r = await api<Article>(`/api/admin/articles/${cur.id}/transition`, { method: "POST", json: { to } });
      setA(r); setSaved(r);
      notify(`Estado: ${STATUS_LABEL[to]}`);
      router.refresh();
    } catch (e) {
      notify((e as Error).message, "error");
    } finally {
      setBusy(false);
    }
  }

  async function approveAI() {
    setBusy(true);
    try {
      const r = await api<Article>(`/api/admin/articles/${a.id}/approve-ai`, { method: "POST" });
      setA(r); setSaved(r); notify("Contenido de IA aprobado por ti.");
    } catch (e) { notify((e as Error).message, "error"); } finally { setBusy(false); }
  }

  async function remove() {
    if (!confirm("¿Eliminar esta nota de forma permanente? Esta acción no se puede deshacer.")) return;
    try {
      await api(`/api/admin/articles/${a.id}`, { method: "DELETE" });
      router.push("/admin/notas");
      router.refresh();
    } catch (e) { notify((e as Error).message, "error"); }
  }

  function insert(text: string) {
    const ta = bodyRef.current;
    if (!ta) return;
    const { selectionStart: s, selectionEnd: e, value } = ta;
    const before = value.slice(0, s), after = value.slice(e);
    const pre = before && !before.endsWith("\n\n") ? (before.endsWith("\n") ? "\n" : "\n\n") : "";
    const next = `${before}${pre}${text}\n\n${after}`;
    set("body", next);
    requestAnimationFrame(() => { ta.focus(); const pos = (before + pre + text).length; ta.setSelectionRange(pos, pos); });
  }

  const idx = statusIndex(a.status);
  const nextStatus = WORKFLOW_STATUSES[idx + 1] as WorkflowStatus | undefined;
  const prevStatus = WORKFLOW_STATUSES[idx - 1] as WorkflowStatus | undefined;
  const check = nextStatus ? validateTransition(a, nextStatus === "programada" && !a.scheduledAt ? "publicada" : nextStatus, role) : { ok: true, errors: [] };
  const published = a.status === "publicada";
  const regions = categories.filter((c) => c.group === "region");

  return (
    <div className="pb-20">
      <Toast msg={toast.msg} tone={toast.tone} onClose={() => setToast({ msg: "" })} />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Link href="/admin/notas" className="meta hover:text-ink">← Notas</Link>
        <StatusBadge s={a.status} />
        {a.isDemo && <span className="font-sans text-[11px] font-bold uppercase text-gold">Contenido de demostración</span>}
        {a.aiGenerated && <span className={`font-sans text-[11px] font-bold uppercase ${a.aiApprovedBy ? "text-ok" : "text-gold"}`}>Generada con IA {a.aiApprovedBy ? `· aprobada por ${a.aiApprovedBy}` : "· requiere revisión humana"}</span>}
        <span className="meta ml-auto">{dirty ? "Cambios sin guardar" : "Guardado"} · {readingTime(a.body, a.summary)} min de lectura</span>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_20rem]">
        <div className="min-w-0">
          <input value={a.title} onChange={(e) => set("title", e.target.value)} placeholder="Titular" aria-label="Titular"
            className="w-full border-0 border-b border-line bg-transparent pb-2 font-serif text-3xl font-semibold leading-tight text-ink focus:border-ink focus:outline-none" />
          <p className="meta mt-1">{a.title.length}/110 caracteres recomendados</p>
          <textarea value={a.subtitle} onChange={(e) => set("subtitle", e.target.value)} placeholder="Subtítulo / entradilla" aria-label="Subtítulo" rows={2}
            className="mt-3 w-full resize-y border-0 border-b border-line bg-transparent font-serif text-lg text-muted focus:border-ink focus:outline-none" />

          <div className="mt-5 flex gap-1 overflow-x-auto border-b border-line" role="tablist">
            {TABS.map((t) => (
              <button key={t.k} role="tab" aria-selected={tab === t.k} onClick={() => setTab(t.k)}
                className={`shrink-0 border-b-2 px-3 py-2 font-sans text-sm ${tab === t.k ? "border-ink font-semibold" : "border-transparent text-muted hover:text-ink"}`}>
                {t.label}{t.k === "fuentes" && <span className="ml-1 text-xs">({a.sources.filter((s) => s.verified).length}/{a.sources.length})</span>}
              </button>
            ))}
          </div>

          <div className="mt-5 space-y-5">
            {tab === "texto" && (
              <>
                <div>
                  <label className="label">Resumen ejecutivo (una idea por línea)</label>
                  <textarea className="input font-sans" rows={4} value={a.summary.join("\n")} onChange={(e) => set("summary", e.target.value.split("\n").filter((l, i, arr) => l.trim() || i === arr.length - 1))} />
                </div>
                <div>
                  <div className="mb-1 flex flex-wrap items-end justify-between gap-2">
                    <label className="label !mb-0">Desarrollo de la nota</label>
                    <div className="flex flex-wrap gap-1">{SNIPPETS.map((s) => <button key={s.label} type="button" onClick={() => insert(s.text)} className="chip hover:border-ink hover:text-ink">{s.label}</button>)}</div>
                  </div>
                  <textarea ref={bodyRef} className="input min-h-[420px] font-serif text-[16px] leading-relaxed" value={a.body} onChange={(e) => set("body", e.target.value)} />
                  <p className="meta mt-1">Separa los párrafos con una línea en blanco. Usa los botones para marcar hechos, declaraciones, información en desarrollo y análisis; el lector los verá diferenciados.</p>
                </div>
                <Field label="Contexto histórico y geopolítico" v={a.context} on={(v) => set("context", v)} rows={4} />
                <Field label="¿Por qué importa?" v={a.whyItMatters} on={(v) => set("whyItMatters", v)} />
                <Field label="Posibles consecuencias" v={a.consequences} on={(v) => set("consequences", v)} />
                <Field label="Impacto potencial para México" v={a.mexicoImpact} on={(v) => set("mexicoImpact", v)} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label className="label">Autor o equipo</label><input className="input" value={a.authorName} onChange={(e) => set("authorName", e.target.value)} /></div>
                  <div><label className="label">Cargo / sección</label><input className="input" value={a.authorRole} onChange={(e) => set("authorRole", e.target.value)} /></div>
                </div>
              </>
            )}
            {tab === "fuentes" && <SourcesEditor sources={a.sources} onChange={(s) => set("sources", s)} canVerify={editor} />}
            {tab === "multimedia" && <MediaEditor a={a} set={set} />}
            {tab === "clasificacion" && (
              <div className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label">Categoría principal</label>
                    <select className="input" value={a.category} onChange={(e) => set("category", e.target.value)}>
                      {["tema", "region"].map((g) => (
                        <optgroup key={g} label={g === "tema" ? "Temas" : "Regiones"}>{categories.filter((c) => c.group === g).map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</optgroup>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="label">Formato</label>
                    <select className="input" value={a.kind} onChange={(e) => set("kind", e.target.value as Article["kind"])}>
                      <option value="noticia">Noticia</option><option value="analisis">Análisis</option><option value="breve">Breve</option><option value="explicador">Explicador</option><option value="opinion">Opinión</option>
                    </select>
                  </div>
                </div>
                <fieldset>
                  <legend className="label">Regiones</legend>
                  <div className="flex flex-wrap gap-2">
                    {regions.map((r) => (
                      <label key={r.slug} className={`chip cursor-pointer ${a.regions.includes(r.slug) ? "border-ink text-ink" : ""}`}>
                        <input type="checkbox" className="sr-only" checked={a.regions.includes(r.slug)} onChange={(e) => set("regions", e.target.checked ? [...a.regions, r.slug] : a.regions.filter((x) => x !== r.slug))} />{r.name}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <label className="label">Países relacionados</label>
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {a.countries.map((c) => <button key={c} type="button" className="chip border-ink text-ink" onClick={() => set("countries", a.countries.filter((x) => x !== c))}>{COUNTRIES.find((x) => x.iso3 === c)?.name ?? c} ×</button>)}
                  </div>
                  <select className="input max-w-xs" value="" onChange={(e) => e.target.value && !a.countries.includes(e.target.value) && set("countries", [...a.countries, e.target.value])}>
                    <option value="">+ Agregar país</option>
                    {[...COUNTRIES].sort((x, y) => x.name.localeCompare(y.name, "es")).map((c) => <option key={c.iso3} value={c.iso3}>{c.name}</option>)}
                  </select>
                </div>
                <div><label className="label">Etiquetas (separadas por comas)</label><input className="input" value={a.tags.join(", ")} onChange={(e) => set("tags", e.target.value.split(",").map((t) => t.trim()).filter(Boolean))} /></div>
                <fieldset className="border border-line p-4">
                  <legend className="label px-1">Ubicación en el mapa</legend>
                  <label className="mb-3 flex items-center gap-2 font-sans text-sm"><input type="checkbox" checked={!!a.mapEvent} onChange={(e) => {
                    const c = COUNTRIES.find((x) => x.iso3 === a.countries[0]);
                    set("mapEvent", e.target.checked ? { lat: c?.lat ?? 19.43, lng: c?.lng ?? -99.13, kind: "evento", label: "" } : null);
                  }} /> Mostrar esta nota en el mapa</label>
                  {a.mapEvent && (
                    <div className="grid gap-3 sm:grid-cols-4">
                      <div><label className="label">Latitud</label><input type="number" step="0.01" className="input" value={a.mapEvent.lat} onChange={(e) => set("mapEvent", { ...a.mapEvent!, lat: Number(e.target.value) })} /></div>
                      <div><label className="label">Longitud</label><input type="number" step="0.01" className="input" value={a.mapEvent.lng} onChange={(e) => set("mapEvent", { ...a.mapEvent!, lng: Number(e.target.value) })} /></div>
                      <div><label className="label">Tipo</label>
                        <select className="input" value={a.mapEvent.kind} onChange={(e) => set("mapEvent", { ...a.mapEvent!, kind: e.target.value as NonNullable<Article["mapEvent"]>["kind"] })}>
                          <option value="conflicto">Conflicto</option><option value="tension">Tensión</option><option value="diplomacia">Diplomacia</option><option value="economia">Economía</option><option value="evento">Acontecimiento</option>
                        </select>
                      </div>
                      <div><label className="label">Etiqueta</label><input className="input" value={a.mapEvent.label || ""} onChange={(e) => set("mapEvent", { ...a.mapEvent!, label: e.target.value })} /></div>
                    </div>
                  )}
                </fieldset>
              </div>
            )}
            {tab === "seo" && (
              <div className="space-y-4">
                <div><label className="label">URL amigable (slug)</label>
                  <div className="flex gap-2"><span className="meta self-center">/noticia/</span><input className="input" value={a.slug} onChange={(e) => set("slug", slugify(e.target.value))} /><button type="button" className="btn-ghost" onClick={() => set("slug", slugify(a.title))}>Desde titular</button></div>
                  {published && <p className="meta mt-1 text-alert">Cambiar la URL de una nota publicada rompe los enlaces compartidos.</p>}
                </div>
                <div><label className="label">Título SEO (opcional)</label><input className="input" maxLength={120} value={a.seoTitle || ""} onChange={(e) => set("seoTitle", e.target.value)} /></div>
                <div><label className="label">Descripción SEO (opcional)</label><textarea className="input" maxLength={300} rows={2} value={a.seoDescription || ""} onChange={(e) => set("seoDescription", e.target.value)} /></div>
                <div className="border border-line bg-surface p-4">
                  <p className="meta mb-1">Vista previa en buscadores</p>
                  <p className="font-sans text-lg text-[#1a0dab] dark:text-[#8ab4f8]">{(a.seoTitle || a.title || "Titular").slice(0, 60)}</p>
                  <p className="font-sans text-xs text-ok">…/noticia/{a.slug || "url"}</p>
                  <p className="font-sans text-sm text-muted">{(a.seoDescription || a.subtitle || "").slice(0, 160)}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Barra lateral: flujo editorial */}
        <aside className="space-y-4 xl:sticky xl:top-16 xl:self-start">
          <div className="bg-surface p-4 ring-1 ring-line">
            <p className="label">Flujo editorial</p>
            <ol className="mb-3 space-y-0.5">
              {WORKFLOW_STATUSES.map((s, i) => (
                <li key={s} className={`flex items-center gap-2 font-sans text-xs ${i === idx ? "font-bold text-ink" : i < idx ? "text-ok" : "text-muted"}`}>
                  <span className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] ${i < idx ? "bg-ok text-white" : i === idx ? "bg-ink text-paper" : "border border-line"}`}>{i < idx ? "✓" : i + 1}</span>{STATUS_LABEL[s]}
                </li>
              ))}
            </ol>
            {nextStatus && (
              <>
                <button disabled={busy || !check.ok} onClick={() => move(nextStatus === "programada" && !a.scheduledAt ? "publicada" : nextStatus)} className={`w-full ${nextStatus === "publicada" || (nextStatus === "programada" && !a.scheduledAt) ? "btn-brand" : "btn-primary"}`}>
                  Avanzar a: {STATUS_LABEL[nextStatus === "programada" && !a.scheduledAt ? "publicada" : nextStatus]}
                </button>
                {!check.ok && <ul className="mt-2 space-y-1 font-sans text-xs text-alert">{check.errors.map((e) => <li key={e}>• {e}</li>)}</ul>}
              </>
            )}
            {prevStatus && <button disabled={busy} onClick={() => move(prevStatus)} className="btn-ghost mt-2 w-full text-xs">Regresar a: {STATUS_LABEL[prevStatus]}</button>}
            {editor && (
              <details className="mt-3">
                <summary className="meta cursor-pointer">Mover a otro estado…</summary>
                <select className="input mt-2" value="" onChange={(e) => e.target.value && move(e.target.value as WorkflowStatus)}>
                  <option value="">Elegir estado</option>
                  {WORKFLOW_STATUSES.filter((s) => s !== a.status).map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
                </select>
              </details>
            )}
          </div>

          <div className="space-y-3 bg-surface p-4 ring-1 ring-line">
            <p className="label">Publicación</p>
            <div><label className="label !normal-case !tracking-normal">Programar para</label><input type="datetime-local" className="input" value={toLocal(a.scheduledAt)} onChange={(e) => set("scheduledAt", fromLocal(e.target.value))} /></div>
            {editor ? (
              <div className="space-y-2 font-sans text-sm">
                <label className="flex items-center gap-2"><input type="checkbox" checked={a.breaking} onChange={(e) => set("breaking", e.target.checked)} /> <span className="font-semibold text-alert">Última hora</span></label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={a.featured} onChange={(e) => set("featured", e.target.checked)} /> Destacada en portada</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={a.developing} onChange={(e) => set("developing", e.target.checked)} /> En desarrollo</label>
              </div>
            ) : <p className="meta">Última hora y destacadas: solo editores.</p>}
            {a.aiGenerated && !a.aiApprovedBy && editor && <button onClick={approveAI} disabled={busy || dirty} className="btn-ghost w-full border-gold text-xs">He revisado el contenido de IA: aprobar</button>}
          </div>

          <div className="space-y-2 bg-surface p-4 ring-1 ring-line">
            {published && (
              <>
                <label className="label">Corrección pública (opcional)</label>
                <textarea className="input text-xs" rows={2} placeholder="Ej.: Se corrigió la cifra de… Una versión anterior indicaba…" value={correction} onChange={(e) => setCorrection(e.target.value)} />
              </>
            )}
            <input className="input text-xs" placeholder="Nota interna del cambio (historial)" value={note} onChange={(e) => setNote(e.target.value)} />
            <button onClick={save} disabled={busy || (persisted && !dirty && !correction)} className="btn-primary w-full">{busy ? "Guardando…" : !persisted ? "Crear borrador" : "Guardar cambios"}</button>
            {persisted && <Link href={`/admin/notas/${a.id}/vista-previa`} target="_blank" className="btn-ghost w-full">Vista previa ↗</Link>}
            {persisted && <Link href={`/admin/redes?nota=${a.id}`} className="btn-ghost w-full">Piezas para Instagram</Link>}
            {published && <Link href={`/noticia/${a.slug}`} target="_blank" className="btn-ghost w-full">Ver publicada ↗</Link>}
            {persisted && can.deleteArticle(role) && <button onClick={remove} className="w-full pt-1 font-sans text-xs text-alert hover:underline">Eliminar nota</button>}
          </div>

          {revisions.length > 0 && (
            <div className="bg-surface p-4 ring-1 ring-line">
              <p className="label">Historial de cambios</p>
              <ol className="max-h-72 space-y-2 overflow-y-auto">
                {revisions.map((r) => (
                  <li key={r.id} className="border-l-2 border-line pl-2 font-sans text-xs">
                    <p className="font-semibold">{r.note}</p>
                    <p className="text-muted">{r.by} · {new Date(r.at).toLocaleString("es-MX")}</p>
                    {r.changedFields.length > 0 && r.changedFields[0] !== "*" && <p className="text-muted">Campos: {r.changedFields.join(", ")}</p>}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

function Field({ label, v, on, rows = 3 }: { label: string; v: string; on: (v: string) => void; rows?: number }) {
  return <div><label className="label">{label}</label><textarea className="input font-serif text-[15px]" rows={rows} value={v} onChange={(e) => on(e.target.value)} /></div>;
}

function SourcesEditor({ sources, onChange, canVerify }: { sources: Source[]; onChange: (s: Source[]) => void; canVerify: boolean }) {
  const upd = (i: number, patch: Partial<Source>) => onChange(sources.map((s, j) => (j === i ? { ...s, ...patch } : s)));
  return (
    <div className="space-y-3">
      <p className="meta">Registra cada fuente con su enlace directo. {canVerify ? "Marca «verificada» solo después de comprobarla." : "Un editor debe verificar las fuentes antes de avanzar."} Una nota no puede pasar de «Verificación» con fuentes sin verificar.</p>
      {sources.map((s, i) => (
        <div key={s.id} className={`grid gap-2 border p-3 sm:grid-cols-[1fr_1fr_9rem] ${s.verified ? "border-ok/50" : "border-line"}`}>
          <input className="input" placeholder="Nombre de la fuente" value={s.name} onChange={(e) => upd(i, { name: e.target.value })} />
          <input className="input" placeholder="https://enlace-directo" value={s.url} onChange={(e) => upd(i, { url: e.target.value })} />
          <select className="input" value={s.type} onChange={(e) => upd(i, { type: e.target.value as Source["type"] })}>
            <option value="oficial">Oficial</option><option value="primaria">Documento primario</option><option value="agencia">Agencia</option><option value="medio">Medio</option><option value="academica">Académica</option><option value="datos">Datos</option>
          </select>
          <input className="input sm:col-span-2" placeholder="Nota de verificación (opcional)" value={s.note || ""} onChange={(e) => upd(i, { note: e.target.value })} />
          <div className="flex items-center justify-between gap-2">
            <label className={`flex items-center gap-1.5 font-sans text-xs ${canVerify ? "" : "opacity-50"}`}>
              <input type="checkbox" disabled={!canVerify} checked={s.verified} onChange={(e) => upd(i, { verified: e.target.checked })} /> Verificada
            </label>
            <button type="button" className="font-sans text-xs text-alert" onClick={() => onChange(sources.filter((_, j) => j !== i))}>Quitar</button>
          </div>
          {s.verifiedBy && <p className="meta sm:col-span-3">✓ Verificada por {s.verifiedBy}{s.verifiedAt ? ` el ${new Date(s.verifiedAt).toLocaleString("es-MX")}` : ""}</p>}
          {s.url && <a href={s.url} target="_blank" rel="noopener noreferrer" className="meta underline sm:col-span-3">Abrir enlace para comprobar ↗</a>}
        </div>
      ))}
      <button type="button" className="btn-ghost" onClick={() => onChange([...sources, { id: uid("src"), name: "", url: "", type: "oficial", verified: false }])}>+ Agregar fuente</button>
    </div>
  );
}

function MediaEditor({ a, set }: { a: Article; set: <K extends keyof Article>(k: K, v: Article[K]) => void }) {
  const [lib, setLib] = useState<MediaAsset[] | null>(null);
  const [pick, setPick] = useState<"hero" | "gallery" | null>(null);
  useEffect(() => { if (pick && !lib) api<MediaAsset[]>("/api/admin/media").then(setLib).catch(() => setLib([])); }, [pick, lib]);
  return (
    <div className="space-y-6">
      <section>
        <p className="label">Fotografía principal</p>
        {a.heroImage ? (
          <div className="flex gap-4 border border-line p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {a.heroImage.url && <img src={a.heroImage.url} alt={a.heroImage.alt} className="h-24 w-36 object-cover" />}
            <div className="min-w-0 flex-1 font-sans text-xs">
              <p className="font-semibold">{a.heroImage.alt}</p>
              <p className="text-muted">Autor: {a.heroImage.credit} · Procedencia: {a.heroImage.source} · Licencia: {a.heroImage.license}</p>
              {a.heroImage.isAIGenerated && <p className="font-semibold text-gold">Imagen generada con IA: se etiquetará como ilustrativa.</p>}
              <button type="button" className="mt-2 text-alert" onClick={() => set("heroImage", null)}>Quitar</button>
            </div>
          </div>
        ) : <p className="meta mb-2">Sin fotografía: se mostrará una ilustración editorial identificada como tal.</p>}
        <button type="button" className="btn-ghost mt-2" onClick={() => setPick("hero")}>Elegir de la biblioteca</button>
        <Link href="/admin/medios" target="_blank" className="meta ml-3 underline">Subir nueva ↗</Link>
      </section>
      <section>
        <p className="label">Galería</p>
        <div className="flex flex-wrap gap-2">
          {a.gallery.map((g) => (
            <div key={g.id} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.url} alt={g.alt} className="h-20 w-28 object-cover" />
              <button type="button" onClick={() => set("gallery", a.gallery.filter((x) => x.id !== g.id))} className="absolute right-0 top-0 bg-alert px-1 text-xs text-white">×</button>
            </div>
          ))}
        </div>
        <button type="button" className="btn-ghost mt-2" onClick={() => setPick("gallery")}>+ Agregar a la galería</button>
      </section>
      <section>
        <p className="label">Videos (YouTube, Vimeo o MP4)</p>
        {a.videos.map((v, i) => (
          <div key={i} className="mb-2 grid gap-2 sm:grid-cols-[1fr_1fr_8rem_auto]">
            <input className="input" placeholder="URL" value={v.url} onChange={(e) => set("videos", a.videos.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)))} />
            <input className="input" placeholder="Título" value={v.title} onChange={(e) => set("videos", a.videos.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)))} />
            <input className="input" placeholder="Crédito" value={v.credit || ""} onChange={(e) => set("videos", a.videos.map((x, j) => (j === i ? { ...x, credit: e.target.value } : x)))} />
            <button type="button" className="text-xs text-alert" onClick={() => set("videos", a.videos.filter((_, j) => j !== i))}>Quitar</button>
          </div>
        ))}
        <button type="button" className="btn-ghost" onClick={() => set("videos", [...a.videos, { url: "", title: "" }])}>+ Agregar video</button>
      </section>

      {pick && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true">
          <div className="max-h-[80vh] w-full max-w-3xl overflow-y-auto bg-surface p-5">
            <div className="mb-4 flex justify-between"><p className="headline text-xl">Biblioteca de medios</p><button onClick={() => setPick(null)} aria-label="Cerrar">×</button></div>
            {!lib && <p className="meta">Cargando…</p>}
            {lib && !lib.filter((m) => m.kind === "image").length && <p className="meta">No hay imágenes. <Link href="/admin/medios" className="underline">Sube la primera</Link> con su licencia.</p>}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {lib?.filter((m) => m.kind === "image").map((m) => (
                <button key={m.id} type="button" className="text-left hover:opacity-80" onClick={() => {
                  if (pick === "hero") set("heroImage", m); else set("gallery", [...a.gallery, m]);
                  setPick(null);
                }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.url} alt={m.alt} className="aspect-[4/3] w-full object-cover" />
                  <p className="meta mt-1 truncate">{m.license} · {m.credit}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
