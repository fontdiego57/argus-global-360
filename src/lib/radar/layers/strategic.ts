// Puntos estratégicos, bases militares y puertos principales (capa de referencia).
// Ubicaciones aproximadas tomadas de información pública (enciclopedias y sitios oficiales).
// No es un inventario militar completo ni muestra despliegues en tiempo real.

export type PlaceKind = "estrecho" | "base" | "puerto";

export interface StrategicPlace {
  id: string;
  kind: PlaceKind;
  name: string;
  lat: number;
  lon: number;
  /** Operador o país (bases) o tipo de carga (puertos). */
  who?: string;
  note: string;
}

export const CHOKEPOINTS: StrategicPlace[] = [
  { id: "ormuz", kind: "estrecho", name: "Estrecho de Ormuz", lat: 26.57, lon: 56.25, note: "Paso entre el golfo Pérsico y el mar Arábigo; por aquí sale una parte muy grande del petróleo y gas que se exporta por mar." },
  { id: "bab-el-mandeb", kind: "estrecho", name: "Estrecho de Bab el-Mandeb", lat: 12.58, lon: 43.33, note: "Une el mar Rojo con el golfo de Adén; ruta obligada entre Asia y Europa vía Suez." },
  { id: "suez", kind: "estrecho", name: "Canal de Suez", lat: 30.58, lon: 32.27, note: "Canal egipcio que conecta el Mediterráneo con el mar Rojo." },
  { id: "malaca", kind: "estrecho", name: "Estrecho de Malaca", lat: 2.5, lon: 101.3, note: "Principal paso entre el océano Índico y el Pacífico; clave para el comercio y el petróleo hacia China, Japón y Corea." },
  { id: "panama", kind: "estrecho", name: "Canal de Panamá", lat: 9.08, lon: -79.68, note: "Conecta el Atlántico con el Pacífico; sensible a sequías que limitan su capacidad." },
  { id: "bosforo", kind: "estrecho", name: "Estrecho del Bósforo", lat: 41.12, lon: 29.07, note: "Única salida del mar Negro al Mediterráneo; lo controla Turquía." },
  { id: "gibraltar", kind: "estrecho", name: "Estrecho de Gibraltar", lat: 35.95, lon: -5.6, note: "Entrada del Atlántico al Mediterráneo." },
  { id: "taiwan", kind: "estrecho", name: "Estrecho de Taiwán", lat: 24.3, lon: 119.5, note: "Paso marítimo muy transitado entre China continental y Taiwán; foco de tensión militar." },
  { id: "dover", kind: "estrecho", name: "Paso de Calais (Dover)", lat: 51.0, lon: 1.45, note: "Uno de los pasos marítimos con más tráfico del mundo." },
  { id: "buena-esperanza", kind: "estrecho", name: "Cabo de Buena Esperanza", lat: -34.36, lon: 18.47, note: "Ruta alternativa a Suez alrededor de África cuando el mar Rojo es inseguro." },
  { id: "kerch", kind: "estrecho", name: "Estrecho de Kerch", lat: 45.3, lon: 36.5, note: "Une el mar Negro con el mar de Azov." },
  { id: "mar-china-meridional", kind: "estrecho", name: "Mar de China Meridional (islas Spratly)", lat: 10.0, lon: 114.0, note: "Zona con reclamos territoriales de varios países y gran tráfico comercial." },
];

