import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Argus Global 360",
    short_name: "Argus 360",
    description: "Geopolítica y actualidad con visión 360° desde México",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0D12",
    theme_color: "#0C1C38",
    lang: "es-MX",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
