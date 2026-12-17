import Link from "next/link";
import type { Article } from "@/lib/types";
import ArticleImage from "./ArticleImage";
import { Kicker } from "./Badges";
import { timeAgo } from "@/lib/format";
import { readingTime } from "@/lib/text";

type Variant = "lead" | "standard" | "compact" | "text" | "horizontal";

export default function ArticleCard({ a, variant = "standard", priority = false }: { a: Article; variant?: Variant; priority?: boolean }) {
  const href = `/noticia/${a.slug}`;
  const meta = (
    <p className="meta mt-2 flex flex-wrap items-center gap-x-2">
      <time dateTime={a.publishedAt || undefined}>{timeAgo(a.publishedAt)}</time>
      <span aria-hidden="true">·</span>
      <span>{readingTime(a.body, a.summary)} min de lectura</span>
    </p>
  );

  if (variant === "lead") {
    return (
      <article className="card-link animate-fadeup">
        <Link href={href} className="block">
          <ArticleImage a={a} priority={priority} sizes="(min-width: 1024px) 760px, 100vw" className="aspect-[16/10] w-full md:aspect-[16/9]" />
          {a.heroImage?.url && <p className="meta mt-1.5 text-right text-[11px]">{a.heroImage.credit} · {a.heroImage.license}</p>}
          <div className="mt-4"><Kicker a={a} /></div>
          <h2 className="headline mt-2 text-[1.75rem] leading-[1.12] sm:text-4xl lg:text-[2.75rem]">{a.title}</h2>
          <p className="dek mt-3 text-lg leading-snug md:text-xl">{a.subtitle}</p>
          {a.summary.length > 0 && (
            <ul className="mt-4 space-y-1.5 border-l-2 border-brand pl-4 font-sans text-[15px] text-ink/85">
              {a.summary.slice(0, 3).map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          )}
          {meta}
        </Link>
      </article>
    );
  }
  if (variant === "horizontal") {
    return (
      <article className="card-link">
        <Link href={href} className="grid grid-cols-[1fr_7.5rem] gap-4 sm:grid-cols-[1fr_11rem]">
          <div>
            <Kicker a={a} />
            <h3 className="headline mt-1.5 text-lg leading-snug sm:text-xl">{a.title}</h3>
            <p className="dek mt-1 hidden text-[15px] leading-snug sm:block">{a.subtitle}</p>
            {meta}
          </div>
          <ArticleImage a={a} label={false} sizes="180px" className="aspect-[4/3] w-full" />
        </Link>
      </article>
    );
  }
  if (variant === "compact") {
    return (
      <article className="card-link">
        <Link href={href} className="block">
          <ArticleImage a={a} sizes="(min-width: 768px) 360px, 100vw" label={false} className="aspect-[3/2] w-full" />
          <div className="mt-3"><Kicker a={a} /></div>
          <h3 className="headline mt-1.5 text-lg leading-snug">{a.title}</h3>
          {meta}
        </Link>
      </article>
    );
  }
  if (variant === "text") {
    return (
      <article className="card-link">
        <Link href={href} className="block">
          <Kicker a={a} />
          <h3 className="headline mt-1.5 text-[1.0625rem] leading-snug">{a.title}</h3>
          {meta}
        </Link>
      </article>
    );
  }
  return (
    <article className="card-link">
      <Link href={href} className="block">
        <ArticleImage a={a} sizes="(min-width: 1024px) 400px, 100vw" className="aspect-[16/10] w-full" />
        <div className="mt-3"><Kicker a={a} /></div>
        <h3 className="headline mt-1.5 text-xl leading-snug md:text-[1.375rem]">{a.title}</h3>
        <p className="dek mt-1.5 text-[15px] leading-snug">{a.subtitle}</p>
        {meta}
      </Link>
    </article>
  );
}
