import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGES } from "@/data/pages";
import { getSettings } from "@/lib/settings";

export const dynamicParams = false;
export const generateStaticParams = () => PAGES.map((p) => ({ page: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const p = PAGES.find((x) => x.slug === page);
  return p ? { title: p.title, alternates: { canonical: `/${p.slug}` } } : {};
}

export default async function Institutional({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const p = PAGES.find((x) => x.slug === page);
  if (!p) notFound();
  const s = await getSettings();
  const fill = (t: string) => t.replaceAll("{SITE}", s.siteName).replaceAll("{EMAIL}", s.contactEmail);
  return (
    <div className="container max-w-3xl pt-10">
      <p className="kicker">Transparencia</p>
      <h1 className="headline mt-2 text-4xl md:text-5xl">{p.title}</h1>
      <p className="dek mt-4 text-xl leading-snug">{fill(p.intro)}</p>
      <div className="article-body mt-10">
        {p.sections.map((sec) => (
          <section key={sec.h}>
            <h2>{sec.h}</h2>
            {sec.p.map((t, i) => <p key={i}>{t.includes("{EMAIL}") ? <>Correo: <a href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a></> : fill(t)}</p>)}
          </section>
        ))}
      </div>
    </div>
  );
}
