import { DESK, INVEST, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  {
    at: "2026-12-27T12:55:00Z", slug: "israel-bombardea-bekaa-nabi-chit-hezbola-confirma-muerte-abu-issa-aoun", kind: "noticia", featured: true,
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

## Lo que no está claro

[EN DESARROLLO] No hay una cifra única de víctimas del ataque del sábado. Al Jazeera habla del comandante y otras dos personas; elDiario.es, de al menos nueve muertos más. Tampoco hay un balance consolidado de los bombardeos en la Bekaa.

[ANÁLISIS] En un solo fin de semana, Israel pasó de un golpe puntual cerca de la capital a una campaña de ataques en el este. Eso reduce el espacio para tratar la muerte de Abu Issa como un episodio aislado.

[ANÁLISIS] Hezbolá enfrenta un dilema. Si responde contra Israel, arriesga otra guerra cuando ya está en conflicto con el gobierno libanés. Si no lo hace, exhibe debilidad ante su propia base.

## Qué sigue

[ANÁLISIS] Lo inmediato es ver qué ocurre después del funeral: si vuelve el bloqueo del aeropuerto, si hay disparos contra el norte de Israel y si Washington interviene para contener a las partes.`,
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
    at: "2026-12-27T12:55:00Z", slug: "serbia-elecciones-presidenciales-27-diciembre-2026-saicic-dacic-karic", kind: "noticia",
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

[EN DESARROLLO] No hay resultados al momento de publicar esta nota. Se esperan después del cierre de las casillas, a las 13:00 del centro de México. Si nadie obtiene más de la mitad de los votos, los dos primeros irán a una segunda vuelta en un plazo de 15 días.`,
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
];

export default day;
