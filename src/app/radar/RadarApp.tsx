"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EVENT_TYPES } from "@/lib/radar/classify";
import type { Map as MLMap, GeoJSONSource, MapMouseEvent, FilterSpecification } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import s from "./radar.module.css";
import { CATEGORIES, SEVERITIES, VERIFICATIONS, categoryById, relevanceLabel, severityById, verificationById } from "@/lib/radar/categories";
import { MX_STATES_LIGHT } from "@/lib/radar/mxStates";
import type { CategoryId, OriginId, RadarEvent, RadarSnapshot, Severity, Verification } from "@/lib/radar/types";
import { CONFLICT_REFS, CONFLICT_ZONES, CONFLICTS_REVIEWED_AT, INTENSITY_COLORS, circlePolygon, type ConflictZone } from "@/lib/radar/layers/conflicts";
import { CONFLICT_CONTEXT } from "@/lib/radar/layers/conflict-context";
import { BASES, CHOKEPOINTS, PORTS, type StrategicPlace } from "@/lib/radar/layers/strategic";
import { SEA_ROUTES } from "@/lib/radar/layers/routes";
import { haversineKm } from "@/lib/radar/text";

type RangeId = "1h" | "6h" | "12h" | "24h" | "48h" | "7d" | "30d" | "custom";
const RANGES: { id: RangeId; label: string; hours: number }[] = [
  { id: "1h", label: "1 h", hours: 1 },
  { id: "6h", label: "6 h", hours: 6 },
  { id: "12h", label: "12 h", hours: 12 },
  { id: "24h", label: "24 h", hours: 24 },
  { id: "48h", label: "48 h", hours: 48 },
  { id: "7d", label: "7 días", hours: 168 },
  { id: "30d", label: "30 días", hours: 720 },
];
const ORIGINS: { id: OriginId; label: string }[] = [
  { id: "argus", label: "Notas de Argus" },
  { id: "usgs", label: "USGS (sismos)" },
  { id: "gdacs", label: "GDACS (alertas)" },
  { id: "eonet", label: "NASA EONET" },
  { id: "gdelt", label: "Medios vía GDELT" },
  { id: "onu", label: "Noticias ONU" },
  { id: "f24", label: "France 24" },
  { id: "insight", label: "InSight Crime (crimen organizado)" },
  { id: "infobae", label: "Infobae México (seguridad)" },
];
type LayerId = "zonas" | "bases" | "estrechos" | "puertos" | "rutas";
const LAYERS: { id: LayerId; label: string; help: string }[] = [
  { id: "zonas", label: "Zonas de conflicto", help: "Áreas aproximadas de conflictos activos (no son líneas de frente)" },
  { id: "bases", label: "Bases militares", help: "Bases conocidas por información pública; no muestra despliegues en tiempo real" },
  { id: "estrechos", label: "Estrechos y canales", help: "Pasos marítimos estratégicos" },
  { id: "puertos", label: "Puertos principales", help: "Grandes puertos de contenedores y petróleo" },
  { id: "rutas", label: "Rutas marítimas", help: "Trazado aproximado de rutas comerciales y petroleras" },
];
const PLACES: StrategicPlace[] = [...CHOKEPOINTS, ...BASES, ...PORTS];
const PLACE_LABEL: Record<StrategicPlace["kind"], string> = { estrecho: "Estrecho o canal", base: "Base militar", puerto: "Puerto" };
const CONFLICT_CATS: CategoryId[] = ["conflictos", "geopolitica", "defensa", "maritimo"];
interface CountryProps { iso: string; name: string; capital?: string; pop?: number; popYear?: number; gdp?: number; gdpYear?: number; continent?: string; subregion?: string }
type Info = { kind: "zone"; zone: ConflictZone } | { kind: "place"; place: StrategicPlace } | { kind: "country"; country: CountryProps };
function flag(iso: string) {
  return /^[A-Z]{2}$/.test(iso) ? String.fromCodePoint(...[...iso].map((c) => 0x1f1a5 + c.charCodeAt(0))) : "";
}
function fmtNum(n: number) {
  return new Intl.NumberFormat("es-MX").format(Math.round(n));
}
function fmtGdp(md: number) {
  return md >= 1_000_000 ? `${(md / 1_000_000).toLocaleString("es-MX", { maximumFractionDigits: 1 })} billones de dólares` : `${fmtNum(md / 1000)} mil millones de dólares`;
}
const CLOCKS = [
  { label: "CDMX", tz: "America/Mexico_City" },
  { label: "Washington", tz: "America/New_York" },
  { label: "Londres", tz: "Europe/London" },
  { label: "Kiev", tz: "Europe/Kyiv" },
  { label: "Pekín", tz: "Asia/Shanghai" },
];
const STYLE_URL = "https://tiles.openfreemap.org/styles/dark";
const PREFS_KEY = "argus-radar-prefs-v1";

interface Prefs {
  cats: CategoryId[];
  sevs: Severity[];
  verifs: Verification[];
  origins: OriginId[];
  range: RangeId;
  globe: boolean;
  lowPower: boolean;
  heat: boolean;
  left: boolean;
  right: boolean;
  layers: LayerId[];
}
const DEFAULT_PREFS: Prefs = {
  cats: CATEGORIES.map((c) => c.id),
  sevs: SEVERITIES.map((x) => x.id),
  verifs: VERIFICATIONS.map((v) => v.id),
  origins: ORIGINS.map((o) => o.id),
  range: "48h",
  globe: true,
  lowPower: false,
  heat: false,
  left: true,
  right: true,
  layers: ["zonas", "bases", "estrechos", "rutas"],
};

function apiRange(r: RangeId, customFrom?: string): "24h" | "7d" | "30d" {
  if (r === "custom") {
    const from = customFrom ? Date.parse(customFrom) : 0;
    return Date.now() - from <= 7 * 86_400_000 ? "7d" : "30d";
  }
  const h = RANGES.find((x) => x.id === r)?.hours ?? 48;
  return h <= 24 ? "24h" : h <= 168 ? "7d" : "30d";
}

