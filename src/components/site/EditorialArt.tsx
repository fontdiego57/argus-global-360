import { categoryName } from "@/lib/social";

const PALETTES = [
  ["#0C1C38", "#16305A", "#5E86B3"],
  ["#101820", "#1F2E3D", "#7C93A8"],
  ["#14303A", "#1E4A55", "#6FA3A8"],
  ["#2A1E1A", "#45302A", "#B08A6A"],
  ["#1B1F3A", "#2B3260", "#8A92C8"],
];

const GOLD = "#C9962B", GOLD_HI = "#E9C46A", RED = "#C8102E", GREEN = "#2FA36B";

/** Motivo gráfico por tema: siempre abstracto, nunca una escena real. */
function motif(category: string, h: number, fg: string, rot: number, cx: number) {
  const r = (n: number) => (h >> n) % 100 / 100;
  const meridians = (
    <g transform={`rotate(${rot} 80 45)`} stroke={fg} fill="none" opacity=".35" strokeWidth=".25">
      {Array.from({ length: 13 }, (_, i) => <ellipse key={i} cx="80" cy="45" rx={6 + i * 7} ry="80" />)}
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1="-40" x2="200" y1={i * 12 - 4} y2={i * 12 - 4} />)}
    </g>
  );
  switch (category) {
    case "metales-preciosos": {
      const bar = (x: number, y: number, k: number, silver = false) => (
        <g key={k} transform={`translate(${x} ${y})`}>
          <path d="M0 10 L5 0 H31 L36 10 Z" fill={silver ? "#C9CED6" : GOLD_HI} />
          <path d="M0 10 H36 V13 H0 Z" fill={silver ? "#8E959F" : GOLD} />
          <path d="M5 0 L8 6 H28 L31 0 Z" fill="#fff" opacity=".18" />
        </g>
      );
      const silverFirst = r(3) > 0.6;
      return (
        <g>
          {meridians}
          <g transform="translate(34 40)">
            {bar(0, 26, 1, silverFirst)}{bar(38, 26, 2)}{bar(76, 26, 3, !silverFirst)}
            {bar(19, 12, 4)}{bar(57, 12, 5, silverFirst)}
            {bar(38, -2, 6)}
          </g>
        </g>
      );
    }
    case "trading":
    case "economia": {
      const n = 18; let y = 50 + r(2) * 10;
      const candles = Array.from({ length: n }, (_, i) => {
        const d = (((h >> (i % 24)) & 7) - 3.2) * 2.4; const o = y; y = Math.max(18, Math.min(72, y - d));
        const up = y < o; const top = Math.min(o, y), bot = Math.max(o, y);
        return (
          <g key={i}>
            <line x1={12 + i * 8} x2={12 + i * 8} y1={top - 4} y2={bot + 4} stroke={up ? GREEN : RED} strokeWidth=".5" />
            <rect x={9.5 + i * 8} y={top} width="5" height={Math.max(1.2, bot - top)} fill={up ? GREEN : RED} />
          </g>
        );
      });
      return (
        <g>
          <g stroke={fg} opacity=".18" strokeWidth=".25">{Array.from({ length: 7 }, (_, i) => <line key={i} x1="0" x2="160" y1={10 + i * 12} y2={10 + i * 12} />)}</g>
          {candles}
        </g>
      );
    }
    case "energia": {
      const pts = Array.from({ length: 17 }, (_, i) => `${i * 10},${55 - Math.sin(i / 2 + r(4) * 6) * 14 - i * 0.8}`).join(" ");
      return (
        <g>
          {meridians}
          <polyline points={pts} fill="none" stroke={GOLD_HI} strokeWidth="1.2" />
          <g fill="#0A0E16" opacity=".85" transform={`translate(${20 + r(5) * 90} 40)`}>
            <path d="M10 0 L18 46 H2 Z" fill="none" stroke={fg} strokeWidth=".8" />
            <path d="M4 30 H16 M6 18 H14 M8 8 H12" stroke={fg} strokeWidth=".6" />
          </g>
        </g>
      );
    }
    case "defensa":
    case "seguridad": {
      const a = r(6) * 360;
      return (
        <g transform={`translate(${60 + r(7) * 40} 48)`}>
          {[10, 20, 30, 40, 52].map((rr) => <circle key={rr} r={rr} fill="none" stroke={fg} strokeWidth=".3" opacity=".45" />)}
          <line x1="-60" x2="60" stroke={fg} strokeWidth=".25" opacity=".4" /><line y1="-60" y2="60" stroke={fg} strokeWidth=".25" opacity=".4" />
          <path d={`M0 0 L${52 * Math.cos((a * Math.PI) / 180)} ${52 * Math.sin((a * Math.PI) / 180)} A52 52 0 0 0 ${52 * Math.cos(((a - 35) * Math.PI) / 180)} ${52 * Math.sin(((a - 35) * Math.PI) / 180)} Z`} fill={GREEN} opacity=".25" />
          <circle cx={18 + r(8) * 14} cy={-12 + r(9) * 8} r="1.6" fill={RED} />
          <circle cx={-26 + r(10) * 10} cy={14} r="1.2" fill={GOLD_HI} />
        </g>
      );
    }
    case "tecnologia": {
      const nodes = Array.from({ length: 14 }, (_, i) => [10 + ((h >> i) % 140), 10 + ((h >> (i + 3)) % 70)] as const);
      return (
        <g>
          <g stroke={fg} strokeWidth=".35" opacity=".55">
            {nodes.map(([x, y], i) => { const [x2, y2] = nodes[(i + 3) % nodes.length]; return <path key={i} d={`M${x} ${y} H${x2} V${y2}`} fill="none" />; })}
          </g>
          {nodes.map(([x, y], i) => <rect key={i} x={x - 1.4} y={y - 1.4} width="2.8" height="2.8" fill={i % 4 === 0 ? GOLD_HI : fg} />)}
          <rect x="66" y="31" width="28" height="28" fill="none" stroke={GOLD_HI} strokeWidth=".9" />
          <rect x="72" y="37" width="16" height="16" fill={GOLD} opacity=".4" />
        </g>
      );
    }
    case "comercio": {
      const colors = [RED, "#2E5E8E", GOLD, "#5B6B7A", GREEN];
      return (
        <g>
          {meridians}
          {Array.from({ length: 4 }, (_, row) => Array.from({ length: 7 - row }, (_, i) => (
            <g key={`${row}-${i}`}>
              <rect x={22 + i * 17 + row * 8} y={70 - row * 9} width="16" height="8" fill={colors[(h >> (i + row * 3)) % colors.length]} />
              {Array.from({ length: 5 }, (_, k) => <line key={k} x1={24 + i * 17 + row * 8 + k * 3} x2={24 + i * 17 + row * 8 + k * 3} y1={71 - row * 9} y2={77 - row * 9} stroke="#000" strokeWidth=".25" opacity=".35" />)}
            </g>
          )))}
        </g>
      );
    }
    case "politica-mexicana":
    case "mexico": {
      return (
        <g>
          {meridians}
          <g fill={fg} opacity=".75" transform="translate(40 30)">
            <path d="M40 0 L80 14 H0 Z" />
            {Array.from({ length: 9 }, (_, i) => <rect key={i} x={4 + i * 9} y="17" width="4" height="26" />)}
            <rect x="0" y="44" width="80" height="4" />
          </g>
          <rect x="0" y="80" width="160" height="10" fill={GREEN} opacity=".5" />
        </g>
      );
    }
    default:
      return (
        <g>
          {meridians}
          <line x1={cx * 1.6} x2={cx * 1.6} y1="0" y2="90" stroke={RED} strokeWidth=".6" opacity=".8" />
          <circle cx={cx * 1.6} cy="38" r="1.6" fill={RED} />
          <circle cx={cx * 1.6} cy="38" r="5" fill="none" stroke={RED} strokeWidth=".3" opacity=".7" />
        </g>
      );
  }
}

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/**
 * Ilustración tipográfica de marcador de posición cuando una nota no tiene
 * fotografía con licencia. Se identifica explícitamente como ilustración,
 * nunca como fotografía de un acontecimiento.
 */
