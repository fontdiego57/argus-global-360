/** Aviso visible en contenidos de mercados, trading y metales. */
export const MARKET_CATEGORIES = ["trading", "metales-preciosos", "economia"];

export default function InvestDisclaimer({ className = "" }: { className?: string }) {
  return (
    <aside role="note" className={`border-l-4 border-gold bg-gold/10 px-4 py-3 font-sans text-sm leading-snug ${className}`}>
      <strong className="font-semibold">Contenido informativo, no asesoría de inversión.</strong>{" "}
      Los precios pueden tener retraso y operar en mercados financieros implica riesgo de pérdida. Consulte a un asesor autorizado antes de invertir.
    </aside>
  );
}
