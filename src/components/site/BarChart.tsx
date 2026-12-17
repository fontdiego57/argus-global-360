import { fmtNumber } from "@/lib/format";

/** Gráfica de barras horizontal accesible (SVG + tabla para lectores de pantalla). */
export default function BarChart({ title, data, source, unit }: { title: string; data: { label: string; value: number }[]; source: string; unit: string }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <figure className="my-8 border-y border-line py-5">
      <figcaption className="mb-4 font-sans text-sm font-bold text-ink">{title}</figcaption>
      <div className="space-y-2.5" aria-hidden="true">
        {data.map((d) => (
          <div key={d.label} className="grid grid-cols-[7rem_1fr_3.5rem] items-center gap-3 font-sans text-xs sm:grid-cols-[9rem_1fr_4rem]">
            <span className="truncate text-muted">{d.label}</span>
            <span className="h-3 rounded-[2px] bg-brand/85" style={{ width: `${(d.value / max) * 100}%` }} />
            <span className="text-right font-mono text-ink">{fmtNumber(d.value, d.value % 1 ? 1 : 0)}{unit === "%" ? "%" : ""}</span>
          </div>
        ))}
      </div>
      <table className="sr-only">
        <caption>{title}</caption>
        <tbody>{data.map((d) => <tr key={d.label}><th>{d.label}</th><td>{d.value} {unit}</td></tr>)}</tbody>
      </table>
      <p className="meta mt-3 text-[11px]">Fuente: {source || "—"}{unit && unit !== "%" ? ` · Unidad: ${unit}` : ""}</p>
    </figure>
  );
}
