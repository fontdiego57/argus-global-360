/**
 * AMPLIACIONES — más hechos confirmados y análisis más completo para cada nota.
 *
 * Mismas reglas que el resto del contenido: redacción propia; cada dato nuevo
 * aparece en al menos dos fuentes independientes, que se agregan a `sources`.
 * Lo que solo encontramos en una fuente no se publica.
 *
 * `facts` se inserta antes del primer bloque [ANÁLISIS]; `analysis` se agrega al
 * final (antes del aviso de inversión, si lo hay). `replaceBody` sustituye el
 * cuerpo cuando hubo que corregir la atribución de fuentes.
 */
import type { Article, SourceType } from "@/lib/types";

export type Expansion = {
  facts?: string;
  analysis?: string;
  after?: string;
  replaceBody?: string;
  patch?: Partial<Pick<Article, "summary" | "context" | "whyItMatters" | "consequences" | "mexicoImpact" | "subtitle">>;
  sources?: { name: string; url: string; type?: SourceType }[];
};

const S = (name: string, url: string, type: SourceType = "medio") => ({ name, url, type });

export const EXPANSIONS: Record<string, Expansion> = {
  // ───────────── ARTEMIS II ─────────────
  "2026-artemis-ii-regreso-a-la-luna": {
    replaceBody: `[HECHO] La NASA lanzó la misión Artemis II el 1 de abril de 2026 desde Cabo Cañaveral, Florida. Fue el primer vuelo con tripulación hacia la Luna desde el programa Apolo, según la propia agencia, Euronews y OPB.

[HECHO] A bordo de la cápsula Orion viajaron cuatro astronautas: Reid Wiseman (comandante), Victor Glover y Christina Koch, de la NASA, y Jeremy Hansen, de la Agencia Espacial Canadiense.

## Cronología de la misión

[HECHO] Tras un día en órbita terrestre para revisar los sistemas, Orion encendió su motor para la inyección translunar y puso rumbo a la Luna, informaron Euronews y la NASA.

[HECHO] El 6 de abril la tripulación rodeó la cara oculta de la Luna. Al pasar detrás de ella perdió la comunicación con la Tierra durante unos 40 minutos, el lapso en que tuvo su máxima aproximación, a unos 6,500 kilómetros de la superficie, según PBS NewsHour y ABC7.

[HECHO] Ese mismo día los astronautas superaron el récord de distancia de un ser humano respecto de la Tierra, que tenía el Apolo 13 desde 1970. Orion llegó a unos 406,771 kilómetros (252,756 millas) de la Tierra, unos 6,600 kilómetros más que el Apolo 13, de acuerdo con la NASA, la AIAA y OPB.

[HECHO] El 10 de abril la cápsula amerizó en el océano Pacífico, frente a San Diego. La NASA registró una duración oficial de 9 días, 1 hora y 32 minutos; algunos medios la redondearon a 10 días, según Astronomy y Live Science.

## El escudo térmico, la gran prueba

[HECHO] El reingreso era el punto de mayor riesgo, porque en Artemis I (2022, sin tripulación) el escudo térmico se agrietó más de lo previsto. En su análisis posterior, la NASA informó que esta vez solo hubo 9 zonas con pérdida de material carbonizado, frente a 103 en Artemis I, gracias a una trayectoria de reentrada más corta. Scripps News señaló que esos datos definirán el calendario de las siguientes misiones.

[ANÁLISIS] Artemis II no era un alunizaje: su objetivo era probar con personas a bordo la nave, los sistemas de soporte vital y la navegación en el espacio profundo. Superada esa prueba, el siguiente paso es llevar astronautas a la superficie lunar.

[ANÁLISIS] El éxito llega en plena competencia con China, que desarrolla su propio programa lunar tripulado. Para Estados Unidos, el ritmo de las próximas misiones dependerá del presupuesto, del módulo de descenso que desarrolla el sector privado y de lo que revelen los datos del escudo térmico.`,
    patch: {
      summary: [
        "Artemis II despegó el 1 de abril de 2026 con cuatro astronautas, entre ellos el canadiense Jeremy Hansen.",
        "El 6 de abril rodeó la Luna y estableció un nuevo récord de distancia humana: unos 406,771 km de la Tierra.",
        "Amerizó el 10 de abril frente a San Diego tras 9 días y 1 hora de vuelo; el escudo térmico tuvo daños mucho menores que en Artemis I.",
      ],
      context: "El programa Artemis busca regresar a la Luna con tripulación por primera vez desde el Apolo 17 (1972). Artemis I fue un vuelo de prueba sin astronautas en 2022.",
    },
    sources: [
      S("NASA — Artemis II crew eclipses record for farthest human spaceflight", "https://www.nasa.gov/news-release/nasas-artemis-ii-crew-eclipses-record-for-farthest-human-spaceflight", "oficial"),
      S("AIAA — Artemis II sets new human distance record during lunar flyby", "https://aiaa.org/2026/04/07/artemis-ii-sets-new-human-distance-record-during-lunar-flyby/", "academica"),
      S("PBS NewsHour — Artemis II astronauts make historic moon flyby", "https://www.pbs.org/newshour/amp/science/watch-live-artemis-ii-astronauts-make-historic-moon-flyby"),
      S("OPB — Artemis II surpasses Apollo 13's distance record", "https://www.opb.org/article/2026/04/06/artemis-ii-kicks-off-trip-around-the-moon-after-surpassing-apollo-13s-distance-record"),
      S("ABC7 — Artemis II breaks Apollo 13's distance record", "https://abc7.com/post/artemis-ii-astronauts-race-set-new-distance-record-earth-behold-moons-far-side/18847214/"),
      S("Euronews — Artemis II inicia el viaje hacia la Luna", "https://es.euronews.com/2026/04/03/artemis-ii-inicia-el-viaje-hacia-la-luna-tras-pasar-un-dia-alrededor-de-la-tierra"),
      S("Astronomy — Artemis 2 splashes down, 'a perfect mission'", "https://www.astronomy.com/space-exploration/artemis-2-splashes-down/"),
      S("Live Science — Artemis II mission comes home", "https://www.livescience.com/space/space-exploration/im-at-a-loss-for-words-artemis-ii-mission-comes-home-to-joy-and-cheers-after-historic-10-day-mission"),
      S("NASA — Rigorous analysis confirms Artemis II heat shield performance", "https://www.nasa.gov/news/artemis/rigorous-analysis-confirms-nasas-artemis-ii-heat-shield-performance/", "oficial"),
      S("Scripps News — Heat shield data from Artemis II could define Artemis IV timeline", "https://www.scrippsnews.com/science-and-tech/space/heat-shield-data-from-artemis-ii-could-define-artemis-iv-timeline"),
    ],
  },
  // ───────────── FINAL DEL MUNDIAL ─────────────
  "2026-espana-campeona-mundial-argentina": {
    facts: `## Cómo se decidió

[HECHO] El tiempo reglamentario terminó sin goles. El único tanto llegó en la prórroga, al minuto 106, y lo marcó el delantero Ferran Torres, según la agencia AFP (vía Teletica), Mediotiempo y Forbes Argentina.

[HECHO] Argentina llegaba como campeona vigente tras ganar Qatar 2022 y buscaba su cuarta estrella; España, campeona en 2010, consiguió su segundo título, recogieron Los Andes, CNN Chile y Fox Sports.`,
    analysis: `[ANÁLISIS] La final cerró un torneo inédito en formato y escala: 48 selecciones repartidas entre tres países sede. Para México, que inauguró la Copa en el Estadio Ciudad de México, el Mundial dejó infraestructura renovada y una vitrina turística; su legado económico real se medirá con los datos de turismo y empleo de 2026.`,
    sources: [
      S("Teletica (AFP) — Ferran Torres, el héroe de la segunda estrella de España", "https://www.teletica.com/mundial-2026/ferran-torres-el-heroe-de-la-segunda-estrella-de-espana-en-el-mundial-2026_413766", "agencia"),
      S("Mediotiempo — Resumen España vs. Argentina 1-0, final del Mundial 2026", "https://www.mediotiempo.com/futbol/copa-mundial/resumen-partido-espana-vs-argentina-1-0-final-mundial-2026"),
      S("Forbes Argentina — España supera a Argentina 1-0 y se consagra campeona", "https://www.forbesargentina.com/today/espana-supera-argentina-1-0-consagra-campeona-mundo-n94018"),
      S("Los Andes — Argentina juega la final; España busca su segunda estrella", "https://www.losandes.com.ar/deportes/la-seleccion-argentina-juega-espana-busca-la-cuarta-estrella-n5999009"),
      S("CNN Chile — España logra su segundo título mundial", "https://www.cnnchile.com/deportes/la-furia-es-mas-roja-que-nunca-espana-hace-historia-y-logra-su-segundo-titulo-mundial-de-futbol-tras-vencer-a-argentina-en-una-electrizante-final/"),
      S("Fox Sports México — España es campeón del mundo", "https://www.foxsports.com.mx/2026/07/19/espana-es-campeon-del-mundo-destronan-a-la-argentina-de-messi-y-logran-su-segunda-copa/"),
    ],
  },
  // ───────────── HUNGRÍA ─────────────
  "2026-orban-pierde-elecciones-hungria-magyar": {
    facts: `## Las cifras de la elección

[HECHO] La participación rondó el 80%, la más alta en una elección húngara desde el fin del comunismo, según la Oficina Electoral Nacional citada por Al Jazeera y Kyiv Independent.

[HECHO] Con el conteo final, que incluyó el voto por correo, Tisza llegó a 141 de los 199 escaños del Parlamento, por encima del umbral de dos tercios (133), informaron The Star y bne IntelliNews.

[HECHO] Orbán reconoció su derrota la misma noche de la elección, de acuerdo con AP (vía Anchorage Daily News) y Saudi Gazette.`,
    analysis: `[ANÁLISIS] La mayoría constitucional da al nuevo gobierno margen para desmontar parte del andamiaje institucional construido por Orbán —medios públicos, órganos electorales, sistema judicial—, lo que Bruselas había condicionado para liberar fondos europeos congelados. El reto será hacerlo sin reproducir los métodos que criticó.

[ANÁLISIS] En el plano internacional, Budapest dejó de ser el principal freno dentro de la UE a las sanciones contra Rusia y a la ayuda a Ucrania. La derecha nacional-conservadora europea perdió, además, a su gobernante más longevo.`,
    sources: [
      S("Al Jazeera — Peter Magyar wins Hungary election, unseating Viktor Orbán", "https://www.aljazeera.com/news/2026/4/12/hungary-election-early-results-show-magyars-tisza-ahead-of-orbans-fidesz"),
      S("Kyiv Independent — Record voter turnout in Hungary's elections", "https://kyivindependent.com/record-voter-turnout-marks-start-of-hungarys-decisive-parliamentary-elections/"),
      S("The Star — Magyar's parliamentary majority increases after final count", "https://www.thestar.com.my/news/world/2026/04/19/magyar039s-parliamentary-majority-in-hungary-increases-after-final-count"),
      S("bne IntelliNews — Final results confirm supermajority for Tisza", "https://www.intellinews.com/final-hungarian-election-results-confirm-supermajority-for-tisza-438174/"),
      S("AP vía Anchorage Daily News — Orbán concedes defeat", "https://www.adn.com/nation-world/2026/04/12/hungarian-prime-minister-viktor-orban-concedes-defeat-after-painful-election-result/", "agencia"),
      S("Saudi Gazette — Orbán concedes defeat after 16 years in power", "https://saudigazette.com.sa/article/660494/world/orban-concedes-defeat-after-16-years-in-power-as-magyars-party-wins-hungary-election-landslide"),
      S("RFE/RL — Magyar scores landslide win to oust Orbán", "https://www.rferl.org/amp/hungarian-opposition-leader-magyar-landslide-victory-orban/33730633.html"),
    ],
  },
  // ───────────── EMIRATOS Y LA OPEP ─────────────
  "2026-emiratos-arabes-salen-de-la-opep": {
    facts: `## Por qué se fue

[HECHO] El gobierno emiratí dijo que la decisión siguió a una revisión integral de su política de producción y de su capacidad, y que responde a su visión económica de largo plazo, según Khaleej Times y Axios.

[HECHO] Anwar Gargash, asesor presidencial, explicó que la razón principal fue que las cuotas de la OPEP mantenían la producción del país muy por debajo de su capacidad, informaron Dawn y Gulf News.

[HECHO] Emiratos era miembro de la OPEP desde hace unas seis décadas, recordaron Al Jazeera y el South China Morning Post. La salida fue anunciada el 28 de abril, en plena guerra con Irán, que había obligado a los productores del Golfo a recortar bombeo.`,
    analysis: `[ANÁLISIS] El riesgo para la OPEP+ es el precedente: si otros socios con capacidad ociosa concluyen que las cuotas los castigan, la disciplina del grupo se erosiona. Arabia Saudita queda con menos herramientas para sostener precios.

[ANÁLISIS] Para los consumidores, más oferta emiratí presiona los precios a la baja en el mediano plazo; en el corto plazo, el factor dominante siguió siendo la seguridad del estrecho de Ormuz.`,
    sources: [
      S("Al Jazeera — What are OPEC and OPEC+, and why has the UAE quit?", "https://www.aljazeera.com/economy/2026/4/28/what-are-opec-and-opec-and-why-has-the-uae-quit"),
      S("Khaleej Times — UAE announces withdrawal from OPEC, OPEC+ from May 1", "https://www.khaleejtimes.com/uae-announces-decision-to-withdraw-from-opec-opec-from-may-1"),
      S("Dawn — UAE left OPEC to pump more, presidential adviser says", "https://www.dawn.com/news/amp/2002283"),
      S("Gulf News — Why did the UAE decide to exit OPEC?", "https://gulfnews.com/amp/story/business%2Fenergy%2Fwhy-did-uae-decide-to-exit-opecgovernment-officials-industry-experts-reveal-reasons-behind-move-1.500522343"),
      S("South China Morning Post — UAE to leave OPEC after six decades", "https://www.scmp.com/news/us/article/3351752/uae-leave-opec-opec-oil-groups-national-interest-global-demand"),
    ],
  },
  // ───────────── ÉBOLA ─────────────
  "2026-ebola-emergencia-sanitaria-internacional": {
    facts: `## Qué virus es y dónde está

[HECHO] El brote lo causa el virus Bundibugyo, una especie de ébola menos frecuente que el virus Zaire, para la que no existe una vacuna ni un tratamiento aprobados, según la Oficina Regional de la OMS para África, el ECDC y Naciones Unidas en Ginebra.

[HECHO] Los primeros casos se notificaron a mediados de mayo en la provincia de Ituri, en el noreste del país, que ha concentrado la gran mayoría de los contagios. Con el tiempo, el virus se extendió a otras provincias, entre ellas Kivu del Norte, Kivu del Sur, Tshopo y Alto Uele, de acuerdo con el ECDC y Noticias ONU.

[HECHO] A mediados de septiembre se contaban más de 7,200 casos y más de 3,500 muertes, informaron Al Jazeera y el ECDC; para el 2 de diciembre ya eran cerca de 12,500 casos y 6,200 muertes.

## La respuesta

[HECHO] Ante la falta de una vacuna específica, la OMS recomendó en agosto evaluar en un ensayo clínico la vacuna Ervebo, diseñada contra el virus Zaire. El ensayo arrancó en octubre en Bunia, capital de Ituri, según la OMS para África y Al Jazeera.`,
    analysis: `[ANÁLISIS] Este brote combina los tres factores más difíciles para la salud pública: un virus sin vacuna probada, una zona de conflicto armado donde los equipos sanitarios no pueden moverse con seguridad y desplazamientos constantes de población. Por eso, a diferencia de brotes recientes del virus Zaire, contenidos con vacunación en anillo, este se ha prolongado durante meses.

[ANÁLISIS] La lección para otros países, incluido México, es la importancia de la vigilancia epidemiológica en puertos y aeropuertos y de la inversión en vacunas contra especies de virus poco comunes, que hoy no tienen mercado comercial.`,
    sources: [
      S("OMS África — Ongoing Ebola outbreak in the DRC", "https://www.afro.who.int/health-topics/ebola-disease/outbreak-drc-26", "oficial"),
      S("ECDC — Background of the Ebola outbreak in the DRC 2026", "https://www.ecdc.europa.eu/en/ebola-outbreak-democratic-republic-congo/background", "oficial"),
      S("Naciones Unidas Ginebra — DRC Ebola outbreak: hundreds of suspected cases, no vaccine", "https://www.ungeneva.org/en/news-media/news/2026/05/118822/drc-ebola-outbreak-hundreds-suspected-cases-no-vaccine", "oficial"),
      S("Noticias ONU — Ebola en la RDC, agosto 2026", "https://news.un.org/en/story/2026/08/1168072", "oficial"),
      S("Al Jazeera — Ebola fight in DRC 'far from over', warns WHO chief", "https://www.aljazeera.com/news/2026/9/16/ebola-fight-in-drc-far-from-over-warns-who-chief"),
      S("Al Jazeera — Ebola cases top 4,000 as WHO urges Ervebo vaccine trial", "https://www.aljazeera.com/news/2026/8/7/ebola-cases-top-4000-in-drc-as-who-urges-ervebo-vaccine-trial"),
    ],
  },
  "oms-ebola-rdc-podria-empeorar-diciembre": {
    facts: `## Qué virus es y dónde está

[HECHO] El brote lo causa el virus Bundibugyo, una especie de ébola menos frecuente que el virus Zaire, para la que no existe una vacuna ni un tratamiento aprobados, según la Oficina Regional de la OMS para África, el ECDC y Naciones Unidas en Ginebra.

[HECHO] Los primeros casos se notificaron a mediados de mayo en la provincia de Ituri, en el noreste del país, que ha concentrado la gran mayoría de los contagios. Con el tiempo, el virus se extendió a otras provincias, entre ellas Kivu del Norte, Kivu del Sur, Tshopo y Alto Uele, de acuerdo con el ECDC y Noticias ONU.

[HECHO] A mediados de septiembre se contaban más de 7,200 casos y más de 3,500 muertes, informaron Al Jazeera y el ECDC; para el 2 de diciembre ya eran cerca de 12,500 casos y 6,200 muertes.

## La respuesta

[HECHO] Ante la falta de una vacuna específica, la OMS recomendó en agosto evaluar en un ensayo clínico la vacuna Ervebo, diseñada contra el virus Zaire. El ensayo arrancó en octubre en Bunia, capital de Ituri, según la OMS para África y Al Jazeera.`,
    analysis: `[ANÁLISIS] El llamado de diciembre de la OMS es, en el fondo, una advertencia sobre la seguridad: mientras los combates impidan el acceso a las comunidades, las herramientas sanitarias tendrán un alcance limitado.`,
    sources: [
      S("OMS África — Ongoing Ebola outbreak in the DRC", "https://www.afro.who.int/health-topics/ebola-disease/outbreak-drc-26", "oficial"),
      S("ECDC — Background of the Ebola outbreak in the DRC 2026", "https://www.ecdc.europa.eu/en/ebola-outbreak-democratic-republic-congo/background", "oficial"),
      S("Naciones Unidas Ginebra — DRC Ebola outbreak: hundreds of suspected cases, no vaccine", "https://www.ungeneva.org/en/news-media/news/2026/05/118822/drc-ebola-outbreak-hundreds-suspected-cases-no-vaccine", "oficial"),
      S("Noticias ONU — Ebola en la RDC, agosto 2026", "https://news.un.org/en/story/2026/08/1168072", "oficial"),
      S("Al Jazeera — Ebola fight in DRC 'far from over', warns WHO chief", "https://www.aljazeera.com/news/2026/9/16/ebola-fight-in-drc-far-from-over-warns-who-chief"),
      S("Al Jazeera — Ebola cases top 4,000 as WHO urges Ervebo vaccine trial", "https://www.aljazeera.com/news/2026/8/7/ebola-cases-top-4000-in-drc-as-who-urges-ervebo-vaccine-trial"),
    ],
  },
  // ───────────── KIEV ─────────────
  "ataque-drones-kiev-embajada-alemana-opera-nacional": {
    facts: `## El ataque

[HECHO] La ofensiva sobre Kiev se prolongó durante el día. La Fuerza Aérea ucraniana informó del lanzamiento de decenas de drones de propulsión a reacción dirigidos casi todos contra la capital, según Euronews y Political.org.

[HECHO] En todo el país, los ataques rusos de esa jornada dejaron más de 20 muertos; Reuters contó al menos 21 y otros medios hasta 25, de acuerdo con Latin Times, The Sun (Malasia) y Archyde. Por esa diferencia, Argus Global 360 no publica una cifra única nacional.

[HECHO] La fachada y las ventanas de la embajada alemana resultaron dañadas, pero ningún integrante del personal resultó herido, informaron Saudi Gazette y Euronews.

[HECHO] En la Ópera Nacional murió un integrante de la orquesta, según Irish Examiner y Egypt Independent.`,
    analysis: `[ANÁLISIS] Los drones de propulsión a reacción son más rápidos que los modelos Shahed tradicionales y más difíciles de interceptar, lo que obliga a Ucrania a gastar misiles de defensa aérea más costosos. Cada oleada de este tipo pone a prueba la capacidad de sus aliados europeos para reponer esas defensas.`,
    sources: [
      S("Euronews — Footage shows German embassy in Kyiv damaged", "https://www.euronews.com/2026/12/03/footage-shows-german-embassy-in-kyiv-damaged-by-russian-drone-strike"),
      S("Political.org — Russian jet-powered drone swarms kill 10 in Kyiv", "https://political.org/2026/12/02/russian-jet-powered-drone-swarms-kill-10-in-kyiv-damage-german-embassy-near-opera-house/"),
      S("Latin Times — Russian strikes kill 21 across Ukraine", "https://www.latintimes.com/russian-strikes-kill-21-across-ukraine-602150"),
      S("The Sun (Malasia) — Russian strikes kill 24 in Ukraine", "https://thesun.my/news/russian-strikes-kill-24-in-ukraine-german-embassy-damaged/"),
      S("Archyde — Russian strikes kill 25 in Ukraine", "https://www.archyde.com/russian-strikes-kill-25-in-ukraine-damage-german-embassy/"),
      S("Egypt Independent — German embassy and Ukrainian opera center damaged", "https://www.egyptindependent.com/german-embassy-and-ukrainian-opera-center-damaged-in-russian-attacks-on-kyiv/"),
    ],
  },
  // ───────────── LA PALOMA ─────────────
  "detienen-la-paloma-lider-cartel-colima-mezcales": {
    facts: `## Quién es

[HECHO] La detenida fue identificada como Blanca Elizabeth "N". Su captura formó parte del operativo denominado "Gusano Blanco", según Diario de México, Tiempo y el Diario de Yucatán.

[HECHO] Las autoridades la señalan como hermana de José Bernabé "N", alias "La Vaca", fundador de Los Mezcales, detenido en 2022. Tras esa captura habría asumido el liderazgo del grupo, informaron UnoTV y Diario de México.

[HECHO] En total fueron detenidas tres mujeres en Colima y el Estado de México, entre ellas una presunta operadora financiera de la organización. Se les imputan delitos de homicidio calificado y relacionados con desaparición de personas, de acuerdo con el Diario de Yucatán y Tiempo.

[HECHO] Los Mezcales surgieron como una escisión del Cártel Jalisco Nueva Generación (CJNG) en Colima, recordaron N+ y Grupo Animal.`,
    analysis: `[ANÁLISIS] La detención de "La Vaca" en 2022 fue seguida de quema de vehículos y bloqueos en Colima. Las autoridades estatales y federales tendrán que vigilar si se repite ese patrón de reacción violenta, y quién ocupa ahora el mando de una organización que ha perdido a sus principales figuras.`,
    sources: [
      S("Diario de Yucatán — Detienen a “La Paloma”, presunta líder del Cártel de Colima", "https://www.yucatan.com.mx/mexico/2026/12/15/detienen-a-la-paloma-presunta-lider-del-cartel-de-colima-junto-con-dos-mujeres.html"),
      S("Tiempo — Detuvieron a “La Paloma”, presunta líder de Los Mezcales, en Edomex", "https://www.tiempo.com.mx/nacional/detuvieron-a-la-paloma-presunta-lider-de-los-mezcales-en-edomex/"),
      S("UnoTV — Cae sucesora de “La Vaca” con mujeres líderes del Cártel de Colima", "https://www.unotv.com/estados/colima/cae-sucesora-de-la-vaca-con-mujeres-lideres-del-cartel-de-colima/"),
      S("Diario de México — Detienen a “La Paloma”", "https://www.diariodemexico.com/mi-nacion/detienen-paloma-presunta-lider-cartel-colima"),
      S("N+ — Cae “El Abulón”, segundo al mando de Los Mezcales", "https://www.nmas.com.mx/seguridad/cae-en-oaxaca-carlos-miguel-n-alias-el-abulon-segundo-al-mando-de-los-mezcales/"),
      S("Grupo Animal — “El Abulón”, Los Mezcales y el CJNG", "https://grupoanimal.mx/seguridad/el-abulon-los-mezcales-segundo-mando-cjng"),
      S("El Universal — Queman autos en Colima tras captura de “La Vaca”", "https://www.eluniversal.com.mx/estados/videos-jornada-de-violencia-ahora-en-colima-queman-autos-tras-captura-del-capo-la-vaca/"),
      S("La Razón — Acción desata incendios en Colima", "https://www.razon.com.mx/estados/reportan-quema-vehiculos-colima-detencion-vaca-495036"),
    ],
  },
  // ───────────── ELECCIONES INTERMEDIAS ─────────────
  "2026-elecciones-intermedias-democratas-ganan-congreso": {
    facts: `## Lo que dejaron las urnas

[HECHO] Se emitieron más de 124 millones de votos, récord para una elección intermedia; el anterior, de casi 119 millones, era de 2018, según el Election Lab de la Universidad de Florida citado por NBC y AP.

[HECHO] En el Senado, los demócratas arrebataron escaños en estados donde los republicanos dominaban, entre ellos Texas, donde James Talarico derrotó al fiscal general estatal Ken Paxton, informaron AP (vía WSB-TV) y NBC.

[HECHO] Hakeem Jeffries quedó en posición de convertirse en presidente de la Cámara de Representantes cuando el nuevo Congreso se instale, el 3 de enero de 2027, de acuerdo con AP y NBC.

[HECHO] Trump anunció que usará su poder de veto contra la legislación impulsada por los demócratas, recogieron AP y Fox19.`,
    sources: [
      S("NBC Washington — Day after the 2026 midterms: live updates", "https://www.nbcwashington.com/elections/election-day-after-2026-midterms-congress-results-live-updates/4177248/"),
      S("AP vía WPXI — Election 2026: Democrats capture both chambers", "https://www.wpxi.com/news/trending/election-2026-democrats-capture-both-houses-congress/5ILOWTVABVDPZFYP7VBBCX4EWE/?outputType=amp", "agencia"),
      S("Fox19 — Midterm election results: three things to know", "https://www.fox19.com/2026/11/04/midterm-election-results-three-things-know/?outputType=amp"),
      S("Washington Examiner — Takeaways from the 2026 midterm elections", "https://www.washingtonexaminer.com/news/campaigns/4791815/takeaways-2026-midterm-elections/"),
    ],
  },
  // ───────────── CHINA ─────────────
  "china-superavit-comercial-record-noviembre-2026": {
    facts: `## Hacia un récord anual

[HECHO] En 2025 China registró un superávit comercial récord de alrededor de 1.19 billones de dólares; con el acumulado de enero a noviembre de 2026 (1.16 billones), el país va camino de superarlo, según AP y el Journal of Commerce (AJOT).

[HECHO] Parte del impulso exportador vino de la demanda de productos ligados a la inteligencia artificial, señalaron China Global South y Club of Mozambique.`,
    analysis: `[ANÁLISIS] Un superávit de esta magnitud significa que China vende al mundo mucho más de lo que compra. Para sus socios es una fuente de tensión comercial, y Estados Unidos presiona a terceros países, México incluido, para que no sirvan de puerta de entrada a productos chinos.

[ANÁLISIS] El salto de las importaciones (41.8%) matiza la lectura: China también compró más, en parte materias primas. Si esa tendencia se sostiene, podría aliviar algo la presión comercial en 2027.`,
    sources: [
      S("AJOT — China's $1.16 trillion trade surplus raises stakes", "https://www.ajot.com/news/chinas-1.16-trillion-trade-surplus-raises-stakes-for-xi-trump-summit"),
      S("China Global South — China's trade surplus hits record $1.16 trillion", "https://chinaglobalsouth.com/2026/12/07/china-trade-surplus-record-1-16-trillion-2026/"),
      S("Club of Mozambique — China's trade surplus hits record as AI demand powers exports", "https://clubofmozambique.com/news/chinas-trade-surplus-hits-record-1-16-trillion-as-ai-demand-powers-exports/"),
      S("The Edge Malaysia — China trade data, 8 dic 2026", "https://theedgemalaysia.com/node/828857"),
    ],
  },
  // ───────────── T-MEC ─────────────
  "2026-revision-t-mec-sin-extension-revisiones-anuales": {
    facts: `## Qué pasó en la reunión

[HECHO] La revisión se realizó de forma virtual el 1 de julio entre el secretario de Economía, Marcelo Ebrard; el representante comercial de EE. UU., Jamieson Greer, y el ministro canadiense Dominic LeBlanc, según El Universal y N+.

[HECHO] Greer declaró ese día que Estados Unidos no aceptaba renovar el tratado "en su forma actual". Como el acuerdo no se extendió, se activó el mecanismo de revisiones anuales previsto en el propio texto, explicaron el despacho White & Case y el Instituto Internacional para el Desarrollo Sostenible (IISD).

[HECHO] México y Canadá estaban a favor de prorrogar el acuerdo, de acuerdo con el IISD y Prensa Latina.

[DECLARACIÓN: Marcelo Ebrard, secretario de Economía] Dijo que la decisión no lo sorprendió, que no debe leerse como una salida de Estados Unidos del tratado y que el T-MEC "va a seguir", según Bloomberg Línea y Publimetro.`,
    sources: [
      S("IISD — EE. UU. no acepta renovar el T-MEC en la primera revisión conjunta", "https://www.iisd.org/itn/es/2026/09/09/estados-unidos-no-acepta-renovar-el-t-mec-en-la-primera-revision-conjunta-lo-que-activa-revisiones-anuales/", "academica"),
      S("White & Case — USMCA 2026 joint review: US declines to extend", "https://www.whitecase.com/insight-alert/usmca-2026-joint-review-united-states-declines-extend-agreement-triggering-annual"),
      S("El Universal — Reunión Ebrard, Greer y LeBlanc será virtual", "https://www.eluniversal.com.mx/cartera/reunion-entre-ebrard-greer-y-leblanc-para-revisar-el-t-mec-sera-virtual-se-realizara-el-1-de-julio/"),
      S("N+ — Ebrard da detalles de la reunión por el T-MEC", "https://www.nmas.com.mx/economia/ebrard-da-detalles-de-reunion-con-eua-y-canada-por-t-mec-esto-pasara-con-el-tratado/"),
      S("Bloomberg Línea — Ebrard dice que no sorprende negativa de EE. UU.", "https://www.bloomberglinea.com/latinoamerica/mexico/ebrard-dice-que-no-sorprende-negativa-de-eeuu-a-renovar-t-mec-y-minimiza-incertidumbre/"),
      S("Publimetro — T-MEC sigue vivo: Ebrard descarta ruptura", "https://www.publimetro.com.mx/noticias/2026/07/01/t-mec-sigue-vivo-ebrard-descarta-ruptura-y-confirma-revision-anual/"),
      S("Prensa Latina — México, EE. UU. y Canadá harán revisiones anuales del T-MEC", "https://www.prensa-latina.cu/2026/07/01/mexico-eeuu-y-canada-haran-revisiones-anuales-del-t-mec/", "agencia"),
    ],
  },
  // ───────────── REMESAS ─────────────
  "remesas-octubre-2026-superan-6-mil-millones": {
    facts: `## En perspectiva

[HECHO] El acumulado de enero a octubre (53,255 millones de dólares) supera en 1,361 millones al del mismo periodo de 2025, según Grupo Animal y Expansión.

[HECHO] El repunte contrasta con 2025: en octubre de ese año las remesas habían caído por séptimo mes consecutivo, de acuerdo con El Financiero y la agencia Reuters (vía La Nación).`,
    analysis: `[ANÁLISIS] Tres factores explican el comportamiento de las remesas: el empleo de los migrantes mexicanos en Estados Unidos, el clima migratorio —las deportaciones y el temor a ellas reducen los envíos— y el tipo de cambio. La recuperación de 2026 sugiere que el mercado laboral estadounidense siguió absorbiendo trabajadores mexicanos pese al endurecimiento migratorio.

[ANÁLISIS] Para millones de familias, en especial en zonas rurales, las remesas son el ingreso que permite cubrir alimentos, salud y educación; su comportamiento en 2027 dependerá de la política migratoria de Washington y de la economía de EE. UU. ante las alzas de tasas de la Fed.`,
    sources: [
      S("Expansión — Remesas de octubre 2026 crecen", "https://expansion.mx/economia/2026/12/01/remesas-octubre-2026-banxico-crecen"),
      S("El Financiero — Cuánto cayó el envío de remesas en octubre de 2025", "https://www.elfinanciero.com.mx/economia/2025/12/01/cuanto-cayo-el-envio-de-remesas-a-mexico-en-octubre-reporte-banxico/"),
      S("Reuters vía La Nación — Remesas a México caen en octubre por séptimo mes", "https://www.lanacion.com.ar/agencias/actualiza-remesas-a-mexico-caen-en-octubre-por-septimo-mes-consecutivo-nid01122025/", "agencia"),
    ],
  },
  // ───────────── EMPLEO IMSS ─────────────
  "imss-empleo-formal-record-noviembre-2026": {
    facts: `## Los detalles

[HECHO] Los 158,564 puestos de noviembre equivalen a un aumento mensual de 0.7% y contrastan con los 48,595 creados en noviembre de 2025, según el IMSS y N+.

[HECHO] El salario base de cotización promedio llegó a 666.8 pesos diarios, el más alto para un mes de noviembre, con un aumento nominal de 41.9 pesos respecto de un año antes, informaron el IMSS y el Diario de Yucatán.

[HECHO] En cambio, los registros patronales bajaron a 1,007,443, 1,444 menos que en octubre, y suman 29 meses consecutivos de caída anual, de acuerdo con El CEO y Líder Empresarial. Un registro patronal no equivale a una empresa: una misma compañía puede tener varios.`,
    analysis: `[ANÁLISIS] El contraste es notable: hay más empleos formales, pero menos registros de empleadores. Una lectura es que las empresas grandes contratan mientras pequeños patrones desaparecen o pasan a la informalidad; otra, que parte del crecimiento proviene de la incorporación al IMSS de personas que trabajan en plataformas digitales, obligatoria desde 2025. Distinguir ambos efectos será clave para evaluar la fortaleza real del mercado laboral.`,
    sources: [
      S("IMSS — Reporte de empleo, noviembre 2026 (PDF)", "https://www.imss.gob.mx/sites/all/statics/i2f_news/Empleo%20Noviembre%202026.pdf", "oficial"),
      S("Diario de Yucatán — IMSS reporta récord de empleo formal", "https://www.yucatan.com.mx/economia-2/2026/12/08/imss-reporta-record-de-empleo-formal-en-mexico-con-23-25-millones-de-puestos-de-trabajo.html"),
      S("El CEO — Empleadores en el IMSS caen; 29 meses a la baja", "https://elceo.com/economia/empleadores-imss-caen-2-77-noviembre-29-meses-a-la-baja/"),
      S("Líder Empresarial — Hay más empleos pero menos patrones", "https://www.liderempresarial.com/hay-mas-empleos-pero-menos-patrones-el-contraste-del-mercado-laboral-en-mexico-durante-2026/"),
    ],
  },
  // ───────────── INFLACIÓN ─────────────
  "inflacion-noviembre-2026-388-cuarto-mes-al-alza": {
    facts: `## Qué la empujó

[HECHO] La inflación general pasó de 3.75% en octubre a 3.88% en noviembre. El impulso no vino de la subyacente, que bajó de 3.80% a 3.65%, sino de la no subyacente —los precios más volátiles—, que subió de 3.59% a 4.65%, según México ¿Cómo Vamos? y El Contribuyente.

[HECHO] Entre los genéricos con mayor incidencia al alza el INEGI reportó la electricidad, el jitomate, el tomate verde, el huevo, el pollo y el gas LP, de acuerdo con Periódico Correo y SDP Noticias.`,
    analysis: `[ANÁLISIS] El alza de la electricidad en noviembre es en buena parte estacional: en varias ciudades del país terminan los subsidios de verano a las tarifas eléctricas. Lo que preocupa más es el componente de alimentos, que pega directamente a los hogares de menores ingresos.

[ANÁLISIS] Que la subyacente baje es una buena noticia para Banxico, porque indica que la presión de fondo cede; pero una inflación general cercana a 4% deja poco espacio para recortar tasas mientras la Fed sigue subiendo las suyas.`,
    sources: [
      S("México ¿Cómo Vamos? — Publicación sobre inflación, noviembre 2026 (PDF)", "https://mexicocomovamos.mx/wp-content/uploads/2026/12/20261209_PublicacionMCV_inflacion_Nov26.docx-1.pdf", "academica"),
      S("SDP Noticias — Inflación sube a 3.88% por alza en jitomate, tomate y huevo", "https://www.sdpnoticias.com/mexico/inflacion-en-mexico-sube-a-388-por-alza-en-jitomate-tomate-y-huevo/"),
      S("La República — Inflación mexicana alcanzó 3.88% en noviembre", "https://www.larepublica.co/globoeconomia/inflacion-mexicana-alcanzo-3-88-en-noviembre-por-servicios-frutas-y-verduras-4543287"),
    ],
  },
  // ───────────── IMSS-BIENESTAR ─────────────
  "congreso-aprueba-ley-imss-bienestar": {
    facts: `## Qué establece la ley

[HECHO] La ley da al IMSS-Bienestar un marco jurídico propio como organismo público descentralizado y crea un consejo de coordinación de los servicios de salud que encabezará la persona titular del Ejecutivo federal, según Telesur y Grupo Animal.

[HECHO] El organismo fijará cada año los montos que deberán aportar las entidades federativas adheridas. Legisladores de oposición advirtieron que la ley no detalla una fórmula de cálculo, informaron Crónica y Grupo Animal.

[HECHO] En el Senado la votación fue de 76 votos a favor y más de 30 en contra; UnoTV registró 36 y Telesur 37. La minuta pasó al Ejecutivo para su publicación.

[DECLARACIÓN: senadores de PAN y PRI] Sostuvieron que el problema del sistema de salud no es la falta de una ley, sino de medicamentos, especialistas y presupuesto, según UnoTV y Crónica.`,
    analysis: `[ANÁLISIS] La ley consolida la centralización del sistema de salud para población sin seguridad social que comenzó con la desaparición del Insabi. Su éxito dependerá de dos variables que la norma no resuelve por sí sola: el abasto de medicamentos y la llegada puntual de recursos estatales y federales.`,
    sources: [
      S("Telesur — Senado aprueba ley del IMSS-Bienestar", "https://www.telesurtv.net/mexico-ley-del-imss-bienestar-atencion-medica-gratuita/"),
      S("Grupo Animal — Congreso formaliza funcionamiento de IMSS-Bienestar", "https://grupoanimal.mx/politica/congreso-formaliza-funcionamiento-imss-bienestar-senado"),
      S("Grupo Animal — Morena y aliados aprueban ley que centraliza la atención de la salud", "https://grupoanimal.mx/politica/morena-aliados-aprueban-ley-imss-bienestar-centraliza-atencion-salud"),
      S("Crónica — Aprueba Senado IMSS-Bienestar; “otro experimento”: oposición", "https://www.cronica.com.mx/nacional/2026/12/08/aprueba-senado-imss-bienestar-otro-experimento-de-la-4t-oposicion/"),
      S("N+ — Senado aprueba la Ley para el IMSS-Bienestar", "https://www.nmas.com.mx/politica/senado-aprueba-la-ley-para-el-imss-bienestar-que-garantiza-gratuidad-de-servicios/"),
    ],
  },
  // ───────────── SEGUROS MÉDICOS ─────────────
  "reforma-seguros-gastos-medicos-aprobada-congreso": {
    facts: `## Qué cambia para los asegurados

[HECHO] La reforma modifica cinco leyes, entre ellas la Ley de Instituciones de Seguros y de Fianzas, la Ley sobre el Contrato de Seguro y la Ley Federal de Protección al Consumidor, según Chilango e IDC Online.

[HECHO] Las aseguradoras deberán explicar cómo calculan y modifican las primas y avisar los cambios en sus redes de hospitales; además, tendrán que ofrecer pólizas individuales a personas mayores de 60 años, de acuerdo con Chilango, Crónica y Por Esto.

[HECHO] La reforma busca que las aseguradoras no puedan sustituir ni condicionar las decisiones clínicas de los médicos tratantes, y que los hospitales privados publiquen precios y paquetes, informaron Chilango y Tiempo.

[DECLARACIÓN: Luisa María Alcalde, consejera jurídica de la Presidencia] Afirmó que la ley no impone costos adicionales a las aseguradoras, por lo que no tendría por qué subir los precios, según Expansión y Crónica.

[HECHO] La Asociación Mexicana de Instituciones de Seguros (AMIS) advirtió que los cambios afectarán el esquema actual de redes y convenios con hospitales, recogieron Expansión y El Siglo de Torreón.`,
    analysis: `[ANÁLISIS] Para el asegurado, los cambios de mayor alcance son la transparencia en las primas —hasta ahora los aumentos anuales eran difíciles de explicar— y la obligación de ofrecer pólizas a mayores de 60, un grupo que con frecuencia quedaba fuera. Que eso se traduzca en pólizas más baratas no está garantizado: dependerá de cómo las compañías ajusten sus productos.`,
    sources: [
      S("Chilango — Estas son las 5 leyes que cambiarán tus derechos", "https://www.chilango.com/noticias/seguros-gastos-medicos-mayores-reforma-cinco-leyes-derechos/"),
      S("IDC Online — Congreso aprueba reforma a seguros y la envía al Ejecutivo", "https://idconline.mx/corporativo/2026/12/11/reforma-a-seguros-de-gastos-medicos-mayores-congreso-la-aprueba-y-envia-al-ejecutivo"),
      S("Crónica — Reforma a seguros médicos busca frenar abusos", "https://www.cronica.com.mx/nacional/2026/12/14/reforma-a-seguros-medicos-busca-frenar-abusos-y-ampliar-derechos-de-usuarios/"),
      S("Por Esto — Nuevos derechos de los asegurados", "https://www.poresto.com/mexico/2026/12/14/reforma-seguros-gastos-medicos-son-nuevos-derechos-asegurados-beneficios-mayores-anos.amp.html"),
      S("Tiempo — Reforma a seguros de gastos médicos: los 14 cambios", "https://www.tiempo.com.mx/local/reforma-a-seguros-de-gastos-medicos-estos-son-los-14-cambios/"),
      S("Expansión Política — Reforma a seguros de gastos médicos mayores", "https://politica.expansion.mx/presidencia/2026/12/14/reforma-seguros-gastos-medicos-mayores"),
      S("El Siglo de Torreón — Avanza freno a aseguradoras", "https://www.elsiglodetorreon.com.mx/noticia/2026/avanza-freno-a-aseguradoras.html"),
    ],
  },
  // ───────────── RENTAS CDMX ─────────────
  "cdmx-paquete-fiscal-2027-ley-rentas-justas": {
    facts: `## Qué dice la Ley de Rentas Justas

[HECHO] Además del tope a los aumentos ligado a la inflación, la ley crea un registro obligatorio de contratos de arrendamiento, que podrá hacerse en línea, y pone límites a las garantías y depósitos que se pueden exigir a los inquilinos, según UnoTV, Grupo Animal y Chilango.

[HECHO] La iniciativa contempla una defensoría para inquilinos y un observatorio de vivienda, de acuerdo con Grupo Animal y Crónica.

[HECHO] Antes de llegar al pleno, el dictamen fue aprobado el 13 de diciembre en comisiones unidas del Congreso capitalino, informaron Publimetro y Expansión.

[DECLARACIÓN: Clara Brugada, jefa de Gobierno] Rechazó que la ley congele precios o afecte la propiedad privada, según Grupo Animal y El Financiero.`,
    sources: [
      S("UnoTV — Ley de Rentas Justas: límites a aumentos, depósitos y contratos", "https://www.unotv.com/estados/ciudad-de-mexico/ley-rentas-justas-cdmx-limites-aumentos-depositos-contratos/"),
      S("Grupo Animal — Brugada presenta los 7 puntos de la Ley de Rentas Justas", "https://grupoanimal.mx/estados/ley-rentas-justas-cdmx-abusos-viviendas"),
      S("Chilango — Así se frenará el aumento de la renta en CDMX", "https://www.chilango.com/noticias/renta-en-cdmx-asi-se-frenara-el-aumento-y-obligara-a-que-no-supere-inflacion/"),
      S("Crónica — Qué propone la Ley de Rentas Justas", "https://www.cronica.com.mx/metropoli/2026/10/14/rentas-justas-en-cdmx-que-propone-la-nueva-ley-de-clara-brugada-para-inquilinos-y-arrendadores/"),
      S("Publimetro — Avanza Ley de Rentas Justas en CDMX", "https://www.publimetro.com.mx/noticias/2026/12/14/avanza-ley-de-rentas-justas-en-cdmx-que-cambiaria-y-cuando-entraria-en-vigor/"),
      S("Expansión Política — Ley de Rentas Justas en el Congreso", "https://politica.expansion.mx/cdmx/2026/12/13/ley-de-rentas-justas-cdmx-congreso"),
      S("El Financiero — Brugada presenta Ley de Rentas Justas", "https://www.elfinanciero.com.mx/cdmx/2026/04/22/clara-brugada-presenta-ley-de-rentas-justas-razonables-y-asequibles-en-la-cdmx-de-que-trata/"),
      S("Expansión Política — Advierten efectos contrarios de la Ley de Rentas Justas", "https://politica.expansion.mx/cdmx/2026/12/15/advierten-efectos-contrarios-a-ley-de-rentas-justas-cdmx"),
    ],
  },
  // ───────────── FED 9 DIC ─────────────
  "fed-sube-tasas-9-diciembre-segunda-alza-warsh": {
    facts: `## Qué anticipa la Fed

[HECHO] En sus nuevas proyecciones, la mediana de los integrantes del comité anticipa dos alzas adicionales en 2027, antes de recortes posteriores, según Greenleaf Trust, TheStreet y la cadena Sinclair (vía WJLA).

[HECHO] Central Banking describió la decisión como el retiro de una "segunda dosis" de estímulo monetario, tras la primera alza de septiembre.`,
    analysis: `[ANÁLISIS] El mensaje para los mercados es que el banco central prefiere arriesgar algo de crecimiento antes que permitir que la inflación —alimentada por el petróleo y los aranceles— se arraigue.

[ANÁLISIS] Para México, la señal de más alzas en 2027 mantiene atractivo el dólar frente al peso y estrecha el margen de Banxico: si recorta mientras la Fed sube, el diferencial de tasas que sostiene al peso se reduce.`,
    sources: [
      S("Greenleaf Trust — FOMC update: unanimous raise, two hikes signaled for 2027", "https://greenleaftrust.com/news/fomc-update-unanimous-raise-two-hikes-signaled-for-2027/"),
      S("TheStreet Pro — Fed delivers rate hike with more to come", "https://pro.thestreet.com/portfolio/fed-delivers-rate-hike-with-more-to-come"),
      S("WJLA — Fed raises rates, predicts additional increases despite pressure from Trump", "https://wjla.com/news/nation-world/gallery/fed-raises-rates-predicts-additional-increases-despite-pressure-to-lower-rates-by-trump-intrerest-kevin-warsh-federal-reserve-economy-borrowing-tariffs-central-bank?photo=1"),
    ],
  },
  // ───────────── SCHUMER / AOC ─────────────
  "schumer-se-retira-ocasio-cortez-senado-2028": {
    facts: `## Los detalles

[HECHO] Schumer hizo el anuncio en una conferencia de prensa en Nueva York. Ha encabezado a los demócratas del Senado durante casi una década, desde 2017, recordaron City & State e International Business Times.

[HECHO] Antes del anuncio, diversos análisis señalaban que Ocasio-Cortez sería una rival difícil para Schumer en una primaria demócrata, según Roll Call y City & State.

[HECHO] Con la decisión de Ocasio-Cortez, la contienda por la candidatura demócrata al Senado por Nueva York queda abierta; varios aspirantes evalúan entrar, informaron City & State y Sinclair (vía WJLA).`,
    analysis: `[ANÁLISIS] Schumer y Ocasio-Cortez representan dos alas del Partido Demócrata: el establishment negociador y la izquierda progresista con base juvenil. Su relevo en Nueva York será una de las primarias más seguidas de 2028.

[ANÁLISIS] Al optar por el Senado, Ocasio-Cortez despeja el campo de la candidatura presidencial demócrata para otras figuras y se asegura una plataforma nacional de largo plazo.`,
    sources: [
      S("City & State NY — Schumer to retire, setting off Senate scramble", "https://www.cityandstateny.com/politics/2026/12/schumer-retire-setting-senate-scramble/417592/"),
      S("Roll Call — Big decision looms for Ocasio-Cortez after Schumer's announcement", "https://rollcall.com/2026/12/07/alexandria-ocasio-cortez-schumer-senate-election"),
      S("IBTimes UK — Chuck Schumer won't seek re-election in 2028", "https://www.ibtimes.co.uk/chuck-schumer-leave-senate-2029-1837097"),
      S("WJLA — AOC's Senate bid the first big domino to fall", "https://wjla.com/news/nation-world/aocs-senate-bid-the-first-big-domino-to-fall-after-schumers-retirement-announcement"),
    ],
  },
  // ───────────── NDAA ─────────────
  "trump-amenaza-vetar-ndaa-limites-iran": {
    facts: `## El contexto

[DECLARACIÓN: Donald Trump, presidente de EE. UU.] Al ser preguntado si vetaría una ley con restricciones sobre Irán, respondió que creía que tendría que hacerlo, porque Estados Unidos podría pasar a la ofensiva "y terminarlo todo", según International Business Times y National Security Journal.

[HECHO] La ley de defensa ya había chocado con la guerra con Irán en julio, cuando los demócratas del Senado bloquearon su avance en protesta por el conflicto, informaron The Boston Globe, Al Jazeera y ABC News.

[HECHO] Senadores demócratas como Tammy Duckworth y Ron Wyden condicionaron o negaron su voto a una ley que, a su juicio, financia la guerra sin límites, según sus propios comunicados.

[EN DESARROLLO] Hay reportes contradictorios sobre si la versión final del proyecto conserva las restricciones sobre Irán: Bloomberg Government y The Defense Post hablan de límites que Trump rechaza, mientras The Defense News informó que fueron retiradas. Argus Global 360 actualizará cuando el texto final se vote.`,
    sources: [
      S("IBTimes UK — Trump threatens veto over defence bill's Iran restrictions", "https://www.ibtimes.co.uk/trump-warns-block-defence-bill-iran-restrictions-1838554"),
      S("National Security Journal — Trump asked if he'd veto the defense bill", "https://nationalsecurityjournal.org/donald-trump-cant-walk-this-back-asked-if-hed-veto-the-defense-bill-over-iran-limits-he-said-i-think-youd-have-to/"),
      S("The Boston Globe — Senate Democrats block defense bill over Iran war", "https://www.bostonglobe.com/2026/07/14/nation/senate-democrats-block-defense-bill-iran-war/"),
      S("Al Jazeera — US Senate Democrats block defence bill over Iran war", "https://aljazeera.com/news/2026/7/14/senate-democrats-block-defence-bill-over-iran-war-israel-provisions"),
      S("ABC News (AP) — Senate Democrats block $1 trillion defense bill", "https://abcnews.com/amp/US/wireStory/senate-democrats-block-1-trillion-defense-bill-protest-134762036", "agencia"),
      S("Sen. Tammy Duckworth — Comunicado sobre la NDAA", "https://www.duckworth.senate.gov/news/press-releases/duckworth-to-vote-no-on-ndaa-unless-her-amendment-to-end-trumps-illegal-war-is-included", "primaria"),
      S("Sen. Ron Wyden — Comunicado sobre la NDAA", "https://www.wyden.senate.gov/news/press-releases/wyden-votes-no-on-flawed-military-bill-to-fund-trumps-idiotic-war-in-iran-raise-gas-prices-and-threaten-americans-privacy", "primaria"),
      S("The Defense News — Defense bill faces veto threat as Iran restrictions are dropped", "https://www.thedefensenews.com/1141-Trillion-Defense-Bill-Faces-Trump-Veto-Threat-as-Iran-Restrictions-Are-Dropped/"),
    ],
  },
  // ───────────── KUWAIT ─────────────
  "iran-ataque-drones-base-ali-al-salem-kuwait": {
    facts: `## Lo que dijo cada parte

[HECHO] La Guardia Revolucionaria afirmó que su ataque con misiles y drones tuvo como blanco un centro de comunicaciones y control de drones estadounidenses en la base, según Al Jazeera, Dawn y DroneXL. Esa afirmación no ha sido verificada de forma independiente.

[HECHO] El ejército kuwaití informó que sus defensas aéreas estaban respondiendo a "drones hostiles", sin mencionar daños ni víctimas, de acuerdo con Arab News y The Tribune (India).

[DECLARACIÓN: Ministerio de Relaciones Exteriores de Kuwait] Condenó el ataque como una "peligrosa escalada", informaron el South China Morning Post y Arab News.`,
    analysis: `[ANÁLISIS] Kuwait aloja instalaciones militares estadounidenses desde la Guerra del Golfo de 1991 y ha intentado mantenerse al margen del conflicto. Ataques como este lo arrastran a una guerra que no eligió y elevan la presión sobre Washington para responder.`,
    sources: [
      S("Al Jazeera — Iran claims drone attack on Kuwaiti airbase", "https://aljazeera.com/news/2026/12/14/iran-claims-drone-attack-on-kuwaiti-airbase"),
      S("Dawn — Iran's Revolutionary Guards claim attack on Kuwait", "https://www.dawn.com/news/amp/2004910"),
      S("DroneXL — IRGC claims Kuwait Ali Al Salem drone command center", "https://dronexl.co/2026/12/14/irgc-claims-kuwait-ali-al-salem-drone-command-center/"),
      S("Arab News — Kuwait calls Iranian drone attack a dangerous escalation", "https://www.arabnews.pk/middle-east/kuwait-calls-iranian-drone-attack-dangerous-escalation-3009915"),
      S("The Tribune — Kuwait says air defences intercept Iranian drones", "https://www.tribuneindia.com/news/world/kuwait-says-air-defences-intercept-iranian-drones-as-irgc-claims-strikes-on-us-base/"),
      S("South China Morning Post — Kuwait condemns 'dangerous escalation'", "https://scmp.com/news/world/middle-east/article/3377976/kuwait-condemns-dangerous-escalation-after-iranian-drones-target-base-used-us"),
    ],
  },
  // ───────────── MADURO ─────────────
  "2026-captura-de-maduro-caracas": {
    facts: `## Los cargos y el juicio

[HECHO] La acusación de la fiscalía federal del Distrito Sur de Nueva York, revelada el mismo 3 de enero, incluye cuatro cargos contra Maduro: conspiración de narcoterrorismo, conspiración para importar cocaína y delitos de armas, según CBS News y la cadena Sinclair (vía WJLA).

[HECHO] Maduro fue recluido en el Centro Metropolitano de Detención de Brooklyn. El 5 de enero compareció ante el juez federal Alvin Hellerstein en Manhattan; él y Cilia Flores se declararon no culpables, informaron NBC News, CBS News y AP.

[DECLARACIÓN: Nicolás Maduro, ante el tribunal] Dijo que seguía siendo el presidente de Venezuela y se describió como "prisionero de guerra", según CBS News y Fox News.

## Quién gobierna Venezuela

[HECHO] El Tribunal Supremo de Justicia venezolano ordenó que la vicepresidenta Delcy Rodríguez asumiera como presidenta encargada, y así juramentó en Caracas, de acuerdo con NBC News y la radiotelevisión irlandesa RTÉ.`,
    analysis: `[ANÁLISIS] La operación sentó un precedente: Estados Unidos capturó por la fuerza a un jefe de Estado en funciones para juzgarlo en sus tribunales, como hizo con Manuel Antonio Noriega en Panamá en 1989. Para muchos gobiernos de la región, incluido el de México, el método vulnera el principio de no intervención aunque se cuestione la legitimidad de Maduro.

[ANÁLISIS] El juicio en Nueva York, cuyo calendario aún no está definido, puede durar años. Mientras tanto, la estabilidad de Venezuela depende del equilibrio entre el gobierno encargado, las Fuerzas Armadas y la presión de Washington.`,
    sources: [
      S("CBS News — Maduro arraigned in U.S. court; charges", "https://www.cbsnews.com/amp/live-updates/venezuela-trump-maduro-charges"),
      S("CBS News — Inside Maduro's defiant first courtroom appearance", "https://www.cbsnews.com/amp/news/nicolas-maduro-first-courtroom-appearance-cilia-flores"),
      S("NBC News — Maduro and his wife plead not guilty", "https://www.nbcnews.com/news/us-news/live-blog/maduro-venezuela-trump-court-live-updates-rcna252230"),
      S("NBC News — Trump says U.S. is 'in charge' of Venezuela", "https://www.nbcnews.com/news/us-news/live-blog/venezuela-maduro-trump-live-updates-rcna252101"),
      S("AP vía AOL — Key moments in the US case against Maduro", "https://www.aol.com/articles/key-moments-us-arrest-case-004720031.html", "agencia"),
      S("Fox News — Defiant Maduro declares he is a 'prisoner of war'", "https://www.foxnews.com/politics/maduro-appears-us-court-arraignment-questions-swirl-over-venezuelas-fate"),
      S("WJLA — Maduro pleads not guilty in historic narco-terrorism case", "https://wjla.com/news/nation-world/deposed-venezuelan-president-nicolas-maduro-faces-new-york-court-in-historic-narco-terrorism-case-after-surprise-united-states-trump-administration-military-capture-caracas-doj-indictment-drug-trafficking"),
      S("RTÉ — US-Venezuela: Maduro", "https://www.rte.ie/news/world/2026/0105/1551468-us-venezuela-maduro"),
      S("ABC7 — Maduro to appear in Manhattan federal court", "https://abc7.com/post/ousted-venezuelan-president-nicolas-maduro-appear-manhattan-federal-court-monday-arraignment-alleged-drug-charges/18351236/"),
    ],
  },
  // ───────────── GUERRA CON IRÁN ─────────────
  "2026-guerra-iran-muerte-de-jamenei-ormuz": {
    facts: `## El nuevo liderazgo iraní

[HECHO] Mojtaba Jamenei, hijo del líder asesinado, fue designado líder supremo el 9 de marzo. Resultó herido en los ataques iniciales y desde entonces casi no ha aparecido en público, según Outlook India, Euronews y Dawn.

## El bloqueo y el petróleo

[HECHO] Estados Unidos impuso un bloqueo naval a los puertos iraníes para frenar sus ventas de crudo, que se mantuvo incluso durante la tregua, informaron Dawn, News24 y la radiotelevisión irlandesa RTÉ.

[HECHO] La guerra llevó el precio del petróleo por encima de los 100 dólares por barril, según Dawn y News24.

[HECHO] En julio, Trump notificó al Congreso que se reanudaban las operaciones militares contra Irán y restableció el bloqueo naval, de acuerdo con Iran International y Semafor.`,
    sources: [
      S("Outlook India — Ceasefire collapses as Mojtaba Khamenei's absence fuels power struggle", "https://www.outlookindia.com/international/us-iran-ceasefire-collapses-as-mojtaba-khameneis-absence-fuels-tehran-power-struggle"),
      S("Euronews — Mojtaba Khamenei breaks silence", "https://www.euronews.com/2026/05/25/ayatollah-mojtaba-khamenei-breaks-silence-to-vow-no-us-military-bases-in-the-region"),
      S("Dawn — Mojtaba Khamenei defies US naval blockade", "https://www.dawn.com/news/1996407"),
      S("Dawn — Oil prices go haywire as Iran welcomes new supreme leader", "https://www.dawn.com/news/1980416"),
      S("News24 — Iran's supreme leader defies US blockade as oil prices soar", "https://www.news24.com/world/irans-supreme-leader-defies-us-blockade-as-oil-prices-soar-20260430-0776"),
      S("RTÉ — Iran-US war, 30 abr 2026", "https://www.rte.ie/news/middle-east/2026/0430/1571093-iran-us-war/"),
      S("Iran International — Trump reinstates blockade, 13 jul 2026", "https://www.iranintl.com/en/202607135429"),
      S("Semafor — Prospects of US rate hike rise as Iran conflict festers", "https://www.semafor.com/article/07/13/2026/prospects-of-us-rate-hike-rise-as-iran-conflict-festers"),
    ],
  },
  // ───────────── INAUGURACIÓN DEL MUNDIAL ─────────────
  "2026-mundial-inauguracion-mexico-sudafrica": {
    facts: `## El partido

[HECHO] Julián Quiñones abrió el marcador y Raúl Jiménez anotó el segundo gol, según Expansión, El Debate y TUDN.

[HECHO] Fue un encuentro áspero: Sudáfrica terminó con nueve jugadores por dos expulsiones, de acuerdo con The Objective y A24.

[HECHO] Fue la primera vez que México gana un partido inaugural de un Mundial; en 2010, en Johannesburgo, ambos equipos habían empatado 1-1, recordaron Diari de Tarragona y El Imparcial.`,
    sources: [
      S("El Debate — México cumple como anfitrión", "https://www.eldebate.com/deportes/mundial-futbol-2026/20260611/mexico-cumple-como-anfitriona-abre-mundial-comodo-triunfo-ante-sudafrica_427841.html"),
      S("TUDN — México se lleva el triunfo ante Sudáfrica", "https://www.tudn.com/mundial-2026/mexico-vs-sudafrica/mexico-vs-sudafrica-en-vivo-goles-resumen-resultado-del-mundial-2026"),
      S("The Objective — México-Sudáfrica, en directo", "https://theobjective.com/deportes/futbol/mundial/2026-06-11/mexico-sudafrica-partido-inaugural-directo-mundial-2026/directo/"),
      S("A24 — México-Sudáfrica, primer partido del Mundial", "https://www.a24.com/mexico-sudafrica-primer-partido-mundial-en-vivo"),
      S("Diari de Tarragona — México rompe la maldición en partidos inaugurales", "https://www.diaridetarragona.com/deportes/262757/mexico-rompe-maldicion-gana-primera-vez-partido-inaugural-mundial-2-0_amp.html"),
      S("El Imparcial — México vs. Sudáfrica: goles y resumen", "https://www.elimparcial.com/deporte/2026/06/11/mexico-vs-sudafrica-goles-resumen-y-mejores-momentos-del-juego-inaugural-del-mundial-2026/"),
    ],
  },
  // ───────────── RÉCORD DEL ORO ─────────────
  "2026-oro-y-plata-records-historicos-enero": {
    facts: `## Por qué subieron… y por qué se desplomaron

[HECHO] Los inversionistas buscaban refugio ante la preocupación por la devaluación de las monedas, la independencia de la Reserva Federal, las guerras comerciales y las tensiones geopolíticas, según Bloomberg (vía ThinkAdvisor) y Fortune.

[HECHO] Un día después del récord, el 30 de enero, Trump anunció que Kevin Warsh sería su candidato para presidir la Fed. Ese día el oro llegó a caer más de 10% y perforó los 5,000 dólares, y la plata se desplomó más de 26% en la sesión, la mayor caída intradía de su historia, informaron Kitco, The National y Bloomberg (vía ThinkAdvisor).

[HECHO] Analistas interpretaron la designación de Warsh como una señal de que la Fed mantendría su independencia, lo que restó atractivo a los metales como cobertura frente al riesgo político, según Fortune y Euronews.`,
    sources: [
      S("ThinkAdvisor (Bloomberg) — Gold and silver plunge as wild swings rock metals", "https://www.thinkadvisor.com/amp/2026/01/30/gold-and-silver-plunge-as-wild-swings-rock-metals-markets/"),
      S("Kitco — Price meltdowns in gold, silver after Trump's Fed chair pick", "https://www.kitco.com/news/article/2026-01-30/price-meltdowns-gold-silver-after-trumps-fed-chair-pick"),
      S("The National — Gold plummets on Trump's Fed chair nomination", "https://www.thenationalnews.com/business/markets/2026/01/30/gold-plummets-and-dollar-strengthens-on-trumps-fed-chair-nomination/"),
      S("Fortune — What happened to gold, silver and the dollar after Warsh", "https://fortune.com/2026/01/31/what-happened-gold-silver-dollar-markets-kevin-warsh-fed-reaction/"),
      S("Euronews — Where did the gold and silver plunge come from?", "https://euronews.com/business/2026/02/01/the-price-of-gold-and-silver-has-fallen-sharply-where-did-this-plunge-come-from"),
    ],
  },
  // ───────────── WARSH ─────────────
  "2026-kevin-warsh-presidente-fed-alzas": {
    facts: `## El camino a la presidencia de la Fed

[HECHO] Trump anunció la candidatura de Warsh el 30 de enero; la noticia provocó una caída histórica del oro y la plata y fortaleció al dólar, según Kitco y The National.

[HECHO] El 29 de abril, el Comité Bancario del Senado aprobó la nominación por 13 votos contra 11, en una votación partidista, informaron CBS News, PBS NewsHour y Al Jazeera.

[HECHO] Warsh sustituyó a Jerome Powell, cuyo periodo como presidente terminaba el 15 de mayo, de acuerdo con PBS NewsHour y Yahoo Finance.`,
    sources: [
      S("Kitco — Price meltdowns in gold, silver after Trump's Fed chair pick", "https://www.kitco.com/news/article/2026-01-30/price-meltdowns-gold-silver-after-trumps-fed-chair-pick"),
      S("The National — Gold plummets and dollar strengthens on Fed chair nomination", "https://www.thenationalnews.com/business/markets/2026/01/30/gold-plummets-and-dollar-strengthens-on-trumps-fed-chair-nomination/"),
      S("CBS News — Senate Banking Committee vote on Kevin Warsh", "https://www.cbsnews.com/news/senate-banking-committee-vote-kevin-warsh-federal-reserve/"),
      S("PBS NewsHour — Committee sends Warsh's nomination to full Senate", "https://www.pbs.org/newshour/amp/politics/watch-live-senate-banking-committee-votes-on-kevin-warshs-nomination-for-federal-reserve-chair"),
      S("Al Jazeera — Senate panel advances Warsh's nomination", "https://www.aljazeera.com/amp/economy/2026/4/29/senate-panel-advances-kevin-warshs-nomination-for-us-fed-chair"),
      S("PBS NewsHour — Senate confirms Warsh as Fed chairman following Powell", "https://www.pbs.org/newshour/politics/senate-confirms-trump-pick-warsh-as-chairman-of-the-federal-reserve-following-powell"),
      S("Yahoo Finance — Senate set to vote on Warsh's nomination", "https://finance.yahoo.com/economy/policy/article/senate-set-to-vote-on-kevin-warshs-nomination-to-federal-reserve-board-of-governors-ahead-of-fed-chair-vote-113716961.html"),
    ],
  },
  // ───────────── USTR 301 ─────────────
  "ustr-seccion-301-mexico-capacidad-manufacturera": {
    facts: `## Cómo se llegó aquí

[HECHO] La USTR abrió la investigación en marzo y la publicó en el Registro Federal de EE. UU. el 17 de marzo, como parte de indagatorias sobre "capacidad excesiva estructural" en varias economías, según la propia USTR y el Registro Federal.

[HECHO] Las consultas formales entre ambos gobiernos, celebradas el 22 de mayo de 2026, no resolvieron las preocupaciones de Washington, de acuerdo con la determinación de la USTR y el aviso publicado en el Registro Federal.

[HECHO] La Secretaría de Economía pidió formalmente que México fuera excluido de la investigación, al argumentar que no había bases legales ni de hecho para incluirlo, informaron Mexico Business News y Expansión.`,
    analysis: `[ANÁLISIS] La determinación llega en plena etapa de revisiones anuales del T-MEC, cuando Washington busca concesiones sobre reglas de origen y sobre la presencia de capital chino en la manufactura mexicana. Dejar abierta la puerta a aranceles sin aplicarlos todavía le da a EE. UU. una herramienta de presión en esas conversaciones.`,
    sources: [
      S("USTR — Determinations in Section 301 investigation of Mexico", "https://ustr.gov/about/policy-offices/press-office/press-releases/2026/december/ustr-makes-determinations-section-301-investigation-mexico-relating-structural-excess-capacity-and", "oficial"),
      S("Federal Register — Aviso de determinación (inspección pública)", "https://public-inspection.federalregister.gov/2026-25558.pdf", "oficial"),
      S("Federal Register — Inicio de la investigación, 17 mar 2026", "https://www.govinfo.gov/content/pkg/FR-2026-03-17/html/2026-05214.htm", "oficial"),
      S("USTR — Fact sheet: Section 301 investigations on structural excess capacity", "https://ustr.gov/about/policy-offices/press-office/fact-sheets/2026/march/fact-sheet-ustr-initiates-section-301-investigations-structural-excess-capacity-and-production", "oficial"),
      S("Mexico Business News — Mexico pushes back against excess capacity investigation", "https://mexicobusiness.news/trade-and-investment/news/mexico-pushes-back-against-excess-capacity-investigation"),
      S("Expansión — México cuestiona aranceles de EE. UU. por sobrecapacidad", "https://expansion.mx/economia/2026/08/12/mexico-cuestiona-aranceles-eu-sobrecapacidad"),
      S("Clark Hill — USTR issues Section 301 report on manufacturing overcapacity in Mexico", "https://www.clarkhill.com/news-events/news/ustr-section-301-mexico-tariffs/"),
    ],
  },
  // ───────────── G20 ─────────────
  "g20-declaracion-doral-sin-brasil-omite-ucrania-clima": {
    facts: `## La exclusión de Sudáfrica

[HECHO] Sudáfrica, que presidió el G20 en 2025, no fue acreditada para la cumbre ni para las reuniones preparatorias por decisión del gobierno de Trump, según Al Jazeera y Daily Maverick.

[HECHO] El presidente brasileño Luiz Inácio Lula da Silva usó la sesión plenaria inaugural para protestar por esa exclusión, informaron Latin Times y Daily Maverick.`,
    sources: [
      S("Al Jazeera — G20 Miami summit: who's attending, who's not", "https://aljazeera.com/news/2026/12/14/g20-miami-summit-whos-attending-whos-not-and-whats-on-the-agenda"),
      S("Daily Maverick — World leaders push back over SA's G20 exclusion", "https://www.dailymaverick.co.za/article/2026-12-15-world-leaders-push-back-against-trump-over-sas-g20-summit-exclusion.md"),
      S("Latin Times — Lula protests South Africa's G20 exclusion", "https://www.latintimes.com/lula-protests-south-africa-g20-exclusion-agoa-602764"),
      S("Brussels Signal — Trump redraws the G20's guest list and agenda", "https://brusselssignal.eu/2026/12/trump-redraws-the-g20s-guest-list-and-agenda-at-his-own-resorts/"),
    ],
  },
  // ───────────── TREGUAS ─────────────
  "rusia-anuncia-tres-treguas-navidenas-ucrania": {
    facts: `## Los términos

[HECHO] El Ministerio de Defensa ruso precisó que durante las pausas suspenderá los ataques de artillería, misiles, aviación y drones en toda Ucrania, según AP (vía Anchorage Daily News) y el South China Morning Post.

[DECLARACIÓN: Volodímir Zelensky, presidente de Ucrania] Advirtió a los socios de Ucrania que no deben dar la bienvenida a Rusia en el escenario internacional mientras siga atacando la red eléctrica ucraniana en pleno invierno, de acuerdo con AP y el South China Morning Post.`,
    sources: [
      S("AP vía Anchorage Daily News — Russia announces 3 holiday ceasefires in Ukraine", "https://www.adn.com/nation-world/2026/12/14/russia-announces-3-holiday-ceasefires-in-ukraine-warning-it-will-respond-if-kyiv-continues-fighting/", "agencia"),
      S("South China Morning Post — Russia announces 3 holiday ceasefires", "https://scmp.com/news/world/russia-central-asia/article/3378061/russia-announces-3-holiday-ceasefires-ukraine-warns-it-will-respond-if-kyiv-fights"),
      S("Al Jazeera — Russia agrees additional holiday pause", "https://www.aljazeera.com/news/2026/12/14/russia-agrees-additional-holiday-pause-in-hostilities-against-ukraine"),
      S("Kyiv Independent — Russia confirms ceasefire for Christmas, New Year holidays", "https://kyivindependent.com/russia-confirms-ceasefire-for-christmas-new-year-holidays/"),
    ],
  },
  // ───────────── BANCO DE JAPÓN ─────────────
  "banco-de-japon-alza-tasas-viernes-1-5": {
    facts: `## El consenso

[HECHO] Los 70 economistas consultados por Reuters entre el 1 y el 9 de diciembre prevén el alza de 25 puntos base a 1.5%, según investingLive y FXStreet.

[HECHO] La mayoría de esos analistas espera además otra alza, a 1.75%, antes de que termine marzo de 2027, de acuerdo con los mismos reportes.`,
    sources: [
      S("investingLive — All 70 economists expect a BOJ hike this month", "https://investinglive.com/central-banks/all-70-economists-expect-a-boj-hike-this-month-but-dovish-board-picks-could-slow-2027"),
      S("FXStreet — BoJ to raise rates by a quarter point in December: Reuters poll", "https://www.fxstreet.com/news/boj-to-raise-rates-by-a-quarter-point-in-december-reuters-poll-202612092334"),
      S("BusinessToday — BoJ expected to raise rates to 1.5%, signal more hikes", "https://www.businesstoday.com.my/2026/12/15/boj-expected-to-raise-rates-to-1-5-signal-more-hikes-ahead/"),
    ],
  },
  // ───────────── ORO ─────────────
  "oro-retrocede-dolar-firme-apuestas-alzas-fed": {
    facts: `## De dónde viene la caída

[HECHO] El oro alcanzó su máximo histórico el 29 de enero de 2026, con 5,591.61 dólares por onza en la jornada, según Kitco y Semafor. Al día siguiente, el anuncio de Kevin Warsh como candidato a presidir la Reserva Federal provocó una caída de más de 10% en la sesión, informaron Kitco y The National.

[HECHO] A mediados de noviembre, el metal tocó su nivel más bajo en 14 meses, presionado por un dólar firme y la expectativa de que la Fed subiera tasas en diciembre, según Kitco, Khaleej Times y 24/7 Wall St.

[HECHO] Esa alza llegó el 9 de diciembre: la Fed llevó su tasa al rango de 4.00% a 4.25%. Seis días después, el índice de precios al productor de noviembre mostró que el componente subyacente subió 0.4% mensual, el doble de lo previsto, según investingLive y ConnectCRE.

[GRÁFICA: Oro en 2026 (US$ por onza) | Récord 29 ene=5591.61,16 dic=3640 | Kitco y Semafor (récord); USAGOLD y Aktualita (16 dic) | US$]`,
    analysis: `## Qué viene

[ANÁLISIS] Del récord de enero a la cotización del 16 de diciembre, el oro ha perdido cerca de 35%. La tendencia del año la marcan las tasas reales: mientras la Fed de Warsh priorice la inflación, el costo de oportunidad de tener un activo sin rendimiento seguirá alto.

[ANÁLISIS] Los catalizadores inmediatos son el Banco de Japón, que decide el viernes 18, y los datos de inflación de EE. UU. de inicios de 2027. Un yen más fuerte debilitaría al dólar y aliviaría la presión; datos de inflación persistentes la reforzarían.`,
    patch: {
      consequences: "Si los mercados consolidan la idea de más alzas de la Fed en 2027, la presión sobre el metal podría continuar; una moderación de la inflación subyacente o un dólar más débil cambiarían ese escenario.",
    },
    sources: [
      S("Kitco — Gold nears $5,600; silver blazes past $120", "https://www.kitco.com/news/off-the-wire/2026-01-29/gold-nears-5600-safe-haven-rush-intensifies-silver-blazes-past-120"),
      S("Semafor — Gold, silver, copper hit record highs", "https://www.semafor.com/article/01/29/2026/gold-silver-copper-hit-record-highs-amid-geopolitical-uncertainty"),
      S("Kitco — Price meltdowns in gold, silver after Trump's Fed chair pick", "https://www.kitco.com/news/article/2026-01-30/price-meltdowns-gold-silver-after-trumps-fed-chair-pick"),
      S("The National — Gold plummets on Fed chair nomination", "https://www.thenationalnews.com/business/markets/2026/01/30/gold-plummets-and-dollar-strengthens-on-trumps-fed-chair-nomination/"),
      S("Kitco — Gold hits over one-year low on resilient dollar", "https://www.kitco.com/news/off-the-wire/2026-11-16/gold-hits-over-one-year-low-resilient-dollar-hawkish-fed-bets-build"),
      S("Khaleej Times — Gold languishes at 14-month low", "https://www.khaleejtimes.com/strong-dollar-tighter-fed-policy-bets-leave-gold-to-languish-at-14-month-low"),
      S("24/7 Wall St — Gold is at a 14-month low as traders bet on more Fed hikes", "https://247wallst.com/investing/2026/11/18/gold-is-at-a-14-month-low-as-traders-bet-on-more-fed-hikes/"),
      S("investingLive — US November PPI 5.7% vs 5.9% expected", "https://investinglive.com/news/us-november-ppi-vs-5-9-expected/"),
      S("ConnectCRE — PPI posts drop in November 2026", "https://www.connectcre.com/stories/ppi-posts-drop-in-november-2026-annual-increase-below-expectations/"),
    ],
  },
  // ───────────── PLATA ─────────────
  "plata-cotiza-cerca-42-dolares-lejos-de-record": {
    facts: `## El año de la plata

[HECHO] El 29 de enero la plata superó por primera vez los 120 dólares por onza, con un máximo de 120.45 en la jornada, según Kitco y Semafor. Al día siguiente se desplomó más de 26% en una sola sesión, la mayor caída intradía de su historia, de acuerdo con Kitco y The National.

## México, primer productor del mundo

[HECHO] México siguió siendo en 2025 el mayor productor de plata del mundo, con 172.9 millones de onzas, cerca de una quinta parte de la oferta minera global, según la Encuesta Mundial de la Plata 2026 del Silver Institute citada por Milenio y CarbonCredits.

[HECHO] Aun así, la producción mexicana cayó 5% en 2025, su tercer año consecutivo a la baja, mientras Perú, el segundo productor, creció 7% hasta 130.6 millones de onzas, según las mismas fuentes.

[HECHO] El mercado mundial de plata registró en 2025 un déficit (más demanda que oferta) de 40.3 millones de onzas, y el Silver Institute prevé que se amplíe a 46.3 millones en 2026, informaron Mexico Business News y FXStreet.

[GRÁFICA: Producción de plata 2025 (millones de onzas) | México=172.9,Perú=130.6 | Silver Institute, Encuesta Mundial de la Plata 2026 | Moz]`,
    analysis: `## Qué significa para México

[ANÁLISIS] El déficit estructural y la demanda industrial dan soporte a la plata a mediano plazo, pero en el corto plazo pesa más el entorno de tasas: con la Fed en modo de alzas, el metal cotiza a casi un tercio de su récord de enero.

[ANÁLISIS] Para México, el doble golpe es precio bajo y producción a la baja. Cada dólar menos por onza, multiplicado por cerca de 173 millones de onzas al año, representa del orden de 170 millones de dólares menos de valor de producción.`,
    sources: [
      S("Kitco — Gold nears $5,600; silver blazes past $120", "https://www.kitco.com/news/off-the-wire/2026-01-29/gold-nears-5600-safe-haven-rush-intensifies-silver-blazes-past-120"),
      S("Semafor — Gold, silver, copper hit record highs", "https://www.semafor.com/article/01/29/2026/gold-silver-copper-hit-record-highs-amid-geopolitical-uncertainty"),
      S("Kitco — Price meltdowns in gold, silver after Trump's Fed chair pick", "https://www.kitco.com/news/article/2026-01-30/price-meltdowns-gold-silver-after-trumps-fed-chair-pick"),
      S("The National — Gold plummets on Fed chair nomination", "https://www.thenationalnews.com/business/markets/2026/01/30/gold-plummets-and-dollar-strengthens-on-trumps-fed-chair-nomination/"),
      S("Milenio — México mantiene liderazgo mundial en plata pese a tres años a la baja", "https://www.milenio.com/negocios/mexico-lidera-produccion-plata-pese-anos-baja"),
      S("CarbonCredits — Mexico produces one fifth of the world's silver", "https://carboncredits.com/mexico-produces-one-fifth-of-the-worlds-silver-why-the-country-still-matters-to-the-next-supply-cycle-sm/"),
      S("Mexico Business News — Silver heads for sixth deficit year", "https://mexicobusiness.news/mining/news/silver-heads-sixth-deficit-year-liquidity-risk-persists"),
      S("FXStreet — Ranked: the world's top silver producers", "https://www.fxstreet.com/news/ranked-the-worlds-top-silver-producers-202606170857"),
    ],
  },
  // ───────────── EXPLICADOR ─────────────
  "explicador-precio-oro-plata-por-gramo-en-pesos": {
    facts: `## Un caso mexicano: el Centenario

[HECHO] El Centenario, la moneda de oro más conocida de México, pesa 41.67 gramos y está acuñada en oro de ley .900 (90% oro y 10% cobre); contiene 37.5 gramos de oro puro, equivalentes a 1.2057 onzas troy, según BBVA México, la enciclopedia numismática Numista y APMEX.

[HECHO] Banxico no vende las monedas directamente al público: se comercializan a través de distribuidores autorizados, en su mayoría bancos, cuyos precios de compra y venta difieren, de acuerdo con BBVA México y Bloomberg Línea.

## Cómo calcular el valor del oro que contiene

1. Calcule el precio del gramo de oro en pesos con la fórmula anterior.

2. Multiplíquelo por 37.5, los gramos de oro puro del Centenario.

[ANÁLISIS] Con el mismo ejemplo ilustrativo (oro a 3,600 dólares y dólar a 20 pesos, es decir, unos 2,315 pesos por gramo), el oro contenido en un Centenario valdría alrededor de 86,800 pesos. El precio de venta en ventanilla suele ser mayor y el de compra, menor: esa diferencia es el margen del distribuidor.`,
    analysis: `## Errores frecuentes

[ANÁLISIS] **Confundir onza troy con onza común.** La onza común (avoirdupois) pesa 28.35 gramos; usarla en lugar de la troy (31.10 gramos) infla el precio por gramo en cerca de 10%.

[ANÁLISIS] **Olvidar la ley del metal.** Una pieza de 14 quilates tiene 58.3% de oro; el valor del metal contenido debe calcularse sobre esa proporción, no sobre el peso total.

[ANÁLISIS] **Usar un tipo de cambio que no es el suyo.** El tipo de cambio FIX de Banxico es una referencia; bancos y casas de cambio aplican el suyo.`,
    sources: [
      S("BBVA México — Familia del Centenario", "https://www.bbva.mx/empresas/productos/inversiones/monedas-de-oro-y-plata/familia-del-centenario.html"),
      S("Numista — 50 pesos (Centenario)", "https://en.numista.com/catalogue/pieces15038.html", "datos"),
      S("APMEX — Why is the gold 50 peso called a Centenario coin?", "https://learn.apmex.com/answers/why-is-the-gold-50-peso-called-a-centenario-coin/"),
      S("Bloomberg Línea — ¿Cuánto cuesta un centenario de oro en México?", "https://www.bloomberglinea.com/latinoamerica/mexico/cuanto-cuesta-un-centenario-de-oro-en-mexico/"),
    ],
  },
  // ───────────── BANXICO ─────────────
  "banxico-decide-tasa-17-diciembre-consenso-pausa": {
    facts: `## Cómo llegó Banxico hasta aquí

[HECHO] La decisión de noviembre, que llevó la tasa a 6.25%, tomó por sorpresa a parte del mercado, según Milenio y Expansión. La Reserva Federal, en sentido contrario, subió su tasa el 9 de diciembre al rango de 4.00% a 4.25%, su segunda alza del año, de acuerdo con Super Channel 12 y WorldAttention.

[GRÁFICA: Tasas de referencia (%) | Banxico=6.25,Fed (tope del rango)=4.25 | Banco de México y Reserva Federal; corte al 16 dic 2026 | %]`,
    analysis: `## Qué está en juego

[ANÁLISIS] El diferencial entre la tasa de Banxico (6.25%) y el tope del rango de la Fed (4.25%) es de 2 puntos porcentuales. Es el colchón que paga a los inversionistas por tener pesos en lugar de dólares; cada recorte de Banxico o alza de la Fed lo adelgaza.

[ANÁLISIS] Por eso el mensaje importa tanto como la decisión. Una pausa con lenguaje que deje la puerta abierta a recortes en 2027 sería leída de forma distinta a una pausa que anuncie el fin del ciclo de bajas.

[ANÁLISIS] Para las familias, una pausa significa que las tasas de crédito no bajarán en el corto plazo y que los Cetes seguirán ofreciendo rendimientos por encima de la inflación.`,
    sources: [
      S("Super Channel 12 — EU sube la tasa a 4.25% mientras Banxico la recortó a 6.25%", "https://superchannel12.com/nacional/eu-sube-la-tasa-de-interes-a-4-25-mientras-que-banxico-la-recorto-a-6-25-como-712761"),
      S("WorldAttention — Fed December 2026 decision and gold", "https://worldattention.com/stories/federal-reserve-december-2026-interest-rate-decision-and-gold-market-reaction-3c9f59bb3c"),
    ],
  },
  // ───────────── PPI ─────────────
  "ppi-noviembre-subyacente-caliente-fed-alza": {
    facts: `## El detalle del dato

[HECHO] Los precios de los bienes al productor cayeron 1.4% en noviembre, mientras que los de los servicios subieron 0.5%, según la Oficina de Estadísticas Laborales (BLS) y StockAnalysis.

[HECHO] Los precios de la energía bajaron 6.8% en el mes, informaron StockAnalysis y AP (vía WSB-TV).

[HECHO] El PPI subyacente acumuló un alza de 4.9% anual. Una segunda medida subyacente, que además excluye los servicios de comercio, también subió 0.4% en el mes, de acuerdo con AP y StockAnalysis.

[HECHO] La tasa anual de octubre se revisó a la baja, de 6.5% a 6.3%, según investingLive y StockAnalysis.

## Cómo reaccionó el mercado

[HECHO] El dato pesó en Wall Street el mismo martes 15: el Dow Jones cayó 786 puntos (1.62%), el S&P 500 bajó 1.30% y el Nasdaq 0.87%, según el Honolulu Star-Advertiser (AP) e investingLive.

[GRÁFICA: PPI de noviembre: variación mensual (%) | General=-0.1,Bienes=-1.4,Servicios=0.5,Subyacente=0.4 | BLS; StockAnalysis | %]`,
    analysis: `## Lo que viene

[ANÁLISIS] La foto del mes es una inflación de dos velocidades: la energía baja con fuerza, pero los servicios y el núcleo suben. Para la Fed, el segundo dato es el relevante, porque refleja presiones que no se corrigen solas.

[ANÁLISIS] El PPI suele anticipar parte de lo que después llega a los precios al consumidor. Si el índice de precios al consumidor de inicios de 2027 confirma la tendencia, una tercera alza de la Fed ganaría fuerza en el mercado.`,
    sources: [
      S("StockAnalysis — US producer inflation eases to 5.7% in November", "https://stockanalysis.com/news/ppi-inflation-november-2026/"),
      S("WSB-TV / AP — Producer prices dropped 0.1% last month", "https://www.wsbtv.com/news/business/producer-prices/TDU4KH54LY5WZH422IE4DQVICA/?outputType=amp", "agencia"),
      S("Honolulu Star-Advertiser — Dow drops 786 points", "https://www.staradvertiser.com/2026/12/15/breaking-news/dow-drops-786-points-as-energy-shares-weigh-despite-oracle-rally/"),
      S("investingLive — U.S. stocks fall as chip shares slide", "https://investinglive.com/stocks/u-s-stocks-fall-as-chip-shares-slide-nasdaq-100-leads-the-declines/"),
    ],
  },
  // ───────────── WALL STREET ─────────────
  "wall-street-rebota-chips-amd-micron-nvidia": {
    facts: `## El día anterior

[HECHO] El rebote del miércoles siguió a una sesión muy negativa. El martes 15, el Dow Jones perdió 786.04 puntos (1.62%) hasta 47,713.51, el S&P 500 cayó 1.30% a 6,893.46 y el Nasdaq retrocedió 0.87% a 23,106.43, según el Honolulu Star-Advertiser (AP) e investingLive.

[HECHO] Ese día, los buenos resultados trimestrales de Oracle no compensaron la debilidad de Nvidia ni el dato de inflación al productor más alto de lo esperado, de acuerdo con las mismas fuentes.

[GRÁFICA: S&P 500 al cierre (puntos) | 15 dic=6893.46,16 dic=6974.08 | AP; investingLive; Yahoo Finance | puntos]`,
    analysis: `## Qué vigilar

[ANÁLISIS] El rebote del miércoles recuperó la mayor parte de lo perdido el martes, pero no más. La volatilidad de diciembre refleja un mercado dividido entre el entusiasmo por la inteligencia artificial y el costo de tasas altas.

[ANÁLISIS] Los semiconductores dependen cada vez más de las decisiones de Washington sobre exportaciones a China. Mientras no haya una política firme, cada reporte en un sentido u otro seguirá moviendo a AMD, Micron y Nvidia con fuerza.`,
    sources: [
      S("Honolulu Star-Advertiser — Dow drops 786 points despite Oracle rally", "https://www.staradvertiser.com/2026/12/15/breaking-news/dow-drops-786-points-as-energy-shares-weigh-despite-oracle-rally/"),
      S("investingLive — U.S. stocks fall as chip shares slide", "https://investinglive.com/stocks/u-s-stocks-fall-as-chip-shares-slide-nasdaq-100-leads-the-declines/"),
    ],
  },
  // ───────────── PETRÓLEO ─────────────
  "petroleo-ataques-buques-golfo-minimos-cuatro-meses": {
    facts: `## El precio

[HECHO] El Brent rondaba los 84 dólares por barril el martes 15 de diciembre, cerca de 5 dólares menos que una semana antes, según OilPrice.com y Kalshi, que lo registró en 83.80 dólares.

## Lo que dice la Agencia Internacional de Energía

[HECHO] En su informe del 11 de diciembre, la Agencia Internacional de Energía (AIE) redujo su previsión de superávit de petróleo para 2027 a 2.5 millones de barriles diarios, desde 3.8 millones, porque las guerras en torno a Irán y en Ucrania afectan el suministro, según Reuters (vía gCaptain) y Euronews.

[HECHO] La AIE prevé que la demanda mundial de petróleo caiga 2.7 millones de barriles diarios en 2026, de acuerdo con Oil & Gas Journal y Egypt Oil & Gas.

[HECHO] La misma agencia advirtió que la intensificación de los ataques contra el tráfico de petroleros y la infraestructura energética en Medio Oriente y Rusia es un riesgo para la recuperación de la oferta, según gCaptain y Oil & Gas Journal.`,
    analysis: `## Lo que viene

[ANÁLISIS] El mercado vive una contradicción: la AIE anticipa un exceso de oferta para 2027, pero los ataques a buques y refinerías obligan a pagar una prima de riesgo en cada episodio. El resultado es un precio que baja en tendencia y salta en los titulares.

[ANÁLISIS] Para México la lectura es doble. Un crudo más barato reduce los ingresos petroleros del gobierno y de Pemex, pero también abarata las importaciones de gasolinas y reduce el costo de los estímulos fiscales a los combustibles.`,
    sources: [
      S("OilPrice.com — Brent buckles under the weight of 2027 oversupply fears", "https://oilprice.com/Energy/Crude-Oil/Brent-Buckles-Under-the-Weight-of-2027-Oversupply-Fears.html"),
      S("Kalshi — Brent crude oil price, 15 dic 2026", "https://kalshi.com/markets/kxbrentd/event/kxbrentd-26dec1517", "datos"),
      S("gCaptain (Reuters) — World oil market to see smaller surplus in 2027", "https://gcaptain.com/world-oil-market-to-see-smaller-surplus-in-2027/"),
      S("Euronews — Global oil demand to stay well below 2025 levels in 2027", "https://euronews.com/2026/12/11/global-oil-demand-to-stay-well-below-2025-levels-in-2027-iea-says"),
      S("Oil & Gas Journal — IEA cuts 2027 oil supply forecast", "https://www.ogj.com/general-interest/economics-markets/news/55424614/iea-cuts-2027-oil-supply-forecast-as-disruptions-intensify"),
      S("Egypt Oil & Gas — IEA sees oil demand falling by 2.7 mb/d in 2026", "https://egyptoil-gas.com/news/iea-sees-oil-demand-falling-by-2-7-mmbbl-d-in-2026-as-supply-risks-persist/"),
      S("AIE — Oil Market Report, diciembre 2026", "https://www.iea.org/reports/oil-market-report-december-2026?language=es", "oficial"),
    ],
  },
  // ───────────── BITCOIN ─────────────
  "bitcoin-cae-debajo-44-mil-dolares-fortaleza-dolar": {
    facts: `## Los flujos de los fondos

[HECHO] La caída del 15 de diciembre superó el 7% en 24 horas, según Forklog y The Block.

[HECHO] Los fondos cotizados (ETF) de bitcoin al contado en EE. UU. acumularon tres sesiones seguidas de salidas netas de dinero, de acuerdo con The Block, CoinTurk y Altcoinbuzz.

## Lejos del máximo

[HECHO] Bitcoin alcanzó su máximo histórico, alrededor de 126,000 dólares, en octubre de 2025, según Blockchain Reporter y CoinStats. A inicios de diciembre de 2026 llegó a caer por debajo de 41,000 dólares por primera vez desde 2024, informaron Crypto Briefing y CoinStats.

[GRÁFICA: Bitcoin (US$) | Máximo oct 2025=126000,15 dic 2026=44000 | Blockchain Reporter y CoinStats (máximo); Forklog y FinanceFeeds (15 dic) | US$]`,
    analysis: `## Qué vigilar

[ANÁLISIS] Desde su máximo, bitcoin ha perdido alrededor de dos terceras partes de su valor. Las salidas de los ETF muestran que también los inversionistas institucionales, que impulsaron el alza de 2024 y 2025, están reduciendo exposición.

[ANÁLISIS] En diciembre suelen sumarse ventas para materializar pérdidas con fines fiscales en EE. UU. Si ese efecto se agota y la Fed no sube más, el mercado podría estabilizarse; si la inflación sigue alta, la presión continuaría.`,
    sources: [
      S("The Block — Bitcoin slides to $44,000 amid ETF outflows", "https://theblock.co/news/markets/2026-12-15-bitcoin-slides-44000-etf-outflows-455411"),
      S("CoinTurk — Bitcoin falls below $44,500 as spot ETF outflows hit third day", "https://en.coin-turk.com/bitcoin-falls-below-44500-as-spot-etf-outflows-hit-third-consecutive-day/"),
      S("Altcoinbuzz — Bitcoin falls below $45,000 as ETF outflows stretch to third day", "https://www.altcoinbuzz.io/bitcoin-falls-below-45-000-as-etf-outflows-stretch-to-third-day"),
      S("Blockchain Reporter — Bitcoin below $45,000: three ETF sessions", "https://blockchainreporter.net/bitcoin-below-45000-etf-outflows-three-sessions/"),
      S("CoinStats — Bitcoin fell below $45,000", "https://coinstats.app/news/b47176d021884df0ecb352242d8ac01bf06ebe68932ec73c083d8c160dff14c9_Bitcoin-Fell-Below-45000-Three-ETF-Sessions-Have-Now-Taken-Out-527-Million/"),
      S("Crypto Briefing — Bitcoin falls below $41,000 for the first time since 2024", "https://www.cryptobriefing.com/bitcoin-falls-below-41000-first-time-since-2024/"),
    ],
  },
  // ───────────── ANÁLISIS BANCOS CENTRALES ─────────────
  "analisis-semana-bancos-centrales-fed-banxico-boj": {
    facts: `## Los datos de la semana

[HECHO] El índice de precios al productor de EE. UU. subió 5.7% anual en noviembre, menos de lo previsto, pero su componente subyacente avanzó 0.4% mensual, el doble de lo esperado, según investingLive y ConnectCRE.

[HECHO] Ese dato coincidió con una caída de 786 puntos del Dow Jones el martes 15, según el Honolulu Star-Advertiser (AP) e investingLive, y con un retroceso del oro de cerca de 1.8% el miércoles 16, de acuerdo con USAGOLD y Aktualita.

[HECHO] Los 70 economistas consultados por Reuters prevén que el Banco de Japón suba su tasa a 1.5% el viernes, y la mayoría espera otra alza a 1.75% antes de que termine marzo de 2027, según investingLive y FXStreet.`,
    analysis: `## Tres escenarios para el cierre del año

[ANÁLISIS] **Pausa de Banxico y alza del Banco de Japón (escenario base).** El diferencial de tasas con EE. UU. se mantiene en 2 puntos y un yen más firme resta algo de fuerza al dólar: un entorno relativamente favorable para el peso.

[ANÁLISIS] **Recorte sorpresivo de Banxico.** Con una baja de 25 puntos base, el diferencial se reduciría a 1.75 puntos; el peso sería la primera variable en ajustarse.

[ANÁLISIS] **Japón no sube.** El yen se debilitaría y el dólar ganaría terreno; la presión sobre el oro y las monedas emergentes aumentaría.`,
    sources: [
      S("investingLive — US November PPI 5.7% vs 5.9% expected", "https://investinglive.com/news/us-november-ppi-vs-5-9-expected/"),
      S("ConnectCRE — PPI posts drop in November 2026", "https://www.connectcre.com/stories/ppi-posts-drop-in-november-2026-annual-increase-below-expectations/"),
      S("Honolulu Star-Advertiser — Dow drops 786 points", "https://www.staradvertiser.com/2026/12/15/breaking-news/dow-drops-786-points-as-energy-shares-weigh-despite-oracle-rally/"),
      S("investingLive — U.S. stocks fall as chip shares slide", "https://investinglive.com/stocks/u-s-stocks-fall-as-chip-shares-slide-nasdaq-100-leads-the-declines/"),
      S("USAGOLD — Reporte diario de metales, 16 dic 2026", "https://www.usagold.com/daily-precious-metals-market-report-december-16-2026/"),
      S("Aktualita — Gold price today, 17 dic 2026", "https://aktualita.co/en/money/gold-price-today-december-17-2026"),
      S("investingLive — All 70 economists expect a BOJ hike this month", "https://investinglive.com/central-banks/all-70-economists-expect-a-boj-hike-this-month-but-dovish-board-picks-could-slow-2027"),
      S("FXStreet — BoJ to raise rates by a quarter point in December: Reuters poll", "https://www.fxstreet.com/news/boj-to-raise-rates-by-a-quarter-point-in-december-reuters-poll-202612092334"),
    ],
  },
  // ───────────── ALIANZA MÉXICO–BRASIL–CANADÁ ─────────────
  "mexico-brasil-canada-alianza-g20-doral": {
    facts: `## Quiénes y qué firmaron

[HECHO] El acuerdo surgió de un encuentro entre la presidenta Claudia Sheinbaum, el presidente de Brasil, Luiz Inácio Lula da Silva, y el primer ministro de Canadá, Mark Carney, al margen de la cumbre, según La Crónica de Hoy, el Diario de Yucatán y Mexico News Daily.

[HECHO] El marco de cooperación abarca seis ejes: comercio multilateral, minerales críticos, seguridad alimentaria, medio ambiente y clima, combate al crimen organizado transnacional, y democracia y derechos humanos, de acuerdo con La Crónica de Hoy, Telesur y Mexico News Daily.

[HECHO] Los ministros de los tres países elaborarán un plan de trabajo con miras a una nueva reunión de líderes en 2027, según Correio da Manhã y El Imparcial.

## Los minerales críticos

[HECHO] La cooperación en minerales críticos —insumos para baterías, semiconductores y electrónica— es uno de los ejes centrales del acuerdo, según DPL News, Eixos y Rumbo Minero.`,
    analysis: `## Lo que significa

[ANÁLISIS] Los minerales críticos son el punto más sensible: Estados Unidos busca asegurar su propio suministro frente a China, y una coordinación entre tres grandes productores del continente sin Washington puede leerse como un contrapeso.

[ANÁLISIS] El acuerdo todavía no tiene compromisos medibles, presupuestos ni calendario fijo. Su alcance real dependerá del plan de trabajo que los ministros presenten en 2027.`,
    sources: [
      S("La Crónica de Hoy — Sheinbaum se reúne con Lula y Carney", "https://www.cronica.com.mx/nacional/2026/12/15/sheinbaum-se-reune-con-lula-da-silva-y-mark-carney-acuerdan-cooperacion-en-comercio-seguridad-y-medio-ambiente/"),
      S("Diario de Yucatán — Canadá, Brasil y México crean un grupo trilateral", "https://www.yucatan.com.mx/mundo/2026/12/15/canada-brasil-y-mexico-crean-un-grupo-trilateral-sobre-comercio-y-seguridad-en-la-cumbre-del-g20.html"),
      S("Mexico News Daily — Mexico, Canada and Brazil forge trilateral partnership", "https://mexiconewsdaily.com/politics/mexico-canada-brazil-partnership-g20/"),
      S("Telesur — México, Brasil y Canadá acuerdan marco de cooperación trilateral", "https://www.telesurtv.net/mexico-brasil-canada-cooperacion-trilateral-g20/"),
      S("Correio da Manhã — Lula anuncia parceria entre Brasil, México e Canadá", "https://www.correiodamanha.com.br/politica/2026/12/343672-lula-anuncia-parceria-entre-brasil-mexico-e-canada-apos-reuniao-no-g20.html"),
      S("DPL News — Brasil, Canadá y México firman alianza sobre minerales críticos", "https://dplnews.com/brasil-canada-y-mexico-firman-alianza-para-fortalecer-las-cadenas-de-minerales-criticos/"),
      S("Eixos — Brasil, Canadá e México anunciam parceria em minerais críticos", "https://eixos.com.br/mineracao/brasil-canada-e-mexico-anunciam-parceria-para-ampliar-cooperacao-em-minerais-criticos/"),
      S("Rumbo Minero — Brasil, Canadá y México acuerdan cooperación", "https://www.rumbominero.com/brasil/brasil-canada-y-mexico-acuerdan-cooperacion-tras-conversaciones-en-g20/"),
    ],
  },
  // ───────────── MAÑANERA ─────────────
  "mananera-16-diciembre-fracking-ley-rentas-cuentas": {
    facts: `## El contexto del fracking

[HECHO] El tema no es nuevo. En agosto de 2026, la presidenta afirmó que el gobierno busca la soberanía energética con el mínimo impacto ambiental al hablar de la extracción de gas no convencional, según Expansión Política e Infobae.

[HECHO] Por ese tiempo, un comité científico le entregó diez recomendaciones para evaluar la viabilidad y los riesgos de extraer gas no convencional en México, de acuerdo con Ámbito y Bloomberg Línea.

## El caso de las cuentas

[HECHO] La solicitud de la ASF a la UIF, según la prensa, involucra a Samuel García, gobernador de Nuevo León, y a Rubén Rocha Moya, gobernador con licencia de Sinaloa, informaron el Diario de Yucatán, Grupo Animal y Por Esto.

[HECHO] La Secretaría de Gobernación negó que la presidenta haya intervenido y sostuvo que la ASF actúa con autonomía, según Grupo Animal y Diario de México.`,
    analysis: `## Lo que hay que seguir

[ANÁLISIS] En el fracking y en el caso de las cuentas, la presidenta buscó marcar distancia: negó la etiqueta en el primero y atribuyó la decisión a la Auditoría en el segundo. En la Ley de Rentas, en cambio, respaldó abiertamente a una aliada. Las tres respuestas buscan contener el costo político en temporada preelectoral.

[ANÁLISIS] Lo pendiente: si el gobierno presenta un plan formal sobre gas no convencional, si la UIF ejecuta o no los bloqueos y cómo se aplica la Ley de Rentas en la Ciudad de México.`,
    sources: [
      S("Expansión Política — Buscamos soberanía energética con mínimo impacto ambiental, dice Sheinbaum", "https://politica.expansion.mx/mexico/2026/08/06/buscamos-soberania-energetica-con-minimo-impacto-ambiental-dice-sheinbaum-sobre-fracking"),
      S("Infobae — Sheinbaum y el fracking, 6 ago 2026", "https://www.infobae.com/mexico/2026/08/06/sheinbaum-niega-haber-prometido-prohibir-el-fracking-pero-video-de-campana-de-2024-la-contradice/"),
      S("Ámbito — Expertos presentan 10 recomendaciones a Sheinbaum sobre fracking", "https://www.ambito.com/mexico/lifestyle/se-puede-hacer-fracking-gas-natural-mexico-expertos-le-presentan-10-recomendaciones-claudia-sheinbaum-la-mananera-que-el-pais-logre-la-soberania-energetica-n6307775"),
      S("Bloomberg Línea — Sheinbaum: plan de fracking listo en dos meses", "https://www.bloomberglinea.com/latinoamerica/mexico/sheinbaum-dice-que-un-plan-de-fracking-en-mexico-deberia-estar-listo-en-dos-meses/"),
      S("Diario de Yucatán — Auditoría pide bloquear cuentas de Samuel García y Rubén Rocha", "https://www.yucatan.com.mx/mexico/2026/12/12/auditoria-pide-bloquear-cuentas-de-samuel-garcia-y-ruben-rocha-por-irregularidades.html"),
      S("Grupo Animal — ASF pide a UIF congelar cuentas de Samuel García y Rubén Rocha", "https://grupoanimal.mx/politica/asf-uif-congelar-cuentas-samuel-garcia-ruben-rocha"),
      S("Por Esto — ASF pidió bloquear cuentas de Rocha Moya y Samuel García", "https://www.poresto.com/mexico/2026/12/12/asf-pidio-bloquear-cuentas-ruben-rocha-moya-samuel-garcia-presunto-desvio-recursos-publicos.html"),
      S("Grupo Animal — Gobernación niega intervención de Sheinbaum", "https://grupoanimal.mx/politica/segob-intervencion-sheinbaum-bloqueo-cuentas-samuel-garcia-rocha-moya-uif-asf"),
      S("Diario de México — Segob defiende autonomía de la ASF", "https://www.diariodemexico.com/mi-nacion/samuel-garcia-niega-cuentas-congeladas-segob-defiende-autonomia-asf-descarta-intervencion-electoral"),
    ],
  },
  // ───────────── ASF ─────────────
  "asf-pide-uif-bloquear-cuentas-gobernadores-samuel-garcia-niega": {
    facts: `## Quiénes son los gobernadores

[HECHO] Aunque el comunicado de la ASF no dio nombres, la prensa identificó a los dos mandatarios como Samuel García, gobernador en funciones de Nuevo León, y Rubén Rocha Moya, gobernador con licencia de Sinaloa, según el Diario de Yucatán, Grupo Animal, Por Esto y Expansión Política.

[HECHO] La ASF justificó la solicitud por presuntas triangulaciones de recursos públicos y transferencias irregulares, de acuerdo con Por Esto y el Diario de Yucatán.

[HECHO] García afirmó que su gobierno ya entregó documentación para solventar tres observaciones de la ASF a la Cuenta Pública 2025, según Por Esto y UnoTV.

## La respuesta del gobierno federal

[HECHO] La Secretaría de Gobernación negó que la presidenta Claudia Sheinbaum haya intervenido en el caso y sostuvo que la ASF toma sus decisiones con autonomía, según Grupo Animal y Diario de México.

[HECHO] En su conferencia del 16 de diciembre, la presidenta negó motivaciones políticas y dijo que el asunto deriva de una investigación de la Auditoría, de acuerdo con Milenio y Excélsior.`,
    analysis: `## Lo que sigue

[ANÁLISIS] Una solicitud de bloqueo no es una acusación formal ni una condena. Para que tenga consecuencias, la UIF debe ejecutarla y, en su caso, una fiscalía debe presentar cargos ante un juez.

[ANÁLISIS] Los dos casos tienen perfiles distintos: García es de Movimiento Ciudadano, partido de oposición, y Rocha Moya, de Morena. Esa mezcla dificulta la lectura de una persecución partidista, aunque el momento, en plena temporada preelectoral, la alimenta.`,
    sources: [
      S("Diario de Yucatán — Auditoría pide bloquear cuentas de Samuel García y Rubén Rocha", "https://www.yucatan.com.mx/mexico/2026/12/12/auditoria-pide-bloquear-cuentas-de-samuel-garcia-y-ruben-rocha-por-irregularidades.html"),
      S("Grupo Animal — ASF pide a UIF congelar cuentas de Samuel García y Rubén Rocha", "https://grupoanimal.mx/politica/asf-uif-congelar-cuentas-samuel-garcia-ruben-rocha"),
      S("Por Esto — ASF pidió bloquear cuentas de Rocha Moya y Samuel García", "https://www.poresto.com/mexico/2026/12/12/asf-pidio-bloquear-cuentas-ruben-rocha-moya-samuel-garcia-presunto-desvio-recursos-publicos.html"),
      S("Por Esto — ASF solicita bloquear cuentas de dos gobernadores", "https://www.poresto.com/mexico/2026/12/12/asf-solicita-bloquear-cuentas-bancarias-dos-gobernadores-presuntas-irregularidades-recursos-publicos.html"),
      S("Expansión Política — ASF pide a la UIF investigar cuentas de Samuel García", "https://politica.expansion.mx/mexico/2026/12/12/asf-pide-a-la-uif-investigar-cuentas-de-samuel-garcia"),
      S("Grupo Animal — Gobernación niega intervención de Sheinbaum", "https://grupoanimal.mx/politica/segob-intervencion-sheinbaum-bloqueo-cuentas-samuel-garcia-rocha-moya-uif-asf"),
      S("Milenio — La Mañanera de Claudia Sheinbaum, 16 de diciembre de 2026", "https://www.milenio.com/politica/claudia-sheinbaum-la-mananera-hoy-16-de-diciembre-2026-en-vivo-atm"),
      S("Excélsior — La Mañanera de Sheinbaum, 16 de diciembre de 2026", "https://www.excelsior.com.mx/nacional/mananera-sheinbaum-hoy-temas-conferencia-16-diciembre-2026"),
    ],
  },
};
