import type { Metadata, Viewport } from "next";
import RadarApp from "./RadarApp";

export const metadata: Metadata = {
  title: "Argus Radar · Monitoreo geopolítico en mapa",
  description:
    "Mapa interactivo de Argus Global 360 con conflictos, desastres, economía y acontecimientos de México, con fuentes consultables y estado de verificación.",
};

export const viewport: Viewport = { themeColor: "#070b14", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RadarPage() {
  return <RadarApp />;
}
