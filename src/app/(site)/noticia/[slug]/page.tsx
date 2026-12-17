import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ArticleImage from "@/components/site/ArticleImage";
import ArticleBody from "@/components/site/ArticleBody";
import ArticleCard from "@/components/site/ArticleCard";
import { Kicker, DemoBadge } from "@/components/site/Badges";
import ShareButtons from "@/components/site/ShareButtons";
import InvestDisclaimer, { MARKET_CATEGORIES } from "@/components/site/InvestDisclaimer";
import { MetalsPanel } from "@/components/site/Markets";
import ViewTracker from "@/components/site/ViewTracker";
import VideoEmbed from "@/components/site/VideoEmbed";
import NewsletterForm from "@/components/site/NewsletterForm";
import AdSlot from "@/components/site/AdSlot";
import { getPublicArticle, publicQuery } from "@/lib/articles";
import { getSettings } from "@/lib/settings";
import { fmtDate, fmtDateTime } from "@/lib/format";
import { readingTime, excerpt } from "@/lib/text";
import { JsonLd, newsArticleJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/config/site";
import { countryByIso3 } from "@/data/geo";
import { categoryName } from "@/lib/social";
import type { Article } from "@/lib/types";

export const revalidate = 60;
type P = { params: Promise<{ slug: string }> };

const SOURCE_TYPE: Record<string, string> = { oficial: "Fuente oficial", primaria: "Documento primario", agencia: "Agencia", medio: "Medio de comunicación", academica: "Académica / informe", datos: "Datos" };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const a = await getPublicArticle(slug);
  if (!a) return { title: "Nota no encontrada" };
  const description = a.seoDescription || a.subtitle || excerpt(a.summary.join(" "), 160);
  return {
    title: a.seoTitle || a.title,
    description,
    alternates: { canonical: `/noticia/${a.slug}` },
    robots: a.isDemo ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article", title: a.title, description, url: `${SITE_URL}/noticia/${a.slug}`,
      publishedTime: a.publishedAt || undefined, modifiedTime: a.updatedAt, section: categoryName(a.category), tags: a.tags,
      ...(a.heroImage?.url ? { images: [{ url: a.heroImage.url, alt: a.heroImage.alt }] } : {}),
    },
    twitter: { card: "summary_large_image", title: a.title, description },
  };
}

async function related(a: Article) {
  const { items } = await publicQuery({ category: a.category, limit: 8 });
  const more = items.filter((x) => x.id !== a.id);
  if (more.length >= 3) return more.slice(0, 3);
  const { items: rest } = await publicQuery({ limit: 12 });
  return [...more, ...rest.filter((x) => x.id !== a.id && !more.some((m) => m.id === x.id))].slice(0, 3);
}

