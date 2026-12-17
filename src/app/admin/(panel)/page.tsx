import Link from "next/link";
import { repo } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { integrationStatus } from "@/lib/env";
import { STATUS_LABEL } from "@/lib/workflow";
import { WORKFLOW_STATUSES } from "@/lib/types";
import { timeAgo } from "@/lib/format";
import { DRAFT_KIND_LABEL } from "@/lib/ai";
import { StatusBadge } from "@/components/admin/ui";

export default async function Dashboard() {
  const r = repo();
  const [user, { items }, drafts, views, subs] = await Promise.all([
    getSessionUser(), r.listArticles({ sort: "updated" }), r.listDrafts("pendiente"), r.dailyViews(14), r.countSubscribers(),
  ]);
  const counts = Object.fromEntries(WORKFLOW_STATUSES.map((s) => [s, items.filter((a) => a.status === s).length]));
  const totalViews = views.reduce((s, v) => s + v.views, 0);
  const max = Math.max(1, ...views.map((v) => v.views));
  const integ = integrationStatus();
  const needsAI = items.filter((a) => a.aiGenerated && !a.aiApprovedBy);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="headline text-3xl">Hola, {user?.name.split(" ")[0]}</h1>
          <p className="meta">Resumen de la redacción</p>
        </div>
        <Link href="/admin/notas/nueva" className="btn-primary">+ Nueva nota</Link>
      </div>

      <section>
        <h2 className="section-title mb-3">Flujo editorial</h2>
        <ol className="grid grid-cols-3 gap-px bg-line ring-1 ring-line sm:grid-cols-5 xl:grid-cols-9">
          {WORKFLOW_STATUSES.map((s, i) => (
            <li key={s}>
              <Link href={`/admin/notas?estado=${s}`} className="block h-full bg-surface p-3 hover:bg-paper">
                <span className="font-mono text-[10px] text-muted">{i + 1}</span>
                <p className="font-sans text-xs font-semibold leading-tight">{STATUS_LABEL[s]}</p>
                <p className="mt-1 font-serif text-3xl font-bold">{counts[s]}</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <div className="grid gap-6 xl:grid-cols-3">
        <section className="bg-surface ring-1 ring-line xl:col-span-2">
          <header className="flex items-center justify-between border-b border-line px-4 py-2.5"><h2 className="font-sans text-xs font-bold uppercase tracking-[0.12em]">Actividad reciente</h2><Link href="/admin/notas" className="meta hover:text-ink">Todas →</Link></header>
          <ul className="divide-y divide-line">
            {items.slice(0, 8).map((a) => (
              <li key={a.id} className="flex items-center gap-3 px-4 py-2.5">
                <StatusBadge s={a.status} />
                <Link href={`/admin/notas/${a.id}`} className="min-w-0 flex-1 truncate font-sans text-sm font-medium hover:underline">{a.title || "(sin titular)"}</Link>
                {a.isDemo && <span className="text-[10px] font-bold uppercase text-gold">Demo</span>}
                <span className="meta shrink-0">{timeAgo(a.updatedAt)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-6">
          <div className="bg-surface p-4 ring-1 ring-line">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.12em]">Requiere tu atención</h2>
            <ul className="mt-3 space-y-2 font-sans text-sm">
              <li className="flex justify-between"><Link href="/admin/ia" className="hover:underline">Borradores de IA pendientes</Link><strong className={drafts.length ? "text-alert" : ""}>{drafts.length}</strong></li>
              <li className="flex justify-between"><Link href="/admin/notas?estado=pendiente" className="hover:underline">Notas pendientes de aprobación</Link><strong>{counts.pendiente}</strong></li>
              <li className="flex justify-between"><span>Notas de IA sin aprobación humana</span><strong>{needsAI.length}</strong></li>
              <li className="flex justify-between"><Link href="/admin/notas?estado=programada" className="hover:underline">Programadas</Link><strong>{counts.programada}</strong></li>
            </ul>
            {drafts.slice(0, 3).map((d) => <p key={d.id} className="meta mt-2 truncate">• {DRAFT_KIND_LABEL[d.kind]}: {d.title}</p>)}
          </div>
          <div className="bg-surface p-4 ring-1 ring-line">
            <div className="flex items-baseline justify-between"><h2 className="font-sans text-xs font-bold uppercase tracking-[0.12em]">Lecturas · 14 días</h2><strong className="font-mono">{totalViews}</strong></div>
            <div className="mt-3 flex h-20 items-end gap-1" aria-label="Lecturas por día">
              {views.map((v) => <div key={v.day} title={`${v.day}: ${v.views}`} className="flex-1 bg-brand/80" style={{ height: `${Math.max(2, (v.views / max) * 100)}%` }} />)}
            </div>
            <p className="meta mt-2">Contador propio (sin cookies). Suscriptores al boletín: <strong>{subs}</strong></p>
          </div>
        </section>
      </div>

      <section className="bg-surface ring-1 ring-line">
        <header className="flex items-center justify-between border-b border-line px-4 py-2.5"><h2 className="font-sans text-xs font-bold uppercase tracking-[0.12em]">Estado de integraciones</h2><Link href="/admin/integraciones" className="meta hover:text-ink">Detalle →</Link></header>
        <ul className="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-4">
          {integ.map((i) => (
            <li key={i.key} className="bg-surface px-4 py-2.5 font-sans text-xs">
              <span className={`mr-2 inline-block h-2 w-2 rounded-full ${i.state === "activa" ? "bg-ok" : i.state === "sin_verificar" ? "bg-gold" : i.state === "pendiente" ? "bg-muted" : "bg-alert"}`} />
              {i.name}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
