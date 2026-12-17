"use client";
import { useState } from "react";
import type { Category } from "@/lib/types";
import { api, Toast } from "./ui";

export default function CategoriesEditor({ initial }: { initial: Category[] }) {
  const [list, setList] = useState(initial);
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" }>({ msg: "" });
  const upd = (i: number, p: Partial<Category>) => setList(list.map((c, j) => (j === i ? { ...c, ...p } : c)));
  async function save() {
    try { setList(await api<Category[]>("/api/admin/categories", { method: "PUT", json: list })); setToast({ msg: "Categorías guardadas." }); }
    catch (e) { setToast({ msg: (e as Error).message, tone: "error" }); }
  }
  return (
    <div>
      <Toast msg={toast.msg} tone={toast.tone} onClose={() => setToast({ msg: "" })} />
      <div className="overflow-x-auto bg-surface ring-1 ring-line">
        <table className="w-full min-w-[820px] font-sans text-sm">
          <thead className="border-b border-line text-left text-xs uppercase tracking-wider text-muted"><tr><th className="p-2">Orden</th><th className="p-2">Nombre</th><th className="p-2">URL</th><th className="p-2">Grupo</th><th className="p-2">Descripción</th><th className="p-2">Activa</th></tr></thead>
          <tbody className="divide-y divide-line">
            {list.map((c, i) => (
              <tr key={i}>
                <td className="p-2"><input type="number" className="input w-16" value={c.order} onChange={(e) => upd(i, { order: Number(e.target.value) })} /></td>
                <td className="p-2"><input className="input" value={c.name} onChange={(e) => upd(i, { name: e.target.value })} /></td>
                <td className="p-2"><input className="input" value={c.slug} onChange={(e) => upd(i, { slug: e.target.value })} /></td>
                <td className="p-2"><select className="input" value={c.group} onChange={(e) => upd(i, { group: e.target.value as Category["group"] })}><option value="region">Región</option><option value="tema">Tema</option></select></td>
                <td className="p-2"><input className="input" value={c.description} onChange={(e) => upd(i, { description: e.target.value })} /></td>
                <td className="p-2 text-center"><input type="checkbox" checked={c.active} onChange={(e) => upd(i, { active: e.target.checked })} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex gap-2">
        <button className="btn-ghost" onClick={() => setList([...list, { slug: "", name: "Nueva categoría", group: "tema", description: "", order: list.length + 20, active: true }])}>+ Agregar</button>
        <button className="btn-primary" onClick={save}>Guardar categorías</button>
      </div>
      <p className="meta mt-3">Cambiar la URL de una categoría existente rompe enlaces previos y reclasifica sus notas: hazlo con cuidado.</p>
    </div>
  );
}
