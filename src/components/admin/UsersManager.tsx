"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Role, User } from "@/lib/types";
import { ROLE_LABEL } from "@/lib/workflow";
import { api, Toast } from "./ui";

const ROLE_HELP: Record<Role, string> = {
  admin: "Todo, incluidos usuarios y configuración.",
  editor: "Edita y publica cualquier nota, verifica fuentes, aprueba IA.",
  reportero: "Crea y edita sus notas hasta «Pendiente de aprobación».",
  colaborador: "Crea borradores hasta «Redacción».",
};

export default function UsersManager({ users, me }: { users: Omit<User, "passwordHash">[]; me: string }) {
  const router = useRouter();
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" }>({ msg: "" });
  async function create(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = Object.fromEntries(new FormData(form));
    try { await api("/api/admin/users", { method: "POST", json: fd }); form.reset(); setToast({ msg: "Usuario creado." }); router.refresh(); }
    catch (err) { setToast({ msg: (err as Error).message, tone: "error" }); }
  }
  async function patch(id: string, p: Partial<User>) {
    try { await api(`/api/admin/users/${id}`, { method: "PATCH", json: p }); router.refresh(); }
    catch (err) { setToast({ msg: (err as Error).message, tone: "error" }); }
  }
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
      <Toast msg={toast.msg} tone={toast.tone} onClose={() => setToast({ msg: "" })} />
      <div className="overflow-x-auto bg-surface ring-1 ring-line">
        <table className="w-full min-w-[600px] font-sans text-sm">
          <thead className="border-b border-line text-left text-xs uppercase tracking-wider text-muted"><tr><th className="p-3">Nombre</th><th className="p-3">Correo</th><th className="p-3">Rol</th><th className="p-3">Estado</th></tr></thead>
          <tbody className="divide-y divide-line">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="p-3 font-medium">{u.name}{u.id === me && <span className="meta"> (tú)</span>}</td>
                <td className="p-3 text-muted">{u.email}</td>
                <td className="p-3"><select className="input" value={u.role} disabled={u.id === me} onChange={(e) => patch(u.id, { role: e.target.value as Role })}>{(Object.keys(ROLE_LABEL) as Role[]).map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}</select></td>
                <td className="p-3"><button disabled={u.id === me} className={`chip ${u.active ? "border-ok/50 text-ok" : "text-alert"}`} onClick={() => patch(u.id, { active: !u.active })}>{u.active ? "Activo" : "Desactivado"}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="space-y-4">
        <form onSubmit={create} className="space-y-3 bg-surface p-4 ring-1 ring-line">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.12em]">Agregar usuario</h2>
          <input name="name" required placeholder="Nombre" className="input" />
          <input name="email" type="email" required placeholder="Correo" className="input" />
          <select name="role" className="input" defaultValue="reportero">{(Object.keys(ROLE_LABEL) as Role[]).map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}</select>
          <input name="password" type="password" required minLength={10} placeholder="Contraseña inicial (mín. 10)" className="input" autoComplete="new-password" />
          <button className="btn-primary w-full">Crear usuario</button>
        </form>
        <div className="bg-surface p-4 font-sans text-xs ring-1 ring-line">
          <p className="label">Permisos por rol</p>
          <ul className="space-y-1.5">{(Object.keys(ROLE_HELP) as Role[]).map((r) => <li key={r}><strong>{ROLE_LABEL[r]}:</strong> {ROLE_HELP[r]}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}
