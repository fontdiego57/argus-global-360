"use client";
import type { WorkflowStatus } from "@/lib/types";
import { STATUS_LABEL } from "@/lib/workflow";

export const STATUS_COLOR: Record<WorkflowStatus, string> = {
  detectada: "bg-muted/15 text-muted",
  investigacion: "bg-muted/20 text-ink",
  redaccion: "bg-brand/10 text-brand",
  verificacion: "bg-gold/15 text-gold",
  produccion: "bg-gold/15 text-gold",
  pendiente: "bg-alert/10 text-alert",
  aprobada: "bg-ok/15 text-ok",
  programada: "bg-brand/15 text-brand",
  publicada: "bg-ok text-white",
};

export function StatusBadge({ s }: { s: WorkflowStatus }) {
  return <span className={`inline-flex whitespace-nowrap rounded-sm px-1.5 py-0.5 font-sans text-[11px] font-semibold ${STATUS_COLOR[s]}`}>{STATUS_LABEL[s]}</span>;
}

export async function api<T = unknown>(url: string, init?: RequestInit & { json?: unknown }): Promise<T> {
  const r = await fetch(url, {
    ...init,
    headers: init?.json !== undefined ? { "Content-Type": "application/json", ...(init?.headers || {}) } : init?.headers,
    body: init?.json !== undefined ? JSON.stringify(init.json) : init?.body,
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || `Error ${r.status}`);
  return j as T;
}

export function Card({ title, children, actions, className = "" }: { title?: string; children: React.ReactNode; actions?: React.ReactNode; className?: string }) {
  return (
    <section className={`bg-surface ring-1 ring-line ${className}`}>
      {title && (
        <header className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-ink">{title}</h2>
          {actions}
        </header>
      )}
      <div className="p-4">{children}</div>
    </section>
  );
}

export function Toast({ msg, tone = "ok", onClose }: { msg: string; tone?: "ok" | "error"; onClose: () => void }) {
  if (!msg) return null;
  return (
    <div role="status" className={`fixed bottom-4 right-4 z-50 max-w-md px-4 py-3 font-sans text-sm shadow-lg ${tone === "ok" ? "bg-ink text-paper" : "bg-alert text-white"}`}>
      <div className="flex items-start gap-3"><p className="flex-1 whitespace-pre-line">{msg}</p><button onClick={onClose} aria-label="Cerrar">×</button></div>
    </div>
  );
}

export function CopyButton({ text, label = "Copiar" }: { text: string; label?: string }) {
  return (
    <button type="button" className="btn-ghost !px-2 !py-1 text-xs" onClick={async (e) => {
      await navigator.clipboard.writeText(text);
      const b = e.currentTarget; const t = b.textContent; b.textContent = "Copiado"; setTimeout(() => (b.textContent = t), 1500);
    }}>{label}</button>
  );
}
