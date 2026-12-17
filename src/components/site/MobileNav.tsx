"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Category } from "@/lib/types";

export default function MobileNav({ regions, topics }: { regions: Category[]; topics: Category[] }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  return (
    <>
      <button onClick={() => setOpen(true)} className="inline-flex h-9 w-9 items-center justify-center text-ink" aria-label="Abrir menú de secciones" aria-expanded={open}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Secciones">
          <div className="absolute inset-0 bg-black/50 animate-fadeup" onClick={() => setOpen(false)} />
          <nav className="relative ml-0 h-full w-[86%] max-w-sm overflow-y-auto bg-paper p-6 shadow-2xl animate-fadeup">
            <div className="mb-6 flex items-center justify-between">
              <span className="kicker">Secciones</span>
              <button onClick={() => setOpen(false)} aria-label="Cerrar menú" className="text-2xl leading-none">×</button>
            </div>
            <form action="/buscar" className="mb-6">
              <input name="q" placeholder="Buscar noticias…" className="input" aria-label="Buscar" />
            </form>
            <p className="section-title mb-3">Noticias</p>
            <ul className="mb-6 space-y-2.5 font-serif text-lg">
              <li><Link onClick={() => setOpen(false)} href="/archivo?vista=hoy">Noticias del día</Link></li>
              <li><Link onClick={() => setOpen(false)} href="/archivo?vista=semana">De la semana</Link></li>
              <li><Link onClick={() => setOpen(false)} href="/archivo">Todo el mes</Link></li>
            </ul>
            <p className="section-title mb-3">Internacional</p>
            <ul className="mb-6 space-y-2.5">
              {regions.map((c) => (
                <li key={c.slug}><Link onClick={() => setOpen(false)} className="font-serif text-lg" href={`/seccion/${c.slug}`}>{c.name}</Link></li>
              ))}
            </ul>
            <p className="section-title mb-3">Temas</p>
            <ul className="mb-6 space-y-2.5">
              {topics.map((c) => (
                <li key={c.slug}><Link onClick={() => setOpen(false)} className="font-serif text-lg" href={`/seccion/${c.slug}`}>{c.name}</Link></li>
              ))}
            </ul>
            <p className="section-title mb-3">Herramientas</p>
            <ul className="space-y-2.5 font-serif text-lg">
              <li><Link onClick={() => setOpen(false)} href="/archivo#filtros">Archivo de meses anteriores</Link></li>
              <li><Link onClick={() => setOpen(false)} href="/lo-mas-relevante-2026">Lo más relevante de 2026</Link></li>
              <li><Link onClick={() => setOpen(false)} href="/radar" className="font-bold">ARGUS RADAR</Link></li>
              <li><Link onClick={() => setOpen(false)} href="/mapa">Mapa mundial</Link></li>
              <li><Link onClick={() => setOpen(false)} href="/mercados">Indicadores económicos</Link></li>
              <li><Link onClick={() => setOpen(false)} href="/videos">Videos</Link></li>
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}
