"use client";
import { Children, useEffect, useState, type ReactNode } from "react";

/** Nota principal que cambia sola cada 30 s (pausa al pasar el mouse o con "reducir movimiento"). */
export default function LeadRotator({ children, titles, every = 30_000 }: { children: ReactNode; titles: string[]; every?: number }) {
  const items = Children.toArray(children);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (items.length < 2 || paused) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % items.length), every);
    return () => window.clearInterval(t);
  }, [items.length, paused, every]);
  if (items.length < 2) return <>{items}</>;
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {items.map((el, k) => (
        <div key={k} hidden={k !== i} aria-hidden={k !== i}>{el}</div>
      ))}
      <div className="mt-4 flex items-center gap-2" role="tablist" aria-label="Noticias principales">
        {items.map((_, k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={k === i}
            aria-label={titles[k] || `Noticia ${k + 1}`}
            title={titles[k]}
            onClick={() => setI(k)}
            className={`h-2 rounded-full transition-all ${k === i ? "w-8 bg-brand" : "w-2 bg-line hover:bg-muted"}`}
          />
        ))}
      </div>
    </div>
  );
}
