import type { Article } from "@/lib/types";
import { categoryName } from "@/lib/social";
import Link from "next/link";

export function DemoBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-sm border border-gold/60 bg-gold/10 px-1.5 py-px font-sans text-[10px] font-bold uppercase tracking-wider text-gold ${className}`} title="Contenido ficticio de demostración">
      Demostración
    </span>
  );
}

export function Kicker({ a, link = false }: { a: Pick<Article, "category" | "breaking" | "developing" | "kind" | "isDemo">; link?: boolean }) {
  const label = categoryName(a.category);
  return (
    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
      {a.breaking ? <span className="kicker-alert">Última hora</span> : null}
      {a.kind === "analisis" ? <span className="kicker text-gold">Análisis</span> : a.kind === "explicador" ? <span className="kicker text-gold">Explicador</span> : null}
      {link ? <Link href={`/seccion/${a.category}`} className="kicker hover:underline">{label}</Link> : <span className="kicker">{label}</span>}
      {a.developing ? (
        <span className="inline-flex items-center gap-1 font-sans text-[10px] font-bold uppercase tracking-wider text-alert">
          <span className="h-1.5 w-1.5 rounded-full bg-alert animate-pulsedot" aria-hidden="true" />En desarrollo
        </span>
      ) : null}
      {a.isDemo ? <DemoBadge /> : null}
    </span>
  );
}
