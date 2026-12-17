import Link from "next/link";
import { yearTitle } from "@/lib/format";
import LeadRotator from "@/components/site/LeadRotator";
import ArticleCard from "@/components/site/ArticleCard";
import { Kicker } from "@/components/site/Badges";
import AdSlot from "@/components/site/AdSlot";
import { MarketsStrip, MarketsGrid, MetalsPanel } from "@/components/site/Markets";
import NewsletterForm from "@/components/site/NewsletterForm";
import SocialLinks from "@/components/site/SocialLinks";
import MapClient from "@/components/site/MapClient";
import VideoEmbed from "@/components/site/VideoEmbed";
import { mostRead, publicQuery, publishDueScheduled } from "@/lib/articles";
import { getCategories, getSettings } from "@/lib/settings";
import { fmtDate, fmtTime, todayLong } from "@/lib/format";
import ArticleImage from "@/components/site/ArticleImage";
import { categoryName } from "@/lib/social";
import { toMapItems } from "@/lib/mapItems";
import type { Article } from "@/lib/types";

export const revalidate = 60;

export default async function Home() {
  await publishDueScheduled().catch(() => 0);
  const [s, cats, { items: everything }, read] = await Promise.all([getSettings(), getCategories(), publicQuery({ limit: 200 }), mostRead(5)]);
  if (!everything.length) return <EmptyHome />;
  // Los recuentos anuales van en su propio bloque; el flujo de portada es la actualidad.
  const all = everything.filter((a) => !a.highlightYear);
  const yearTop = everything.filter((a) => a.highlightYear === 2026).sort((a, b) => (b.eventDate || "").localeCompare(a.eventDate || ""));

  const used = new Set<string>();
  const take = (list: Article[], n: number) => {
    const out = list.filter((a) => !used.has(a.id)).slice(0, n);
    out.forEach((a) => used.add(a.id));
    return out;
  };
  const featured = all.filter((a) => a.featured);
  // Nota principal rotativa: destacadas y de última hora de las últimas 24 h (completando con las más recientes);
  // en la página cambia sola cada 30 segundos (LeadRotator), sin recargar.
  const pubT = (a: Article) => Date.parse(a.publishedAt || a.createdAt) || 0;
  const now = Date.now();
  const fresh = all.filter((a) => now - pubT(a) <= 86_400_000).sort((a, b) => pubT(b) - pubT(a));
  const leads = take(
    [...fresh.filter((a) => a.featured || a.breaking), ...fresh, ...featured, ...all].filter((a, i, arr) => arr.findIndex((b) => b.id === a.id) === i),
    6,
  );
  const secondary = take([...featured, ...all], 2);
  const rail = take(all, 5);
  const latest = all.slice(0, 12);
  const analysis = all.filter((a) => a.kind === "analisis" || a.kind === "explicador").slice(0, 3);
  const mexico = all.filter((a) => a.regions.includes("mexico") || a.category === "politica-mexicana" || a.category === "mexico").filter((a) => !leads.some((l) => l.id === a.id)).slice(0, 4);
  const withVideo = all.filter((a) => a.videos.length).slice(0, 3);
  // Sin lecturas suficientes no se inventa un ranking: se muestra una selección editorial, rotulada como tal.
  const picks = read.real ? read.items : [...all.filter((a) => a.featured || a.kind === "analisis" || a.kind === "explicador"), ...all].filter((a, i, arr) => arr.findIndex((b) => b.id === a.id) === i).slice(0, 5);
  const brief = all.slice(0, 6).filter((a) => a.summary[0]);
  const regionsCount = cats.filter((c) => c.group === "region");
  const blocks = [
    { slug: "metales-preciosos", title: "Oro y metales preciosos" },
    { slug: "trading", title: "Trading y mercados" },
    { slug: "economia", title: "Economía" },
    { slug: "geopolitica", title: "Geopolítica" },
    { slug: "seguridad", title: "Seguridad" },
    { slug: "tecnologia", title: "Tecnología e IA" },
  ].map((b) => ({ ...b, items: all.filter((a) => a.category === b.slug).slice(0, 4) })).filter((b) => b.items.length > 0);

  return (
    <>
      <MarketsStrip />
      <div className="container pt-6 md:pt-8">
        {/* Portada: nota principal + secundarias */}
        <section className="grid gap-8 lg:grid-cols-12" aria-label="Noticias principales">
          <div className="lg:col-span-8 lg:border-r lg:border-line lg:pr-8">
            <LeadRotator titles={leads.map((a) => a.title)}>
              {leads.map((a, k) => <ArticleCard key={a.id} a={a} variant="lead" priority={k === 0} />)}
            </LeadRotator>
          </div>
          <div className="space-y-6 lg:col-span-4">
            {secondary.map((a) => <div key={a.id} className="border-b border-line pb-6"><ArticleCard a={a} variant="compact" /></div>)}
            {rail.map((a) => <div key={a.id} className="border-b border-line pb-5 last:border-0"><ArticleCard a={a} variant="text" /></div>)}
          </div>
        </section>

        <div className="mt-8"><MetalsPanel /></div>

        {yearTop.length > 0 && (
          <section className="mt-10 border-y-2 border-ink py-6" aria-labelledby="anio-t">
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h2 id="anio-t" className="section-title">Lo más relevante de 2026</h2>
              <Link href="/lo-mas-relevante-2026" className="shrink-0 font-sans text-sm font-semibold text-brand">Ver los {yearTop.length} →</Link>
            </div>
            <ol className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
              {yearTop.slice(0, 8).map((a) => (
                <li key={a.id} className="w-64 shrink-0 snap-start md:w-auto">
                  <p className="font-mono text-xs uppercase text-muted">{fmtDate(a.eventDate, { day: "numeric", month: "short", year: undefined })}</p>
                  <Link href={`/noticia/${a.slug}`} className="card-link"><h3 className="headline mt-1 text-base leading-snug">{yearTitle(a.title)}</h3></Link>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="mt-10" aria-labelledby="todas-t">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 id="todas-t" className="section-title">Todas las noticias de diciembre</h2>
            <Link href="/archivo" className="shrink-0 font-sans text-sm font-semibold text-brand">Archivo completo →</Link>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {all.slice(0, 18).map((a) => (
              <li key={a.id} className="flex gap-3 border-b border-line py-3">
                <Link href={`/noticia/${a.slug}`} className="block w-24 shrink-0" tabIndex={-1} aria-hidden="true">
                  <ArticleImage a={a} className="aspect-[4/3] w-full" sizes="96px" label={false} />
                </Link>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase text-muted">{fmtDate(a.eventDate || a.publishedAt, { day: "numeric", month: "short", year: undefined })} · {categoryName(a.category)}</p>
                  <Link href={`/noticia/${a.slug}`} className="card-link"><h3 className="headline text-[15px] leading-snug">{a.title}</h3></Link>
                </div>
              </li>
            ))}
          </ul>
          {all.length > 18 && <p className="mt-4 text-center"><Link href="/archivo" className="btn-ghost">Ver las {all.length} notas del mes</Link></p>}
        </section>

        <AdSlot id="portada-superior" />

        {/* Cronología, resumen, más leídas */}
        <section className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="section-title mb-4">Lo más reciente <span className="font-normal normal-case tracking-normal text-muted">· cronología</span></h2>
            <ol className="relative border-l border-line">
              {latest.map((a) => (
                <li key={a.id} className="mb-5 ml-4">
                  <span className={`absolute -left-[5px] mt-1.5 h-2.5 w-2.5 rounded-full border-2 border-paper ${a.breaking ? "bg-alert" : "bg-ink"}`} aria-hidden="true" />
                  <time className="font-mono text-xs text-muted" dateTime={a.eventDate || a.publishedAt || undefined}>{a.eventDate ? fmtDate(a.eventDate, { day: "numeric", month: "short", year: undefined }) : fmtTime(a.publishedAt)}</time>
                  <Link href={`/noticia/${a.slug}`} className="card-link mt-0.5 block">
                    <h3 className="headline text-[1.0625rem] leading-snug">{a.title}</h3>
                  </Link>
                  <div className="mt-1"><Kicker a={{ ...a, breaking: false, developing: false }} /></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-4">
            <div className="bg-brand p-6 text-brand-ink dark:bg-surface dark:text-ink">
              <p className="font-sans text-2xs font-bold uppercase tracking-[0.16em] opacity-80">Resumen del día</p>
              <p className="mt-1 font-serif text-2xl font-semibold leading-tight">{todayLong()}</p>
              <ul className="mt-5 space-y-3.5">
                {brief.map((a) => (
                  <li key={a.id} className="border-t border-current/20 pt-3 font-sans text-[15px] leading-snug" style={{ borderColor: "rgb(255 255 255 / .18)" }}>
                    <Link href={`/noticia/${a.slug}`} className="hover:underline"><strong className="font-semibold">{a.title.split(/[:,—]/)[0]}.</strong> <span className="opacity-85">{a.summary[0]}</span></Link>
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-sans text-[11px] opacity-70">Elaborado a partir de los resúmenes ejecutivos de nuestras notas publicadas.</p>
            </div>
          </div>
          <div className="md:col-span-2 lg:col-span-3">
            <h2 className="section-title mb-4">{read.real ? "Más leídas" : "Selección del editor"}</h2>
            {picks.length > 0 && (
              <ol className="space-y-4">
                {picks.map((a, i) => (
                  <li key={a.id} className="flex gap-3 border-b border-line pb-4 last:border-0">
                    <span className="font-serif text-3xl font-bold leading-none text-brand/40">{i + 1}</span>
                    <Link href={`/noticia/${a.slug}`} className="card-link"><h3 className="headline text-base leading-snug">{a.title}</h3></Link>
                  </li>
                ))}
              </ol>
            )}
            <AdSlot id="portada-lateral" size="rectangle" />
          </div>
        </section>
      </div>

      {/* Análisis */}
      {analysis.length > 0 && (
        <section className="mt-12 bg-ink py-12 text-paper dark:bg-surface dark:text-ink" aria-labelledby="analisis-t">
          <div className="container">
            <div className="flex items-end justify-between border-b border-paper/20 pb-3 dark:border-line">
              <h2 id="analisis-t" className="font-serif text-3xl font-semibold">Análisis geopolítico</h2>
              <Link href="/seccion/geopolitica" className="font-sans text-sm font-semibold opacity-80 hover:opacity-100">Más análisis →</Link>
            </div>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {analysis.map((a) => (
                <Link key={a.id} href={`/noticia/${a.slug}`} className="group block">
                  <p className="font-sans text-2xs font-bold uppercase tracking-[0.16em] text-gold">{a.kind === "explicador" ? "Explicador" : "Análisis"}{a.isDemo && " · Demostración"}</p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold leading-tight group-hover:underline">{a.title}</h3>
                  <p className="mt-2 font-serif text-[15px] leading-snug opacity-75">{a.subtitle}</p>
                  <p className="mt-3 font-sans text-xs opacity-60">{a.authorName}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="container">
        {/* México */}
        {mexico.length > 0 && (
          <section className="mt-12" aria-labelledby="mx-t">
            <div className="mb-5 flex items-end justify-between">
              <h2 id="mx-t" className="section-title flex-1">México</h2>
              <Link href="/seccion/mexico" className="ml-4 font-sans text-sm font-semibold text-brand">Ver sección →</Link>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{mexico.map((a) => <ArticleCard key={a.id} a={a} variant="compact" />)}</div>
          </section>
        )}

        {/* Bloques por sección */}
        {blocks.map((b) => (
          <section key={b.slug} className="mt-12" aria-labelledby={`b-${b.slug}`}>
            <div className="mb-5 flex items-end justify-between">
              <h2 id={`b-${b.slug}`} className="section-title flex-1">{b.title}</h2>
              <Link href={`/seccion/${b.slug}`} className="ml-4 font-sans text-sm font-semibold text-brand">Ver sección →</Link>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{b.items.map((a) => <ArticleCard key={a.id} a={a} variant="compact" />)}</div>
          </section>
        ))}

        {/* Mapa */}
        <section className="mt-14" aria-labelledby="mapa-t">
          <div className="mb-5 flex items-end justify-between">
            <h2 id="mapa-t" className="section-title flex-1">El mundo hoy</h2>
            <Link href="/mapa" className="ml-4 font-sans text-sm font-semibold text-brand">Explorar el mapa →</Link>
          </div>
          <Link href="/radar" className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded border border-line bg-[#0b1220] px-4 py-3 text-white hover:border-brand">
            <span>
              <span className="block font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#60a5fa]">Argus Radar</span>
              <span className="block font-sans text-sm text-slate-300">Monitoreo en mapa: conflictos, desastres, economía y México, con fuentes y estado de verificación. Se actualiza cada 30 minutos.</span>
            </span>
            <span className="shrink-0 rounded bg-[#2563eb] px-3 py-1.5 font-sans text-sm font-semibold">Abrir Radar →</span>
          </Link>
          <MapClient items={toMapItems(all)} categories={cats} height="h-[300px] md:h-[420px]" compact />
          <p className="meta mt-2">{regionsCount.length} regiones cubiertas · selecciona un punto para abrir la nota.</p>
        </section>

        {/* Indicadores y videos */}
        <section className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className={withVideo.length ? "lg:col-span-7" : "lg:col-span-12"}>
            <div className="mb-5 flex items-end justify-between">
              <h2 className="section-title flex-1">Indicadores económicos</h2>
              <Link href="/mercados" className="ml-4 font-sans text-sm font-semibold text-brand">Detalle →</Link>
            </div>
            <MarketsGrid />
          </div>
          {withVideo.length > 0 && (
            <div className="lg:col-span-5">
              <h2 className="section-title mb-5">Videos</h2>
              {withVideo.map((a) => <div key={a.id}><VideoEmbed url={a.videos[0].url} title={a.videos[0].title} credit={a.videos[0].credit} /><Link href={`/noticia/${a.slug}`} className="headline -mt-4 block text-lg">{a.title}</Link></div>)}
            </div>
          )}
        </section>

        {/* Newsletter */}
        <section id="newsletter" className="mt-14 grid gap-8 border-y-2 border-ink py-10 md:grid-cols-2">
          <div>
            <p className="kicker">Boletín diario</p>
            <h2 className="headline mt-2 text-3xl">Lo que importa del mundo, explicado para México</h2>
            <p className="dek mt-2 text-lg">Un correo cada mañana con las claves geopolíticas y económicas del día.</p>
          </div>
          <div className="self-center">
            <NewsletterForm />
            {Object.values(s.social).some(Boolean) && <div className="mt-6"><p className="label">Síguenos</p><SocialLinks s={s} /></div>}
          </div>
        </section>
      </div>
    </>
  );
}

function EmptyHome() {
  return (
    <div className="container py-24 text-center">
      <h1 className="headline text-4xl">Aún no hay notas publicadas</h1>
      <p className="dek mt-3 text-lg">Publica tu primera nota desde el panel de redacción.</p>
      <Link href="/admin" className="btn-primary mt-6">Ir al panel</Link>
    </div>
  );
}
