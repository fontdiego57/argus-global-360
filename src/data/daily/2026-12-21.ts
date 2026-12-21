import { DESK, INVEST, src, type NewsSeed } from "../news";

// Notas del lunes 21 de diciembre de 2026 (hora del centro de México).
const day: NewsSeed[] = [
  // ───────────── MEDIO ORIENTE ─────────────
  {
    at: "2026-12-21T12:52:00Z", eventDate: "2026-12-20T09:00:00Z", slug: "dron-huti-ataca-planta-gas-khazeen-yeda-coalicion-respuesta-firme", kind: "noticia",
    title: "Un dron hutí alcanza una planta de gas en Yeda; la coalición saudí promete una «respuesta firme»",
    subtitle: "El ataque contra la empresa Khazeen, filial de la saudí GASCO, llegó un día después de que los hutíes declararan objetivo a Yeda y a los puertos saudíes del Mar Rojo.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["SAU", "YEM"], tags: ["Arabia Saudita", "Yemen", "hutíes", "Yeda", "gas LP", "Mar Rojo"],
    summary: [
      "La coalición encabezada por Arabia Saudita informó que un dron lanzado por los hutíes atacó el domingo 20 de diciembre las instalaciones de la empresa de gas Khazeen en Yeda.",
      "Su vocero, Turki al-Malki, dijo que los ataques contra civiles e infraestructura civil «serán respondidos con firmeza».",
      "No se informó oficialmente de daños ni de víctimas; los hutíes se atribuyeron el ataque.",
    ],
    body: `[HECHO] Un dron lanzado por los hutíes de Yemen atacó el domingo 20 de diciembre las instalaciones de la empresa Khazeen en la ciudad saudí de Yeda, sobre el Mar Rojo, según informó la coalición militar encabezada por Arabia Saudita, de acuerdo con Al Arabiya, Saudi Gazette, The Defense Post y Baird Maritime.

[HECHO] Khazeen es una filial de la Compañía Nacional de Gas e Industrialización (GASCO) de Arabia Saudita y opera instalaciones de almacenamiento y llenado de gas licuado de petróleo (gas LP) en el reino, según Baird Maritime y The Defense Post.

[DECLARACIÓN: Turki al-Malki, vocero de la coalición] Afirmó que los ataques sistemáticos de la milicia hutí contra civiles e infraestructura civil «serán respondidos con firmeza», y que la coalición se apega al derecho internacional humanitario, según Saudi Gazette y Al Arabiya.

[HECHO] La coalición no dio detalles de daños ni de víctimas; Baird Maritime y The Defense Post señalaron que el alcance de los daños no estaba claro. Los hutíes se atribuyeron el ataque el domingo por la noche, según Baird Maritime y Gulf News.

## Cronología

[HECHO] El sábado 19 de diciembre, el vocero militar hutí Yahya Saree declaró objetivos a Yeda y a los demás puertos saudíes del Mar Rojo, en represalia por los bombardeos de la coalición contra el puerto yemení de Ras Isa, y pidió a las navieras retirar sus barcos de esos puertos, según The Defense Post y Baird Maritime. Argus Global 360 reportó ese ataque contra Ras Isa el domingo.

[EN DESARROLLO] Algunos medios mencionan una interrupción eléctrica limitada y una alerta de protección civil que se levantó poco después; esos detalles no aparecen en todas las fuentes, por lo que Argus Global 360 no los da por confirmados.

## Qué sigue

[ANÁLISIS] Con el ataque a Yeda, los hutíes cumplen la amenaza contra la costa saudí del Mar Rojo, la costa por la que Riad exporta parte de su crudo para evitar el Golfo y Ormuz. Una «respuesta firme» de la coalición podría abrir un nuevo ciclo de ataques contra infraestructura energética en ambos lados.`,
    context: "Los hutíes, aliados de Irán, han atacado en las últimas semanas refinerías, plantas eléctricas e instalaciones de gas en Arabia Saudita, mientras la coalición bombardea puertos yemeníes.",
    whyItMatters: "Yeda es el principal puerto saudí del Mar Rojo y un nodo del abasto energético del reino; un ataque ahí amplía el frente más allá de las zonas fronterizas.",
    consequences: "Más ataques sobre la costa del Mar Rojo podrían elevar los seguros marítimos y añadir prima de riesgo al petróleo y al gas.",
    mexicoImpact: "México importa gas LP y combustibles; las tensiones en las rutas energéticas del Golfo y el Mar Rojo presionan los precios internacionales que se trasladan al consumidor.",
    mapEvent: { lat: 21.4858, lng: 39.1925, kind: "conflicto", label: "Yeda, Arabia Saudita" },
    sources: [
      src("Al Arabiya — Houthi drone attack targets gas company in Saudi Arabia's Jeddah, coalition says", "https://english.alarabiya.net/News/middle-east/2026/12/20/houthi-drone-attack-targets-gas-company-in-saudi-arabia-s-jeddah-coalition-says"),
      src("Saudi Gazette — Coalition vows firm response after Houthi drone strikes Jeddah gas facility", "https://saudigazette.com.sa/article/667097/saudi-arabia/coalition-vows-firm-response-after-houthi-drone-strikes-jeddah-gas-facility"),
      src("The Defense Post — Saudi-Led Coalition Says Houthi Drone Hit Jeddah Gas Facility", "https://thedefensepost.com/2026/12/20/saudi-led-coalition-says-houthi-drone-hit-jeddah-gas-facility/"),
      src("Baird Maritime — Houthi drone strikes Jeddah LPG facility, Saudi-led coalition says", "https://www.bairdmaritime.com/security/incidents/acts-of-war/houthi-drone-strike-jeddah-lpg"),
      src("Gulf News — Saudi Arabia reports Houthi drone attack on Jeddah gas company", "https://gulfnews.com/world/gulf/saudi/saudi-arabia-reports-houthi-drone-attack-on-jeddah-gas-company-1.500790256"),
    ],
    authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-21T12:53:00Z", eventDate: "2026-12-20T12:00:00Z", slug: "drones-alcanzan-dos-buques-tanque-basora-al-faw-ukmto-tercer-incidente", kind: "noticia",
    title: "Drones alcanzan dos buques tanque frente a Basora; la UKMTO reporta otro petrolero dañado al sur de Al Faw",
    subtitle: "Es el tercer incidente contra petroleros en aguas del sur de Irak desde el 15 de diciembre; nadie se ha atribuido los ataques y no hubo víctimas.",
    category: "energia", regions: ["medio-oriente"], countries: ["IRQ", "IRN"], tags: ["Irak", "Basora", "buques tanque", "drones", "UKMTO", "petróleo"],
    summary: [
      "Un dron golpeó la chimenea del petrolero SHT2, con bandera de Islas Marshall, en la zona de transferencia entre buques frente a Basora, según el gobierno iraquí.",
      "Restos cayeron sobre el petrolero OPHELIA1, con bandera de Panamá, anclado cerca. No hubo heridos.",
      "Por separado, la agencia británica UKMTO informó que un proyectil desconocido dañó un buque tanque a unas 22.5 millas náuticas al sur de Al Faw.",
    ],
    body: `[HECHO] Un dron no identificado alcanzó el domingo 20 de diciembre la chimenea del buque tanque SHT2, con bandera de Islas Marshall, en la zona de transferencia de crudo entre barcos frente a los puertos de Basora, en el sur de Irak, según la oficina de prensa del comandante en jefe iraquí citada por Arab News (Pakistán) y gCaptain. Los restos cayeron sobre el petrolero OPHELIA1, con bandera de Panamá, que estaba anclado cerca. No se reportaron víctimas.

[HECHO] Por separado, la agencia británica de operaciones marítimas UKMTO informó que un proyectil desconocido alcanzó un buque tanque a unas 22.5 millas náuticas al sur de Al Faw, en la provincia de Basora, y le causó daños, sin víctimas, según Anadolu y Arab News. La UKMTO no identificó el barco ni su bandera.

[EN DESARROLLO] No está claro si el reporte de la UKMTO se refiere al SHT2 o a un ataque distinto, según gCaptain y Arab News. Nadie se ha atribuido los ataques y no se ha precisado el tipo de proyectil.

## Cronología

[HECHO] Es al menos el tercer incidente contra petroleros frente a la costa de Basora desde el 15 de diciembre: ese día el buque Pure Point sufrió daños menores en la proa por un dron, y el 16 la UKMTO reportó otro petrolero alcanzado por un proyectil cerca del puerto, según Arab News y gCaptain. Los ataques ocurren mientras sigue el bloqueo naval de Estados Unidos que restringe las exportaciones de crudo de Irán, de acuerdo con Rigzone.

## Qué sigue

[ANÁLISIS] Basora concentra casi todas las exportaciones petroleras de Irak, segundo productor de la OPEP. La repetición de ataques en la zona de transferencia entre buques —usada también para mezclar y reexpedir crudo— eleva el costo de los seguros y podría llevar a navieras a evitar la zona, lo que restaría oferta en un mercado que la semana pasada ya recuperó cerca de 6%.

${INVEST}`,
    context: "Desde mediados de diciembre se multiplican los ataques contra buques tanque en Ormuz, el Golfo y aguas iraquíes, en medio del bloqueo naval de EE. UU. a Irán.",
    whyItMatters: "Irak exporta la mayor parte de su crudo por Basora; los ataques amenazan una de las principales fuentes de oferta del Golfo.",
    consequences: "Si los incidentes continúan, podrían suspenderse operaciones de carga o encarecer los fletes y seguros, con presión al alza sobre el Brent.",
    mexicoImpact: "Un petróleo más caro eleva el costo de las gasolinas que México importa, aunque mejora los ingresos de Pemex por exportación.",
    mapEvent: { lat: 29.6, lng: 48.8, kind: "conflicto", label: "Aguas frente a Al Faw, Basora (Irak)" },
    sources: [
      src("Anadolu — Tanker struck by 'unknown projectile' off Iraq's Basra: UK maritime agency", "https://www.aa.com.tr/en/middle-east/tanker-struck-by-unknown-projectile-off-iraq-s-basra-uk-maritime-agency/4165305"),
      src("Arab News (Pakistán) — Drones target 2 tankers at Iraq's Basra ports; UKMTO reports vessel struck south of Al-Faw", "https://arabnews.pk/middle-east/drones-target-2-tankers-at-iraqs-basra-ports-ukmto-reports-vessel-struck-south-of-al-faw-3010574"),
      src("gCaptain — Two Oil Tankers Struck By Drone At Iraq's Basra Ports", "https://gcaptain.com/two-oil-tankers-struck-by-drone-at-iraqs-basra-ports/"),
      src("Rigzone — Two Tankers Struck in Iraqi Waters", "https://www.rigzone.com/news/wire/two_tankers_struck_in_iraqi_waters-21-dec-2026-185358-article/"),
    ],
    authorName: DESK, authorRole: "Energía",
  },
  // ───────────── RUSIA–UCRANIA ─────────────
  {
    at: "2026-12-21T12:54:00Z", eventDate: "2026-12-21T05:30:00Z", slug: "rusia-lanza-126-drones-ucrania-derriba-101-ataque-nevinnomyssk-mozdok", kind: "noticia",
    title: "Rusia lanza 126 drones contra Ucrania y Kiev responde con ataques sobre Nevinnomyssk, Mozdok y Vorónezh",
    subtitle: "La Fuerza Aérea ucraniana dijo haber derribado o neutralizado 101 aparatos; del lado ruso, los gobernadores informaron de drones interceptados y ningún muerto.",
    category: "rusia-ucrania", regions: ["rusia-ucrania", "europa"], countries: ["UKR", "RUS"], tags: ["Ucrania", "Rusia", "drones", "Shahed", "Nevinnomyssk", "tregua"],
    summary: [
      "Rusia lanzó 126 drones contra Ucrania en la noche del 20 al 21 de diciembre, 113 de ellos de tipo Shahed a reacción, según la Fuerza Aérea ucraniana.",
      "Las defensas derribaron o neutralizaron 101; hubo impactos en 10 puntos y caída de restos en otros cinco.",
      "Drones ucranianos atacaron la zona industrial de Nevinnomyssk, en Stávropol, y la región de Mozdok, en Osetia del Norte, sin víctimas según las autoridades rusas.",
    ],
    body: `[HECHO] Rusia lanzó 126 drones de ataque contra Ucrania entre las 18:00 del domingo 20 de diciembre y la mañana del lunes 21, de los cuales 113 eran de tipo Shahed a reacción, además de señuelos Gerbera y Parodiya, según el reporte de la Fuerza Aérea ucraniana recogido por Interfax-Ucrania, 112.ua y Censor.net. Los aparatos se lanzaron desde Oriol y Millerovo, en Rusia, y desde Hvardiiske, en la Crimea ocupada.

[HECHO] Las defensas antiaéreas derribaron o neutralizaron 101 drones, 88 de ellos a reacción; se registraron impactos en 10 puntos y caída de restos en otros cinco, de acuerdo con Interfax-Ucrania y 112.ua. La Fuerza Aérea advirtió que el ataque continuaba y que varios drones seguían en el espacio aéreo ucraniano, por lo que las cifras son preliminares.

[HECHO] Del lado ruso, el gobernador de Stávropol, Vladímir Vladímirov, dijo que drones ucranianos se dirigieron contra la zona industrial de Nevinnomyssk, donde opera la planta química Nevinnomyssky Azot, y que no hubo daños a empresas, según Nasha Niva y Yahoo News. Las autoridades de Osetia del Norte reportaron 18 drones derribados sobre la zona de Mozdok y ningún herido. El Ministerio de Defensa ruso afirmó haber derribado 164 drones ucranianos en distintas regiones, según TASS; la cifra no ha sido verificada de forma independiente.

[EN DESARROLLO] Canales ucranianos afirman que el objetivo en Mozdok fue un arsenal de municiones del Ministerio de Defensa ruso; Moscú no lo ha confirmado. Tampoco hay un balance oficial de víctimas en Ucrania por el ataque nocturno.

## Cronología

[HECHO] La noche anterior, del 19 al 20 de diciembre, Ucrania atacó por segunda vez en tres días el puente de Kerch, como informó Argus Global 360. La zona industrial de Nevinnomyssk ya había sido atacada el 10 de diciembre.

## Qué sigue

[ANÁLISIS] El intercambio de ataques no baja de intensidad a tres días de la primera tregua navideña pactada con mediación de Estados Unidos, que debe empezar el 24 de diciembre. Ambos lados parecen buscar golpes contra infraestructura antes del alto el fuego temporal.`,
    context: "Rusia y Ucrania acordaron treguas temporales para Navidad, Año Nuevo y la Navidad ortodoxa; en la semana previa ambos han intensificado los ataques con drones.",
    whyItMatters: "La magnitud de los ataques a días de la tregua anticipa dificultades para que el alto el fuego se respete.",
    consequences: "Los ataques a plantas químicas y depósitos rusos buscan afectar la producción de municiones; los de Rusia, la red eléctrica ucraniana en pleno invierno.",
    mexicoImpact: "La guerra mantiene la volatilidad en energía, fertilizantes y granos, insumos que México importa.",
    mapEvent: { lat: 44.6333, lng: 41.9444, kind: "conflicto", label: "Nevinnomyssk, Stávropol (Rusia)" },
    sources: [
      src("Interfax-Ucrania — Ukraine downs 101 of 126 drones, 10 sites hit", "https://en.interfax.com.ua/news/general/1255387.html"),
      src("112.ua — Ukraine's Air Defense Downs 101 of 126 Russian Strike Drones in One Day", "https://112.ua/en/rosia-zapustila-126-udarnih-bezpilotnikiv-po-ukraini-za-dobu-zbito-101-bpla-206113"),
      src("Censor.net — Nighttime attack on Ukraine on December 21: Air defense forces shot down and neutralized 101 enemy UAVs", "https://censor.net/en/news/4039712/nighttime-attack-on-ukraine-on-december-21-air-defense-forces-shot-down-and-neutralized-101-enemy"),
      src("Nasha Niva — Ukrainian drones again attacked an industrial zone with a chemical plant in Russia's Stavropol Krai and an arsenal in North Ossetia", "https://nashaniva.com/en/412077"),
      src("Yahoo News — Ukrainian drones hit Russian chemical plant and military arsenal", "https://www.yahoo.com/news/world/articles/ukrainian-drones-hit-russian-chemical-105135791.html"),
      src("TASS — Damage in Voronezh Region, 164 UAVs: Ukrainian attacks' aftermath", "https://tass.com/politics/2238625"),
    ],
    authorName: DESK, authorRole: "Rusia–Ucrania",
  },
  // ───────────── MÉXICO ─────────────
  {
    at: "2026-12-21T12:55:00Z", eventDate: "2026-12-20T18:45:00Z", slug: "sheinbaum-entrega-228-viviendas-yenekamu-los-cabos-vivienda-bienestar", kind: "noticia",
    title: "Sheinbaum entrega en Los Cabos las primeras 228 casas de Vivienda para el Bienestar del desarrollo Yenekamú",
    subtitle: "Son la primera etapa de un conjunto de 704 viviendas de la Conavi en Cabo San Lucas, el primer desarrollo del programa federal que empezó a construirse.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["Sheinbaum", "vivienda", "Conavi", "Los Cabos", "Baja California Sur", "Vivienda para el Bienestar"],
    summary: [
      "La presidenta Claudia Sheinbaum entregó el domingo 20 de diciembre 228 viviendas del fraccionamiento Yenekamú, en Cabo San Lucas.",
      "Son la primera etapa de un desarrollo de 704 casas construido por la Comisión Nacional de Vivienda (Conavi).",
      "Sheinbaum dijo que Los Cabos tiene de las viviendas más caras del país y que los trabajadores del turismo necesitan opciones accesibles.",
    ],
    body: `[HECHO] La presidenta Claudia Sheinbaum entregó el domingo 20 de diciembre las primeras 228 viviendas del fraccionamiento Yenekamú, en Cabo San Lucas, municipio de Los Cabos, Baja California Sur, como parte del programa Vivienda para el Bienestar, según Infobae, UnoTV y La Razón.

[HECHO] Las casas son la primera etapa de un desarrollo de 704 viviendas construido por la Comisión Nacional de Vivienda (Conavi), según varias de las fuentes consultadas. Yenekamú fue el primer desarrollo del programa federal en iniciar obras, por lo que medios locales y nacionales describen a Los Cabos como la «cuna» de Vivienda para el Bienestar, según ABC Noticias y UnoTV.

[DECLARACIÓN: Claudia Sheinbaum, presidenta de México] Argumentó que Los Cabos tiene algunas de las viviendas y hospedajes más caros del país, por lo que se necesitan opciones accesibles para los trabajadores del turismo, según Infobae y UnoTV.

[HECHO] El evento cerró la gira de fin de semana de la presidenta por el noroeste, que incluyó la firma del decreto de restitución de tierras al pueblo yaqui en Pótam, Sonora, el sábado 19, como informó Argus Global 360.

## Qué sigue

[ANÁLISIS] Vivienda para el Bienestar es uno de los programas centrales del sexenio y su meta nacional depende de que desarrollos como Yenekamú se terminen a tiempo: aún faltan 476 de las 704 casas de este conjunto. En destinos turísticos como Los Cabos, donde la renta absorbe buena parte del salario, el ritmo de entrega será una prueba de si el programa logra bajar el costo de vivir cerca del trabajo.`,
    context: "El gobierno federal impulsa el programa Vivienda para el Bienestar, operado por la Conavi y el Infonavit, para construir y financiar casas a familias de bajos ingresos.",
    whyItMatters: "La falta de vivienda asequible en polos turísticos obliga a muchos trabajadores a vivir lejos o en asentamientos irregulares.",
    consequences: "El avance del resto del desarrollo y de otros conjuntos determinará si el programa cumple sus metas antes del fin del sexenio.",
    mexicoImpact: "La construcción de vivienda social impulsa el empleo en la construcción y puede aliviar el costo de la vivienda en zonas turísticas.",
    mapEvent: { lat: 22.8905, lng: -109.9167, kind: "evento", label: "Cabo San Lucas, Baja California Sur" },
    sources: [
      src("Infobae — Sheinbaum entrega 228 hogares en Los Cabos: programa Vivienda para el Bienestar", "https://www.infobae.com/mexico/2026/12/20/claudia-sheinbaum-entrega-228-hogares-en-los-cabos-programa-vivienda-para-el-bienestar-preve-creditos-y-regularizacion-para-12-millones-de-familias/"),
      src("UnoTV — Sheinbaum entrega 228 viviendas en Los Cabos, Baja California Sur", "https://unotv.com/nacional/sheinbaum-entrega-228-viviendas-en-los-cabos-baja-california-sur"),
      src("La Razón — Sheinbaum entrega 228 viviendas del fraccionamiento 'Yenekamú' en Los Cabos", "https://www.razon.com.mx/mexico/2026/12/20/sheinbaum-entrega-228-viviendas-del-fraccionamiento-yenekamu-en-los-cabos-baja-california-sur/"),
      src("ABC Noticias — Sheinbaum entrega 228 viviendas en Los Cabos, 'cuna' del programa Vivienda para el Bienestar", "https://abcnoticias.mx/nacional/2026/12/20/los-cabos-cuna-de-vivienda-para-el-bienestar-sheinbaum-entrega-casas-299105.html"),
      src("Eje Central — Claudia Sheinbaum entrega las primeras 228 casas en Baja California Sur", "https://www.ejecentral.com.mx/nuestro-eje/claudia-sheinbaum-entrega-las-primeras-228-casas-en-baja-california-sur-asi-son-las-casas-de-yenekamu"),
    ],
    authorName: DESK, authorRole: "Política",
  },
  // ───────────── MERCADOS ─────────────
  {
    at: "2026-12-21T12:56:00Z", eventDate: "2026-12-21T06:00:00Z", slug: "bolsas-asia-suben-lunes-nikkei-kospi-taiex-semana-navidad", kind: "breve",
    title: "Las bolsas de Asia arrancan al alza la semana de Navidad tras el mejor tramo de tres días de Wall Street desde abril de 2025",
    subtitle: "El Nikkei subió entre 1.3% y 1.6% según la hora del reporte; el Taiex de Taiwán ganó alrededor de 2.8% pese a la frase de Trump sobre los chips «hechos en China».",
    category: "trading", regions: ["china-asia-pacifico", "estados-unidos-canada"], countries: ["JPN", "KOR", "TWN", "USA"], tags: ["bolsas", "Nikkei", "Kospi", "Taiex", "Wall Street", "chips"],
    summary: [
      "Las bolsas asiáticas subieron el lunes 21 de diciembre tras un repunte de tres días en Wall Street, el mejor desde abril de 2025.",
      "El Nikkei 225 avanzó entre 1.3% y 1.6%, en torno a 61,300–61,400 puntos; el Taiex de Taiwán, alrededor de 2.8%.",
      "Es una semana corta: el mercado estadounidense cierra temprano el jueves 24 y no opera el viernes 25.",
    ],
    body: `[HECHO] Las principales bolsas de Asia abrieron la semana de Navidad con alzas el lunes 21 de diciembre, después de que el S&P 500 cerrara el viernes con su mejor racha de tres días desde abril de 2025, según AP y AAP. El S&P 500 subió 1.5% el viernes y quedó a 6.6% de su máximo histórico, tras haber caído casi 12% por debajo de ese nivel a inicios de la semana, de acuerdo con AP.

[HECHO] En Tokio, el Nikkei 225 avanzó entre 1.3% y 1.6% según la hora del reporte, en la zona de 61,276 a 61,439 puntos, impulsado por empresas de tecnología y de defensa, según AP y Emirates 24|7. Las fuentes no coinciden en el avance del Kospi de Seúl: AAP reportó 2.7% y Emirates 24|7, 1.8%. El Hang Seng de Hong Kong subió alrededor de 1%.

[HECHO] El Taiex de Taiwán ganó alrededor de 2.8%, pese a que el presidente Donald Trump describió el jueves 18 los chips fabricados en Taiwán como «hechos en China», según AP, AAP y NPR. La cancillería taiwanesa rechazó la frase: «hecho en Taiwán significa hecho en Taiwán», de acuerdo con NPR.

[HECHO] Es una semana corta para Wall Street: el mercado cerrará temprano el jueves 24 y no operará el viernes 25 por Navidad, según AP y TipRanks. El dato principal será el reporte de inflación de EE. UU. del miércoles 23.

## Qué sigue

[ANÁLISIS] El rebote global descansa en el sector de chips y en la expectativa de que la Reserva Federal no acelere sus alzas. Con volúmenes bajos por las fiestas, el dato de inflación del miércoles puede mover los mercados más de lo normal, incluido el tipo de cambio peso-dólar.

${INVEST}`,
    context: "Los mercados vienen de semanas volátiles por las alzas de tasas de la Fed y del Banco de Japón y por los ataques contra buques en Medio Oriente.",
    whyItMatters: "El ánimo de los mercados de Asia y EE. UU. marca el apetito por activos de riesgo, incluidos los de economías emergentes como México.",
    consequences: "Si el repunte se sostiene, podría favorecer al peso y a la Bolsa Mexicana; un dato de inflación alto en EE. UU. lo revertiría.",
    mexicoImpact: "Un mayor apetito por riesgo suele apoyar al peso; la frase de Trump sobre Taiwán recuerda que la política de chips de EE. UU. puede cambiar las cadenas de suministro en las que México busca insertarse.",
    sources: [
      src("AP vía U.S. News — Asian Shares Advance After US Stocks Rally to Their Best 3-Day Stretch Since Two Aprils Ago", "https://www.usnews.com/news/us/articles/2026-12-21/asian-shares-advance-after-us-stocks-rally-to-their-best-3-day-stretch-since-two-aprils-ago"),
      src("AAP vía Michael West Media — Asian stocks close higher on rousing US rally", "https://michaelwest.com.au/shares-rise-in-asia-inflation-and-nvidia-remain-a-risk-aap"),
      src("Emirates 24|7 — Asian shares rise as Wall Street posts best three-day rally since April 2025", "https://www.emirates247.com/business/asian-shares-rise-as-wall-street-posts-best-three-day-rally-since-april-2025/9020"),
      src("NPR — Trump calls Taiwan chips 'made in China,' raising U.S. policy questions", "https://www.npr.org/2026/12/21/g-s1-160660/trump-calls-taiwan-chips-made-in-china-raising-u-s-policy-questions"),
      src("TipRanks — Stock Market Today, Dec. 21: Holiday-Shortened Week Kicks Off With PCE Data Ahead", "https://www.tipranks.com/news/stock-market-today-dec-21-holiday-shortened-week-kicks-off-with-pce-data-ahead"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
];

export default day;
