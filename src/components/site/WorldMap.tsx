"use client";
import "leaflet/dist/leaflet.css";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import type * as LType from "leaflet";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import world from "world-atlas/countries-110m.json";
import { COUNTRIES, countryByNum } from "@/data/geo";

export interface MapItem {
  slug: string;
  title: string;
  category: string;
  categoryName: string;
  publishedAt: string | null;
  countries: string[];
  kind: string;
  isDemo: boolean;
  event: { lat: number; lng: number; kind: "conflicto" | "tension" | "diplomacia" | "evento" | "economia"; label?: string } | null;
}

const EVENT_LABEL = { conflicto: "Conflicto armado", tension: "Tensión", diplomacia: "Diplomacia", evento: "Acontecimiento", economia: "Economía" } as const;
const EVENT_COLOR = { conflicto: "#C8102E", tension: "#D9822B", diplomacia: "#2F6FB0", evento: "#5B6B7F", economia: "#1A8A5A" } as const;
type EventKind = keyof typeof EVENT_LABEL;

const PERIODS = [
  { v: "1", label: "24 horas" },
  { v: "7", label: "7 días" },
  { v: "30", label: "30 días" },
  { v: "0", label: "Todo" },
];

type CountryProps = { name?: string };

/** Polígonos que cruzan el antimeridiano (Rusia, Fiyi…): desplaza longitudes negativas +360° para evitar franjas. */
function fixAntimeridian(fc: FeatureCollection<Geometry, CountryProps>) {
  const fixRing = (ring: number[][]) => {
    const lons = ring.map((p) => p[0]);
    if (Math.max(...lons) - Math.min(...lons) > 180) ring.forEach((p) => { if (p[0] < 0) p[0] += 360; });
  };
  for (const f of fc.features) {
    const g = f.geometry;
    if (g.type === "Polygon") g.coordinates.forEach(fixRing);
    else if (g.type === "MultiPolygon") g.coordinates.forEach((poly) => poly.forEach(fixRing));
  }
}

