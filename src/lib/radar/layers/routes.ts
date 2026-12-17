// Rutas marítimas principales (trazado aproximado por puntos en el mar, solo como referencia visual).
// No son rutas exactas ni posiciones de barcos en tiempo real.

export type RouteKind = "petroleo" | "contenedores";

export interface SeaRoute {
  id: string;
  name: string;
  kind: RouteKind;
  note: string;
  /** [longitud, latitud] */
  coords: [number, number][];
}

type P = [number, number];
// Tramos reutilizables (lon, lat).
const CHINA_ESTE_A_MALACA: P[] = [[122.6, 30.9], [119.4, 24.0], [115.5, 20.0], [110.0, 12.0], [108.0, 8.0], [104.6, 2.0], [103.9, 1.2], [103.4, 1.3]];
const MALACA_A_SRI_LANKA: P[] = [[101.0, 2.8], [99.0, 4.6], [97.4, 6.0], [92.0, 6.0], [80.6, 5.3]];
const SRI_LANKA_A_ADEN: P[] = [[72.0, 8.0], [58.0, 11.5], [50.0, 13.2], [45.5, 12.4], [43.4, 12.6]];
const MAR_ROJO_A_SUEZ: P[] = [[41.8, 15.5], [38.6, 20.0], [35.5, 25.0], [33.9, 27.8], [32.55, 29.9], [32.35, 31.3]];
const MEDITERRANEO_A_GIBRALTAR: P[] = [[29.0, 33.5], [25.0, 34.2], [18.0, 35.5], [11.6, 37.3], [5.0, 37.6], [-2.0, 36.1], [-5.6, 35.95]];
const GIBRALTAR_A_ROTTERDAM: P[] = [[-7.5, 36.1], [-9.8, 37.0], [-10.0, 43.0], [-6.0, 48.5], [-2.0, 50.1], [0.5, 50.6], [1.6, 51.0], [3.0, 51.8], [3.9, 51.98]];
const GOLFO_A_ORMUZ: P[] = [[50.6, 26.8], [53.0, 26.5], [56.4, 26.5], [58.0, 25.0], [61.0, 22.0]];
const ORMUZ_A_SRI_LANKA: P[] = [[70.0, 12.0], [80.6, 5.3]];

