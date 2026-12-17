/* Plantillas para next/og (Satori): solo estilos en línea y flexbox. */
import type { Article, SiteSettings } from "@/lib/types";
import type { Slide, SocialFormat } from "@/lib/social";
import { categoryName } from "@/lib/social";
import { fmtDate } from "@/lib/format";

export type Theme = "brand" | "dark" | "light";

const palette = (t: Theme, s: SiteSettings) =>
  t === "light"
    ? { bg: "#FAF9F6", fg: "#0E1116", sub: "#4B5563", rule: "#0E1116", accent: s.colorBrand }
    : t === "dark"
      ? { bg: "#0A0D12", fg: "#F3F4F6", sub: "#A3ACB9", rule: "#F3F4F6", accent: "#8FB3E0" }
      : { bg: s.colorBrand, fg: "#FFFFFF", sub: "#C9D6E6", rule: "#FFFFFF", accent: "#FFFFFF" };

export function Mark({ color, size = 44, bg = "#0D1B2A" }: { color: string; size?: number; bg?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="14.5" fill="none" stroke={color} strokeWidth="1.3" />
      <line x1="16" y1="1.5" x2="16" y2="4.2" stroke={color} strokeWidth="1.3" />
      <line x1="16" y1="27.8" x2="16" y2="30.5" stroke={color} strokeWidth="1.3" />
      <line x1="1.5" y1="16" x2="4.2" y2="16" stroke={color} strokeWidth="1.3" />
      <line x1="27.8" y1="16" x2="30.5" y2="16" stroke={color} strokeWidth="1.3" />
      <path d="M5.5 16 Q16 6 26.5 16 Q16 26 5.5 16 Z" fill="none" stroke={color} strokeWidth="1.5" />
      <circle cx="16" cy="16" r="4.6" fill="#C9962B" />
      <ellipse cx="16" cy="16" rx="1.9" ry="4.6" fill="none" stroke={bg} strokeWidth=".8" />
      <line x1="11.4" y1="16" x2="20.6" y2="16" stroke={bg} strokeWidth=".8" />
    </svg>
  );
}

export function LogoText({ text, color, sub, size = 36 }: { text: string; color: string; sub: string; size?: number }) {
  const t = text.trim(); const i = t.indexOf(" ");
  const main = i === -1 ? t : t.slice(0, i), rest = i === -1 ? "" : t.slice(i + 1);
  return (
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
      <span style={{ fontFamily: "Serif", fontWeight: 700, fontSize: size, letterSpacing: size * 0.08, color }}>{main}</span>
      {rest ? <span style={{ fontFamily: "Sans", fontWeight: 700, fontSize: size * 0.36, letterSpacing: size * 0.15, color: sub, marginTop: 6, textTransform: "uppercase" }}>{rest}</span> : null}
    </div>
  );
}

function Visual({ a, h, s }: { a: Article; h: number; s: SiteSettings }) {
  if (a.heroImage?.url) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={a.heroImage.url} width={1080} height={h} style={{ width: 1080, height: h, objectFit: "cover" }} alt="" />;
  }
  return (
    <div style={{ display: "flex", width: 1080, height: h, position: "relative", backgroundImage: `radial-gradient(circle at 35% 40%, #1E4C7C 0%, ${s.colorBrand} 55%, #06182B 100%)` }}>
      <div style={{ position: "absolute", left: 420, top: 0, width: 3, height: h, background: "#C8102E" }} />
      <div style={{ position: "absolute", left: 404, top: h * 0.42, width: 34, height: 34, borderRadius: 34, border: "3px solid #C8102E" }} />
      <div style={{ position: "absolute", left: 40, bottom: 28, color: "rgba(255,255,255,.55)", fontSize: 22, fontFamily: "Sans", letterSpacing: 4, textTransform: "uppercase" }}>
        Ilustración · sin fotografía
      </div>
    </div>
  );
}

