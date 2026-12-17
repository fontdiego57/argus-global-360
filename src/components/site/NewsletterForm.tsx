"use client";
import { useState } from "react";

export default function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<"idle" | "loading" | "ok" | "exists" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("loading");
    const r = await fetch("/api/newsletter", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: fd.get("email"), consent: fd.get("consent") === "on", website: fd.get("website") }),
    });
    const j = await r.json().catch(() => ({}));
    if (r.ok) setState(j.status === "exists" ? "exists" : "ok");
    else { setState("error"); setMsg(j.error || "No se pudo registrar."); }
  }
  if (state === "ok" || state === "exists")
    return <p className="font-sans text-sm font-medium text-ok" role="status">{state === "ok" ? "Listo. Te avisaremos cuando comencemos los envíos." : "Ese correo ya estaba registrado."}</p>;
  return (
    <form onSubmit={submit} className="space-y-2">
      <div className={compact ? "flex gap-2" : "flex flex-col gap-2 sm:flex-row"}>
        <label className="sr-only" htmlFor="nl-email">Correo electrónico</label>
        <input id="nl-email" name="email" type="email" required placeholder="tu@correo.com" className="input flex-1" autoComplete="email" />
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button className="btn-primary shrink-0" disabled={state === "loading"}>{state === "loading" ? "Enviando…" : "Suscribirme"}</button>
      </div>
      <label className="flex items-start gap-2 font-sans text-xs text-muted">
        <input type="checkbox" name="consent" required className="mt-0.5" />
        <span>Acepto recibir el boletín y el <a href="/privacidad" className="underline">aviso de privacidad</a>. Puedo darme de baja en cualquier momento.</span>
      </label>
      {state === "error" && <p className="font-sans text-xs text-alert" role="alert">{msg}</p>}
    </form>
  );
}
