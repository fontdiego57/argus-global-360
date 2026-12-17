"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Role } from "@/lib/types";

const ITEMS: { href: string; label: string; roles?: Role[] }[] = [
  { href: "/admin", label: "Tablero" },
  { href: "/admin/notas", label: "Notas" },
  { href: "/admin/notas/nueva", label: "Nueva nota" },
  { href: "/admin/ia", label: "Cola de IA" },
  { href: "/admin/redes", label: "Instagram y redes" },
  { href: "/admin/medios", label: "Fotos y videos" },
  { href: "/admin/estadisticas", label: "Estadísticas" },
  { href: "/admin/categorias", label: "Categorías", roles: ["admin", "editor"] },
  { href: "/admin/usuarios", label: "Usuarios", roles: ["admin"] },
  { href: "/admin/integraciones", label: "Integraciones" },
  { href: "/admin/configuracion", label: "Configuración", roles: ["admin"] },
];

export default function AdminNav({ role }: { role: Role }) {
  const path = usePathname();
  return (
    <nav className="scrollbar-none flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible" aria-label="Panel">
      {ITEMS.filter((i) => !i.roles || i.roles.includes(role)).map((i) => {
        const active = i.href === "/admin" ? path === "/admin" : path === i.href || (path.startsWith(i.href + "/") && i.href !== "/admin/notas/nueva" && !(i.href === "/admin/notas" && path === "/admin/notas/nueva"));
        return (
          <Link key={i.href} href={i.href} className={`shrink-0 rounded-sm px-3 py-2 font-sans text-sm ${active ? "bg-ink font-semibold text-paper" : "text-ink hover:bg-line/60"}`}>
            {i.label}
          </Link>
        );
      })}
    </nav>
  );
}
