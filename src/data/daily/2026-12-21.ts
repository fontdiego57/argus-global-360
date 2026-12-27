import { DESK, INVEST, photo, src, type NewsSeed } from "../news";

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
  // ───────────── CORTE DE LA TARDE ─────────────
  {
    at: "2026-12-21T19:55:00Z", slug: "sheinbaum-rechaza-intervencion-militar-cuba-bloqueo-energetico-tepic", kind: "noticia",
    title: "Sheinbaum rechaza una intervención militar de EE. UU. en Cuba y pide levantar el bloqueo de combustible a la isla",
    subtitle: "Desde Tepic, la presidenta defendió que el futuro de Cuba lo deciden los cubanos, llamó al diálogo con participación de la ONU y confirmó que seguirá la ayuda humanitaria.",
    category: "diplomacia", regions: ["mexico", "america-latina", "estados-unidos-canada"], countries: ["MEX", "CUB", "USA"], tags: ["Claudia Sheinbaum", "Cuba", "Estados Unidos", "bloqueo energético", "ONU", "Nayarit"],
    summary: [
      "Sheinbaum pidió el lunes 21 de diciembre evitar una intervención militar estadounidense en Cuba.",
      "Reclamó el fin del bloqueo al suministro de combustible y propuso el diálogo y a Naciones Unidas como vía para resolver diferencias.",
      "México mantendrá el envío de ayuda humanitaria a la isla.",
    ],
    body: `[HECHO] La presidenta Claudia Sheinbaum rechazó el lunes 21 de diciembre una posible intervención militar de Estados Unidos en Cuba, durante su conferencia matutina en Tepic, Nayarit, según La Jornada, El Universal, Milenio y Radio Fórmula.

[DECLARACIÓN: Claudia Sheinbaum, presidenta de México] «Las intervenciones no llevan a nada bueno nunca», dijo, de acuerdo con Radio Fórmula; La Jornada recoge la misma idea.

[HECHO] La mandataria sostuvo que son los propios cubanos quienes definen el futuro de su país, en línea con el principio constitucional de autodeterminación de los pueblos, según Infobae y El Universal. Si hay problemas, añadió, deben atenderse con diálogo y con la participación de la ONU, según El Universal y Milenio.

## El bloqueo de combustible

[HECHO] Sheinbaum pidió además que se levanten las restricciones al suministro de energía a la isla. Radio Fórmula y Crónica señalan que Washington ha restringido desde enero la llegada de petróleo a Cuba.

[HECHO] México mantendrá el envío de ayuda humanitaria, según Crónica y Radio Fórmula. No es un reclamo nuevo: el 15 de diciembre, en la cumbre del G20 en Miami, Sheinbaum ya había pedido ante Donald Trump acciones humanitarias por la crisis energética cubana, según Forbes México e Informador.

## Lo que no está confirmado

[EN DESARROLLO] La declaración responde a un aumento de las tensiones, no al anuncio de una operación. Argus Global 360 no encontró confirmación oficial de que Washington haya decidido una acción militar contra Cuba.

## Qué sigue

[ANÁLISIS] El pronunciamiento mantiene la tradición mexicana de no intervención, pero llega en un momento delicado: México negocia con Washington los aranceles a autos y acero y la revisión del T-MEC. Al apoyarse en la Constitución y en la ONU, Sheinbaum marca distancia sin convertir el tema en un choque directo con Trump. La prueba práctica será si la ayuda mexicana puede continuar sin nuevas presiones de Estados Unidos.`,
    context: "Cuba atraviesa una crisis energética agravada por las restricciones estadounidenses al suministro de petróleo. México ha enviado ayuda humanitaria a la isla.",
    whyItMatters: "México es uno de los interlocutores de Cuba en la región y, al mismo tiempo, el principal socio comercial de Estados Unidos.",
    consequences: "Una escalada en Cuba tendría efectos migratorios, energéticos y diplomáticos en todo el Caribe.",
    mexicoImpact: "Una crisis mayor en la isla podría elevar la llegada de migrantes cubanos a México y sumar un punto de fricción con Washington en plena negociación comercial.",
    mapEvent: { lat: 23.1136, lng: -82.3666, kind: "evento", label: "La Habana, Cuba" },
    sources: [
      src("La Jornada — Sheinbaum se pronuncia contra cualquier intervención en Cuba, sobre todo una militar", "https://www.jornada.com.mx/noticia/2026/12/21/politica/sheinbaum-condena-cualquier-intervencion-militar-en-cuba-no-lleva-a-nada-bueno"),
      src("El Universal — Sheinbaum llama a evitar intervención militar en Cuba", "https://www.eluniversal.com.mx/nacion/sheinbaum-llama-a-evitar-intervencion-militar-en-cuba-quien-define-el-futuro-son-las-y-los-cubanos-afirma/"),
      src("Milenio — Claudia Sheinbaum llama a evitar una intervención militar en Cuba", "https://milenio.com/internacional/sheinbaum-llama-evitar-intervenir-cuba"),
      src("Radio Fórmula — Sheinbaum rechaza intervención militar estadounidense en Cuba ante aumento de tensiones", "https://www.radioformula.com.mx/nacional/sheinbaum-rechaza-intervencion-militar-estadounidense-en-cuba-ante-aumento-de-tensiones-20261221-0021.html"),
      src("Infobae — La Mañanera de la presidenta Claudia Sheinbaum hoy lunes 21 de diciembre", "https://www.infobae.com/mexico/2026/12/21/la-mananera-de-la-presidenta-claudia-sheinbaum-hoy-lunes-21-de-diciembre/"),
      src("Crónica — Sheinbaum pide a Trump no atacar Cuba", "https://www.cronica.com.mx/mundo/2026/12/21/sheinbaum-pide-a-trump-no-atacar-cuba-las-intervenciones-no-traen-nada-bueno/"),
      src("Forbes México — Sheinbaum pide ante Trump acciones humanitarias por crisis energética en Cuba", "https://forbes.com.mx/sheinbaum-pide-ante-trump-acciones-humanitarias-por-crisis-energetica-en-cuba/"),
      src("Informador — G20: Sheinbaum pide ante Trump acciones humanitarias por crisis energética en Cuba", "https://www.informador.mx/mexico/g20-sheinbaum-pide-ante-trump-acciones-humanitarias-por-crisis-energetica-en-cuba-20261215-0165.html"),
    ],
    authorName: DESK, authorRole: "Política",
  },
  {
    at: "2026-12-21T19:55:00Z", slug: "sheinbaum-iniciativa-extincion-dominio-bienes-funcionarios-corrupcion-2027", kind: "noticia",
    title: "Sheinbaum prepara para 2027 una iniciativa de extinción de dominio contra bienes de funcionarios corruptos",
    subtitle: "La propuesta buscaría que terrenos y recursos públicos apropiados ilegalmente regresen a la población cuando un juez lo determine; aún no hay texto ni detalles legales.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["Claudia Sheinbaum", "extinción de dominio", "corrupción", "Nayarit", "Roberto Sandoval", "Ney González"],
    summary: [
      "La presidenta anunció en Tepic que alista una iniciativa para recuperar bienes públicos apropiados ilegalmente por funcionarios y exfuncionarios.",
      "La presentaría en 2027 y se aplicaría cuando exista una resolución judicial.",
      "El anuncio surgió al hablar de los casos de los exgobernadores de Nayarit Roberto Sandoval y Ney González.",
    ],
    body: `[HECHO] La presidenta Claudia Sheinbaum anunció el lunes 21 de diciembre que prepara una iniciativa de extinción de dominio para recuperar bienes, terrenos y recursos públicos de los que se hayan apropiado ilegalmente funcionarios y exfuncionarios, según El Universal, López-Dóriga Digital, El Sur de Acapulco y Línea Directa.

[HECHO] La presentaría el próximo año. El mecanismo se aplicaría cuando un juez determine que hubo apropiación ilegal, y la intención es que lo recuperado regrese a la población, de acuerdo con las mismas fuentes.

[HECHO] Sheinbaum consideró insuficiente que los responsables pasen un tiempo detenidos y después conserven lo obtenido de forma ilícita, según López-Dóriga Digital y Entorno Informativo.

## El caso Nayarit

[HECHO] El anuncio se hizo en Tepic, al abordar los casos de los exgobernadores Roberto Sandoval y Ney González. La presidenta celebró la recuperación de terrenos vinculados a Sandoval, según MVS Noticias y Tribuna de la Bahía.

[HECHO] La Fiscalía de Nayarit mantiene acciones contra el patrimonio que relaciona con ambos exgobernadores, según Tribuna de la Bahía y MVS Noticias. Toda persona señalada conserva la presunción de inocencia mientras no exista sentencia firme en su contra.

## Lo que falta por saber

[EN DESARROLLO] El gobierno no ha publicado el texto ni ha precisado qué leyes se modificarían, cómo se protegería a terceros de buena fe o si alcanzaría casos anteriores. Argus Global 360 actualizará cuando haya un documento.

## Qué sigue

[ANÁLISIS] La extinción de dominio ya existe en México: es un procedimiento por el que el Estado reclama bienes cuyo origen lícito no se acredita, y el artículo 22 de la Constitución incluye entre sus supuestos los hechos de corrupción. Por eso la pregunta central es qué cambiaría en la práctica. Si la iniciativa exige una resolución judicial previa, su eficacia dependerá menos de la nueva ley que de la capacidad de las fiscalías para armar los casos y de los jueces para resolverlos.`,
    context: "La extinción de dominio permite al Estado quedarse, sin pago, con bienes vinculados a ciertos delitos. La Constitución ya contempla los hechos de corrupción entre sus supuestos.",
    whyItMatters: "La recuperación del patrimonio público suele ser el punto más débil de los casos de corrupción, incluso cuando hay detenidos.",
    consequences: "El debate en el Congreso podría centrarse en las garantías de defensa, la propiedad privada y el uso político de la figura.",
    mexicoImpact: "De aprobarse, afectaría a funcionarios y exfuncionarios de los tres niveles de gobierno y el destino de bienes asegurados en todo el país.",
    mapEvent: { lat: 21.5042, lng: -104.8946, kind: "evento", label: "Tepic, Nayarit" },
    sources: [
      src("El Universal — Sheinbaum alista iniciativa de extinción de dominio, ¿en qué consiste la propuesta?", "https://www.eluniversal.com.mx/nacion/extincion-de-dominio-sheinbaum-alista-iniciativa-va-por-recuperar-bienes-de-funcionarios-que-se-apropiaron-con-recursos-publicos/"),
      src("López-Dóriga Digital — ¿Prisión y devolución de bienes? Sheinbaum prepara propuesta contra la corrupción", "https://lopezdoriga.com/nacional/prision-y-devolucion-de-bienes-sheinbaum-prepara-propuesta-contra-la-corrupcion/"),
      src("El Sur de Acapulco — Sheinbaum alista extinción de dominio a bienes de funcionarios culpables", "https://suracapulco.mx/sheinbaum-alista-extincion-de-dominio-a-bienes-de-funcionarios-culpables/"),
      src("Línea Directa — Sheinbaum alista iniciativa de extinción de dominio contra corrupción para 2027", "https://lineadirectaportal.com/mexico/sheinbaum-alista-iniciativa-de-extincion-de-dominio-contra-corrupcion-para-2027-2026-12-21__1754128"),
      src("MVS Noticias — Celebra Sheinbaum recuperación de terrenos vinculados a Sandoval", "https://mvsnoticias.com/nacional/estados/2026/12/21/celebra-sheinbaum-recuperacion-de-terrenos-vinculados-a-sandoval-757577.html"),
      src("Tribuna de la Bahía — Abordan casos de Ney González y Roberto Sandoval durante mañanera de Sheinbaum en Nayarit", "https://tribunadelabahia.com.mx/ney-gonzalez-roberto-sandoval-mananera-sheinbaum-nayarit/"),
      src("Entorno Informativo — Sheinbaum considera insuficiente castigo contra Roberto Sandoval", "https://entornoinformativo.com.mx/sheinbaum-considera-insuficiente-castigo-contra-roberto-sandoval-por-apropiacion-ilegal-de-tierras/"),
    ],
    authorName: DESK, authorRole: "Política",
  },
  {
    at: "2026-12-21T19:55:00Z", eventDate: "2026-12-20T12:00:00Z", slug: "ataque-puerto-jazan-arabia-saudita-un-muerto-dos-heridos-huties", kind: "noticia",
    title: "Un ataque contra el puerto saudí de Jazán deja un trabajador muerto y dos heridos; la coalición culpa a los hutíes",
    subtitle: "Un proyectil alcanzó un muelle el domingo y provocó un incendio que fue controlado; Riad sostiene que el puerto no dejó de operar.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["SAU", "YEM"], tags: ["Arabia Saudita", "Yemen", "hutíes", "Jazán", "Mar Rojo", "petróleo"],
    summary: [
      "Un trabajador murió y dos resultaron heridos por un proyectil que impactó un muelle del puerto de Jazán el domingo 20 de diciembre.",
      "El Ministerio de Energía saudí no señaló a un responsable; la coalición encabezada por Riad culpó a los hutíes.",
      "El incendio fue controlado y, según las autoridades, no afectó las operaciones.",
    ],
    body: `[HECHO] Un proyectil impactó el domingo 20 de diciembre un muelle del puerto de Jazán, en el suroeste de Arabia Saudita, y causó la muerte de un trabajador y heridas a otros dos, según informaron el lunes las autoridades saudíes, de acuerdo con Reuters, Arab News y The Defense Post.

[HECHO] El impacto provocó un incendio que fue controlado y que no afectó las operaciones del puerto, según un funcionario del Ministerio de Energía citado por Reuters y otros medios. No hay una verificación independiente del alcance de los daños.

## Quién fue

[HECHO] El Ministerio de Energía no señaló a un responsable. La coalición militar encabezada por Arabia Saudita sí lo hizo: atribuyó el ataque a los hutíes de Yemen y anunció que responderá, según Reuters y Asharq Al-Awsat.

[HECHO] Los hutíes, respaldados por Irán, ya se habían adjudicado el domingo una serie de operaciones contra objetivos en territorio saudí, entre ellas una contra el puerto de Jazán, según Gulf News y Daily News Egypt.

## Cómo se llegó aquí

[HECHO] El sábado 19 de diciembre, los hutíes amenazaron con atacar los puertos saudíes del Mar Rojo en represalia por los bombardeos de la coalición contra el puerto yemení de Ras Isa. El domingo, un dron alcanzó además una planta de gas en Yeda, como informó Argus Global 360.

## Qué sigue

[ANÁLISIS] El ataque cruza un umbral: a diferencia del de Yeda, en el que no se informó de víctimas, este dejó un muerto en una instalación portuaria. Eso eleva la presión sobre Riad para responder. Jazán alberga además una refinería, por lo que nuevos ataques ahí podrían pesar en el mercado petrolero, que ya paga una prima por los ataques contra buques en torno a Ormuz.`,
    context: "Arabia Saudita y los hutíes han pasado de los ataques esporádicos a golpes contra puertos y energía en ambos lados de la frontera.",
    whyItMatters: "Los puertos saudíes del Mar Rojo son una salida alterna para el crudo cuando el estrecho de Ormuz está bajo presión.",
    consequences: "Es probable una respuesta militar de la coalición en Yemen y un aumento del costo de los seguros marítimos en el Mar Rojo.",
    mexicoImpact: "El efecto llegaría por el precio del petróleo: mejora el ingreso por exportación de crudo, pero encarece las gasolinas importadas.",
    mapEvent: { lat: 16.8892, lng: 42.5511, kind: "evento", label: "Puerto de Jazán, Arabia Saudita" },
    sources: [
      src("Reuters vía U.S. News — Saudi Arabia Says One Killed, Two Wounded in Attack on Jazan Port", "https://www.usnews.com/news/world/articles/2026-12-21/saudi-arabia-says-one-killed-two-wounded-in-attack-on-jazan-port"),
      src("Arab News — One dead, two injured in Houthi attack on Jazan port", "https://www.arabnews.pk/saudi-arabia/one-dead-two-injured-in-houthi-attack-on-jazan-port-3010606"),
      src("Asharq Al-Awsat — Coalition Vows Response to Houthi Attack on Jazan Port", "https://english.aawsat.com/gulf/5355095-coalition-vows-response-houthi-attack-jazan-port"),
      src("The Defense Post — Saudi Arabia Says Projectile Strike on Jazan Port Killed a Worker", "https://thedefensepost.com/2026/12/21/saudi-arabia-jazan-port-strike/"),
      src("Gulf News — Middle East war: Saudi Arabia issues warning after Jeddah gas facility attack", "https://gulfnews.com/uae/middle-east-war-saudi-arabia-issues-warning-after-jeddah-gas-facility-attack-israeli-attacks-on-gaza-continue-1.500790113"),
      src("Daily News Egypt — World news today, 20 Dec: Houthis hit Saudi gas firm", "https://africa.dailynewsegypt.com/world-news-today-saudi-gas-lebanon/"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-21T19:55:00Z", slug: "oro-cae-lunes-21-diciembre-trump-pide-recorte-tres-puntos-fed-pce", kind: "noticia",
    title: "El oro cae ante la expectativa de otra alza de la Fed, mientras Trump pide un recorte de tres puntos",
    subtitle: "El metal se movió el lunes entre 3,623 y 3,650 dólares por onza según la hora; el mercado asigna alrededor de 83% de probabilidad a un alza de tasas en enero.",
    category: "metales-preciosos", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "MEX"], tags: ["oro", "plata", "Reserva Federal", "Donald Trump", "tasas de interés", "PCE"],
    summary: [
      "El oro spot bajó el lunes 21 de diciembre a la franja de 3,623 a 3,650 dólares por onza, según la hora del reporte.",
      "Los futuros dan cerca de 83% de probabilidad a un alza de tasas de la Fed en enero.",
      "Trump insistió el domingo en un recorte de tres puntos que, afirma, valdría 20 billones de dólares en diez años.",
    ],
    body: `[HECHO] El oro retrocedió el lunes 21 de diciembre, presionado por la expectativa de que la Reserva Federal vuelva a subir su tasa. Las notas de Kitco (Reuters) y CNBC ubicaron el metal en torno a 3,635 y 3,650 dólares por onza en distintos momentos de la sesión; GoldPrice.com y Fortune lo reportaron entre 3,623 y 3,627 dólares a media mañana en Nueva York. Son cotizaciones intradía, no el cierre.

[HECHO] La plata también cedió: pasó de unos 42.7 dólares por onza a primera hora, según Fortune, a cerca de 42 dólares por la tarde, según Kitco.

## Mercado y Casa Blanca, en direcciones opuestas

[HECHO] Los contratos de futuros asignan alrededor de 83% de probabilidad a un alza en la reunión de enero, según la herramienta FedWatch de CME citada por Reuters y FinanceFeeds. La Fed elevó su tasa el 9 de diciembre al rango de 4.00% a 4.25%.

[DECLARACIÓN: Donald Trump, presidente de EE. UU.] En su red Truth Social, el domingo 20 sostuvo que un recorte de tres puntos porcentuales generaría 20 billones de dólares (20 trillion, en inglés) a lo largo de diez años, según Benzinga y FinanceFeeds.

[EN DESARROLLO] Trump no explicó el cálculo detrás de esa cifra, y análisis publicados por medios financieros la cuestionan. Argus Global 360 la presenta solo como una afirmación del presidente.

## Qué sigue

[HECHO] El dato clave de la semana es el índice de precios PCE, la medida de inflación que sigue la Fed, que se publica el miércoles 23, según AP y TipRanks.

[ANÁLISIS] Un PCE alto reforzaría la apuesta por un alza en enero y pesaría sobre el oro, que no paga intereses. Uno bajo daría un respiro al metal. La presión de Trump añade otra variable: si el mercado llegara a dudar de la independencia de la Fed, el oro podría beneficiarse como refugio, aunque hoy domina el efecto de las tasas.

${INVEST}`,
    context: "El oro viene de dos semanas de pérdidas, en un entorno de alzas de tasas de la Fed, el BCE y el Banco de Japón y con un dólar cerca de sus máximos de 21 meses.",
    whyItMatters: "El choque entre la Casa Blanca y las expectativas del mercado pone a prueba la independencia de la Fed y afecta a todos los activos ligados al dólar.",
    consequences: "El dato de inflación del miércoles puede provocar movimientos amplios por el bajo volumen de la semana navideña.",
    mexicoImpact: "Más alzas de la Fed reducirían el diferencial de tasas con Banxico y podrían presionar al peso, que el lunes cotizaba alrededor de 20 por dólar. México es además el mayor productor de plata del mundo.",
    heroImage: photo("oro2", "Lingote de oro de 400 onzas. Foto de archivo, no corresponde a la jornada descrita."),
    sources: [
      src("Reuters vía Kitco — Gold falls on hawkish Fed rate outlook ahead of US inflation data", "https://www.kitco.com/news/off-the-wire/2026-12-21/gold-falls-hawkish-fed-rate-outlook-ahead-us-inflation-data"),
      src("CNBC — Gold slips on hawkish Fed rate outlook ahead of U.S. inflation data", "https://www.cnbc.com/2026/12/21/gold-price-today-metals-federal-reserve.html"),
      src("Fortune — Current price of gold: December 21, 2026", "https://fortune.com/article/current-price-of-gold-12-21-2026"),
      src("Fortune — Current price of silver as of Monday, Dec. 21, 2026", "https://fortune.com/article/current-price-of-silver-12-21-2026/"),
      src("GoldPrice.com — Gold Price Today, Monday, December 21, 2026", "https://www.goldprice.com/gold-price-today"),
      src("Kitco — Silver Price Today", "https://www.kitco.com/charts/silver"),
      src("Benzinga — Trump Says US Could Make $20 Trillion Over 10 Years If Fed Cuts Rates by 3 Points", "https://www.benzinga.com/news/politics/26/12/64328160/trump-says-us-could-make-20-trillion-over-10-years-if-fed-cuts-rates-by-3-points-serious-money"),
      src("FinanceFeeds — Dow Jones 49,575: Trump Wants 3-Point Cut, Market Sees Hike", "https://financefeeds.com/dow-jones-49575-monday-trump-three-point-rate-cut-before-pce-christmas-week-bull-50735-bear-48974/"),
      src("TipRanks — Stock Market Today, Dec. 21: Holiday-Shortened Week Kicks Off With PCE Data Ahead", "https://www.tipranks.com/news/stock-market-today-dec-21-holiday-shortened-week-kicks-off-with-pce-data-ahead"),
      src("AP vía U.S. News — Asian Shares Advance After US Stocks Rally", "https://www.usnews.com/news/us/articles/2026-12-21/asian-shares-advance-after-us-stocks-rally-to-their-best-3-day-stretch-since-two-aprils-ago"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-21T19:55:00Z", slug: "kremlin-tres-treguas-navidenas-sin-extension-zelenski-negociaciones-trilaterales", kind: "noticia",
    title: "El Kremlin mantiene solo tres treguas navideñas y dice desconocer la petición de Zelenski de extenderlas",
    subtitle: "Dmitri Peskov espera que las conversaciones trilaterales con Estados Unidos y Ucrania se retomen después de las fiestas; la primera pausa está prevista para el jueves 24.",
    category: "rusia-ucrania", regions: ["rusia-ucrania"], countries: ["RUS", "UKR", "USA"], tags: ["Kremlin", "Dmitri Peskov", "Volodímir Zelenski", "tregua navideña", "negociaciones", "Mar Negro"],
    summary: [
      "Peskov dijo el lunes que Rusia trabaja sobre la base de tres periodos de alto el fuego y que no conoce una petición de ampliarlos.",
      "Ucrania había propuesto una tregua continua del 24 de diciembre al 8 de enero y buscar que se prolongue.",
      "Moscú espera retomar el formato trilateral de negociación después de Año Nuevo.",
    ],
    body: `[HECHO] El vocero del Kremlin, Dmitri Peskov, dijo el lunes 21 de diciembre que no tiene conocimiento de una petición de Ucrania para extender las treguas de fin de año y que Rusia parte de la base de que habrá tres periodos de alto el fuego, según la agencia estatal rusa TASS, News.az y el Libertarian Institute.

[HECHO] Peskov expresó también la esperanza de que las conversaciones trilaterales entre Rusia, Ucrania y Estados Unidos continúen después de las fiestas de Año Nuevo, de acuerdo con las mismas fuentes.

## Las fechas

[HECHO] El Ministerio de Defensa ruso anunció tres pausas: del 24 al 26 de diciembre, del 31 de diciembre al 2 de enero y del 6 al 8 de enero, según The Defense Post y Latin Times. Algunos medios publican los periodos con un día de diferencia.

[HECHO] Kiev planteó, en cambio, una tregua única y sin interrupciones del 24 de diciembre al 8 de enero. El presidente Volodímir Zelenski dijo además que pidió a Donald Trump apoyo para prolongarla después de esa fecha, según The New Voice of Ukraine, Liga.net y The Defense Post.

## La duda del Mar Negro

[HECHO] El 17 de diciembre el Kremlin afirmó que las treguas no abarcaban el Mar Negro, según The Kyiv Independent y Ukrainska Pravda. Después cambió de postura y aceptó incluirlo, con la advertencia de que respondería a cualquier ataque ucraniano en esa zona, según Latin Times e Intent.

## Qué sigue

[ANÁLISIS] La diferencia no es menor. Tres pausas cortas permiten a ambos ejércitos retomar los ataques entre una y otra; una tregua continua de 16 días habría sido una prueba más seria de voluntad política. Los bombardeos de los últimos días y las acusaciones mutuas en treguas anteriores invitan a la cautela. La primera medición llegará el jueves 24.`,
    context: "Las treguas de fin de año se anunciaron el 14 de diciembre con mediación de Estados Unidos, tras meses de negociación intermitente.",
    whyItMatters: "Son el primer paso verificable hacia un alto el fuego más amplio y una prueba de la mediación de Washington.",
    consequences: "Si las pausas se respetan, ganaría fuerza una nueva ronda de conversaciones en enero; si se rompen, el proceso podría estancarse.",
    mexicoImpact: "Una reducción de los ataques en el Mar Negro ayudaría a estabilizar los precios internacionales de granos, fertilizantes y energía que México importa.",
    heroImage: photo("kremlin", "El Kremlin de Moscú. Foto de archivo, no corresponde a los hechos descritos."),
    sources: [
      src("TASS — Kremlin unaware of Ukraine's request to extend holiday ceasefire", "https://tass.com/politics/2238855"),
      src("News.az — Russia seeks resumed talks but rules out post-holiday truce extension", "https://news.az/news/russia-seeks-resumed-talks-but-rules-out-post-holiday-truce-extension"),
      src("Libertarian Institute — Russia Hopes to Resume US-Mediated Talks with Ukraine After the Holidays", "https://libertarianinstitute.org/news/russia-hopes-to-resume-us-mediated-talks-with-ukraine-after-the-holidays/"),
      src("The Defense Post — Zelensky Wants Holiday Ceasefires With Russia Extended Beyond January 8", "https://thedefensepost.com/2026/12/19/zelensky-wants-holiday-ceasefires-with-russia-extended-beyond-january-8/"),
      src("The New Voice of Ukraine — Zelenskyy urges Trump to extend Christmas ceasefire past Jan. 8", "https://english.nv.ua/nation/zelenskyy-urges-trump-to-extend-christmas-ceasefire-past-jan-8-50669435.html"),
      src("Liga.net — Zelensky supports a continuous ceasefire until January 8", "https://news.liga.net/en/war/news/zelensky-for-an-uninterrupted-truce-until-january-7-he-spoke-with-trump-about-extending-the-ceasefire"),
      src("The Kyiv Independent — Black Sea excluded from proposed Christmas, New Year ceasefire, Kremlin claims", "https://kyivindependent.com/black-sea-excluded-from-proposed-christmas-new-year-ceasefire-kremlin-claims/"),
      src("Ukrainska Pravda — Kremlin says Christmas and New Year ceasefires do not extend to Black Sea", "https://www.pravda.com.ua/eng/news/2026/12/17/8068179/"),
      src("Latin Times — Kremlin Reverses Course to Include Black Sea in Holiday Truces", "https://www.latintimes.com/kremlin-black-sea-holiday-truces-ukraine-603014"),
      src("Intent — The Kremlin has promised to extend the Christmas truce to the Black Sea", "https://intent.press/en/news/war/2026/the-kremlin-has-promised-to-extend-the-christmas-truce-to-the-black-sea/"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-21T19:55:00Z", slug: "polonia-frustra-incendio-almacen-gdansk-neumaticos-ucrania-gru", kind: "noticia",
    title: "Polonia dice haber frustrado un plan ruso para incendiar un almacén de neumáticos del ejército ucraniano en Gdansk",
    subtitle: "Cuatro polacos fueron detenidos en noviembre; el gobierno sostiene que actuaban por encargo de la inteligencia militar rusa y que cobrarían en criptomonedas.",
    category: "europa", regions: ["europa", "rusia-ucrania"], countries: ["POL", "RUS", "UKR"], tags: ["Polonia", "Gdansk", "GRU", "sabotaje", "Rusia", "Ucrania"],
    summary: [
      "La agencia de seguridad interior polaca (ABW) afirma que evitó un incendio provocado en un almacén de Gdansk.",
      "El sitio guardaba neumáticos destinados al ejército de Ucrania.",
      "Las autoridades atribuyen el encargo al GRU ruso; hay cuatro ciudadanos polacos detenidos.",
    ],
    body: `[HECHO] El gobierno de Polonia informó el lunes 21 de diciembre que su Agencia de Seguridad Interior (ABW) frustró un plan para incendiar un almacén en Gdansk donde se guardaban neumáticos para el ejército ucraniano, según Reuters, Radio Gdańsk, RMF24 y Türkiye Today.

[DECLARACIÓN: Tomasz Siemoniak, ministro coordinador de los servicios especiales] El funcionario atribuyó el encargo al GRU, la inteligencia militar rusa, y explicó que dos hombres cayeron en una emboscada preparada por los agentes, según Interia y Radio Gdańsk.

## Los detenidos

[HECHO] Son cuatro ciudadanos polacos, de entre 30 y 42 años, detenidos en noviembre. Enfrentan cargos que incluyen espionaje y un tribunal ordenó prisión preventiva, según Reuters y Newsmax Polska.

[HECHO] Las autoridades vinculan a dos de ellos con un incendio previo en Riga, Letonia, contra instalaciones relacionadas con la ayuda a Ucrania. Las instrucciones habrían llegado por medio de un ciudadano italiano y el pago se prometió en criptomonedas, según medios polacos como Portal Obronny y XYZ.

## Lo que no está verificado

[EN DESARROLLO] Todos estos datos provienen del gobierno polaco y de sus servicios de seguridad. No hay una verificación independiente del vínculo con el GRU, y la embajada rusa en Polonia no había respondido a la solicitud de comentarios de Reuters. Las personas detenidas conservan la presunción de inocencia.

## Contexto

[HECHO] No es la primera acusación de este tipo: Varsovia ha responsabilizado antes a los servicios rusos de incendios y actos de sabotaje en su territorio, según Al Jazeera y AP.

## Qué sigue

[ANÁLISIS] El caso encaja en un patrón que describen varios gobiernos europeos: tareas de bajo costo, encargadas a distancia a personas sin vínculo formal con un servicio de inteligencia. Ese modelo dificulta probar la responsabilidad del Estado que ordena y convierte los juicios en la principal vía para conocer las pruebas. El blanco también es revelador: no eran armas, sino logística.`,
    context: "Polonia es el principal corredor terrestre de la ayuda occidental a Ucrania, y desde 2022 denuncia operaciones encubiertas rusas en su territorio.",
    whyItMatters: "Muestra que la guerra se libra también en la retaguardia logística de países de la OTAN.",
    consequences: "Podría derivar en más vigilancia sobre almacenes y transporte, y en nuevas medidas diplomáticas de Varsovia contra Moscú.",
    mexicoImpact: "Sin efecto directo, aunque ilustra un método —reclutar en línea y pagar en criptomonedas— que también utiliza el crimen organizado en otras regiones.",
    mapEvent: { lat: 54.352, lng: 18.6466, kind: "evento", label: "Gdansk, Polonia" },
    sources: [
      src("Reuters vía U.S. News — Poland Foils Russian-Ordered Arson Plot in Gdansk", "https://www.usnews.com/news/world/articles/2026-12-21/poland-foils-russian-ordered-arson-plot-in-gdansk"),
      src("Radio Gdańsk — Akcja ABW w Gdańsku. Udaremnili rosyjski sabotaż", "https://radiogdansk.pl/wiadomosci/trojmiasto/2026/12/21/planowali-podpalic-magazyn-w-gdansku-akcja-abw/"),
      src("RMF24 — ABW zatrzymała Polaków, którzy planowali podpalenie na zlecenie Rosji", "https://rmf24.pl/fakty/polska/news-abw-zatrzymala-polakow-ktorzy-planowali-podpalenie-na-zlecen,nIdn,1031191"),
      src("Interia — ABW zatrzymało dwóch mężczyzn. Siemoniak: Doszło do specjalnej zasadzki", "https://wydarzenia.interia.pl/kraj/news-specjalna-zasadzka-abw-minister-siemoniak-o-szczegolach,nId,23590974"),
      src("Portal Obronny — Mieli podpalić magazyn z oponami dla Ukrainy", "https://portalobronny.se.pl/polityka-obronna/gru-zlecalo-podpalenia-polakom-abw-udaremnila-atak-w-gdansku-aa-etpQ-t97M-pgk2.html"),
      src("XYZ — ABW udaremniła rosyjski sabotaż w Gdańsku. Czterech Polaków w rękach służb", "https://xyz.pl/dzieje-sie/abw-udaremnila-rosyjski-sabotaz-w-gdansku-czterech-polakow-w-rekach-sluzb-1760"),
      src("Newsmax Polska — ABW zatrzymała Polaków, którzy planowali sabotaż na zlecenie GRU", "https://newsmaxpolska.pl/kraj/aktualnosci/88737/gdansk-abw-zatrzymala-polakow-ktorzy-planowali-sabotaz-na-zlecenie-gru/news"),
      src("Türkiye Today — Poland says it foiled a Russian-ordered arson plot on a Ukrainian army tire warehouse", "https://www.turkiyetoday.com/region/poland-says-it-foiled-a-russian-ordered-arson-plot-on-a-ukrainian-army-tire-warehouse-3235005"),
      src("Al Jazeera — Diplomatic spat ignites as Poland accuses Russia of sabotage", "https://www.aljazeera.com/amp/news/2025/5/12/diplomatic-spat-ignites-as-poland-accuses-russia-of-sabotage"),
      src("AP vía Yahoo — Poland accuses Colombian national of arson attacks ordered by Russian intelligence", "https://www.yahoo.com/news/articles/poland-accuses-colombian-national-arson-102425001.html"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-21T19:55:00Z", slug: "malasia-barisan-nasional-retira-apoyo-anwar-ibrahim-viceprimer-ministro", kind: "noticia",
    title: "Barisan Nasional retira su apoyo a Anwar Ibrahim en Malasia; el primer ministro cambia a su número dos y asegura que conserva la mayoría",
    subtitle: "Ahmad Zahid Hamidi dejó el cargo de viceprimer ministro y anunció la salida de su coalición; Anwar nombró a Khaled Nordin, del mismo partido, con la venia del rey.",
    category: "china-asia-pacifico", regions: ["china-asia-pacifico"], countries: ["MYS"], tags: ["Malasia", "Anwar Ibrahim", "Barisan Nasional", "UMNO", "crisis política"],
    summary: [
      "La coalición Barisan Nasional anunció el lunes que retira su respaldo al gobierno de unidad de Anwar Ibrahim.",
      "El rey aceptó la renuncia de Ahmad Zahid Hamidi y aprobó a Mohamed Khaled Nordin como viceprimer ministro, según Anwar.",
      "El primer ministro sostiene que mantiene la mayoría parlamentaria.",
    ],
    body: `[HECHO] La coalición Barisan Nasional (BN), socio clave del gobierno de Malasia, retiró el lunes 21 de diciembre su apoyo al primer ministro Anwar Ibrahim, según AP, la cadena australiana ABC, The Standard y ANI. Su presidente, Ahmad Zahid Hamidi, alegó una pérdida de confianza en el liderazgo de Anwar.

[HECHO] Zahid, que era viceprimer ministro, dijo que la ruptura siguió a un intento de Anwar de reemplazarlo en el cargo, según los mismos medios, y anunció que los ministros de BN dejarían el gabinete.

## La respuesta de Anwar

[HECHO] Horas después, Anwar informó que el rey aceptó la renuncia de Zahid y dio su consentimiento para nombrar viceprimer ministro a Mohamed Khaled Nordin, vicepresidente de la UMNO, el principal partido de BN, según Malay Mail y Free Malaysia Today.

[HECHO] Anwar aseguró que conserva una mayoría cómoda en el Parlamento y que los demás ministros, incluidos los de BN, seguirán en funciones con ajustes menores, según Malay Mail y ABC. La toma de protesta estaba prevista para el martes 22.

[EN DESARROLLO] Las dos versiones chocan: Zahid anunció la salida de los ministros de BN y Anwar afirma que permanecen. Falta ver cuántos legisladores de la coalición siguen a cada uno. Argus Global 360 no da un conteo de escaños porque no lo encontró confirmado.

## Contexto

[HECHO] El gobierno de unidad surgió de las elecciones de noviembre de 2022, que dejaron un Parlamento sin mayoría clara. BN había gobernado el país durante décadas antes de aliarse con Anwar, su antiguo rival.

## Qué sigue

[ANÁLISIS] Elegir como relevo a un dirigente de la propia UMNO parece un intento de dividir al partido y aislar a Zahid. Si funciona, Anwar puede llegar al final de su mandato; si no, crecerá la presión para adelantar las elecciones. La estabilidad del país importa más allá de sus fronteras por su peso en el ensamble y prueba de semiconductores y por su posición sobre el estrecho de Malaca.`,
    context: "Malasia tuvo varios primeros ministros en pocos años antes de la llegada de Anwar en noviembre de 2022, al frente de una alianza de antiguos adversarios.",
    whyItMatters: "Malasia es una pieza importante de la cadena mundial de semiconductores y del comercio marítimo asiático.",
    consequences: "Podría haber deserciones dentro de la UMNO, un voto de confianza o elecciones anticipadas.",
    mexicoImpact: "México y Malasia son socios en el Tratado de Asociación Transpacífico (CPTPP); la industria electrónica mexicana usa componentes procesados en ese país.",
    mapEvent: { lat: 2.9264, lng: 101.6964, kind: "evento", label: "Putrajaya, Malasia" },
    sources: [
      src("AP vía ABC News — Key partner in Malaysia Anwar's govt pulls support, ministers to resign in major blow", "https://abcnews.com/International/wireStory/key-partner-malaysia-anwars-government-pulls-support-ministers-139084236"),
      src("ABC (Australia) — 'Political crisis' unfolds in Malaysia after coalition partner withdraws support for Anwar Ibrahim", "https://www.abc.net.au/news/2026-12-21/malaysia-governing-coalition-withdraws-anwar-ibrahim-support/107526054"),
      src("Malay Mail — Mohamed Khaled Nordin replaces Zahid as deputy PM with King's consent, says Anwar", "https://www.malaymail.com/news/malaysia/2026/12/21/mohamed-khaled-nordin-replaces-zahid-as-deputy-pm-with-kings-consent-says-anwar/248019"),
      src("Free Malaysia Today — Agong consents to Khaled Nordin's appointment as DPM, says Anwar", "https://freemalaysiatoday.com/category/nation/2026/12/21/agong-consents-to-khaled-nordin-s-appointment-as-dpm-says-anwar"),
      src("The Standard — Malaysia's Barisan Nasional coalition withdraws support for PM, ministers to resign", "https://www.thestandard.com.hk/world/article/351941/Malaysias-Barisan-Nasional-coalition-withdraws-support-for-PM-ministers-to-resign"),
      src("ANI — Malaysia's Barisan Nasional party withdraws support for Anwar govt", "https://www.aninews.in/news/world/asia/malaysias-barisan-nasional-party-withdraws-support-for-anwar-govt-cabinet-representatives-to-resign20261221100623/"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-21T19:55:00Z", updatedAt: "2026-12-27T12:55:00Z", eventDate: "2026-12-20T22:00:00Z", slug: "kinshasa-deslaves-mont-ngafula-lluvias-veinte-muertos", kind: "noticia",
    title: "Suben a 115 los muertos por las lluvias en Kinshasa; hay 12 desaparecidos",
    subtitle: "El primer balance, del 21 de diciembre, era de 20 muertos por deslaves en Mont-Ngafula. Las lluvias siguieron hasta el día 24.",
    category: "africa", regions: ["africa"], countries: ["COD"], tags: ["República Democrática del Congo", "Kinshasa", "deslaves", "lluvias", "desastres"],
    summary: [
      "El balance provisional de las autoridades es de 115 muertos y 12 desaparecidos.",
      "Los primeros 20 murieron por deslaves en la comuna de Mont-Ngafula.",
      "Entre esas primeras víctimas hay ocho niños, cinco mujeres y siete hombres, según las autoridades locales.",
    ],
    body: `[HECHO] Actualización del domingo 27: las lluvias del 21 al 24 de diciembre dejaron al menos 115 muertos y 12 desaparecidos en Kinshasa, según el balance provisional de las autoridades recogido por France 24 y Actualite.cd. Lo que sigue es la nota original, con las cifras del 21 de diciembre.

[HECHO] Al menos 20 personas murieron en Kinshasa, capital de la República Democrática del Congo, por deslaves que provocaron las lluvias torrenciales de la noche del domingo 20 al lunes 21 de diciembre, según AP, Xinhua y el medio africano Afreeque.

[HECHO] La tragedia ocurrió en Mont-Ngafula, una comuna de colinas en el oeste de la ciudad. Entre las víctimas hay ocho niños, cinco mujeres y siete hombres, de acuerdo con las autoridades locales citadas por esos medios. Zeze Selemani, que ocupa la vicealcaldía de la comuna, confirmó las muertes y las atribuyó a la intensidad de las lluvias.

[EN DESARROLLO] El balance puede cambiar. Un representante de los afectados dijo a Afreeque que había contado nueve cuerpos y que otras personas seguían sepultadas, y los primeros reportes hablaban de unos diez muertos. Argus Global 360 usa la cifra de las autoridades de la comuna, que coincide en AP y Xinhua.

## Contexto

[HECHO] Mont-Ngafula ya había sufrido una tragedia similar: en diciembre de 2022, las lluvias e inundaciones en Kinshasa dejaron alrededor de 100 muertos, según reportes de entonces de Xinhua y The Tribune.

## Qué sigue

[ANÁLISIS] La repetición del desastre en la misma zona apunta a un problema que va más allá del clima: viviendas levantadas en laderas inestables, drenaje insuficiente y una ciudad que crece más rápido que sus servicios. La emergencia llega, además, cuando el país atiende un brote de ébola y el conflicto armado en el este, por lo que los recursos para prevenir y reubicar son limitados.`,
    context: "Kinshasa es una de las ciudades más pobladas de África, con barrios enteros construidos sobre laderas propensas a la erosión.",
    whyItMatters: "Las lluvias extremas golpean con más fuerza a las zonas urbanas sin planeación ni drenaje.",
    consequences: "El número de víctimas podría aumentar y se prevén nuevas emergencias si continúan las lluvias de temporada.",
    mexicoImpact: "Sin impacto directo, pero el riesgo es conocido en México: miles de familias viven en laderas y barrancas expuestas a deslaves en temporada de lluvias.",
    mapEvent: { lat: -4.4386, lng: 15.2567, kind: "evento", label: "Mont-Ngafula, Kinshasa" },
    sources: [
      src("AP vía ABC News — At least 20 people die in landslides caused by torrential rain in Congo's capital", "https://abcnews.com/International/wireStory/20-people-die-landslides-caused-torrential-rain-congos-139092582"),
      src("Xinhua — At least 20 killed in rain-triggered landslides in DR Congo's capital", "https://english.news.cn/africa/20261222/b4972a538fa8410a800d0cb3bd24de22/c.html"),
      src("Afreeque — Kinshasa: Deadly landslides hit several neighbourhoods after heavy rain", "https://afreeque.com/en/news/landslides-in-kinshasa-kill-20-people-including-eight-children"),
      src("Afreeque — Nine bodies recovered after landslides in Kinshasa", "https://afreeque.com/en/news/nine-bodies-recovered-after-landslides-in-kinshasa"),
      src("Xinhua — Nearly 100 killed by heavy rains in DR Congo's capital (2022)", "https://english.news.cn/20221214/15474a48bcfc44e9a6ea0902ddfd4b8a/c.html"),
      src("The Tribune — At least 100 people killed by floods in capital of Congo (2022)", "https://www.tribuneindia.com/news/world/at-least-100-people-killed-by-floods-in-capital-of-congo-460664"),
      src("France 24 — RD Congo : au moins 115 morts et 12 disparus après des pluies diluviennes à Kinshasa", "https://www.france24.com/fr/afrique/20261225-rd-congo-au-moins-115-morts-12-disparus-apr%C3%A8s-pluies-diluviennes-kinshasa-rechauffement-climatique"),
      src("Actualite.cd — Kinshasa : 115 morts et 12 disparus après quatre jours de pluies diluviennes", "https://actualite.cd/2026/12/24/kinshasa-115-morts-et-12-disparus-apres-quatre-jours-de-pluies-diluviennes"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-22T01:54:00Z", eventDate: "2026-12-21T21:30:00Z", slug: "congreso-eu-aprueba-331-0-controles-exportacion-chips-china-nvidia", kind: "noticia",
    title: "El Congreso de EE. UU. aprueba endurecer la venta de chips de IA a China y envía la ley a Trump",
    subtitle: "La Cámara de Representantes votó 331 a 0 un día después del aval unánime del Senado; la Casa Blanca no ha dicho si el presidente la firmará.",
    category: "tecnologia", regions: ["estados-unidos-canada", "china-asia-pacifico"], countries: ["USA", "CHN"], tags: ["chips", "inteligencia artificial", "Nvidia", "controles de exportación", "China", "Congreso de EE. UU."],
    summary: [
      "La Cámara aprobó por 331 votos a 0 la Ley de Modernización de los Controles de Exportación.",
      "El paquete prohíbe vender a China los chips Blackwell de Nvidia y pide mecanismos para verificar la ubicación de los equipos exportados.",
      "Falta la firma de Donald Trump, que no ha fijado postura pública.",
    ],
    body: `[HECHO] La Cámara de Representantes de Estados Unidos aprobó el lunes 21 de diciembre, por 331 votos a 0, un paquete que endurece los controles a la exportación de chips de inteligencia artificial, según CNBC, ABC News y AP. El Senado lo había avalado sin oposición durante el fin de semana, por lo que el texto pasa al escritorio del presidente Donald Trump.

[HECHO] La Ley de Modernización de los Controles de Exportación reúne tres iniciativas: AI OVERWATCH, Chip Security y MATCH, de acuerdo con Startup Fortune y Americans for Responsible Innovation, una organización que apoya la medida.

## Qué cambia

[HECHO] El gobierno tendría que avisar al Congreso cuando autorice la venta de ciertos chips a China, y quedaría prohibida la venta de los más avanzados, como los Blackwell de Nvidia, según AP y Yahoo Finance.

[HECHO] Los chips exportados deberán incorporar tecnología de verificación de ubicación u otros medios para detectar desvíos, informaron AP y Startup Fortune.

[HECHO] La votación llega después de las audiencias sobre el desvío de chips de Nvidia a China. Argus Global 360 informó el jueves de la comparecencia del secretario de Comercio, Howard Lutnick, sobre el caso Megaspeed.

[EN DESARROLLO] La Casa Blanca no ha dicho si Trump firmará la ley. Mientras no lo haga, las nuevas reglas no están en vigor.

## Qué sigue

[ANÁLISIS] Una votación sin un solo voto en contra reduce el margen político para un veto, aunque no lo impide. El Congreso busca recuperar control sobre decisiones que hoy toma el Departamento de Comercio. Si la ley se promulga, habrá que ver dos cosas: cómo se verificará en la práctica la ubicación de los chips y si China responde con restricciones propias, justo cuando ambos países mantienen una tregua comercial.`,
    context: "Washington restringe desde 2022 la venta a China de los chips más avanzados, pero el desvío por terceros países ha puesto en duda la eficacia de esas reglas.",
    whyItMatters: "Los chips de inteligencia artificial son el centro de la competencia tecnológica entre las dos mayores economías del mundo.",
    consequences: "Si se promulga, fabricantes y distribuidores enfrentarán más controles, y la relación comercial con Beijing podría tensarse.",
    mexicoImpact: "México ensambla y exporta servidores a Estados Unidos; reglas más estrictas de rastreo podrían añadir requisitos a las plantas que manejan equipos con estos chips.",
    mapEvent: { lat: 38.8899, lng: -77.0091, kind: "evento", label: "Capitolio, Washington D. C." },
    sources: [
      src("CNBC — House passes AI export control bills, sending them to Trump", "https://www.cnbc.com/2026/12/21/house-ai-chip-export-control-nvidia.html"),
      src("ABC News — House unanimously passes chip export control package", "https://abcnews.com/Politics/house-vote-senate-passed-chip-export-control-package/story?id=139093252"),
      src("AP vía US News — House Passes Bill to Tighten AI Export Controls in Aftermath of Nvidia Hearings", "https://www.usnews.com/news/business/articles/2026-12-21/house-passes-bill-to-tighten-ai-export-controls-in-aftermath-of-nvidia-hearings"),
      src("Yahoo Finance — House unanimously passes export control legislation, bill heads to Trump's desk", "https://finance.yahoo.com/markets/article/house-unanimously-passes-export-control-legislation-after-nvidia-hearings-bill-heads-to-trumps-desk-214905125.html"),
      src("Startup Fortune — Senate passes AI OVERWATCH, Chip Security and MATCH Acts before Monday House vote", "https://startupfortune.com/senate-passes-ai-overwatch-chip-security-and-match-acts-before-monday-house-vote/"),
      src("Americans for Responsible Innovation — House Passes Sweeping AI Chip Export Controls", "https://ari.us/senate-passes-landmark-ai-chip-security-measures/"),
    ],
    authorName: DESK, authorRole: "Tecnología",
  },
  {
    at: "2026-12-22T01:54:00Z", eventDate: "2026-12-21T21:00:00Z", slug: "wall-street-cuarta-alza-sp500-7349-alphabet-meta-21-diciembre", kind: "noticia",
    title: "Wall Street suma su cuarta alza seguida: el S&P 500 cierra en 7,349 puntos",
    subtitle: "Es la racha más larga del índice desde octubre; Alphabet y Meta encabezaron el avance en una semana recortada por la Navidad.",
    category: "trading", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "MEX"], tags: ["Wall Street", "S&P 500", "Nasdaq", "Dow Jones", "Alphabet", "Meta"],
    summary: [
      "El S&P 500 subió 0.66% a 7,349.16 puntos; el Dow Jones, 0.45% a 49,799.83, y el Nasdaq, 0.52% a 25,017.28.",
      "Es la racha ganadora más larga del S&P 500 desde principios de octubre.",
      "Alphabet y Meta estuvieron entre las acciones que impulsaron la sesión.",
    ],
    body: `[HECHO] Los tres principales índices de Wall Street cerraron al alza el lunes 21 de diciembre. El S&P 500 ganó 47.83 puntos, o 0.66%, a 7,349.16; el Dow Jones Industrial sumó 225.20 puntos, o 0.45%, a 49,799.83, y el Nasdaq Compuesto avanzó 129.10 puntos, o 0.52%, a 25,017.28, según Reuters (vía MarketScreener). TV News Check y CEO Economy publicaron cifras coincidentes.

[HECHO] Para el S&P 500 fue la cuarta sesión consecutiva de ganancias, su racha más larga desde principios de octubre, de acuerdo con AP y Bloomberg (vía Swissinfo).

## Qué movió la sesión

[HECHO] Las grandes tecnológicas volvieron a impulsar el mercado, con Alphabet y Meta entre las ganadoras, según Reuters y AP.

[HECHO] El avance ocurrió pese al alza del petróleo: el Brent cerró en 90.61 dólares por barril, según The Circuitry e Investing.com. Argus Global 360 publica el detalle en una nota aparte.

## De dónde viene

[HECHO] El viernes 18 el S&P 500 había terminado en 7,301.33 puntos, con una ganancia semanal de 3.3%, como informó Argus Global 360 con datos de AP y otros medios.

## Qué sigue

[ANÁLISIS] La semana es corta por la Navidad y suele tener poco volumen, lo que puede exagerar los movimientos en ambos sentidos. La racha descansa de nuevo en pocas empresas de gran tamaño ligadas a la inteligencia artificial, el mismo grupo que provocó la caída de principios de la semana pasada. Los próximos datos de inflación serán la prueba: si muestran presión, crecerá la expectativa de otra alza de la Reserva Federal en enero.

${INVEST}`,
    context: "El mercado estadounidense rebotó desde el miércoles 16 de diciembre, tras dos jornadas de caídas por dudas sobre las ganancias de la inteligencia artificial.",
    whyItMatters: "Wall Street marca el ánimo de los mercados globales, incluido el apetito por activos mexicanos.",
    consequences: "Un cierre de año favorable apoyaría a las monedas emergentes; un dato de inflación alto podría cortar la racha.",
    mexicoImpact: "El mejor ánimo coincidió con una recuperación del peso; afores y fondos con acciones estadounidenses también se benefician.",
    heroImage: photo("nyse", "Piso de remates de la Bolsa de Nueva York. Foto de archivo, no de la sesión del 21 de diciembre."),
    sources: [
      src("Reuters vía MarketScreener — Wall St closes higher for fourth straight day as Alphabet, Meta climb", "https://www.marketscreener.com/news/wall-st-closes-higher-for-fourth-straight-day-as-alphabet-meta-climb-ce7850d3dd88f223"),
      src("AP vía CP24 — U.S. stocks roll to another gain and Wall Street's longest winning streak since October", "https://www.cp24.com/news/money/2026/12/21/us-stocks-roll-to-another-gain-and-wall-streets-longest-winning-streak-since-october/"),
      src("Bloomberg vía Swissinfo — S&P 500 Set for Longest Winning Run Since October", "https://www.swissinfo.ch/eng/s&p-500-set-for-longest-winning-run-since-october:-markets-wrap/92575480"),
      src("TV News Check — Dow Adds 225, Nasdaq Climbs 129, S&P 500 Gains 48", "https://tvnewscheck.com/business/article/dow-adds-225-nasdaq-climbs-129-sp-500-gains-48"),
      src("CEO Economy — S&P 500 climbs 0.66% to 7,349.16, extends four-session winning streak", "https://ceoeconomy.com/article/nyse-market-close-2026-12-21"),
      src("The Circuitry — Brent settles at $90.61 and WTI at $81.94", "https://thecircuitry.to/article/brent-settles-at-9061-and-wti-at-8194-on-middle-east-attacks-mxxsllq9"),
      src("Investing.com — Oil holds gains as Middle East shipping attacks fuel supply concerns", "https://au.investing.com/news/commodities-news/oil-holds-gains-as-middle-east-shipping-attacks-fuel-supply-concerns-4848274"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-22T01:54:00Z", eventDate: "2026-12-21T20:00:00Z", slug: "peso-cierra-19-93-por-dolar-recupera-lunes-21-diciembre", kind: "noticia",
    title: "El peso se recupera y cierra en 19.93 por dólar, de vuelta por debajo de las 20 unidades",
    subtitle: "La moneda mexicana ganó cerca de 1% el lunes y borró la caída del viernes; Expansión la describe como su mejor jornada desde el 4 de noviembre.",
    category: "trading", regions: ["mexico", "estados-unidos-canada"], countries: ["MEX", "USA"], tags: ["peso mexicano", "tipo de cambio", "dólar", "Banxico", "mercados"],
    summary: [
      "El peso cerró el lunes 21 de diciembre en alrededor de 19.93 por dólar.",
      "La ganancia fue de entre 0.86% y cerca de 1%, según la fuente.",
      "El viernes el dólar había terminado por encima de los 20 pesos.",
    ],
    body: `[HECHO] El peso mexicano cerró el lunes 21 de diciembre en 19.93 unidades por dólar, según Milenio y Expansión. Heraldo Binario, con datos del Banco de México, precisó el nivel en 19.9350, e Infobae reportó 19.94.

[HECHO] La recuperación fue de alrededor de 1%, aunque el cálculo cambia según el dato previo que toma cada medio: Milenio habla de 0.86% y Expansión de una cifra cercana a 1%, la mejor jornada desde el 4 de noviembre.

[HECHO] Con ello, la moneda deshizo casi por completo la caída del viernes 18, cuando el tipo de cambio interbancario terminó en 20.1365 pesos, según Milenio y Heraldo Binario.

## Qué lo impulsó

[HECHO] Los medios especializados atribuyen el avance a un dólar más débil, según Expansión y Milenio. El CEO añade un ambiente global de menor aversión al riesgo, que coincidió con la cuarta alza seguida de Wall Street.

## Qué sigue

[ANÁLISIS] El rebote alivia, pero no cambia la tendencia del trimestre, que ha sido de debilidad para el peso. El Banco de México dejó sin cambios su tasa el 17 de diciembre, mientras el mercado espera que la Reserva Federal siga subiendo la suya; un diferencial más estrecho le quita atractivo a la moneda mexicana. Con el poco volumen de las fiestas, el nivel de 20 pesos puede cruzarse varias veces en cualquier sentido sin que eso indique un cambio de fondo.

${INVEST}`,
    context: "El tipo de cambio ha oscilado en torno a los 20 pesos desde la decisión de Banxico del 17 de diciembre.",
    whyItMatters: "El tipo de cambio influye en el precio de los importados, en la deuda en dólares y en el valor de las remesas.",
    consequences: "Si el peso se sostiene por debajo de 20, disminuye la presión sobre los precios de importación al inicio de 2027.",
    mexicoImpact: "Un dólar más barato favorece a importadores y viajeros; quienes reciben remesas obtienen menos pesos por cada envío.",
    mapEvent: { lat: 19.4326, lng: -99.1332, kind: "economia", label: "Mercado cambiario en México" },
    sources: [
      src("Expansión — Dólar cierra en 19.93 pesos; moneda mexicana tiene su mejor jornada desde el 4 de noviembre", "https://expansion.mx/mercados/2026/12/21/dolar-cierra-en-19-93-pesos-moneda-mexicana-tiene-su-mejor-jornada-desde-el-4-de-noviembre"),
      src("Milenio — Cierre del dólar, cotización del peso mexicano hoy 21 de diciembre", "https://www.milenio.com/negocios/cierre-del-dolar-cotizacion-peso-mexicano-hoy-21-diciembre-2026"),
      src("Heraldo Binario — Precio dólar: Peso cierra ganando terreno este lunes 21 de diciembre", "https://www.heraldobinario.com.mx/tendencias/2026/12/21/precio-dolar-peso-cierra-ganando-terreno-este-lunes-21-de-diciembre-44596.html"),
      src("Infobae — Precio del dólar hoy en México: cotización de cierre del 21 de diciembre", "https://www.infobae.com/mexico/2026/12/21/precio-del-dolar-hoy-en-mexico-cotizacion-de-cierre-del-21-de-diciembre/"),
      src("El CEO — Precio del dólar hoy 21 de diciembre: el peso vuelve a cotizar por debajo de las 20 unidades", "https://elceo.com/mercados/tipo-de-cambio-peso-dolar-hoy-21-de-diciembre-de-2026/"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-22T01:54:00Z", eventDate: "2026-12-21T19:30:00Z", slug: "petroleo-brent-cierra-90-61-ataques-petroleros-exceso-oferta-2027", kind: "breve",
    title: "El petróleo sube: el Brent cierra en 90.61 dólares por los ataques en Medio Oriente",
    subtitle: "El WTI terminó en 81.94 dólares en el último día del contrato de enero; la expectativa de exceso de oferta en 2027 limitó el avance.",
    category: "energia", regions: ["medio-oriente", "mexico"], countries: ["SAU", "IRQ", "USA", "MEX"], tags: ["petróleo", "Brent", "WTI", "buques tanque", "hutíes"],
    summary: [
      "El Brent ganó 59 centavos, cerca de 0.7%, y cerró en 90.61 dólares por barril.",
      "El WTI para enero, que venció el lunes, terminó en 81.94 dólares.",
      "Los ataques a petroleros y a instalaciones saudíes pesaron más que el temor a un exceso de oferta.",
    ],
    body: `[HECHO] El Brent, referencia internacional del crudo, cerró el lunes 21 de diciembre en 90.61 dólares por barril, con un alza de 59 centavos, cerca de 0.7%, según The Circuitry y Global Oil Shock. El CEO publicó un nivel casi idéntico, de 90.63 dólares.

[HECHO] El WTI estadounidense para entrega en enero terminó en 81.94 dólares en su último día de operación, según The Circuitry y Global Oil Shock.

## Las dos fuerzas del mercado

[HECHO] Los operadores reaccionaron a los ataques contra buques tanque en Medio Oriente y a los de los hutíes contra instalaciones de Arabia Saudita, según PrimeXBT y Garowe Online. Argus Global 360 informó durante el día del dron contra una planta de gas en Yeda y de los petroleros alcanzados frente a Basora.

[HECHO] Del otro lado pesa la previsión de un exceso de oferta en 2027, señalada por PrimeXBT y The Circuitry, que moderó las ganancias.

## Qué sigue

[ANÁLISIS] El precio refleja una prima por riesgo más que una escasez efectiva: los ataques encarecen seguros y rutas, pero el crudo sigue fluyendo. Por eso el mercado sube poco a poco y no de golpe. El riesgo mayor es que se dañe un puerto o una terminal de exportación; en sentido contrario, una pausa en los ataques durante las fiestas devolvería la atención al exceso de oferta.

${INVEST}`,
    context: "El Brent ganó alrededor de 6% la semana pasada y cerró el viernes 18 en la zona de 90 dólares.",
    whyItMatters: "El precio del crudo influye en la gasolina, el transporte y la inflación en todo el mundo.",
    consequences: "Con el Brent sostenido sobre 90 dólares, los bancos centrales tendrían menos margen para dejar de subir tasas.",
    mexicoImpact: "Sube el ingreso por exportaciones de Pemex, pero también el costo de las gasolinas que México importa.",
    mapEvent: { lat: 26.5667, lng: 56.25, kind: "economia", label: "Estrecho de Ormuz" },
    sources: [
      src("The Circuitry — Brent settles at $90.61 and WTI at $81.94 on Middle East attacks", "https://thecircuitry.to/article/brent-settles-at-9061-and-wti-at-8194-on-middle-east-attacks-mxxsllq9"),
      src("Global Oil Shock — Brent Crude Price: $90.61 Close", "https://globaloilshock.com/en/news/brent-90-61-close-tanker-hit-off-oman-21-december-2026/"),
      src("PrimeXBT — Oil settles higher as Middle East attacks outweigh oversupply concerns", "https://primexbt.com/news/oil-settles-higher-as-middle-east-attacks-outweigh-oversupply-concerns/"),
      src("Garowe Online — Brent Crude Climbs Above $90 as Red Sea and Gulf Tanker Attacks Widen", "https://www.garoweonline.com/en/business/markets/brent-crude-climbs-above-90-as-red-sea-and-gulf-tanker-attacks-widen"),
      src("El CEO — BMV y Wall Street hoy: así cierran las bolsas este 21 de diciembre", "https://elceo.com/mercados/bmv-ipc-wall-street-hoy-21-de-diciembre-de-2026-cierre/"),
    ],
    authorName: DESK, authorRole: "Energía",
  },
  {
    at: "2026-12-22T01:54:00Z", eventDate: "2026-12-21T09:30:00Z", slug: "acapulco-disturbios-incendio-penal-las-cruces-operativo-heridos", kind: "noticia", updatedAt: "2026-12-23T01:55:00Z",
    title: "Un operativo en el penal de Las Cruces, en Acapulco, deja un interno muerto y más de 30 heridos",
    subtitle: "Fuerzas estatales y federales entraron de madrugada a revisar la cárcel; las autoridades confirmaron la fuga de dos internos y familiares bloquearon la vialidad para pedir información.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Acapulco", "Guerrero", "Cereso Las Cruces", "motín", "cárceles"],
    summary: [
      "Un operativo de revisión en el penal de Las Cruces derivó en disturbios e incendios la madrugada del lunes.",
      "Murió un interno, hay más de 30 heridos y las autoridades confirmaron la fuga de dos reos.",
      "Las autoridades dicen haber recuperado el control del centro.",
    ],
    body: `[HECHO] Un operativo de revisión en el Centro de Reinserción Social de Las Cruces, en Acapulco, Guerrero, terminó en disturbios e incendios la madrugada del lunes 21 de diciembre, según El Comercio, Publimetro y Tribuna.

[HECHO] La movilización dentro del penal comenzó alrededor de las tres de la mañana, con participación de fuerzas estatales y federales, según los reportes de prensa local y nacional. Las autoridades informaron después que habían retomado el control, de acuerdo con Tribuna de México y Esfera Noticias.

[HECHO] Familiares de los internos se concentraron en la zona y cerraron la circulación para exigir información, según Publimetro y Radio Fórmula, que reportó enfrentamientos con las autoridades.

## El saldo oficial (actualización del martes 22)

[HECHO] La Secretaría de Seguridad Pública de Guerrero confirmó la muerte de un interno y el traslado de 18 reclusos a penales federales, según El Heraldo de México y El Sur. Tras un pase de lista, dos internos no fueron localizados, según El Heraldo de México y La Plaza Diario.

[HECHO] Aristegui Noticias y La Plaza Diario reportan 32 lesionados, en su mayoría integrantes de las fuerzas de seguridad; El Sur cuenta 33. Entre los heridos está el secretario de Seguridad estatal, según El Sur.

[HECHO] Cuatro servidores públicos quedaron a disposición del Ministerio Público por la ausencia de los dos internos, según Código San Luis, Proyecto Puente y El Heraldo de México. Conservan la presunción de inocencia.

[HECHO] Actualización del martes por la noche: el gobierno de Guerrero confirmó la fuga de los dos internos, que siguen prófugos, según La Plaza Diario y Potosí Noticias. La Fiscalía estatal investiga el caso.

[EN DESARROLLO] El gobierno estatal sostiene que fue una requisa y no un motín; El Sur atribuye los disturbios al traslado de reos.

[HECHO] Algunos medios publicaron 20 policías heridos y 155 internos trasladados. Esas cifras son idénticas a las del motín ocurrido en la misma cárcel en febrero de 2022 y no coinciden con el saldo descrito arriba.

## Contexto

[HECHO] El penal tiene antecedentes graves. En julio de 2017 una riña dejó 28 muertos, según El Heraldo y Vanguardia, y en febrero de 2022 un traslado de internos provocó otro motín, según Zeta y El Universal.

## Qué sigue

[ANÁLISIS] La repetición de episodios violentos indica que los operativos recuperan el control por un tiempo, pero no resuelven el problema de fondo: quién manda dentro de la cárcel. La prioridad inmediata es aclarar cómo murió el interno, quién facilitó la fuga de los dos reos y dar información directa a las familias.`,
    context: "Las Cruces es el principal penal de Acapulco y ha registrado motines y riñas en varias ocasiones durante la última década.",
    whyItMatters: "El control de las cárceles es una pieza clave de la seguridad en Guerrero, donde operan varios grupos criminales.",
    consequences: "Podría haber más traslados y revisiones, además de una investigación sobre la actuación en el operativo.",
    mexicoImpact: "Afecta a Acapulco en plena temporada turística de fin de año y reabre el debate sobre el estado de las prisiones del país.",
    mapEvent: { lat: 16.8531, lng: -99.8237, kind: "evento", label: "Acapulco, Guerrero" },
    sources: [
      src("El Comercio — Motín en cárcel de Acapulco, México, deja varios heridos tras operativo", "https://www.elcomercio.com/actualidad/mundo/motin-incendio-carcel-acapulco-tras-operativo-seguridad/"),
      src("Publimetro — Motín en penal de Acapulco: 18 heridos, bloqueos y decomiso de armas blancas", "https://www.publimetro.com.mx/noticias/2026/12/22/motin-en-penal-de-acapulco-deja-18-heridos-decomisan-armas-blancas-y-celulares/"),
      src("Tribuna — Motín e incendio en penal de Acapulco deja varios heridos", "https://tribuna.com.mx/seguridad/2026/12/21/motin-e-incendio-en-penal-de-acapulco-deja-internos-y-elementos-de-seguridad-heridos_738520/"),
      src("Tribuna de México — Controlan motín en Cereso de Acapulco; hay reos y custodios heridos", "https://tribunademexico.com/controlan-motin-cereso-acapulco/"),
      src("Radio Fórmula — ¿Qué pasó en el Cereso de Acapulco? Familiares enfrentan a autoridades", "https://www.radioformula.com.mx/seguridad/que-paso-en-el-cereso-de-acapulco-reportan-intento-de-motin-y-lesionados-familiares-enfrentan-a-autoridades-20261221-0024.html"),
      src("Esfera Noticias — Disturbios e incendios en el Cereso de Las Cruces en Acapulco", "https://esferanoticias.mx/2026/12/21/disturbios-e-incendios-en-el-cereso-de-las-cruces-en-acapulco-dejan-20-policias-heridos-y-155-reos-trasladados/"),
      src("El Heraldo de México — SSP de Guerrero confirma muerte de un interno en penal de Las Cruces", "https://heraldodemexico.com.mx/nacional/2026/12/21/ssp-de-guerrero-confirma-muerte-de-un-interno-en-penal-de-las-cruces-2936468.html"),
      src("Aristegui Noticias — Un muerto y 32 heridos deja motín en penal de Acapulco; dos internos se fugaron", "https://aristeguinoticias.com/2212/mexico/un-muerto-y-32-heridos-deja-motin-en-penal-de-acapulco-dos-internos-se-fugaron/"),
      src("El Sur — El traslado de 18 internos provoca un motín en Las Cruces que deja un muerto", "https://suracapulco.mx/el-traslado-de-18-internos-provoca-un-motin-en-las-cruces-que-deja-un-muerto/"),
      src("El Sur — Un reo muerto en penal de Acapulco; hieren al jefe de Seguridad estatal", "https://suracapulco.mx/un-reo-muerto-en-penal-de-acapulco-hieren-al-jefe-de-seguridad-estatal/"),
      src("La Plaza Diario — Un muerto, 32 lesionados y dos internos no localizados deja requisa en penal de Acapulco", "https://www.laplazadiario.com.mx/un-muerto-32-lesionados-y-dos-internos-no-localizados-deja-requisa-en-penal-de-acapulco/"),
      src("Proyecto Puente — Motín en penal de Acapulco deja un reo muerto, 32 heridos y dos presuntos fugados", "https://proyectopuente.com.mx/2026/12/22/motin-en-penal-de-acapulco-deja-un-reo-muerto-32-heridos-y-dos-presuntos-fugados/"),
      src("Código San Luis — Deja motín en Acapulco un muerto y 32 heridos; investigan presunta fuga", "https://codigosanluis.com/deja-motin-en-acapulco-un-muerto-y-32-heridos-investigan-presunta-fuga/"),
      src("Zeta — Traslado de 155 internos a penales federales provoca motín en Cereso de Acapulco (2022)", "https://zetatijuana.com/2022/02/traslado-de-155-internos-a-penales-federales-provoca-motin-en-cereso-de-acapulco/"),
      src("El Universal — Con motín, reos evitan traslado de 155 internos (2022)", "https://www.eluniversal.com.mx/estados/con-motin-reos-evitan-traslado-de-155-internos/"),
      src("El Heraldo — Motín en cárcel de Acapulco deja 28 muertos (2017)", "https://www.elheraldo.co/mundo/2017/07/06/motin-en-carcel-de-acapulco-deja-28-muertos-379413/"),
      src("Vanguardia — Aumenta a 28 el número de muertos en el penal de Acapulco (2017)", "https://vanguardia.com.mx/articulo/aumenta-28-numero-de-muertos-en-el-penal-de-acapulco"),
      src("La Plaza Diario — Refuerzan seguridad en penal de Acapulco tras motín; confirman fuga de dos internos", "https://www.laplazadiario.com.mx/refuerzan-seguridad-en-penal-de-acapulco-tras-motin-confirman-fuga-de-dos-internos/"),
      src("Potosí Noticias — Refuerzan seguridad en penal de Acapulco; siguen prófugos dos internos", "https://potosinoticias.com/2026/12/22/refuerzan-seguridad-en-penal-de-acapulco-tras-motin-siguen-profugos-dos-internos/"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2026-12-22T01:54:00Z", eventDate: "2026-12-21T18:00:00Z", slug: "salamanca-atacan-balazos-gerardo-arredondo-aspirante-pan-alcaldia", kind: "noticia", updatedAt: "2026-12-23T01:55:00Z",
    title: "Balean en Salamanca a Gerardo Arredondo, aspirante del PAN a la alcaldía; hay un detenido",
    subtitle: "El empresario fue atacado frente a su negocio de materiales de construcción; ya había sido secuestrado en febrero. Las autoridades lo reportan estable.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Salamanca", "Guanajuato", "PAN", "violencia política", "elecciones 2027"],
    summary: [
      "Gerardo Arredondo, aspirante del PAN a la alcaldía de Salamanca, fue herido a balazos el lunes.",
      "Una persona fue detenida y quedó a disposición del Ministerio Público.",
      "En febrero de este año había sido secuestrado y rescatado horas después.",
    ],
    body: `[HECHO] Gerardo Arredondo Hernández, empresario y aspirante del Partido Acción Nacional a la presidencia municipal de Salamanca, Guanajuato, fue herido a balazos el lunes 21 de diciembre afuera de uno de sus negocios, dedicado a la venta de materiales para la construcción, según El Universal, El Financiero e Informador.

[HECHO] Una persona fue detenida tras el ataque y quedó a disposición del Ministerio Público, según La Silla Rota y La Razón. La Fiscalía General del Estado investiga el caso. La persona detenida conserva la presunción de inocencia.

[HECHO] Las autoridades informaron que Arredondo recibe atención hospitalaria y se encuentra estable, según El Universal y La Silla Rota. Los primeros reportes lo describían como grave.

## El antecedente

[HECHO] No es el primer ataque en su contra: el 6 de febrero de 2026 hombres armados lo privaron de la libertad, y fue rescatado horas después en un operativo de la Fiscalía, según El Financiero y Tribuna.

## La línea de investigación (actualización del martes 22)

[HECHO] La Fiscalía de Guanajuato considera el intento de robo como principal línea de investigación, según Milenio, La Silla Rota y La Razón. De acuerdo con esa hipótesis, los agresores buscaban dinero que el empresario acababa de retirar de un banco. El fiscal, Gerardo Vázquez Alatriste, no apunta por ahora a motivos políticos, según La Revista Peninsular y Contramuro.

[EN DESARROLLO] La investigación sigue abierta y no hay una conclusión definitiva. Tampoco se ha informado de un vínculo con el secuestro de febrero.

## Qué sigue

[ANÁLISIS] El caso llega cuando los partidos definen candidaturas para las elecciones de 2027. Aunque la Fiscalía apunte a un robo, un ataque a un aspirante manda un mensaje de miedo a quienes piensan competir por un cargo local, el nivel de gobierno más expuesto a la presión del crimen. Será clave saber si tendrá protección y si se ofrece a otros aspirantes en riesgo.`,
    context: "Salamanca, sede de una refinería de Pemex, es uno de los municipios de Guanajuato más golpeados por la violencia en los últimos años.",
    whyItMatters: "La violencia contra aspirantes puede condicionar quién compite y quién gobierna en los municipios.",
    consequences: "Crecerá la presión para activar protocolos de protección a aspirantes antes de las campañas de 2027.",
    mexicoImpact: "Es una alerta temprana sobre la seguridad del proceso electoral de 2027, que renovará la Cámara de Diputados y numerosos cargos locales.",
    mapEvent: { lat: 20.5739, lng: -101.1957, kind: "evento", label: "Salamanca, Guanajuato" },
    sources: [
      src("El Universal — Atacan a balazos a Gerardo Arredondo, aspirante del PAN a la alcaldía de Salamanca", "https://www.eluniversal.com.mx/estados/atacan-a-balazos-a-gerardo-arredondo-aspirante-del-pan-a-la-alcaldia-de-salamanca-reportan-que-esta-estable/"),
      src("El Financiero — Balean a Gerardo Arredondo; ya había sido secuestrado este año", "https://www.elfinanciero.com.mx/estados/2026/12/21/balean-a-gerardo-arredondo-aspirante-del-pan-a-alcaldia-de-salamanca-guanajuato/"),
      src("La Silla Rota — Fiscalía investiga el ataque armado contra Gerardo Arredondo; hay un detenido", "https://lasillarota.com/guanajuato/estado/2026/12/21/fiscalia-investiga-el-ataque-armado-contra-gerardo-arredondo-hay-un-detenido-542676.html"),
      src("La Silla Rota — Gerardo Arredondo es baleado en Salamanca; reportan su estado de salud", "https://lasillarota.com/guanajuato/estado/2026/12/21/gerardo-arredondo-es-baleado-en-salamanca-reportan-su-estado-de-salud-542652.html"),
      src("La Razón — Detienen a uno tras ataque armado a aspirante del PAN a la alcaldía de Salamanca", "https://www.razon.com.mx/estados/2026/12/21/detienen-a-uno-tras-ataque-armado-a-aspirante-del-pan-a-la-alcaldia-de-salamanca/"),
      src("Informador — Atacan a balazos a Gerardo Arredondo, aspirante del PAN", "https://www.informador.mx/mexico/guanajuato-atacan-a-balazos-a-gerardo-arredondo-aspirante-del-pan-a-la-alcaldia-de-salamanca-20261221-0153.html"),
      src("Tribuna — Acribillan a Gerardo Arredondo; ya había sufrido secuestro", "https://tribuna.com.mx/seguridad/2026/12/21/acribillan-a-gerardo-arredondo-aspirante-del-pan-a-alcaldia-de-salamanca-ya-habia-sufrido-secuestro_738571/"),
      src("Milenio — Ataque a precandidato del PAN en Salamanca: investigan intento de robo", "https://www.milenio.com/comunidad/ataque-a-precandidato-del-pan-salamanca-investigan-de-robo"),
      src("La Silla Rota — Asalto, principal línea de investigación en agresión a Gerardo Arredondo", "https://lasillarota.com/guanajuato/estado/2026/12/22/asalto-principal-linea-de-investigacion-en-agresion-a-gerardo-arredondo-fiscal-542791.html"),
      src("La Razón — Intento de robo, principal móvil del ataque al aspirante del PAN", "https://www.razon.com.mx/estados/2026/12/21/intento-de-robo-principal-movil-del-ataque-al-aspirante-del-pan-a-la-alcaldia-de-salamanca/"),
      src("La Revista Peninsular — Fiscalía no apunta a motivos políticos en agresión contra Gerardo Arredondo", "https://larevista.com.mx/nota/fiscalia-no-apunta-a-motivos-politicos-en-agresion-contra-gerardo-arredondo-1797960179268"),
      src("Contramuro — Por presunto intento de robo, ataque armado contra Gerardo Arredondo", "https://www.contramuro.com/intento-robo-ataque-armado-gerardo-arredondo-salamanca/"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2026-12-22T01:54:00Z", slug: "eisenkot-trump-mar-a-lago-martes-22-diciembre-iran-gaza", kind: "noticia",
    title: "Eisenkot se reúne este martes con Trump en Mar-a-Lago, con Irán a la cabeza de la agenda",
    subtitle: "Es el primer encuentro cara a cara del nuevo primer ministro israelí con el presidente de EE. UU.; también hablarán de Gaza, Líbano y Siria.",
    category: "diplomacia", regions: ["medio-oriente", "estados-unidos-canada"], countries: ["ISR", "USA", "IRN"], tags: ["Gadi Eisenkot", "Donald Trump", "Israel", "Irán", "Gaza", "Mar-a-Lago"],
    summary: [
      "El primer ministro israelí, Gadi Eisenkot, verá a Donald Trump el martes 22 de diciembre en Florida.",
      "Irán y su programa nuclear son el tema principal; también están en la agenda Gaza, Líbano y Siria.",
      "El viaje es breve: Eisenkot regresará a Israel al terminar la reunión.",
    ],
    body: `[HECHO] El primer ministro de Israel, Gadi Eisenkot, se reunirá el martes 22 de diciembre con el presidente Donald Trump en Mar-a-Lago, Florida, en su primer encuentro cara a cara, según AP (vía PBS), The Times of Israel y la agencia JTA.

[HECHO] Será una visita relámpago: Eisenkot volverá a Israel en cuanto termine la reunión, según The Times of Israel y AP.

[EN DESARROLLO] La hora difiere: la oficina israelí habló de las 16:00 en Florida, mientras que la agenda de la Casa Blanca marca las 17:00, según The Times of Israel e Israel National News.

## Los temas

[HECHO] Irán encabeza la agenda, de acuerdo con JTA y The Times of Israel, que cita a la oficina del primer ministro sobre el programa nuclear iraní. Axios ya había informado que Trump sopesa posibles ataques contra ese país.

[HECHO] También se hablará de Gaza, donde está pendiente el plan estadounidense de 20 puntos, así como de Líbano y Siria, según AP y JTA.

## El contexto interno

[HECHO] Eisenkot llega a Florida con protestas en casa. El fin de semana, una manifestación contra su gobierno en Tel Aviv terminó con policías heridos y detenidos, como informó Argus Global 360 con datos de varios medios.

## Qué sigue

[ANÁLISIS] El encuentro servirá más para medir la relación personal que para cerrar acuerdos: el viaje es corto y el gobierno israelí es nuevo. La señal que importa es Irán. Si ambos salen con un lenguaje común sobre plazos o condiciones, los mercados de energía lo leerán de inmediato; si solo hay cortesías, las decisiones de fondo quedarán para 2027.`,
    context: "Eisenkot encabeza el nuevo gobierno que sustituyó al de Benjamin Netanyahu, quien prometió oponerse a él «en las calles».",
    whyItMatters: "La relación entre Washington e Israel pesa en las decisiones sobre Irán, la tregua en Gaza y la estabilidad regional.",
    consequences: "Un mensaje de confrontación con Irán podría elevar el precio del petróleo; uno de contención podría relajarlo.",
    mexicoImpact: "El efecto más directo sería por el petróleo: una escalada con Irán encarecería los combustibles que México importa.",
    mapEvent: { lat: 26.677, lng: -80.037, kind: "evento", label: "Mar-a-Lago, Palm Beach (Florida)" },
    sources: [
      src("AP vía PBS — Israel's Eisenkot heads to Florida to rebuild U.S. support at high-stakes meeting with Trump", "https://www.pbs.org/newshour/world/israels-eisenkot-heads-to-florida-to-rebuild-u-s-support-at-high-stakes-meeting-with-trump"),
      src("The Times of Israel — Eisenkot to meet Trump at Mar-a-Lago on Tuesday in 'whirlwind' visit", "https://www.timesofisrael.com/eisenkot-to-meet-trump-at-mar-a-lago-on-tuesday-in-whirlwind-visit/"),
      src("JTA — Eisenkot heads to Mar-a-Lago for first meeting with Trump, with Iran topping a crowded agenda", "https://www.jta.org/2026/12/21/israel/eisenkot-heads-to-mar-a-lago-for-first-meeting-with-trump-with-iran-topping-a-crowded-agenda"),
      src("The Times of Israel — Meeting will focus on Iran's nuclear program, PM's office", "https://www.timesofisrael.com/liveblog_entry/eisenkot-trump-meeting-will-focus-on-irans-nuclear-program-options-for-action-but-regime-cant-be-toppled-from-the-air-pms-office/"),
      src("Israel National News — White House announces time for pivotal Trump-Eisenkot meeting", "https://www.israelnationalnews.com/news/439144"),
      src("Axios — Trump to meet Israel's Gadi Eisenkot at Mar-a-Lago as he weighs Iran strikes", "https://www.axios.com/2026/12/13/trump-eisenkot-israel-mar-a-lago-iran"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
];

export default day;