export const BASES: StrategicPlace[] = [
  { id: "ramstein", kind: "base", name: "Base Aérea de Ramstein", lat: 49.44, lon: 7.6, who: "Estados Unidos (en Alemania)", note: "Principal centro aéreo de EE. UU. en Europa." },
  { id: "diego-garcia", kind: "base", name: "Diego García", lat: -7.31, lon: 72.41, who: "Estados Unidos y Reino Unido", note: "Base en el océano Índico." },
  { id: "andersen", kind: "base", name: "Base Aérea Andersen (Guam)", lat: 13.58, lon: 144.93, who: "Estados Unidos", note: "Base aérea en el Pacífico occidental." },
  { id: "kadena", kind: "base", name: "Base Aérea de Kadena (Okinawa)", lat: 26.36, lon: 127.77, who: "Estados Unidos (en Japón)", note: "Mayor base aérea de EE. UU. en Asia oriental." },
  { id: "yokosuka", kind: "base", name: "Base naval de Yokosuka", lat: 35.29, lon: 139.67, who: "Estados Unidos (en Japón)", note: "Sede de la Séptima Flota de EE. UU." },
  { id: "humphreys", kind: "base", name: "Camp Humphreys", lat: 36.96, lon: 127.03, who: "Estados Unidos (en Corea del Sur)", note: "Mayor base de EE. UU. en el extranjero por superficie." },
  { id: "al-udeid", kind: "base", name: "Base Aérea de Al Udeid", lat: 25.12, lon: 51.32, who: "Estados Unidos (en Catar)", note: "Mayor base de EE. UU. en Oriente Medio." },
  { id: "bahrein", kind: "base", name: "Apoyo Naval Baréin", lat: 26.21, lon: 50.61, who: "Estados Unidos (en Baréin)", note: "Sede de la Quinta Flota de EE. UU." },
  { id: "lemonnier", kind: "base", name: "Camp Lemonnier", lat: 11.55, lon: 43.15, who: "Estados Unidos (en Yibuti)", note: "Única base permanente de EE. UU. en África." },
  { id: "yibuti-china", kind: "base", name: "Base de apoyo de China en Yibuti", lat: 11.59, lon: 43.06, who: "China (en Yibuti)", note: "Primera base militar de China en el extranjero." },
  { id: "incirlik", kind: "base", name: "Base Aérea de Incirlik", lat: 37.0, lon: 35.43, who: "Turquía, con presencia de EE. UU.", note: "Base de la OTAN en el sur de Turquía." },
  { id: "rota", kind: "base", name: "Base naval de Rota", lat: 36.64, lon: -6.35, who: "España, con presencia de EE. UU.", note: "Base de la OTAN junto al estrecho de Gibraltar." },
  { id: "norfolk", kind: "base", name: "Estación Naval de Norfolk", lat: 36.95, lon: -76.31, who: "Estados Unidos", note: "Mayor base naval del mundo." },
  { id: "pearl-harbor", kind: "base", name: "Pearl Harbor–Hickam", lat: 21.35, lon: -157.95, who: "Estados Unidos", note: "Sede de la Flota del Pacífico de EE. UU." },
  { id: "san-diego", kind: "base", name: "Base naval de San Diego", lat: 32.68, lon: -117.13, who: "Estados Unidos", note: "Principal puerto de la flota del Pacífico." },
  { id: "guantanamo", kind: "base", name: "Base naval de Guantánamo", lat: 19.9, lon: -75.1, who: "Estados Unidos (en Cuba)", note: "Base en el sureste de Cuba." },
  { id: "pituffik", kind: "base", name: "Base Espacial de Pituffik (Thule)", lat: 76.53, lon: -68.7, who: "Estados Unidos (en Groenlandia)", note: "Base en el Ártico." },
  { id: "souda", kind: "base", name: "Bahía de Souda (Creta)", lat: 35.53, lon: 24.15, who: "Grecia, con presencia de EE. UU.", note: "Base naval en el Mediterráneo oriental." },
  { id: "akrotiri", kind: "base", name: "RAF Akrotiri", lat: 34.59, lon: 32.99, who: "Reino Unido (en Chipre)", note: "Base aérea británica en el Mediterráneo oriental." },
  { id: "faslane", kind: "base", name: "Base naval de Faslane", lat: 56.07, lon: -4.82, who: "Reino Unido", note: "Base de los submarinos nucleares británicos." },
  { id: "toulon", kind: "base", name: "Base naval de Tolón", lat: 43.11, lon: 5.92, who: "Francia", note: "Principal base de la Marina francesa." },
  { id: "sevastopol", kind: "base", name: "Sebastopol", lat: 44.62, lon: 33.53, who: "Rusia (Crimea ocupada)", note: "Base de la Flota del mar Negro." },
  { id: "baltiysk", kind: "base", name: "Baltiysk (Kaliningrado)", lat: 54.65, lon: 19.9, who: "Rusia", note: "Base de la Flota del Báltico." },
  { id: "severomorsk", kind: "base", name: "Severomorsk", lat: 69.07, lon: 33.42, who: "Rusia", note: "Base de la Flota del Norte." },
  { id: "vladivostok", kind: "base", name: "Vladivostok", lat: 43.11, lon: 131.89, who: "Rusia", note: "Base de la Flota del Pacífico." },
  { id: "yulin", kind: "base", name: "Base naval de Yulin (Hainan)", lat: 18.22, lon: 109.55, who: "China", note: "Base de submarinos en el mar de China Meridional." },
  { id: "qingdao", kind: "base", name: "Base naval de Qingdao", lat: 36.07, lon: 120.38, who: "China", note: "Base de la Flota del Norte china." },
];

