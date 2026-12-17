/**
 * NOTAS REALES — corte editorial del 16–17 de diciembre de 2026.
 *
 * Reglas aplicadas a cada nota:
 *  - Redacción propia; nada se copia de los medios citados.
 *  - Cada dato publicado está respaldado por al menos dos fuentes independientes,
 *    enlazadas en `sources`. Lo que solo aparecía en una fuente se omitió.
 *  - Las fotografías provienen de Wikimedia Commons con licencia libre verificada
 *    (autor y licencia en el crédito). Son fotos de archivo o de referencia del
 *    lugar o del tema, NO del acontecimiento descrito, y así se indica en el pie.
 *  - Las notas de mercados llevan el aviso de que no son asesoría de inversión.
 */
import type { Article, MediaAsset, Source } from "@/lib/types";
import { EXPANSIONS } from "./expansions";
import { FOTO_POR_NOTA } from "./fotos-notas";
import { FOTOS_LOCALES } from "./fotos-locales";

export const VERIFIED_AT = "2026-12-17T06:40:00.000Z";
export const DESK = "Redacción Argus Global 360";

let srcN = 0;
export const src = (name: string, url: string, type: Source["type"] = "medio"): Source => ({
  id: `src-${++srcN}`,
  name,
  url,
  type,
  verified: true,
  verifiedBy: DESK,
  verifiedAt: VERIFIED_AT,
});

type Photo = { file: string; credit: string; license: string; alt: string };
/** Fotos de Wikimedia Commons; licencia comprobada vía API de Commons (extmetadata). */
export const PHOTOS = {
  orobdf: { file: "Gold ingot and bar of Banque de France.jpg", credit: "Ibex73", license: "CC BY 4.0", alt: "Lingote y barra de oro en exhibición en el Banco de Francia" },
  oro2: { file: "Gold bullion 1.jpg", credit: "Szaaman", license: "Dominio público", alt: "Lingote de oro de 400 onzas troy" },
  plata: { file: "Scottsdale Mint 100 Troy Ounce Silver Bar.jpg", credit: "Sunfl0wer812", license: "CC BY-SA 4.0", alt: "Barra de plata de 100 onzas troy" },
  banxico: { file: "Banco de México - Fachada, Ciudad de México.jpg", credit: "Juan Carlos Fonseca Mata", license: "CC BY-SA 4.0", alt: "Fachada del edificio del Banco de México en el Centro Histórico de la Ciudad de México" },
  fed: { file: "Marriner S. Eccles Federal Reserve Board Building.jpg", credit: "AgnosticPreachersKid", license: "CC BY-SA 3.0", alt: "Edificio Marriner S. Eccles, sede de la Junta de la Reserva Federal en Washington" },
  nyse: { file: "NYSE127.jpg", credit: "Ryan Lawler", license: "Dominio público", alt: "Piso de remates de la Bolsa de Nueva York visto desde la galería" },
  ormuz: { file: "Strait of Hormuz.jpg", credit: "Pascal", license: "Dominio público", alt: "Mapa del estrecho de Ormuz" },
  kremlin: { file: "Moscow Kremlin from Kamenny bridge.jpg", credit: "Julmin (retoque: Surendil)", license: "CC BY-SA 1.0", alt: "Panorámica del Kremlin de Moscú desde el puente Bolshoi Kamenny" },
  ustr: { file: "Winder Building.jpg", credit: "APK", license: "CC BY-SA 3.0", alt: "Edificio Winder en Washington, sede de la Oficina del Representante Comercial de EE. UU." },
  boj: { file: "Bank of Japan building (80931).jpg", credit: "Syced", license: "CC0 (dominio público)", alt: "Edificio del Banco de Japón en Tokio" },
  monterrey: { file: "Palacio de gobierno de Monterrey, Nuevo León.JPG", credit: "Fernando2812l", license: "CC BY-SA 4.0", alt: "Palacio de Gobierno de Nuevo León en Monterrey" },
  zocalo: { file: "Mexico City Zocalo.jpg", credit: "SElefant", license: "CC BY-SA 3.0", alt: "Zócalo de la Ciudad de México y Palacio Nacional" },
} satisfies Record<string, Photo>;
export type PhotoKey = keyof typeof PHOTOS;

const commonsPage = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;

export function photo(key: PhotoKey, caption: string): MediaAsset {
  const p: Photo = PHOTOS[key];
  return {
    id: `foto-${key}`,
    url: `/fotos/${key}.jpg`,
    kind: "image",
    alt: p.alt,
    caption,
    credit: p.credit,
    source: "Wikimedia Commons",
    sourceUrl: commonsPage(p.file),
    license: p.license,
    isAIGenerated: false,
    createdAt: VERIFIED_AT,
  };
}

/** Foto de Commons elegida para una nota concreta (se guarda el enlace, no el archivo). */
export type CommonsPhoto = { archivo: string; url: string; autor: string; licencia: string; alt: string; pie: string };

/** Licencias libres aceptadas (las que permiten publicar con crédito, sin pagar). */
export const FREE_LICENSE = /^(CC0( 1\.0)?( \(dominio público\))?|Dominio público|Public domain|PD[- ][A-Za-z0-9 .-]+|CC BY(-SA)? [1-4]\.0( [A-Za-z]{2,3})?)$/i;
const COMMONS_FILE = /^https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/(thumb\/)?[0-9a-f]\/[0-9a-f]{2}\//;

