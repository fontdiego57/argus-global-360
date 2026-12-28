import { DESK, INVEST, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  {
    at: "2026-12-27T12:55:00Z", updatedAt: "2026-12-27T19:55:00Z", slug: "israel-bombardea-bekaa-nabi-chit-hezbola-confirma-muerte-abu-issa-aoun", kind: "noticia", featured: true,
    title: "Hezbolá confirma la muerte de su jefe militar e Israel bombardea el valle de la Bekaa",
    subtitle: "El presidente libanés habla de una escalada peligrosa. El grupo suspendió el bloqueo del aeropuerto de Beirut para el funeral.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["LBN", "ISR"], tags: ["Hezbolá", "Israel", "Bilal Abu Issa", "Bekaa", "Nabi Chit", "Joseph Aoun", "alto el fuego"],
    summary: [
      "Hezbolá identificó a su comandante con el nombre de Mohammad Ali Sharaf, conocido como Hajj Abu Issa.",
      "Israel atacó Nabi Chit y las alturas de Shaara, en el este de Líbano, el domingo 27.",
      "El aeropuerto de Beirut reanudó los vuelos después de unas 18 horas de bloqueo en sus accesos.",
    ],
    body: `[HECHO] Hezbolá confirmó este domingo 27 de diciembre que Israel mató a su jefe del Estado Mayor en el bombardeo del sábado al sur de Beirut, según i24NEWS, Axios y Middle East Eye. El grupo lo nombra Mohammad Ali Sharaf, conocido como Hajj Abu Issa; Israel lo llama Bilal Abu Issa.

[HECHO] Horas después, la aviación israelí lanzó una serie de ataques en el valle de la Bekaa, en el este del país, según Al Jazeera, The Times of Israel y Daily Sabah (Reuters).

## Qué fue atacado

[HECHO] El ejército israelí pidió evacuar un edificio de Nabi Chit y sus alrededores antes de bombardearlo, según The Times of Israel e Israel National News. También hubo ataques en las alturas de Shaara, fuera de la zona señalada en ese aviso.

[DECLARACIÓN: ejército de Israel] Sostiene que atacó instalaciones de Hezbolá. Al Jazeera señala que no presentó pruebas.

## La reacción libanesa

[DECLARACIÓN: Joseph Aoun] El presidente de Líbano calificó los ataques de escalada peligrosa y de violación de la soberanía del país, según Arab News y Al Jazeera.

## El aeropuerto reabre

[HECHO] Los simpatizantes de Hezbolá suspendieron el bloqueo de los accesos al aeropuerto de Beirut para que la gente asistiera al funeral, según L'Orient Today y Türkiye Today. Los vuelos se reanudaron tras unas 18 horas de cierre. La suspensión es temporal: no significa que las protestas hayan terminado.

## El funeral y la advertencia

[HECHO] Actualización de la tarde del domingo: Hezbolá despidió a su comandante con un funeral público en los suburbios del sur de Beirut, según The Washington Post e Israel National News.

[DECLARACIÓN: Ali Daamoush] El jefe del Consejo Ejecutivo del grupo dijo en la ceremonia que mantienen todas las opciones abiertas, según Israel National News y Arab News (Reuters). No anunció una represalia concreta.

## Lo que no está claro

[EN DESARROLLO] No hay una cifra única de víctimas del ataque del sábado. Al Jazeera habla del comandante y otras dos personas; elDiario.es, de al menos nueve muertos más. Tampoco hay un balance consolidado de los bombardeos en la Bekaa.

[ANÁLISIS] En un solo fin de semana, Israel pasó de un golpe puntual cerca de la capital a una campaña de ataques en el este. Eso reduce el espacio para tratar la muerte de Abu Issa como un episodio aislado.

[ANÁLISIS] Hezbolá enfrenta un dilema. Si responde contra Israel, arriesga otra guerra cuando ya está en conflicto con el gobierno libanés. Si no lo hace, exhibe debilidad ante su propia base.

## Qué sigue

[ANÁLISIS] Lo inmediato es ver qué ocurre ahora que terminó el funeral: si vuelve el bloqueo del aeropuerto, si hay disparos contra el norte de Israel y si Washington interviene para contener a las partes.`,
    context: "Israel y Líbano pactaron en junio de 2026 un alto el fuego mediado por Estados Unidos. Israel ha seguido atacando a Hezbolá, que mantiene un pulso con el gobierno libanés por su desarme.",
    whyItMatters: "Es la mayor prueba para la tregua desde junio y golpea a la cúpula militar de Hezbolá.",
    consequences: "Aumenta el riesgo de represalias, de nuevos bombardeos y de más interrupciones en el aeropuerto de Beirut.",
    mexicoImpact: "México tiene una comunidad numerosa de origen libanés. Quien viaje a Beirut debe confirmar su vuelo, y una escalada sumaría presión a los precios del petróleo.",
    mapEvent: { lat: 33.87, lng: 36.11, kind: "conflicto", label: "Nabi Chit, valle de la Bekaa (ubicación aproximada)" },
    sources: [
      src("Al Jazeera — Israel pounds Lebanon's Bekaa after killing top Hezbollah commander", "https://www.aljazeera.com/news/2026/12/27/israel-pounds-lebanons-bekaa-after-killing-top-hezbollah-commander"),
      src("The Times of Israel — Day after killing Hezbollah military chief, IDF carries out wave of strikes in east Lebanon", "https://www.timesofisrael.com/day-after-killing-hezbollah-military-chief-idf-carries-out-wave-of-strikes-in-east-lebanon"),
      src("Daily Sabah (Reuters) — Israel strikes Bekaa Valley day after killing Hezbollah commander", "https://www.dailysabah.com/world/mid-east/israel-strikes-bekaa-valley-day-after-killing-hezbollah-commander"),
      src("Arab News — Lebanon's president Aoun condemns Israeli strikes that targeted Hezbollah", "https://www.arabnews.com/middle-east/lebanons-president-aoun-condemns-israeli-strikes-that-targeted-hezbollah-3017897"),
      src("i24NEWS — Hezbollah confirms chief of staff killed in Israeli strike south of Beirut", "https://www.i24news.tv/en/news/israel/defense/artc-hezbollah-confirms-chief-of-staff-killed-in-israeli-strike-south-of-beirut"),
      src("Axios — Hezbollah confirms its top military commander was assassinated by Israel", "https://www.axios.com/2026/12/26/israel-targets-hezbollah-commander"),
      src("Middle East Eye — Hezbollah confirms chief of staff Bilal Abou Issa killed in Israeli strike", "https://www.middleeasteye.net/live-blog/live-blog-update/hezbollah-confirms-chief-staff-bilal-abou-issa-killed-israeli-strike"),
      src("Israel National News — IDF issues unusual warning ahead of Hezbollah strike", "https://www.israelnationalnews.com/news/439635"),
      src("L'Orient Today — Hezbollah suspends Beirut airport blockade to allow military chief's funeral", "https://today.lorientlejour.com/article/1558909/hezbollah-suspends-beirut-airport-blockade-to-allow-military-chiefs-funeral.html"),
      src("Türkiye Today — Beirut airport resumes flights after Hezbollah suspends 18-hour blockade", "https://www.turkiyetoday.com/region/beirut-airport-resumes-flights-after-hezbollah-suspends-18-hour-blockade-3235335"),
      src("The Washington Post — Top Hezbollah military commander killed in Israeli strike near Beirut", "https://www.washingtonpost.com/world/2026/12/27/top-hezbollah-military-commander-killed-israeli-strike-near-beirut/"),
      src("Israel National News — 'All options on the table': Hezbollah issues warning at Abu Issa's funeral", "https://www.israelnationalnews.com/news/439675"),
      src("Arab News (Reuters) — Israel launches wave of strikes on eastern Lebanon, after killing Hezbollah military commander", "https://arabnews.com/middle-east/israel-launches-wave-of-strikes-on-eastern-lebanon-after-killing-hezbollah-military-commander-3017973"),
      src("elDiario.es — Hizbulá confirma el asesinato de su jefe del Estado Mayor y levanta el bloqueo del aeropuerto de Beirut", "https://www.eldiario.es/internacional/hizbula-confirma-asesinato-jefe-mayor-levanta-bloqueos-libano_1_13760282.html"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-27T12:55:00Z", eventDate: "2026-12-26T18:00:00Z", slug: "eu-aviones-cisterna-florida-cuba-macdill-cecil-diaz-canel-no-rendicion", kind: "noticia", featured: true,
    title: "Estados Unidos concentra aviones cisterna en Florida en plena tensión con Cuba",
    subtitle: "Los conteos van de 16 a 22 aeronaves en torno a la Navidad. El Pentágono habla de rutina y La Habana dice que no se rendirá.",
    category: "defensa", regions: ["america-latina", "estados-unidos-canada", "mexico"], countries: ["USA", "CUB", "MEX"], tags: ["Cuba", "Estados Unidos", "MacDill", "KC-135", "KC-46", "Comando Sur", "Díaz-Canel"],
    summary: [
      "Los aviones llegaron a la base MacDill, en Tampa, y al aeropuerto Cecil, en Jacksonville.",
      "El Comando Sur no confirma ni desmiente los movimientos.",
      "No hay anuncio de una operación militar contra Cuba.",
    ],
    body: `[HECHO] Estados Unidos trasladó a Florida un grupo numeroso de aviones cisterna en los días de Navidad, según registros de vuelo analizados por separado por la agencia AFP y por el Miami Herald, este último citado por la televisora WPBF.

[HECHO] Las aeronaves son de los modelos KC-135 Stratotanker y KC-46A. Aterrizaron en la base aérea MacDill, en Tampa, y en el aeropuerto Cecil, en Jacksonville, según ambos recuentos.

## ¿Cuántos son?

[EN DESARROLLO] No hay una cifra única. El Miami Herald contó al menos 16: ocho en cada sitio. AFP informó primero de 19 y después de al menos 22. Los datos públicos de vuelo son parciales y pueden no mostrar todos los movimientos.

## Qué dice Washington

[DECLARACIÓN: Comando Sur] Un portavoz respondió que, por seguridad, no confirma ni desmiente la ubicación o los movimientos de medios militares, según France 24 (AFP) y Diario de Cuba. El Pentágono los describe como parte rutinaria de la preparación militar, de acuerdo con este último.

[HECHO] Un buque de la Armada estadounidense, el USS Hershel «Woody» Williams, fue visto frente al sureste de Cuba el 24 de diciembre, según WPBF y los reportes de AFP.

## Qué responde La Habana

[DECLARACIÓN: Miguel Díaz-Canel] El presidente cubano dijo que no habrá rendición ante una agresión, según Swissinfo (AFP) y Diario de Cuba.

## Cómo leerlo

[ANÁLISIS] Los aviones cisterna no atacan: reabastecen en vuelo a otros. Por eso su concentración llama la atención, ya que permite sostener operaciones aéreas prolongadas. Pero no prueba que exista una orden. MacDill recibe de manera habitual este tipo de aeronaves, y un ejercicio o una demostración de fuerza son explicaciones posibles.

[ANÁLISIS] El efecto político sí es inmediato. Trump dijo el 24 de diciembre que resolverá en las próximas semanas si actúa contra Cuba, y cada movimiento visible refuerza esa presión sin que la Casa Blanca tenga que anunciar nada.

## Qué sigue

[ANÁLISIS] Las señales más claras de un cambio serían la llegada de aviones de combate o bombarderos, avisos de cierre del espacio aéreo o la salida de personal civil de Guantánamo. En los reportes consultados no aparece una orden de ataque.`,
    context: "Washington realizó ejercicios cerca de Guantánamo esta semana y mantiene presión económica y militar sobre el gobierno cubano.",
    whyItMatters: "Muestra que Estados Unidos coloca medios de apoyo aéreo cerca de Cuba mientras Trump decide si actúa.",
    consequences: "Puede aumentar la alerta militar en la isla, afectar vuelos en el Caribe y tensar la relación con América Latina.",
    mexicoImpact: "Una crisis en Cuba repercutiría en la migración y en las rutas aéreas y marítimas del Caribe mexicano. La presidenta Claudia Sheinbaum ya rechazó una intervención militar.",
    mapEvent: { lat: 27.8493, lng: -82.5212, kind: "tension", label: "Base aérea MacDill, Tampa, Florida" },
    sources: [
      src("France 24 (AFP) — Wave of US military aircraft positioning near Cuba: AFP analysis", "https://www.france24.com/en/live-news/20261226-wave-of-us-military-aircraft-positioning-near-cuba-afp-analysis"),
      src("WPBF (Miami Herald) — U.S. Navy ship spotted off Cuba's coast as Trump weighs military options", "https://www.wpbf.com/article/us-navy-ship-spotted-cuba-coast-trump-weighs-military-options/74796253"),
      src("Diario de Cuba — El Pentágono llama «rutina» al despliegue de EEUU cerca de Cuba", "https://diariodecuba.com/cuba/1798316540_70430.html"),
      src("Swissinfo (AFP) — EEUU moviliza aviones militares cerca de Cuba, que advierte que no se rendirá ante una agresión", "https://www.swissinfo.ch/spa/eeuu-moviliza-aviones-militares-cerca-de-cuba,-que-advierte-que-no-se-rendir%C3%A1-ante-una-agresi%C3%B3n/92600200"),
      src("ABC (Australia) — US military repositions key aircraft near Cuba", "https://www.abc.net.au/news/2026-12-27/us-military-aircraft-cuba-florida/107538838"),
      src("Nacionale — Why are Air Force tankers flying to Florida? Up to 19 tracked to MacDill, and no reason given", "https://www.nacionale.com/en/articles/why-are-air-force-tankers-flying-to-florida-macdill-cuba-what-we-know"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-27T12:55:00Z", slug: "rusia-229-drones-ucrania-27-diciembre-ivano-frankivsk-kremenchuk-krivoi-rog", kind: "noticia",
    title: "Rusia lanza 229 drones contra Ucrania: hay al menos cuatro muertos y cortes de luz",
    subtitle: "Un hombre murió en Ivano-Frankivsk y un dron golpeó un edificio de viviendas en Kremenchuk. Moscú dice que derribó 153 drones ucranianos.",
    category: "rusia-ucrania", regions: ["rusia-ucrania"], countries: ["UKR", "RUS"], tags: ["Ucrania", "Rusia", "drones", "Kremenchuk", "Ivano-Frankivsk", "Kryvyi Rih", "energía"],
    summary: [
      "La defensa ucraniana dice que neutralizó 192 de los 229 aparatos.",
      "Zelenski habló de cuatro muertos y 12 heridos; un conteo posterior sube a cinco.",
      "Parte de Kryvyi Rih se quedó sin electricidad.",
    ],
    body: `[HECHO] Rusia lanzó 229 drones contra Ucrania entre la tarde del sábado 26 y la mañana del domingo 27 de diciembre, según la Fuerza Aérea ucraniana citada por Kyiv Post y Ukrainska Pravda. La defensa derribó o neutralizó 192, con corte a las 8:00.

[HECHO] Más de la mitad eran drones a reacción, más rápidos que los modelos de hélice, según los mismos reportes. Hubo impactos en 24 lugares.

## Las víctimas

[HECHO] En la región de Ivano-Frankivsk, en el oeste, murió un hombre de 65 años, según NV y RBC-Ucrania. En Kremenchuk, en el centro, un dron dañó los pisos superiores de un edificio de cinco plantas y causó un incendio; allí murió una persona, según Interfax-Ucrania y Kyiv Post.

[EN DESARROLLO] El balance nacional no está cerrado. El presidente Volodímir Zelenski informó de cuatro muertos y 12 heridos, según Kyiv Post y Fox News. Otro recuento que suma la muerte en Kremenchuk llega a cinco. También varía el número de heridos en esa ciudad.

## El golpe a la energía

[HECHO] Un ataque contra una instalación energética dejó sin luz a parte de Kryvyi Rih, según NV y UA News.

[DECLARACIÓN: Volodímir Zelenski] El presidente dijo que hay daños energéticos en ocho regiones, según UA News y Fox News, y volvió a pedir a sus aliados más defensa aérea.

## La versión rusa

[DECLARACIÓN: Ministerio de Defensa de Rusia] Afirmó que derribó 153 drones ucranianos durante la noche, según RIA Novosti y Life. También dijo haber alcanzado un carguero con material militar cerca de Odesa, según Marine Insight y Axar. No hay verificación independiente de esas afirmaciones.

[ANÁLISIS] La tregua navideña de 48 horas terminó el viernes sin dejar un cambio de fondo. Los dos bandos volvieron a los ataques masivos nocturnos, y el blanco principal en Ucrania vuelve a ser la red eléctrica en pleno invierno.

[ANÁLISIS] El uso creciente de drones a reacción importa: dan menos tiempo para reaccionar y obligan a gastar defensas más caras.

## Qué sigue

[ANÁLISIS] Hay otras pausas de 48 horas previstas para las próximas semanas, según ABC News. Habrá que ver si se respetan o si los ataques de estos días las dejan sin efecto.`,
    context: "Rusia y Ucrania acordaron una tregua de 48 horas por Navidad, que terminó el 25 de diciembre. Una hora después, Rusia volvió a atacar Kiev con misiles.",
    whyItMatters: "Confirma que la tregua no redujo la intensidad de la guerra y que la población vuelve a sufrir cortes de energía.",
    consequences: "Puede haber más apagones, nuevas víctimas y mayor presión sobre los aliados de Ucrania para enviar defensa aérea.",
    mexicoImpact: "El efecto directo es limitado, pero la guerra influye en los precios internacionales de energía, granos y fertilizantes que importa México.",
    mapEvent: { lat: 49.0659, lng: 33.4100, kind: "conflicto", label: "Kremenchuk, Ucrania" },
    sources: [
      src("Kyiv Post — Russia Launches 229 Drones as Strikes Kill Civilians, Leave Ukrainian Cities Without Power", "https://www.kyivpost.com/post/94048"),
      src("Ukrainska Pravda — Ataque masivo de 229 drones contra Ucrania, 192 derribados (en ruso)", "https://www.pravda.com.ua/rus/news/2026/12/27/8069577/"),
      src("NV — Russia's overnight attacks damage energy site in Kryvyi Rih; man killed in Ivano-Frankivsk Oblast", "https://english.nv.ua/nation/russian-attacks-on-ukraine-overnight-into-dec-27-50671175.html"),
      src("RBC-Ucrania — Muere un hombre por un ataque en la región de Ivano-Frankivsk (en ucraniano)", "https://www.rbc.ua/ukr/news/ivano-frankivshchini-cherez-rankovu-ataku-1798357285.html"),
      src("Interfax-Ucrania — Un muerto por el impacto de un dron en un edificio de Kremenchuk (en ruso)", "https://ru.interfax.com.ua/news/general/1258350.html"),
      src("Fox News — Zelenskyy says Russia strikes Ukraine energy infrastructure, 4 killed", "https://www.foxnews.com/world/zelenskyy-accuses-russia-deadly-overnight-strikes-energy-residential-targets-looks-response"),
      src("UA News — Russian attacks have damaged the energy infrastructure in 8 regions, with four people killed", "https://ua.news/en/war-vs-rf/unaslidok-atak-rf-poshkodzheno-energetiku-u-8-regionakh-chetvero-zagiblikh-zelenskii"),
      src("RIA Novosti — La defensa aérea rusa dice que derribó 153 drones (en ruso)", "https://ria.ru/20261227/pvo-2141599417.html"),
      src("Life — La defensa aérea rusa derribó 153 drones sobre nueve regiones (en ruso)", "https://life.ru/p/ot-tambovschiny-do-kubani-devyat-regionov-podverglis-nochnoy-atake"),
      src("Marine Insight — Russia Claims Drone Strike On Cargo Ship Carrying Military Cargo At Ukraine's Odesa Port", "https://www.marineinsight.com/russia-claims-drone-strike-cargo-ship-odesa-port/"),
      src("Axar — Russian forces hit cargo vessel near Odesa", "https://en.axar.az/news/world/1162402.html"),
      src("ABC News — Russian strikes kill at least 2, injure 20 in Ukraine after Christmas ceasefire expires", "https://abcnews.com/International/russian-strikes-kill-2-injure-20-ukraine-after/story?id=139184448"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-27T12:55:00Z", slug: "china-concluye-investigaciones-barreras-comerciales-eu-sin-revelar-resultados", kind: "noticia",
    title: "China concluye dos investigaciones sobre barreras comerciales de EE. UU., pero no revela los resultados",
    subtitle: "El anuncio llega días después de que ambos países prorrogaran su tregua comercial hasta julio de 2027.",
    category: "comercio", regions: ["china-asia-pacifico", "estados-unidos-canada"], countries: ["CHN", "USA"], tags: ["China", "Estados Unidos", "Mofcom", "Sección 301", "comercio", "tregua comercial"],
    summary: [
      "El Ministerio de Comercio chino dice que ya tiene conclusiones y que las publicará más adelante.",
      "Los casos tratan de cadenas de suministro y productos verdes.",
      "Pekín los abrió en marzo como respuesta a dos investigaciones de Washington.",
    ],
    body: `[HECHO] El Ministerio de Comercio de China informó este domingo 27 de diciembre que terminó dos investigaciones sobre barreras comerciales de Estados Unidos, según NewsNation (AP), KELO (Reuters) y Seoul Economic Daily. No dio a conocer los resultados y señaló que los publicará a su debido tiempo.

## Qué se investigó

[HECHO] Un caso se refiere a prácticas estadounidenses que, según Pekín, alteran las cadenas globales de producción y suministro. El otro, a obstáculos al comercio de productos verdes, según Seoul Economic Daily y KELO (Reuters).

[HECHO] China abrió los expedientes el 27 de marzo, en respuesta a dos investigaciones de Washington bajo la Sección 301. Una de ellas trata del exceso de capacidad industrial en 16 socios comerciales; la otra, del trabajo forzado.

## Por qué ahora

[HECHO] El plazo vencía este domingo. Pekín había ampliado las investigaciones tres meses en septiembre.

[HECHO] La semana pasada los dos países extendieron su tregua comercial hasta el 10 de julio de 2027. Al mismo tiempo, China ha prometido responder si Trump firma la ley que endurece la exportación de chips de inteligencia artificial.

[ANÁLISIS] Cerrar los casos sin publicar las conclusiones parece un punto medio. Pekín cumple su plazo legal y conserva una herramienta para responder, pero evita romper la tregua recién prorrogada. El momento en que las publique dirá más que el anuncio de hoy.

[ANÁLISIS] Si la ley de chips entra en vigor, esas conclusiones podrían servir de base legal para nuevas medidas. Es una posibilidad, no algo que el ministerio haya anunciado.

## Qué sigue

[ANÁLISIS] Hay dos fechas por vigilar: la firma de la ley de chips en Washington y la publicación de los resultados en Pekín. Un paso duro en cualquiera de los dos frentes pondría a prueba el acuerdo mucho antes de julio.`,
    context: "Estados Unidos y China mantienen una tregua que limita nuevos aranceles y controles, mientras siguen en disputa por chips, tierras raras y manufacturas.",
    whyItMatters: "China guarda una posible base para responder a Washington sin romper todavía la tregua.",
    consequences: "Si las conclusiones derivan en medidas, podrían volver los aranceles o restricciones entre las dos mayores economías.",
    mexicoImpact: "México también figura en la investigación estadounidense sobre capacidad manufacturera. Una nueva ronda de medidas entre Washington y Pekín movería inversiones y encarecería insumos asiáticos que usan las fábricas mexicanas.",
    mapEvent: { lat: 39.9042, lng: 116.4074, kind: "economia", label: "Pekín, China" },
    sources: [
      src("NewsNation (AP) — China concludes 2 investigations into US trade, but doesn't reveal findings", "https://www.newsnationnow.com/world/china-investigation-us-trade-barriers/"),
      src("KELO (Reuters) — China completes US trade barrier probes, holds back findings", "https://kelo.com/2026/12/27/china-completes-us-trade-barrier-probes-holds-back-findings/"),
      src("Seoul Economic Daily — China Wraps Up Counter-Probe Into U.S. Trade Barriers, Withholds Findings", "https://en.sedaily.com/world/2026/12/27/china-wraps-up-counter-probe-into-us-trade-barriers"),
      src("Malay Mail — Beijing starts two probes into US trade practices that restrict Chinese goods (marzo)", "https://www.malaymail.com/news/money/2026/03/27/beijing-starts-two-probes-into-us-trade-practices-that-restrict-chinese-goods/214166"),
    ],
    developing: false, authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2026-12-27T12:55:00Z", slug: "china-ganancias-industriales-noviembre-2026-4-9-por-ciento-minimo-tres-meses", kind: "noticia",
    title: "Las ganancias industriales de China se frenan a 4.9% en noviembre, su menor alza en tres meses",
    subtitle: "En octubre habían crecido 20.1%. La electrónica ligada a la inteligencia artificial compensa la caída de los fabricantes de autos.",
    category: "economia", regions: ["china-asia-pacifico"], countries: ["CHN"], tags: ["China", "ganancias industriales", "manufactura", "autos", "inteligencia artificial", "economía global"],
    summary: [
      "Entre enero y noviembre las ganancias subieron 14.8% anual, a 7.45 billones de yuanes.",
      "Los fabricantes de autos ganaron 28.5% menos en ese periodo.",
      "La electrónica duplicó sus ganancias y fue el sector que más aportó.",
    ],
    body: `[HECHO] Las ganancias de las empresas industriales de China crecieron 4.9% anual en noviembre, el ritmo más bajo en tres meses, según New Straits Times y Startup Fortune. En octubre el alza había sido de 20.1%. Los datos son de la Oficina Nacional de Estadísticas, que los publicó este domingo 27 de diciembre.

[HECHO] En los primeros once meses del año, el aumento fue de 14.8%, frente a 16% hasta octubre, según Xinhua, CGTN y New Straits Times. El total llegó a 7.45 billones de yuanes, alrededor de 1.12 billones de dólares.

## Dos economías en una

[HECHO] La electrónica fue el sector que más contribuyó: sus ganancias se duplicaron en el año, impulsadas por la demanda de equipos para inteligencia artificial, según CGTN y Startup Fortune.

[HECHO] La minería ganó 38.3% más y las manufacturas en conjunto, 16.4%. En sentido contrario, la electricidad, el gas y el agua retrocedieron 17.6%, según las cifras oficiales.

[HECHO] Los fabricantes de autos ganaron 28.5% menos entre enero y noviembre, según New Straits Times. La caída acumulada hasta octubre era de 26%, según Quartz.

## Cómo leerlo

[ANÁLISIS] El promedio esconde una división. Las empresas ligadas a la inteligencia artificial y a las materias primas ganan mucho más, mientras que las que dependen del consumidor chino venden con márgenes cada vez menores. La guerra de precios de los autos es el ejemplo más claro.

[ANÁLISIS] Un solo mes no define una tendencia, y noviembre se compara con un octubre muy alto. Pero el dato encaja con otros que muestran una demanda interna débil.

## Qué sigue

[ANÁLISIS] La atención se dirige a los estímulos que Pekín pueda anunciar para 2027 y a la disputa con Washington por los chips. Si la demanda interna no repunta, las fábricas chinas buscarán vender más en el exterior, con el riesgo de nuevos roces comerciales.

${INVEST}`,
    context: "La estadística incluye a empresas con ingresos anuales de al menos 20 millones de yuanes en su actividad principal.",
    whyItMatters: "Es una medida de la salud de las fábricas de la segunda economía del mundo.",
    consequences: "Refuerza la expectativa de apoyos del gobierno y puede influir en las materias primas y las bolsas asiáticas al abrir la semana.",
    mexicoImpact: "Los autos chinos compiten en México y las armadoras de ese país buscan mercados fuera ante la guerra de precios en casa. Una demanda china más débil también pesa sobre los metales que México exporta.",
    sources: [
      src("New Straits Times — China's industrial profit growth slows to three-month low in November as demand stays weak", "https://www.nst.com.my/business/economy/2026/12/1607138/chinas-industrial-profit-growth-slows-three-month-low-november"),
      src("Xinhua — New growth drivers lift China's industrial profits 14.8 pct in first 11 months", "https://english.news.cn/20261227/2f43929b76a84e3583f09df94fb11d4f/c.html"),
      src("CGTN — China's industrial profits rise 14.8% year on year", "https://news.cgtn.com/news/2026-12-27/China-s-industrial-profits-rise-14-8-year-on-year--1Td5PoZE0ec/p.html"),
      src("Startup Fortune — China's Profit Growth Slows Sharply as AI Hardware Makers Double Earnings", "https://startupfortune.com/chinas-profit-growth-slows-sharply-as-ai-hardware-makers-double-earnings/"),
      src("Quartz — Las ganancias industriales de China aumentan al ritmo más rápido en cinco meses (octubre)", "https://es.qz.com/china-industrial-profits-october-ai-hardware-commodities-112726"),
    ],
    developing: false, authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2026-12-27T12:55:00Z", updatedAt: "2026-12-28T12:56:00Z", slug: "serbia-elecciones-presidenciales-27-diciembre-2026-saicic-dacic-karic", kind: "noticia",
    title: "Radomir Saičić, candidato del movimiento estudiantil, gana la presidencia de Serbia",
    subtitle: "Obtiene cerca de 85% de los votos en los resultados preliminares, con la participación más baja en unas presidenciales serbias. El partido de Vučić no compitió.",
    category: "europa", regions: ["europa"], countries: ["SRB"], tags: ["Serbia", "elecciones", "Radomir Saičić", "Ivica Dačić", "Bogoljub Karić", "Aleksandar Vučić"],
    summary: [
      "Los resultados oficiales preliminares le dan cerca de 85% de los votos.",
      "Votó alrededor de un tercio del padrón.",
      "No habrá segunda vuelta; falta el resultado oficial definitivo.",
    ],
    body: `[HECHO] Radomir Saičić, candidato del movimiento estudiantil, ganó este domingo 27 de diciembre la elección presidencial de Serbia en primera vuelta, según RTÉ, PBS y la agencia BTA. (Nota actualizada la noche del domingo con los resultados.)

[HECHO] Actualización del lunes 28: los primeros resultados oficiales confirman la victoria, según WTOP (AP) y Euronews. Saičić obtiene cerca de 85% de los votos, según Kyiv Post y 112.ua, que precisa 84.7%.

[HECHO] La noche del domingo, con 50.39% de las casillas procesadas, la comisión electoral le daba 82.75% de los votos, frente a 9.68% de Ivica Dačić y 4.65% de Bogoljub Karić, según Tanjug y Mondo. La organización de observadores Crta proyectó 83.7%. El movimiento estudiantil habla de 86.6%, una cifra propia y más alta que las otras dos.

[HECHO] La participación rondó 33%, según RTÉ y Crta: la más baja en unas presidenciales serbias desde que hay elecciones con varios partidos. Había unos 6.4 millones de personas convocadas.

## Quiénes compitieron

[HECHO] Hubo tres candidatos, de acuerdo con Nacionale y Albeu:

- **Radomir Saičić**, profesor de química, respaldado por el movimiento estudiantil. Llegó como favorito.
- **Ivica Dačić**, líder del Partido Socialista y ministro del Interior saliente.
- **Bogoljub Karić**, empresario.

[HECHO] El Partido Progresista Serbio, de Aleksandar Vučić, decidió no participar, según Al Jazeera y Albeu.

## Cómo se llegó aquí

[HECHO] Vučić dejó la presidencia en septiembre para encabezar la lista de su partido en las elecciones parlamentarias de octubre. Las ganó la lista de los estudiantes.

[HECHO] La campaña quedó marcada por las explosiones del 12 de diciembre en la fábrica Prva Iskra, en Barič, que dejaron 20 muertos y más de 1,700 heridos, según RFE/RL y News4Jax (AP).

## Qué está en juego

[ANÁLISIS] La presidencia serbia tiene funciones sobre todo ceremoniales, aunque Vučić la convirtió en el centro del poder. La victoria de Saičić completa el relevo: el movimiento que nació en las calles controlará el Parlamento y la jefatura del Estado.

[ANÁLISIS] La baja participación es el punto débil del triunfo. Sin un candidato del partido de Vučić, muchos de sus votantes se quedaron en casa, y eso da a sus críticos un argumento contra el ganador.

## La reacción de Vučić

[DECLARACIÓN: Aleksandar Vučić] El expresidente dio por ganador a Saičić, según B92 y Time News, y subrayó que la participación fue la más baja en la historia de Serbia. Antes había llamado a sus seguidores a no votar.

## Qué sigue

[HECHO] El conteo oficial no ha terminado: la comisión electoral aún debe publicar el resultado definitivo. Como Saičić supera con amplitud la mitad de los votos, no se espera una segunda vuelta.

[ANÁLISIS] Con el Parlamento y la presidencia en sus manos, el movimiento estudiantil pasa de protestar a responder por los resultados. La primera prueba será esclarecer las explosiones de Barič.`,
    context: "El movimiento estudiantil serbio creció con las protestas contra la corrupción y pasó en 2026 de las calles a ganar la mayoría parlamentaria.",
    whyItMatters: "Puede cerrar el ciclo político que Vučić dominó durante más de una década en un país clave de los Balcanes.",
    consequences: "El resultado influirá en las investigaciones por corrupción y en el equilibrio de Serbia entre la Unión Europea y Rusia.",
    mexicoImpact: "Sin efecto directo. Es un caso relevante de un movimiento juvenil sin partido tradicional que llega al poder por la vía electoral.",
    mapEvent: { lat: 44.7866, lng: 20.4489, kind: "evento", label: "Belgrado, Serbia" },
    sources: [
      src("RFE/RL — Amid Security Concerns After Deadly Blasts, Serbia Votes For New President", "https://www.rferl.org/a/serbia-presidential-election-explosions-vucic-protests/33928622.html"),
      src("Euronews — Serbians head to the polls as voting gets underway in presidential election", "https://www.euronews.com/2026/12/27/serbians-head-to-the-polls-as-voting-gets-underway-in-presidential-election"),
      src("News4Jax (AP) — Serbia votes in presidential election in the wake of deadly factory blasts", "https://www.news4jax.com/news/world/2026/12/27/polls-open-in-serbias-presidential-vote-held-in-the-wake-of-explosives-factory-blasts/"),
      src("Al Jazeera — What to expect as Serbia heads to key presidential election?", "https://www.aljazeera.com/news/2026/12/26/what-to-expect-as-serbia-heads-to-key-presidential-election"),
      src("N+ — Votan en Serbia por nuevo presidente y esperan triunfo de movimiento estudiantil", "https://www.nmas.com.mx/internacional/serbia-eleccion-presidencial-votan-hoy-movimiento-estudianttil-universitario-radomir-saicic-rusia/"),
      src("Nacionale — Who is running in Serbia's presidential election?", "https://www.nacionale.com/en/articles/who-is-running-serbia-presidential-election-2026-saicic-dacic-karic-results-runoff"),
      src("France 24 — Polls close in Serbia's presidential election with student-backed candidate seen as favorite", "https://www.france24.com/en/europe/20261227-polls-close-in-serbia-s-presidential-election-with-student-backed-candidate-seen-as-favorite"),
      src("B92 — Cierran las casillas; el conteo de votos está en curso (en serbio)", "https://www.b92.net/info/politika/296984/predsednicki-izbori-u-srbiji-2026/vest"),
      src("Aaj News — Serbians vote in presidential election overshadowed by deadly blast", "https://english.aaj.tv/news/330486608/serbians-vote-in-presidential-election-overshadowed-by-deadly-blast"),
      src("021.rs — Kreni-Promeni felicita a Saičić por la victoria (en serbio)", "https://www.021.rs/info/srbija/466132/kreni-promeni-cestitao-saicicu-na-pobedi-imao-vise-glasova-nego-tomislav-nikolic"),
      src("Albeu — Serbian citizens vote today for a new president, with three candidates in the race", "https://albeu.com/english/serbian-citizens-vote-today-for-a-new-president-with-three-candidates-in-the-race-vucics-party-boycotts-election/1156103/"),
      src("Tanjug — RIK: con 50.39% de las casillas procesadas, Saičić obtiene 82.75% (en serbio)", "https://www.tanjug.rs/srbija/politika/309808/rik-na-osnovu-5039-odsto-obradenih-birackih-mesta-saicic-osvojio-8275-odsto/vest"),
      src("Mondo — Resultados de la RIK con la mitad de las casillas (en serbio)", "https://mondo.rs/Info/Politika/a2332794/rik-o-rezultatima-predsednickih-izbora-na-osnovu-50-odsto-obradjenih-birackih-mesta.html"),
      src("RTÉ — Saicic wins Serbian presidential election in low turnout", "https://www.rte.ie/news/world/2026/1228/1604147-serbian-presidential-election/"),
      src("BTA — Student Movement Candidate Saicic Wins Serbia's Presidential Election by Landslide, Preliminary Results Show", "https://www.bta.bg/en/news/balkans/1274098-polling-stations-close-in-serbia-s-early-presidential-election-amid-low-turnout"),
      src("PBS — Serbia's student movement says its candidate Radomir Saicic won the presidential election", "https://www.pbs.org/newshour/world/serbia-votes-in-presidential-election-as-students-remove-parts-of-vucics-power-structure"),
      src("Time News — Student List Says Saicic Won Serbia Election With 86.6 Percent", "https://time.news/student-list-saicic-won-serbia-election-86-6-percent"),
      src("WTOP (AP) — Early official tally confirms student candidate Saicic won Serbia presidency", "https://wtop.com/national/2026/12/early-official-tally-confirms-student-candidate-saicic-won-serbia-presidency/"),
      src("Euronews — Radomir Saičić vows to be president for all after election win", "https://euronews.com/2026/12/28/student-movement-backed-radomir-saicic-wins-serbian-presidency-vows-to-be-president-for-al"),
      src("Kyiv Post — Chemistry Professor Wins 85% to Become Serbia's President", "https://www.kyivpost.com/post/94092"),
      src("112.ua — Radomir Saičić wins with record 84.7%", "https://112.ua/en/radomir-saicic-zdobuv-peremogu-na-prezidentskih-viborah-u-serbii-z-rekordnimi-847-golosiv-207581"),
    ],
    developing: false, authorName: DESK, authorRole: "Europa",
  },
  {
    at: "2026-12-27T12:55:00Z", eventDate: "2026-12-26T04:00:00Z", slug: "palmarito-tochapan-puebla-explosion-pirotecnia-navidad-34-puestos-tres-heridos", kind: "noticia",
    title: "Explosión de pirotecnia en Palmarito Tochapan, Puebla, deja tres heridos y 34 puestos destruidos",
    subtitle: "Los puestos de cohetes no tenían permiso. El gobernador contradijo al ayuntamiento, que había negado que hubiera lesionados.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Puebla", "Palmarito Tochapan", "Quecholac", "pirotecnia", "Alejandro Armenta", "Protección Civil"],
    summary: [
      "Ocurrió la noche del 25 de diciembre en una junta auxiliar de Quecholac.",
      "No hay muertos; una persona seguía hospitalizada y estable.",
      "El gobierno estatal ofreció apoyos a familias y comerciantes.",
    ],
    body: `[HECHO] Una explosión de pirotecnia arrasó un tianguis navideño en Palmarito Tochapan, junta auxiliar de Quecholac, Puebla, la noche del viernes 25 de diciembre. Dejó tres heridos y 34 puestos destruidos, según Proceso, Zócalo y Ángulo 7. No se reportan muertos.

[HECHO] Una de las personas lesionadas seguía hospitalizada y estable, según el gobierno estatal.

## Dos versiones oficiales

[HECHO] El ayuntamiento de Quecholac dijo al principio que no había heridos ni fallecidos, según Milenio. El gobernador Alejandro Armenta lo desmintió y confirmó tres lesionados, según Diario Cambio.

## Puestos sin permiso

[HECHO] Los puestos de pirotecnia no tenían autorización para vender, según informó Protección Civil estatal. También se quemaron locales de adornos navideños y de ropa.

[EN DESARROLLO] La causa no está confirmada. Varios medios difundieron un video en el que las chispas de un «torito» habrían iniciado el fuego, pero en los reportes consultados no hay un dictamen oficial.

[EN DESARROLLO] El número de inmuebles dañados tampoco coincide: unos reportes hablan de 17 locales y dos viviendas; Proceso, de 53 inmuebles.

## Los apoyos

[DECLARACIÓN: Alejandro Armenta] El gobernador anunció un censo y apoyos para reparar viviendas y reponer mercancía, según El Universal Puebla y Crónica. Las fechas de entrega que dan los medios varían entre el lunes 28 y el martes 29.

[ANÁLISIS] El caso repite un patrón conocido: venta de cohetes sin permiso, en un espacio lleno de gente y en plena temporada alta. La pregunta de fondo es quién permitió que 20 puestos operaran frente a la parroquia sin autorización.

[ANÁLISIS] Que el municipio negara heridos que después confirmó el estado también es grave. En una emergencia, un dato oficial equivocado puede retrasar la ayuda.

## Qué sigue

[ANÁLISIS] Faltan el dictamen sobre el origen y saber si habrá sanciones para vendedores o funcionarios. El riesgo sigue presente: la noche de Año Nuevo es otra de las fechas de mayor venta de pirotecnia.`,
    context: "En estos días hubo otros casos ligados a la pirotecnia: un joven murió en la alcaldía Gustavo A. Madero, y un incendio en León dejó a una pareja muerta y se investiga esa posible causa.",
    whyItMatters: "Expone fallas de supervisión en la venta de pirotecnia a unos días de Año Nuevo.",
    consequences: "Se espera el pago de apoyos y una posible investigación sobre los permisos y la respuesta municipal.",
    mexicoImpact: "La venta irregular de pirotecnia es un riesgo en muchos municipios. Conviene evitar los puestos sin permiso y mantener los cohetes lejos de mercados y templos.",
    mapEvent: { lat: 18.90, lng: -97.62, kind: "evento", label: "Palmarito Tochapan, Quecholac, Puebla (ubicación aproximada)" },
    sources: [
      src("Proceso — Explosión de pirotecnia en Puebla daña 53 inmuebles, destruye 34 puestos y deja 3 heridos", "https://www.proceso.com.mx/nacional/estados/2026/12/26/explosion-de-pirotecnia-en-puebla-dana-53-inmuebles-destruye-34-puestos-y-deja-3-heridos-386153.html"),
      src("Zócalo — Explosión de pirotecnia en mercado de Palmarito, Puebla, deja tres heridos y arrasa con comercios", "https://www.zocalo.com.mx/explosion-de-pirotecnia-en-mercado-de-palmarito-puebla-deja-tres-heridos-y-arrasa-con-comercios"),
      src("Ángulo 7 — Explosión en Palmarito Tochapan consume 34 puestos de pirotecnia; Armenta promete apoyos", "https://www.angulo7.com.mx/2026/municipios/centro/explosion-en-palmarito-tochapan-consume-34-puestos-de-pirotecnia-armenta-promete-apoyos/743838/"),
      src("Diario Cambio — Armenta desmiente al Ayuntamiento de Quecholac por explosión de pirotecnia: confirma tres lesionados", "https://www.diariocambio.com.mx/2026/puebla/armenta-desmiente-al-ayuntamiento-de-quecholac-por-explosion-de-pirotecnia-confirma-tres-lesionados/"),
      src("Milenio — Explota puesto ambulante de pirotecnia en Palmarito Tochapan, Puebla", "https://www.milenio.com/comunidad/explota-puesto-ambulante-pirotecnia-palmarito-tochapan-puebla"),
      src("El Universal Puebla — Gobierno de Puebla apoyará a familias y comerciantes afectados por explosión en Palmarito Tochapan", "https://www.eluniversalpuebla.com.mx/estado/gobierno-de-puebla-apoyara-a-familias-y-comerciantes-afectados-por-explosion-en-palmarito-tochapan/"),
      src("Crónica — Armenta supervisa atención integral a familias afectadas por explosión de pirotecnia en Quecholac", "https://www.cronica.com.mx/estados/2026/12/26/armenta-supervisa-atencion-integral-a-familias-afectadas-por-explosion-de-pirotecnia-en-quecholac/"),
    ],
    developing: true, authorName: DESK, authorRole: "México",
  },
  {
    at: "2026-12-27T12:55:00Z", eventDate: "2026-12-26T12:00:00Z", slug: "detienen-la-cigarra-izac-n-puebla-veracruz-marina-mexico-tuxpan", kind: "breve",
    title: "Detienen a «La Cigarra», presunto generador de violencia entre Puebla y Veracruz",
    subtitle: "La policía de Puebla y la Marina lo capturaron en la carretera México–Tuxpan, en el municipio de Venustiano Carranza.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Puebla", "Veracruz", "La Cigarra", "Marina", "Sierra Norte", "Poza Rica"],
    summary: [
      "El detenido es Izac «N», de 45 años.",
      "Le aseguraron un arma de fuego y envoltorios con posible droga.",
      "Las autoridades lo ubican en Xicotepec, Venustiano Carranza, Tihuatlán y Poza Rica.",
    ],
    body: `[HECHO] La policía estatal de Puebla y la Secretaría de Marina detuvieron a Izac «N», de 45 años, alias «La Cigarra», en la carretera federal México–Tuxpan, a la altura de Villa Lázaro Cárdenas, municipio de Venustiano Carranza. Así lo informaron N+, Ángulo 7 y El Universal Puebla el sábado 26 de diciembre.

[HECHO] Le aseguraron un arma de fuego y varios envoltorios con posibles sustancias ilícitas, según los reportes, que se basan en información de la Secretaría de Seguridad Pública estatal.

## De qué se le señala

[DECLARACIÓN: Secretaría de Seguridad Pública de Puebla] Lo presenta como presunto generador de violencia con actividad en Xicotepec y Venustiano Carranza, en Puebla, y en Tihuatlán y Poza Rica, en Veracruz, según N+ y Ángulo 7.

[EN DESARROLLO] No está claro a qué grupo pertenecería ni si tenía órdenes de aprehensión vigentes. Los medios consultados no coinciden o no lo precisan. Ángulo 7 aclaró que en redes se mezcló este caso con otro operativo en el mismo municipio, con dos detenidos.

[HECHO] La detención no es una condena. Izac «N» conserva la presunción de inocencia.

## Por qué importa la zona

[ANÁLISIS] La carretera México–Tuxpan une el centro del país con el Golfo y atraviesa el límite entre los dos estados. Ese tipo de frontera beneficia a los grupos criminales, porque pueden moverse de una jurisdicción a otra. Que participe la Marina ayuda a cerrar ese hueco.

[ANÁLISIS] El valor real de la captura dependerá de lo que siga. La etiqueta de «generador de violencia» la ponen las autoridades y no equivale a un delito. Habrá que ver qué le imputa la Fiscalía y si un juez lo vincula a proceso.`,
    context: "La Sierra Norte de Puebla y el norte de Veracruz comparten rutas carreteras y operativos de seguridad contra grupos que actúan en ambos estados.",
    whyItMatters: "Afecta a una zona de paso entre el centro del país y los puertos del Golfo.",
    consequences: "La Fiscalía debe definir su situación jurídica. No se descartan más operativos en la zona.",
    mexicoImpact: "El corredor México–Tuxpan es una vía clave para el comercio y el turismo de fin de año.",
    mapEvent: { lat: 20.47, lng: -97.70, kind: "evento", label: "Venustiano Carranza, Puebla (ubicación aproximada)" },
    sources: [
      src("N+ — Capturan a «La Cigarra», presunto generador de violencia en Sierra Norte de Puebla", "https://www.nmas.com.mx/puebla/seguridad/izac-n-la-cigarra-generador-violencia-detenido-villa-lazaro-cardenas-venustiano-carranza-puebla/"),
      src("Ángulo 7 — Detienen a Izac N., «La Cigarra», en operativo de SSP y Marina entre Puebla y Veracruz", "https://www.angulo7.com.mx/2026/municipios/sierra-norte/detienen-a-izac-n-la-cigarra-en-operativo-de-ssp-y-marina-entre-puebla-y-veracruz/743853/"),
      src("El Universal Puebla — Cae «La Cigarra» en Puebla, lo señalan como generador de violencia en dos estados", "https://www.eluniversalpuebla.com.mx/estado/cae-la-cigarra-en-puebla-lo-senalan-como-generador-de-violencia-en-dos-estados/"),
      src("El Popular — Detienen a «La Cigarra», presunto generador de violencia en Sierra Norte", "https://elpopular.mx/secciones/seguridad/2026/12/26/detienen-a-la-cigarra-presunto-generador-de-violencia-en-sierra-norte"),
    ],
    developing: false, authorName: DESK, authorRole: "México",
  },
  {
    at: "2026-12-27T19:55:00Z", slug: "mexico-sre-rechaza-intervencion-militar-cuba-comunicado-27-diciembre-2026", kind: "noticia", featured: true,
    title: "México rechaza cualquier intervención militar en Cuba y pide diálogo",
    subtitle: "La Cancillería fijó la postura en un comunicado que no menciona por su nombre a Estados Unidos ni a Donald Trump.",
    category: "diplomacia", regions: ["mexico", "america-latina", "estados-unidos-canada"], countries: ["MEX", "CUB", "USA"], tags: ["SRE", "Cuba", "Roberto Velasco", "política exterior", "embargo", "ONU"],
    summary: [
      "La SRE invocó la Constitución y la Carta de la ONU.",
      "México respalda el fin del embargo y mantendrá la ayuda humanitaria a la isla.",
      "Trump dijo el 24 de diciembre que decidirá en las próximas semanas si actúa.",
    ],
    body: `[HECHO] La Secretaría de Relaciones Exteriores publicó este domingo 27 de diciembre un comunicado en el que rechaza cualquier intervención militar en Cuba y pide resolver las diferencias por la vía diplomática, según El Universal, Infobae México y La Razón.

[DECLARACIÓN: Secretaría de Relaciones Exteriores] El gobierno expresó su «firme rechazo a la amenaza o al uso de la fuerza, incluida cualquier intervención militar», según La Razón y CiberCuba.

## En qué se apoya

[HECHO] El texto cita el artículo 89, fracción X, de la Constitución, que fija los principios de la política exterior, y la Carta de la ONU, según Radio Fórmula y El Universal. Entre esos principios están la autodeterminación de los pueblos y la no intervención.

[HECHO] México también respaldó el fin del embargo estadounidense, conforme a la resolución 81/7 de la Asamblea General de la ONU, según XEU y El Imparcial. Además, dijo que seguirá enviando asistencia humanitaria a la isla.

## El momento

[HECHO] El comunicado llega tres días después de que Trump dijera que resolverá en las próximas semanas si es necesaria una acción militar contra Cuba. En estos días se ha reportado también la llegada de aviones cisterna a Florida y la presencia de un buque de la Armada estadounidense frente a la costa cubana.

[HECHO] El documento no menciona directamente a Estados Unidos, según La Razón, ni a Trump, de acuerdo con CiberCuba.

## Cómo leerlo

[ANÁLISIS] La postura no es nueva: repite la línea histórica de México sobre Cuba. Lo relevante es que se emita por escrito, en domingo y sin conferencia presidencial, cuando crece la especulación sobre un ataque.

[ANÁLISIS] Omitir a Washington por su nombre parece deliberado. Permite marcar distancia sin abrir un pleito directo con el principal socio comercial del país. El margen es estrecho: si hubiera una acción militar, México tendría que decidir si pasa de los principios a medidas concretas.

## Qué sigue

[ANÁLISIS] La presidenta Claudia Sheinbaum retoma sus conferencias matutinas el lunes 28 de diciembre, y es probable que el tema aparezca. También habrá que ver si otros gobiernos de la región adoptan una posición parecida.`,
    context: "México ha mantenido relaciones con Cuba sin interrupción y envía a la isla alimentos, medicinas y otros insumos.",
    whyItMatters: "Fija por escrito la posición mexicana antes de una posible decisión militar de Washington.",
    consequences: "Puede influir en la postura de otros países de América Latina y agregar un punto de fricción con Estados Unidos.",
    mexicoImpact: "Un conflicto en Cuba afectaría la migración, el tráfico aéreo y marítimo del Caribe y la relación con Estados Unidos.",
    mapEvent: { lat: 19.4361, lng: -99.1450, kind: "diplomacia", label: "Secretaría de Relaciones Exteriores, Ciudad de México" },
    sources: [
      src("El Universal — México reafirma compromiso con soberanía de Cuba: SRE", "https://www.eluniversal.com.mx/nacion/mexico-reafirma-compromiso-con-soberania-de-cuba-canciller-velasco-rechaza-uso-de-la-fuerza/"),
      src("La Razón — Gobierno de México reitera su «firme rechazo» a posible intervención militar en Cuba", "https://www.razon.com.mx/mexico/2026/12/27/gobierno-de-mexico-reitera-su-firme-rechazo-a-posible-intervencion-militar-en-cuba/"),
      src("Infobae México — México reafirma su respaldo a la soberanía de Cuba y a la paz regional", "https://www.infobae.com/mexico/2026/12/27/mexico-reafirma-su-respaldo-a-la-soberania-de-cuba-y-a-la-paz-regional/"),
      src("Radio Fórmula — México rechaza intervención militar en Cuba y América Latina; respalda fin del bloqueo económico", "https://www.radioformula.com.mx/politica/mexico-rechaza-intervencion-militar-en-cuba-y-america-latina-respalda-fin-del-bloqueo-economico-20261227-0007.html"),
      src("El Imparcial — México rechaza cualquier amenaza de intervención militar en Cuba y pide resolver las diferencias por la vía diplomática", "https://www.elimparcial.com/mexico/2026/12/27/mexico-rechaza-cualquier-amenaza-de-intervencion-militar-en-cuba-y-pide-resolver-las-diferencias-por-la-via-diplomatica/"),
      src("XEU — México reitera rechazo a cualquier intervención militar en Cuba: SRE", "https://xeu.mx/internacional/1445098/mexico-reitera-rechazo-a-cualquier-intervencin-militar-en-cuba-sre"),
      src("CiberCuba — México fija su posición oficial ante una posible intervención militar de EE.UU. en Cuba", "https://www.cibercuba.com/noticias/2026-12-27-u1-e135253-s27061-nid349286-mexico-fija-posicion-oficial-posible-intervencion"),
      src("24 Horas — Claudia Sheinbaum suspende mañaneras por Navidad; ¿cuándo reanuda actividades?", "https://24-horas.mx/mexico/claudia-sheinbaum-suspende-mananeras-por-navidad-cuando-reanuda-actividades/"),
    ],
    developing: false, authorName: DESK, authorRole: "México",
  },
  {
    at: "2026-12-27T19:55:00Z", slug: "yemen-ataque-mercado-mafraq-taiz-18-muertos-huties-arabia-saudita-gobierno", kind: "noticia",
    title: "Un ataque contra un mercado en Taiz, Yemen, deja 18 muertos según los hutíes",
    subtitle: "El grupo culpa a Arabia Saudita. Las fuerzas del gobierno yemení dicen que cayó un misil hutí. Nadie ha verificado las versiones.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["YEM", "SAU"], tags: ["Yemen", "Taiz", "hutíes", "Arabia Saudita", "asedio", "crisis humanitaria"],
    summary: [
      "La cifra viene solo de medios hutíes: primero hablaron de 11 muertos y después de 18.",
      "También reportan 21 heridos en el mercado de Mafraq.",
      "Cerca de un millón de personas están atrapadas en la ciudad sitiada.",
    ],
    body: `[HECHO] Un mercado de Taiz, en el suroeste de Yemen, fue alcanzado por un ataque este domingo 27 de diciembre, según The Jerusalem Post (Reuters) y The New Arab (AFP). Las dos partes del conflicto se acusan entre sí.

## Las cifras

[EN DESARROLLO] El balance no está verificado de forma independiente. El canal Al Masirah, controlado por los hutíes, informó primero de 11 muertos y 21 heridos, según The Jerusalem Post (Reuters). Más tarde elevó la cifra a 18 muertos, según The New Arab (AFP) y Middle East Eye.

## Dos versiones

[DECLARACIÓN: hutíes] Afirman que aviones sauditas bombardearon el mercado de Mafraq, según The New Arab (AFP) y The Jerusalem Post (Reuters).

[DECLARACIÓN: fuerzas del gobierno yemení] Sostienen que uno de los misiles disparados por los hutíes cayó sobre el mercado, según The New Arab (AFP) y The Standard. No dieron un número de víctimas.

[EN DESARROLLO] En los reportes consultados no aparece una respuesta pública de Arabia Saudita sobre este ataque.

## Una ciudad cercada

[HECHO] Los hutíes mantienen rodeada a Taiz y alrededor de un millón de personas siguen dentro, según The New Arab (AFP) y NewsBytes. La ONU ha advertido que el asedio puede provocar una hambruna, según Al Jazeera.

[HECHO] No es el primer mercado golpeado. A principios de noviembre, otro ataque en Taiz dejó 30 muertos, según el recuento hutí citado por Middle East Eye y Latin Times. También entonces cada bando culpó al otro.

## Cómo leerlo

[ANÁLISIS] Mientras no haya observadores en el terreno, ninguna de las dos versiones puede darse por buena. Los dos bandos tienen motivos para culpar al contrario y ambos han usado armas capaces de causar ese daño.

[ANÁLISIS] Lo que sí está claro es el costo para los civiles. Los mercados son de los pocos lugares donde una población sitiada consigue alimentos, y cada ataque reduce aún más ese acceso.

## Qué sigue

[ANÁLISIS] Habrá que ver si la ONU o la Cruz Roja logran entrar a la ciudad y si alguna organización independiente documenta el ataque.`,
    context: "Taiz es una de las mayores ciudades de Yemen. La guerra entre los hutíes y el gobierno reconocido, apoyado por Arabia Saudita, se reavivó en 2026.",
    whyItMatters: "Puede ser uno de los ataques más graves contra civiles en Taiz desde noviembre.",
    consequences: "Aumenta la presión para abrir un corredor humanitario y el riesgo de represalias entre los hutíes y Arabia Saudita.",
    mexicoImpact: "Sin efecto directo. La escalada entre los hutíes y Arabia Saudita sí influye en el precio del petróleo y en las rutas del mar Rojo.",
    mapEvent: { lat: 13.58, lng: 44.02, kind: "conflicto", label: "Taiz, Yemen (ubicación aproximada)" },
    sources: [
      src("The Jerusalem Post (Reuters) — Eleven killed in Saudi strike in Yemen, Houthi-run TV reports", "https://www.jpost.com/middle-east/article-919508"),
      src("The New Arab (AFP) — Houthis say 18 killed in strike on Taiz, Yemen govt denies blame", "https://www.newarab.com/news/houthis-say-18-killed-strike-taiz-yemen-govt-denies-blame"),
      src("Middle East Eye — Houthis say 18 killed in strike on Taiz, Yemen government denies blame", "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-say-18-killed-strike-taiz-yemen-government-denies-blame"),
      src("The Standard — Houthis say 18 killed in strike on Taiz, Yemen govt denies blame", "https://www.standardmedia.co.ke/world/article/2001564994/houthis-say-18-killed-in-strike-on-taiz-yemen-govt-denies-blame"),
      src("NewsBytes — Taiz market strike kills 18, injures 21 amid blame dispute", "https://www.newsbytesapp.com/news/world/taiz-market-strike-kills-18-injures-21-amid-blame-dispute/tldr"),
      src("Al Jazeera — Saudi-led coalition strikes Houthi targets as UN warns of Taiz famine", "https://www.aljazeera.com/news/2026/12/22/saudi-led-coalition-strikes-houthi-targets-as-un-warns-of-taiz-famine"),
      src("Middle East Eye — Houthis and Yemeni government blame each other for Taiz market attack that killed 30 (noviembre)", "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-and-yemeni-government-blame-each-other-taiz-market-attack-killed"),
      src("Latin Times — 30 Killed at Yemen Market as Houthis and Saudi Forces Trade Blame Over Taiz Strike (noviembre)", "https://www.latintimes.com/yemen-taiz-market-strikes-deaths-601007"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-27T19:55:00Z", slug: "ucrania-ataca-planta-elektrodetal-karachev-misiles-nacionales-fp-7-sapsan", kind: "noticia",
    title: "Ucrania dice que atacó una planta militar rusa solo con misiles propios",
    subtitle: "El blanco sería Elektrodetal, en Briansk, que fabrica piezas para los misiles Iskander y Kinzhal. Rusia reporta daños en viviendas.",
    category: "rusia-ucrania", regions: ["rusia-ucrania"], countries: ["UKR", "RUS"], tags: ["Ucrania", "Rusia", "Briansk", "Karachev", "FP-7", "Sapsan", "Flamingo", "misiles"],
    summary: [
      "Zelenski afirma que es la primera vez que se usan solo misiles ucranianos contra territorio ruso.",
      "Se habrían usado cuatro modelos: FP-5, Neptune, Sapsan y FP-7.",
      "No hay confirmación independiente del daño a la fábrica.",
    ],
    body: `[HECHO] La ciudad rusa de Karachev, en la región de Briansk, fue atacada con misiles ucranianos, según informaron este domingo 27 de diciembre Ukrainska Pravda, The Kyiv Independent y Kyiv Post. Allí se encuentra la planta Elektrodetal.

[DECLARACIÓN: Volodímir Zelenski] El presidente ucraniano dijo que fue el primer ataque contra un objetivo en Rusia hecho solo con misiles de crucero y balísticos de fabricación nacional, según The Kyiv Independent y Kyiv Post.

## Qué armas se habrían usado

[DECLARACIÓN: Volodímir Zelenski] Mencionó cuatro modelos: los de crucero FP-5 Flamingo y Neptune, y los balísticos Sapsan y FP-7, según los mismos medios. No hay una confirmación independiente de que se usaran todos.

## Qué fabrica la planta

[HECHO] Elektrodetal produce conectores eléctricos. Según Ukrainska Pravda y The Kyiv Independent, se usan en los misiles rusos Iskander y Kinzhal.

## La versión rusa

[DECLARACIÓN: Yegor Kovalchuk] El gobernador de Briansk confirmó el ataque contra Karachev y habló de daños en viviendas e infraestructura civil, pero no mencionó la fábrica, según The Kyiv Independent y Kyiv Post.

[EN DESARROLLO] El balance ha cambiado. Los primeros reportes hablaban de tres heridos y 15 casas dañadas; después, la agencia estatal rusa TASS citó al gobernador con más de 160. Tampoco se conoce el daño real en la planta: The Kyiv Independent dice que no pudo verificar el resultado.

## Cómo leerlo

[ANÁLISIS] Lo importante es la autonomía. Varios aliados de Ucrania han puesto límites al uso de sus misiles contra territorio ruso. Con armas propias, Kiev no necesita pedir permiso.

[ANÁLISIS] Conviene ser prudentes con el anuncio. Un ataque con cuatro modelos demuestra capacidad, no producción en serie. Lo que cambiaría la guerra es poder repetirlo cada semana, y eso no está probado.

## Qué sigue

[ANÁLISIS] Las imágenes satelitales de los próximos días pueden aclarar si la planta fue alcanzada. También es probable una respuesta rusa contra la industria militar o la red eléctrica de Ucrania.`,
    context: "El 22 de diciembre, Zelenski anunció que un misil balístico FP-7 había alcanzado un objetivo militar ruso. La tregua de Navidad terminó el día 25.",
    whyItMatters: "Si se confirma, Ucrania tendría una capacidad de ataque de largo alcance menos dependiente de sus aliados.",
    consequences: "Puede obligar a Rusia a reforzar la defensa de sus fábricas y elevar la intensidad de los ataques de ambos lados.",
    mexicoImpact: "El efecto directo es limitado. Una escalada influye en los precios internacionales de energía, granos y fertilizantes.",
    mapEvent: { lat: 53.12, lng: 34.98, kind: "conflicto", label: "Karachev, región de Briansk, Rusia (ubicación aproximada)" },
    sources: [
      src("The Kyiv Independent — Ukraine strikes Russian plant with exclusively domestically produced missiles for first time, Zelensky says", "https://kyivindependent.com/ukrainian-fp-7-missile-reportedly-strikes-russian-electronics-manufacturing-plant-in-bryansk-oblast/"),
      src("Kyiv Post — Zelensky: Ukraine Uses 4 Homegrown Missile Types in First Strike on Russian Military Plant", "https://www.kyivpost.com/post/94061"),
      src("Ukrainska Pravda — Ukrainian missiles strike Russian Elektrodetal plant supplying components for Iskanders and Kinzhals", "https://www.pravda.com.ua/eng/news/2026/12/27/8069589/"),
      src("NV — FP-7 attack on Elektrodetal plant in Karachev — aftermath unclear", "https://english.nv.ua/nation/fp-7-attack-on-elektrodetal-plant-in-karachev-aftermath-unclear-50671176.html"),
      src("Euromaidan Press — Ukraine reportedly aims its homemade ballistic missile at a Russian factory that helps build Iskanders and Kinzhals", "https://euromaidanpress.com/2026/12/27/ukraine-reportedly-aims-its-homemade-ballistic-missile-at-a-russian-factory-that-helps-build-iskanders-and-kinzhals/"),
      src("GMA News — Ukraine strikes Russia using only domestic missiles for first time, Zelenskiy says", "https://www.gmanetwork.com/news/topstories/world/1013865/ukraine-strikes-russia-using-only-domestic-missiles-for-first-time-zelenskiy-says/story/"),
      src("TASS — Over 160 houses damaged in Ukrainian missile attack on Bryansk Region", "https://tass.com/defense/2241703"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-27T19:55:00Z", eventDate: "2026-12-26T18:00:00Z", slug: "israel-protesta-tel-aviv-netanyahu-eisenkot-37-policias-heridos-tolerancia-cero", kind: "noticia",
    title: "Eisenkot promete «tolerancia cero» tras una noche de disturbios en Tel Aviv",
    subtitle: "La protesta convocada por Netanyahu dejó decenas de policías heridos y alrededor de 100 detenidos. Es el tercer sábado seguido.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["ISR"], tags: ["Israel", "Gadi Eisenkot", "Benjamin Netanyahu", "protestas", "Tel Aviv", "Ayalon"],
    summary: [
      "Los manifestantes bajaron a la autopista Ayalon, que tardó más de siete horas en reabrir.",
      "Los servicios de emergencia contaron 123 heridos, 37 de ellos policías.",
      "Netanyahu acusa al gobierno de querer callar la protesta.",
    ],
    body: `[HECHO] Una protesta contra el gobierno israelí terminó en disturbios la noche del sábado 26 de diciembre en Tel Aviv, según Al Jazeera, Haaretz y The Times of Israel. La convocó el ex primer ministro Benjamin Netanyahu. Es el tercer fin de semana consecutivo con violencia.

[HECHO] Los manifestantes rompieron las vallas y bajaron a la autopista Ayalon, una de las principales del país. Encendieron fogatas y lanzaron piedras y pirotecnia, según Haaretz y France 24 (AFP).

## El balance

[HECHO] Hubo 37 policías heridos y cerca de 100 detenidos, según Haaretz, Ynet y el diario Ara. Los servicios de emergencia contaron 123 heridos en total, según Ynet y Clash Report. Los primeros reportes daban cifras menores: 31 agentes heridos y 29 detenidos.

## La respuesta del gobierno

[DECLARACIÓN: Gadi Eisenkot] El primer ministro prometió «tolerancia cero» con la violencia y mano firme contra los responsables, según Al Jazeera y Ynet. También defendió el derecho a protestar.

[DECLARACIÓN: Benjamin Netanyahu] Dijo que no hay lugar para la violencia, pero acusó al gobierno de intentar silenciar una protesta que considera justificada, según The Jerusalem Post y Al Jazeera.

## Por qué protestan

[HECHO] Eisenkot asumió el 10 de diciembre con un gobierno de minoría que cuenta con apoyo externo de diputados árabes. Netanyahu y sus aliados cuestionan esa alianza. Durante la marcha se corearon consignas contra los árabes, según Haaretz y The Times of Israel.

## Cómo leerlo

[ANÁLISIS] La violencia crece cada semana: el sábado anterior hubo 29 agentes heridos. Eso pone a Eisenkot ante un problema delicado. Una respuesta débil anima a los más radicales, y una dura refuerza el discurso de Netanyahu de que lo quieren callar.

[ANÁLISIS] El momento también pesa. El mismo día, Israel mató al jefe militar de Hezbolá, y un frente externo activo coincide con una crisis de orden público dentro del país.

## Qué sigue

[ANÁLISIS] La prueba será el próximo sábado. Habrá que ver si se convoca otra marcha, qué operativo despliega la policía y si los detenidos enfrentan cargos.`,
    context: "Eisenkot, exjefe del Estado Mayor, desplazó a Netanyahu tras las elecciones de 2026. Su gobierno no alcanza la mayoría de 61 escaños.",
    whyItMatters: "La transición política en Israel enfrenta una crisis de orden público que se agrava en plena tensión regional.",
    consequences: "Podría debilitar a un gobierno de minoría y condicionar sus decisiones sobre Líbano, Gaza e Irán.",
    mexicoImpact: "Sin efecto directo. La estabilidad de Israel influye en el riesgo de la región y, por esa vía, en el precio del petróleo.",
    mapEvent: { lat: 32.0731, lng: 34.7925, kind: "tension", label: "Tel Aviv, Israel" },
    sources: [
      src("Haaretz — Pro-Netanyahu Tel Aviv Rally Erupts Into Riots: Over 100 Arrested, 37 Police Officers Wounded", "https://www.haaretz.com/israel-news/israel-politics/2026-12-27/ty-article/.premium/100-arrested-31-officers-wounded-as-pro-netanyahu-rally-erupts-into-riots/000001a2-b52a-da91-afeb-fdbfb5f50000"),
      src("Al Jazeera — Israel's Eisenkot vows 'firm hand' after violence at Netanyahu rally", "https://www.aljazeera.com/news/2026/12/26/netanyahu-rallies-thousands-against-israels-new-government-in-tel-aviv"),
      src("Ynet — About 100 arrested, 123 injured as anti-government protests erupt into violence in Tel Aviv", "https://www.ynetnews.com/article/rkydett117x"),
      src("The Times of Israel — Hours of rioting for 3rd week as Netanyahu tells rally Eisenkot plans Iran-style dictatorship", "https://www.timesofisrael.com/hours-of-rioting-for-3rd-week-as-netanyahu-tells-rally-eisenkot-plans-iran-style-dictatorship/"),
      src("The Jerusalem Post — Anti-Eisenkot protests resume in Israel amid fears of anti-Arab violence", "https://www.jpost.com/israel-news/politics-and-diplomacy/article-919389"),
      src("France 24 (AFP) — Thousands rally against Israel's new government, sparking clashes with police", "https://www.france24.com/en/live-news/20261226-thousands-rally-in-tel-aviv-against-israel-s-new-govt"),
      src("The Times of Israel — Dec. 26: Right-wing rioters chant anti-Arab slogans, block Tel Aviv roads, clash with cops", "https://timesofisrael.com/liveblog-december-26-2026"),
      src("Ara — 37 police officers injured and a hundred arrested in the violent protests by Netanyahu's supporters", "https://en.ara.cat/international/37-police-officers-injured-and-hundred-arrested-in-the-violent-protests-by-netanyahu-s-supporters-in-israel_1_5954765.html"),
      src("Clash Report — Tel Aviv Protests: Eisenkot Vows \"Firm Hand\" After 123 Are Injured", "https://clashreport.com/world/articles/eisenkot-vows-firm-hand-after-protests-leave-123-hurt-about-100-arrested-3einh5y4hr1"),
    ],
    developing: false, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-27T19:55:00Z", slug: "bolsas-golfo-caen-27-diciembre-2026-tadawul-9765-buque-tanque-jubail", kind: "noticia",
    title: "La bolsa saudita cae 0.66% tras dos ataques a buques tanque cerca de Jubail",
    subtitle: "El índice Tadawul cerró en 9,765 puntos el domingo. Aramco perdió 0.8%. Es la primera señal de los mercados antes de la apertura del lunes.",
    category: "trading", regions: ["medio-oriente"], countries: ["SAU", "QAT", "KWT"], tags: ["Tadawul", "Arabia Saudita", "Aramco", "Jubail", "petróleo", "bolsas", "UKMTO"],
    summary: [
      "La mayoría de las bolsas del Golfo Pérsico terminó a la baja.",
      "Dos buques tanque fueron alcanzados por proyectiles en dos días; las tripulaciones están a salvo.",
      "Nadie ha sido señalado de manera oficial como responsable.",
    ],
    body: `[HECHO] El índice general de la bolsa saudita bajó 0.66% este domingo 27 de diciembre y cerró en 9,765 puntos, según Arab News e Investing.com. Las bolsas de la región operan en domingo, cuando los grandes mercados están cerrados.

[HECHO] Aramco, la petrolera estatal, perdió 0.8% y la minera Maaden, 1.5%, según Daily Pioneer (Reuters) y GSM Global News. Catar retrocedió 0.1% y Kuwait, 0.2%. Baréin y Omán subieron.

## Los ataques en el mar

[HECHO] Un buque tanque fue alcanzado por un proyectil no identificado la noche del 26 de diciembre, a 69 millas náuticas al noreste de Jubail, según la agencia británica de seguridad marítima UKMTO, citada por The Intelligent y Business Upturn. El impacto en el cuarto de máquinas provocó un incendio.

[HECHO] El día 25 hubo un caso parecido a 66 millas del mismo puerto, según Iran International y Oil & Gas Middle East. En ambos, la tripulación quedó a salvo. UKMTO no ha identificado a los responsables.

## La tensión con los hutíes

[HECHO] Dos mujeres murieron y 24 personas resultaron heridas en Riad por los restos de un misil hutí interceptado, informó el sábado la Defensa Civil saudita, según Arab News, Gulf News y The Defense Post.

## Cómo leerlo

[ANÁLISIS] La caída es moderada. Los inversionistas reaccionan al riesgo, pero no descuentan una interrupción grave de las exportaciones. Con poco volumen por las fiestas, además, los movimientos dicen menos de lo habitual.

[ANÁLISIS] El punto por vigilar es la ubicación. Jubail es un gran centro industrial y petrolero saudita dentro del Golfo Pérsico, lejos del estrecho de Ormuz. Si los ataques se vuelven frecuentes ahí, subirían los seguros y los fletes aunque el estrecho siga transitable.

## Qué sigue

[ANÁLISIS] El petróleo reanuda operaciones la noche del domingo en América. Esa apertura mostrará si el mercado considera estos ataques un hecho aislado o el inicio de otra fase.

${INVEST}`,
    context: "Desde el 22 de diciembre se han multiplicado los ataques contra buques en el Golfo Pérsico y cerca de Omán, en el marco de la guerra con Irán.",
    whyItMatters: "Es el primer termómetro financiero después de un fin de semana de ataques en el mar, en Riad y en Líbano.",
    consequences: "Puede presionar al alza el petróleo, los fletes y los seguros marítimos cuando abran los mercados.",
    mexicoImpact: "Un petróleo más caro eleva los ingresos por exportación de crudo, pero también encarece los combustibles que México importa.",
    mapEvent: { lat: 27.80, lng: 50.60, kind: "tension", label: "Golfo Pérsico, al noreste de Jubail (ubicación aproximada)" },
    sources: [
      src("Arab News — Closing Bell: Saudi main index slips 0.66% to 9,765", "https://arabnews.com/business/closing-bell-saudi-main-index-slips-066-to-9765-3017937"),
      src("Investing.com — Saudi Arabia stocks lower at close of trade; Tadawul All Share down 0.66%", "https://www.investing.com/news/stock-market-news/saudi-arabia-stocks-lower-at-close-of-trade-tadawul-all-share-down-066-5104193"),
      src("Daily Pioneer (Reuters) — Gulf markets fall as tanker attacks, Saudi-Houthi tensions weigh", "https://dailypioneer.com/business/gulf-markets-fall-as-tanker-attacks-saudi-houthi-tensions-weigh"),
      src("GSM Global News — Most Gulf Stock Markets Fall on Sunday", "https://gsmglobalnews.com/article/d20261227-sub15405-gulfmarkets1.html"),
      src("The Intelligent — Unknown projectile strikes tanker off Jubail", "https://theintelligent.co.uk/international/2026/unknown-projectile-strikes-tanker-jubail"),
      src("Business Upturn — Two tanker strikes in two days: Saudi Arabia's Gulf shipping corridor faces fresh security alert", "https://businessupturn.com/asia/middle-east-asia/saudi-arabia/two-tanker-strikes-in-two-days-saudi-arabias-gulf-shipping-corridor-faces-fresh-security-alert/"),
      src("Iran International — Tanker hit by projectile off Saudi Arabia catches fire, UKMTO says", "https://www.iranintl.com/en/202612251455"),
      src("Oil & Gas Middle East — Jubail attack hits tanker 122km out", "https://oilandgasmiddleeast.com/news/jubail-tanker-strike"),
      src("Arab News — Two women killed by falling debris from intercepted Houthi missile in Riyadh: Civil Defense", "https://www.arabnews.com/saudi-arabia/two-women-killed-by-falling-debris-from-intercepted-houthi-missile-in-riyadh-civil-defense-3017856"),
      src("Gulf News — Two women killed, 24 injured by falling Houthi missile debris in Riyadh", "https://gulfnews.com/world/gulf/saudi/two-women-killed-24-injured-by-debris-from-intercepted-houthi-missile-in-riyadh-1.500796910"),
      src("The Defense Post — Saudi Arabia Says Houthi Missile Debris Killed 2 Women in Riyadh", "https://thedefensepost.com/2026/12/27/saudi-arabia-says-houthi-missile-debris-killed-2-women-in-riyadh/"),
    ],
    developing: false, authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-27T19:55:00Z", eventDate: "2026-12-23T12:00:00Z", slug: "mexico-exportaciones-noviembre-2026-crecen-44-3-electronica-ia-superavit-inegi", kind: "analisis",
    title: "Las exportaciones de México crecen 44.3% en noviembre, pero casi todo el impulso viene de la electrónica",
    subtitle: "Los equipos eléctricos y electrónicos se dispararon 119.9% por la demanda de centros de datos. Las automotrices avanzaron 0.7%.",
    category: "comercio", regions: ["mexico", "estados-unidos-canada"], countries: ["MEX", "USA"], tags: ["Inegi", "exportaciones", "balanza comercial", "inteligencia artificial", "electrónica", "industria automotriz"],
    summary: [
      "El país exportó 81,321 millones de dólares en el mes.",
      "La balanza tuvo un superávit de 1,258 millones, el segundo mes seguido con saldo positivo.",
      "Entre enero y noviembre el superávit suma 10,810 millones de dólares.",
    ],
    body: `[HECHO] México exportó mercancías por 81,321.3 millones de dólares en noviembre, un aumento anual de 44.3%, según las cifras oportunas que el Inegi publicó el 23 de diciembre y que recogen La Jornada, Debate y Mundo Ejecutivo.

[HECHO] La balanza comercial registró un superávit de 1,258 millones de dólares, según Debate y PyMEnoticias. En los primeros once meses del año, el saldo a favor llegó a 10,810 millones; en el mismo periodo de 2025 había un déficit.

## De dónde sale el crecimiento

[HECHO] Las exportaciones de equipos y aparatos eléctricos y electrónicos subieron 119.9% anual, según La Jornada y Mundo Ejecutivo. El impulso se atribuye a la demanda de equipo para centros de datos de inteligencia artificial en Estados Unidos, de acuerdo con La Jornada de Oriente e International Business Times México.

[HECHO] En contraste, las exportaciones automotrices crecieron apenas 0.7%, según Transporte.mx, que cita la tabla del Inegi.

## Cómo leerlo

[ANÁLISIS] El titular es muy bueno, pero el crecimiento está concentrado. Una sola familia de productos explica la mayor parte del salto, mientras que el sector automotriz, el que más empleo industrial genera, está casi estancado.

[ANÁLISIS] También importa cuánto valor se queda en el país. Muchos de los componentes de un servidor son importados y aquí se ensamblan y prueban. Por eso un aumento de 44% en las exportaciones no equivale a un aumento parecido en salarios, proveedores o recaudación.

[ANÁLISIS] El riesgo es la dependencia. Si las empresas tecnológicas de Estados Unidos recortan la inversión en centros de datos, o si Washington cambia las reglas arancelarias para estos equipos, el efecto en las cifras mexicanas sería rápido.

## Qué sigue

[ANÁLISIS] Hay tres cosas por vigilar en 2027: el ritmo de inversión en inteligencia artificial, la relación comercial con Estados Unidos y si la industria automotriz recupera impulso. Atraer a más proveedores de componentes ayudaría a que el auge deje más dentro del país.`,
    context: "Las cifras oportunas del Inegi son preliminares y pueden revisarse. México vende la mayor parte de sus exportaciones a Estados Unidos.",
    whyItMatters: "Muestra que México se volvió proveedor clave del auge de la inteligencia artificial y también cuánto depende de él.",
    consequences: "Da soporte a la economía a corto plazo, con el riesgo de una caída si se enfría la inversión tecnológica en Estados Unidos.",
    mexicoImpact: "Beneficia sobre todo a los estados que ensamblan equipo electrónico. Las regiones automotrices no ven el mismo impulso.",
    sources: [
      src("La Jornada — Las exportaciones de equipos y aparatos eléctricos y electrónicos se dispararon 120 por ciento anual en noviembre", "https://www.jornada.com.mx/noticia/2026/12/23/economia/las-exportaciones-de-equipos-y-aparatos-electricos-y-electronicos-se-dispararon-120-por-ciento-anual-en-noviembre"),
      src("Debate — Exportaciones de México suben 44.3% en noviembre y amplían superávit comercial a 1,258 mdd", "https://www.debate.com.mx/economia/exportaciones-de-mexico-suben-44.3-en-noviembre-y-amplian-superavit-comercial-a-1258-mdd-20261223-0024.html"),
      src("Mundo Ejecutivo — Exportaciones de México crecieron 44.3% en noviembre, impulsadas por los equipos electrónicos", "https://www.mundoejecutivo.com.mx/actualidad/exportaciones-de-mexico-crecieron-44-3-en-noviembre-impulsadas-por-los-equipos-electronicos/"),
      src("Transporte.mx — Exportaciones de noviembre: +44.3% a US$81,321 millones, pero las automotrices solo crecen 0.7%", "https://transporte.mx/exportaciones-mexico-noviembre-2026-suben-44-por-ciento-automotrices-0-7/"),
      src("PyMEnoticias — Superávit comercial de México: 10,810 mdd a noviembre", "https://www.pymenoticias.com/post/mexico-superavit-comercial-noviembre-exportaciones-manufactura"),
      src("La Jornada de Oriente — México mantiene exportación récord para centros de IA de Estados Unidos", "https://www.lajornadadeoriente.com.mx/puebla/mexico-exportacion-record-para-centros-de-ia-de-estados-unidos/"),
      src("International Business Times México — Mexico's Electronic Exports Surge 119.9% on AI Demand", "https://mx.ibtimes.com/mexico-electronic-exports-ai-demand-8683"),
    ],
    developing: false, authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2026-12-27T19:55:00Z", eventDate: "2026-12-26T12:00:00Z", slug: "paribu-robo-13-58-millones-dolares-inyeccion-sql-herramienta-terceros-ia", kind: "noticia",
    title: "Paribu explica el robo de 13.58 millones de dólares: el fallo estaba en una herramienta de seguridad",
    subtitle: "La casa de criptomonedas turca perdió el dinero en 39 retiros y 12 minutos. Su director sospecha que los atacantes usaron inteligencia artificial.",
    category: "tecnologia", regions: ["europa", "medio-oriente"], countries: ["TUR"], tags: ["Paribu", "ciberseguridad", "criptomonedas", "Turquía", "inteligencia artificial", "GitHub"],
    summary: [
      "La entrada fue una inyección SQL en un programa de un proveedor externo.",
      "Los atacantes robaron la sesión de GitHub de un empleado.",
      "La empresa dice que los saldos de los clientes no se vieron afectados.",
    ],
    body: `[HECHO] La plataforma turca de criptomonedas Paribu publicó el 26 de diciembre un informe preliminar sobre el robo de unos 13.58 millones de dólares de una de sus billeteras conectadas a internet, según ShiftDelete, CoinReporter y Phemex.

## Cómo ocurrió

[HECHO] La empresa atribuye la entrada a una inyección SQL en una herramienta de seguridad de un tercero, según ShiftDelete y Phemex. Es una técnica conocida: consiste en introducir instrucciones en un programa que no filtra bien los datos que recibe.

[HECHO] Con ese acceso, los atacantes obtuvieron la sesión de GitHub de un empleado y llegaron a repositorios de código. El dinero salió en 39 operaciones, entre las 22:24 y las 22:36 del 22 de diciembre, según los reportes que citan el informe.

## El papel de la inteligencia artificial

[DECLARACIÓN: Yasin Oral] El director general señaló que la velocidad y la precisión del ataque sugieren el uso de herramientas avanzadas de inteligencia artificial, según ShiftDelete y CoinGabbar.

[EN DESARROLLO] Es una sospecha de la empresa, no un hecho demostrado. El informe tampoco identifica al proveedor de la herramienta vulnerable, según los medios consultados.

## Qué pasa con los clientes

[DECLARACIÓN: Paribu] La empresa asegura que las cuentas y los saldos de los usuarios no fueron comprometidos y que repuso con recursos propios parte de lo perdido, según los medios que citan el informe. No hay una auditoría externa publicada que lo confirme.

## Cómo leerlo

[ANÁLISIS] La lección va más allá de las criptomonedas. El punto débil no fue la billetera, sino un programa contratado para proteger a la empresa. Cada proveedor con acceso interno es otra puerta de entrada.

[ANÁLISIS] También muestra el valor de una sesión abierta. Quien roba esa llave digital puede entrar sin contraseña. Limitar su duración y separar los permisos para mover dinero reduce el daño.

## Qué sigue

[ANÁLISIS] Falta el informe definitivo, el nombre del proveedor y saber si otras empresas usan la misma herramienta. Ese último dato es el más urgente.

${INVEST}`,
    context: "Las billeteras conectadas a internet, o «calientes», permiten retiros rápidos, pero son más vulnerables que las que se guardan sin conexión.",
    whyItMatters: "Ilustra cómo un proveedor externo puede abrir la puerta a un robo millonario en minutos.",
    consequences: "Puede haber demandas contra el proveedor y más exigencias de seguridad para las casas de cambio digitales.",
    mexicoImpact: "Quien use plataformas de criptomonedas en México debería activar la verificación en dos pasos y no dejar en ellas grandes cantidades.",
    sources: [
      src("ShiftDelete — Paribu says AI-assisted hacker took $13.58M via a security tool", "https://shiftdelete.net/en/paribu-preliminary-report-attack-ai-sql-injection-github-cookie"),
      src("CoinReporter — Paribu Links $13.6 Million Hot Wallet Theft to Third-Party Security Flaw", "https://www.coinreporter.io/2026/12/turkey-paribu-links-13-6-million-theft-security-tool-flaw/"),
      src("Phemex — Paribu Hack Report: $13.58M Stolen via SQL Injection", "https://phemex.com/news/article/paribu-releases-preliminary-report-on-1358-million-theft-thirdparty-sql-injection-led-to-key-theft-containment-took-37-minutes-107761"),
      src("CoinGabbar — Paribu AI Attack Report: Yasin Oral Shares Preliminary Findings", "https://www.coingabbar.com/en/paribu-ai-attack-report"),
    ],
    developing: true, authorName: DESK, authorRole: "Tecnología",
  },
  {
    at: "2026-12-27T19:55:00Z", eventDate: "2026-12-26T04:00:00Z", slug: "xalapa-balacera-colonia-plan-de-ayala-navidad-un-muerto-seis-heridos", kind: "breve",
    title: "Una riña vecinal termina en balacera en Xalapa: muere un joven de 24 años",
    subtitle: "Ocurrió la noche de Navidad en la colonia Plan de Ayala. La mayoría de los reportes habla de seis heridos.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Xalapa", "Veracruz", "violencia", "Fiscalía de Veracruz", "Navidad"],
    summary: [
      "El ataque ocurrió la noche del 25 de diciembre.",
      "Los reportes consultados no hablan de detenidos.",
      "La Fiscalía de Veracruz abrió una investigación.",
    ],
    body: `[HECHO] Un joven de 24 años murió en un ataque a balazos la noche del viernes 25 de diciembre en la colonia Plan de Ayala de Xalapa, Veracruz, según López-Dóriga Digital, La Jornada Veracruz e Imagen del Golfo.

[HECHO] La agresión habría comenzado con un pleito entre vecinos. Policías estatales y de la Guardia Nacional acordonaron la zona, y la Fiscalía de Veracruz abrió una carpeta de investigación, según los reportes.

## Lo que falta aclarar

[EN DESARROLLO] El número de heridos no coincide. La Jornada Veracruz, SDP Noticias e Imagen del Golfo hablan de seis; Excélsior, de tres. Tampoco se conoce el motivo exacto de la pelea.

[EN DESARROLLO] Hasta los reportes consultados no había personas detenidas.

## Cómo leerlo

[ANÁLISIS] A diferencia de otros hechos violentos del fin de semana, en este caso no se ha señalado a un grupo criminal. Si se confirma el origen vecinal, el problema de fondo sería otro: la facilidad con la que un pleito cotidiano termina a balazos cuando hay armas a la mano.

[ANÁLISIS] El siguiente paso es saber si la Fiscalía identifica a los agresores y de dónde salió el arma.`,
    context: "El gabinete de seguridad reportó 39 homicidios en el país durante la Nochebuena de 2026.",
    whyItMatters: "Es un caso de violencia armada entre particulares en la capital de Veracruz.",
    consequences: "La Fiscalía deberá identificar a los responsables y aclarar el número de víctimas.",
    mexicoImpact: "Ante una pelea con armas, lo recomendable es resguardarse y llamar al 911. La denuncia anónima se puede hacer al 089.",
    mapEvent: { lat: 19.54, lng: -96.91, kind: "evento", label: "Xalapa, Veracruz (ubicación aproximada)" },
    sources: [
      src("López-Dóriga Digital — Riña vecinal termina en balacera en Xalapa; un joven murió y hay varios heridos", "https://lopezdoriga.com/nacional/rina-vecinal-termina-en-balacera-en-xalapa-un-joven-murio-y-hay-varios-heridos/"),
      src("La Jornada Veracruz — Pleito vecinal en Xalapa termina a balazos y con saldo de un muerto y seis lesionados", "https://jornadaveracruz.com.mx/pleito-vecinal-en-xalapa-termina-a-balazos-y-con-saldo-de-un-muerto-y-seis-lesionados/"),
      src("Excélsior — Riña vecinal deriva en ataque armado que deja un muerto y tres heridos en Xalapa", "https://www.excelsior.com.mx/nacional/rina-vecinal-ataque-armado-xalapa"),
      src("SDP Noticias — Xalapa: balacera deja un muerto y seis heridos tras presunta riña vecinal", "https://www.sdpnoticias.com/estados/veracruz/xalapa-balacera-deja-un-muerto-y-seis-heridos-tras-presunta-rina-vecinal/"),
      src("Imagen del Golfo — Identifican a joven asesinado durante balacera en Xalapa en Navidad; suman seis heridos", "https://imagendelgolfo.mx/xalapa/identifican-a-joven-asesinado-durante-balacera-en-xalapa-en-navidad-suman-seis-heridos-20261226-0011.html"),
    ],
    developing: true, authorName: DESK, authorRole: "México",
  },
  {
    at: "2026-12-28T01:57:00Z", slug: "trump-no-firmara-ley-chips-china-entrara-en-vigor-sin-su-firma", kind: "noticia", featured: true,
    title: "Trump da marcha atrás: no firmará la ley de chips contra China, pero dejará que entre en vigor",
    subtitle: "Tres días antes había prometido firmarla. Ahora dice que es innecesaria y que arruinó una gran compra agrícola china, sin presentar pruebas.",
    category: "tecnologia", regions: ["estados-unidos-canada", "china-asia-pacifico"], countries: ["USA", "CHN"], tags: ["Trump", "chips", "China", "Nvidia", "inteligencia artificial", "exportaciones"],
    summary: [
      "La norma se convertirá en ley sin la firma presidencial al vencer el plazo constitucional.",
      "Los medios sitúan la entrada en vigor el 1 o el 2 de enero.",
      "Pekín había prometido responder si la ley se concretaba.",
    ],
    body: `[HECHO] Donald Trump anunció este domingo 27 de diciembre que no firmará la ley que endurece los controles a la exportación de chips avanzados, pero que permitirá que entre en vigor sin su firma, según The Washington Post, ABC News y Axios.

[HECHO] Es un cambio de postura. El jueves había dicho que la firmaría, según NBC News y SiliconANGLE.

## Qué argumenta

[DECLARACIÓN: Donald Trump] Sostiene que la norma no es necesaria y que causa un daño serio a la relación con China, según Yahoo Finance y The Hill.

[DECLARACIÓN: Donald Trump] También afirma que China se preparaba para duplicar sus compras de productos agrícolas estadounidenses y que la ley acabó con ese pedido, según Fox Business y The Storm Media. No presentó pruebas de ese compromiso.

## Cómo puede ser ley sin firma

[HECHO] El presidente tiene 10 días, sin contar domingos, para firmar o vetar un texto aprobado por el Congreso. Si no hace nada y el Congreso sigue en sesiones, se convierte en ley. El Congreso se lo envió el 21 de diciembre.

[EN DESARROLLO] La fecha exacta no coincide entre los medios: la mayoría habla del 1 de enero y otros, del 2.

## Qué cambia

[HECHO] La ley impide al Departamento de Comercio autorizar la venta a China de los chips de inteligencia artificial más avanzados, como los Blackwell de Nvidia, según Arab News y El Plural. Para otros chips, el gobierno tendrá que avisar antes al Congreso.

[HECHO] La Cámara de Representantes la aprobó por 331 votos a 0 y el Senado, por unanimidad.

[ANÁLISIS] No firmar es un gesto político, no jurídico: la ley tendrá la misma fuerza. Trump evita un veto que el Congreso podía anular y, al mismo tiempo, le dice a Pekín que la decisión no fue suya.

## Qué sigue

[HECHO] El Ministerio de Comercio chino advirtió el 25 de diciembre de caos en las cadenas de suministro y prometió represalias. En los reportes consultados no aparece todavía una reacción al anuncio del domingo.

[ANÁLISIS] El punto por vigilar son las tierras raras. La suspensión de los controles chinos más amplios vence el 10 de enero, pocos días después de que la ley entre en vigor.`,
    context: "La Export Controls Modernization Act se aprobó entre el 20 y el 21 de diciembre, en medio de investigaciones por contrabando de chips de Nvidia hacia China. Trump había advertido que podía provocar una guerra comercial.",
    whyItMatters: "Los límites a la venta de tecnología a China quedan fijados por ley, y no solo por decisión del presidente en turno.",
    consequences: "Puede haber represalias chinas con minerales críticos y más requisitos para los fabricantes de semiconductores.",
    mexicoImpact: "México ensambla servidores y equipo electrónico para Estados Unidos. Una represalia con tierras raras o nuevas reglas de rastreo alcanzarían a esas cadenas.",
    sources: [
      src("The Washington Post — Trump to let chip export restrictions become law without his signature", "https://www.washingtonpost.com/politics/2026/12/27/trump-let-chip-export-restrictions-become-law-without-his-signature/"),
      src("ABC News — Trump says he won't sign chip export control bill but will let it become law", "https://abcnews.com/Politics/trump-sign-chip-export-control-bill-become-law/story?id=139199507"),
      src("Axios — Trump says he'll let chip export bill \"move forward\" but won't sign it", "https://www.axios.com/2026/12/27/trump-chip-exports-china-bill"),
      src("NBC News — In a reversal, Trump says he will not sign export control bill but will allow it to become law", "https://www.nbcnews.com/politics/white-house/trump-wont-sign-ai-chip-export-bill-unanimously-passed-cong-rcna616142"),
      src("SiliconANGLE — Trump flip-flops on chip export bill", "https://siliconangle.com/2026/12/27/trump-flip-flops-on-chip-export-bill-says-he-wont-sign-it-after-all-but-will-allow-it-to-become-law/"),
      src("Yahoo Finance — Trump won't sign chip export control bill, saying it 'does serious damage' to US-China relations", "https://finance.yahoo.com/markets/article/trump-wont-sign-chip-export-control-bill-saying-it-does-serious-damage-to-us-china-relations-221512574.html"),
      src("The Hill — Trump says he will not sign chip export control bill because it's 'not necessary'", "https://thehill.com/homenews/administration/6303235-trump-refuses-sign-export-controll-bill/"),
      src("Fox Business — Trump says he won't sign AI chip export bill, cites damage to farmers and China ties", "https://www.foxbusiness.com/politics/trump-says-he-wont-sign-ai-chip-export-bill-cites-damage-farmers-china-ties"),
      src("The Storm Media — Trump Lets US Chip Curbs Become Law, Says China Farm Deal Is Now Dead", "https://world.storm.mg/articles/1194894"),
      src("Arab News — Trump says he won't sign chips export control bill, but it can become law without him", "https://www.arabnews.com/world/trump-says-he-wont-sign-chips-export-control-bill-but-it-can-become-law-without-him-3017990"),
      src("El Plural — Trump da luz verde a una ley para restringir la venta de chips de inteligencia artificial", "https://elplural.com/politica/internacional/trump-da-luz-verde-ley-restringir-venta-chips-inteligencia-artificial_808279102"),
      src("The Storm Media — China Warns of Chaos as Trump Vows to Sign US Chip Curbs", "https://world.storm.mg/articles/1194597"),
    ],
    developing: true, authorName: DESK, authorRole: "Tecnología",
  },
  {
    at: "2026-12-28T01:57:00Z", updatedAt: "2026-12-28T12:56:00Z", slug: "trump-oportunidad-liberar-cuba-misiles-drones-bruno-rodriguez-responde", kind: "noticia", featured: true,
    title: "Trump dice que hay una «oportunidad de liberar a Cuba»; La Habana niega ser una amenaza",
    subtitle: "Acusó a la isla de acumular misiles y drones, y el canciller cubano lo negó. Horas después, Estados Unidos atacó el puerto de La Habana.",
    category: "geopolitica", regions: ["america-latina", "estados-unidos-canada", "mexico"], countries: ["USA", "CUB", "MEX"], tags: ["Trump", "Cuba", "Bruno Rodríguez", "Díaz-Canel", "Fox News", "drones"],
    summary: [
      "Trump habló el domingo por teléfono con un corresponsal de Fox News.",
      "El canciller Bruno Rodríguez llamó «cínica» la acusación.",
      "Horas después, en la madrugada del lunes 28, Estados Unidos atacó el puerto de La Habana.",
    ],
    body: `[HECHO] Actualización del lunes 28 de diciembre: Estados Unidos atacó en la madrugada instalaciones en el puerto de La Habana, según NBC News e Infobae. Lo que sigue describe la situación previa al ataque. Los detalles están en la nota más reciente de Argus Global 360.

[HECHO] Donald Trump dijo este domingo 27 de diciembre que Estados Unidos tiene una oportunidad de liberar a Cuba, en una entrevista telefónica con el corresponsal de Fox News Trey Yingst. La recogen también Perfil y Diario Red.

[DECLARACIÓN: Donald Trump] Afirmó que el gobierno cubano fabrica y acumula misiles y drones, y que no está contento con esa situación, según Fox News y Perfil.

[HECHO] El presidente no detalló en qué consistiría una posible operación ni cuándo ocurriría, según los mismos medios.

## La respuesta de La Habana

[DECLARACIÓN: Bruno Rodríguez] El canciller cubano rechazó en la red X que su país sea una amenaza militar para Estados Unidos. Calificó la acusación de cínica y peligrosa, y dijo que Cuba tiene el derecho legítimo a defenderse, según CiberCuba y Diario Red.

[DECLARACIÓN: Miguel Díaz-Canel] El presidente cubano sostuvo que no quieren la guerra, pero no le temen, según 24 Horas y Noticiero en Línea.

## Lo que no está claro

[EN DESARROLLO] En los reportes consultados no hay pruebas públicas que respalden la acusación sobre los misiles y drones, ni una verificación independiente.

[ANÁLISIS] El cambio está en el argumento. Hablar de armas en la isla presenta el caso como un asunto de defensa propia, una base distinta de la presión económica que Washington ejerce desde enero. Eso no prueba que haya una decisión tomada.

## El momento

[HECHO] Las palabras llegan después de que varios reportes documentaran la llegada de aviones cisterna a Florida. También el domingo, la cancillería mexicana rechazó cualquier intervención militar en la isla y pidió diálogo.

## Qué sigue

[HECHO] Trump había dicho a NBC News que decidiría en las próximas semanas si hay una acción militar. El martes 29 recibe a mandatarios latinoamericanos del Escudo de las Américas.

[ANÁLISIS] Esa cena será la primera ocasión para medir cuánto respaldo tendría en la región, y si los gobiernos aliados aceptan hablar de Cuba en público.`,
    context: "La tensión creció en diciembre con ejercicios militares cerca de Guantánamo, el envío de aviones a Florida y la advertencia de Trump de que decidiría pronto sobre una acción militar.",
    whyItMatters: "Es la formulación más directa de Trump sobre un cambio de gobierno en Cuba desde que comenzó el despliegue.",
    consequences: "Aumenta la presión sobre los gobiernos de la región para fijar postura y el riesgo de un incidente en el Caribe.",
    mexicoImpact: "México rechazó oficialmente una intervención. Un conflicto a unos 200 kilómetros de Quintana Roo afectaría la migración, el turismo y la relación con Washington.",
    mapEvent: { lat: 23.1136, lng: -82.3666, kind: "tension", label: "La Habana, Cuba" },
    sources: [
      src("Fox News — Trump says US has 'chance to free Cuba' as he warns Iran is 'treading on very dangerous territory'", "https://www.foxnews.com/politics/trump-says-us-has-chance-free-cuba-he-warns-iran-treading-very-dangerous-territory"),
      src("Perfil — Trump acusó a Cuba de producir misiles y drones y dijo que EE.UU. tiene una oportunidad de «liberarla»", "https://perfil.com/internacional/trump-acuso-a-cuba-de-producir-misiles-y-drones-y-dijo-que-ee.uu.-tiene-una-oportunidad-de-liberarla-aqNrb2V2B8Q5"),
      src("Diario Red — Trump acusa a Cuba de fabricar misiles y drones; responde el canciller cubano", "https://www.diario-red.com/america-latina/cuba/trump-acusa-cuba-fabricar-misiles-drones-nos-acusan-cinicamente-representar-amenaza-responde-canciller-cubano/20261228000820082706.html"),
      src("CiberCuba — Bruno Rodríguez afirma que Cuba no representa una amenaza militar para EE.UU.", "https://www.cibercuba.com/noticias/2026-12-28-u1-e208512-s27061-nid349305-bruno-rodriguez-afirma-cuba-representa-amenaza"),
      src("24 Horas — «No tememos a la guerra»: Díaz-Canel responde a las tensiones con Estados Unidos", "https://24-horas.mx/mundo/no-tememos-a-la-guerra-diaz-canel-responde-a-las-tensiones-con-estados-unidos/"),
      src("Noticiero en Línea — Trump habla de liberar la isla y Díaz-Canel advierte que se defenderá", "https://noticierosenlinea.com/internacional/2026/dec/27/cuba-y-estados-unidos-tensan-la-cuerda-trump-habla-de-liberar-la-isla-y-diaz-canel-advierte-que-se-defendera-56836.html"),
      src("NBC News — Live updates: U.S. launches 'precision' strike against Cuba, Trump says", "https://www.nbcnews.com/world/cuba/live-blog/live-updates-us-launches-precision-strike-cuba-trump-rcna616709"),
      src("Infobae — Díaz-Canel dijo que el ataque de EEUU en La Habana dejó un herido", "https://www.infobae.com/america/america-latina/2026/12/28/diaz-canel-dijo-que-el-ataque-de-eeuu-en-la-habana-dejo-un-herido-y-provoco-danos-a-la-infraestructura-estatal/"),
    ],
    developing: false, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-28T01:57:00Z", slug: "iran-programa-nuclear-mas-fuerte-que-antes-eslami-trump-territorio-peligroso", kind: "noticia",
    title: "Irán dice que su programa nuclear sigue «más fuerte que antes» y Trump le advierte",
    subtitle: "El jefe nuclear iraní pone condiciones a los inspectores. No hay confirmación independiente de que haya recuperado su capacidad.",
    category: "medio-oriente", regions: ["medio-oriente", "estados-unidos-canada"], countries: ["IRN", "USA"], tags: ["Irán", "programa nuclear", "Mohammad Eslami", "Trump", "OIEA", "Araghchi"],
    summary: [
      "Mohammad Eslami afirmó que no ha bajado el ritmo de las actividades nucleares.",
      "Trump dijo que Teherán entra en un terreno muy peligroso.",
      "Las versiones sobre las negociaciones se contradicen.",
    ],
    body: `[HECHO] El jefe de la Organización de Energía Atómica de Irán, Mohammad Eslami, afirmó este domingo 27 de diciembre que las actividades nucleares del país continuarán con más fuerza que antes, según CNBC, Arab News y AAP.

[DECLARACIÓN: Mohammad Eslami] Aseguró que no se ha reducido el ritmo ni la escala de los trabajos. También puso condiciones para que los inspectores internacionales entren a los sitios bombardeados, según Latin Times y Clash Report.

[EN DESARROLLO] No hay confirmación independiente de que Irán haya recuperado su capacidad de enriquecer uranio. La afirmación procede solo de su gobierno.

## La respuesta de Trump

[DECLARACIÓN: Donald Trump] En una entrevista con Fox News el mismo domingo, dijo que Irán pisa un terreno muy peligroso y que está sobrestimando sus cartas, según esa cadena y Breitbart.

## ¿Hay negociación o no?

[HECHO] Las dos partes dan versiones opuestas. Trump sostiene que las conversaciones indirectas continúan, aunque llama poco confiables a los iraníes.

[DECLARACIÓN: Abbas Araghchi] El canciller iraní dijo el sábado que no hay en marcha ninguna negociación seria con Washington para un alto el fuego, según Asharq Al-Awsat, Bernama y Türkiye Today, que citan una entrevista con la agencia rusa TASS.

[ANÁLISIS] Las dos versiones pueden convivir: intercambiar mensajes por medio de terceros no equivale a negociar. La diferencia importa porque los mercados y los países del Golfo reaccionan a la palabra «conversaciones», aunque no haya avances detrás.

[ANÁLISIS] El mensaje de Eslami parece dirigido a dos públicos. Hacia dentro, muestra que los bombardeos no quebraron el programa. Hacia fuera, eleva el precio de cualquier acuerdo. El riesgo es que Washington lo use como argumento para atacar de nuevo.

## Qué sigue

[ANÁLISIS] Hay que vigilar tres señales: si el organismo nuclear de la ONU recibe acceso a los sitios dañados, si siguen los ataques a buques tanque cerca de Ormuz y si Trump mantiene lo que dijo la semana pasada, cuando descartó un plan inmediato de acción contra Irán.`,
    context: "Estados Unidos mantiene un bloqueo naval sobre los puertos iraníes. Durante diciembre se multiplicaron los ataques contra buques tanque en torno al estrecho de Ormuz.",
    whyItMatters: "El programa nuclear es el centro del conflicto entre Washington y Teherán, y de él depende buena parte del riesgo sobre el petróleo.",
    consequences: "Se alejan las inspecciones internacionales y crece la posibilidad de un nuevo ciclo de ataques.",
    mexicoImpact: "Una escalada encarecería el petróleo y las gasolinas. México exporta crudo, pero importa buena parte de los combustibles que consume.",
    mapEvent: { lat: 35.6892, lng: 51.389, kind: "tension", label: "Teherán, Irán" },
    sources: [
      src("CNBC — Iran's nuclear activities are 'stronger than before,' atomic energy chief says", "https://www.cnbc.com/2026/12/27/irans-nuclear-activities-stronger-than-before-atomic-energy-chief.html"),
      src("Arab News — Iran says it will continue nuclear activities 'stronger than before'", "https://arabnews.com/middle-east/iran-says-it-will-continue-nuclear-activities-stronger-than-before-3017909"),
      src("AAP — Iran to continue nuclear program 'stronger than before'", "https://aapnews.aap.com.au/news/iran-to-continue-nuclear-program-stronger-than-before"),
      src("Latin Times — Iran says its nuclear program will continue \"stronger than before\" and demands new rules before inspectors can examine bombed sites", "https://www.latintimes.com/iran-nuclear-chief-rejects-uranium-transfer-iaea-inspections-603497"),
      src("Clash Report — Iran Nuclear Chief Says Program Stronger, Sets IAEA Inspection Terms", "https://clashreport.com/world/articles/iran-nuclear-chief-says-program-is-stronger-than-before-despite-strikes-vsw67pvfln"),
      src("Fox News — Trump says US has 'chance to free Cuba' as he warns Iran is 'treading on very dangerous territory'", "https://www.foxnews.com/politics/trump-says-us-has-chance-free-cuba-he-warns-iran-treading-very-dangerous-territory"),
      src("Breitbart — Trump: Iran in 'Dangerous Territory,' Tehran Vows 'Stronger' Nuclear Work", "https://www.breitbart.com/politics/2026/12/27/trump-iran-is-treading-on-very-dangerous-territory-tehran-vows-to-continue-nuclear-activity/"),
      src("Asharq Al-Awsat — Araghchi: No Serious Talks with Washington, No Rush to Resume Them", "https://english.aawsat.com/world/5354176-araghchi-no-serious-talks-washington-no-rush-resume-them"),
      src("Bernama — No Serious US-Iran Ceasefire Talks Currently Underway", "https://bernama.com/en/world/news.php?id=2652093"),
      src("Türkiye Today — No serious ceasefire talks underway with US, Iran says", "https://www.turkiyetoday.com/region/no-serious-ceasefire-talks-underway-with-us-iran-says-3235259"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-28T01:57:00Z", eventDate: "2026-12-26T18:00:00Z", slug: "mexico-deuda-publica-56-4-pib-hacienda-grado-inversion-banco-base-57-4", kind: "analisis",
    title: "Hacienda defiende la deuda: 56.4% del PIB y grado de inversión. Por qué Banco Base ve 57.4%",
    subtitle: "Las ocho calificadoras mantienen la nota de México, pero S&P conserva la perspectiva negativa. La diferencia está en cómo se mide.",
    category: "economia", regions: ["mexico"], countries: ["MEX"], tags: ["deuda pública", "Hacienda", "PIB", "grado de inversión", "S&P", "Banco Base", "SHRFSP"],
    summary: [
      "La deuda bruta federal fue de 56.4% del PIB al cierre de octubre, según Hacienda.",
      "La medida oficial más amplia, el SHRFSP, se ubicó en 51.7%.",
      "Grupo Financiero Base calcula una deuda bruta de 57.4%.",
    ],
    body: `[HECHO] La deuda bruta del sector público federal equivalía a 56.4% del PIB al cierre de octubre de 2026, según la Secretaría de Hacienda. La dependencia la considera sostenible, de acuerdo con N+, Aristegui Noticias y Por Esto.

[HECHO] El saldo histórico de los requerimientos financieros del sector público (SHRFSP), la medida oficial de la deuda, se ubicó en 51.7% del PIB. Es menor porque descuenta activos financieros disponibles.

## Por qué hay dos cifras

[HECHO] Grupo Financiero Base estima que la deuda bruta pasó de 54.9% del PIB en 2025 a 57.4% en 2026, según AM y El Sol de Chiapas.

[DECLARACIÓN: Hacienda] Atribuye la diferencia a que ese cálculo usa un nivel del PIB anterior a la última revisión del Inegi.

[ANÁLISIS] Una razón deuda-PIB puede cambiar sin que se pida un peso más: basta con que se corrija el tamaño de la economía. Por eso conviene comparar la misma medida, con la misma fecha y el mismo PIB. Un punto de diferencia no altera el diagnóstico de fondo, que es la tendencia.

## Qué dicen las calificadoras

[HECHO] Las ocho agencias que evalúan a México mantienen el grado de inversión, según Hacienda, citada por Debate y N+. Siete tienen perspectiva estable. S&P la mantiene negativa, aunque ratificó la nota en BBB el 9 de diciembre.

[ANÁLISIS] Una perspectiva negativa no es una rebaja, pero sí un aviso de que puede llegar. Conservar el grado de inversión permite que ciertos fondos sigan comprando bonos mexicanos y ayuda a contener la tasa que paga el gobierno.

## Qué significa para usted

[ANÁLISIS] La deuda no se siente de un día para otro. Se nota en el presupuesto: cada peso destinado a intereses es un peso menos para salud, seguridad u obra pública. Si la nota bajara, también podrían encarecerse los créditos de empresas y bancos.

## Qué sigue

[ANÁLISIS] La prueba será 2027. Habrá que ver si el déficit baja, cuánto apoyo adicional requiere Pemex y si la economía crece lo suficiente para que la deuda deje de subir como proporción del PIB.`,
    context: "S&P cambió a negativa la perspectiva de México en mayo de 2026. El grado de inversión es la categoría que distingue a los emisores con menor riesgo de impago.",
    whyItMatters: "De la confianza en las finanzas públicas dependen el costo del crédito, el tipo de cambio y el margen del gobierno para gastar.",
    consequences: "Si la deuda sigue creciendo más rápido que la economía, aumentará la presión para recortar gasto o elevar ingresos.",
    mexicoImpact: "Es un tema central para México: influye en el presupuesto de 2027, las tasas de interés y la inversión.",
    sources: [
      src("N+ — Deuda Bruta de México Llega a 56.4% del PIB; Hacienda la ve Sostenible", "https://www.nmas.com.mx/economia/deuda-bruta-de-mexico-llega-a-564-del-pib-hacienda-la-ve-sostenible/"),
      src("Aristegui Noticias — Hacienda defiende sostenibilidad de la deuda pública y ratifica grado de inversión de México", "https://aristeguinoticias.com/2712/dinero-y-economia/hacienda-defiende-sostenibilidad-de-la-deuda-publica-y-ratifica-grado-de-inversion-de-mexico/"),
      src("Por Esto — Hacienda defiende la deuda pública de México: representa 56.4% del PIB", "https://www.poresto.com/mexico/2026/12/26/hacienda-defiende-deuda-publica-mexico-representa-pib-conserva-grado-inversion.html"),
      src("Debate — México conserva grado de inversión con ocho calificadoras; Hacienda defiende deuda pública", "https://www.debate.com.mx/economia/mexico-conserva-grado-de-inversion-con-ocho-calificadoras-hacienda-defiende-deuda-publica-20261226-0199.html"),
      src("AM — Crece deuda pública de México y aumenta riesgo de perder grado de inversión", "https://www.am.com.mx/nacional/2026/12/26/crece-deuda-publica-de-mexico-y-aumenta-riesgo-de-perder-grado-de-inversion-1881380.html"),
      src("El Sol de Chiapas — Deuda pública de México: por qué difieren Base y Hacienda", "https://elsoldechiapas.com/deuda-publica-mexico-pib-hacienda-base/"),
      src("AM — Baja S&P a negativa perspectiva de México, también a Pemex y CFE", "https://www.am.com.mx/economia/2026/05/13/baja-sp-a-negativa-perspectiva-de-mexico-tambien-a-pemex-y-cfe-confia-hacienda-en-revertir-calificacion-1793637.html"),
    ],
    developing: false, authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2026-12-28T01:57:00Z", slug: "fgr-200-testigos-farias-laguna-huachicol-fiscal-audiencia-abril-2027", kind: "noticia",
    title: "La FGR pide que más de 200 servidores públicos declaren contra Farías Laguna por huachicol fiscal",
    subtitle: "La fiscalía solicita hasta 60 años de prisión para el exvicealmirante. Un juez decidirá en abril qué testimonios admite.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["FGR", "huachicol fiscal", "Manuel Roberto Farías Laguna", "Marina", "aduanas", "Altiplano"],
    summary: [
      "Los testigos vendrían de la Marina, Aduanas, el SAT y la UIF, entre otras dependencias.",
      "La acusación también alcanza a dos excapitanes.",
      "La solicitud no garantiza que todos lleguen a declarar.",
    ],
    body: `[HECHO] La Fiscalía General de la República (FGR) pidió a un juez federal admitir los testimonios de más de 200 servidores públicos en el proceso contra el exvicealmirante Manuel Roberto Farías Laguna, según Infobae, SDP Noticias y Quadratín.

[HECHO] La fiscalía lo acusa de encabezar una red de huachicol fiscal, es decir, de introducir combustible al país con documentos falsos o declarado como otro producto para no pagar impuestos.

## Quiénes declararían

[HECHO] Los testigos provendrían de la Secretaría de Marina, la Agencia Nacional de Aduanas, el SAT y la Unidad de Inteligencia Financiera, entre otras dependencias, según Infobae y Quadratín.

[HECHO] La FGR también incorporó a dos testigos protegidos, identificados con las claves «Santo» y «Raco», según los reportes consultados.

## Qué penas pide

[HECHO] La acusación solicita hasta 60 años de prisión para Farías Laguna y para los excapitanes Clímaco Aldape Utrera y Humberto Enrique López Arellano, según Grupo Marmor y Sol Yucatán.

[HECHO] Es una petición de la fiscalía, no una sentencia. Los acusados conservan la presunción de inocencia.

## Qué falta

[HECHO] La audiencia intermedia está prevista para abril de 2027, según Serpientes y Escaleras y Quadratín. En ella, el juez decidirá qué pruebas y testimonios pasan al juicio.

[ANÁLISIS] Una lista de 200 nombres impresiona, pero el número no mide la solidez del caso. Muchos pueden ser funcionarios que solo acrediten documentos o trámites. Lo decisivo será si algún testimonio conecta directamente a los acusados con las decisiones de la red.

[ANÁLISIS] El caso también pone a prueba a la Marina. Cuando se le entregó el control de puertos y aduanas, el argumento fue que ayudaría a cerrar el paso a la corrupción. Un juicio con marinos en ambos lados de la sala expondrá cómo funcionaban esos controles.

## Qué sigue

[ANÁLISIS] De aquí a abril, la defensa puede impugnar testigos y proponer los suyos. También habrá que ver si la investigación sube a otros mandos o a funcionarios civiles, o si se queda en los actuales imputados.`,
    context: "El huachicol fiscal es una de las mayores investigaciones por corrupción de los últimos años en México. Farías Laguna está preso en el penal del Altiplano, Estado de México.",
    whyItMatters: "Es uno de los procesos de más alto nivel contra un exmando de la Marina, institución con amplio control sobre puertos y aduanas.",
    consequences: "La decisión del juez en abril definirá el alcance del juicio y si salen a la luz otros nombres.",
    mexicoImpact: "El contrabando de combustible resta ingresos al erario y compite de forma desleal con gasolineros que pagan impuestos.",
    sources: [
      src("Infobae — FGR prepara más de 200 testimonios contra Farías Laguna por el caso de huachicol fiscal", "https://www.infobae.com/mexico/2026/12/27/fgr-prepara-mas-de-200-testimonios-contra-farias-laguna-por-el-caso-de-huachicol-fiscal/"),
      src("SDP Noticias — FGR busca que 200 funcionarios declaren en el caso de Roberto Farías Laguna", "https://www.sdpnoticias.com/mexico/fgr-busca-que-200-funcionarios-declaren-en-el-caso-de-roberto-farias-laguna/"),
      src("Quadratín México — Pide FGR más de 200 testigos contra Farías Laguna por huachicol fiscal", "https://mexico.quadratin.com.mx/pide-fgr-mas-de-200-testigos-contra-farias-laguna-por-huachicol-fiscal/"),
      src("Serpientes y Escaleras — FGR busca que más de 200 funcionarios declaren contra Roberto Farías", "https://serpientesyescaleras.mx/fgr-busca-que-mas-de-200-funcionarios-declaren-contra-roberto-farias-por-huachicol-fiscal/"),
      src("Grupo Marmor — FGR prepara más de 200 testimonios contra el exvicealmirante; pide hasta 60 años de prisión", "https://grupomarmor.com.mx/2026/12/27/fgr-prepara-mas-de-200-testimonios-contra-el-exvicealmirante-farias-laguna-por-red-de-huachicol-fiscal-pide-hasta-60-anos-de-prision/"),
      src("Sol Yucatán — Farías Laguna enfrenta acusación que podría llevarlo 60 años a prisión", "https://solyucatan.mx/farias-laguna-enfrenta-acusacion-que-podria-llevarlo-60-anos-a-prision"),
      src("Debate — El juicio que sacudiría a la Marina: FGR alista más de 200 testigos", "https://www.debate.com.mx/politica/el-juicio-que-sacudiria-a-la-marina-fgr-alista-mas-de-200-testigos-para-caso-farias-laguna-20261227-0121.html"),
    ],
    developing: false, authorName: DESK, authorRole: "México",
  },
  {
    at: "2026-12-28T01:57:00Z", slug: "asia-abre-baja-28-diciembre-nikkei-kospi-chips-brent-90-oro-3630", kind: "noticia",
    title: "Las bolsas de Asia abren la semana a la baja por los chips; el Brent cae de 90 dólares",
    subtitle: "El Nikkei perdió 143 puntos en la apertura del lunes y el Kospi bajó más de 1%. El oro ronda 3,630 dólares.",
    category: "trading", regions: ["china-asia-pacifico", "mexico"], countries: ["JPN", "KOR", "MEX"], tags: ["Nikkei", "Kospi", "chips", "Brent", "oro", "Samsung", "SK Hynix"],
    summary: [
      "El Nikkei abrió en 60,102.01 puntos y después llegó a perder el nivel de 60,000.",
      "En Seúl bajaron Samsung Electronics y SK Hynix.",
      "Son datos de las primeras operaciones, no de cierre.",
    ],
    body: `[HECHO] Las bolsas de Tokio y Seúl comenzaron a la baja la sesión del lunes 28 de diciembre, que en México es todavía la noche del domingo. Las empresas de chips encabezaron las pérdidas.

## Los números de la apertura

[HECHO] El Nikkei 225 abrió con una baja de 143.03 puntos, en 60,102.01, según Zai y Kabutan. Más tarde perdió por momentos los 60,000 puntos, según Nikkei y Matrix News (ANSA).

[HECHO] En Corea del Sur, el Kospi cedió más de 1% al inicio, según TradingKey y Phemex. Samsung Electronics y SK Hynix estuvieron entre las acciones que más pesaron.

[HECHO] En Tokio también retrocedieron Kioxia y SoftBank.

## Qué mueve al mercado

[HECHO] Los operadores digieren el anuncio de Donald Trump: no firmará la ley que limita la venta de chips avanzados a China, pero la dejará entrar en vigor, según MarketScreener y Nikkei.

[ANÁLISIS] La falta de firma no alivia al sector, porque la restricción será la misma. Lo que preocupa a los fabricantes asiáticos es la segunda parte: cómo responderá China y si la represalia alcanza a sus propias cadenas.

[ANÁLISIS] También conviene leer estos movimientos con cautela. Es la última semana del año, hay menos operaciones y eso puede exagerar las variaciones.

## Petróleo y oro

[HECHO] El Brent bajó cerca de 1% y se ubicó ligeramente por debajo de 90 dólares por barril, según Investing.com y Global Eye 24. El retroceso ocurre a pesar de que siguen los ataques a buques tanque cerca de Ormuz.

[HECHO] El oro al contado cotizaba alrededor de 3,630 dólares por onza, con una baja ligera, según Kitco y JM Bullion.

## Qué sigue

[ANÁLISIS] Tres cosas pueden mover la semana: una respuesta formal de Pekín a la ley de chips, cualquier incidente en Ormuz y las declaraciones de Trump sobre Irán y Cuba. Con poco volumen, una sola noticia puede pesar más de lo normal.

[EN DESARROLLO] Las cotizaciones cambian minuto a minuto. Las cifras de esta nota corresponden a las primeras operaciones y pueden diferir del cierre.

${INVEST}`,
    context: "El viernes, el Nikkei cayó 0.61% por la debilidad de los fabricantes de chips. El Congreso de Estados Unidos aprobó la ley de control de exportaciones sin votos en contra.",
    whyItMatters: "Asia fabrica la mayor parte de los chips avanzados del mundo y su apertura suele anticipar el ánimo de los mercados occidentales.",
    consequences: "Si la presión sobre las tecnológicas continúa, puede trasladarse a Wall Street y a otros mercados.",
    mexicoImpact: "Un Brent más bajo reduce la presión sobre los combustibles, pero también los ingresos petroleros. El ánimo global influye en el peso y en la Bolsa Mexicana.",
    sources: [
      src("Zai FX! — Nikkei abre en 60,102.01, con baja de 143.03 puntos (en japonés)", "https://zai.diamond.jp/articles/-/501448"),
      src("Kabutan — Nikkei inicia con baja de 143 puntos; retroceden Kioxia y SoftBank (en japonés)", "https://kabutan.jp/news/marketnews/?b=n202612280221"),
      src("Nikkei — Apertura de Tokio: el índice pierde por momentos los 60,000 puntos (en japonés)", "https://www.nikkei.com/article/DGXZQOFL2809W0Y6A221C2000000/"),
      src("Matrix News (ANSA) — Tokyo stocks open 0.41% lower as technology shares weaken", "https://web.matrixnews.in/news/i6jwl7zetf4pq/tokyo-stocks-open-0-41-percent-lower-as-technology-shares-weaken"),
      src("MarketScreener — Japanese Shares Open Lower as Trump Allows Chip Export Bill to Take Effect", "https://www.marketscreener.com/news/japanese-shares-open-lower-as-trump-allows-chip-export-bill-to-take-effect-ce7959dbdc8cf620"),
      src("TradingKey — Japan, South Korea Stocks Weaken as Kospi Drops Over 1%", "https://www.tradingkey.com/analysis/stocks/more/262362265-japan-south-korea-stocks-kospi-nikkei-softbank-skhynix-skhy-samsung-kioxia-ai-tradingkey"),
      src("Phemex — Nikkei 225 Down 0.31%, KOSPI Slides 1.47% as Chip Stocks Weaken", "https://phemex.com/news/article/nikkei-225-opens-down-031-kospi-falls-147-as-chip-stocks-slide-107797"),
      src("Investing.com — Oil slips below $90 as Iran rules out talks, Hormuz attacks persist", "https://uk.investing.com/news/commodities-news/oil-slips-below-90-as-iran-rules-out-talks-hormuz-attacks-persist-5052293"),
      src("Global Eye 24 — Oil slips as Hormuz tanker attacks continue", "https://globaleye24.com/news/oil-slips-as-hormuz-tanker-attacks-continue-7319"),
      src("Kitco — Gold price, 27 dic 2026", "https://www.kitco.com/charts/gold"),
      src("JM Bullion — Gold spot price, 27 dic 2026", "https://www.jmbullion.com/charts/gold-price/"),
    ],
    developing: false, authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-28T01:57:00Z", updatedAt: "2026-12-28T12:56:00Z", slug: "eslovaquia-fico-viaja-moscu-putin-simecka-dennik-n-28-diciembre", kind: "noticia",
    title: "Putin recibe en el Kremlin al primer ministro eslovaco, Robert Fico",
    subtitle: "La reunión, que la oposición había revelado el domingo, trató la guerra en Ucrania, la relación con Europa y la energía.",
    category: "europa", regions: ["europa", "rusia-ucrania"], countries: ["SVK", "RUS"], tags: ["Robert Fico", "Vladimir Putin", "Eslovaquia", "Rusia", "Unión Europea", "Michal Šimečka"],
    summary: [
      "El líder opositor Michal Šimečka hizo público el viaje.",
      "El Kremlin confirmó la reunión el lunes 28 de diciembre.",
      "Es su quinto encuentro con Putin desde la invasión de Ucrania en 2022.",
    ],
    body: `[HECHO] Vladimir Putin recibió este lunes 28 de diciembre en el Kremlin al primer ministro de Eslovaquia, Robert Fico, según TASS, Meduza y TVP World. (Nota actualizada el lunes con la confirmación de la reunión.)

[HECHO] El asesor del Kremlin Yuri Ushakov dijo que se hablaría de la guerra en Ucrania y de la relación entre Rusia y la Unión Europea, según TASS y Meduza. Fico criticó además el plan europeo de dejar de comprar energía rusa, según Khanlist y Brussels Signal.

## Cómo se supo del viaje

[HECHO] El líder de la oposición eslovaca, Michal Šimečka, afirmó este domingo 27 de diciembre que el primer ministro Robert Fico viajó a Moscú para reunirse con Vladimir Putin, según U.S. News (Reuters) y Ekonomický deník.

[HECHO] El diario eslovaco Denník N informó por su cuenta, con base en dos fuentes diplomáticas, de los preparativos del viaje y de reuniones previstas para el lunes, según Deník y Aktuálně.

[HECHO] Los datos públicos de vuelo muestran que un avión del gobierno eslovaco aterrizó el domingo por la tarde en el aeropuerto moscovita de Vnúkovo, según Denník N, citado por Blesk y otros medios checos.

## Lo que falta por saber

[EN DESARROLLO] En los reportes consultados no se anuncian acuerdos concretos. El viaje no se había informado de antemano.

## La crítica interna

[DECLARACIÓN: Michal Šimečka] El dirigente de Eslovaquia Progresista pidió a Fico cancelar el viaje y sostiene que no tiene mandato para esa visita, según Noviny.sk y Ekonomický deník.

## Por qué importa

[HECHO] Es el quinto encuentro de Fico con Putin desde que Rusia invadió Ucrania en 2022, según The Moscow Times (Reuters) y medios checos.

[ANÁLISIS] El momento es incómodo para la Unión Europea. Rusia volvió a bombardear Kiev al terminar la tregua de Navidad, y una visita de un jefe de gobierno del bloque le permite al Kremlin mostrar que no está aislado.

[ANÁLISIS] Para Fico, el cálculo es sobre todo interno y energético. Eslovaquia dependió durante décadas del gas y el petróleo rusos, y su cercanía con Moscú moviliza a sus votantes tanto como irrita a sus rivales.

## Qué sigue

[ANÁLISIS] Falta ver qué informan las dos partes sobre el resultado y cómo reaccionan los socios de la Unión Europea. La energía es el asunto con más repercusión fuera de Eslovaquia.`,
    context: "Fico es uno de los líderes de la Unión Europea más críticos de la ayuda militar a Ucrania y ha defendido mantener contactos con Moscú.",
    whyItMatters: "Muestra las diferencias dentro de la Unión Europea y la OTAN sobre cómo tratar con Rusia.",
    consequences: "Puede aumentar la tensión de Eslovaquia con sus socios y con Ucrania, y complicar decisiones que requieren unanimidad en Bruselas.",
    mexicoImpact: "Sin efecto directo. Importa por su influencia en la política europea hacia la guerra y en el mercado de la energía.",
    mapEvent: { lat: 55.7558, lng: 37.6173, kind: "diplomacia", label: "Moscú, Rusia" },
    sources: [
      src("U.S. News (Reuters) — Slovak PM Fico Heads to Moscow for Talks With Putin, Opposition Leader Says", "https://www.usnews.com/news/world/articles/2026-12-27/slovak-pm-fico-heads-to-moscow-for-talks-with-putin-opposition-leader-says"),
      src("The Moscow Times (Reuters) — Slovak PM Fico Heads to Moscow for Talks With Putin, Opposition Leader Says", "https://www.themoscowtimes.com/2026/12/27/slovak-pm-fico-heads-to-moscow-for-talks-with-putin-opposition-leader-says-a812623"),
      src("Deník — Znovu za Putinem. Fico je na cestě do Moskvy, píše Denník N (en checo)", "https://denik.cz/evropa/fico-putin-moskva-cesta/"),
      src("Aktuálně — Fico podle slovenského deníku míří do Moskvy (en checo)", "https://zpravy.aktualne.cz/zahranici/fico-podle-slovenskeho-deniku-miri-do-moskvy-ma-se-setkat-s-putinem/r~aaa297b7ac537508224ac6d06b06ffe6/"),
      src("Blesk — Fico v Moskvě: vládní speciál přistál ve Vnukovu (en checo)", "https://www.blesk.cz/clanek/zpravy-politika/855664/fico-pristal-v-moskve-sejit-se-ma-i-s-putinem-vanoce-u-diktatora-tepe-ho-opozice.html"),
      src("Ekonomický deník — Fico míří do Moskvy; critica de Šimečka (en checo)", "https://ekonomickydenik.cz/simecka-fico-putin-moskva/"),
      src("Noviny.sk — Fico sa opäť chystá do Moskvy. Šimečka ho vyzýva, aby cestu zrušil (en eslovaco)", "https://www.noviny.sk/politika/1305863-robert-fico-moskva-putin-michal-simecka-kritika-cesta-rusko"),
      src("TASS — Putin meets with Slovak PM at Kremlin", "https://tass.com/politics/2242021"),
      src("TASS — Putin, Fico to discuss Russia-EU relations — Kremlin aide", "https://tass.com/politics/2242115"),
      src("Meduza — Putin hosts Slovak Prime Minister Robert Fico at Kremlin during his second visit to Russia this year", "https://meduza.io/en/news/2026/12/28/putin-hosts-slovak-prime-minister-robert-fico-at-kremlin-during-his-second-visit-to-russia-this-year"),
      src("TVP World — Slovak PM Fico meets Putin in Moscow", "https://tvpworld.com/97253766/russia-slovak-pm-robert-fico-meets-putin-in-moscow"),
      src("Brussels Signal — Slovak Prime Minister meets Putin in Kremlin for talks on Ukraine and energy", "https://brusselssignal.eu/2026/12/slovak-prime-minister-meets-putin-in-kremlin-for-talks-on-ukraine-and-energy/"),
      src("Khanlist — Slovakia's Fico Meets Putin in Kremlin, Criticizes EU Ban on Russian Energy", "https://khanlist.com/story/slovakias-fico-meets-putin-in-kremlin-criticizes-eu-ban-on-60ed7326"),
    ],
    developing: false, authorName: DESK, authorRole: "Europa",
  },
  {
    at: "2026-12-28T01:57:00Z", eventDate: "2026-12-26T12:00:00Z", slug: "avalanchas-cachemira-ladakh-gurez-drass-nevada-al-menos-nueve-muertos", kind: "noticia",
    title: "Avalanchas en Cachemira y Ladakh dejan al menos nueve muertos tras una nevada extraordinaria",
    subtitle: "Hay personas desaparecidas y más de 60 rescatadas. Carreteras, trenes y vuelos quedaron interrumpidos.",
    category: "china-asia-pacifico", regions: ["china-asia-pacifico"], countries: ["IND"], tags: ["India", "Cachemira", "Ladakh", "avalanchas", "Himalaya", "El Niño", "clima"],
    summary: [
      "Los aludes más graves ocurrieron el sábado 26 en Gurez y cerca de Drass.",
      "El balance va de nueve a 12 muertos, según la fuente y la hora.",
      "Hay alerta por nuevos aludes.",
    ],
    body: `[HECHO] Una serie de avalanchas y desprendimientos causó al menos nueve muertos en los territorios de Jammu y Cachemira y de Ladakh, en el norte de la India, según The Tribune, India TV y Rising Kashmir. La mayoría de los hechos ocurrió el sábado 26 de diciembre.

## Dónde ocurrieron

[HECHO] En la zona de Gurez, distrito de Bandipora, murieron tres personas, entre ellas un menor, según The Tribune e India TV.

[HECHO] En Ladakh, un alud cayó cerca de Minamarg, en el área de Drass. Dejó dos muertos y 63 personas fueron rescatadas con vida, según India TV y The Open Press.

[HECHO] Otras víctimas murieron por caída de rocas, entre ellas turistas, según Oneindia y Blaze Trends.

## Un balance que cambia

[EN DESARROLLO] Las cifras no coinciden. Nation Press habla de 10 muertos y nueve desaparecidos; un recuento posterior difundido por Yahoo News eleva los fallecidos a por lo menos 12. Argus Global 360 usa el mínimo confirmado por varias fuentes.

## Qué provocó la emergencia

[HECHO] Un sistema invernal descargó lluvia y nieve en cantidades poco comunes. El mal tiempo cerró carreteras e interrumpió vuelos y trenes, según India TV y Oneindia.

[HECHO] Los expertos citados por Yahoo News relacionan la intensidad de las tormentas con El Niño de este año.

[ANÁLISIS] Una nevada muy intensa en poco tiempo es la receta clásica de una avalancha: la nieve nueva no alcanza a asentarse sobre la anterior. Si además llueve, el peso aumenta y la capa se vuelve más inestable. Por eso el peligro no termina cuando deja de nevar.

## Qué sigue

[ANÁLISIS] Lo urgente es encontrar a los desaparecidos y llegar a los pueblos aislados, donde el número de víctimas puede aumentar. También habrá que revisar cómo se avisa a conductores y visitantes, porque varios de los afectados estaban en rutas de montaña.`,
    context: "Gurez y Drass son zonas de alta montaña cercanas a la línea que separa a la India y Pakistán en Cachemira. Quedan incomunicadas con frecuencia durante el invierno.",
    whyItMatters: "Es una de las emergencias invernales más graves de la temporada en el Himalaya y coincide con días de alto turismo.",
    consequences: "Puede haber más aludes, comunidades aisladas durante días y pérdidas para el turismo local.",
    mexicoImpact: "Sin efecto directo. Quien viaje a Cachemira o Ladakh debe consultar el estado de vuelos y carreteras y las alertas de avalancha.",
    mapEvent: { lat: 34.63, lng: 74.83, kind: "evento", label: "Gurez, Bandipora (ubicación aproximada)" },
    sources: [
      src("The Tribune — Weather fury kills nine in J&K, Ladakh; several missing", "https://www.tribuneindia.com/news/j-k/weather-fury-kills-nine-in-j-several-missing"),
      src("India TV — 9 dead in Jammu and Kashmir-Ladakh avalanches; flight and train ops hit", "https://www.indiatvnews.com/jammu-and-kashmir/jammu-and-kashmir-ladakh-avalanches-drass-gurez-weather-forecast-flight-operations-live-updates-2026-12-27-1062948"),
      src("Rising Kashmir — Nine dead in snow fury across J&K", "https://risingkashmir.com/top-stories/nine-dead-in-snow-fury-across-jk-12952427"),
      src("The Tribune — Fresh avalanche hits J-K's Gurez hours after multiple snow slides claim 3 lives", "https://www.tribuneindia.com/news/j-k/fresh-avalanche-hits-j-ks-gurez-hours-after-multiple-snow-slides-claim-3-lives-several-feared-trapped/"),
      src("The Open Press — Jammu Kashmir Ladakh Avalanche: 9 Dead, 63 Rescued", "https://theopenpress.in/article/jk-ladakh-avalanche-9-dead"),
      src("Oneindia — Kashmir Snowfall Turns Deadly: 9 Killed, Tourists Among Victims", "https://www.oneindia.com/india/kashmir-snowfall-turns-deadly-9-killed-tourists-among-victims-as-avalanches-disrupt-travel-8301215.html"),
      src("Blaze Trends — Kashmir and Ladakh Avalanches and Rockfall Kill 9 as Flights Halt", "https://blazetrends.com/kashmir-and-ladakh-avalanches-and-rockfall-kill-9-as-flights-halt/"),
      src("Nation Press — J&K, Ladakh snow fury: 10 dead, 9 missing as red alert issued", "https://www.nationpress.com/national/jandk-snow-fury-10-dead-nine-missing"),
      src("Yahoo News — Record Himalayan snow and rain raises threat of avalanches and landslides", "https://www.yahoo.com/news/weather-news/articles/record-himalayan-snow-rain-raises-150433254.html"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
];

export default day;
