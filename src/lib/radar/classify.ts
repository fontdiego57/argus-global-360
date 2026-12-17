// Clasificación por reglas y diccionarios (es/en). Transparente y editable; sin modelos externos.
import { normalize } from "./text";
import type { CategoryId, Severity } from "./types";

const KW: Record<CategoryId, string[]> = {
  conflictos: [
    "guerra", "war", "ataque", "attack", "airstrike", "bombardeo", "misil", "missile", "drone strike", "dron", "drones",
    "ofensiva", "offensive", "enfrentamiento", "clashes", "militantes", "militants", "insurgentes", "rebeldes", "rebels",
    "cese al fuego", "alto el fuego", "ceasefire", "tregua", "truce", "conversaciones de paz", "peace talks", "invasion",
    "frontline", "frente", "desplazados", "displaced", "refugiados", "refugees", "crisis humanitaria", "humanitarian crisis",
  ],
  mexico: [
    "cartel", "carteles", "crimen organizado", "narco", "detenido", "detienen", "capturan", "decomiso", "aseguran",
    "guardia nacional", "sedena", "semar", "sspc", "fgr", "fiscalia", "homicidios", "sheinbaum", "mananera", "congreso de la union",
    "senado", "camara de diputados", "gobernador", "t-mec", "usmca", "remesas", "frontera norte", "harfuch",
  ],
  geopolitica: [
    "elecciones", "election", "elections", "cumbre", "summit", "sanciones", "sanctions", "golpe de estado", "coup",
    "protestas", "protests", "canciller", "foreign minister", "diplomatic", "diplomatico", "embajada", "embassy", "onu",
    "united nations", "consejo de seguridad", "security council", "g20", "g7", "brics", "otan", "nato", "union europea",
    "european union", "tratado", "treaty", "acuerdo", "parlamento", "parliament", "primer ministro", "prime minister", "presidente",
  ],
  defensa: [
    "presupuesto militar", "defense budget", "defence", "defensa", "armamento", "weapons", "ejercicios militares",
    "military exercise", "drills", "fragata", "frigate", "submarino", "submarine", "caza", "fighter jet", "f-35",
    "industria militar", "defense industry", "aeroespacial", "aerospace", "ejercito", "army", "fuerza aerea", "air force", "navy", "armada",
  ],
  economia: [
    "banco central", "central bank", "tasas", "interest rate", "rates", "inflacion", "inflation", "aranceles", "tariffs", "tariff",
    "bolsa", "stocks", "wall street", "mercados", "markets", "peso", "dolar", "dollar", "divisas", "pib", "gdp", "recesion",
    "recession", "fed", "banxico", "bce", "ecb", "nearshoring", "inversion", "investment", "deuda", "debt", "comercio", "trade",
  ],
  energia: [
    "petroleo", "oil", "crudo", "crude", "gas natural", "natural gas", "lng", "opep", "opec", "oro", "gold", "plata", "silver",
    "litio", "lithium", "cobre", "copper", "uranio", "uranium", "tierras raras", "rare earths", "mineria", "mining", "pemex", "cfe",
    "refineria", "refinery", "renovables", "renewables", "electricidad", "electricity", "energia", "energy",
  ],
  maritimo: [
    "canal de panama", "panama canal", "canal de suez", "suez", "ormuz", "hormuz", "malaca", "malacca", "bab el-mandeb",
    "mar rojo", "red sea", "buque", "buques", "ship", "ships", "tanker", "petrolero", "naviera", "shipping", "puerto", "ports",
    "contenedores", "container", "estrecho", "strait",
  ],
  desastres: [
    "sismo", "terremoto", "earthquake", "huracan", "hurricane", "tifon", "typhoon", "ciclon", "cyclone", "tormenta tropical",
    "tropical storm", "inundacion", "inundaciones", "flood", "floods", "incendio forestal", "wildfire", "volcan", "volcano",
    "erupcion", "eruption", "tsunami", "sequia", "drought", "deslave", "landslide", "deslizamiento de tierra", "alud", "avalancha", "lluvias torrenciales",
  ],
  tecnologia: [
    "inteligencia artificial", "artificial intelligence", " ia ", " ai ", "semiconductores", "semiconductor", "chips", "chip",
    "ciberataque", "cyberattack", "hackeo", "hack", "ransomware", "nvidia", "openai", "espacial", "space", "satelite", "satellite",
    "tecnologia", "technology", "apagon de internet", "outage",
  ],
  salud: [
    "epidemia", "epidemic", "pandemia", "pandemic", "brote", "outbreak", "oms", "world health organization", "ebola", "colera", "cholera", "dengue",
    "sarampion", "measles", "gripe aviar", "bird flu", "h5n1", "mpox", "vacuna", "vaccine", "emergencia sanitaria", "health emergency",
  ],
};

