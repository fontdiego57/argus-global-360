import type { Metadata } from "next";
import { MarketsGrid, MetalsPanel } from "@/components/site/Markets";
import InvestDisclaimer from "@/components/site/InvestDisclaimer";
import ArticleCard from "@/components/site/ArticleCard";
import { publicQuery } from "@/lib/articles";

export const revalidate = 300;
export const metadata: Metadata = { title: "Indicadores económicos", description: "Tipo de cambio, materias primas, índices bursátiles y criptomonedas.", alternates: { canonical: "/mercados" } };

export default async function MarketsPage() {
  const { items } = await publicQuery({ category: "economia", limit: 6 });
  return (
    <div className="container pt-8">
      <header className="mb-6 border-b-2 border-ink pb-4">
        <p className="kicker">Datos</p>
        <h1 className="headline mt-1 text-4xl md:text-5xl">Indicadores económicos</h1>
        <p className="dek mt-2 max-w-2xl text-lg">Dólar, euro, oro, plata, petróleo, bolsas y bitcoin. Actualización cada 5 minutos cuando hay conexión con el proveedor.</p>
      </header>
      <div className="mb-8"><MetalsPanel /></div>
      <MarketsGrid />
      <InvestDisclaimer className="mt-6" />
      {items.length > 0 && (
        <section className="mt-12">
          <h2 className="section-title mb-5">Economía y mercados</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{items.map((a) => <ArticleCard key={a.id} a={a} />)}</div>
        </section>
      )}
    </div>
  );
}
