import Link from "next/link";
import { getQuotes, type Quote } from "@/lib/markets";
import { fmtNumber, fmtDate } from "@/lib/format";

/** Las fechas sin hora (AAAA-MM-DD) son días de calendario: no se convierten de zona horaria. */
function asOfLabel(v: string) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) {
    return new Date(`${v}T12:00:00Z`).toLocaleDateString("es-MX", { day: "numeric", month: "short", timeZone: "UTC" });
  }
  return fmtDate(v, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}

const digits = (q: Quote) => (q.key === "usdmxn" || q.key === "eurusd" ? 4 : ["btc", "spx", "ndx", "gold_mxn"].includes(q.key) ? 0 : 2);
const TROY_OZ_G = 31.1034768;

function Change({ v }: { v: number | null }) {
  if (v === null) return <span className="text-muted">—</span>;
  const up = v >= 0;
  return <span className={up ? "text-ok" : "text-alert"}>{up ? "▲" : "▼"} {fmtNumber(Math.abs(v), 2)}%</span>;
}

export async function MarketsStrip() {
  const all = await getQuotes();
  const quotes = [...all.filter((q) => q.status === "live"), ...all.filter((q) => q.status !== "live")];
  const live = quotes.filter((q) => q.status === "live").length;
  return (
    <section aria-label="Indicadores económicos" className="border-b border-line bg-surface">
      <div className="container flex items-center gap-4 overflow-x-auto py-2 scrollbar-none">
        <Link href="/mercados" className="shrink-0 font-sans text-2xs font-bold uppercase tracking-[0.16em] text-ink hover:text-brand">Mercados</Link>
        <ul className="flex shrink-0 items-center gap-5 font-mono text-xs">
          {quotes.map((q) => (
            <li key={q.key} className="flex shrink-0 items-baseline gap-1.5" title={q.status === "live" ? `${q.source}${q.asOf ? ` · ${asOfLabel(q.asOf)}` : ""}` : q.note}>
              <span className="font-sans text-[11px] font-semibold text-muted">{q.label}</span>
              {q.status === "live" ? (
                <><span className="text-ink">{fmtNumber(q.value!, digits(q))}</span><Change v={q.changePct} /></>
              ) : (
                <span className="text-muted/70">N/D</span>
              )}
            </li>
          ))}
        </ul>
        {live === 0 && <span className="shrink-0 font-sans text-[11px] text-muted">Datos no disponibles: sin conexión a proveedores.</span>}
      </div>
    </section>
  );
}

export async function MarketsGrid() {
  const quotes = await getQuotes();
  return (
    <div>
      <ul className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-3">
        {quotes.map((q) => (
          <li key={q.key} className="border-b border-r border-line p-4">
            <p className="font-sans text-xs font-semibold uppercase tracking-wider text-muted">{q.label}</p>
            {q.status === "live" ? (
              <>
                <p className="mt-1 font-mono text-2xl text-ink">{fmtNumber(q.value!, digits(q))}</p>
                <p className="font-mono text-xs"><Change v={q.changePct} /> <span className="text-muted">{q.unit}</span></p>
                <p className="meta mt-2 text-[11px]">{q.source}{q.asOf ? ` · ${asOfLabel(q.asOf)}` : ""}</p>
              </>
            ) : (
              <>
                <p className="mt-1 font-mono text-2xl text-muted/60">No disponible</p>
                <p className="meta mt-2 text-[11px]">{q.note}</p>
              </>
            )}
          </li>
        ))}
      </ul>
      <p className="meta mt-3 text-[11px]">
        Los datos provienen de proveedores externos y pueden tener retraso. No constituyen recomendación de inversión. Nunca mostramos cotizaciones estimadas o simuladas: si un proveedor no responde, el indicador aparece como «No disponible».
      </p>
    </div>
  );
}


/** Panel destacado de metales preciosos: onza troy en USD y MXN, y gramo (cálculo directo). */
export async function MetalsPanel({ compact = false }: { compact?: boolean }) {
  const all = await getQuotes();
  const by = (k: string) => all.find((q) => q.key === k);
  const rows = [
    { name: "Oro", usd: by("gold"), mxn: by("gold_mxn") },
    { name: "Plata", usd: by("silver"), mxn: by("silver_mxn") },
  ];
  const src = rows.flatMap((r) => [r.usd, r.mxn]).find((q) => q?.status === "live");
  return (
    <section aria-label="Oro y plata hoy" className="border-2 border-gold/70 bg-surface">
      <div className="flex items-center justify-between border-b border-gold/40 bg-gold/10 px-4 py-2.5">
        <h2 className="font-sans text-2xs font-bold uppercase tracking-[0.18em] text-ink">Oro y plata hoy</h2>
        <Link href="/seccion/metales-preciosos" className="font-sans text-xs font-semibold text-brand">Noticias de metales →</Link>
      </div>
      <div className={`grid ${compact ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2"}`}>
        {rows.map((r) => {
          const ok = r.usd?.status === "live" && r.usd.value !== null;
          return (
            <div key={r.name} className="border-line p-4 [&:not(:last-child)]:border-r">
              <p className="font-serif text-lg font-semibold">{r.name}</p>
              {ok ? (
                <>
                  <p className="mt-1 font-mono text-2xl font-semibold tabular-nums">US${fmtNumber(r.usd!.value!, 2)}<span className="ml-1 font-sans text-xs font-normal text-muted">/ onza</span></p>
                  {r.mxn?.status === "live" && r.mxn.value !== null && (
                    <>
                      <p className="mt-1 font-mono text-base tabular-nums">MX${fmtNumber(r.mxn.value, 2)}<span className="ml-1 font-sans text-xs text-muted">/ onza</span></p>
                      <p className="font-mono text-sm font-semibold tabular-nums">MX${fmtNumber(r.mxn.value / TROY_OZ_G, 2)}<span className="ml-1 font-sans text-xs font-normal text-muted">/ gramo</span></p>
                    </>
                  )}
                </>
              ) : (
                <p className="mt-1 font-mono text-lg text-muted">No disponible</p>
              )}
            </div>
          );
        })}
      </div>
      <p className="border-t border-line px-4 py-2 font-sans text-[11px] text-muted">
        {src ? <>Precio spot · {src.source}{src.asOf ? ` · ${asOfLabel(src.asOf)}` : ""}. </> : <>Sin conexión con el proveedor de precios. </>}
        Precio por gramo = precio por onza troy ÷ 31.1035. Referencia informativa: no es precio de compra-venta al público ni asesoría de inversión.
      </p>
    </section>
  );
}
