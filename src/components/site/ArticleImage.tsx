import Image from "next/image";
import type { Article } from "@/lib/types";
import EditorialArt from "./EditorialArt";
import LocatorMap from "./LocatorMap";

export default function ArticleImage({ a, className = "", sizes = "100vw", priority = false, label = true }: {
  a: Pick<Article, "slug" | "heroImage" | "category" | "mapEvent"> & { countries?: string[] }; className?: string; sizes?: string; priority?: boolean; label?: boolean;
}) {
  const img = a.heroImage;
  if (img?.url) {
    return (
      <div className={`relative overflow-hidden bg-line ${className}`}>
        <Image src={img.url} alt={img.alt} fill sizes={sizes} priority={priority} className="object-cover" />
        {img.isAIGenerated && (
          <span className="absolute left-2 top-2 rounded-sm bg-black/70 px-1.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-white">
            Imagen generada con IA · ilustrativa
          </span>
        )}
      </div>
    );
  }
  if (a.countries?.length) {
    return <LocatorMap countries={a.countries} lat={a.mapEvent?.lat} lng={a.mapEvent?.lng} label={label ? a.mapEvent?.label : undefined} className={className} />;
  }
  return <EditorialArt seed={a.slug} category={a.category} className={className} label={label} lat={a.mapEvent?.lat} lng={a.mapEvent?.lng} />;
}
