"use client";
import dynamic from "next/dynamic";
import type { MapItem } from "./WorldMap";

const WorldMap = dynamic(() => import("./WorldMap"), {
  ssr: false,
  loading: () => <div className="flex h-[420px] items-center justify-center border border-line bg-surface font-sans text-sm text-muted">Cargando mapa…</div>,
});

export default function MapClient(props: { items: MapItem[]; categories: { slug: string; name: string }[]; height?: string; compact?: boolean }) {
  return <WorldMap {...props} />;
}
export type { MapItem };
