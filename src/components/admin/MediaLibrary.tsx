"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { MediaAsset } from "@/lib/types";
import { Toast } from "./ui";

const LICENSES = ["Propia (equipo editorial)", "Autorizada por escrito", "CC BY 4.0", "CC BY-SA 4.0", "CC0 / Dominio público", "Licencia de agencia (contrato vigente)", "Uso oficial / Dominio público gubernamental"];

export default function MediaLibrary({ items, canDelete }: { items: MediaAsset[]; canDelete: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" }>({ msg: "" });
  async function upload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.set("isAIGenerated", String(fd.get("isAIGenerated") === "on"));
    const r = await fetch("/api/admin/media", { method: "POST", body: fd });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok) return setToast({ msg: j.error || "Error al subir", tone: "error" });
    form.reset();
    setToast({ msg: "Archivo agregado a la biblioteca." });
    router.refresh();
  }
  async function del(id: string) {
    if (!confirm("¿Eliminar este archivo de la biblioteca?")) return;
    await fetch(`/api/admin/media/${id}`, { method: "DELETE" });
    router.refresh();
  }
  return (
    <div className="grid gap-6 xl:grid-cols-[22rem_1fr]">
      <Toast msg={toast.msg} tone={toast.tone} onClose={() => setToast({ msg: "" })} />
      <form onSubmit={upload} className="space-y-3 self-start bg-surface p-4 ring-1 ring-line">
        <h2 className="font-sans text-xs font-bold uppercase tracking-[0.12em]">Subir foto o video</h2>
        <div><label className="label">Archivo (JPG, PNG, WebP, AVIF, MP4, WebM · máx. 25 MB)</label><input name="file" type="file" accept="image/*,video/mp4,video/webm" className="w-full font-sans text-sm" /></div>
        <div><label className="label">…o URL externa</label><input name="url" className="input" placeholder="https://" /></div>
        <div><label className="label">Texto alternativo *</label><input name="alt" required className="input" placeholder="Describe la imagen para lectores de pantalla" /></div>
        <div><label className="label">Pie de foto</label><input name="caption" className="input" /></div>
        <div><label className="label">Autoría *</label><input name="credit" required className="input" placeholder="Nombre del fotógrafo o autor" /></div>
        <div><label className="label">Procedencia *</label><input name="source" required className="input" placeholder="Archivo propio, agencia, Wikimedia Commons…" /></div>
        <div><label className="label">URL de origen</label><input name="sourceUrl" className="input" placeholder="Página original de la imagen" /></div>
        <div><label className="label">Licencia *</label>
          <input name="license" required list="licenses" className="input" />
          <datalist id="licenses">{LICENSES.map((l) => <option key={l} value={l} />)}</datalist>
        </div>
        <label className="flex items-start gap-2 font-sans text-xs"><input type="checkbox" name="isAIGenerated" className="mt-0.5" /> Imagen generada con IA (se mostrará como «ilustrativa», nunca como fotografía documental)</label>
        <button className="btn-primary w-full" disabled={busy}>{busy ? "Subiendo…" : "Agregar a la biblioteca"}</button>
        <p className="meta">Usa solo material propio, autorizado o con licencia compatible. La procedencia y la licencia quedan registradas.</p>
      </form>
      <div>
        {items.length === 0 && <p className="py-10 text-center font-serif text-xl text-muted">La biblioteca está vacía.</p>}
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 2xl:grid-cols-4">
          {items.map((m) => (
            <li key={m.id} className="bg-surface ring-1 ring-line">
              {m.kind === "image"
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={m.url} alt={m.alt} className="aspect-[4/3] w-full object-cover" />
                : <div className="flex aspect-[4/3] items-center justify-center bg-ink font-sans text-xs text-paper">Video</div>}
              <div className="space-y-0.5 p-2 font-sans text-[11px]">
                <p className="truncate font-semibold">{m.alt}</p>
                <p className="text-muted">© {m.credit} · {m.source}</p>
                <p className="text-muted">Licencia: {m.license}</p>
                {m.isAIGenerated && <p className="font-semibold text-gold">Generada con IA</p>}
                <div className="flex justify-between pt-1">
                  <button className="text-brand underline" onClick={() => navigator.clipboard.writeText(`[IMAGEN: ${m.url} | ${m.caption || m.alt} | ${m.credit} | ${m.license}]`)}>Copiar código</button>
                  {canDelete && <button className="text-alert" onClick={() => del(m.id)}>Eliminar</button>}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
