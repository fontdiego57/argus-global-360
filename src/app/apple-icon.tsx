import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0C1C38" }}>
        <svg width="150" height="150" viewBox="0 0 32 32">
          <path d="M4.5 16 Q16 5 27.5 16 Q16 27 4.5 16 Z" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="16" cy="16" r="5.2" fill="#C9962B" />
          <ellipse cx="16" cy="16" rx="2.1" ry="5.2" fill="none" stroke="#0C1C38" strokeWidth="1" />
          <line x1="10.8" y1="16" x2="21.2" y2="16" stroke="#0C1C38" strokeWidth="1" />
        </svg>
      </div>
    ),
    size,
  );
}
