import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/site/ArticleCard";
import AdSlot from "@/components/site/AdSlot";
import InvestDisclaimer, { MARKET_CATEGORIES } from "@/components/site/InvestDisclaimer";
import { MetalsPanel } from "@/components/site/Markets";
import { publicQuery } from "@/lib/articles";
import { getCategories } from "@/lib/settings";
import type { ArticleKind } from "@/lib/types";

export const revalidate = 60;
const PAGE = 24;
const KINDS: { v: ArticleKind | ""; label: string }[] = [
  { v: "", label: "Todo" }, { v: "noticia", label: "Noticias" }, { v: "analisis", label: "Análisis" }, { v: "breve", label: "Breves" }, { v: "explicador", label: "Explicadores" },
];
const PERIODS = [{ v: "", label: "Cualquier fecha" }, { v: "1", label: "Últimas 24 h" }, { v: "7", label: "Última semana" }, { v: "30", label: "Último mes" }, { v: "365", label: "Último año" }];

type Params = { slug: string };
type Search = { tipo?: string; periodo?: string; q?: string; region?: string; pagina?: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const c = (await getCategories()).find((x) => x.slug === slug);
  if (!c) return {};
  return { title: c.name, description: c.description, alternates: { canonical: `/seccion/${slug}` } };
}

export default async function SectionPage({ params, searchParams }: { params: Promise<Params>; searchParams: Promise<Search> }) {
  const { slug } = await params;
  const sp = await searchParams;
  const cats = await getCategories();
  const cat = cats.find((c) => c.slug === slug);
  if (!cat) notFound();
  const page = Math.max(1, Number(sp.pagina) || 1);
  const from = sp.periodo ? new Date(Date.now() - Number(sp.periodo) * 86400_000).toISOString() : undefined;
  const { items, total } = await publicQuery({
    category: slug, kind: (sp.tipo || undefined) as ArticleKind | undefined, q: sp.q || undefined, from,
    region: sp.region || undefined, limit: PAGE, offset: (page - 1) * PAGE,
  });
  const pages = Math.ceil(total / PAGE);
  const qs = (patch: Partial<Search>) => {
    const p = new URLSearchParams(Object.entries({ ...sp, ...patch }).filter(([, v]) => v) as [string, string][]);
    const s = p.toString();
    return s ? `?${s}` : "";
  };
  const [first, ...rest] = items;
  const filtered = !!(sp.q || sp.tipo || sp.periodo || sp.region);

  return (
    <div className="container pt-8">
      <header className="border-b-2 border-ink pb-5">
        <p className="kicker">{cat.group === "region" ? "Internacional" : "Temas"}</p>
        <h1 className="headline mt-1 text-4xl md:text-5xl">{cat.name}</h1>
        <p className="dek mt-2 text-lg">{cat.description}</p>
      </header>
      {slug === "metales-preciosos" && <div className="mt-6"><MetalsPanel /></div>}
      {MARKET_CATEGORIES.includes(slug) && <InvestDisclaimer className="mt-4" />}

      <p className="meta mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span>{total} nota(s){sp.q ? ` para «${sp.q}»` : ""}</span>
        {filtered ? <Link href={`/seccion/${slug}`} className="font-semibold text-brand">Quitar filtros</Link> : null}
        <a href="#filtros" className="font-semibold text-brand">Buscar y filtrar ↓</a>
      </p>

      {items.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-serif text-2xl">No hay notas con estos filtros.</p>
          <Link href={`/seccion/${slug}`} className="mt-3 inline-block font-sans text-sm font-semibold text-brand">Quitar filtros</Link>
        </div>
      ) : (
        <>
          {page === 1 && first && (
            <div className="mt-6 grid gap-8 border-b border-line pb-8 lg:grid-cols-12">
              <div className="lg:col-span-8"><ArticleCard a={first} variant="lead" priority /></div>
              <div className="space-y-5 lg:col-span-4">{rest.slice(0, 3).map((a) => <div key={a.id} className="border-b border-line pb-5 last:border-0"><ArticleCard a={a} variant="text" /></div>)}</div>
            </div>
          )}
          <AdSlot id={`seccion-${slug}`} />
          <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {(page === 1 ? rest.slice(3) : items).map((a) => <ArticleCard key={a.id} a={a} />)}
          </div>
        </>
      )}

      {pages > 1 && (
        <nav className="mt-12 flex items-center justify-center gap-2 font-sans text-sm" aria-label="Paginación">
          {page > 1 && <Link className="btn-ghost" href={qs({ pagina: String(page - 1) })}>← Anterior</Link>}
          <span className="px-3 text-muted">Página {page} de {pages}</span>
          {page < pages && <Link className="btn-ghost" href={qs({ pagina: String(page + 1) })}>Siguiente →</Link>}
        </nav>
      )}

      <section id="filtros" className="mt-12 scroll-mt-24 border-t-2 border-ink pt-5" aria-labelledby="filtros-t">
        <h2 id="filtros-t" className="section-title">Buscar y filtrar en {cat.name}</h2>
        <form className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto_auto]" role="search" aria-label={`Filtrar ${cat.name}`}>
          <input name="q" defaultValue={sp.q} placeholder={`Buscar en ${cat.name}…`} className="input" aria-label="Buscar en la sección" />
          <select name="tipo" defaultValue={sp.tipo || ""} className="input" aria-label="Tipo de contenido">{KINDS.map((k) => <option key={k.v} value={k.v}>{k.label}</option>)}</select>
          <select name="periodo" defaultValue={sp.periodo || ""} className="input" aria-label="Periodo">{PERIODS.map((k) => <option key={k.v} value={k.v}>{k.label}</option>)}</select>
          {cat.group === "tema" ? (
            <select name="region" defaultValue={sp.region || ""} className="input" aria-label="Región">
              <option value="">Todas las regiones</option>
              {cats.filter((c) => c.group === "region").map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          ) : <span className="hidden lg:block" />}
          <button className="btn-primary">Filtrar</button>
        </form>
        <p className="meta mt-3">Las notas anteriores no se borran: búscalas aquí o en el <Link href="/archivo" className="font-semibold text-brand">Archivo</Link>.</p>
      </section>
    </div>
  );
}
