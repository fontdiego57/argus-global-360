"use client";
import { useState } from "react";
import type { SiteSettings } from "@/lib/types";
import { api, Toast } from "./ui";

const SOCIAL: [keyof SiteSettings["social"], string][] = [["instagram", "Instagram"], ["x", "X"], ["youtube", "YouTube"], ["tiktok", "TikTok"], ["whatsapp", "Canal de WhatsApp"], ["telegram", "Telegram"], ["facebook", "Facebook"]];

export default function SettingsForm({ initial }: { initial: SiteSettings }) {
  const [s, setS] = useState(initial);
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" }>({ msg: "" });
  const set = <K extends keyof SiteSettings>(k: K, v: SiteSettings[K]) => setS({ ...s, [k]: v });
  async function save() {
    try { setS(await api<SiteSettings>("/api/admin/settings", { method: "PUT", json: s })); setToast({ msg: "Configuración guardada. Recarga el sitio para ver los cambios." }); }
    catch (e) { setToast({ msg: (e as Error).message, tone: "error" }); }
  }
  return (
    <div className="max-w-3xl space-y-6">
      <Toast msg={toast.msg} tone={toast.tone} onClose={() => setToast({ msg: "" })} />
      <section className="grid gap-4 bg-surface p-5 ring-1 ring-line sm:grid-cols-2">
        <h2 className="label sm:col-span-2">Identidad</h2>
        <div><label className="label">Nombre del medio</label><input className="input" value={s.siteName} onChange={(e) => set("siteName", e.target.value)} /></div>
        <div><label className="label">Texto del logotipo</label><input className="input" value={s.logoText} onChange={(e) => set("logoText", e.target.value)} /></div>
        <div className="sm:col-span-2"><label className="label">Lema</label><input className="input" value={s.tagline} onChange={(e) => set("tagline", e.target.value)} /></div>
        <div className="sm:col-span-2"><label className="label">URL de logotipo en imagen (opcional; sustituye al logotipo tipográfico)</label><input className="input" value={s.logoUrl} onChange={(e) => set("logoUrl", e.target.value)} placeholder="https://…/logo.svg" /></div>
        <div><label className="label">Correo de contacto</label><input className="input" value={s.contactEmail} onChange={(e) => set("contactEmail", e.target.value)} /></div>
      </section>
      <section className="grid gap-4 bg-surface p-5 ring-1 ring-line sm:grid-cols-3">
        <h2 className="label sm:col-span-3">Colores</h2>
        {([["colorBrand", "Azul de marca"], ["colorAlert", "Rojo de alerta"], ["colorInk", "Texto principal"]] as const).map(([k, l]) => (
          <div key={k}><label className="label">{l}</label><div className="flex gap-2"><input type="color" value={s[k]} onChange={(e) => set(k, e.target.value)} className="h-10 w-12 cursor-pointer border border-line bg-surface" /><input className="input font-mono" value={s[k]} onChange={(e) => set(k, e.target.value)} /></div></div>
        ))}
      </section>
      <section className="grid gap-4 bg-surface p-5 ring-1 ring-line sm:grid-cols-2">
        <h2 className="label sm:col-span-2">Redes sociales</h2>
        {SOCIAL.map(([k, l]) => <div key={k}><label className="label">{l}</label><input className="input" placeholder="https://" value={s.social[k]} onChange={(e) => set("social", { ...s.social, [k]: e.target.value })} /></div>)}
        <div className="sm:col-span-2"><label className="label">Hashtags por defecto (separados por espacios)</label><input className="input" value={s.defaultHashtags.join(" ")} onChange={(e) => set("defaultHashtags", e.target.value.split(/\s+/).filter(Boolean))} /></div>
      </section>
      <section className="space-y-3 bg-surface p-5 font-sans text-sm ring-1 ring-line">
        <h2 className="label">Contenido y monetización</h2>
        <label className="flex items-start gap-2"><input type="checkbox" checked={s.showDemoContent} onChange={(e) => set("showDemoContent", e.target.checked)} className="mt-1" /><span><strong>Mostrar contenido de demostración.</strong> Desactívalo antes del lanzamiento: oculta las notas ficticias y el aviso de modo demostración.</span></label>
        <label className="flex items-start gap-2"><input type="checkbox" checked={s.adsEnabled} onChange={(e) => set("adsEnabled", e.target.checked)} className="mt-1" /><span><strong>Activar espacios publicitarios.</strong> Reserva los espacios (etiquetados «Publicidad») para conectar un proveedor.</span></label>
      </section>
      <button className="btn-primary" onClick={save}>Guardar configuración</button>
    </div>
  );
}
