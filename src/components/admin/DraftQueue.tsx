"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { ContentDraft } from "@/lib/types";
import { api, CopyButton, Toast } from "./ui";

export default function DraftQueue({ drafts, labels, canApprove, articles, aiReady }: {
  drafts: ContentDraft[]; labels: Record<string, string>; canApprove: boolean; articles: { id: string; title: string }[]; aiReady: boolean;
}) {
  const router = useRouter();
  const [edit, setEdit] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" }>({ msg: "" });
  const [gen, setGen] = useState({ articleId: articles[0]?.id || "", kind: "caption_ig", research: "" });
  const [busy, setBusy] = useState(false);

  async function act(id: string, action: "aprobar" | "rechazar") {
    const note = action === "rechazar" ? prompt("Motivo del rechazo (opcional):") ?? undefined : undefined;
    try {
      await api(`/api/admin/drafts/${id}`, { method: "POST", json: { action, note, content: edit[id] } });
      setToast({ msg: action === "aprobar" ? "Borrador aprobado. Recuerda: aprobar no publica." : "Borrador rechazado." });
      router.refresh();
    } catch (e) { setToast({ msg: (e as Error).message, tone: "error" }); }
  }
  async function generate() {
    setBusy(true);
    try {
      await api("/api/admin/ai", { method: "POST", json: { kind: gen.kind, articleId: gen.articleId || undefined, research: gen.research || undefined } });
      setToast({ msg: "Borrador generado y añadido a la cola." });
      router.refresh();
    } catch (e) { setToast({ msg: (e as Error).message, tone: "error" }); } finally { setBusy(false); }
  }

  return (
    <div className="space-y-6">
      <Toast msg={toast.msg} tone={toast.tone} onClose={() => setToast({ msg: "" })} />
      <section className="bg-surface p-4 ring-1 ring-line">
        <h2 className="font-sans text-xs font-bold uppercase tracking-[0.12em]">Generar borrador con IA</h2>
        {!aiReady && <p className="mt-2 border-l-2 border-alert pl-3 font-sans text-sm text-muted">No hay proveedor de IA configurado. Agrega <code>ANTHROPIC_API_KEY</code> (Claude) u <code>OPENAI_API_KEY</code> en las variables de entorno. Mientras tanto puedes recibir borradores desde n8n/Make vía <code>/api/v1/ingest</code>.</p>}
        <div className="mt-3 grid gap-3 md:grid-cols-[1fr_14rem_auto]">
          <select className="input" value={gen.articleId} onChange={(e) => setGen({ ...gen, articleId: e.target.value })}>
            <option value="">— Sin nota: usar investigación pegada abajo —</option>
            {articles.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
          </select>
          <select className="input" value={gen.kind} onChange={(e) => setGen({ ...gen, kind: e.target.value })}>
            {Object.entries(labels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <button className="btn-primary" disabled={!aiReady || busy} onClick={generate}>{busy ? "Generando…" : "Generar"}</button>
        </div>
        {!gen.articleId && <textarea className="input mt-3" rows={4} placeholder="Pega aquí la investigación con sus fuentes (enlaces). El modelo no puede agregar datos que no estén aquí." value={gen.research} onChange={(e) => setGen({ ...gen, research: e.target.value })} />}
        <p className="meta mt-2">Todo lo generado queda «pendiente». Ningún contenido de IA se publica sin tu autorización.</p>
      </section>

      {drafts.length === 0 && <p className="py-10 text-center font-serif text-xl text-muted">No hay borradores en la cola.</p>}
      {drafts.map((d) => (
        <article key={d.id} className={`bg-surface ring-1 ${d.status === "pendiente" ? "ring-gold/60" : "ring-line opacity-80"}`}>
          <header className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-2.5 font-sans text-xs">
            <span className={`rounded-sm px-1.5 py-0.5 font-bold uppercase ${d.status === "pendiente" ? "bg-gold/20 text-gold" : d.status === "aprobado" ? "bg-ok/15 text-ok" : "bg-alert/10 text-alert"}`}>{d.status}</span>
            <span className="font-semibold">{labels[d.kind] ?? d.kind}</span>
            <span className="text-muted">· origen: {d.origin}{d.model ? ` · modelo: ${d.model}` : ""} · {new Date(d.createdAt).toLocaleString("es-MX")}</span>
            {d.articleId && <Link href={`/admin/notas/${d.articleId}`} className="ml-auto text-brand underline">Abrir nota vinculada</Link>}
          </header>
          <div className="p-4">
            <h3 className="headline text-lg">{d.title}</h3>
            <textarea className="input mt-2 font-sans text-sm" rows={Math.min(16, Math.max(5, d.content.split("\n").length + 1))} value={edit[d.id] ?? d.content} readOnly={d.status !== "pendiente"} onChange={(e) => setEdit({ ...edit, [d.id]: e.target.value })} />
            {d.sources.length > 0 && <p className="meta mt-2">Fuentes ({d.sources.length}): {d.sources.map((s) => s.name).join(" · ")}</p>}
            {d.reviewedBy && <p className="meta mt-1">Revisado por {d.reviewedBy}{d.reviewNote ? ` — ${d.reviewNote}` : ""}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              <CopyButton text={edit[d.id] ?? d.content} />
              {d.status === "pendiente" && canApprove && (
                <>
                  <button className="btn-brand !py-1 text-xs" onClick={() => act(d.id, "aprobar")}>Aprobar</button>
                  <button className="btn-ghost !py-1 text-xs text-alert" onClick={() => act(d.id, "rechazar")}>Rechazar</button>
                </>
              )}
              {d.status === "pendiente" && !canApprove && <span className="meta">Un editor debe aprobar este borrador.</span>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
