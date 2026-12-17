import type { Metadata } from "next";
import Link from "next/link";
import ArticleImage from "@/components/site/ArticleImage";
import { Kicker } from "@/components/site/Badges";
import { publicQuery } from "@/lib/articles";
import { getCategories } from "@/lib/settings";
import type { Article } from "@/lib/types";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Archivo de noticias",
  description: "Todas las notas publicadas, ordenadas por la fecha del hecho, con filtros por mes, día y sección.",
  alternates: { canonical: "/archivo" },
};

const PAGE = 20;
const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
type Search = { mes?: string; dia?: string; seccion?: string; pagina?: string; vista?: string };
type Vista = "hoy" | "semana" | "mes";
const VISTAS: { v: Vista; label: string }[] = [
  { v: "hoy", label: "Noticias del día" },
  { v: "semana", label: "De la semana" },
  { v: "mes", label: "Todo el mes" },
];

const when = (a: Article) => a.eventDate || a.publishedAt || a.updatedAt;
const cdmxDay = (iso: string) => new Date(iso).toLocaleDateString("en-CA", { timeZone: "America/Mexico_City" }); // AAAA-MM-DD
const dayLabel = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

export default async function ArchivePage({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const cats = await getCategories();
  const seccion = cats.some((c) => c.slug === sp.seccion) ? sp.seccion : undefined;
  const vista: Vista = sp.vista === "hoy" || sp.vista === "semana" ? sp.vista : "mes";

  // Todas las notas publicadas: las de meses anteriores nunca se borran del archivo.
  const { items: all } = await publicQuery({ category: seccion, limit: 5000 });
  const today = cdmxDay(new Date().toISOString());
  // Meses con notas, para el selector.
  const months = [...new Set(all.map((a) => cdmxDay(when(a)).slice(0, 7)))].sort().reverse();
  // Mes por omisión: el actual; si aún no tiene notas, el más reciente que sí tenga.
  const mes = /^\d{4}-\d{2}$/.test(sp.mes || "") ? sp.mes! : months.includes(today.slice(0, 7)) ? today.slice(0, 7) : months[0] || today.slice(0, 7);
  const [y, m] = mes.split("-").map(Number);

  // Notas del mes (por fecha del hecho, en horario del centro de México).
  const inMonth = all.filter((a) => cdmxDay(when(a)).startsWith(mes));
  const days = [...new Set(inMonth.map((a) => cdmxDay(when(a))))].sort().reverse();
  const dia = sp.dia && days.includes(sp.dia) ? sp.dia : undefined;

  // Vistas rápidas: hoy (o el día más reciente con notas) y últimos 7 días.
  const allDays = [...new Set(all.map((a) => cdmxDay(when(a))))].sort().reverse();
  const hoy = allDays.includes(today) ? today : allDays.find((d) => d <= today) || today;
  const weekStart = cdmxDay(new Date(new Date(`${hoy}T12:00:00Z`).getTime() - 6 * 86400_000).toISOString());
  const filtered =
    vista === "hoy" ? all.filter((a) => cdmxDay(when(a)) === hoy)
    : vista === "semana" ? all.filter((a) => { const d = cdmxDay(when(a)); return d >= weekStart && d <= hoy; })
    : dia ? inMonth.filter((a) => cdmxDay(when(a)) === dia) : inMonth;
  const title =
    vista === "hoy" ? (hoy === today ? "Noticias del día" : `Noticias del ${dayLabel(hoy)}`)
    : vista === "semana" ? "Noticias de la semana"
    : `Noticias de ${MONTHS[m - 1]} de ${y}`;
  const dek =
    vista === "hoy" ? (hoy === today ? "Las notas de hoy, según la fecha de los hechos." : `Aún no hay notas con fecha de hoy; mostramos las del día más reciente (${dayLabel(hoy)}).`)
    : vista === "semana" ? `Del ${dayLabel(weekStart)} al ${dayLabel(hoy)}, según la fecha de los hechos.`
    : "Todas las notas del mes, ordenadas por la fecha en que ocurrieron los hechos. Cada una cita al menos dos fuentes verificables.";

  const page = Math.max(1, Number(sp.pagina) || 1);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const slice = filtered.slice((page - 1) * PAGE, page * PAGE);
  const groups = slice.reduce<Record<string, Article[]>>((acc, a) => ((acc[cdmxDay(when(a))] ||= []).push(a), acc), {});

  const qs = (patch: Partial<Search>) => {
    const base = vista === "mes" ? { mes: sp.mes ? mes : undefined, dia, seccion } : { vista, seccion };
    const p = new URLSearchParams(Object.entries({ ...base, ...patch }).filter(([, v]) => v) as [string, string][]);
    const q = p.toString();
    return q ? `/archivo?${q}` : "/archivo";
  };
  const sectionsInMonth = cats.filter((c) => all.some((a) => (a.category === c.slug || a.regions.includes(c.slug))));

  return (
    <div className="container pt-8">
      <header className="border-b-2 border-ink pb-5">
        <p className="kicker">Archivo</p>
        <h1 className="headline mt-1 text-4xl md:text-5xl first-letter:uppercase">{title}</h1>
        <p className="dek mt-2 text-lg">{dek}</p>
      </header>

      <nav className="mt-4 flex gap-2 overflow-x-auto pb-1 font-sans text-sm" aria-label="Periodo">
        {VISTAS.map((x) => (
          <Link key={x.v} href={x.v === "mes" ? qs({ vista: undefined, dia: undefined, pagina: undefined }) : `/archivo?vista=${x.v}${seccion ? `&seccion=${seccion}` : ""}`}
            aria-current={vista === x.v ? "page" : undefined}
            className={`shrink-0 rounded-full border px-4 py-1.5 font-semibold ${vista === x.v ? "border-brand bg-brand text-brand-ink" : "border-line"}`}>{x.label}</Link>
        ))}
      </nav>


      {vista === "mes" && <div className="mt-3 flex gap-2 overflow-x-auto pb-1 font-sans text-xs" aria-label="Días con notas">
        <Link href={qs({ dia: undefined, pagina: undefined })} className={`shrink-0 rounded-full border px-3 py-1 ${!dia ? "border-brand bg-brand text-brand-ink" : "border-line"}`}>Todo el mes · {inMonth.length}</Link>
        {days.map((d) => (
          <Link key={d} href={qs({ dia: d, pagina: undefined })} className={`shrink-0 rounded-full border px-3 py-1 ${dia === d ? "border-brand bg-brand text-brand-ink" : "border-line"}`}>
            {Number(d.slice(8))} · {inMonth.filter((a) => cdmxDay(when(a)) === d).length}
          </Link>
        ))}
      </div>}

      <p className="meta mt-3 flex flex-wrap gap-x-3">
        <span>{filtered.length} nota(s){seccion ? ` en ${cats.find((c) => c.slug === seccion)?.name}` : ""}</span>
        <a href="#filtros" className="font-semibold text-brand">Otro mes o sección ↓</a>
      </p>

      {slice.length === 0 ? (
        <p className="py-20 text-center font-serif text-2xl">No hay notas con estos filtros.</p>
      ) : (
        Object.entries(groups).map(([d, list]) => (
          <section key={d} className="mt-8" aria-labelledby={`d-${d}`}>
            <h2 id={`d-${d}`} className="section-title mb-4 capitalize">{dayLabel(d)}</h2>
            <ul className="divide-y divide-line">
              {list.map((a) => (
                <li key={a.id} className="grid grid-cols-[96px_1fr] gap-4 py-4 sm:grid-cols-[160px_1fr]">
                  <Link href={`/noticia/${a.slug}`} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
                    <ArticleImage a={a} className="aspect-[4/3] w-full" sizes="160px" label={false} />
                  </Link>
                  <div>
                    <Kicker a={{ ...a, breaking: false }} />
                    <Link href={`/noticia/${a.slug}`} className="card-link"><h3 className="headline mt-1 text-lg leading-snug md:text-xl">{a.title}</h3></Link>
                    <p className="mt-1 line-clamp-2 font-sans text-sm text-muted">{a.subtitle}</p>
                    <p className="meta mt-1">{a.sources.length} fuentes</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}

      {pages > 1 && (
        <nav className="mt-12 flex items-center justify-center gap-2 font-sans text-sm" aria-label="Paginación">
          {page > 1 && <Link className="btn-ghost" href={qs({ pagina: String(page - 1) })}>← Anterior</Link>}
          <span className="px-3 text-muted">Página {page} de {pages}</span>
          {page < pages && <Link className="btn-ghost" href={qs({ pagina: String(page + 1) })}>Siguiente →</Link>}
        </nav>
      )}

      <section id="filtros" className="mt-12 scroll-mt-24 border-t-2 border-ink pt-5" aria-labelledby="filtros-t">
        <h2 id="filtros-t" className="section-title">Buscar en el archivo</h2>
        <p className="meta mt-2">Las notas de meses anteriores se conservan: elige el mes, el día o la sección.</p>
        <form action="/archivo" className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]" aria-label="Filtrar archivo">
          <select name="mes" defaultValue={mes} className="input" aria-label="Mes">
            {(months.length ? months : [mes]).map((x) => { const [yy, mm] = x.split("-").map(Number); return <option key={x} value={x}>{MONTHS[mm - 1]} {yy}</option>; })}
          </select>
          <select name="dia" defaultValue={dia || ""} className="input" aria-label="Día">
            <option value="">Todos los días</option>
            {days.map((d) => <option key={d} value={d}>{dayLabel(d)}</option>)}
          </select>
          <select name="seccion" defaultValue={seccion || ""} className="input" aria-label="Sección">
            <option value="">Todas las secciones</option>
            {sectionsInMonth.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
          <button className="btn-primary">Filtrar</button>
        </form>
        <form action="/buscar" className="mt-3 flex gap-3" role="search">
          <input name="q" placeholder="Buscar por palabra en todas las notas…" className="input" aria-label="Buscar en todas las notas" />
          <button className="btn-ghost shrink-0">Buscar</button>
        </form>
      </section>

      <p className="mt-10 border-t border-line pt-6 font-sans text-sm">
        ¿Buscas el panorama completo? <Link href="/lo-mas-relevante-2026" className="font-semibold text-brand">Lo más relevante de 2026 →</Link>
      </p>
    </div>
  );
}
