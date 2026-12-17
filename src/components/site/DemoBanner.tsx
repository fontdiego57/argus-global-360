import { getSettings } from "@/lib/settings";

export default async function DemoBanner() {
  const s = await getSettings();
  if (!s.showDemoContent) return null;
  return (
    <div className="bg-gold/15 text-ink">
      <p className="container py-1.5 text-center font-sans text-2xs font-medium leading-snug sm:text-xs">
        <strong className="font-bold uppercase tracking-wider">Modo demostración.</strong> Las notas marcadas como «Demostración» son ficticias y sirven solo para probar el diseño. No describen hechos reales.
      </p>
    </div>
  );
}