function fmtTime(iso: string, tz = "America/Mexico_City") {
  return new Intl.DateTimeFormat("es-MX", { timeZone: tz, day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(iso));
}
function ago(iso: string, now: number) {
  const m = Math.max(0, Math.round((now - Date.parse(iso)) / 60000));
  if (m < 1) return "hace menos de 1 min";
  if (m < 60) return `hace ${m} min`;
  const h = Math.round(m / 60);
  if (h < 48) return `hace ${h} h`;
  return `hace ${Math.round(h / 24)} días`;
}
function colorFor(e: RadarEvent) {
  if (e.severity === "critico" || e.severity === "importante" || e.severity === "estabilizacion" || e.severity === "alerta") return severityById[e.severity].color;
  return categoryById[e.category].color;
}
const APPROX: Record<string, string> = { ciudad: "Ubicación aproximada (ciudad)", estado: "Ubicación aproximada (entidad)", pais: "Ubicación aproximada (país)" };

export default function RadarApp() {
  const mapEl = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MLMap | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);
  const [snap, setSnap] = useState<RadarSnapshot | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  const [prefsLoaded, setPrefsLoaded] = useState(false);
  const [query, setQuery] = useState("");
  const [onlyMx, setOnlyMx] = useState(false);
  const [mxState, setMxState] = useState("");
  const [evType, setEvType] = useState("");
  const [showSummary, setShowSummary] = useState(true);
  const [selectedId, setSelectedIdRaw] = useState<string | null>(null);
  const [info, setInfoRaw] = useState<Info | null>(null);
  const setSelectedId = useCallback((id: string | null) => {
    setSelectedIdRaw(id);
    if (id) setInfoRaw(null);
  }, []);
  const setInfo = useCallback((x: Info | null) => {
    setInfoRaw(x);
    if (x) setSelectedIdRaw(null);
  }, []);
  const [hideAll, setHideAll] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");
  const [playing, setPlaying] = useState(false);
  const [cursor, setCursor] = useState<number | null>(null);
  const [speed, setSpeed] = useState(1);
  const [toast, setToast] = useState<string | null>(null);
  const [showSources, setShowSources] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<"none" | "left" | "right">("none");
  // Celular: los botones van en un menú y la línea de tiempo empieza plegada, para que el mapa sea lo principal.
  const [menuOpen, setMenuOpen] = useState(false);
  const [tlOpen, setTlOpen] = useState(false);

  // Preferencias guardadas y evento compartido por URL.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<Prefs> & { known?: string[] };
        // Fuentes y capas nuevas aparecen activadas aunque el visitante ya tuviera preferencias guardadas.
        const known = new Set(saved.known ?? ["argus", "usgs", "gdacs", "eonet", "gdelt"]);
        const merged = { ...DEFAULT_PREFS, ...saved };
        merged.origins = [...new Set([...(saved.origins ?? DEFAULT_PREFS.origins), ...ORIGINS.map((o) => o.id).filter((id) => !known.has(id))])];
        if (!saved.layers) merged.layers = DEFAULT_PREFS.layers;
        delete (merged as { known?: string[] }).known;
        setPrefs(merged);
      }
    } catch {}
    const e = new URLSearchParams(window.location.search).get("e");
    if (e) setSelectedId(e);
    setPrefsLoaded(true);
  }, []);
  useEffect(() => {
    if (prefsLoaded) localStorage.setItem(PREFS_KEY, JSON.stringify({ ...prefs, known: ORIGINS.map((o) => o.id) }));
  }, [prefs, prefsLoaded]);

  const update = useCallback(<K extends keyof Prefs>(k: K, v: Prefs[K]) => setPrefs((p) => ({ ...p, [k]: v })), []);
  const toggleIn = useCallback(<T extends string>(k: "cats" | "sevs" | "verifs" | "origins" | "layers", v: T) => {
    setPrefs((p) => {
      const list = p[k] as string[];
      return { ...p, [k]: list.includes(v) ? list.filter((x) => x !== v) : [...list, v] };
    });
  }, []);

  // Carga de datos (sin recargar la página). Intervalo mayor en modo de bajo consumo.
  const range = apiRange(prefs.range, customFrom);
  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/radar/data?range=${range}`);
      if (!res.ok) throw new Error(res.status === 503 ? "El Radar todavía no tiene datos. Intenta en unos minutos." : `Error ${res.status}`);
      const data = (await res.json()) as RadarSnapshot;
      setSnap(data);
      setLoadError(null);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "No se pudieron cargar los datos");
    } finally {
      setLoading(false);
    }
  }, [range]);
  useEffect(() => {
    if (!prefsLoaded) return;
    load();
    const every = prefs.lowPower ? 15 : 5;
    const id = setInterval(() => document.visibilityState === "visible" && load(), every * 60_000);
    return () => clearInterval(id);
  }, [load, prefs.lowPower, prefsLoaded]);
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(id);
  }, []);

  // Ventana temporal.
  const [winStart, winEnd] = useMemo(() => {
    if (prefs.range === "custom") {
      const a = customFrom ? Date.parse(customFrom + "T00:00:00") : now - 7 * 86_400_000;
      const b = customTo ? Date.parse(customTo + "T23:59:59") : now;
      return [a, b];
    }
    const h = RANGES.find((r) => r.id === prefs.range)?.hours ?? 48;
    return [now - h * 3.6e6, now];
  }, [prefs.range, customFrom, customTo, now]);

  const q = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    if (!snap) return [];
    const end = cursor ?? winEnd;
    return snap.events.filter((e) => {
      const t = Date.parse(e.occurredAt);
      if (t < winStart || t > end) return false;
      if (!prefs.cats.includes(e.category) || !prefs.sevs.includes(e.severity) || !prefs.verifs.includes(e.verification) || !prefs.origins.includes(e.origin)) return false;
      if (onlyMx && e.countryIso !== "MX" && e.category !== "mexico") return false;
      if (mxState && e.mxState !== mxState) return false;
      if (evType && (evType === "__sin" ? !!e.subcategory : e.subcategory !== evType)) return false;
      if (q && !`${e.title} ${e.place} ${e.country ?? ""}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [snap, winStart, winEnd, cursor, prefs.cats, prefs.sevs, prefs.verifs, prefs.origins, onlyMx, mxState, evType, q]);

  const selected = useMemo(() => snap?.events.find((e) => e.id === selectedId) ?? null, [snap, selectedId]);

  // Mapa (MapLibre + teselas de OpenFreeMap, sin clave ni costo).
  useEffect(() => {
    if (!prefsLoaded || mapRef.current || !mapEl.current) return;
    let cancelled = false;
    (async () => {
      try {
        const maplibregl = (await import("maplibre-gl")).default;
        if (cancelled || !mapEl.current) return;
        const map = new maplibregl.Map({
          container: mapEl.current,
          style: STYLE_URL,
          center: [-40, 22],
          zoom: 1.6,
          attributionControl: { compact: true },
          pixelRatio: prefs.lowPower ? 1 : undefined,
        });
        mapRef.current = map;
        map.addControl(new maplibregl.NavigationControl({ visualizePitch: false }), "bottom-right");
        map.on("error", (ev) => console.warn("[radar map]", ev?.error?.message));
        map.on("load", () => {
          try {
            if (prefs.globe && !prefs.lowPower) map.setProjection({ type: "globe" });
          } catch {}
          // Capas de referencia (debajo de los acontecimientos).
          map.addSource("countries", { type: "geojson", data: "/radar/countries.geojson" });
          map.addLayer({ id: "countries-hit", type: "fill", source: "countries", paint: { "fill-color": "#000000", "fill-opacity": 0.01 } });
          map.addLayer({ id: "country-selected", type: "line", source: "countries", filter: ["==", ["get", "name"], ""], paint: { "line-color": "#60a5fa", "line-width": 2 } });
          map.addSource("zones", {
            type: "geojson",
            data: {
              type: "FeatureCollection",
              features: CONFLICT_ZONES.map((z) => ({
                type: "Feature" as const,
                geometry: { type: "Polygon" as const, coordinates: [circlePolygon(z.lat, z.lon, z.radiusKm)] },
                properties: { id: z.id, color: INTENSITY_COLORS[z.intensity], r: z.radiusKm },
              })),
            },
          });
          map.addSource("zone-labels", {
            type: "geojson",
            data: { type: "FeatureCollection", features: CONFLICT_ZONES.map((z) => ({ type: "Feature" as const, geometry: { type: "Point" as const, coordinates: [z.lon, z.lat] }, properties: { id: z.id, name: z.name } })) },
          });
          map.addLayer({ id: "zones-fill", type: "fill", source: "zones", paint: { "fill-color": ["get", "color"], "fill-opacity": 0.16 } });
          map.addLayer({ id: "zones-line", type: "line", source: "zones", paint: { "line-color": ["get", "color"], "line-width": 1.2, "line-opacity": 0.75, "line-dasharray": [2, 2] } });
          map.addLayer({
            id: "zones-label",
            type: "symbol",
            source: "zone-labels",
            minzoom: 2.5,
            layout: { "text-field": ["get", "name"], "text-font": ["Noto Sans Regular"], "text-size": 11, "text-max-width": 9 },
            paint: { "text-color": "#fecaca", "text-halo-color": "#0b1220", "text-halo-width": 1.2 },
          });
          map.addSource("routes", {
            type: "geojson",
            data: { type: "FeatureCollection", features: SEA_ROUTES.map((r) => ({ type: "Feature" as const, geometry: { type: "LineString" as const, coordinates: r.coords }, properties: { id: r.id, kind: r.kind } })) },
          });
          map.addLayer({
            id: "routes",
            type: "line",
            source: "routes",
            layout: { "line-join": "round", "line-cap": "round" },
            paint: { "line-color": ["match", ["get", "kind"], "petroleo", "#f59e0b", "#38bdf8"], "line-width": 1.6, "line-opacity": 0.55 },
          });
          map.addSource("places", {
            type: "geojson",
            data: { type: "FeatureCollection", features: PLACES.map((p) => ({ type: "Feature" as const, geometry: { type: "Point" as const, coordinates: [p.lon, p.lat] }, properties: { id: p.id, kind: p.kind, name: p.name } })) },
          });
          map.addLayer({
            id: "places",
            type: "circle",
            source: "places",
            paint: {
              "circle-color": ["match", ["get", "kind"], "estrecho", "#a78bfa", "base", "#e5e7eb", "#22d3ee"],
              "circle-radius": ["match", ["get", "kind"], "estrecho", 5, "base", 4, 3.5],
              "circle-stroke-color": ["match", ["get", "kind"], "base", "#475569", "#0b1220"],
              "circle-stroke-width": ["match", ["get", "kind"], "base", 2, 1],
              "circle-opacity": 0.9,
            },
          });
          map.addLayer({
            id: "places-label",
            type: "symbol",
            source: "places",
            minzoom: 3.5,
            layout: { "text-field": ["get", "name"], "text-font": ["Noto Sans Regular"], "text-size": 10, "text-offset": [0, 1.1], "text-anchor": "top", "text-max-width": 8 },
            paint: { "text-color": "#cbd5e1", "text-halo-color": "#0b1220", "text-halo-width": 1 },
          });
          map.addSource("events", { type: "geojson", data: { type: "FeatureCollection", features: [] }, cluster: true, clusterRadius: 42, clusterMaxZoom: 7 });
          map.addSource("events-heat", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
          map.addLayer({
            id: "heat",
            type: "heatmap",
            source: "events-heat",
            layout: { visibility: "none" },
            paint: {
              "heatmap-weight": ["interpolate", ["linear"], ["get", "relevance"], 0, 0.1, 100, 1],
              "heatmap-radius": ["interpolate", ["linear"], ["zoom"], 0, 12, 6, 30],
              "heatmap-opacity": 0.75,
              "heatmap-color": ["interpolate", ["linear"], ["heatmap-density"], 0, "rgba(0,0,0,0)", 0.2, "#1d4ed8", 0.45, "#facc15", 0.7, "#f97316", 1, "#ef4444"],
            },
          });
          map.addLayer({
            id: "clusters",
            type: "circle",
            source: "events",
            filter: ["has", "point_count"],
            paint: {
              "circle-color": "rgba(37,99,235,0.85)",
              "circle-stroke-color": "#93c5fd",
              "circle-stroke-width": 1,
              "circle-radius": ["step", ["get", "point_count"], 13, 10, 17, 50, 22, 200, 28],
            },
          });
          map.addLayer({
            id: "cluster-count",
            type: "symbol",
            source: "events",
            filter: ["has", "point_count"],
            layout: { "text-field": ["get", "point_count_abbreviated"], "text-font": ["Noto Sans Bold"], "text-size": 12 },
            paint: { "text-color": "#ffffff" },
          });
          map.addLayer({
            id: "points",
            type: "circle",
            source: "events",
            filter: ["!", ["has", "point_count"]],
            paint: {
              "circle-color": ["get", "color"],
              "circle-radius": ["interpolate", ["linear"], ["get", "relevance"], 0, 4, 50, 6, 100, 10],
              "circle-stroke-width": ["case", ["==", ["get", "approx"], 1], 2, 1],
              "circle-stroke-color": ["case", ["==", ["get", "approx"], 1], "rgba(226,232,240,0.55)", "#0b1220"],
              "circle-opacity": 0.92,
            },
          });
          map.addLayer({
            id: "selected",
            type: "circle",
            source: "events",
            filter: ["==", ["get", "id"], ""],
            paint: { "circle-radius": 16, "circle-color": "rgba(0,0,0,0)", "circle-stroke-color": "#3b82f6", "circle-stroke-width": 3 },
          });
          map.on("click", "points", (ev: MapMouseEvent & { features?: { properties: Record<string, unknown> }[] }) => {
            const id = ev.features?.[0]?.properties?.id;
            if (typeof id === "string") setSelectedId(id);
          });
          map.on("click", "clusters", async (ev: MapMouseEvent & { features?: { properties: Record<string, unknown>; geometry: unknown }[] }) => {
            const f = ev.features?.[0];
            if (!f) return;
            const src = map.getSource("events") as GeoJSONSource;
            const zoom = await src.getClusterExpansionZoom(f.properties.cluster_id as number);
            map.easeTo({ center: (f.geometry as { coordinates: [number, number] }).coordinates, zoom });
          });
          // Clic fuera de los acontecimientos: lugar, zona o país (en ese orden).
          map.on("click", (ev: MapMouseEvent) => {
            const has = (id: string) => !!map.getLayer(id) && map.getLayoutProperty(id, "visibility") !== "none";
            const layers = ["points", "clusters", "places", "zones-fill", "countries-hit"].filter(has);
            const feats = map.queryRenderedFeatures(ev.point, { layers });
            if (!feats.length) return;
            const by = (l: string) => feats.filter((f) => f.layer.id === l);
            if (by("points").length || by("clusters").length) return;
            const place = by("places")[0];
            if (place) {
              const p = PLACES.find((x) => x.id === place.properties?.id);
              if (p) return setInfo({ kind: "place", place: p });
            }
            const zones = by("zones-fill").sort((a, b) => Number(a.properties?.r) - Number(b.properties?.r));
            if (zones[0]) {
              const z = CONFLICT_ZONES.find((x) => x.id === zones[0].properties?.id);
              if (z) return setInfo({ kind: "zone", zone: z });
            }
            const c = by("countries-hit")[0];
            if (c?.properties) setInfo({ kind: "country", country: c.properties as CountryProps });
          });
          for (const l of ["points", "clusters", "places", "zones-fill"]) {
            map.on("mouseenter", l, () => (map.getCanvas().style.cursor = "pointer"));
            map.on("mouseleave", l, () => (map.getCanvas().style.cursor = ""));
          }
          setMapReady(true);
        });
      } catch (err) {
        console.error(err);
        setMapError("No se pudo iniciar el mapa en este dispositivo. La lista de acontecimientos sigue disponible.");
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefsLoaded]);

  // Actualizar datos del mapa sin recrearlo.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const features = filtered.map((e) => ({
      type: "Feature" as const,
      geometry: { type: "Point" as const, coordinates: [e.lon, e.lat] },
      properties: { id: e.id, color: colorFor(e), relevance: e.relevance, approx: e.precision === "exacta" ? 0 : 1 },
    }));
    (map.getSource("events") as GeoJSONSource | undefined)?.setData({ type: "FeatureCollection", features });
    (map.getSource("events-heat") as GeoJSONSource | undefined)?.setData({ type: "FeatureCollection", features });
  }, [filtered, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    map.setLayoutProperty("heat", "visibility", prefs.heat && !prefs.lowPower ? "visible" : "none");
    try {
      map.setProjection({ type: prefs.globe && !prefs.lowPower ? "globe" : "mercator" });
    } catch {}
  }, [prefs.heat, prefs.globe, prefs.lowPower, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const vis = (on: boolean) => (on ? "visible" : "none");
    const L = prefs.layers;
    for (const id of ["zones-fill", "zones-line", "zones-label"]) map.setLayoutProperty(id, "visibility", vis(L.includes("zonas")));
    map.setLayoutProperty("routes", "visibility", vis(L.includes("rutas")));
    const kinds = [L.includes("estrechos") && "estrecho", L.includes("bases") && "base", L.includes("puertos") && "puerto"].filter(Boolean) as string[];
    const f = ["in", ["get", "kind"], ["literal", kinds]] as unknown as FilterSpecification;
    map.setFilter("places", f);
    map.setFilter("places-label", f);
  }, [prefs.layers, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    map.setFilter("country-selected", ["==", ["get", "name"], info?.kind === "country" ? info.country.name : ""]);
  }, [info, mapReady]);

  // Noticias relacionadas para las fichas de zona, país y lugar (todo el periodo cargado).
  const related = useMemo(() => {
    if (!snap || !info) return [] as RadarEvent[];
    const evs = snap.events;
    let out: RadarEvent[];
    if (info.kind === "zone") {
      const z = info.zone;
      out = evs.filter(
        (e) =>
          (haversineKm(e.lat, e.lon, z.lat, z.lon) <= z.radiusKm * 1.15 && e.category !== "economia") ||
          (!!e.countryIso && z.countries.includes(e.countryIso) && CONFLICT_CATS.includes(e.category)),
      );
    } else if (info.kind === "country") {
      const c = info.country;
      out = evs.filter((e) => (c.iso ? e.countryIso === c.iso : e.country === c.name));
    } else {
      const p = info.place;
      out = evs.filter((e) => haversineKm(e.lat, e.lon, p.lat, p.lon) <= (p.kind === "estrecho" ? 350 : 150));
    }
    return out.sort((a, b) => Date.parse(b.occurredAt) - Date.parse(a.occurredAt));
  }, [snap, info]);
  const relatedStats = useMemo(() => {
    const t = Date.now();
    const d1 = related.filter((e) => t - Date.parse(e.occurredAt) <= 86_400_000);
    const d7 = related.filter((e) => t - Date.parse(e.occurredAt) <= 7 * 86_400_000);
    const types = Object.entries(d7.reduce<Record<string, number>>((a, e) => (e.subcategory ? ((a[e.subcategory] = (a[e.subcategory] ?? 0) + 1), a) : a), {}))
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
    const crit = d7.filter((e) => e.severity === "critico").length;
    return { d1: d1.length, d7: d7.length, types, crit };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [related, now]);

  // Última hora: lo más grave y reciente (24 h) para la barra superior.
  const breaking = useMemo(() => {
    if (!snap) return [] as RadarEvent[];
    const t = now;
    return snap.events
      .filter((e) => t - Date.parse(e.occurredAt) <= 86_400_000 && (e.severity === "critico" || e.severity === "importante") && e.origin !== "eonet")
      .sort((a, b) => Date.parse(b.occurredAt) - Date.parse(a.occurredAt))
      .slice(0, 14);
  }, [snap, now]);

  // Resumen de las últimas 24 h: por categoría, tipo de suceso y país.
  const summary24 = useMemo(() => {
    const out = { total: 0, crit: 0, mx: 0, cats: [] as [string, number][], types: [] as [string, number][], countries: [] as [string, number][] };
    if (!snap) return out;
    const evs = snap.events.filter((e) => now - Date.parse(e.occurredAt) <= 86_400_000);
    const tally = (f: (e: RadarEvent) => string | undefined) =>
      Object.entries(evs.reduce<Record<string, number>>((a, e) => { const k = f(e); if (k) a[k] = (a[k] ?? 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]);
    out.total = evs.length;
    out.crit = evs.filter((e) => e.severity === "critico").length;
    out.mx = evs.filter((e) => e.countryIso === "MX").length;
    out.cats = tally((e) => e.category).slice(0, 5);
    out.types = tally((e) => e.subcategory).slice(0, 6);
    out.countries = tally((e) => e.country).slice(0, 6);
    return out;
  }, [snap, now]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    map.setFilter("selected", ["==", ["get", "id"], selectedId ?? ""]);
    if (selected) {
      const opts = { center: [selected.lon, selected.lat] as [number, number], zoom: Math.max(map.getZoom(), 4) };
      if (prefs.lowPower) map.jumpTo(opts);
      else map.flyTo({ ...opts, speed: 1.4 });
    }
    const url = new URL(window.location.href);
    if (selectedId) url.searchParams.set("e", selectedId);
    else url.searchParams.delete("e");
    window.history.replaceState(null, "", url.toString());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, mapReady, selected?.id]);

  // Entidad federativa: centrar el mapa.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !mxState) return;
    const st = MX_STATES_LIGHT.find((x) => x.code === mxState);
    if (st) map.flyTo({ center: [st.lon, st.lat], zoom: 6 });
  }, [mxState, mapReady]);

  // Reproducción cronológica.
  useEffect(() => {
    if (!playing) return;
    const span = winEnd - winStart;
    const step = span / 120;
    const id = setInterval(() => {
      setCursor((c) => {
        const next = (c ?? winStart) + step * speed;
        if (next >= winEnd) {
          setPlaying(false);
          return null;
        }
        return next;
      });
    }, 250);
    return () => clearInterval(id);
  }, [playing, speed, winStart, winEnd]);

  // Histograma de la línea temporal.
  const bins = useMemo(() => {
    const n = 48;
    const arr = new Array(n).fill(0) as number[];
    if (!snap) return arr;
    const span = winEnd - winStart;
    for (const e of snap.events) {
      const t = Date.parse(e.occurredAt);
      if (t < winStart || t > winEnd) continue;
      if (!prefs.cats.includes(e.category)) continue;
      arr[Math.min(n - 1, Math.floor(((t - winStart) / span) * n))]++;
    }
    return arr;
  }, [snap, winStart, winEnd, prefs.cats]);
  const maxBin = Math.max(1, ...bins);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    if (!snap) return c;
    for (const e of snap.events) {
      const t = Date.parse(e.occurredAt);
      if (t >= winStart && t <= winEnd) c[e.category] = (c[e.category] ?? 0) + 1;
    }
    return c;
  }, [snap, winStart, winEnd]);

  const list = useMemo(() => filtered.slice().sort((a, b) => Date.parse(b.occurredAt) - Date.parse(a.occurredAt)).slice(0, 200), [filtered]);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };
  const share = async (e: RadarEvent) => {
    const url = `${window.location.origin}/radar?e=${encodeURIComponent(e.id)}`;
    try {
      if (navigator.share) await navigator.share({ title: e.title, url });
      else {
        await navigator.clipboard.writeText(url);
        flash("Enlace copiado");
      }
    } catch {}
  };
  const fullscreen = () => {
    const el = document.documentElement;
    if (document.fullscreenElement) document.exitFullscreen?.();
    else el.requestFullscreen?.().catch(() => flash("Pantalla completa no disponible en este navegador"));
  };
  const onSearchEnter = () => {
    const first = list[0];
    if (first) setSelectedId(first.id);
    else {
      const st = MX_STATES_LIGHT.find((x) => x.name.toLowerCase().includes(q));
      if (st) setMxState(st.code);
    }
  };

  const age = snap ? now - Date.parse(snap.generatedAt) : 0;
  const stale = snap && age > 90 * 60_000;
  const leftOpen = !hideAll && prefs.left;
  const rightOpen = !hideAll && prefs.right;

  return (
    <div className={s.root} data-lowpower={prefs.lowPower ? "1" : "0"} data-tl={tlOpen ? "1" : "0"}>
      <header className={s.top}>
        <a href="/" className={s.back} aria-label="Volver a Argus Global 360">Argus Global 360</a>
        <div className={s.brand}>
          ARGUS <span>RADAR</span>
        </div>
        <input
          className={s.search}
          type="search"
          placeholder="Buscar país, ciudad o acontecimiento"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearchEnter()}
          aria-label="Buscar"
        />
        <div className={s.status} title={snap ? `Generado: ${fmtTime(snap.generatedAt)} (CDMX)` : ""}>
          {snap ? (
            <>
              <span className={stale ? s.dotWarn : s.dotOk} /> Actualizado {ago(snap.generatedAt, now)}
              {stale && <strong className={s.warnText}> · datos con retraso</strong>}
            </>
          ) : loading ? (
            "Cargando…"
          ) : (
            "Sin datos"
          )}
        </div>
        <div className={s.clocks} aria-label="Reloj internacional">
          {CLOCKS.map((c) => (
            <span key={c.tz}>
              {c.label} <b>{new Intl.DateTimeFormat("es-MX", { timeZone: c.tz, hour: "2-digit", minute: "2-digit", hour12: false }).format(now)}</b>
            </span>
          ))}
        </div>
        <button className={`${s.mobileOnly} ${s.menuBtn}`} aria-expanded={menuOpen} aria-controls="radar-menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "Cerrar" : "Menú"}
        </button>
        <div id="radar-menu" className={`${s.tools} ${menuOpen ? s.toolsOpen : ""}`} onClick={(e) => { if ((e.target as HTMLElement).tagName === "BUTTON") setMenuOpen(false); }}>
          <button aria-pressed={prefs.globe} onClick={() => update("globe", !prefs.globe)} disabled={prefs.lowPower} title="Alternar globo 3D o mapa plano">
            {prefs.globe && !prefs.lowPower ? "3D" : "2D"}
          </button>
          <button aria-pressed={prefs.heat} onClick={() => update("heat", !prefs.heat)} disabled={prefs.lowPower} title="Mapa de calor">
            Calor
          </button>
          <button aria-pressed={prefs.lowPower} onClick={() => update("lowPower", !prefs.lowPower)} title="Modo de bajo consumo: sin globo ni animaciones, actualiza cada 15 min">
            Ahorro
          </button>
          <button aria-pressed={hideAll} onClick={() => setHideAll(!hideAll)} title="Ocultar o mostrar todos los paneles">
            {hideAll ? "Paneles" : "Ocultar"}
          </button>
          <button onClick={fullscreen} title="Pantalla completa">Completa</button>
          <button className={s.mobileOnly} onClick={() => setMobilePanel(mobilePanel === "left" ? "none" : "left")}>Filtros</button>
          <button className={s.mobileOnly} onClick={() => setMobilePanel(mobilePanel === "right" ? "none" : "right")}>Lista</button>
        </div>
      </header>

      {breaking.length > 0 && !hideAll && (
        <div className={s.ticker} role="region" aria-label="Última hora">
          <strong className={s.tickerLabel}>Última hora</strong>
          <div className={s.tickerTrack}>
            <div className={s.tickerInner} style={{ animationDuration: `${Math.max(40, breaking.length * 9)}s` }}>
              {[...breaking, ...breaking].map((e, i) => (
                <button key={`${e.id}-${i}`} className={s.tickerItem} onClick={() => setSelectedId(e.id)} aria-hidden={i >= breaking.length} tabIndex={i >= breaking.length ? -1 : 0}>
                  <i style={{ background: colorFor(e) }} />
                  <b>{fmtTime(e.occurredAt).slice(-5)}</b> {e.subcategory ? `${e.subcategory}: ` : ""}{e.title} <small>· {e.place}</small>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className={s.mapWrap}>
        <div ref={mapEl} className={s.map} role="region" aria-label="Mapa de acontecimientos" />
        {mapError && <div className={s.notice}>{mapError}</div>}
        {loadError && <div className={s.notice}>{loadError}</div>}
      </div>

      {(leftOpen || mobilePanel === "left") && (
        <aside className={`${s.panel} ${s.left} ${mobilePanel === "left" ? s.mobileOpen : ""}`} aria-label="Filtros">
          <div className={s.panelHead}>
            <h2>Filtros</h2>
            <button onClick={() => (mobilePanel === "left" ? setMobilePanel("none") : update("left", false))} aria-label="Cerrar filtros">Cerrar</button>
          </div>
          <section>
            <h3>Categorías</h3>
            {CATEGORIES.map((c) => (
              <label key={c.id} className={s.check}>
                <input type="checkbox" checked={prefs.cats.includes(c.id)} onChange={() => toggleIn("cats", c.id)} />
                <i style={{ background: c.color }} />
                {c.label}
                <em>{counts[c.id] ?? 0}</em>
              </label>
            ))}
            <div className={s.row}>
              <button onClick={() => update("cats", CATEGORIES.map((c) => c.id))}>Todas</button>
              <button onClick={() => update("cats", [])}>Ninguna</button>
            </div>
          </section>
          <section>
            <h3>Capas del mapa</h3>
            {LAYERS.map((l) => (
              <label key={l.id} className={s.check} title={l.help}>
                <input type="checkbox" checked={prefs.layers.includes(l.id)} onChange={() => toggleIn("layers", l.id)} />
                <i className={s[`layer_${l.id}`]} />
                {l.label}
              </label>
            ))}
            <p className={s.help}>Toca una zona, una base, un puerto o cualquier país para ver su ficha.</p>
          </section>
          <section>
            <h3>Tipo de suceso</h3>
            <select value={evType} onChange={(e) => setEvType(e.target.value)} aria-label="Tipo de suceso" className={s.select}>
              <option value="">Todos los tipos</option>
              {EVENT_TYPES.map((t) => (
                <option key={t.id} value={t.label}>{t.label}</option>
              ))}
              <option value="__sin">Sin tipo identificado</option>
            </select>
            <p className={s.help}>El tipo se asigna por palabras clave del titular; es orientativo.</p>
          </section>
          <section>
            <h3>México</h3>
            <label className={s.check}>
              <input type="checkbox" checked={onlyMx} onChange={() => setOnlyMx(!onlyMx)} /> Solo México
            </label>
            <select value={mxState} onChange={(e) => setMxState(e.target.value)} aria-label="Entidad federativa" className={s.select}>
              <option value="">Todas las entidades</option>
              {MX_STATES_LIGHT.map((st) => (
                <option key={st.code} value={st.code}>{st.name}</option>
              ))}
            </select>
            <p className={s.help}>El filtro por entidad solo incluye acontecimientos con ubicación identificada en esa entidad.</p>
          </section>
          <section>
            <h3>Gravedad</h3>
            {SEVERITIES.map((x) => (
              <label key={x.id} className={s.check}>
                <input type="checkbox" checked={prefs.sevs.includes(x.id)} onChange={() => toggleIn("sevs", x.id)} />
                <i style={{ background: x.color }} />
                {x.label}
              </label>
            ))}
          </section>
          <section>
            <h3>Verificación</h3>
            {VERIFICATIONS.map((v) => (
              <label key={v.id} className={s.check} title={v.help}>
                <input type="checkbox" checked={prefs.verifs.includes(v.id)} onChange={() => toggleIn("verifs", v.id)} />
                {v.label}
              </label>
            ))}
          </section>
          <section>
            <h3>Fuentes</h3>
            {ORIGINS.map((o) => (
              <label key={o.id} className={s.check}>
                <input type="checkbox" checked={prefs.origins.includes(o.id)} onChange={() => toggleIn("origins", o.id)} />
                {o.label}
              </label>
            ))}
            <button className={s.linkBtn} onClick={() => setShowSources(!showSources)}>
              {showSources ? "Ocultar estado de fuentes" : "Ver estado de fuentes"}
            </button>
            {showSources && snap && (
              <ul className={s.sourceList}>
                {snap.sources.map((src) => (
                  <li key={src.id}>
                    <span className={src.ok ? s.dotOk : s.dotWarn} />
                    <a href={src.url.startsWith("/") ? src.url : src.url} target="_blank" rel="noopener noreferrer">{src.name}</a>
                    <small>
                      {src.lastSuccess ? `Último éxito ${ago(src.lastSuccess, now)} · ${src.count} registros` : "Sin conexión exitosa todavía"}
                      {src.lastError ? ` · Error: ${src.lastError}` : ""}
                    </small>
                  </li>
                ))}
              </ul>
            )}
          </section>
          <section>
            <h3>Leyenda</h3>
            <ul className={s.legend}>
              {SEVERITIES.slice(0, 4).map((x) => (
                <li key={x.id}><i style={{ background: x.color }} /> {x.label}</li>
              ))}
              <li><i style={{ background: categoryById.tecnologia.color }} /> Tecnología (informativo)</li>
              <li><i style={{ background: categoryById.energia.color }} /> Energía y metales (informativo)</li>
              <li><i className={s.approxDot} /> Borde claro: ubicación aproximada</li>
              <li><i className={s.clusterDot} /> Grupo de acontecimientos cercanos</li>
              <li><i className={s.layer_zonas} /> Zona de conflicto (rojo: alta, naranja: media, amarillo: baja intensidad)</li>
              <li><i className={s.layer_bases} /> Base militar</li>
              <li><i className={s.layer_estrechos} /> Estrecho o canal estratégico</li>
              <li><i className={s.layer_puertos} /> Puerto principal</li>
              <li><i className={s.layer_rutas} /> Ruta de contenedores · <i className={s.layer_petroleo} /> ruta petrolera</li>
            </ul>
            <p className={s.help}>
              Tamaño del punto: índice de relevancia editorial (orientativo, no es una medición científica). Fronteras y nombres según OpenStreetMap; no implican posición de Argus sobre territorios en disputa.
            </p>
          </section>
        </aside>
      )}
      {!leftOpen && !hideAll && mobilePanel !== "left" && (
        <button className={`${s.reopen} ${s.reopenLeft}`} onClick={() => update("left", true)}>Filtros</button>
      )}

      {(rightOpen || mobilePanel === "right") && (
        <aside className={`${s.panel} ${s.right} ${mobilePanel === "right" ? s.mobileOpen : ""}`} aria-label="Acontecimientos recientes">
          <div className={s.panelHead}>
            <h2>Acontecimientos <small>{filtered.length}</small></h2>
            <button onClick={() => (mobilePanel === "right" ? setMobilePanel("none") : update("right", false))} aria-label="Cerrar lista">Cerrar</button>
          </div>
          {snap && (
            <section className={s.summaryBox}>
              <button className={s.summaryHead} onClick={() => setShowSummary(!showSummary)} aria-expanded={showSummary}>
                Resumen de las últimas 24 h {showSummary ? "−" : "+"}
              </button>
              {showSummary && (
                <>
                  <div className={s.kpis}>
                    <span><b>{summary24.total}</b> sucesos</span>
                    <span><b>{summary24.crit}</b> críticos</span>
                    <span><b>{summary24.mx}</b> en México</span>
                  </div>
                  {summary24.types.length > 0 && (
                    <div className={s.chips}>
                      {summary24.types.map(([t, n]) => (
                        <button key={t} aria-pressed={evType === t} onClick={() => setEvType(evType === t ? "" : t)}>{t} <em>{n}</em></button>
                      ))}
                    </div>
                  )}
                  {summary24.countries.length > 0 && (
                    <div className={s.chips}>
                      {summary24.countries.map(([c, n]) => (
                        <button key={c} aria-pressed={query === c} onClick={() => setQuery(query === c ? "" : c)}>{c} <em>{n}</em></button>
                      ))}
                    </div>
                  )}
                  <p className={s.help}>{summary24.cats.map(([c, n]) => `${categoryById[c as CategoryId]?.label ?? c} ${n}`).join(" · ")}</p>
                </>
              )}
            </section>
          )}
          {!snap && loading && <p className={s.help}>Cargando acontecimientos…</p>}
          {snap && !list.length && <p className={s.help}>No hay acontecimientos con estos filtros en el periodo seleccionado.</p>}
          <ul className={s.list}>
            {list.map((e) => (
              <li key={e.id}>
                <button className={e.id === selectedId ? s.itemActive : s.item} onClick={() => { setSelectedId(e.id); setMobilePanel("none"); }}>
                  <span className={s.itemMeta}>
                    <i style={{ background: colorFor(e) }} />
                    {e.subcategory ?? categoryById[e.category].label} · {ago(e.occurredAt, now)}
                  </span>
                  <span className={s.itemTitle}>{e.title}</span>
                  <span className={s.itemPlace}>{e.place}{e.precision !== "exacta" ? " (aprox.)" : ""}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
      )}
      {!rightOpen && !hideAll && mobilePanel !== "right" && (
        <button className={`${s.reopen} ${s.reopenRight}`} onClick={() => update("right", true)}>Lista</button>
      )}

      {selected && (
        <article className={s.card} aria-label="Ficha del acontecimiento">
          <button className={s.cardClose} onClick={() => setSelectedId(null)} aria-label="Cerrar ficha">Cerrar</button>
          <div className={s.badges}>
            <span style={{ borderColor: categoryById[selected.category].color }}>{categoryById[selected.category].label}{selected.subcategory ? ` · ${selected.subcategory}` : ""}</span>
            <span style={{ borderColor: severityById[selected.severity].color }}>Gravedad: {severityById[selected.severity].label}</span>
            <span title={verificationById[selected.verification].help}>{verificationById[selected.verification].label}</span>
            <span title="Índice editorial orientativo">Relevancia {selected.relevance} · {relevanceLabel(selected.relevance)}</span>
          </div>
          <h2>{selected.title}</h2>
          <dl className={s.facts}>
            <dt>{selected.timeIsDetection ? "Detectado" : "Fecha del hecho"}</dt>
            <dd>{fmtTime(selected.occurredAt)} (hora de CDMX) · {fmtTime(selected.occurredAt, "UTC")} UTC</dd>
            <dt>Última actualización</dt>
            <dd>{fmtTime(selected.updatedAt)} (CDMX)</dd>
            <dt>Ubicación</dt>
            <dd>
              {selected.place}
              {selected.precision !== "exacta" && <em className={s.approx}> · {APPROX[selected.precision]}</em>}
            </dd>
          </dl>
          {selected.summary && <p className={s.summary}>{selected.summary}</p>}
          {selected.timeIsDetection && (
            <p className={s.help}>La hora corresponde a cuando el sistema detectó la nota, no necesariamente al momento del hecho. Titular de un medio externo sin verificación de Argus.</p>
          )}
          <h3>Fuentes ({selected.sources.length})</h3>
          <ul className={s.sources}>
            {selected.sources.slice(0, 12).map((src) => (
              <li key={src.url}>
                <a href={src.url} target="_blank" rel="noopener noreferrer">{src.name}</a> <small>{src.kind === "oficial" ? "oficial" : src.kind === "datos" ? "datos" : src.kind === "argus" ? "Argus" : "medio"}</small>
              </li>
            ))}
          </ul>
          <div className={s.cardActions}>
            <a className={s.primary} href={selected.url} target={selected.origin === "argus" ? undefined : "_blank"} rel="noopener noreferrer">
              {selected.origin === "argus" ? "Leer la nota completa" : "Ver fuente original"}
            </a>
            <button onClick={() => share(selected)}>Compartir</button>
          </div>
        </article>
      )}
      {!selected && info && (
        <article className={s.card} aria-label="Ficha">
          <button className={s.cardClose} onClick={() => setInfo(null)} aria-label="Cerrar ficha">Cerrar</button>
          {info.kind === "zone" && (
            <>
              <div className={s.badges}>
                <span style={{ borderColor: INTENSITY_COLORS[info.zone.intensity] }}>Zona de conflicto · intensidad {info.zone.intensity}</span>
                <span>{info.zone.region}</span>
              </div>
              <h2>{info.zone.name}</h2>
              {CONFLICT_CONTEXT[info.zone.id] && (
                <section className={s.context} aria-label="Qué está pasando">
                  <h3>¿Qué está pasando?</h3>
                  <p>{CONFLICT_CONTEXT[info.zone.id].resumen}</p>
                  <h3>Claves para entenderlo</h3>
                  <ul>{CONFLICT_CONTEXT[info.zone.id].claves.map((c) => <li key={c}>{c}</li>)}</ul>
                  <h3>Qué vigilar</h3>
                  <p>{CONFLICT_CONTEXT[info.zone.id].vigilar}</p>
                </section>
              )}
              <dl className={s.facts}>
                <dt>Partes</dt>
                <dd>{info.zone.parties}</dd>
                <dt>Desde</dt>
                <dd>{info.zone.since}</dd>
                <dt>Situación general</dt>
                <dd>{info.zone.status}</dd>
                <dt>Actividad en el Radar</dt>
                <dd>
                  Últimas 24 h: <b>{relatedStats.d1}</b> · últimos 7 días: <b>{relatedStats.d7}</b>
                  {relatedStats.crit > 0 && <> · {relatedStats.crit} crítico{relatedStats.crit === 1 ? "" : "s"}</>}
                  {relatedStats.types.length > 0 && (
                    <em className={s.approx}> · {relatedStats.types.map(([t, n]) => `${t} ${n}`).join(", ")}</em>
                  )}
                </dd>
              </dl>
              <p className={s.help}>
                Ficha de contexto revisada el {new Date(CONFLICTS_REVIEWED_AT + "T12:00:00Z").toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" })} con fuentes abiertas. El área es aproximada y no representa líneas de frente. Lo más reciente está en las noticias de abajo. Fuentes de contexto:{" "}
                {CONFLICT_REFS.map((r, k) => (
                  <span key={r.url}>{k > 0 && ", "}<a href={r.url} target="_blank" rel="noopener noreferrer">{r.name.split(" — ")[0]}</a></span>
                ))}
                .
              </p>
            </>
          )}
          {info.kind === "country" && (
            <>
              <div className={s.badges}>
                <span>País</span>
                {info.country.continent && <span>{info.country.continent}</span>}
                {CONFLICT_ZONES.filter((z) => z.countries.includes(info.country.iso)).map((z) => (
                  <span key={z.id} style={{ borderColor: INTENSITY_COLORS[z.intensity] }}>{z.name}</span>
                ))}
              </div>
              <h2>{flag(info.country.iso)} {info.country.name}</h2>
              <dl className={s.facts}>
                {info.country.capital && (<><dt>Capital</dt><dd>{info.country.capital}</dd></>)}
                {!!info.country.pop && (<><dt>Población estimada</dt><dd>{fmtNum(info.country.pop)} habitantes ({info.country.popYear})</dd></>)}
                {!!info.country.gdp && (<><dt>Producto interno bruto</dt><dd>{fmtGdp(info.country.gdp)} ({info.country.gdpYear})</dd></>)}
                <dt>Actividad en el Radar</dt>
                <dd>
                  {related.length === 0 ? "Sin acontecimientos registrados en el periodo" : `${related.length} acontecimiento${related.length === 1 ? "" : "s"} · actividad ${related.length >= 10 ? "alta" : related.length >= 4 ? "media" : "baja"}`}
                  {related.length > 0 && (
                    <em className={s.approx}>
                      {" "}· {Object.entries(related.reduce<Record<string, number>>((a, e) => ((a[e.category] = (a[e.category] ?? 0) + 1), a), {}))
                        .sort((a, b) => b[1] - a[1])
                        .slice(0, 3)
                        .map(([c, n]) => `${categoryById[c as CategoryId].label} ${n}`)
                        .join(", ")}
                    </em>
                  )}
                </dd>
              </dl>
              <p className={s.help}>
                Datos básicos: Natural Earth (población y PIB del año indicado). La actividad cuenta los acontecimientos que el Radar registró en el periodo cargado; no es un índice de riesgo.
              </p>
            </>
          )}
          {info.kind === "place" && (
            <>
              <div className={s.badges}>
                <span>{PLACE_LABEL[info.place.kind]}</span>
                {info.place.who && <span>{info.place.who}</span>}
              </div>
              <h2>{info.place.name}</h2>
              <p className={s.summary}>{info.place.note}</p>
              <p className={s.help}>Ubicación aproximada según información pública. Capa de referencia; no muestra movimientos en tiempo real.</p>
            </>
          )}
          <h3>
            {info.kind === "zone" ? "Últimas noticias en la zona" : info.kind === "country" ? "Últimos acontecimientos" : "Noticias cercanas"} ({related.length})
          </h3>
          {related.length === 0 ? (
            <p className={s.help}>No hay acontecimientos registrados en el periodo cargado. Prueba con un periodo más largo (7 o 30 días).</p>
          ) : (
            <ul className={s.sources}>
              {related.slice(0, 8).map((e) => (
                <li key={e.id}>
                  <button className={s.linkBtn} onClick={() => setSelectedId(e.id)}>{e.title}</button> <small>{ago(e.occurredAt, now)}</small>
                </li>
              ))}
            </ul>
          )}
          {info.kind === "zone" && (
            <>
              <h3>Para saber más</h3>
              <ul className={s.sources}>
                {CONFLICT_REFS.map((r) => (
                  <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.name}</a></li>
                ))}
              </ul>
            </>
          )}
          <div className={s.cardActions}>
            <button
              onClick={() => {
                const map = mapRef.current;
                const c = info.kind === "zone" ? info.zone : info.kind === "place" ? info.place : null;
                if (map && c) map.flyTo({ center: [c.lon, c.lat], zoom: info.kind === "zone" ? Math.max(3, 7 - Math.log2(info.zone.radiusKm / 50)) : 6 });
                if (info.kind === "country") { setQuery(info.country.name); setMobilePanel("right"); }
              }}
            >
              {info.kind === "country" ? "Ver en la lista" : "Acercar en el mapa"}
            </button>
          </div>
        </article>
      )}
      {!selected && selectedId && snap && <div className={s.toast}>El acontecimiento compartido ya no está disponible en el periodo actual.</div>}

      {!hideAll && (
        <footer className={`${s.timeline} ${tlOpen ? s.tlOpen : ""}`} aria-label="Línea temporal">
          <button className={`${s.mobileOnly} ${s.tlToggle}`} aria-expanded={tlOpen} onClick={() => setTlOpen(!tlOpen)}>
            <span>Periodo: <b>{prefs.range === "custom" ? "fechas" : RANGES.find((r) => r.id === prefs.range)?.label}</b> · {filtered.length} sucesos</span>
            <span aria-hidden="true">{tlOpen ? "▾" : "▴"}</span>
          </button>
          <div className={s.ranges}>
            {RANGES.map((r) => (
              <button key={r.id} aria-pressed={prefs.range === r.id} onClick={() => { update("range", r.id); setCursor(null); setPlaying(false); }}>
                {r.label}
              </button>
            ))}
            <button aria-pressed={prefs.range === "custom"} onClick={() => update("range", "custom")}>Fechas</button>
            {prefs.range === "custom" && (
              <span className={s.custom}>
                <input type="date" value={customFrom} min={new Date(now - 30 * 86_400_000).toISOString().slice(0, 10)} max={new Date(now).toISOString().slice(0, 10)} onChange={(e) => setCustomFrom(e.target.value)} aria-label="Desde" />
                <input type="date" value={customTo} min={customFrom || undefined} max={new Date(now).toISOString().slice(0, 10)} onChange={(e) => setCustomTo(e.target.value)} aria-label="Hasta" />
              </span>
            )}
          </div>
          <div className={s.player}>
            <button onClick={() => setCursor((c) => Math.max(winStart, (c ?? winEnd) - (winEnd - winStart) / 12))} aria-label="Retroceder">Atrás</button>
            <button onClick={() => { if (!playing && cursor == null) setCursor(winStart); setPlaying(!playing); }}>{playing ? "Pausa" : "Reproducir"}</button>
            <button onClick={() => setCursor((c) => (c == null ? null : Math.min(winEnd, c + (winEnd - winStart) / 12)))} aria-label="Avanzar">Adelante</button>
            <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))} aria-label="Velocidad">
              <option value={1}>1x</option>
              <option value={2}>2x</option>
              <option value={4}>4x</option>
            </select>
            {cursor != null && (
              <button onClick={() => { setCursor(null); setPlaying(false); }}>Ver todo</button>
            )}
            <span className={s.cursorLabel}>{cursor != null ? `Hasta ${fmtTime(new Date(cursor).toISOString())}` : `${filtered.length} acontecimientos visibles`}</span>
          </div>
          <div className={s.hist} aria-hidden="true">
            {bins.map((b, i) => {
              const binEnd = winStart + ((i + 1) / bins.length) * (winEnd - winStart);
              return <span key={i} style={{ height: `${(b / maxBin) * 100}%` }} className={cursor != null && binEnd > cursor ? s.binFuture : undefined} />;
            })}
          </div>
          <p className={s.attrib}>
            Datos: USGS, GDACS, NASA EONET, GDELT, Noticias ONU, France 24, InSight Crime, Infobae México y notas de Argus. Países: Natural Earth. Capas de zonas, bases, puertos y rutas: elaboración de Argus con fuentes abiertas, ubicaciones aproximadas. Mapa: OpenFreeMap, OpenMapTiles, OpenStreetMap. La información automática puede contener errores; las notas de Argus pasan por revisión editorial.
          </p>
        </footer>
      )}
      {toast && <div className={s.toast}>{toast}</div>}
    </div>
  );
}
