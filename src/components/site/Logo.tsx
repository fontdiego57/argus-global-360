import type { SiteSettings } from "@/lib/types";

/**
 * Símbolo de Argus Global 360: un ojo vigía cuyo iris es un globo terráqueo,
 * dentro de un anillo graduado (visión de 360°).
 */
export function BrandMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="14.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <line x1="16" y1="1.5" x2="16" y2="4.2" /><line x1="16" y1="27.8" x2="16" y2="30.5" />
        <line x1="1.5" y1="16" x2="4.2" y2="16" /><line x1="27.8" y1="16" x2="30.5" y2="16" />
      </g>
      <path d="M5.5 16 Q16 6 26.5 16 Q16 26 5.5 16 Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="16" cy="16" r="4.6" fill="rgb(var(--gold))" />
      <ellipse cx="16" cy="16" rx="1.9" ry="4.6" fill="none" stroke="rgb(var(--paper))" strokeWidth=".8" />
      <line x1="11.4" y1="16" x2="20.6" y2="16" stroke="rgb(var(--paper))" strokeWidth=".8" />
    </svg>
  );
}

/** Divide «ARGUS GLOBAL 360» en palabra principal + complemento. */
export function splitLogo(text: string): [string, string] {
  const t = text.trim();
  const i = t.indexOf(" ");
  return i === -1 ? [t, ""] : [t.slice(0, i), t.slice(i + 1)];
}

export default function Logo({ s, size = "md" }: { s: Pick<SiteSettings, "logoText" | "logoUrl" | "siteName">; size?: "sm" | "md" | "lg" }) {
  if (s.logoUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={s.logoUrl} alt={s.siteName} className={size === "lg" ? "h-12" : size === "sm" ? "h-6" : "h-9"} />;
  }
  const [main, rest] = splitLogo(s.logoText);
  const text = size === "lg" ? "text-4xl md:text-5xl" : size === "sm" ? "text-lg" : "text-[1.7rem] md:text-[2.1rem]";
  const sub = size === "lg" ? "text-sm md:text-base" : size === "sm" ? "text-[9px]" : "text-[10px] md:text-xs";
  return (
    <span className="inline-flex items-center gap-2.5 text-ink">
      <BrandMark className={size === "lg" ? "h-12 w-12" : size === "sm" ? "h-6 w-6" : "h-8 w-8 md:h-10 md:w-10"} />
      <span className="flex flex-col leading-none">
        <span className={`font-serif font-bold tracking-[0.08em] ${text}`} style={{ fontVariationSettings: '"opsz" 60' }}>{main}</span>
        {rest && <span className={`mt-1 font-sans font-semibold uppercase tracking-[0.42em] text-muted ${sub}`}>{rest}</span>}
      </span>
    </span>
  );
}
