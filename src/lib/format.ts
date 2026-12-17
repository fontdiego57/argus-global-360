import { SITE_LOCALE, SITE_TZ } from "@/config/site";

export function fmtDate(iso: string | null | undefined, opts: Intl.DateTimeFormatOptions = {}): string {
  if (!iso) return "";
  return new Intl.DateTimeFormat(SITE_LOCALE, { timeZone: SITE_TZ, day: "numeric", month: "long", year: "numeric", ...opts }).format(new Date(iso));
}

export function fmtDateTime(iso: string | null | undefined): string {
  if (!iso) return "";
  return new Intl.DateTimeFormat(SITE_LOCALE, {
    timeZone: SITE_TZ, day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false,
  }).format(new Date(iso)) + " h (CDMX)";
}

export function fmtTime(iso: string | null | undefined): string {
  if (!iso) return "";
  return new Intl.DateTimeFormat(SITE_LOCALE, { timeZone: SITE_TZ, hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(iso));
}

export function timeAgo(iso: string | null | undefined, now = new Date()): string {
  if (!iso) return "";
  const diff = (now.getTime() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return "hace un momento";
  if (diff < 3600) return `hace ${Math.floor(diff / 60)} min`;
  if (diff < 86400) return `hace ${Math.floor(diff / 3600)} h`;
  if (diff < 86400 * 7) return `hace ${Math.floor(diff / 86400)} d`;
  return fmtDate(iso, { day: "numeric", month: "short" });
}

export function todayLong(): string {
  const s = new Intl.DateTimeFormat(SITE_LOCALE, { timeZone: SITE_TZ, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date());
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function fmtNumber(n: number, digits = 2): string {
  return new Intl.NumberFormat(SITE_LOCALE, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
}

/** Título de un recuento anual sin el prefijo «2026 en un hecho:», con mayúscula inicial. */
export function yearTitle(t: string): string {
  const s = t.replace(/^\d{4} en un hecho:\s*/, "");
  return s.charAt(0).toUpperCase() + s.slice(1);
}