export default function WorldMap({ items, categories, height = "h-[520px]", compact = false }: {
  items: MapItem[]; categories: { slug: string; name: string }[]; height?: string; compact?: boolean;
}) {
  const el = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LType.Map | null>(null);
  const layersRef = useRef<{ countries?: LType.GeoJSON; markers?: LType.LayerGroup; L?: typeof LType }>({});
  const [cat, setCat] = useState("");
  const [period, setPeriod] = useState("30");
  const [kinds, setKinds] = useState<Record<EventKind, boolean>>({ conflicto: true, tension: true, diplomacia: true, evento: true, economia: true });
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const now = Date.now();
    const days = Number(period);
    return items.filter((i) =>
      (!cat || i.category === cat) &&
      (!days || (i.publishedAt && now - new Date(i.publishedAt).getTime() <= days * 86400_000)) &&
      (!i.event || kinds[i.event.kind]),
    );
  }, [items, cat, period, kinds]);

  const byCountry = useMemo(() => {
    const m = new Map<string, MapItem[]>();
    for (const i of filtered) for (const c of i.countries) m.set(c, [...(m.get(c) || []), i]);
    return m;
  }, [filtered]);

  // Inicialización del mapa
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !el.current || mapRef.current) return;
      const map = L.map(el.current, { worldCopyJump: true, minZoom: 1, maxZoom: 7, zoomSnap: 0.25, scrollWheelZoom: !compact, attributionControl: true })
        .setView([22, 0], compact ? 1.25 : 1.6);
      const tiles = process.env.NEXT_PUBLIC_MAP_TILE_URL;
      if (tiles) L.tileLayer(tiles, { attribution: process.env.NEXT_PUBLIC_MAP_TILE_ATTRIBUTION || "" }).addTo(map);
      map.attributionControl.setPrefix(false).addAttribution('Fronteras: <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a> (dominio público) · <a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
      mapRef.current = map;
      layersRef.current.L = L;
      layersRef.current.markers = L.layerGroup().addTo(map);
      draw();
    })();
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { draw(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [byCountry, selected]);

  function draw() {
    const { L, markers } = layersRef.current;
    const map = mapRef.current;
    if (!L || !map || !markers) return;
    const dark = document.documentElement.classList.contains("dark");
    const geo = feature(world as unknown as Topology, (world as unknown as Topology).objects.countries as GeometryCollection<CountryProps>) as FeatureCollection<Geometry, CountryProps>;
    fixAntimeridian(geo);
    layersRef.current.countries?.remove();
    const countries = L.geoJSON(geo, {
      style: (f?: Feature<Geometry, CountryProps>) => {
        const c = countryByNum(String(f?.id ?? ""));
        const list = c ? byCountry.get(c.iso3) : undefined;
        const n = list?.length ?? 0;
        const hot = list?.some((i) => i.event?.kind === "conflicto");
        const tense = list?.some((i) => i.event?.kind === "tension");
        const isSel = c && c.iso3 === selected;
        return {
          weight: isSel ? 1.6 : 0.5,
          color: isSel ? (dark ? "#fff" : "#0E1116") : dark ? "#2A313D" : "#C9C4B8",
          fillColor: n === 0 ? (dark ? "#161C26" : "#ECE8DF") : hot ? "#C8102E" : tense ? "#D9822B" : dark ? "#5B86BE" : "#0B2A4A",
          fillOpacity: n === 0 ? 1 : Math.min(0.25 + n * 0.15, 0.75),
        };
      },
      onEachFeature: (f: Feature<Geometry, CountryProps>, layer: LType.Layer) => {
        const c = countryByNum(String(f.id ?? ""));
        const name = c?.name ?? f.properties?.name ?? "";
        const n = c ? byCountry.get(c.iso3)?.length ?? 0 : 0;
        layer.bindTooltip(`${name}${n ? ` · ${n} nota${n > 1 ? "s" : ""}` : ""}`, { sticky: true, direction: "top" });
        layer.on("click", () => c && setSelected(c.iso3));
      },
    }).addTo(map);
    countries.bringToBack();
    layersRef.current.countries = countries;

    markers.clearLayers();
    for (const i of filtered) {
      if (!i.event) continue;
      const m = L.circleMarker([i.event.lat, i.event.lng], {
        radius: 7, weight: 2, color: "#fff", fillColor: EVENT_COLOR[i.event.kind], fillOpacity: 0.95,
      });
      const div = document.createElement("div");
      div.style.maxWidth = "240px";
      const k = document.createElement("p");
      k.textContent = `${EVENT_LABEL[i.event.kind]} · ${i.categoryName}${i.isDemo ? " · DEMOSTRACIÓN" : ""}`;
      k.style.cssText = "font:600 10px/1.3 'IBM Plex Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase;margin:0 0 4px;color:" + EVENT_COLOR[i.event.kind];
      const a = document.createElement("a");
      a.href = `/noticia/${i.slug}`;
      a.textContent = i.title;
      a.style.cssText = "font:600 14px/1.3 'Source Serif 4 Variable',Georgia,serif;color:inherit;text-decoration:none";
      div.append(k, a);
      m.bindPopup(div);
      m.addTo(markers);
    }
  }

  const sel = selected ? COUNTRIES.find((c) => c.iso3 === selected) : null;
  const selItems = selected ? byCountry.get(selected) ?? [] : [];
  const hotspots = [...byCountry.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, 8);

  return (
    <div className={compact ? "" : "grid gap-6 lg:grid-cols-[1fr_320px]"}>
      <div>
        {!compact && (
          <div className="mb-3 flex flex-wrap items-end gap-3">
            <label className="min-w-[10rem] flex-1 sm:flex-none">
              <span className="label">Categoría</span>
              <select value={cat} onChange={(e) => setCat(e.target.value)} className="input">
                <option value="">Todas</option>
                {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            </label>
            <label>
              <span className="label">Periodo</span>
              <select value={period} onChange={(e) => setPeriod(e.target.value)} className="input">
                {PERIODS.map((p) => <option key={p.v} value={p.v}>{p.label}</option>)}
              </select>
            </label>
            <fieldset className="flex flex-wrap gap-1.5">
              <legend className="label">Tipo de acontecimiento</legend>
              {(Object.keys(EVENT_LABEL) as EventKind[]).map((k) => (
                <label key={k} className={`chip cursor-pointer select-none ${kinds[k] ? "border-ink text-ink" : "opacity-60"}`}>
                  <input type="checkbox" className="sr-only" checked={kinds[k]} onChange={() => setKinds({ ...kinds, [k]: !kinds[k] })} />
                  <span className="h-2 w-2 rounded-full" style={{ background: EVENT_COLOR[k] }} aria-hidden="true" />{EVENT_LABEL[k]}
                </label>
              ))}
            </fieldset>
          </div>
        )}
        <div ref={el} className={`${height} w-full border border-line`} role="application" aria-label="Mapa mundial de noticias. Selecciona un país para ver sus notas." />
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-sans text-[11px] text-muted">
          <span className="flex items-center gap-1"><i className="inline-block h-2.5 w-2.5" style={{ background: "#C8102E" }} /> País con conflicto reportado</span>
          <span className="flex items-center gap-1"><i className="inline-block h-2.5 w-2.5" style={{ background: "#D9822B" }} /> Tensión diplomática o militar</span>
          <span className="flex items-center gap-1"><i className="inline-block h-2.5 w-2.5 bg-brand" /> Cobertura informativa</span>
          <span>{filtered.length} nota(s) en el periodo</span>
        </div>
      </div>
      {!compact && (
        <aside aria-live="polite">
          {sel ? (
            <div>
              <div className="flex items-baseline justify-between">
                <h2 className="headline text-2xl">{sel.name}</h2>
                <button onClick={() => setSelected(null)} className="meta hover:text-ink">Cerrar</button>
              </div>
              <p className="meta mb-4">{selItems.length} nota(s) con los filtros actuales</p>
              <ul className="divide-y divide-line border-y border-line">
                {selItems.map((i) => (
                  <li key={i.slug} className="py-3">
                    <p className="kicker">{i.categoryName}{i.isDemo && <span className="ml-2 text-gold">Demostración</span>}</p>
                    <Link href={`/noticia/${i.slug}`} className="headline mt-1 block text-[1.0625rem] leading-snug hover:underline">{i.title}</Link>
                  </li>
                ))}
                {!selItems.length && <li className="py-3 meta">Sin notas para este país en el periodo seleccionado.</li>}
              </ul>
              <Link href={`/buscar?pais=${sel.iso3}`} className="mt-3 inline-block font-sans text-sm font-semibold text-brand">Todas las notas sobre {sel.name} →</Link>
            </div>
          ) : (
            <div>
              <p className="section-title mb-3">Puntos calientes</p>
              <ul className="divide-y divide-line">
                {hotspots.map(([iso, list]) => (
                  <li key={iso}>
                    <button onClick={() => setSelected(iso)} className="flex w-full items-center justify-between py-2.5 text-left hover:text-brand">
                      <span className="font-serif text-lg">{COUNTRIES.find((c) => c.iso3 === iso)?.name ?? iso}</span>
                      <span className="font-mono text-xs text-muted">{list.length}</span>
                    </button>
                  </li>
                ))}
                {!hotspots.length && <li className="meta py-3">Sin notas en el periodo seleccionado.</li>}
              </ul>
              <p className="meta mt-4">Selecciona un país en el mapa para ver sus notas.</p>
            </div>
          )}
        </aside>
      )}
    </div>
  );
}
