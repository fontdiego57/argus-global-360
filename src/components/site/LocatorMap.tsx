import type { Feature, FeatureCollection, Geometry, Position } from "geojson";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import world from "world-atlas/countries-110m.json";
import { countryByIso3 } from "@/data/geo";

/**
 * Mapa de ubicación (dato geográfico real, Natural Earth — dominio público) que
 * se usa como imagen principal cuando una nota no tiene fotografía con licencia.
 * Resalta los países de la nota y marca el punto del acontecimiento si existe.
 */
const topo = world as unknown as Topology<{ countries: GeometryCollection }>;
const fc = feature(topo, topo.objects.countries) as FeatureCollection<Geometry, { name: string }>;

const P = (p: Position) => `${p[0].toFixed(1)},${(-p[1]).toFixed(1)}`;
function ringsOf(g: Geometry): Position[][] {
  if (g.type === "Polygon") return g.coordinates;
  if (g.type === "MultiPolygon") return g.coordinates.flat();
  return [];
}
const pathOf = (g: Geometry) => ringsOf(g).map((r) => "M" + r.map(P).join("L") + "Z").join("");
const PATHS = fc.features.map((f: Feature<Geometry, { name: string }>) => {
  const pts = ringsOf(f.geometry).flat();
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return { num: String(f.id ?? ""), d: pathOf(f.geometry), bb: [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)] };
});

export default function LocatorMap({ countries, lat, lng, label, className = "" }: {
  countries: string[]; lat?: number; lng?: number; label?: string; className?: string;
}) {
  const nums = new Set(countries.map((c) => countryByIso3(c)?.num).filter(Boolean) as string[]);
  // Encuadre: centroides de los países resaltados + el punto del evento.
  const pts: [number, number][] = countries.map((c) => countryByIso3(c)).filter(Boolean).map((c) => [c!.lng, c!.lat]);
  if (lat !== undefined && lng !== undefined) pts.push([lng, lat]);
  let [x0, x1, y0, y1] = [-180, 180, -60, 80];
  if (pts.length) {
    x0 = Math.min(...pts.map((p) => p[0])) - 25; x1 = Math.max(...pts.map((p) => p[0])) + 25;
    y0 = Math.min(...pts.map((p) => p[1])) - 18; y1 = Math.max(...pts.map((p) => p[1])) + 18;
    // Proporción 16:9.
    const w = x1 - x0, h = y1 - y0, want = (w / h) > 16 / 9 ? w * 9 / 16 : h;
    const wantW = want * 16 / 9;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    x0 = cx - wantW / 2; x1 = cx + wantW / 2; y0 = cy - want / 2; y1 = cy + want / 2;
  }
  const vb = `${x0} ${-y1} ${x1 - x0} ${y1 - y0}`;
  const sw = (x1 - x0) / 600;
  const names = countries.map((c) => countryByIso3(c)?.name).filter(Boolean).join(" · ");
  return (
    <div className={`relative overflow-hidden bg-[#0B1424] ${className}`} role="img" aria-label={`Mapa de ubicación: ${names}`}>
      <svg viewBox={vb} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        {PATHS.filter((p) => p.bb[1] >= x0 && p.bb[0] <= x1 && p.bb[3] >= y0 && p.bb[2] <= y1).map((p, i) => (
          <path key={i} d={p.d} fill={nums.has(p.num) ? "#C9962B" : "#22324D"} stroke="#0B1424" strokeWidth={sw} />
        ))}
        {lat !== undefined && lng !== undefined && (
          <g>
            <circle cx={lng} cy={-lat} r={sw * 14} fill="none" stroke="#fff" strokeWidth={sw * 2} opacity=".7" />
            <circle cx={lng} cy={-lat} r={sw * 6} fill="#C8102E" stroke="#fff" strokeWidth={sw * 1.5} />
          </g>
        )}
      </svg>
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-6 font-sans text-[11px] font-semibold uppercase tracking-wider text-white/90">
        {label || names}
      </div>
      <span className="absolute right-2 top-2 rounded-sm bg-black/60 px-1.5 py-0.5 font-sans text-[10px] text-white/80">Mapa · Natural Earth</span>
    </div>
  );
}

