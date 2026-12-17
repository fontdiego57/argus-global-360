import { Mark, LogoText } from "@/components/SocialTemplate";
import { ImageResponse } from "next/og";
import { getPublicArticle } from "@/lib/articles";
import { getSettings } from "@/lib/settings";
import { categoryName } from "@/lib/social";
import { ogFonts } from "@/lib/ogFonts";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [a, s] = await Promise.all([getPublicArticle(slug), getSettings()]);
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 1200, height: 630, padding: 64, background: s.colorBrand, color: "#fff" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Sans", fontSize: 24, letterSpacing: 4, textTransform: "uppercase" }}>
          <span style={{ fontWeight: 700 }}>{a ? (a.breaking ? "Última hora" : categoryName(a.category)) : ""}</span>
          {a?.isDemo && <span style={{ color: "#E9C46A" }}>Demostración · ficticio</span>}
        </div>
        <div style={{ display: "flex", fontFamily: "Serif", fontWeight: 700, fontSize: 60, lineHeight: 1.1 }}>{a?.title ?? s.siteName}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, borderTop: "2px solid rgba(255,255,255,.6)", paddingTop: 20 }}>
          <Mark color="#FFFFFF" size={56} bg={s.colorBrand} />
          <LogoText text={s.logoText} color="#FFFFFF" sub="#C9D6E6" size={34} />
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
