import { getSettings } from "@/lib/settings";

/**
 * Espacio publicitario. Mientras adsEnabled = false no ocupa espacio.
 * Al activarse reserva una altura fija para evitar saltos de contenido (CLS)
 * y siempre se etiqueta como «Publicidad».
 */
export default async function AdSlot({ id, size = "leaderboard" }: { id: string; size?: "leaderboard" | "rectangle" | "inline" }) {
  const s = await getSettings();
  if (!s.adsEnabled) return null;
  const h = size === "leaderboard" ? "min-h-[100px] md:min-h-[90px]" : size === "rectangle" ? "min-h-[250px]" : "min-h-[120px]";
  return (
    <aside aria-label="Publicidad" className={`my-6 flex flex-col items-center justify-center border border-dashed border-line bg-surface ${h}`} data-ad-slot={id}>
      <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted">Publicidad</span>
      <span className="meta mt-1">Espacio «{id}» listo para conectar un proveedor (Google Ad Manager, venta directa…)</span>
    </aside>
  );
}
