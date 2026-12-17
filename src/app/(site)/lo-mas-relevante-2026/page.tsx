import type { Metadata } from "next";
import Link from "next/link";
import { yearTitle } from "@/lib/format";
import ArticleImage from "@/components/site/ArticleImage";
import { Kicker } from "@/components/site/Badges";
import { publicQuery } from "@/lib/articles";
import { fmtDate } from "@/lib/format";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "Lo más relevante de 2026",
  description: "Los hechos que definieron 2026, en orden cronológico y con fuentes verificables.",
  alternates: { canonical: "/lo-mas-relevante-2026" },
};

export default async function YearPage() {
  const { items } = await publicQuery({ highlightYear: 2026, limit: 100 });
  const list = [...items].sort((a, b) => (a.eventDate || a.publishedAt || "").localeCompare(b.eventDate || b.publishedAt || ""));
  return (
    <div className="container pt-8">
      <header className="border-b-2 border-ink pb-5">
        <p className="kicker">Recuento anual</p>
        <h1 className="headline mt-1 text-4xl md:text-5xl">Lo más relevante de 2026</h1>
        <p className="dek mt-2 max-w-3xl text-lg">
          {list.length} hechos que marcaron el año, de enero a diciembre. Es una selección editorial de Argus Global 360; cada nota cita al menos dos fuentes independientes.
        </p>
      </header>

      <ol className="relative mt-8 border-l-2 border-line pl-6 md:pl-10">
        {list.map((a, i) => (
          <li key={a.id} className="relative mb-10">
            <span className="absolute -left-[33px] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand font-sans text-[11px] font-bold text-brand-ink md:-left-[49px]" aria-hidden="true">{i + 1}</span>
            <time className="font-mono text-xs uppercase text-muted" dateTime={a.eventDate || undefined}>{fmtDate(a.eventDate || a.publishedAt, { day: "numeric", month: "long" })}</time>
            <div className="mt-2 grid gap-5 md:grid-cols-[280px_1fr]">
              <Link href={`/noticia/${a.slug}`} className="block" tabIndex={-1} aria-hidden="true">
                <ArticleImage a={a} className="aspect-video w-full" sizes="(min-width: 768px) 280px, 100vw" label={false} />
              </Link>
              <div>
                <Kicker a={a} />
                <Link href={`/noticia/${a.slug}`} className="card-link"><h2 className="headline mt-1 text-2xl leading-tight">{yearTitle(a.title)}</h2></Link>
                <p className="dek mt-2">{a.subtitle}</p>
                {a.summary[0] && <p className="mt-2 font-sans text-sm text-muted">{a.summary[0]}</p>}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-6 border-t border-line pt-6 font-sans text-sm">
        Las noticias del día a día están en el <Link href="/archivo" className="font-semibold text-brand">archivo de diciembre →</Link>
      </p>
    </div>
  );
}
