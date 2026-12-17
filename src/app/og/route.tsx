import { ImageResponse } from "next/og";

// Imagen genérica para compartir en redes (portada, secciones y páginas sin foto propia).
// Es una tarjeta de marca, no una fotografía.
const size = { width: 1200, height: 630 };

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", background: "#0C1C38", color: "#fff" }}>
        <svg width="220" height="220" viewBox="0 0 32 32">
          <path d="M4.5 16 Q16 5 27.5 16 Q16 27 4.5 16 Z" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="16" cy="16" r="5.2" fill="#C9962B" />
          <ellipse cx="16" cy="16" rx="2.1" ry="5.2" fill="none" stroke="#0C1C38" strokeWidth="1" />
          <line x1="10.8" y1="16" x2="21.2" y2="16" stroke="#0C1C38" strokeWidth="1" />
        </svg>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 24, letterSpacing: -1 }}>Argus Global 360</div>
        <div style={{ fontSize: 34, marginTop: 16, color: "#C9962B" }}>Geopolítica y actualidad con visión 360° desde México</div>
      </div>
    ),
    size,
  );
}
