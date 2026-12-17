import Link from "next/link";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import MobileNav from "./MobileNav";
import BreakingTicker from "./BreakingTicker";
import { getCategories, getSettings } from "@/lib/settings";
import { PRIMARY_NAV } from "@/config/categories";
import { todayLong } from "@/lib/format";
import { publicQuery } from "@/lib/articles";

export default async function Header() {
  const [s, cats, recent] = await Promise.all([getSettings(), getCategories(), publicQuery({ limit: 60 })]);
  // Barra de última hora: notas de las últimas 24 h (primero las marcadas como "última hora"); si no hay, las más recientes.
  const t = Date.now();
  const pub = (a: { publishedAt?: string | null; createdAt: string }) => Date.parse(a.publishedAt || a.createdAt) || 0;
  const pool = recent.items.filter((a) => !a.highlightYear).sort((a, b) => Number(b.breaking) - Number(a.breaking) || pub(b) - pub(a));
  const day = pool.filter((a) => t - pub(a) <= 86_400_000);
  const ticker = (day.length >= 3 ? day : pool).slice(0, 10);
  const regions = cats.filter((c) => c.group === "region");
  const topics = cats.filter((c) => c.group === "tema");
  return (
    <header>
      <div className="dark bg-paper text-ink">
      <div className="border-b border-line">
        <div className="container flex h-8 items-center justify-between text-2xs text-muted">
          <span className="font-medium uppercase tracking-wider">{todayLong()}</span>
          <div className="flex items-center gap-4">
            <span className="hidden uppercase tracking-wider md:inline">Edición México</span>
            {s.social.instagram && <a href={s.social.instagram} className="hidden hover:text-ink sm:inline" rel="noopener">Instagram</a>}
            <Link href="/#newsletter" className="hidden hover:text-ink sm:inline">Newsletter</Link>
            <ThemeToggle className="hover:text-ink" />
          </div>
        </div>
      </div>
      <div className="container flex items-center justify-between gap-4 py-3 md:py-5">
        <div className="flex items-center gap-1 lg:hidden"><MobileNav regions={regions} topics={topics} /></div>
        <Link href="/" className="shrink-0" aria-label={`${s.siteName}, portada`}><Logo s={s} /></Link>
        <p className="hidden max-w-xs text-right font-serif text-sm italic text-muted lg:block">{s.tagline}</p>
        <Link href="/buscar" className="inline-flex h-9 w-9 items-center justify-center lg:hidden" aria-label="Buscar">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        </Link>
      </div>
      <nav aria-label="Principal" className="border-t border-line">
        <div className="container flex items-center gap-1">
          <ul className="scrollbar-none -mx-1 flex flex-1 items-center overflow-x-auto">
            {PRIMARY_NAV.map((n, i) => (
              <li key={n.href} className="shrink-0">
                <Link href={n.href} className={`block px-2.5 py-2.5 font-sans text-[13px] font-semibold tracking-wide hover:text-brand ${i === 0 ? "text-alert" : n.href === "/radar" ? "text-brand" : "text-ink"}`}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <form action="/buscar" className="hidden items-center lg:flex" role="search">
            <input name="q" placeholder="Buscar" aria-label="Buscar noticias" className="w-44 border-0 border-b border-transparent bg-transparent py-1 text-sm focus:border-ink focus:outline-none" />
            <button aria-label="Buscar" className="p-1"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg></button>
          </form>
        </div>
      </nav>
      </div>
      {ticker.length > 0 && <BreakingTicker items={ticker.map((a) => ({ slug: a.slug, title: a.title, at: a.publishedAt || a.createdAt }))} />}
    </header>
  );
}
