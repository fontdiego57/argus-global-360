import type { Metadata } from "next";
import ArticleCard from "@/components/site/ArticleCard";
import { publicQuery } from "@/lib/articles";
import { getCategories } from "@/lib/settings";
import { COUNTRIES, countryByIso3 } from "@/data/geo";

export const metadata: Metadata = { title: "Buscar", robots: { index: false } };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; categoria?: string; pais?: string; desde?: string; hasta?: string }> }) {
  const sp = await searchParams;
  const cats = await getCategories();
  const active = !!(sp.q || sp.categoria || sp.pais || sp.desde || sp.hasta);
  const { items, total } = active
    ? await publicQuery({ q: sp.q, category: sp.categoria || undefined, country: sp.pais || undefined, from: sp.desde ? new Date(sp.desde).toISOString() : undefined, to: sp.hasta ? new Date(sp.hasta + "T23:59:59").toISOString() : undefined, limit: 48 })
    : { items: [], total: 0 };
  return (
    <div className="container max-w-5xl pt-8">
      <h1 className="headline text-4xl">Buscar</h1>
      <form className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-6" role="search">
        <input name="q" defaultValue={sp.q} placeholder="Palabras clave" className="input lg:col-span-2" autoFocus aria-label="Palabras clave" />
        <select name="categoria" defaultValue={sp.categoria || ""} className="input" aria-label="Categoría">
          <option value="">Todas las secciones</option>
          {cats.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        <select name="pais" defaultValue={sp.pais || ""} className="input" aria-label="País">
          <option value="">Todos los países</option>
          {[...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name, "es")).map((c) => <option key={c.iso3} value={c.iso3}>{c.name}</option>)}
        </select>
        <input type="date" name="desde" defaultValue={sp.desde} className="input" aria-label="Desde" />
        <input type="date" name="hasta" defaultValue={sp.hasta} className="input" aria-label="Hasta" />
        <button className="btn-primary sm:col-span-2 lg:col-span-6 lg:justify-self-start">Buscar</button>
      </form>
      {active && (
        <p className="meta mt-6 border-b border-line pb-3">
          {total} resultado(s){sp.q && <> para «{sp.q}»</>}{sp.pais && <> · {countryByIso3(sp.pais)?.name}</>}
        </p>
      )}
      <div className="mt-6 space-y-6">
        {items.map((a) => <div key={a.id} className="border-b border-line pb-6"><ArticleCard a={a} variant="horizontal" /></div>)}
      </div>
      {active && !items.length && <p className="py-16 text-center font-serif text-xl">Sin resultados. Prueba con otros términos.</p>}
    </div>
  );
}