export function SocialCard({ a, s, format, theme, slide, slideIndex, slideCount }: {
  a: Article; s: SiteSettings; format: SocialFormat; theme: Theme; slide?: Slide; slideIndex?: number; slideCount?: number;
}) {
  const H = format === "story" ? 1920 : 1350;
  const c = palette(theme, s);
  const source = a.sources[0]?.name.replace(/\s*\(fuente ficticia de ejemplo\)/, "") ?? "";
  const header = (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <Mark color={c.fg} size={52} bg={c.bg} />
        <LogoText text={s.logoText} color={c.fg} sub={c.sub} />
      </div>
      <span style={{ fontFamily: "Sans", fontSize: 24, color: c.sub }}>{fmtDate(a.publishedAt || a.updatedAt, { day: "numeric", month: "short", year: "numeric" })}</span>
    </div>
  );
  const demo = a.isDemo ? (
    <div style={{ display: "flex", background: "#B8892A", color: "#111", fontFamily: "Sans", fontWeight: 700, fontSize: 22, letterSpacing: 3, padding: "8px 16px", textTransform: "uppercase" }}>
      Demostración · contenido ficticio
    </div>
  ) : null;

  if (slide) {
    const first = slideIndex === 0;
    return (
      <div style={{ display: "flex", flexDirection: "column", width: 1080, height: H, background: c.bg, padding: 72, justifyContent: "space-between" }}>
        {header}
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {demo}
          <span style={{ fontFamily: "Sans", fontWeight: 700, fontSize: 26, letterSpacing: 5, textTransform: "uppercase", color: first && a.breaking ? "#FF4D5E" : c.accent }}>{first && a.breaking ? "Última hora" : slide.kicker}</span>
          <span style={{ fontFamily: "Serif", fontWeight: 700, fontSize: first ? 76 : 64, lineHeight: 1.08, color: c.fg }}>{slide.title}</span>
          <div style={{ display: "flex", width: 120, height: 6, background: "#C8102E" }} />
          <span style={{ fontFamily: "Sans", fontSize: 36, lineHeight: 1.4, color: c.sub, whiteSpace: "pre-wrap" }}>{slide.text}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Sans", fontSize: 24, color: c.sub, borderTop: `2px solid ${c.rule}`, paddingTop: 20 }}>
          <span>{categoryName(a.category)}{source ? ` · Fuente: ${source}` : ""}</span>
          <span>{(slideIndex ?? 0) + 1}/{slideCount}</span>
        </div>
      </div>
    );
  }

  const visualH = format === "story" ? 900 : 640;
  return (
    <div style={{ display: "flex", flexDirection: "column", width: 1080, height: H, background: c.bg }}>
      <div style={{ display: "flex", position: "relative", width: 1080, height: visualH }}>
        <Visual a={a} h={visualH} s={s} />
        {a.breaking && (
          <div style={{ position: "absolute", left: 60, top: 60, display: "flex", background: "#C8102E", color: "#fff", fontFamily: "Sans", fontWeight: 700, fontSize: 28, letterSpacing: 4, padding: "10px 20px", textTransform: "uppercase" }}>
            Última hora
          </div>
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "48px 64px 56px", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {demo}
          <span style={{ fontFamily: "Sans", fontWeight: 700, fontSize: 26, letterSpacing: 5, textTransform: "uppercase", color: c.accent }}>{categoryName(a.category)}</span>
          <span style={{ fontFamily: "Serif", fontWeight: 700, fontSize: format === "story" ? 74 : 62, lineHeight: 1.08, color: c.fg }}>{a.title}</span>
          {format === "story" && <span style={{ fontFamily: "Sans", fontSize: 34, lineHeight: 1.4, color: c.sub }}>{a.summary[0] ?? a.subtitle}</span>}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {source && <span style={{ fontFamily: "Sans", fontSize: 24, color: c.sub }}>Fuente: {source}{a.heroImage?.url ? ` · Foto: ${a.heroImage.credit}` : ""}</span>}
          <div style={{ display: "flex", borderTop: `2px solid ${c.rule}`, paddingTop: 22 }}>{header}</div>
          {format === "story" && <span style={{ fontFamily: "Sans", fontWeight: 600, fontSize: 30, color: c.fg }}>Lee la nota completa · enlace en la biografía</span>}
        </div>
      </div>
    </div>
  );
}