const CRITICAL = [
  "muertos", "killed", "dead", "deaths", "masacre", "massacre", "explosion", "bombardeo", "airstrike", "invasion",
  "declara la guerra", "declares war", "tsunami", "estado de emergencia", "state of emergency", "atentado",
];
const IMPORTANT = [
  "ataque", "attack", "misil", "missile", "heridos", "injured", "evacuacion", "evacuation", "sanciones", "sanctions",
  "huracan", "hurricane", "terremoto", "earthquake", "brote", "outbreak", "golpe", "coup", "aranceles", "tariffs",
];
const STABILIZING = [
  "cese al fuego", "alto el fuego", "ceasefire", "tregua", "truce", "acuerdo de paz", "peace deal", "liberan", "released",
  "retoman", "reabre", "reopens", "acuerdo", "agreement",
];

function count(t: string, list: string[]): number {
  let n = 0;
  for (const raw of list) {
    const k = raw.trim();
    if (t.includes(` ${k} `) || t.includes(` ${k}s `) || t.includes(` ${k}es `)) n++;
  }
  return n;
}

export interface Classification {
  category: CategoryId;
  severity: Severity;
  scores: Record<CategoryId, number>;
}

export function classifyText(text: string, opts: { countryIso?: string } = {}): Classification {
  const t = " " + normalize(text).replace(/[^a-z0-9ñ\s-]/g, " ") + " ";
  const scores = Object.fromEntries(Object.entries(KW).map(([k, list]) => [k, count(t, list)])) as Record<CategoryId, number>;
  // México: solo si el acontecimiento ocurre en México o lo menciona explícitamente.
  if (opts.countryIso === "MX") scores.mexico += 0.5;
  else if (!/ mexic/.test(t)) scores.mexico = Math.min(scores.mexico, 0);
  let category: CategoryId = "geopolitica";
  let best = 0;
  for (const [k, v] of Object.entries(scores) as [CategoryId, number][]) {
    if (v > best) {
      best = v;
      category = k;
    }
  }
  let severity: Severity = "info";
  if (count(t, STABILIZING) > 0 && count(t, CRITICAL) === 0) severity = "estabilizacion";
  else if (count(t, CRITICAL) > 0) severity = "critico";
  else if (count(t, IMPORTANT) > 0) severity = "importante";
  else if (category === "conflictos" || category === "desastres" || category === "salud") severity = "alerta";
  return { category, severity, scores };
}

export const KEYWORDS = KW;

/**
 * Tipo de suceso (subcategoría) por palabras clave. Orden = prioridad: gana el primero que coincida.
 * Es una etiqueta orientativa a partir del titular, no una verificación del hecho.
 */
