import Link from "next/link";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";
import { getCategories, getSettings } from "@/lib/settings";

export const INSTITUTIONAL = [
  { href: "/quienes-somos", label: "Quiénes somos" },
  { href: "/politica-editorial", label: "Política editorial" },
  { href: "/metodologia", label: "Metodología de verificación" },
  { href: "/correcciones", label: "Política de correcciones" },
  { href: "/uso-de-ia", label: "Uso de inteligencia artificial" },
  { href: "/privacidad", label: "Aviso de privacidad" },
  { href: "/terminos", label: "Términos y condiciones" },
  { href: "/contacto", label: "Contacto" },
];

export default async function Footer() {
  const [s, cats] = await Promise.all([getSettings(), getCategories()]);
  return (
    <footer className="dark mt-16 border-t-4 border-gold bg-paper text-ink">
      <div className="container grid gap-10 py-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo s={s} />
          <p className="dek mt-3 max-w-sm text-[15px]">{s.tagline}. Periodismo independiente con fuentes verificables.</p>
          <SocialLinks s={s} className="mt-5" />
        </div>
        <nav className="md:col-span-3" aria-label="Internacional">
          <p className="section-title mb-3">Internacional</p>
          <ul className="space-y-1.5 text-sm">{cats.filter((c) => c.group === "region").map((c) => <li key={c.slug}><Link className="link-hover" href={`/seccion/${c.slug}`}>{c.name}</Link></li>)}</ul>
        </nav>
        <nav className="md:col-span-2" aria-label="Temas">
          <p className="section-title mb-3">Temas</p>
          <ul className="space-y-1.5 text-sm">{cats.filter((c) => c.group === "tema").slice(0, 10).map((c) => <li key={c.slug}><Link className="link-hover" href={`/seccion/${c.slug}`}>{c.name}</Link></li>)}</ul>
        </nav>
        <nav className="md:col-span-3" aria-label="Institucional">
          <p className="section-title mb-3">Transparencia</p>
          <ul className="space-y-1.5 text-sm">{INSTITUTIONAL.map((l) => <li key={l.href}><Link className="link-hover" href={l.href}>{l.label}</Link></li>)}</ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="container flex flex-col justify-between gap-2 py-4 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {s.siteName}. Todos los derechos reservados.</p>
          <p className="flex gap-4"><a href="/feed.xml" className="hover:text-ink">RSS</a><Link href="/admin" className="hover:text-ink">Acceso redacción</Link></p>
        </div>
      </div>
    </footer>
  );
}
