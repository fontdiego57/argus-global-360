import { notFound } from "next/navigation";
import ArticleImage from "@/components/site/ArticleImage";
import ArticleBody from "@/components/site/ArticleBody";
import { Kicker } from "@/components/site/Badges";
import { repo } from "@/lib/db";
import { STATUS_LABEL } from "@/lib/workflow";
import { fmtDateTime } from "@/lib/format";
import { readingTime } from "@/lib/text";

export default async function Preview({ params }: { params: Promise<{ id: string }> }) {
  const a = await repo().getArticle((await params).id);
  if (!a) notFound();
  return (
    <div className="-m-4 bg-paper md:-m-6">
      <div className="sticky top-12 z-20 bg-gold px-4 py-2 text-center font-sans text-xs font-bold uppercase tracking-wider text-black">
        Vista previa · Estado: {STATUS_LABEL[a.status]} · No visible para el público hasta publicarse
      </div>
      <article className="mx-auto max-w-[46rem] px-4 py-8">
        <Kicker a={a} />
        <h1 className="headline mt-3 text-4xl leading-tight md:text-5xl">{a.title || "(sin titular)"}</h1>
        <p className="dek mt-4 text-xl">{a.subtitle}</p>
        <p className="meta mt-4 border-y border-line py-3">{a.authorName} · {fmtDateTime(a.scheduledAt || a.publishedAt || a.updatedAt)} · {readingTime(a.body, a.summary)} min</p>
        <ArticleImage a={a} className="mt-6 aspect-[16/9] w-full" />
        {a.summary.length > 0 && <ul className="my-6 space-y-1 bg-surface p-5 font-sans text-sm ring-1 ring-line">{a.summary.map((s, i) => <li key={i}>• {s}</li>)}</ul>}
        <div className="mt-6"><ArticleBody source={a.body} /></div>
        {[["Contexto", a.context], ["¿Por qué importa?", a.whyItMatters], ["Posibles consecuencias", a.consequences], ["Impacto para México", a.mexicoImpact]].filter(([, v]) => v).map(([t, v]) => (
          <section key={t} className="mt-5 border-l-[3px] border-brand p-4"><h2 className="font-sans text-xs font-bold uppercase tracking-wider">{t}</h2><p className="mt-1 font-serif">{v}</p></section>
        ))}
        <h2 className="section-title mb-3 mt-8">Fuentes</h2>
        <ol className="space-y-1 font-sans text-sm">{a.sources.map((s) => <li key={s.id}><a href={s.url} className="text-brand underline">{s.name}</a> {s.verified ? "✓" : <span className="text-alert">(sin verificar)</span>}</li>)}</ol>
      </article>
    </div>
  );
}
