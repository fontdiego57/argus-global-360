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
    at: "2026-12-27T12:55:00Z", updatedAt: "2026-12-27T19:55:00Z", slug: "serbia-elecciones-presidenciales-27-diciembre-2026-saicic-dacic-karic", kind: "noticia",
    title: "Serbia elige presidente con el candidato del movimiento estudiantil como favorito",
    subtitle: "El partido de Aleksandar Vučić no compite. La votación ocurre dos semanas después de las explosiones de Barič.",
    category: "europa", regions: ["europa"], countries: ["SRB"], tags: ["Serbia", "elecciones", "Radomir Saičić", "Ivica Dačić", "Bogoljub Karić", "Aleksandar Vučić"],
    summary: [
      "Compiten el académico Radomir Saičić, el socialista Ivica Dačić y el empresario Bogoljub Karić.",
      "Hay cerca de 6.4 millones de votantes convocados.",
      "Si nadie supera la mitad de los votos, habrá segunda vuelta.",
    ],
    body: `[HECHO] Serbia vota este domingo 27 de diciembre para elegir presidente, según Euronews, RFE/RL y N+. Las casillas abren de 7:00 a 20:00, hora local, y hay unos 6.4 millones de personas convocadas.

## Quiénes compiten

[HECHO] Hay tres candidatos, de acuerdo con Nacionale y Albeu:

- **Radomir Saičić**, profesor de química, respaldado por el movimiento estudiantil. Es considerado el favorito.
- **Ivica Dačić**, líder del Partido Socialista y ministro del Interior saliente.
- **Bogoljub Karić**, empresario.

[HECHO] El Partido Progresista Serbio, de Aleksandar Vučić, decidió no participar, según Al Jazeera y Albeu.

## Cómo se llegó aquí

[HECHO] Vučić dejó la presidencia en septiembre para encabezar la lista de su partido en las elecciones parlamentarias de octubre. Las ganó la lista de los estudiantes.

[HECHO] La campaña quedó marcada por las explosiones del 12 de diciembre en la fábrica Prva Iskra, en Barič, que dejaron 20 muertos y más de 1,700 heridos, según RFE/RL y News4Jax (AP).

## Qué está en juego

[ANÁLISIS] La presidencia serbia tiene funciones sobre todo ceremoniales, aunque Vučić la convirtió en el centro del poder. Una victoria de Saičić completaría el relevo: el movimiento que nació en las calles controlaría el Parlamento y la jefatura del Estado.

[ANÁLISIS] La participación será el dato por vigilar. Sin un candidato del partido de Vučić, muchos de sus votantes pueden quedarse en casa, y una asistencia muy baja daría a sus críticos un argumento contra el ganador.

## Qué sigue

[HECHO] Actualización de la tarde del domingo: las casillas cerraron a las 20:00, hora local, y comenzó el conteo, según France 24 y B92. La participación fue mucho menor que en las parlamentarias de octubre: rondaba 30% a las 18:00, según la comisión electoral citada por Aaj News, y 31.8% a las 19:00, según la misión de observación Crta citada por medios serbios.

[DECLARACIÓN: Aleksandar Vučić] El expresidente dio por ganador a Saičić en primera vuelta, con datos preliminares de su propio partido, según B92. La organización Kreni-Promeni también felicitó al candidato, según 021.rs.

[EN DESARROLLO] No hay todavía un resultado oficial. Al cierre de esta actualización, Saičić había evitado adelantar una cifra, y la comisión electoral aún no difundía datos en los reportes consultados. Si nadie obtiene más de la mitad de los votos, los dos primeros irán a una segunda vuelta en un plazo de 15 días.`,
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
    ],
    developing: true, authorName: DESK, authorRole: "Europa",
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
];

export default day;