/** Valida una foto de Commons; devuelve null si algo no cumple (licencia, host, textos). */
export function commonsPhoto(c: Partial<Record<keyof CommonsPhoto, unknown>>, id?: string): MediaAsset | null {
  const t = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.replace(/<[^>]*>/g, "").trim().slice(0, max) : "");
  const archivo = t(c.archivo, 240).replace(/^File:/i, "");
  const url = typeof c.url === "string" ? c.url : "";
  const licencia = t(c.licencia, 60);
  const autor = t(c.autor, 120);
  const alt = t(c.alt, 300);
  const pie = t(c.pie, 400);
  if (!archivo || !COMMONS_FILE.test(url) || /["'<>\s]/.test(url) || !FREE_LICENSE.test(licencia) || !autor || !alt || !pie) return null;
  return {
    id: id || `foto-c-${archivo.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 60)}`,
    url,
    kind: "image",
    alt,
    caption: pie,
    credit: autor,
    source: "Wikimedia Commons",
    sourceUrl: commonsPage(archivo),
    license: licencia,
    isAIGenerated: false,
    createdAt: VERIFIED_AT,
  };
}

export type NewsSeed = Partial<Article> &
  Pick<Article, "slug" | "title" | "subtitle" | "category" | "body" | "sources"> & { at: string };

export const INVEST = "Este contenido es informativo y no constituye asesoría de inversión.";

const news: NewsSeed[] = [
  // ───────────── ORO Y PLATA ─────────────
  {
    at: "2026-12-17T05:50:00Z", slug: "oro-retrocede-dolar-firme-apuestas-alzas-fed", kind: "noticia", featured: true,
    title: "El oro retrocede cerca de 1.8% por un dólar firme y apuestas de más alzas de la Fed",
    subtitle: "El metal perdió cerca de 1.8% el miércoles y rondó los 3,640 dólares por onza; en la sesión asiática del jueves intentaba recuperarse.",
    category: "metales-preciosos", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "MEX"], tags: ["oro", "Reserva Federal", "dólar", "inflación"],
    summary: [
      "El oro spot bajó entre 1.7% y 1.8% el 16 de diciembre, hasta la zona de 3,640 dólares por onza.",
      "Pesaron el dólar fuerte y una inflación al productor más alta de lo esperado en EE. UU., que alimenta apuestas de nuevas alzas de tasas.",
    ],
    body: `[HECHO] El precio spot del oro retrocedió entre 1.7% y 1.8% durante la sesión del miércoles 16 de diciembre y se ubicó alrededor de los 3,640 dólares por onza troy, según los reportes de mercado de USAGOLD y Aktualita.

[HECHO] Las cotizaciones de media mañana publicadas por Fortune y Yahoo Finance ya mostraban el metal en la franja de 3,640 a 3,655 dólares, por debajo del cierre del día anterior.

## Por qué bajó

[HECHO] Los reportes coinciden en dos factores: un dólar estadounidense firme y el dato de inflación al productor (PPI) de noviembre, cuyo componente subyacente subió más de lo previsto. Ese dato refuerza la expectativa de que la Reserva Federal, que elevó su tasa el 9 de diciembre al rango de 4.00% a 4.25%, podría volver a subirla.

[ANÁLISIS] El oro no paga intereses: cuando las tasas suben, mantenerlo cuesta más en términos de oportunidad, y un dólar fuerte lo encarece para quienes compran con otras monedas. Ambos efectos jugaron en contra esta semana.

[EN DESARROLLO] En las primeras horas del jueves 17, en la sesión asiática, el metal mostraba un ligero rebote. Consulte el panel de precios de esta página para la cotización más reciente.`,
    context: "El oro se cotiza internacionalmente en dólares por onza troy; su precio responde sobre todo a las tasas de interés reales, al dólar y a la demanda de refugio.",
    whyItMatters: "El oro es el principal activo de refugio y una referencia para ahorradores, joyeros y la minería mexicana.",
    consequences: "Si los mercados consolidan la idea de más alzas de la Fed en 2027, la presión sobre el metal podría continuar; un giro en los datos de inflación cambiaría ese escenario.",
    mexicoImpact: "Para quien compra en México, el precio en pesos depende también del tipo de cambio: un peso débil amortigua las caídas en dólares.",
    heroImage: photo("orobdf", "Lingote y barra de oro en el Banco de Francia. Foto de referencia, no corresponde a la jornada descrita."),
    sources: [
      src("USAGOLD — Reporte diario de metales, 16 dic 2026", "https://www.usagold.com/daily-precious-metals-market-report-december-16-2026/"),
      src("Aktualita — Gold price today, 17 dic 2026", "https://aktualita.co/en/money/gold-price-today-december-17-2026"),
      src("Fortune — Current price of gold, 16 dic 2026", "https://fortune.com/article/current-price-of-gold-12-16-2026"),
      src("Yahoo Finance — Gold price today, 16 dic 2026", "https://finance.yahoo.com/markets/commodities/articles/gold-price-today-december-16-110925837.html"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-17T04:30:00Z", slug: "plata-cotiza-cerca-42-dolares-lejos-de-record", kind: "noticia",
    title: "La plata se mantiene cerca de 42 dólares por onza en una semana adversa para los metales",
    subtitle: "Las cotizaciones del miércoles la ubicaron entre 41.8 y 42.2 dólares; el dólar fuerte y la perspectiva de tasas altas pesan sobre el sector.",
    category: "metales-preciosos", regions: ["mexico"], countries: ["MEX", "USA"], tags: ["plata", "minería", "metales"],
    summary: [
      "La plata se negoció cerca de 42 dólares por onza el 16 de diciembre.",
      "México es uno de los mayores productores de plata del mundo.",
    ],
    body: `[HECHO] La plata spot se cotizó en torno a 42 dólares por onza troy el miércoles 16 de diciembre: Fortune la registró en 42.14 dólares a primera hora y Kitco en 41.78 dólares a media mañana (hora del Este de EE. UU.).

[HECHO] La misma jornada, el oro cayó entre 1.7% y 1.8% por un dólar firme y datos de inflación al productor en EE. UU. más altos de lo esperado.

[ANÁLISIS] La plata tiene un doble carácter: es metal de inversión, como el oro, y también insumo industrial (electrónica, paneles solares). Por eso suele moverse con más violencia que el oro en ambas direcciones.

## Precio por gramo en pesos

El precio por gramo se obtiene dividiendo el precio por onza troy entre 31.1035. El panel de metales de Argus Global 360 lo calcula en pesos con datos en vivo.`,
    context: "Las fuentes difieren sobre el valor exacto del récord histórico de la plata, porque cada una usa un indicador distinto (spot, futuros o fijación de Londres); por eso no publicamos una cifra.",
    whyItMatters: "La plata pesa en la economía de estados mineros como Zacatecas, Chihuahua y Durango.",
    consequences: "Una desaceleración industrial global tiende a presionar a la plata más que al oro.",
    mexicoImpact: "Precios bajos reducen ingresos de mineras y la recaudación ligada a la actividad minera.",
    heroImage: photo("plata", "Barra de plata de 100 onzas troy. Foto de referencia."),
    sources: [
      src("Fortune — Current price of silver, 16 dic 2026", "https://fortune.com/article/current-price-of-silver-12-16-2026"),
      src("Kitco — Silver price today", "https://www.kitco.com/charts/silver", "datos"),
      src("USAGOLD — Reporte diario de metales, 16 dic 2026", "https://www.usagold.com/daily-precious-metals-market-report-december-16-2026/"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-16T22:00:00Z", slug: "explicador-precio-oro-plata-por-gramo-en-pesos", kind: "explicador",
    title: "Explicador: cómo pasar el precio del oro y la plata de dólares por onza a pesos por gramo",
    subtitle: "Una onza troy equivale a 31.1035 gramos. Con ese dato y el tipo de cambio, cualquiera puede hacer la cuenta.",
    category: "metales-preciosos", regions: ["mexico"], countries: ["MEX"], tags: ["oro", "plata", "educación financiera"],
    summary: [
      "Los metales preciosos cotizan internacionalmente en dólares por onza troy.",
      "1 onza troy = 31.1034768 gramos.",
      "Precio por gramo en pesos = (precio por onza en dólares × tipo de cambio) ÷ 31.1035.",
    ],
    body: `## La unidad: onza troy

[HECHO] El oro y la plata se negocian en onzas troy, una unidad distinta de la onza común. Una onza troy equivale exactamente a 31.1034768 gramos, según la definición del sistema troy usada por el mercado de metales preciosos.

## La fórmula

1. Tome el precio spot en dólares por onza.

2. Multiplíquelo por el tipo de cambio peso-dólar para obtener pesos por onza.

3. Divida entre 31.1035 para obtener pesos por gramo.

[ANÁLISIS] Ejemplo ilustrativo con números redondos: si el oro cotizara en 3,600 dólares por onza y el dólar en 20 pesos, la onza costaría 72,000 pesos y el gramo, unos 2,315 pesos.

## Lo que la fórmula no incluye

[HECHO] El precio spot es una referencia mayorista. Quien compra o vende monedas, lingotes o joyería paga o recibe un precio distinto, que incluye el margen del comerciante, la pureza del metal y, en su caso, el trabajo de joyería.

El panel de metales de Argus Global 360 aplica esta fórmula con datos en vivo de precio spot y tipo de cambio.`,
    whyItMatters: "Permite comparar cotizaciones internacionales con los precios que ve un comprador en México.",
    mexicoImpact: "Útil para ahorradores que compran centenarios, onzas Libertad o lingotes.",
    heroImage: photo("oro2", "Lingote de oro de 400 onzas troy, el formato usado entre bancos. Foto de referencia."),
    sources: [
      src("NIST — Handbook 44, Apéndice C: unidades troy", "https://www.nist.gov/pml/owm/nist-handbook-44-current-edition", "oficial"),
      src("Kitco — Precious metals spot prices", "https://www.kitco.com/price/precious-metals", "datos"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },

  // ───────────── ECONOMÍA MÉXICO ─────────────
  {
    at: "2026-12-17T06:00:00Z", slug: "banxico-decide-tasa-17-diciembre-consenso-pausa", kind: "noticia", featured: true, developing: false, updatedAt: "2026-12-17T19:53:00Z",
    title: "Banxico deja su tasa en 6.25% en su última decisión de 2026; Jonathan Heath votó por subirla",
    subtitle: "La Junta de Gobierno decidió la pausa por cuatro votos contra uno, elevó su pronóstico de inflación para el cierre del año y prevé mantener la tasa por un tiempo prolongado.",
    category: "economia", regions: ["mexico"], countries: ["MEX", "USA"], tags: ["Banxico", "tasas de interés", "peso", "inflación"],
    summary: [
      "El Banco de México mantuvo su tasa objetivo en 6.25% este jueves 17 de diciembre, como esperaba la mayoría de los analistas.",
      "La decisión fue por cuatro votos contra uno: el subgobernador Jonathan Heath votó por subirla a 6.50%.",
      "Banxico elevó a 4.0% su pronóstico de inflación general para el cuarto trimestre de 2026.",
    ],
    body: `**Actualización (17 de diciembre, 13:53 h del centro de México):** se agregó el resultado de la decisión.

[HECHO] El Banco de México (Banxico) mantuvo sin cambio su tasa de interés objetivo en 6.25% en su última decisión de política monetaria de 2026, anunciada este jueves 17 de diciembre a las 13:00 horas del centro del país, según Expansión, La Razón y Excélsior.

[HECHO] La decisión no fue unánime. La gobernadora Victoria Rodríguez Ceja y los subgobernadores Galia Borja, Gabriel Cuadra y Omar Mejía votaron por la pausa; el subgobernador Jonathan Heath votó por un alza de 25 puntos base, a 6.50%, de acuerdo con Excélsior y Bloomberg Línea. Heath concluye su periodo en la Junta de Gobierno el 31 de diciembre.

[HECHO] El banco central elevó su pronóstico de inflación general para el cuarto trimestre de 2026 a 4.0%, informaron Mi Bolsillo y The Rio Times. Bloomberg Línea destacó que la Junta ve riesgos al alza para la inflación al cierre del año.

[HECHO] En su mensaje hacia adelante, la Junta indicó que prevé mantener la tasa en su nivel actual por un tiempo prolongado, según Diario.mx y Bloomberg Línea.

## Antes del anuncio

[HECHO] La tasa de interés objetivo se ubica en 6.25%, tras un recorte de 25 puntos base en noviembre que tomó por sorpresa a parte del mercado.

## Qué espera el mercado

[HECHO] Las notas previas a la reunión coinciden en que el escenario más probable es una pausa: una encuesta entre instituciones financieras publicada a inicios de diciembre apunta a que la tasa se mantenga en 6.25%.

[HECHO] Entre los factores que se citan están un tipo de cambio por encima de 20 pesos por dólar y una inflación cercana a 4%, por encima de la meta de 3% del banco central.

[ANÁLISIS] El contexto externo también cuenta: la Reserva Federal subió su tasa el 9 de diciembre. Recortar mientras Estados Unidos sube reduciría el diferencial de tasas que sostiene al peso.

[ANÁLISIS] El voto de Heath a favor de subir y la guía de "tiempo prolongado" alejan, por ahora, la posibilidad de nuevos recortes en el arranque de 2027. La pausa conserva un diferencial de 2 puntos porcentuales frente al tope del rango de la Fed (4.25%), el más estrecho desde 2008 según IntelliNews.`,
    context: "Banxico recortó su tasa de manera gradual durante 2025 y 2026 desde niveles de dos dígitos.",
    whyItMatters: "La tasa de Banxico determina el costo de los créditos y el rendimiento del ahorro en pesos.",
    consequences: "La pausa y la guía de mantener la tasa por un tiempo prolongado sostienen el diferencial frente a EE. UU.; un nuevo alza de la Fed lo estrecharía aún más.",
    mexicoImpact: "Afecta tasas de tarjetas, hipotecas, créditos a empresas y rendimientos de Cetes.",
    mapEvent: { lat: 19.4352, lng: -99.1395, kind: "economia", label: "Banxico mantiene su tasa en 6.25%" },
    heroImage: photo("banxico", "Edificio del Banco de México en la Ciudad de México. Foto de archivo."),
    sources: [
      src("Mexican Times — Banxico decide su tasa el 17 de diciembre", "https://www.mexicantimes.com.mx/banxico-decide-su-tasa-el-17-de-diciembre-que-esperar/"),
      src("Maya Comunicación — Analistas prevén pausa en 6.25%", "https://mayacomunicacion.com.mx/banxico-tasa-17-diciembre-2026/"),
      src("Mi Bolsillo — Banxico mantendría su tasa en 6.25%", "https://www.mibolsillo.com/noticias/por-que-tus-creditos-no-se-abarataran-pronto-banxico-mantendria-su-tasa-en-6.25-20261216-0019.html"),
      src("Acento Noticias — Banxico decidirá tasa con peso sobre 20", "https://acentonoticias.com.mx/negocios/banxico-decision-tasa-peso-20-diciembre/"),
      src("Expansión — Banxico promete mantener tasa en 6.25%", "https://expansion.mx/economia/2026/11/09/banxico-promete-mantener-tasa-barclays-preve-otro-recorte"),
      src("Milenio — Banxico sorprende y baja tasa de interés a 6.25%", "https://www.milenio.com/negocios/banxico-sorprende-y-baja-tasa-de-interes-de-referencia"),
      src("Expansión — Banxico llega a la Navidad sin sorpresas y mantiene la tasa en 6.25%", "https://expansion.mx/economia/2026/12/17/banxico-mantiene-tasa-interes-6-25-ultimo-anuncio-2026"),
      src("Excélsior — Banxico mantiene su tasa en 6.25% en votación dividida; Heath votó por subirla", "https://www.excelsior.com.mx/finanzas/banxico-mantiene-tasa-interes-6-25-votacion-dividida-heath-voto-por-subirla"),
      src("Bloomberg Línea — Banxico deja la tasa en 6.25% en medio de riesgos al alza para la inflación", "https://www.bloomberglinea.com/latinoamerica/mexico/banxico-deja-la-tasa-en-625-en-medio-de-riesgos-al-alza-para-la-inflacion-al-cierre-de-2026/"),
      src("La Razón — Banxico, en su última decisión del 2026, mantiene en 6.25% la tasa", "https://www.razon.com.mx/negocios/2026/12/17/banxico-en-su-ultima-decision-del-2026-mantiene-en-625-tasa-de-interes/"),
      src("Mi Bolsillo — Banxico deja su tasa en 6.25% y ajusta al alza previsiones de inflación", "https://www.mibolsillo.com/noticias/banco-de-mexico-deja-su-tasa-de-referencia-en-6.25-y-ajusta-al-alza-previsiones-de-inflacion-para-fin-de-ano-20261217-0017.html"),
      src("Diario.mx — Dejan tasa en 6.25% y prevén mantenerla 'tiempo prolongado'", "https://diario.mx/nacional/2026/dec/17/dejan-tasa-en-625-y-preven-mantenerla-tiempo-prolongado-1153589.html"),
      src("The Rio Times — Mexico holds rate at 6.25% in December", "https://www.riotimesonline.com/mexico-central-bank-holds-rate-6-25-percent-december-2026/"),
      src("IntelliNews — Mexico's rate lead over US falls to record low of 200bp", "https://www.intellinews.com/mexicos-rate-lead-over-us-falls-to-record-low-of-200bp-as-banxico-decision-nears/"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2026-12-16T21:30:00Z", slug: "ppi-noviembre-subyacente-caliente-fed-alza", kind: "noticia",
    title: "La inflación al productor en EE. UU. se modera, pero su núcleo sorprende al alza y aviva la idea de más alzas de la Fed",
    subtitle: "El índice general subió 5.7% anual en noviembre; el subyacente avanzó 0.4% en el mes, el doble de lo esperado.",
    category: "economia", regions: ["estados-unidos-canada"], countries: ["USA", "MEX"], tags: ["Reserva Federal", "inflación", "PPI", "tasas de interés"],
    summary: [
      "El PPI general creció 5.7% anual en noviembre, por debajo del 5.9% previsto, y bajó 0.1% frente a octubre.",
      "El PPI subyacente (sin alimentos ni energía) subió 0.4% mensual, contra 0.2% esperado.",
      "La Reserva Federal elevó su tasa el 9 de diciembre al rango de 4.00%–4.25%.",
    ],
    body: `[HECHO] El índice de precios al productor (PPI) de Estados Unidos aumentó 5.7% en los doce meses a noviembre, menos que el 5.9% que anticipaban los analistas, y cayó 0.1% respecto de octubre, de acuerdo con los datos difundidos el martes 15 de diciembre.

[HECHO] La baja mensual se explica en buena parte por la gasolina. En cambio, el componente subyacente, que excluye alimentos y energía, subió 0.4% en el mes, el doble del 0.2% esperado.

## La Fed y las tasas

[HECHO] La Reserva Federal subió su tasa de referencia 25 puntos base el 9 de diciembre, al rango de 4.00% a 4.25%, su segunda alza de 2026.

[ANÁLISIS] Que los precios subyacentes sigan acelerándose mientras la energía se abarata sugiere que la inflación se ha extendido a servicios y otros componentes. Ese es el tipo de dato que mantiene vivas las apuestas de nuevas alzas.`,
    whyItMatters: "Las tasas de EE. UU. influyen en el dólar, en los flujos hacia mercados emergentes y en el precio del oro.",
    consequences: "Más alzas de la Fed fortalecerían al dólar y encarecerían el financiamiento global.",
    mexicoImpact: "Un diferencial de tasas más estrecho reduce el margen de Banxico para recortar sin presionar al peso.",
    heroImage: photo("fed", "Edificio Eccles, sede de la Junta de la Reserva Federal. Foto de archivo."),
    sources: [
      src("investingLive — US November PPI 5.7% vs 5.9% expected", "https://investinglive.com/news/us-november-ppi-vs-5-9-expected/"),
      src("Political.org — Producer price inflation slows to 5.7% in November", "https://political.org/2026/12/15/producer-price-inflation-slows-to-5-7-in-november-but-core-measure-runs-hotter-than-expected/"),
      src("ConnectCRE — PPI posts drop in November 2026", "https://www.connectcre.com/stories/ppi-posts-drop-in-november-2026-annual-increase-below-expectations/"),
      src("Oficina de Estadísticas Laborales (BLS) — Producer Price Index", "https://www.bls.gov/ppi/", "oficial"),
      src("WorldAttention — Fed December 2026 decision and gold", "https://worldattention.com/stories/federal-reserve-december-2026-interest-rate-decision-and-gold-market-reaction-3c9f59bb3c"),
    ],
    authorName: DESK, authorRole: "Economía",
  },

  // ───────────── TRADING ─────────────
  {
    at: "2026-12-17T01:30:00Z", slug: "wall-street-rebota-chips-amd-micron-nvidia", kind: "noticia",
    title: "Wall Street rebota con fuerza impulsado por los fabricantes de chips",
    subtitle: "El S&P 500 subió 1.2% y el Nasdaq 1.5%; AMD, Micron y Nvidia encabezaron las ganancias.",
    category: "trading", regions: ["estados-unidos-canada", "china-asia-pacifico"], countries: ["USA", "CHN"], tags: ["Wall Street", "semiconductores", "Nvidia", "AMD", "Micron"],
    summary: [
      "S&P 500: +1.2% a 6,974.08 puntos. Dow Jones: +202 puntos a 47,916.42. Nasdaq: +1.5% a 23,448.50.",
      "AMD ganó 9.3%, Micron 7.9% y Nvidia 3.4%.",
      "El repunte se apoyó en reportes de que EE. UU. podría permitir más exportaciones de chips de IA a China.",
    ],
    body: `[HECHO] Las bolsas de Nueva York cerraron el miércoles 16 de diciembre con su mejor jornada en semanas. El S&P 500 avanzó 1.2% hasta 6,974.08 puntos, el promedio industrial Dow Jones sumó 202 puntos para terminar en 47,916.42 y el Nasdaq compuesto subió 1.5% a 23,448.50, según la cobertura de AP y Yahoo Finance.

[HECHO] Las acciones de semiconductores lideraron: AMD cerró con un alza de 9.3%, Micron de 7.9% y Nvidia de 3.4%.

## El detonante

[HECHO] Varios reportes atribuyeron el impulso a la posibilidad de que Washington permita exportar más chips de inteligencia artificial a China.

[ANÁLISIS] El rebote llega después de varias sesiones de ventas en diciembre. Un solo día no cambia la tendencia: el mercado sigue pendiente de la inflación y de la Reserva Federal, que esta semana enfrentan datos que apuntan a tasas altas por más tiempo.`,
    whyItMatters: "Las tecnológicas pesan cada vez más en los índices y en los fondos de retiro e inversión.",
    consequences: "La política de exportación de chips hacia China seguirá moviendo al sector.",
    mexicoImpact: "Los movimientos de Wall Street suelen arrastrar a la Bolsa Mexicana y al tipo de cambio.",
    heroImage: photo("nyse", "Piso de remates de la Bolsa de Nueva York. Foto de archivo."),
    sources: [
      src("Yahoo Finance — Stock market today, 16 dic 2026", "https://finance.yahoo.com/markets/live/stock-market-today-dow-sinks-sp-500-and-nasdaq-drift-higher-as-nvidia-stock-rebounds-144013819.html"),
      src("WHDH / AP — Wall Street rallies to its best day in weeks", "https://whdh.com/news/wall-street-rallies-to-its-best-day-in-weeks-as-ai-chip-stocks-lead-the-way/", "agencia"),
      src("Ticker News — AI chip stocks lead biggest Wall Street rally in weeks", "https://tickernews.co/ai-chip-shares-lead-largest-wall-street-gain-in-weeks/"),
      src("HeyGoTrade — S&P 500 rises as chips rally on China export hopes", "https://www.heygotrade.com/en/news/sp-500-rises-chips-rally-china-export-hopes/"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-16T23:30:00Z", slug: "petroleo-ataques-buques-golfo-minimos-cuatro-meses", kind: "noticia",
    title: "El petróleo oscila entre los ataques a buques en el Golfo y el temor a un exceso de oferta",
    subtitle: "El crudo tocó mínimos de cuatro meses a inicios de semana y repuntó ante nuevos reportes de ataques a petroleros.",
    category: "energia", regions: ["medio-oriente"], countries: ["IRN", "IRQ", "SAU", "MEX"], tags: ["petróleo", "Brent", "WTI", "Ormuz", "Irán"],
    summary: [
      "El crudo cayó a su nivel más bajo en cuatro meses el lunes 14 y martes 15, presionado por el temor a una sobreoferta.",
      "Nuevos reportes de ataques contra buques en el Golfo impulsaron un rebote.",
      "El Brent se mantiene por debajo de 90 dólares por barril.",
    ],
    body: `[HECHO] Los precios del petróleo cayeron a principios de esta semana a su menor nivel en unos cuatro meses: los operadores se concentraron en la perspectiva de un exceso de oferta pese a los ataques contra buques en la región del Golfo, según Rigzone y The National.

[HECHO] Hacia el miércoles y el jueves, nuevos reportes de ataques a petroleros reactivaron la preocupación por el suministro y los precios rebotaron, de acuerdo con CNBC. El Brent se ha movido por debajo de 90 dólares por barril durante la semana.

[EN DESARROLLO] La Guardia Revolucionaria de Irán difundió afirmaciones sobre buques incendiados en el estrecho de Ormuz que no han sido verificadas de forma independiente. Argus Global 360 no las reproduce como hechos.

## El contexto

[ANÁLISIS] Desde la guerra de 2026 en torno a Irán, el flujo por Ormuz se ha recuperado en buena medida, y el mercado empieza a mirar un posible superávit de crudo en 2027. Por eso los ataques generan saltos de precio cada vez más breves.

${INVEST}`,
    context: "Por el estrecho de Ormuz pasa una parte sustancial del petróleo que se comercia por mar en el mundo.",
    whyItMatters: "El precio del crudo afecta la inflación, los combustibles y las finanzas de países productores.",
    consequences: "Una escalada que interrumpa el paso por Ormuz dispararía los precios; una desescalada reforzaría la tendencia a la baja.",
    mexicoImpact: "Incide en los ingresos petroleros, en el costo de importar gasolinas y en los subsidios a combustibles.",
    mapEvent: { lat: 26.57, lng: 56.25, kind: "tension", label: "Estrecho de Ormuz" },
    heroImage: photo("ormuz", "Mapa del estrecho de Ormuz (dominio público)."),
    sources: [
      src("CNBC — Oil prices rise as Middle East tanker attacks revive supply concerns, 17 dic 2026", "https://www.cnbc.com/2026/12/17/oil-price-today-wti-brent-hormuz.html"),
      src("The National — Oil prices rise from four-month low, 14 dic 2026", "https://www.thenationalnews.com/business/energy/2026/12/14/oil-prices-today-hormuz-attacks/"),
      src("Rigzone — Oil slides as glut fears eclipse tanker attacks, 15 dic 2026", "https://www.rigzone.com/news/wire/oil_slides_as_glut_fears_eclipse_tanker_attacks-15-dec-2026-185322-article/"),
    ],
    authorName: DESK, authorRole: "Energía",
  },
  {
    at: "2026-12-16T20:00:00Z", slug: "bitcoin-cae-debajo-44-mil-dolares-fortaleza-dolar", kind: "noticia",
    title: "Bitcoin cae a la zona de 44,000 dólares presionado por el dólar fuerte",
    subtitle: "La fortaleza del dólar y la expectativa de tasas altas en EE. UU. pesan sobre los criptoactivos.",
    category: "trading", regions: [], countries: [], tags: ["bitcoin", "criptomonedas", "dólar"],
    summary: [
      "Bitcoin rondaba entre 45,300 y 45,800 dólares la mañana del 15 de diciembre.",
      "Durante la jornada perdió el nivel de 44,000 dólares.",
      "La expectativa de tasas altas en EE. UU. pesa sobre los activos de riesgo.",
    ],
    body: `[HECHO] Bitcoin cotizaba entre 45,300 y 45,800 dólares a primera hora del martes 15 de diciembre, según Fortune y FinanceFeeds, y durante la jornada cayó por debajo de 44,000 dólares, de acuerdo con Forklog y FinanceFeeds, que registró un mínimo cercano a 43,650 dólares.

[ANÁLISIS] Los criptoactivos se comportan como activos de riesgo: un dólar fuerte y la perspectiva de que la Reserva Federal mantenga o suba tasas reducen el apetito por ellos.

[HECHO] Bitcoin se negocia las 24 horas; las cifras citadas son instantáneas, no precios de cierre.

${INVEST}`,
    whyItMatters: "Muchos inversionistas minoristas en México tienen exposición a criptomonedas.",
    consequences: "La volatilidad puede seguir alta mientras no cambie el panorama de tasas.",
    mexicoImpact: "Las plataformas que operan en México reflejan estos movimientos de inmediato en pesos.",
    sources: [
      src("Fortune — Price of bitcoin, 15 dic 2026", "https://fortune.com/article/price-of-bitcoin-12-15-2026/"),
      src("Forklog — Bitcoin falls below $44,000 amid dollar strength", "https://forklog.com/en/bitcoin-falls-below-44000-amid-dollar-strength"),
      src("FinanceFeeds — Bitcoin rebounds from $43,655 low", "https://financefeeds.com/bitcoin-price-45800-tuesday-rebounds-from-43655-low-after-ppi-bull-51000-bear-41000/"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-16T19:00:00Z", slug: "banco-de-japon-alza-tasas-viernes-1-5", kind: "noticia",
    title: "El Banco de Japón se perfila para subir su tasa a 1.5% este viernes",
    subtitle: "Sería su nivel más alto en más de tres décadas; el yen débil y el alza de la Fed presionan al banco central.",
    category: "trading", regions: ["china-asia-pacifico"], countries: ["JPN", "USA"], tags: ["Banco de Japón", "yen", "tasas de interés"],
    summary: [
      "La reunión del Banco de Japón termina el viernes 18 de diciembre.",
      "Las encuestas entre economistas anticipan un alza de 25 puntos base, de 1.25% a 1.5%.",
      "El gobernador Kazuo Ueda dejó abierta la puerta a un movimiento en diciembre.",
    ],
    body: `[HECHO] El Banco de Japón concluye el viernes 18 de diciembre su reunión de dos días, y la amplia mayoría de los economistas encuestados prevé que eleve su tasa de referencia de 1.25% a 1.5%, según reportes de Nation Thailand, BusinessToday e investingLive que citan sondeos de Reuters.

[HECHO] El gobernador Kazuo Ueda señaló a finales de noviembre que el banco tomaría decisiones apropiadas reunión por reunión, incluida la de diciembre.

[ANÁLISIS] Un yen débil encarece las importaciones y alimenta la inflación en Japón. Con la Fed subiendo tasas, la brecha entre ambos países se amplía y presiona aún más al yen; un alza en Tokio busca contener ese efecto.

${INVEST}`,
    whyItMatters: "Japón es uno de los mayores acreedores del mundo; sus tasas influyen en los flujos globales de capital.",
    consequences: "Un yen más fuerte podría desarmar operaciones de 'carry trade' financiadas en yenes.",
    mexicoImpact: "El peso ha sido destino de esas operaciones; un cambio brusco en el yen puede generar volatilidad en el tipo de cambio.",
    heroImage: photo("boj", "Sede del Banco de Japón en Tokio. Foto de archivo."),
    sources: [
      src("Nation Thailand — Bank of Japan expected to raise policy rate to 1.5%", "https://www.nationthailand.com/news/world/40074498"),
      src("BusinessToday — BOJ expected to raise rates to 1.5%", "https://www.businesstoday.com.my/2026/12/15/boj-expected-to-raise-rates-to-1-5-signal-more-hikes-ahead/"),
      src("investingLive — All 70 economists expect a BOJ hike this month", "https://investinglive.com/central-banks/all-70-economists-expect-a-boj-hike-this-month-but-dovish-board-picks-could-slow-2027"),
      src("Morningstar / Dow Jones — BOJ governor signals possible December rate hike", "https://www.morningstar.com/news/dow-jones/20261130223/boj-governor-signals-possible-december-rate-hike-update", "agencia"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-16T18:00:00Z", slug: "analisis-semana-bancos-centrales-fed-banxico-boj", kind: "analisis",
    title: "Análisis: una semana de bancos centrales que pone a prueba al peso, al oro y a las bolsas",
    subtitle: "Banxico decide el jueves y el Banco de Japón el viernes, con la Fed en modo de alzas. Qué vigilar.",
    category: "trading", regions: ["mexico", "estados-unidos-canada", "china-asia-pacifico"], countries: ["MEX", "USA", "JPN"], tags: ["Banxico", "Reserva Federal", "Banco de Japón", "peso", "oro"],
    summary: [
      "Fed: subió su tasa el 9 de diciembre al rango de 4.00%–4.25%.",
      "Banxico: decide el jueves 17; el consenso espera pausa en 6.25%.",
      "Banco de Japón: decide el viernes 18; se espera alza a 1.5%.",
    ],
    body: `## El calendario


• **Reserva Federal (EE. UU.)**: elevó su tasa el 9 de diciembre al rango de 4.00% a 4.25%.

• **Banco de México**: anuncia su decisión el jueves 17 a las 13:00 horas. La tasa está en 6.25%.

• **Banco de Japón**: concluye su reunión el viernes 18; se anticipa un alza a 1.5%.

[ANÁLISIS] El hilo común es el dólar. Una Fed que sube tasas atrae capital a EE. UU. y fortalece su moneda; eso presiona a monedas emergentes como el peso y a activos que no pagan rendimiento, como el oro.

## Qué vigilar

[ANÁLISIS] **Peso:** si Banxico hace una pausa, el diferencial de tasas con EE. UU. se mantiene y el peso tendría un respaldo. Un recorte inesperado sería una señal en sentido contrario.

[ANÁLISIS] **Oro:** el metal ya cayó a mínimos de dos semanas por la expectativa de más alzas de la Fed. Un Banco de Japón más restrictivo que debilite al dólar podría darle un respiro.

[ANÁLISIS] **Bolsas:** el rebote del miércoles, guiado por los chips, convive con datos de inflación que no ceden.

[GRÁFICA: Tasas de referencia vigentes (%) | Banxico=6.25, Fed (tope del rango)=4.25, Banco de Japón=1.25 | Banxico, Reserva Federal y Banco de Japón; corte al 16 dic 2026 | %]

${INVEST}`,
    whyItMatters: "Las decisiones de esta semana fijan el tono de los mercados para el cierre de año.",
    mexicoImpact: "El tipo de cambio y las tasas de crédito en México dependen directamente de este juego de diferenciales.",
    heroImage: photo("nyse", "Bolsa de Nueva York. Foto de archivo."),
    sources: [
      src("Mexican Times — Banxico decide este jueves: la tasa está en 6.25%", "https://www.mexicantimes.com.mx/banxico-decide-este-jueves-la-tasa-esta-en-6-25/"),
      src("Maya Comunicación — Tasa de Banxico el 17 de diciembre", "https://mayacomunicacion.com.mx/banxico-tasa-17-diciembre-2026/"),
      src("Political.org — Bank of Japan poised to lift rates to 31-year high", "https://political.org/2026/12/15/bank-of-japan-poised-to-lift-rates-to-31-year-high-on-friday-and-signal-more-hikes-in-2027/"),
      src("investingLive — BOJ tipped to hike to 1.50% in December", "https://investinglive.com/central-banks/boj-tipped-to-hike-to-1-50-in-december-its-first-three-hike-year-in-37-years/"),
      src("Super Channel 12 — EU sube la tasa a 4.25% mientras Banxico la recortó a 6.25%", "https://superchannel12.com/nacional/eu-sube-la-tasa-de-interes-a-4-25-mientras-que-banxico-la-recorto-a-6-25-como-712761"),
    ],
    authorName: "Unidad de Análisis", authorRole: "Mercados",
  },

  // ───────────── COMERCIO / MÉXICO-EE. UU. ─────────────
  {
    at: "2026-12-16T17:00:00Z", slug: "ustr-seccion-301-mexico-capacidad-manufacturera", kind: "noticia", featured: true,
    title: "Washington declara 'irrazonables' políticas industriales de México y abre la puerta a aranceles",
    subtitle: "La Oficina del Representante Comercial concluyó su investigación bajo la Sección 301, pero aún no propone medidas concretas.",
    category: "comercio", regions: ["mexico", "estados-unidos-canada"], countries: ["MEX", "USA"], tags: ["Sección 301", "USTR", "aranceles", "T-MEC", "Jamieson Greer"],
    summary: [
      "El 11 de diciembre, la USTR determinó que prácticas de México ligadas a la sobrecapacidad manufacturera son 'irrazonables' y afectan al comercio de EE. UU.",
      "Con ello, esas prácticas son sancionables bajo la Sección 301 de la Ley de Comercio.",
      "No se fijaron aranceles: la USTR dijo que propondrá acciones más adelante, sin fecha.",
    ],
    body: `[HECHO] La Oficina del Representante Comercial de Estados Unidos (USTR), encabezada por Jamieson Greer, concluyó el 11 de diciembre que ciertas políticas de México vinculadas a la "sobrecapacidad estructural" en sectores manufactureros son irrazonables y representan una carga para el comercio estadounidense, por lo que son sancionables bajo la Sección 301 de la Ley de Comercio de 1974, según análisis de KPMG, EY y del despacho Clark Hill.

[HECHO] La investigación comenzó el 11 de marzo de 2026, junto con indagatorias similares sobre otras economías. La USTR publicó un informe extenso con sus conclusiones.

## Sin aranceles, por ahora

[HECHO] La determinación no impone aranceles. La USTR indicó que propondrá medidas de respuesta en una fase posterior, sin precisar cuándo.

[HECHO] Greer afirmó que las conversaciones con México sobre comercio y seguridad económica siguen en curso.

[ANÁLISIS] La Sección 301 da al gobierno estadounidense una herramienta para imponer aranceles de forma unilateral. Que se haya declarado la práctica "sancionable" sin anunciar medidas deja a México bajo presión en plena negociación, y convierte la amenaza arancelaria en moneda de cambio.`,
    context: "La Sección 301 se usó ampliamente contra China a partir de 2018. El T-MEC, que rige el comercio de Norteamérica, está en proceso de revisión.",
    whyItMatters: "Estados Unidos es, por mucho, el principal destino de las exportaciones mexicanas.",
    consequences: "Si se imponen aranceles, sectores como el automotriz, el acero o la electrónica podrían verse afectados; parte de la cobertura especula que solo se aplicarían a productos que no cumplan reglas del T-MEC, algo que la USTR no ha confirmado.",
    mexicoImpact: "Incertidumbre para la inversión manufacturera y para el tipo de cambio mientras no se conozcan las medidas.",
    mapEvent: { lat: 38.8977, lng: -77.0365, kind: "diplomacia", label: "USTR: Sección 301 sobre México" },
    heroImage: photo("ustr", "Edificio Winder, sede de la USTR en Washington. Foto de archivo."),
    sources: [
      src("KPMG — USTR findings and proposed Section 301 tariffs on Mexico", "https://kpmg.com/us/en/taxnewsflash/news/2026/12/ustr-section-301-mexico-manufacturing.html"),
      src("EY Global Tax News — USTR determines Mexico's practices are actionable", "https://globaltaxnews.ey.com/news/2026-2658-ustr-determines-mexicos-structural-excess-capacity-practices-are-actionable-under-section-301-action-to-be-addressed-in-subsequent-proceedings"),
      src("Clark Hill — USTR Section 301 Investigation: Mexico", "https://www.clarkhill.com/news-events/news/ustr-section-301-mexico-tariffs/"),
      src("Aju Press — US sets stage for Mexico tariffs under Section 301", "https://www.ajupress.com/view/20261212151304956"),
    ],
    authorName: DESK, authorRole: "Comercio internacional",
  },
  {
    at: "2026-12-16T15:30:00Z", slug: "mexico-brasil-canada-alianza-g20-doral", kind: "noticia",
    title: "México, Brasil y Canadá lanzan una alianza comercial y de seguridad en plena cumbre del G20",
    subtitle: "El acuerdo apuesta por el comercio multilateral, los minerales críticos y el combate al crimen organizado. Sheinbaum aclaró que no sustituye al T-MEC.",
    category: "diplomacia", regions: ["mexico", "america-latina", "estados-unidos-canada"], countries: ["MEX", "BRA", "CAN", "USA"], tags: ["G20", "Brasil", "Canadá", "T-MEC", "Sheinbaum"],
    summary: [
      "La alianza trilateral se anunció el 15 de diciembre en la cumbre del G20 en Doral, Florida.",
      "Incluye comercio basado en reglas, minerales críticos, seguridad alimentaria y combate al crimen organizado.",
      "Canadá y Brasil acordaron iniciar negociaciones para un tratado de libre comercio bilateral.",
    ],
    body: `[HECHO] Los gobiernos de México, Brasil y Canadá anunciaron el 15 de diciembre una alianza trilateral durante la Cumbre de Líderes del G20, celebrada en Doral, Florida, según El Imparcial, Perfil y Swissinfo.

[HECHO] Los tres países se comprometieron a respaldar un sistema de comercio multilateral basado en reglas, con la Organización Mundial del Comercio como eje, y a cooperar en minerales críticos, seguridad alimentaria y combate al crimen organizado. Está prevista una nueva reunión en 2027.

[HECHO] Como parte del anuncio, Canadá y Brasil acordaron iniciar negociaciones para un tratado de libre comercio bilateral.

## La relación con Washington

[HECHO] En su conferencia del 16 de diciembre, la presidenta Claudia Sheinbaum afirmó que la alianza no está dirigida contra Estados Unidos ni sustituye al T-MEC, y que las negociaciones comerciales con Washington continúan.

[ANÁLISIS] La alianza es, por ahora, un marco de cooperación y no un acuerdo comercial vinculante. Su valor es político: muestra a tres de las mayores economías del continente coordinándose en un momento de presión arancelaria de EE. UU.`,
    whyItMatters: "Diversificar socios es una vieja aspiración de la política exterior mexicana, y Brasil es la mayor economía de América Latina.",
    consequences: "Podría abrir mercados para exportadores mexicanos, aunque la relación con EE. UU. seguirá siendo dominante.",
    mexicoImpact: "Coincide con la determinación de la USTR contra México bajo la Sección 301.",
    mapEvent: { lat: 25.81, lng: -80.34, kind: "diplomacia", label: "Alianza México–Brasil–Canadá (G20, Doral)" },
    heroImage: photo("zocalo", "Zócalo de la Ciudad de México y Palacio Nacional. Foto de archivo."),
    sources: [
      src("El Imparcial — México, Brasil y Canadá anuncian alianza en el G20", "https://www.elimparcial.com/mundo/2026/12/15/mexico-brasil-y-canada-anuncian-alianza-en-el-g20-para-ampliar-el-comercio-atraer-inversiones-y-combatir-el-crimen-organizado-con-un-plan-de-trabajo-rumbo-a-2027/"),
      src("Perfil — Canadá, México y Brasil acordaron una alianza", "https://www.perfil.com/internacional/canada-mexico-y-brasil-acordaron-una-alianza-para-impulsar-el-comercio-y-combatir-el-crimen-organizado-aZz3B9j8swzR"),
      src("Swissinfo — Brasil, Canadá y México sellan alianza", "https://www.swissinfo.ch/spa/brasil,-canad%C3%A1-y-m%C3%A9xico-sellan-alianza-en-medio-de-creciente-influencia-de-trump-en-la-regi%C3%B3n/92548331"),
      src("Infobae — La Mañanera del 16 de diciembre", "https://www.infobae.com/mexico/2026/12/16/la-mananera-de-la-presidenta-claudia-sheinbaum-hoy-16-de-diciembre/"),
      src("The Times Latino — Brasil, México y Canadá lanzan alianza comercial en G20", "https://thetimeslatino.com/noticias/brasil-mexico-y-canada-lanzan-alianza-comercial-en-g20/"),
    ],
    authorName: DESK, authorRole: "Diplomacia",
  },

  // ───────────── GEOPOLÍTICA ─────────────
  {
    at: "2026-12-16T14:30:00Z", slug: "g20-declaracion-doral-sin-brasil-omite-ucrania-clima", kind: "noticia",
    title: "El G20 cierra en Doral con una declaración sin Brasil que omite la guerra en Ucrania y el cambio climático",
    subtitle: "Brasil no reconoce el documento como declaración conjunta; el texto prioriza crecimiento, energía y desregulación.",
    category: "geopolitica", regions: ["estados-unidos-canada", "america-latina", "china-asia-pacifico"], countries: ["USA", "BRA", "CHN", "MEX"], tags: ["G20", "Doral", "Lula", "Trump", "clima"],
    summary: [
      "La 'Declaración de Doral' fue respaldada por todos los miembros presentes salvo Brasil; Sudáfrica fue excluida de la cumbre.",
      "Por primera vez desde 2022, un comunicado del G20 no menciona la guerra de Rusia contra Ucrania.",
      "El texto tampoco menciona el cambio climático y prioriza crecimiento, seguridad energética y desregulación.",
    ],
    body: `[HECHO] La cumbre del G20 en el complejo Trump National Doral, en Miami, concluyó el 15 de diciembre con un texto de líderes llamado "Declaración de Doral", que no fue respaldado por Brasil. Sudáfrica no participó porque fue excluida de la reunión, según CNBC, el South China Morning Post y DiploFoundation.

[HECHO] La cancillería brasileña dijo que no reconoce el documento como una declaración conjunta del G20. China sí se sumó al texto.

## Lo que dice y lo que calla

[HECHO] El texto se centra en crecimiento económico, seguridad energética, innovación tecnológica y comercio; afirma el derecho de cada país a elegir su matriz energética y promete reducir regulaciones "excesivamente onerosas".

[HECHO] No menciona el cambio climático ni la guerra entre Rusia y Ucrania. Es la primera vez desde la invasión rusa a gran escala de 2022 que un comunicado del G20 omite el conflicto.

[ANÁLISIS] La presidencia estadounidense logró imponer su agenda, pero al costo de romper el consenso con la mayor economía latinoamericana. Para México, que firmó el texto, el episodio coincide con su nueva alianza con Brasil y Canadá.`,
    whyItMatters: "El G20 reúne a las principales economías del mundo; sus declaraciones marcan prioridades globales.",
    consequences: "La falta de consenso debilita al foro como espacio de coordinación multilateral.",
    mexicoImpact: "México se mueve entre su relación con EE. UU. y la cooperación con Brasil y Canadá.",
    mapEvent: { lat: 25.81, lng: -80.34, kind: "diplomacia", label: "Cumbre del G20 en Doral" },
    sources: [
      src("CNBC — G20 declaration omits the Ukraine war and climate change", "https://www.cnbc.com/2026/12/16/g20-communique-trump-ai-ukraine-war-climate.html"),
      src("South China Morning Post — G20 adopts Doral Declaration without Brazil", "https://www.scmp.com/news/china/diplomacy/article/3378226/g20-adopts-doral-declaration-without-brazil-china-signs-after-us-trade-fight"),
      src("DiploFoundation — G20 leaders adopt Doral Declaration", "https://www.diplomacy.edu/updates/g20-doral-declaration/", "academica"),
      src("Latin Times — G20 issues Doral Declaration without Brazil", "https://www.latintimes.com/g20-issues-doral-declaration-without-brazil-dropping-climate-change-redefining-energy-trade-602867"),
      src("E3G — G20 Summit concludes in Miami", "https://www.e3g.org/news/g20-summit-concludes-in-miami/", "academica"),
    ],
    authorName: "Mesa Internacional", authorRole: "Geopolítica",
  },
  {
    at: "2026-12-16T13:00:00Z", slug: "rusia-anuncia-tres-treguas-navidenas-ucrania", kind: "noticia",
    title: "Rusia anuncia tres treguas en Ucrania por las fiestas de fin de año",
    subtitle: "Cubrirán Navidad, Año Nuevo y la Navidad ortodoxa. Moscú advirtió que responderá si Kiev sigue combatiendo; Zelensky respaldó la propuesta.",
    category: "geopolitica", regions: ["rusia-ucrania", "europa"], countries: ["RUS", "UKR", "USA"], tags: ["Rusia", "Ucrania", "tregua", "Zelensky", "Putin"],
    summary: [
      "Primera tregua: del 24 al 26 de diciembre. Segunda: del 31 de diciembre al 2 de enero. Tercera: del 6 al 8 de enero (hora de Moscú).",
      "El Ministerio de Defensa ruso hizo el anuncio el 14 de diciembre, tras llamadas promovidas por Donald Trump.",
      "Treguas anteriores, como la de Pascua ortodoxa de 2026, terminaron con acusaciones mutuas de violaciones.",
    ],
    body: `[HECHO] El Ministerio de Defensa de Rusia anunció el 14 de diciembre tres ceses del fuego en Ucrania durante las fiestas de fin de año, según France 24, AP (vía PBS) y CBS News.

[HECHO] La primera tregua irá de las 00:01 del 24 de diciembre a las 00:01 del 26 de diciembre, hora de Moscú; la segunda, del 31 de diciembre al 2 de enero, y la tercera, del 6 al 8 de enero, en torno a la Navidad ortodoxa.

[HECHO] Moscú pidió a Kiev que actúe de forma recíproca y advirtió que sus fuerzas responderán si Ucrania continúa los combates. El presidente ucraniano, Volodímir Zelensky, dijo que respalda las propuestas y que desearía no tener que volver a la guerra después de la tregua.

## El antecedente

[HECHO] El presidente estadounidense Donald Trump había afirmado antes que Vladímir Putin aceptó treguas por Año Nuevo y Navidad ortodoxa; la de Nochebuena se sumó después.

[ANÁLISIS] Las treguas de abril de 2026 terminaron con acusaciones cruzadas. Su cumplimiento será la prueba de si existe margen para una negociación más amplia.`,
    whyItMatters: "Es la señal de distensión más concreta en meses en una guerra que se acerca a su cuarto aniversario.",
    consequences: "Si se respetan, podrían abrir la puerta a nuevas rondas de negociación mediadas por EE. UU.",
    mexicoImpact: "La guerra influye en los precios internacionales de granos, fertilizantes y energía.",
    mapEvent: { lat: 48.5, lng: 37.5, kind: "conflicto", label: "Treguas navideñas en Ucrania" },
    heroImage: photo("kremlin", "El Kremlin de Moscú. Foto de archivo."),
    sources: [
      src("France 24 — Russia confirms three holiday ceasefires in Ukraine", "https://www.france24.com/en/europe/20261214-russia-pledges-three-holiday-ceasefires-in-ukraine"),
      src("PBS NewsHour / AP — Russia announces 3 holiday ceasefires in Ukraine", "https://www.pbs.org/newshour/world/russia-announces-3-holiday-ceasefires-in-ukraine-urges-kyiv-to-reciprocate", "agencia"),
      src("CBS News — Russia declares ceasefire over Christmas and New Year", "https://www.cbsnews.com/news/russia-ukraine-war-ceasefire-christmas-new-year-holidays/"),
      src("Business Recorder — Russian army confirms truce over holidays", "https://www.brecorder.com/news/40453566/russian-army-confirms-truce-over-holidays"),
      src("Al Jazeera — Russia, Ukraine agree holiday ceasefire: Will it hold?", "https://www.aljazeera.com/news/2026/12/12/russia-ukraine-agree-holiday-ceasefire-will-it-hold"),
    ],
    authorName: "Mesa Internacional", authorRole: "Geopolítica",
  },

  // ───────────── POLÍTICA MEXICANA ─────────────
  {
    at: "2026-12-16T19:30:00Z", slug: "mananera-16-diciembre-fracking-ley-rentas-cuentas", kind: "noticia",
    title: "Sheinbaum niega fracking, respalda la Ley de Rentas de la CDMX y descarta motivos políticos en el caso de cuentas de Samuel García",
    subtitle: "Resumen de los temas centrales de la conferencia matutina del miércoles 16 de diciembre.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX", "CUB", "BRA", "CAN"], tags: ["Sheinbaum", "mañanera", "fracking", "CDMX", "Samuel García"],
    summary: [
      "Negó que se haya perforado un pozo de fracking; dijo que se trata de estudios para identificar agua.",
      "Respaldó la Ley de Rentas impulsada por la jefa de Gobierno Clara Brugada.",
      "Dijo que el caso de las cuentas ligado a Samuel García deriva de una investigación de la Auditoría Superior, sin motivación política.",
    ],
    body: `[HECHO] En su conferencia del miércoles 16 de diciembre, la presidenta Claudia Sheinbaum negó que se haya perforado un pozo para fracking y explicó que los trabajos señalados corresponden a estudios de identificación de agua, según Infobae e Informador.

[HECHO] Respaldó la Ley de Rentas de la Ciudad de México impulsada por la jefa de Gobierno, Clara Brugada, de acuerdo con Excélsior e Infobae.

[HECHO] Sobre el bloqueo de cuentas relacionado con el gobernador de Nuevo León, Samuel García, negó motivaciones políticas y dijo que el asunto deriva de una investigación de la Auditoría Superior de la Federación (ASF), según Milenio y Excélsior.

## Otros temas

[HECHO] La sesión tuvo un bloque dedicado a la inversión en el sector eléctrico, con participación de la Secretaría de Energía y la CFE.

[HECHO] Sheinbaum también se refirió a la alianza con Brasil y Canadá y reiteró que no sustituye al T-MEC.

[ANÁLISIS] La conferencia combinó defensa de la política energética con un mensaje de distancia frente a casos con posible lectura electoral.`,
    whyItMatters: "La mañanera es el principal espacio de comunicación del gobierno federal y fija la agenda del día.",
    mexicoImpact: "Temas con efecto directo en vivienda en la CDMX, energía y la relación federación-estados.",
    heroImage: photo("zocalo", "Palacio Nacional, sede de la conferencia matutina, visto desde el Zócalo. Foto de archivo."),
    sources: [
      src("Infobae — La Mañanera del 16 de diciembre", "https://www.infobae.com/mexico/2026/12/16/la-mananera-de-la-presidenta-claudia-sheinbaum-hoy-16-de-diciembre/"),
      src("Excélsior — La Mañanera de Sheinbaum, 16 de diciembre de 2026", "https://www.excelsior.com.mx/nacional/mananera-sheinbaum-hoy-temas-conferencia-16-diciembre-2026"),
      src("Excélsior — Sheinbaum respalda la Ley de Rentas de Brugada", "https://www.excelsior.com.mx/nacional/sheinbaum-respalda-ley-rentas-clara-brugada"),
      src("Milenio — La Mañanera de Claudia Sheinbaum, 16 de diciembre de 2026", "https://www.milenio.com/politica/claudia-sheinbaum-la-mananera-hoy-16-de-diciembre-2026-en-vivo-atm"),
      src("El Informador — La Mañanera del 16 de diciembre de 2026", "https://www.informador.mx/la-mananera-de-sheinbaum-de-hoy-miercoles-16-de-diciembre-de-2026-lb202612150002.html"),
      src("UnoTV — La mañanera del 16 de diciembre de 2026", "https://www.unotv.com/nacional/la-mananera-de-claudia-sheinbaum-16-de-diciembre-de-2026/"),
    ],
    authorName: DESK, authorRole: "Política mexicana",
  },
  {
    at: "2026-12-16T16:30:00Z", slug: "asf-pide-uif-bloquear-cuentas-gobernadores-samuel-garcia-niega", kind: "noticia",
    title: "La ASF pide a la UIF bloquear cuentas de dos gobernadores; Samuel García niega que las suyas estén congeladas",
    subtitle: "El comunicado de la Auditoría no nombró a los mandatarios. El gobernador de Nuevo León atribuye los señalamientos a la temporada electoral.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["ASF", "UIF", "Samuel García", "Nuevo León", "fiscalización"],
    summary: [
      "La Auditoría Superior de la Federación solicitó a la UIF el bloqueo de cuentas de dos gobernadores, uno en funciones y otro con licencia.",
      "Samuel García negó tener cuentas congeladas y dijo haber entregado documentación para solventar observaciones de la ASF.",
      "No hay una confirmación oficial de la UIF sobre bloqueos.",
    ],
    body: `[HECHO] La Auditoría Superior de la Federación (ASF) solicitó a la Unidad de Inteligencia Financiera (UIF) bloquear cuentas de dos gobernadores, uno en funciones y otro con licencia, según UnoTV y Por Esto. El comunicado de la ASF no identificó expresamente a los mandatarios.

[HECHO] El gobernador de Nuevo León, Samuel García, negó que sus cuentas estén congeladas y afirmó que su administración ya presentó la documentación para solventar observaciones de la ASF sobre la Cuenta Pública 2025, de acuerdo con UnoTV, Por Esto y Grupo Animal.

[HECHO] García atribuyó los señalamientos a la temporada electoral.

[EN DESARROLLO] La UIF no ha confirmado públicamente bloqueos de cuentas del gobernador. Argus Global 360 actualizará la nota si hay un pronunciamiento oficial.

[ANÁLISIS] El caso pondrá a prueba la percepción de imparcialidad de los órganos de fiscalización en un año preelectoral.`,
    whyItMatters: "Involucra a órganos de fiscalización y a un gobernador de oposición en un contexto electoral.",
    mexicoImpact: "Puede tensar la relación entre la federación y Nuevo León.",
    mapEvent: { lat: 25.6866, lng: -100.3161, kind: "evento", label: "ASF y cuentas de gobernadores" },
    heroImage: photo("monterrey", "Palacio de Gobierno de Nuevo León, en Monterrey. Foto de archivo."),
    sources: [
      src("UnoTV — ASF pide bloquear cuentas; UIF no ha confirmado", "https://www.unotv.com/estados/nuevo-leon/asf-pide-bloquear-cuentas-samuel-garcia-uif/"),
      src("UnoTV — Samuel García niega cuentas congeladas", "https://www.unotv.com/estados/nuevo-leon/samuel-garcia-niega-cuentas-congeladas-responde-senalamientos-asf/"),
      src("Por Esto — Samuel García niega tener cuentas congeladas", "https://www.poresto.com/mexico/2026/12/12/samuel-garcia-niega-tener-cuentas-congeladas-comunicado-asf-asegura-ya-respondio-observaciones.html"),
      src("Diario de México — Segob defiende autonomía de la ASF", "https://www.diariodemexico.com/mi-nacion/samuel-garcia-niega-cuentas-congeladas-segob-defiende-autonomia-asf-descarta-intervencion-electoral"),
      src("Grupo Animal — Samuel García niega tener sus cuentas congeladas", "https://grupoanimal.mx/politica/samuel-garcia-cuentas-congeladas-nuevo-leon-asf-uif"),
    ],
    authorName: DESK, authorRole: "Política mexicana",
  },
];

/**
 * Aplica la ampliación de una nota (src/data/expansions.ts) conservando su acomodo:
 * los hechos nuevos van antes del primer bloque de análisis y el análisis ampliado al final.
 */
function expand<T extends Pick<Article, "slug" | "body" | "sources">>(s: T): T {
  const x = EXPANSIONS[s.slug];
  if (!x) return s;
  let body = x.replaceBody ?? s.body;
  if (x.facts) {
    const i = body.indexOf("[ANÁLISIS]");
    body = i >= 0 ? `${body.slice(0, i)}${x.facts.trim()}\n\n${body.slice(i)}` : `${body}\n\n${x.facts.trim()}`;
  }
  const tail = body.trimEnd().endsWith(INVEST);
  if (tail) body = body.trimEnd().slice(0, -INVEST.length).trimEnd();
  if (x.analysis) body = `${body}\n\n${x.analysis.trim()}`;
  if (x.after) body = `${body}\n\n${x.after.trim()}`;
  if (tail) body = `${body}\n\n${INVEST}`;
  const urls = new Set(s.sources.map((z) => z.url));
  const extra = (x.sources || []).filter((z) => !urls.has(z.url)).map((z) => src(z.name, z.url, z.type));
  return { ...s, ...(x.patch || {}), body, sources: [...s.sources, ...extra] };
}

/** Construye artículos publicados a partir de semillas con fecha fija. */
export function buildFrom(seeds: (NewsSeed | null)[], prefix: string): Article[] {
  // Una semilla nula (nota descartada) conserva su lugar: el id depende de la posición.
  return seeds.flatMap((s, i) => {
    if (!s) return [];
    const { at, ...base } = s;
    const rest = expand(base);
    const propia = FOTO_POR_NOTA[s.slug];
    // Copia guardada en el sitio (public/fotos/notas): carga rápido y no depende de Commons en cada visita.
    const c = propia ? commonsPhoto(propia) : null;
    if (c) rest.heroImage = FOTOS_LOCALES.has(s.slug) ? { ...c, url: `/fotos/notas/${s.slug}.jpg` } : c;
    return {
      id: `${prefix}-${String(i + 1).padStart(2, "0")}`,
      kind: "noticia",
      summary: [],
      context: "",
      whyItMatters: "",
      consequences: "",
      mexicoImpact: "",
      regions: [],
      countries: [],
      tags: [],
      authorName: DESK,
      authorRole: "Equipo editorial",
      status: "publicada",
      breaking: false,
      featured: false,
      developing: false,
      heroImage: null,
      gallery: [],
      videos: [],
      mapEvent: null,
      corrections: [],
      aiGenerated: false,
      isDemo: false,
      views: 0,
      eventDate: null,
      highlightYear: null,
      createdAt: at,
      updatedAt: at,
      publishedAt: at,
      scheduledAt: null,
      ...rest,
    } as Article;
  });
}

/** Notas del corte del 16–17 de diciembre. */
export function buildNewsArticles(): Article[] {
  return buildFrom(news, "n-20261217");
}