export const SEA_ROUTES: SeaRoute[] = [
  {
    id: "asia-europa-suez",
    name: "Asia–Europa por Suez",
    kind: "contenedores",
    note: "Ruta de contenedores entre China y el norte de Europa por Malaca, el mar Rojo y Suez.",
    coords: [...CHINA_ESTE_A_MALACA, ...MALACA_A_SRI_LANKA, ...SRI_LANKA_A_ADEN, ...MAR_ROJO_A_SUEZ, ...MEDITERRANEO_A_GIBRALTAR, ...GIBRALTAR_A_ROTTERDAM],
  },
  {
    id: "golfo-asia",
    name: "Golfo Pérsico–Asia oriental",
    kind: "petroleo",
    note: "Crudo del golfo Pérsico hacia China, Japón y Corea por Ormuz y Malaca.",
    coords: [...GOLFO_A_ORMUZ, ...ORMUZ_A_SRI_LANKA, ...[...MALACA_A_SRI_LANKA].reverse(), ...[...CHINA_ESTE_A_MALACA].reverse()],
  },
  {
    id: "golfo-europa",
    name: "Golfo Pérsico–Europa",
    kind: "petroleo",
    note: "Crudo del golfo Pérsico hacia Europa por Bab el-Mandeb y Suez (en épocas de ataques en el mar Rojo, muchos buques rodean África).",
    coords: [...GOLFO_A_ORMUZ, [55.0, 15.0], [50.0, 13.2], [45.5, 12.4], [43.4, 12.6], ...MAR_ROJO_A_SUEZ, ...MEDITERRANEO_A_GIBRALTAR, ...GIBRALTAR_A_ROTTERDAM],
  },
  {
    id: "rusia-india",
    name: "Mar Negro–India",
    kind: "petroleo",
    note: "Crudo ruso desde Novorossiysk hacia India por el Bósforo y Suez.",
    coords: [[37.7, 44.6], [35.0, 44.0], [30.5, 42.5], [29.1, 41.2], [28.0, 40.7], [26.4, 40.2], [25.5, 39.0], [24.5, 36.0], [29.0, 33.5], [32.35, 31.3], ...[...MAR_ROJO_A_SUEZ].reverse(), [43.4, 12.6], [45.5, 12.4], [50.0, 13.2], [62.0, 18.0], [68.8, 22.3]],
  },
  {
    id: "transpacifico",
    name: "Transpacífica Asia–Norteamérica",
    kind: "contenedores",
    note: "Ruta de contenedores entre China y la costa oeste de EE. UU.",
    coords: [[122.6, 30.9], [131.5, 30.0], [140.0, 33.0], [170.0, 40.0], [180.0, 41.0]],
  },
  {
    id: "transpacifico-b",
    name: "Transpacífica Asia–Norteamérica (cont.)",
    kind: "contenedores",
    note: "Ruta de contenedores entre China y la costa oeste de EE. UU.",
    coords: [[-180.0, 41.0], [-150.0, 40.0], [-125.0, 35.0], [-118.3, 33.6]],
  },
  {
    id: "asia-mexico",
    name: "Asia–Pacífico mexicano",
    kind: "contenedores",
    note: "Contenedores de Asia hacia Manzanillo y Lázaro Cárdenas.",
    coords: [[122.6, 30.9], [131.5, 30.0], [160.0, 25.0], [180.0, 22.5]],
  },
  {
    id: "asia-mexico-b",
    name: "Asia–Pacífico mexicano (cont.)",
    kind: "contenedores",
    note: "Contenedores de Asia hacia Manzanillo y Lázaro Cárdenas.",
    coords: [[-180.0, 22.5], [-140.0, 20.0], [-110.0, 19.0], [-104.4, 18.9]],
  },
  {
    id: "golfo-mexico-europa",
    name: "Golfo de México–Europa",
    kind: "petroleo",
    note: "Crudo, gas natural licuado y productos de la costa del golfo de EE. UU. hacia Europa.",
    coords: [[-94.7, 29.0], [-88.0, 25.0], [-84.0, 23.9], [-81.0, 24.2], [-79.8, 25.5], [-79.0, 30.0], [-70.0, 36.0], [-40.0, 45.0], [-10.0, 49.0], [-5.5, 49.5], [-2.0, 50.1], [0.5, 50.6], [1.6, 51.0], [3.0, 51.8], [3.9, 51.98]],
  },
  {
    id: "transatlantica",
    name: "Transatlántica Europa–Nueva York",
    kind: "contenedores",
    note: "Ruta de contenedores entre el norte de Europa y la costa este de EE. UU.",
    coords: [[3.9, 51.98], [1.6, 51.0], [-2.0, 50.1], [-5.5, 49.5], [-20.0, 48.0], [-50.0, 43.0], [-65.0, 41.0], [-73.5, 40.3]],
  },
  {
    id: "panama-asia",
    name: "Costa este de EE. UU.–Asia por Panamá",
    kind: "contenedores",
    note: "Contenedores entre Nueva York y Asia a través del canal de Panamá.",
    coords: [[-73.5, 40.3], [-74.0, 35.0], [-73.0, 28.0], [-73.0, 22.5], [-73.8, 20.0], [-76.0, 17.0], [-79.9, 9.6], [-79.5, 8.8], [-80.0, 7.0], [-120.0, 20.0], [-160.0, 30.0], [-180.0, 33.0]],
  },
  {
    id: "panama-asia-b",
    name: "Costa este de EE. UU.–Asia por Panamá (cont.)",
    kind: "contenedores",
    note: "Contenedores entre Nueva York y Asia a través del canal de Panamá.",
    coords: [[180.0, 33.0], [160.0, 35.0], [140.0, 33.0], [131.5, 30.0], [122.6, 30.9]],
  },
  {
    id: "brasil-china",
    name: "Brasil–China por el cabo de Buena Esperanza",
    kind: "contenedores",
    note: "Granos y minerales de Brasil hacia China rodeando África.",
    coords: [[-46.2, -24.2], [-30.0, -30.0], [0.0, -34.0], [18.0, -35.5], [30.0, -37.0], [70.0, -20.0], [103.0, -9.0], [105.8, -6.0], [108.0, -5.0], [108.6, -1.8], [108.0, 3.0], [109.5, 5.0], [111.0, 12.0], [115.5, 20.0], [119.4, 24.0], [122.6, 30.9]],
  },
];
