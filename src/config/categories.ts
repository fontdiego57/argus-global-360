import type { Category } from "@/lib/types";

export const DEFAULT_CATEGORIES: Category[] = [
  // Internacional (regiones)
  { slug: "estados-unidos-canada", name: "Estados Unidos y Canadá", group: "region", description: "Política, economía y seguridad en Norteamérica.", order: 1, active: true },
  { slug: "mexico", name: "México", group: "region", description: "Actualidad nacional con contexto internacional.", order: 2, active: true },
  { slug: "america-latina", name: "América Latina", group: "region", description: "Elecciones, economía y diplomacia en la región.", order: 3, active: true },
  { slug: "europa", name: "Europa", group: "region", description: "Unión Europea, OTAN y política continental.", order: 4, active: true },
  { slug: "rusia-ucrania", name: "Rusia y Ucrania", group: "region", description: "Guerra, negociación y consecuencias globales.", order: 5, active: true },
  { slug: "medio-oriente", name: "Medio Oriente", group: "region", description: "Conflictos, energía y equilibrios regionales.", order: 6, active: true },
  { slug: "china-asia-pacifico", name: "China y Asia-Pacífico", group: "region", description: "Competencia estratégica y cadenas de suministro.", order: 7, active: true },
  { slug: "africa", name: "África", group: "region", description: "Seguridad, recursos y nuevas alianzas.", order: 8, active: true },
  // Temáticas
  { slug: "geopolitica", name: "Geopolítica", group: "tema", description: "Poder, territorio y estrategia entre Estados.", order: 10, active: true },
  { slug: "politica-mexicana", name: "Política mexicana", group: "tema", description: "Gobierno, Congreso, partidos e instituciones.", order: 11, active: true },
  { slug: "seguridad", name: "Seguridad y crimen organizado", group: "tema", description: "Violencia, justicia y políticas de seguridad.", order: 12, active: true },
  { slug: "defensa", name: "Defensa y conflictos", group: "tema", description: "Fuerzas armadas, guerras y control de armamento.", order: 13, active: true },
  { slug: "economia", name: "Economía y mercados", group: "tema", description: "Macroeconomía, finanzas y mercados.", order: 14, active: true },
  { slug: "metales-preciosos", name: "Oro y metales preciosos", group: "tema", description: "Oro, plata y metales: precios, bancos centrales, minería y refugio de valor.", order: 20, active: true },
  { slug: "trading", name: "Trading y mercados", group: "tema", description: "Bolsas, divisas, materias primas y cripto: claves para seguir los mercados. Información, no asesoría de inversión.", order: 21, active: true },
  { slug: "energia", name: "Energía y recursos", group: "tema", description: "Petróleo, gas, minerales críticos y transición.", order: 15, active: true },
  { slug: "tecnologia", name: "Tecnología e IA", group: "tema", description: "Inteligencia artificial, chips y ciberseguridad.", order: 16, active: true },
  { slug: "comercio", name: "Comercio internacional", group: "tema", description: "Aranceles, T-MEC y cadenas de valor.", order: 17, active: true },
  { slug: "diplomacia", name: "Diplomacia", group: "tema", description: "Relaciones exteriores y organismos multilaterales.", order: 18, active: true },
  { slug: "ultima-hora", name: "Última hora", group: "tema", description: "Lo más reciente, en desarrollo.", order: 19, active: true },
];

/** Menú principal (compacto, pensado para móvil). */
export const PRIMARY_NAV = [
  { href: "/seccion/ultima-hora", label: "Última hora" },
  { href: "/radar", label: "ARGUS RADAR" },
  { href: "/seccion/mexico", label: "México" },
  { href: "/seccion/geopolitica", label: "Geopolítica" },
  { href: "/seccion/economia", label: "Economía" },
  { href: "/seccion/metales-preciosos", label: "Oro y plata" },
  { href: "/seccion/trading", label: "Trading" },
  { href: "/seccion/seguridad", label: "Seguridad" },
  { href: "/seccion/defensa", label: "Defensa" },
  { href: "/seccion/tecnologia", label: "Tecnología" },
  { href: "/archivo", label: "Archivo" },
  { href: "/lo-mas-relevante-2026", label: "Lo mejor de 2026" },
  { href: "/mapa", label: "Mapa" },
  { href: "/mercados", label: "Mercados" },
];