export default async function ArticlePage({ params }: P) {
  const { slug } = await params;
  const a = await getPublicArticle(slug);
  if (!a) notFound();
  const [s, rel] = await Promise.all([getSettings(), related(a)]);
  const url = `${SITE_URL}/noticia/${a.slug}`;
  const updated = a.updatedAt && a.publishedAt && new Date(a.updatedAt).getTime() - new Date(a.publishedAt).getTime() > 60_000;

  return (
    <article className="pt-6 md:pt-10">
      <JsonLd data={newsArticleJsonLd(a, s)} />
      <ViewTracker id={a.id} />
      <div className="container max-w-[46rem]">
        {a.isDemo && (
          <div className="mb-6 border border-gold/60 bg-gold/10 p-3 font-sans text-sm" role="note">
            <DemoBadge /> <strong className="ml-1">Contenido de demostración.</strong> Esta nota es ficticia y se incluye solo para mostrar el diseño. No describe hechos reales y sus fuentes son enlaces de ejemplo.
          </div>
        )}
        <nav className="meta mb-3" aria-label="Ruta"><Link href="/" className="hover:text-ink">Portada</Link> / <Link href={`/seccion/${a.category}`} className="hover:text-ink">{categoryName(a.category)}</Link></nav>
        <Kicker a={a} link />
        <h1 className="headline mt-3 text-[2rem] leading-[1.1] sm:text-[2.6rem] md:text-5xl">{a.title}</h1>
        <p className="dek mt-4 text-xl leading-snug md:text-[1.4rem]">{a.subtitle}</p>

        <div className="mt-6 flex flex-col gap-4 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="font-sans text-sm">
            <p><span className="font-semibold text-ink">{a.authorName}</span>{a.authorRole && <span className="text-muted"> · {a.authorRole}</span>}</p>
            <p className="meta mt-0.5">
              {a.eventDate && <>Hechos del <time dateTime={a.eventDate}>{fmtDate(a.eventDate)}</time> · </>}Publicado: <time dateTime={a.publishedAt || undefined}>{fmtDateTime(a.publishedAt)}</time>
              {updated && <> · Actualizado: <time dateTime={a.updatedAt}>{fmtDateTime(a.updatedAt)}</time></>}
              {" · "}{readingTime(a.body, a.summary, a.context, a.whyItMatters)} min de lectura
            </p>
          </div>
          <ShareButtons url={url} title={a.title} />
        </div>
      </div>

      <figure className="container mt-6 max-w-5xl">
        <ArticleImage a={a} priority sizes="(min-width: 1024px) 1024px, 100vw" className="aspect-[16/9] w-full" />
        {a.heroImage?.url ? (
          <figcaption className="meta mt-2">{a.heroImage.caption || a.heroImage.alt} <span className="text-muted/80">· Foto: {a.heroImage.credit} / {a.heroImage.sourceUrl ? <a href={a.heroImage.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{a.heroImage.source}</a> : a.heroImage.source} · {a.heroImage.license}</span></figcaption>
        ) : (
          <figcaption className="meta mt-2">{a.countries.length ? "Mapa de ubicación (Natural Earth, dominio público). Esta nota no incluye fotografía." : "Ilustración editorial. Esta nota no incluye fotografía documental."}</figcaption>
        )}
      </figure>

      <div className="container mt-8 max-w-[46rem]">
        {a.aiGenerated && (
          <p className="mb-6 border-l-2 border-brand pl-3 font-sans text-xs text-muted">
            Esta nota se elaboró con apoyo de herramientas de inteligencia artificial y fue revisada y aprobada por {a.aiApprovedBy || "el equipo editorial"}. <Link href="/uso-de-ia" className="underline">Cómo usamos la IA</Link>.
          </p>
        )}

        {a.summary.length > 0 && (
          <section className="mb-8 bg-surface p-5 ring-1 ring-line" aria-labelledby="resumen">
            <h2 id="resumen" className="kicker mb-3">Resumen ejecutivo</h2>
            <ul className="space-y-2 font-sans text-[15px] leading-snug">
              {a.summary.map((p, i) => <li key={i} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden="true" />{p}</li>)}
            </ul>
          </section>
        )}

        <details className="mb-6 font-sans text-xs text-muted">
          <summary className="cursor-pointer select-none">Cómo leer esta nota</summary>
          <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
            <li><span className="mr-1.5 inline-block h-2.5 w-2.5 bg-ok/70" />Hecho confirmado por fuentes verificadas</li>
            <li><span className="mr-1.5 inline-block h-2.5 w-2.5 bg-brand/70" />Declaración atribuida a una parte</li>
            <li><span className="mr-1.5 inline-block h-2.5 w-2.5 bg-alert" />En desarrollo, aún no confirmado</li>
            <li><span className="mr-1.5 inline-block h-2.5 w-2.5 bg-gold" />Análisis o interpretación editorial</li>
          </ul>
        </details>

        {(a.category === "metales-preciosos" || a.tags.some((t) => /^(oro|plata)$/i.test(t))) && <div className="mb-8"><MetalsPanel compact /></div>}
        <ArticleBody source={a.body} />
        {MARKET_CATEGORIES.includes(a.category) && <InvestDisclaimer className="mt-8" />}

        <AdSlot id="nota-medio" size="inline" />

        <div className="mt-10 space-y-6">
          {a.context && <Panel title="Contexto" tone="neutral">{a.context}</Panel>}
          {a.whyItMatters && <Panel title="¿Por qué importa?" tone="brand">{a.whyItMatters}</Panel>}
          {a.consequences && <Panel title="Posibles consecuencias" tone="neutral">{a.consequences}</Panel>}
          {a.mexicoImpact && <Panel title="Impacto potencial para México" tone="mx">{a.mexicoImpact}</Panel>}
        </div>

        {a.gallery.length > 0 && (
          <section className="mt-10">
            <h2 className="section-title mb-4">Galería</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {a.gallery.map((g) => (
                <figure key={g.id}>
                  <div className="relative aspect-[3/2] bg-line">{g.url && <Image src={g.url} alt={g.alt} fill sizes="(min-width: 640px) 360px, 100vw" className="object-cover" />}</div>
                  <figcaption className="meta mt-1">{g.caption} · {g.credit} · {g.license}{g.isAIGenerated && " · Imagen generada con IA (ilustrativa)"}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
        {a.videos.map((v, i) => <VideoEmbed key={i} url={v.url} title={v.title} credit={v.credit} />)}

        <section className="mt-10" aria-labelledby="fuentes">
          <h2 id="fuentes" className="section-title mb-4">Fuentes</h2>
          {a.sources.length ? (
            <ol className="space-y-3 font-sans text-sm">
              {a.sources.map((src, i) => (
                <li key={src.id} className="flex gap-3">
                  <span className="font-mono text-xs text-muted">{i + 1}.</span>
                  <div>
                    <a href={src.url} target="_blank" rel="noopener noreferrer nofollow" className="font-medium text-brand underline">{src.name}</a>
                    <p className="meta mt-0.5">{SOURCE_TYPE[src.type] ?? src.type}{src.verified ? " · ✓ Verificada por la redacción" : " · Pendiente de verificación"}{src.note ? ` · ${src.note}` : ""}</p>
                  </div>
                </li>
              ))}
            </ol>
          ) : <p className="meta">Sin fuentes registradas.</p>}
        </section>

        {a.corrections.length > 0 && (
          <section className="mt-8 border-l-2 border-alert pl-4" aria-labelledby="correcciones">
            <h2 id="correcciones" className="kicker-alert mb-2">Correcciones</h2>
            <ul className="space-y-2 font-sans text-sm">{a.corrections.map((c, i) => <li key={i}><time className="meta">{fmtDateTime(c.at)}</time> — {c.text}</li>)}</ul>
            <Link href="/correcciones" className="meta mt-2 inline-block underline">Nuestra política de correcciones</Link>
          </section>
        )}

        {(a.tags.length > 0 || a.countries.length > 0) && (
          <div className="mt-8 flex flex-wrap gap-2">
            {a.countries.map((c) => <Link key={c} href={`/buscar?pais=${c}`} className="chip hover:border-ink hover:text-ink">{countryByIso3(c)?.name ?? c}</Link>)}
            {a.tags.map((t) => <Link key={t} href={`/buscar?q=${encodeURIComponent(t)}`} className="chip hover:border-ink hover:text-ink">#{t}</Link>)}
          </div>
        )}

        <div className="mt-8 border-t border-line pt-5"><ShareButtons url={url} title={a.title} /></div>

        <section className="mt-10 bg-surface p-6 ring-1 ring-line">
          <p className="kicker">Boletín</p>
          <p className="headline mt-1 text-xl">Recibe cada mañana las claves del día</p>
          <div className="mt-4"><NewsletterForm compact /></div>
        </section>
      </div>

      {rel.length > 0 && (
        <section className="container mt-14" aria-labelledby="rel">
          <h2 id="rel" className="section-title mb-6">Noticias relacionadas</h2>
          <div className="grid gap-8 md:grid-cols-3">{rel.map((r) => <ArticleCard key={r.id} a={r} />)}</div>
        </section>
      )}
    </article>
  );
}

function Panel({ title, tone, children }: { title: string; tone: "neutral" | "brand" | "mx"; children: React.ReactNode }) {
  const cls = tone === "brand" ? "border-brand bg-brand/[0.05]" : tone === "mx" ? "border-ok bg-ok/[0.05]" : "border-ink/70";
  return (
    <section className={`border-l-[3px] p-5 ${cls}`}>
      <h2 className="mb-2 font-sans text-xs font-bold uppercase tracking-[0.14em] text-ink">{title}</h2>
      <p className="font-serif text-[1.0625rem] leading-relaxed text-ink/90">{children}</p>
    </section>
  );
}
