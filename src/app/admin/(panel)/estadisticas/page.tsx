import Link from "next/link";
import { repo } from "@/lib/db";
import { categoryName } from "@/lib/social";

export default async function Stats() {
  const r = repo();
  const [days, { items }, last7, subs] = await Promise.all([r.dailyViews(30), r.listArticles({ status: "publicada" }), r.viewsSince(new Date(Date.now() - 7 * 86400_000).toISOString()), r.countSubscribers()]);
  const total30 = days.reduce((s, d) => s + d.views, 0);
  const max = Math.max(1, ...days.map((d) => d.views));
  const byId = new Map(items.map((a) => [a.id, a]));
  const byCat = new Map<string, number>();
  for (const a of items) byCat.set(a.category, (byCat.get(a.category) || 0) + a.views);
  const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  return (
    <div className="space-y-6">
      <h1 className="headline text-3xl">Estadísticas</h1>
      <p className="meta -mt-4">Datos reales del contador propio de lecturas (una por sesión de navegador y nota, sin cookies). {plausible ? <>Analítica ampliada en <a className="underline" href={`https://plausible.io/${plausible}`} target="_blank" rel="noopener">Plausible</a>.</> : "Para fuentes de tráfico y dispositivos, conecte Plausible o GA4 (ver Integraciones)."}</p>
      <div className="grid gap-4 sm:grid-cols-3">
        {[["Lecturas · 30 días", total30], ["Notas publicadas", items.length], ["Suscriptores al boletín", subs]].map(([l, v]) => (
          <div key={l} className="bg-surface p-4 ring-1 ring-line"><p className="label">{l}</p><p className="font-serif text-4xl font-bold">{v}</p></div>
        ))}
      </div>
      <section className="bg-surface p-4 ring-1 ring-line">
        <p className="label">Lecturas por día (30 días)</p>
        <div className="mt-3 flex h-40 items-end gap-1">
          {days.map((d) => (
            <div key={d.day} className="group relative flex-1">
              <div className="w-full bg-brand/80 group-hover:bg-brand" style={{ height: `${Math.max(1, (d.views / max) * 160)}px` }} />
              <span className="pointer-events-none absolute -top-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap bg-ink px-1.5 py-0.5 font-mono text-[10px] text-paper group-hover:block">{d.day.slice(5)}: {d.views}</span>
            </div>
          ))}
        </div>
      </section>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="bg-surface ring-1 ring-line">
          <p className="label border-b border-line px-4 py-2.5">Más leídas · 7 días</p>
          <ol className="divide-y divide-line">
            {last7.slice(0, 10).map((v, i) => { const a = byId.get(v.articleId); return a ? (
              <li key={v.articleId} className="flex items-center gap-3 px-4 py-2 font-sans text-sm"><span className="w-5 font-mono text-muted">{i + 1}</span><Link href={`/admin/notas/${a.id}`} className="flex-1 truncate hover:underline">{a.title}</Link><span className="font-mono">{v.views}</span></li>
            ) : null; })}
            {!last7.length && <li className="px-4 py-6 text-center text-sm text-muted">Aún no hay lecturas registradas.</li>}
          </ol>
        </section>
        <section className="bg-surface ring-1 ring-line">
          <p className="label border-b border-line px-4 py-2.5">Lecturas acumuladas por sección</p>
          <ul className="divide-y divide-line">
            {[...byCat].sort((a, b) => b[1] - a[1]).map(([c, v]) => <li key={c} className="flex justify-between px-4 py-2 font-sans text-sm"><span>{categoryName(c)}</span><span className="font-mono">{v}</span></li>)}
          </ul>
        </section>
      </div>
    </div>
  );
}