export const EVENT_TYPES: { id: string; label: string; security: boolean; kw: string[] }[] = [
  { id: "drones", label: "Ataque con drones", security: true, kw: ["drone strike", "ataque con dron", "ataque con drones", "drones", "dron", "drone attack", "drones kamikaze"] },
  { id: "buque", label: "Ataque a buque", security: true, kw: ["ataque a buque", "buque atacado", "petrolero atacado", "ataque contra un buque", "ataques a embarcaciones", "ataque a embarcacion", "ship attacked", "attack on ship", "tanker attacked", "lancha"] },
  { id: "misiles", label: "Misiles", security: true, kw: ["misil", "misiles", "missile", "missiles", "cohetes", "rockets", "balistico", "ballistic"] },
  { id: "bombardeo", label: "Bombardeo / ataque aéreo", security: true, kw: ["bombardeo", "bombardeos", "bombardea", "bombardean", "airstrike", "airstrikes", "ataque aereo", "ataques aereos", "air strike", "shelling"] },
  { id: "atentado", label: "Atentado / explosión", security: true, kw: ["atentado", "coche bomba", "car bomb", "explosivo", "explosivos", "explosion", "explosiones", "bombing", "suicide bomber"] },
  { id: "enfrentamiento", label: "Enfrentamiento armado", security: true, kw: ["enfrentamiento", "enfrentamientos", "balacera", "balaceras", "tiroteo", "clashes", "combates", "fighting", "emboscada", "ambush", "agresion armada", "ataque armado"] },
  { id: "homicidio", label: "Homicidio / masacre", security: true, kw: ["masacre", "massacre", "homicidio", "homicidios", "asesinato", "asesinan", "asesinado", "asesinada", "ejecutados", "fosa clandestina", "fosas", "cuerpos", "killed", "murdered"] },
  { id: "secuestro", label: "Secuestro / desaparición", security: true, kw: ["secuestro", "secuestran", "secuestrados", "desaparecidos", "desaparecidas", "desaparicion", "privados de la libertad", "kidnapping", "kidnapped", "abducted", "rehenes", "hostages"] },
  { id: "ataque", label: "Ataque", security: true, kw: ["ataque", "ataques", "atacan", "atacaron", "atacado", "attack", "attacks", "attacked", "ofensiva", "offensive"] },
  { id: "captura", label: "Detención / captura", security: true, kw: ["detienen", "detenido", "detenidos", "detencion", "capturan", "captura", "arrestan", "arresto", "arrested", "extradicion", "extraditado", "extradited", "abatido", "abatidos"] },
  { id: "decomiso", label: "Decomiso", security: true, kw: ["decomiso", "decomisan", "aseguran", "aseguramiento", "incautan", "incautacion", "seized", "seizure", "fentanilo", "cocaina", "narcolaboratorio", "narcolaboratorios", "metanfetamina"] },
  { id: "investigacion", label: "Investigación / proceso judicial", security: true, kw: ["investigacion", "investigan", "fiscalia", "fgr", "uif", "lavado de dinero", "money laundering", "acusado", "acusada", "acusacion", "imputado", "vinculan a proceso", "vinculado a proceso", "sentencia", "sentenciado", "juicio", "tribunal", "corte penal internacional", "indictment", "indicted", "sancion", "sanciones del tesoro", "ofac"] },
  { id: "alto-el-fuego", label: "Negociación / alto el fuego", security: false, kw: ["alto el fuego", "cese al fuego", "ceasefire", "tregua", "truce", "conversaciones de paz", "peace talks", "negociaciones", "acuerdo de paz", "peace deal"] },
  { id: "protesta", label: "Protesta / bloqueo", security: false, kw: ["protesta", "protestas", "manifestacion", "manifestantes", "marcha", "bloqueo", "bloqueos", "protest", "protesters"] },
  { id: "ciber", label: "Ciberataque", security: false, kw: ["ciberataque", "ciberataques", "hackeo", "hackers", "ransomware", "cyberattack"] },
];

export function detectEventType(text: string): (typeof EVENT_TYPES)[number] | undefined {
  const t = " " + normalize(text).replace(/[^a-z0-9ñ\s-]/g, " ") + " ";
  return EVENT_TYPES.find((x) => count(t, x.kw) > 0);
}
