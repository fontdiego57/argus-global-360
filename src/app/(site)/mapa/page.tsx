import type { Metadata } from "next";
import MapClient from "@/components/site/MapClient";
import { publicQuery } from "@/lib/articles";
import { getCategories } from "@/lib/settings";
import { toMapItems } from "@/lib/mapItems";

export const revalidate = 120;
export const metadata: Metadata = { title: "Mapa mundial de noticias", description: "Explora conflictos, tensiones diplomáticas y acontecimientos por país.", alternates: { canonical: "/mapa" } };

export default async function MapPage() {
  const [{ items }, cats] = await Promise.all([publicQuery({ limit: 300 }), getCategories()]);
  return (
    <div className="container pt-8">
      <header className="mb-6 border-b-2 border-ink pb-4">
        <p className="kicker">Herramienta interactiva</p>
        <h1 className="headline mt-1 text-4xl md:text-5xl">Mapa mundial</h1>
        <p className="dek mt-2 max-w-2xl text-lg">Explora nuestra cobertura por país. Los colores indican conflictos y tensiones reportadas en notas publicadas; cada punto abre la nota correspondiente.</p>
      </header>
      <MapClient items={toMapItems(items)} categories={cats} height="h-[60vh] min-h-[380px]" />
    </div>
  );
}
