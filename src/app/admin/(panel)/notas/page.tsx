import Link from "next/link";
import { repo } from "@/lib/db";
import { STATUS_LABEL } from "@/lib/workflow";
import { WORKFLOW_STATUSES, type WorkflowStatus } from "@/lib/types";
import { fmtDateTime } from "@/lib/format";
import { categoryName } from "@/lib/social";
import { StatusBadge } from "@/components/admin/ui";

export default async function NotesList({ searchParams }: { searchParams: Promise<{ estado?: string; q?: string }> }) {
  const sp = await searchParams;
  const status = WORKFLOW_STATUSES.includes(sp.estado as WorkflowStatus) ? (sp.estado as WorkflowStatus) : undefined;
  const { items, total } = await repo().listArticles({ status, q: sp.q || undefined, sort: "updated", limit: 300 });
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <h1 className="headline text-3xl">Notas <span className="font-sans text-base font-normal text-muted">({total})</span></h1>
        <Link href="/admin/notas/nueva" className="btn-primary">+ Nueva nota</Link>
      </div>
      <form className="mb-4 flex flex-wrap gap-2">
        <input name="q" defaultValue={sp.q} placeholder="Buscar por titular o texto" className="input max-w-xs" />
        <select name="estado" defaultValue={status || ""} className="input max-w-[14rem]">
          <option value="">Todos los estados</option>
          {WORKFLOW_STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
        </select>
        <button className="btn-ghost">Filtrar</button>
      </form>
      <div className="overflow-x-auto bg-surface ring-1 ring-line">
        <table className="w-full min-w-[760px] font-sans text-sm">
          <thead className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
            <tr><th className="p-3">Titular</th><th className="p-3">Estado</th><th className="p-3">Sección</th><th className="p-3">Marcas</th><th className="p-3">Actualizada</th><th className="p-3 text-right">Lecturas</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {items.map((a) => (
              <tr key={a.id} className="hover:bg-paper">
                <td className="max-w-md p-3"><Link href={`/admin/notas/${a.id}`} className="font-medium hover:underline">{a.title || "(sin titular)"}</Link><p className="meta truncate">/{a.slug}</p></td>
                <td className="p-3"><StatusBadge s={a.status} /></td>
                <td className="p-3 text-muted">{categoryName(a.category)}</td>
                <td className="space-x-1 p-3 text-[10px] font-bold uppercase">
                  {a.breaking && <span className="text-alert">Última hora</span>}
                  {a.featured && <span className="text-brand">Destacada</span>}
                  {a.aiGenerated && <span className={a.aiApprovedBy ? "text-ok" : "text-gold"}>IA{a.aiApprovedBy ? " ✓" : " · revisar"}</span>}
                  {a.isDemo && <span className="text-gold">Demo</span>}
                </td>
                <td className="whitespace-nowrap p-3 text-muted">{fmtDateTime(a.updatedAt)}</td>
                <td className="p-3 text-right font-mono">{a.views}</td>
              </tr>
            ))}
            {!items.length && <tr><td colSpan={6} className="p-8 text-center text-muted">No hay notas con estos filtros.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
