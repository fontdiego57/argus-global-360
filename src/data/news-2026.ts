/**
 * LO MÁS RELEVANTE DE 2026 — selección editorial de los hechos del año.
 *
 * Son recuentos publicados el 17 de diciembre de 2026 (`publishedAt`) sobre
 * hechos ocurridos durante el año (`eventDate`). No se antedatan.
 * Cada dato tiene al menos dos fuentes independientes; las cifras que variaban
 * entre fuentes (por ejemplo, escaños exactos) se omitieron.
 */
import type { Article } from "@/lib/types";
import { buildFrom, INVEST, photo, src, type NewsSeed } from "./news";

const PUB = "2026-12-17T09:00:00Z";
const on = (d: string) => `${d}T18:00:00Z`;
const RETRO = "Recuento anual";

const year: NewsSeed[] = [
  {
    at: PUB, eventDate: on("2026-01-03"), slug: "2026-captura-de-maduro-caracas", kind: "noticia",
    title: "2026 en un hecho: fuerzas de EE. UU. capturan a Nicolás Maduro en Caracas",
    subtitle: "El 3 de enero, tras un ataque sobre la capital venezolana, Maduro y Cilia Flores fueron trasladados a Nueva York para enfrentar cargos.",
    category: "america-latina", regions: ["america-latina", "estados-unidos-canada"], countries: ["VEN", "USA"], tags: ["Venezuela", "Maduro", "Estados Unidos", RETRO],
    summary: [
      "El 3 de enero de 2026 fuerzas estadounidenses atacaron Caracas y capturaron a Nicolás Maduro.",
      "Maduro y su esposa, Cilia Flores, fueron llevados a Nueva York para enfrentar cargos judiciales.",
    ],
    body: `[HECHO] En la madrugada del 3 de enero de 2026, Estados Unidos lanzó un ataque sobre Caracas durante el cual fuerzas especiales capturaron al presidente venezolano Nicolás Maduro y a su esposa, Cilia Flores, según PBS NewsHour, USNI News y Al Jazeera.

[HECHO] Ambos fueron trasladados a Nueva York, donde enfrentan cargos ante la justicia estadounidense, informaron Military Times y USNI News.

[HECHO] El presidente Donald Trump afirmó que Estados Unidos supervisaría a Venezuela en la transición hacia un nuevo gobierno.

[ANÁLISIS] Fue el primer gran golpe geopolítico del año y abrió un debate en América Latina sobre soberanía e intervención, que marcó la relación de la región con Washington durante 2026.`,
    whyItMatters: "Cambió el mapa político de Venezuela y la relación de EE. UU. con América Latina.",
    mexicoImpact: "México mantuvo su postura de no intervención y siguió de cerca los efectos migratorios y petroleros.",
    mapEvent: { lat: 10.49, lng: -66.88, kind: "conflicto", label: "Caracas" },
    heroImage: null,
    sources: [
      src("PBS NewsHour — How U.S. forces captured Venezuelan leader Nicolás Maduro in Caracas", "https://www.pbs.org/newshour/world/how-u-s-forces-captured-venezuelan-leader-nicolas-maduro-in-caracas"),
      src("USNI News — Maduro, wife captured by American forces", "https://news.usni.org/2026/01/03/maduro-wife-captured-by-american-forces-u-s-to-oversee-venezuela-ahead-of-new-government-trump-says"),
      src("Al Jazeera — How the US attack on Venezuela, abduction of Maduro unfolded", "https://www.aljazeera.com/news/2026/1/4/how-the-us-attack-on-venezuela-abduction-of-maduro-unfolded"),
      src("Military Times — Maduro arrives in US", "https://www.militarytimes.com/news/pentagon-congress/2026/01/04/maduro-arrives-in-us-trump-says-operation-will-let-us-run-venezuela/"),
    ],
    authorRole: "Internacional",
  },
  {
    at: PUB, eventDate: on("2026-01-29"), slug: "2026-oro-y-plata-records-historicos-enero", kind: "noticia",
    title: "2026 en un hecho: el oro roza 5,600 dólares y la plata supera 120 en su máximo histórico",
    subtitle: "El 29 de enero la búsqueda de refugio llevó a ambos metales a récords; desde entonces han corregido con fuerza.",
    category: "metales-preciosos", regions: ["mexico"], countries: ["USA", "MEX"], tags: ["oro", "plata", "récord", RETRO],
    summary: [
      "El 29 de enero el oro llegó a un máximo intradía de 5,591.61 dólares por onza, según Reuters.",
      "La plata superó los 120 dólares por onza, con máximo intradía de 120.45.",
      "En diciembre ambos metales cotizan muy por debajo de esos niveles.",
    ],
    body: `[HECHO] El 29 de enero de 2026 el oro se acercó a 5,600 dólares por onza troy, con un máximo intradía de 5,591.61 dólares registrado por Reuters, y la plata rebasó por primera vez los 120 dólares, con un máximo de 120.45, según Kitco, Semafor, Mining Weekly y Business Recorder.

[HECHO] El repunte se atribuyó a la búsqueda de activos de refugio en medio de la incertidumbre geopolítica de inicios de año.

[ANÁLISIS] Desde entonces, el endurecimiento de la Reserva Federal —que volvió a subir tasas en septiembre y diciembre— y un dólar firme provocaron una corrección profunda: a mediados de diciembre el oro cotizaba en torno a 3,640 dólares y la plata cerca de 42.

[GRÁFICA: Oro: récord de enero vs. mediados de diciembre | Récord 29 ene=5591.61,16 dic=3640 | Reuters vía Kitco/Semafor; USAGOLD | US$ por onza]

${INVEST}`,
    whyItMatters: "Los metales preciosos fueron el termómetro del miedo en los mercados durante 2026.",
    mexicoImpact: "México es gran productor de plata y oro: los precios récord elevaron temporalmente ingresos mineros.",
    heroImage: photo("oro2", "Lingote de oro de 400 onzas. Foto de referencia."),
    sources: [
      src("Kitco — Gold nears $5,600 as safe-haven rush intensifies; silver blazes past $120", "https://www.kitco.com/news/off-the-wire/2026-01-29/gold-nears-5600-safe-haven-rush-intensifies-silver-blazes-past-120"),
      src("Semafor — Gold, silver, copper hit record highs", "https://www.semafor.com/article/01/29/2026/gold-silver-copper-hit-record-highs-amid-geopolitical-uncertainty"),
      src("Mining Weekly — Gold nears $5,600/oz", "https://www.miningweekly.com/article/gold-nears-5-600oz-as-investors-seek-safety-silver-eyes-120-2026-01-29"),
      src("Business Recorder — Metales, 29 ene 2026", "https://www.brecorder.com/news/amp/40404662"),
    ],
    authorRole: "Mercados",
  },
  {
    at: PUB, eventDate: on("2026-02-28"), slug: "2026-guerra-iran-muerte-de-jamenei-ormuz", kind: "analisis",
    title: "2026 en un hecho: la guerra con Irán, de la muerte de Jamenei a la tregua que no duró",
    subtitle: "Los ataques de EE. UU. e Israel del 28 de febrero abrieron el conflicto que definió la geopolítica y el petróleo del año.",
    category: "geopolitica", regions: ["medio-oriente", "estados-unidos-canada"], countries: ["IRN", "ISR", "USA", "PAK"], tags: ["Irán", "Israel", "Ormuz", "petróleo", RETRO],
    summary: [
      "El 28 de febrero, ataques de Estados Unidos e Israel contra Irán mataron al líder supremo Alí Jamenei.",
      "El tráfico por el estrecho de Ormuz quedó paralizado.",
      "Una tregua mediada por Pakistán en abril y un memorando en junio no evitaron el colapso en julio y nuevos ataques.",
    ],
    body: `[HECHO] El 28 de febrero de 2026, Estados Unidos e Israel bombardearon Irán; en los ataques murió el líder supremo, el ayatolá Alí Jamenei, según NPR, Axios y Al Jazeera.

[HECHO] El conflicto paralizó el tránsito por el estrecho de Ormuz, por donde pasa una parte central del petróleo mundial, de acuerdo con el Council on Foreign Relations y el Servicio de Investigación del Congreso de EE. UU. (CRS).

## Una cronología de tregua y ruptura

[HECHO] Hacia el 7 y 8 de abril se acordó un alto el fuego con mediación de Pakistán; a mediados de junio se firmó un memorando de entendimiento.

[HECHO] El arreglo se derrumbó en julio y se reanudaron los ataques, según el seguimiento del CFR y el CRS.

[ANÁLISIS] Diez meses después, el conflicto sigue abierto: en diciembre Irán reivindicó un ataque con drones contra una base en Kuwait y el Congreso estadounidense intenta acotar las operaciones militares. La guerra explica buena parte de la volatilidad del petróleo, del oro y de las decisiones de la Fed en 2026.`,
    whyItMatters: "Fue el conflicto con mayor impacto global del año: energía, inflación y alianzas.",
    mexicoImpact: "El petróleo caro y volátil afectó precios de combustibles, inflación y finanzas de Pemex.",
    heroImage: photo("ormuz", "Mapa del estrecho de Ormuz (dominio público)."),
    sources: [
      src("NPR — Iran's Ayatollah Ali Khamenei killed", "https://npr.org/2026/02/28/1123499337/iran-israel-ayatollah-ali-khamenei-killed"),
      src("Axios — Khamenei killed in Israeli strike", "https://www.axios.com/2026/02/28/iran-khamenei-killed-israel"),
      src("Al Jazeera — US, Israel bomb Iran: a timeline", "https://www.aljazeera.com/news/2026/2/28/us-israel-bomb-iran-a-timeline-of-talks-and-threats-leading-up-to-attacks"),
      src("Council on Foreign Relations — Confrontation between the United States and Iran", "https://www.cfr.org/global-conflict-tracker/conflict/confrontation-between-united-states-and-iran", "academica"),
      src("Congressional Research Service — R48887", "https://www.congress.gov/crs-product/R48887", "oficial"),
    ],
    authorRole: "Análisis internacional",
  },
  {
    at: PUB, eventDate: on("2026-04-10"), slug: "2026-artemis-ii-regreso-a-la-luna", kind: "noticia",
    title: "2026 en un hecho: Artemis II lleva astronautas alrededor de la Luna por primera vez en más de 50 años",
    subtitle: "La misión despegó el 1 de abril, sobrevoló la Luna el 6 y amerizó frente a San Diego el 10.",
    category: "tecnologia", regions: ["estados-unidos-canada"], countries: ["USA", "CAN"], tags: ["NASA", "Artemis", "espacio", RETRO],
    summary: [
      "Artemis II despegó el 1 de abril de 2026 con cuatro astronautas.",
      "El 6 de abril realizó el sobrevuelo lunar y el 10 amerizó en el Pacífico, frente a San Diego.",
    ],
    body: `[HECHO] La NASA lanzó la misión Artemis II el 1 de abril de 2026, la primera con tripulación en viajar hacia la Luna desde el programa Apolo, según la NASA, Boeing y Eos.

[HECHO] La nave Orion realizó su sobrevuelo lunar el 6 de abril y amerizó el 10 de abril en el océano Pacífico, frente a las costas de San Diego.

[ANÁLISIS] La misión validó los sistemas de soporte vital y navegación con tripulación, paso previo a un alunizaje. También reavivó la competencia espacial con China, que tiene su propio programa lunar tripulado.`,
    whyItMatters: "Marca el regreso de los vuelos humanos a la Luna y la nueva carrera espacial.",
    mexicoImpact: "La Agencia Espacial Mexicana y universidades del país siguen el programa Artemis como oportunidad de cooperación científica.",
    heroImage: null,
    sources: [
      src("NASA — Liftoff! NASA launches astronauts on historic Artemis Moon mission", "https://www.nasa.gov/news-release/liftoff-nasa-launches-astronauts-on-historic-artemis-moon-mission/", "oficial"),
      src("Boeing — Artemis II crew back on Earth after historic lunar flyby", "https://www.boeing.com/features/2026/04/artemis-ii-crew-back-on-earth-after-historic-lunar-flyby"),
      src("Eos — Humanity returns to the Moon with Artemis II", "https://eos.org/research-and-developments/humanity-returns-to-the-moon-with-artemis-ii", "academica"),
    ],
    authorRole: "Tecnología",
  },
  {
    at: PUB, eventDate: on("2026-04-12"), slug: "2026-orban-pierde-elecciones-hungria-magyar", kind: "noticia",
    title: "2026 en un hecho: Viktor Orbán pierde el poder en Hungría tras 16 años",
    subtitle: "Péter Magyar y su partido Tisza obtuvieron una mayoría de dos tercios en las elecciones del 12 de abril.",
    category: "europa", regions: ["europa"], countries: ["HUN"], tags: ["Hungría", "Orbán", "Unión Europea", "elecciones", RETRO],
    summary: [
      "En las elecciones del 12 de abril, el partido Tisza de Péter Magyar ganó una mayoría de dos tercios.",
      "Terminaron 16 años de gobierno de Viktor Orbán.",
    ],
    body: `[HECHO] Viktor Orbán perdió las elecciones parlamentarias de Hungría del 12 de abril de 2026, que pusieron fin a 16 años en el poder, según Expansión y PBS NewsHour.

[HECHO] El partido Tisza, encabezado por Péter Magyar, obtuvo una mayoría de dos tercios del Parlamento, lo que le permite reformar leyes constitucionales, informó El Imparcial.

[ANÁLISIS] Orbán era el principal referente de la derecha nacionalista en la Unión Europea y un aliado de Moscú dentro del bloque. Su salida cambió la dinámica de las votaciones europeas sobre Ucrania y sobre el Estado de derecho.`,
    whyItMatters: "Alteró el equilibrio político de la Unión Europea y su postura frente a Rusia.",
    heroImage: null,
    sources: [
      src("Expansión — Viktor Orbán pierde elecciones en Hungría", "https://expansion.mx/mundo/2026/04/12/viktor-orban-pierde-elecciones-en-hungria"),
      src("PBS NewsHour — Orbán ousted after painful election result", "https://www.pbs.org/newshour/world/hungarian-prime-minister-viktor-orban-ousted-after-painful-election-result-ending-16-years-in-power"),
      src("El Imparcial — Magyar obtiene mayoría de dos tercios", "https://www.elimparcial.com/mundo/2026/04/13/peter-magyar-obtiene-una-mayoria-de-dos-tercios-en-el-parlamento-y-asegura-haber-liberado-a-hungria-tras-16-anos-de-gobierno-de-viktor-orban/"),
    ],
    authorRole: "Internacional",
  },
  {
    at: PUB, eventDate: on("2026-04-28"), slug: "2026-emiratos-arabes-salen-de-la-opep", kind: "noticia",
    title: "2026 en un hecho: Emiratos Árabes Unidos abandona la OPEP y la OPEP+",
    subtitle: "El anuncio llegó el 28 de abril y la salida se hizo efectiva el 1 de mayo.",
    category: "energia", regions: ["medio-oriente"], countries: ["ARE", "SAU"], tags: ["OPEP", "petróleo", "Emiratos Árabes Unidos", RETRO],
    summary: [
      "Emiratos Árabes Unidos anunció el 28 de abril su salida de la OPEP y de la alianza OPEP+.",
      "La salida entró en vigor el 1 de mayo de 2026.",
    ],
    body: `[HECHO] Emiratos Árabes Unidos anunció el 28 de abril de 2026 que dejaría la Organización de Países Exportadores de Petróleo (OPEP) y la alianza ampliada OPEP+, con efecto a partir del 1 de mayo, según PBS NewsHour, Al Jazeera, Axios y Semafor.

[ANÁLISIS] Emiratos es uno de los productores con mayor capacidad ociosa del cártel. Su salida le permite bombear sin cuotas y debilita la capacidad de la OPEP+ para sostener precios, en un año ya marcado por la guerra con Irán.`,
    whyItMatters: "Debilita al principal mecanismo de coordinación de la oferta petrolera mundial.",
    mexicoImpact: "México participa en los acuerdos de OPEP+ como productor externo; un cártel más débil cambia la referencia de precios para la mezcla mexicana.",
    heroImage: null,
    sources: [
      src("PBS NewsHour — United Arab Emirates will leave OPEC on May 1", "https://www.pbs.org/newshour/world/united-arab-emirates-will-leave-opec-on-may-1"),
      src("Al Jazeera — UAE leaves OPEC and OPEC+", "https://www.aljazeera.com/news/2026/4/28/uae-leaves-opec-and-opec"),
      src("Axios — UAE leaves OPEC", "https://axios.com/2026/04/28/uae-leaves-opec"),
      src("Semafor — UAE to leave OPEC", "https://www.semafor.com/article/04/28/2026/uae-to-leave-opec"),
    ],
    authorRole: "Energía",
  },
  {
    at: PUB, eventDate: on("2026-05-22"), slug: "2026-kevin-warsh-presidente-fed-alzas", kind: "noticia",
    title: "2026 en un hecho: Kevin Warsh llega a la Fed y reinicia las alzas de tasas",
    subtitle: "Confirmado el 13 de mayo y juramentado el 22, subió las tasas en septiembre por primera vez desde 2023 y otra vez en diciembre.",
    category: "economia", regions: ["estados-unidos-canada"], countries: ["USA", "MEX"], tags: ["Reserva Federal", "Warsh", "tasas de interés", RETRO],
    summary: [
      "El Senado confirmó a Kevin Warsh como presidente de la Fed el 13 de mayo, por 54 votos contra 45.",
      "El 16 de septiembre la Fed subió tasas por primera vez desde 2023, al rango de 3.75%–4%, con votación de 12-0.",
      "El 9 de diciembre volvió a subirlas, a 4.00%–4.25%.",
    ],
    body: `[HECHO] El Senado de Estados Unidos confirmó el 13 de mayo de 2026 a Kevin Warsh como presidente de la Reserva Federal, por 54 votos a favor y 45 en contra, y asumió el cargo el 22 de mayo, según Al Jazeera y CBS News.

[HECHO] El 16 de septiembre, la Fed elevó su tasa por primera vez desde 2023, al rango de 3.75% a 4%, en una decisión de 12 votos contra 0, de acuerdo con Al Jazeera y Fox Business.

[HECHO] El 9 de diciembre aplicó una segunda alza, al rango de 4.00% a 4.25%.

[ANÁLISIS] El giro sorprendió a quienes esperaban que un presidente propuesto por Trump bajara las tasas. La inflación alimentada por el petróleo caro pesó más que la presión de la Casa Blanca.

${INVEST}`,
    whyItMatters: "La política de la Fed marca el costo del dinero en todo el mundo.",
    mexicoImpact: "Las alzas en EE. UU. limitaron el margen de Banxico para bajar tasas y presionaron al peso.",
    heroImage: photo("fed", "Edificio Marriner S. Eccles, sede de la Fed. Foto de archivo."),
    sources: [
      src("Al Jazeera — Kevin Warsh confirmed as new US Federal Reserve chair", "https://www.aljazeera.com/amp/economy/2026/5/13/kevin-warsh-confirmed-as-new-us-federal-reserve-chair-amid-controversy"),
      src("CBS News — Kevin Warsh sworn in as Federal Reserve chair", "https://www.cbsnews.com/news/kevin-warsh-sworn-in-federal-reserve-chair/"),
      src("Al Jazeera — What to know about the Fed's first rate hike in 3 years", "https://www.aljazeera.com/news/2026/9/16/what-to-know-about-us-federal-reserves-first-interest-rate-hike-in-3-years"),
      src("Fox Business — Federal Reserve interest rate decision, Sept. 16, 2026", "https://www.foxbusiness.com/economy/federal-reserve-interest-rate-decision-september-16-2026"),
    ],
    authorRole: "Mercados",
  },
  {
    at: PUB, eventDate: on("2026-05-17"), slug: "2026-ebola-emergencia-sanitaria-internacional", kind: "noticia",
    title: "2026 en un hecho: la OMS declara emergencia internacional por ébola en el Congo",
    subtitle: "La declaratoria del 17 de mayo no frenó el brote, que hacia diciembre sumaba alrededor de 12,500 casos.",
    category: "geopolitica", regions: ["africa"], countries: ["COD"], tags: ["ébola", "OMS", "salud global", RETRO],
    summary: [
      "El 17 de mayo la OMS declaró el brote de ébola en la República Democrática del Congo emergencia de salud pública de importancia internacional.",
      "Al 2 de diciembre había cerca de 12,500 casos y 6,200 muertes.",
    ],
    body: `[HECHO] La Organización Mundial de la Salud declaró el 17 de mayo de 2026 que el brote de ébola en la República Democrática del Congo constituía una emergencia de salud pública de importancia internacional, según la propia OMS y el ECDC.

[HECHO] Con datos al 2 de diciembre, el brote sumaba alrededor de 12,500 casos y 6,200 muertes, y la OMS advirtió el 8 de diciembre que podría empeorar por los combates en la región, informó Al Jazeera.

[ANÁLISIS] El conflicto armado en el este del país convirtió una crisis sanitaria en una crisis humanitaria de largo plazo.`,
    whyItMatters: "Es una de las mayores epidemias de ébola de la historia.",
    mapEvent: { lat: 0.5, lng: 29.2, kind: "tension", label: "Brote de ébola, RDC" },
    heroImage: null,
    sources: [
      src("OMS — Ebola outbreak, DRC 2026", "https://www.who.int/emergencies/situations/ebola-outbreak---drc-2026", "oficial"),
      src("ECDC — Ebola, República Democrática del Congo", "https://www.ecdc.europa.eu/en/public-health-events/2026-eip-00026/2026-12-10", "oficial"),
      src("Al Jazeera — Ebola outbreak set to worsen in DRC", "https://www.aljazeera.com/news/2026/12/8/ebola-outbreak-set-to-worsen-in-drc-amid-ongoing-clashes-who-warns"),
    ],
    authorRole: "Internacional",
  },
  {
    at: PUB, eventDate: on("2026-06-11"), slug: "2026-mundial-inauguracion-mexico-sudafrica", kind: "noticia",
    title: "2026 en un hecho: México abre el primer Mundial de 48 selecciones con victoria 2-0 sobre Sudáfrica",
    subtitle: "El partido inaugural se jugó el 11 de junio en el Estadio Ciudad de México.",
    category: "mexico", regions: ["mexico"], countries: ["MEX", "ZAF"], tags: ["Mundial 2026", "futbol", "Selección Mexicana", RETRO],
    summary: [
      "México venció 2-0 a Sudáfrica en el partido inaugural, el 11 de junio.",
      "Los goles fueron de Quiñones y de Jiménez.",
      "Fue el primer Mundial con 48 selecciones.",
    ],
    body: `[HECHO] La Selección Mexicana derrotó 2-0 a Sudáfrica el 11 de junio de 2026 en el Estadio Ciudad de México, en el partido inaugural de la Copa del Mundo, según Expansión, Excélsior y Flashscore.

[HECHO] Los goles fueron de Julián Quiñones y Raúl Jiménez.

[HECHO] Fue el primer Mundial con 48 selecciones, organizado de manera conjunta por México, Estados Unidos y Canadá. El estadio capitalino se convirtió en el primero en albergar partidos inaugurales de tres Copas del Mundo.

[ANÁLISIS] Más allá del resultado, el torneo fue una prueba de infraestructura, seguridad y movilidad para las tres sedes mexicanas: Ciudad de México, Guadalajara y Monterrey.`,
    whyItMatters: "El Mundial fue el mayor evento internacional organizado en México en décadas.",
    mexicoImpact: "Generó derrama turística e inversión en transporte y estadios en las tres ciudades sede.",
    mapEvent: { lat: 19.3029, lng: -99.1505, kind: "evento", label: "Estadio Ciudad de México" },
    heroImage: null,
    sources: [
      src("Expansión — Inauguración del Mundial 2026, en vivo", "https://expansion.mx/tendencias/2026/06/11/inauguracion-mundial-2026-en-vivo"),
      src("Excélsior — México vs. Sudáfrica, partido inaugural", "https://www.excelsior.com.mx/deportes/mexico-vs-sudafrica-vivo-partido-inaugural-mundial-2026"),
      src("Flashscore — México, a la altura de su gente", "https://www.flashscore.es/noticias/mexico-a-la-altura-de-su-gente-con-una-victoria-contundente-ante-sudafrica-2-0/0f3zD9aN/"),
    ],
    authorRole: "Redacción",
  },
  {
    at: PUB, eventDate: on("2026-07-19"), slug: "2026-espana-campeona-mundial-argentina", kind: "noticia",
    title: "2026 en un hecho: España gana el Mundial al vencer 1-0 a Argentina en tiempo extra",
    subtitle: "La final se disputó el 19 de julio en el estadio MetLife, en Nueva York-Nueva Jersey.",
    category: "estados-unidos-canada", regions: ["estados-unidos-canada", "europa"], countries: ["ESP", "ARG", "USA"], tags: ["Mundial 2026", "futbol", "España", "Argentina", RETRO],
    summary: [
      "España venció 1-0 a Argentina en la final, tras tiempo extra.",
      "El partido se jugó el 19 de julio en el estadio MetLife.",
    ],
    body: `[HECHO] España se proclamó campeona de la Copa del Mundo 2026 al derrotar 1-0 a Argentina en tiempo extra en la final del 19 de julio, disputada en el estadio MetLife de Nueva York-Nueva Jersey, según FIFA, TUDN y Telemundo.

[HECHO] Es el segundo título mundial de España, tras el de Sudáfrica 2010.

[ANÁLISIS] El torneo, el primero con 48 selecciones y tres países sede, cerró con una final entre los dos últimos campeones de Europa y América.`,
    whyItMatters: "Cerró el primer Mundial organizado por tres países, con México como sede inaugural.",
    heroImage: null,
    mapEvent: { lat: 40.8135, lng: -74.0745, kind: "evento", label: "Estadio MetLife" },
    sources: [
      src("FIFA — España, campeona del Mundial 2026", "https://inside.fifa.com/es/news/espana-campeona-mundial-2026-nueva-york-nueva-jersey", "oficial"),
      src("TUDN — España vs. Argentina: goles, resultado y resumen", "https://www.tudn.com/mundial-2026/espana-vs-argentina/espana-vs-argentina-goles-resultado-y-resumen-del-partido-de-la-final-del-mundial-2026"),
      src("Telemundo — Gran final Argentina vs. España", "https://www.telemundo.com/noticias/noticias-telemundo/internacional/live-blog/mundial-2026-siga-la-gran-final-argentina-vs-espana-goles-resultados-rcna588225"),
    ],
    authorRole: "Redacción",
  },
  {
    at: PUB, eventDate: on("2026-07-01"), slug: "2026-revision-t-mec-sin-extension-revisiones-anuales", kind: "noticia",
    title: "2026 en un hecho: la revisión del T-MEC termina sin extensión y con revisiones anuales",
    subtitle: "El 1 de julio, Estados Unidos no aceptó prorrogar el tratado; sigue vigente hasta 2036, pero sujeto a revisión cada año.",
    category: "comercio", regions: ["mexico", "estados-unidos-canada"], countries: ["MEX", "USA", "CAN"], tags: ["T-MEC", "comercio", "revisión", RETRO],
    summary: [
      "En la revisión conjunta del 1 de julio, EE. UU. no aceptó extender la vigencia del T-MEC.",
      "El tratado sigue vigente hasta 2036, con revisiones anuales.",
    ],
    body: `[HECHO] En la revisión conjunta del Tratado entre México, Estados Unidos y Canadá (T-MEC) del 1 de julio de 2026, Estados Unidos no aceptó prorrogar su vigencia por otros 16 años, según el análisis de COMCE Sur, Csencor y Calderan & Vale.

[HECHO] Con ello, el tratado sigue vigente hasta 2036, pero queda sujeto a revisiones anuales.

[ANÁLISIS] La falta de extensión prolonga la incertidumbre para la inversión de largo plazo en México: cada revisión anual se convierte en una oportunidad de presión de Washington sobre temas como reglas de origen, energía o la presencia de capital chino. La investigación de la Sección 301 abierta por la USTR en diciembre es un ejemplo.`,
    whyItMatters: "El T-MEC es el marco de más del 80% del comercio exterior mexicano.",
    mexicoImpact: "Las revisiones anuales elevan la incertidumbre para inversiones en manufactura y nearshoring.",
    heroImage: photo("ustr", "Edificio Winder, sede de la USTR en Washington. Foto de archivo."),
    sources: [
      src("COMCE Sur — Resultados de la revisión conjunta del T-MEC", "https://www.comce-sur.org.mx/blog/croce-7/resultados-de-la-revision-conjunta-del-t-mec-01-julio-2026-25"),
      src("Csencor — T-MEC: revisión conjunta 2026", "https://www.csencor.com/t-mec-revision-conjunta-2026-continuidad-del-tratado-y-negociaciones-en-curso/"),
      src("Calderan & Vale — T-MEC: revisiones anuales tras julio de 2026", "https://calderandvale.com/es/insights/tmec-revisiones-anuales-julio-2026-resultado"),
    ],
    authorRole: "Comercio",
  },
  {
    at: PUB, eventDate: on("2026-11-03"), slug: "2026-elecciones-intermedias-democratas-ganan-congreso", kind: "noticia",
    title: "2026 en un hecho: los demócratas ganan las dos cámaras del Congreso de EE. UU.",
    subtitle: "Las elecciones intermedias del 3 de noviembre abrieron una etapa de gobierno dividido para Donald Trump.",
    category: "estados-unidos-canada", regions: ["estados-unidos-canada"], countries: ["USA"], tags: ["Estados Unidos", "elecciones intermedias", "Congreso", RETRO],
    summary: [
      "El Partido Demócrata obtuvo la mayoría en el Senado y en la Cámara de Representantes.",
      "Trump gobernará la segunda mitad de su mandato con un Congreso opositor.",
    ],
    body: `[HECHO] En las elecciones intermedias del 3 de noviembre de 2026, el Partido Demócrata ganó el control del Senado y de la Cámara de Representantes de Estados Unidos, según WABE, WSB-TV y KUT.

[HECHO] El resultado inaugura un periodo de gobierno dividido para el presidente Donald Trump.

[ANÁLISIS] Los primeros efectos ya se ven: el Congreso busca limitar las operaciones militares contra Irán en la ley de defensa, y Trump ha amenazado con vetarla. Para México, un Congreso demócrata puede moderar algunas iniciativas migratorias, pero no necesariamente las presiones comerciales.

[HECHO] Argus Global 360 no publica el reparto exacto de escaños porque las cifras difieren entre fuentes.`,
    whyItMatters: "Redefine el equilibrio de poder en Washington para 2027 y 2028.",
    mexicoImpact: "Comercio, migración y seguridad fronteriza pasarán por negociaciones con un Congreso opositor al presidente.",
    heroImage: null,
    sources: [
      src("WABE — Democrats win US Senate", "https://www.wabe.org/democrats-win-us-senate-ending-republican-dominance-by-harnessing-voters-frustration-with-trump/"),
      src("WSB-TV — Election 2026: Democrats capture both houses of Congress", "https://www.wsbtv.com/news/trending/election-2026-democrats-capture-both-houses-congress/5ILOWTVABVDPZFYP7VBBCX4EWE/"),
      src("KUT — Democrats win full control of Congress", "https://www.kut.org/politics/2026-11-03/democrats-win-full-control-of-congress-ushering-in-a-new-era-of-divided-government"),
    ],
    authorRole: "Internacional",
  },
];

export function buildYearArticles(): Article[] {
  return buildFrom(year, "n-2026-relevante").map((a) => ({ ...a, highlightYear: 2026 }));
}