export default function EditorialArt({ seed, category, label = true, className = "", lat, lng }: {
  seed: string; category: string; label?: boolean; className?: string; lat?: number; lng?: number;
}) {
  const h = hash(seed);
  const [bg, mid, fg] = PALETTES[h % PALETTES.length];
  const rot = (h % 30) - 15;
  const cx = 30 + (h % 40);
  const coords = lat !== undefined && lng !== undefined
    ? `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? "N" : "S"}  ${Math.abs(lng).toFixed(2)}°${lng >= 0 ? "E" : "O"}`
    : `${(h % 90)}.${h % 100}°N  ${(h >> 3) % 180}.${(h >> 5) % 100}°O`;
  const id = `g${h}`;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: bg }} role="img" aria-label={`Ilustración de la sección ${categoryName(category)} (sin fotografía)`}>
      <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id={id} cx={`${cx}%`} cy="40%" r="75%">
            <stop offset="0" stopColor={mid} />
            <stop offset="1" stopColor={bg} />
          </radialGradient>
        </defs>
        <rect width="160" height="90" fill={`url(#${id})`} />
        {motif(category, h, fg, rot, cx)}
      </svg>
      {label && (
        <>
          <span className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">{categoryName(category)}</span>
          <span className="absolute bottom-3 left-3 font-mono text-[10px] tracking-widest text-white/60">{coords}</span>
          <span className="absolute bottom-3 right-3 font-sans text-[9px] uppercase tracking-wider text-white/45">Ilustración · sin fotografía</span>
        </>
      )}
    </div>
  );
}
