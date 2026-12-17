import Link from "next/link";
import { fmtTime } from "@/lib/format";

/**
 * Barra de última hora. Con una sola nota se muestra fija; con varias, se desplaza
 * (marquesina sin duplicar el contenido en el HTML).
 */
export default function BreakingTicker({ items }: { items: { slug: string; title: string; at?: string }[] }) {
  if (!items.length) return null;
  const single = items.length === 1;
  const seconds = Math.max(25, items.reduce((n, i) => n + i.title.length, 0) * 0.28);
  return (
    <div className="bg-alert text-white" role="region" aria-label="Última hora">
      <div className="container flex items-center gap-3 overflow-hidden py-2">
        <span className="flex shrink-0 items-center gap-2 font-sans text-2xs font-bold uppercase tracking-[0.16em]">
          <span className="h-2 w-2 rounded-full bg-white animate-pulsedot" aria-hidden="true" /> Última hora
        </span>
        {single ? (
          <Link href={`/noticia/${items[0].slug}`} className="min-w-0 flex-1 truncate text-sm font-medium hover:underline">{items[0].title}</Link>
        ) : (
          <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_4%,#000_96%,transparent)]">
            <ul className="flex w-max animate-marquee gap-10 pl-[100%] hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:pl-0" style={{ animationDuration: `${seconds}s` }}>
              {items.map((i) => (
                <li key={i.slug} className="shrink-0 text-sm font-medium">
                  <Link href={`/noticia/${i.slug}`} className="hover:underline">
                    {i.at && <span className="mr-2 font-mono text-xs opacity-80">{fmtTime(i.at)}</span>}
                    {i.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