export const PORTS: StrategicPlace[] = [
  { id: "shanghai", kind: "puerto", name: "Shanghái (Yangshan)", lat: 30.62, lon: 122.07, who: "Contenedores", note: "Puerto de contenedores con más movimiento del mundo." },
  { id: "singapur", kind: "puerto", name: "Singapur", lat: 1.26, lon: 103.84, who: "Contenedores y combustibles", note: "Gran centro de transbordo y abastecimiento de combustible." },
  { id: "ningbo", kind: "puerto", name: "Ningbo-Zhoushan", lat: 29.94, lon: 121.88, who: "Contenedores y graneles", note: "Uno de los puertos más grandes por tonelaje." },
  { id: "shenzhen", kind: "puerto", name: "Shenzhen (Yantian)", lat: 22.57, lon: 114.27, who: "Contenedores", note: "Puerto clave del sur de China." },
  { id: "qingdao-p", kind: "puerto", name: "Qingdao", lat: 36.07, lon: 120.32, who: "Contenedores", note: "Puerto del norte de China." },
  { id: "busan", kind: "puerto", name: "Busan", lat: 35.1, lon: 129.04, who: "Contenedores", note: "Principal puerto de Corea del Sur." },
  { id: "kaohsiung", kind: "puerto", name: "Kaohsiung", lat: 22.61, lon: 120.28, who: "Contenedores", note: "Principal puerto de Taiwán." },
  { id: "rotterdam", kind: "puerto", name: "Róterdam", lat: 51.95, lon: 4.14, who: "Contenedores y petróleo", note: "Mayor puerto de Europa." },
  { id: "amberes", kind: "puerto", name: "Amberes-Brujas", lat: 51.27, lon: 4.33, who: "Contenedores y químicos", note: "Segundo puerto de Europa." },
  { id: "hamburgo", kind: "puerto", name: "Hamburgo", lat: 53.54, lon: 9.97, who: "Contenedores", note: "Principal puerto de Alemania." },
  { id: "algeciras", kind: "puerto", name: "Algeciras", lat: 36.13, lon: -5.43, who: "Contenedores", note: "Puerto de transbordo junto a Gibraltar." },
  { id: "pireo", kind: "puerto", name: "El Pireo", lat: 37.94, lon: 23.62, who: "Contenedores", note: "Principal puerto de Grecia." },
  { id: "port-said", kind: "puerto", name: "Port Said", lat: 31.26, lon: 32.3, who: "Contenedores", note: "Entrada norte del canal de Suez." },
  { id: "jebel-ali", kind: "puerto", name: "Jebel Ali (Dubái)", lat: 25.01, lon: 55.06, who: "Contenedores", note: "Mayor puerto de Oriente Medio." },
  { id: "fujairah", kind: "puerto", name: "Fujairah", lat: 25.17, lon: 56.36, who: "Petróleo y combustibles", note: "Terminal petrolera fuera del estrecho de Ormuz." },
  { id: "ras-tanura", kind: "puerto", name: "Ras Tanura", lat: 26.64, lon: 50.16, who: "Petróleo", note: "Principal terminal de exportación de crudo de Arabia Saudita." },
  { id: "kharg", kind: "puerto", name: "Isla de Kharg", lat: 29.24, lon: 50.32, who: "Petróleo", note: "Principal terminal de exportación de crudo de Irán." },
  { id: "basora", kind: "puerto", name: "Basora (terminales petroleras)", lat: 29.78, lon: 48.8, who: "Petróleo", note: "Terminales de exportación de crudo de Irak." },
  { id: "jamnagar", kind: "puerto", name: "Jamnagar (Sikka)", lat: 22.43, lon: 69.83, who: "Petróleo", note: "Zona de refinerías más grande del mundo, en India." },
  { id: "novorossiysk", kind: "puerto", name: "Novorossiysk", lat: 44.72, lon: 37.79, who: "Petróleo y granos", note: "Principal puerto ruso en el mar Negro." },
  { id: "primorsk", kind: "puerto", name: "Primorsk", lat: 60.35, lon: 28.62, who: "Petróleo", note: "Terminal petrolera rusa en el Báltico." },
  { id: "port-klang", kind: "puerto", name: "Port Klang", lat: 3.0, lon: 101.39, who: "Contenedores", note: "Principal puerto de Malasia, en el estrecho de Malaca." },
  { id: "durban", kind: "puerto", name: "Durban", lat: -29.87, lon: 31.03, who: "Contenedores", note: "Mayor puerto de África subsahariana." },
  { id: "tanger-med", kind: "puerto", name: "Tánger Med", lat: 35.89, lon: -5.5, who: "Contenedores", note: "Gran puerto de transbordo en Marruecos." },
  { id: "los-angeles", kind: "puerto", name: "Los Ángeles / Long Beach", lat: 33.75, lon: -118.22, who: "Contenedores", note: "Principal entrada de mercancías de Asia a EE. UU." },
  { id: "nueva-york", kind: "puerto", name: "Nueva York / Nueva Jersey", lat: 40.68, lon: -74.15, who: "Contenedores", note: "Principal puerto de la costa este de EE. UU." },
  { id: "houston", kind: "puerto", name: "Houston", lat: 29.73, lon: -95.02, who: "Petróleo y contenedores", note: "Centro petrolero y petroquímico de EE. UU." },
  { id: "corpus-christi", kind: "puerto", name: "Corpus Christi", lat: 27.81, lon: -97.4, who: "Petróleo", note: "Mayor puerto exportador de crudo de EE. UU." },
  { id: "santos", kind: "puerto", name: "Santos", lat: -23.98, lon: -46.3, who: "Contenedores y granos", note: "Mayor puerto de América Latina." },
  { id: "colon", kind: "puerto", name: "Colón / Balboa", lat: 9.35, lon: -79.89, who: "Contenedores", note: "Puertos en los extremos del canal de Panamá." },
  { id: "manzanillo", kind: "puerto", name: "Manzanillo (Colima)", lat: 19.07, lon: -104.3, who: "Contenedores", note: "Principal puerto de contenedores de México." },
  { id: "lazaro-cardenas", kind: "puerto", name: "Lázaro Cárdenas", lat: 17.93, lon: -102.17, who: "Contenedores y graneles", note: "Puerto del Pacífico mexicano." },
  { id: "veracruz", kind: "puerto", name: "Veracruz", lat: 19.21, lon: -96.13, who: "Contenedores y autos", note: "Principal puerto del golfo de México en México." },
  { id: "altamira", kind: "puerto", name: "Altamira", lat: 22.48, lon: -97.86, who: "Contenedores y petroquímicos", note: "Puerto industrial de Tamaulipas." },
  { id: "dos-bocas", kind: "puerto", name: "Dos Bocas (Paraíso, Tabasco)", lat: 18.43, lon: -93.18, who: "Petróleo", note: "Terminal y refinería Olmeca de Pemex." },
  { id: "salina-cruz", kind: "puerto", name: "Salina Cruz", lat: 16.17, lon: -95.2, who: "Petróleo y carga", note: "Puerto del Corredor Interoceánico." },
  { id: "coatzacoalcos", kind: "puerto", name: "Coatzacoalcos", lat: 18.14, lon: -94.41, who: "Petroquímicos y carga", note: "Extremo atlántico del Corredor Interoceánico." },
];
