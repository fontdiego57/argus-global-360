import { DESK, src, type NewsSeed } from "../news";

// Notas del domingo 20 de diciembre de 2026 (hora del centro de México).
const day: NewsSeed[] = [
  // ───────────── RUSIA–UCRANIA ─────────────
  {
    at: "2026-12-20T12:57:00Z", slug: "puente-kerch-nuevo-ataque-200-drones-zaporiyia-cuatro-muertos-65-heridos", kind: "noticia",
    title: "Rusia frena otra vez los trenes en el puente de Crimea tras un ataque con más de 200 drones y misiles; cuatro muertos en Zaporiyia",
    subtitle: "Es el segundo ataque contra el puente de Kerch en tres días; Zelensky informó que los bombardeos rusos sobre Zaporiyia dejaron 65 heridos en 24 horas.",
    category: "rusia-ucrania", regions: ["rusia-ucrania", "europa"], countries: ["UKR", "RUS"], tags: ["Ucrania", "Rusia", "Crimea", "puente de Kerch", "Zaporiyia", "tregua"],
    summary: [
      "El gobernador de Crimea instalado por Moscú, Serguéi Aksiónov, dijo que Ucrania atacó el puente de Kerch en la noche del 19 al 20 de diciembre con más de 200 drones y misiles.",
      "El tráfico ferroviario por el puente se suspendió mientras se revisaba la estructura; Moscú no informó daños.",
      "El presidente Volodímir Zelensky dijo que los ataques rusos sobre Zaporiyia mataron a cuatro personas e hirieron a 65 en 24 horas.",
    ],
    body: `[HECHO] Ucrania lanzó en la noche del sábado 19 al domingo 20 de diciembre un nuevo ataque contra el puente de Kerch, que une el territorio ruso con la península de Crimea, según el gobernador instalado por Moscú, Serguéi Aksiónov, citado por Ukrinform, Liga.net, Kyiv Post y The Korea Times.

[DECLARACIÓN: Serguéi Aksiónov, gobernador de Crimea designado por Rusia] Afirmó que en el ataque se emplearon más de 200 drones y misiles y que se detuvo la circulación de trenes de pasajeros y de cercanías, de acuerdo con Ukrinform y Liga.net. No dio detalles de daños.

[HECHO] La circulación ferroviaria por el puente quedó suspendida mientras especialistas revisaban la estructura, según Kyiv Post y The Korea Times. Hasta la publicación de esta nota, Kiev no había comentado oficialmente el ataque.

[HECHO] Del lado ucraniano, el presidente Volodímir Zelensky informó que los ataques rusos contra la ciudad de Zaporiyia, en el sureste del país, dejaron cuatro muertos y 65 heridos en 24 horas, según France 24 y ANI.

[EN DESARROLLO] La cifra de 200 proyectiles proviene de autoridades rusas y no ha sido verificada de forma independiente. Los balances de víctimas en todo el territorio ucraniano todavía se actualizaban el domingo, por lo que Argus Global 360 no da un total nacional.

## Cronología reciente

[HECHO] El viernes 18 de diciembre Ucrania ya había atacado el puente; ese día el tránsito se suspendió y más tarde el Ministerio de Transporte ruso informó que se reanudó el paso de trenes. En la noche del 18 al 19 Kiev atacó la refinería rusa de Ilski, en Krasnodar.

## Qué sigue

[ANÁLISIS] El puente de Kerch es la principal vía de abastecimiento terrestre de Crimea, y cada interrupción del ferrocarril complica la logística militar rusa en el sur. La intensidad de los ataques de ambos lados, a cuatro días de la primera tregua navideña pactada a partir del 24 de diciembre, pone en duda que el alto el fuego temporal se cumpla.`,
    context: "Rusia y Ucrania acordaron treguas temporales para Navidad, Año Nuevo y la Navidad ortodoxa, con mediación de Estados Unidos; los ataques no se han detenido en la semana previa.",
    whyItMatters: "El puente de Kerch es estratégico para el abasto de las tropas rusas en Crimea y el sur de Ucrania; los ataques a civiles en Zaporiyia muestran que la guerra no da tregua antes de las fiestas.",
    consequences: "Si el ferrocarril sigue cortado, Rusia dependerá más de rutas por los territorios ocupados y del transbordador; una escalada podría hacer fracasar las treguas.",
    mexicoImpact: "La guerra mantiene la volatilidad en energía y granos; México importa combustibles y maíz, por lo que cualquier escalada encarece sus compras externas.",
    mapEvent: { lat: 45.3089, lng: 36.5106, kind: "conflicto", label: "Puente de Kerch, Crimea" },
    sources: [
      src("Ukrinform — 200+ drones and missiles target Kerch bridge, rail traffic halted", "https://www.ukrinform.net/rubric-ato/4197195-200-drones-and-missiles-target-kerch-bridge-rail-traffic-halted.html"),
      src("Liga.net — Aksyonov complained about an attack involving 200 drones and missiles on the Crimean Bridge", "https://news.liga.net/en/war/news/aksyonov-complained-about-an-attack-involving-200-drones-and-missiles-on-the-crimean-bridge-traffic-has-been-halted"),
      src("Kyiv Post — Russia Halts Rail Traffic on Crimean Bridge After Overnight Drone and Missile Attack", "https://www.kyivpost.com/post/93474"),
      src("The Korea Times — Ukraine launches new drone, missile attack on Crimea bridge", "https://www.koreatimes.co.kr/world/20261220/ukraine-launches-new-drone-missile-attack-on-crimea-bridge"),
      src("France 24 — Live: Russian strikes kill four in Ukraine's Zaporizhzhia, Zelensky says", "https://www.france24.com/en/europe/20261220-live-ukraine-launches-new-attack-on-key-bridge-to-crimea-russia-says"),
      src("ANI — Russian strikes kill 4, wound 65 in Ukraine's Zaporizhzhia, says Zelenskyy", "https://www.aninews.in/news/world/europe/russian-strikes-kill-4-wound-65-in-ukraines-zaporizhzhia-says-zelenskyy20261220161942/"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-20T12:58:00Z", eventDate: "2026-12-19T12:00:00Z", slug: "rumania-culpa-rusia-drones-tres-buques-mar-negro-nicusor-dan", kind: "breve",
    title: "Rumania culpa a Rusia del ataque con drones contra tres buques mercantes en el Mar Negro",
    subtitle: "El presidente Nicușor Dan dijo que la trayectoria de vuelo prueba que los drones salieron de Crimea; los barcos se dirigían a puertos del Danubio.",
    category: "europa", regions: ["europa", "rusia-ucrania"], countries: ["ROU", "RUS", "UKR", "TUR"], tags: ["Rumania", "Rusia", "Mar Negro", "drones", "OTAN", "transporte marítimo"],
    summary: [
      "Tres buques mercantes que salieron de puertos turcos rumbo al Danubio fueron atacados con drones el viernes 18 de diciembre frente a Rumania.",
      "El presidente rumano, Nicușor Dan, afirmó que \"no hay duda\" de que los drones eran rusos y fueron lanzados desde Crimea.",
      "Los reportes difieren sobre la situación de la tripulación de uno de los barcos.",
    ],
    body: `[HECHO] Tres buques mercantes fueron alcanzados por drones el viernes 18 de diciembre en el Mar Negro, frente a las costas de Rumania, según AP, Euronews y Al Jazeera. Los tres habían zarpado de puertos de Turquía y se dirigían a puertos del río Danubio: dos en Ucrania y uno en Rumania. Uno de ellos quedó en llamas, de acuerdo con las mismas fuentes.

[DECLARACIÓN: Nicușor Dan, presidente de Rumania] "No hay duda: son drones rusos lanzados desde la península de Crimea hacia estos buques comerciales; su trayectoria de vuelo es la prueba", dijo el mandatario, según AP y Euronews.

[HECHO] En un primer momento, las autoridades rumanas no precisaron de dónde habían salido los drones; la atribución a Rusia se basa en las declaraciones del presidente sobre la trayectoria de vuelo.

[EN DESARROLLO] Las fuentes no coinciden sobre la tripulación de uno de los barcos: Al Jazeera informó inicialmente que su capitán estaba desaparecido, mientras que reportes posteriores de agencias indicaron que toda la tripulación fue localizada. Argus Global 360 actualizará la nota cuando haya una confirmación oficial.

## Por qué importa

[ANÁLISIS] Rumania es miembro de la OTAN y de la Unión Europea. Que su presidente atribuya de forma directa a Rusia ataques contra barcos civiles cerca de su costa eleva el riesgo de un incidente entre Moscú y la alianza, y encarece los seguros de la ruta del Danubio, por donde Ucrania exporta buena parte de sus granos.`,
    context: "Desde el inicio de la invasión rusa, la ruta del Danubio y las aguas rumanas se volvieron clave para las exportaciones ucranianas; en 2026 los ataques con drones contra barcos mercantes en la zona se multiplicaron.",
    whyItMatters: "Es una acusación directa de un país de la OTAN contra Rusia por ataques a buques civiles cerca de su territorio.",
    consequences: "Puede llevar a Rumania a pedir más presencia naval aliada en el Mar Negro y elevar los costos de transporte y seguro en la región.",
    mexicoImpact: "Los ataques a la ruta de granos del Mar Negro pueden presionar los precios internacionales del trigo y el maíz, que México importa en grandes volúmenes.",
    mapEvent: { lat: 44.9, lng: 29.9, kind: "tension", label: "Mar Negro frente a Rumania" },
    sources: [
      src("AP vía ABC News — Romanian president blames Russia for drone attacks on 3 ships in Black Sea", "https://abcnews.com/International/wireStory/romanian-president-blames-russia-drone-attacks-3-ships-139059914"),
      src("Euronews — 'There is no doubt': Romania blames Russia over Black Sea drone strikes", "https://www.euronews.com/2026/12/19/captain-missing-after-drones-strike-three-merchant-ships-in-black-sea"),
      src("Al Jazeera — Romania accuses Russia over Black Sea drone attacks on three merchant ships", "https://www.aljazeera.com/news/2026/12/18/drones-hit-three-ships-off-romania-leaving-one-captain-missing"),
      src("ABC News (Australia) — Romania blames Russia for drone strikes on ships in the Black Sea", "https://www.abc.net.au/news/2026-12-20/romania-blames-russia-for-black-sea-drone-strikes-on-ships/107520838"),
      src("AsiaOne — Romanian president blames Russia for drone attacks on 3 ships in Black Sea", "https://www.asiaone.com/world/romanian-president-blames-russia-drone-attacks-3-ships-black-sea"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-20T12:59:00Z", eventDate: "2026-12-19T06:00:00Z", slug: "incendio-hospital-militar-volgogrado-siete-soldados-muertos", kind: "breve",
    title: "Siete soldados rusos mueren en el incendio de un hospital militar en Volgogrado",
    subtitle: "El fuego destruyó un pabellón de aislamiento de madera; el Comité de Investigación abrió una causa penal por negligencia.",
    category: "rusia-ucrania", regions: ["rusia-ucrania", "europa"], countries: ["RUS"], tags: ["Rusia", "Volgogrado", "incendio", "hospital militar"],
    summary: [
      "Un incendio en el hospital militar 413 del Ministerio de Defensa ruso, en Volgogrado, mató a siete soldados contratados el sábado 19 de diciembre.",
      "El fuego consumió un edificio de madera de una sola planta que funcionaba como pabellón de aislamiento.",
      "El Comité de Investigación de Rusia abrió una causa penal por negligencia contra responsables del hospital.",
    ],
    body: `[HECHO] Siete militares rusos con contrato murieron la mañana del sábado 19 de diciembre en un incendio en el hospital militar número 413 del Ministerio de Defensa, en la ciudad de Volgogrado, en el sur de Rusia, según The Moscow Times, Anadolu, Bernama y Arab News, que citan al Distrito Militar Sur y a agencias rusas.

[HECHO] El fuego se declaró en un edificio de madera de una sola planta que se usaba como pabellón de aislamiento dentro del recinto hospitalario, y lo destruyó por completo, de acuerdo con The Moscow Times y Anadolu.

[HECHO] El Comité de Investigación de Rusia, que indaga los delitos graves, abrió una causa penal por negligencia contra representantes del hospital, según The Moscow Times y Arab News.

[EN DESARROLLO] Reportes preliminares del Distrito Militar Sur apuntan a un cortocircuito en la instalación eléctrica, pero otras fuentes indican que las autoridades no se han pronunciado sobre la causa. Los medios tampoco coinciden sobre si hubo heridos. No se han dado a conocer los nombres de las víctimas.

[ANÁLISIS] Los hospitales militares rusos atienden a un número creciente de soldados por la guerra en Ucrania; un incendio con víctimas en un recinto del Ministerio de Defensa reabre el debate sobre las condiciones de las instalaciones antiguas.`,
    context: "Volgogrado, antigua Stalingrado, alberga instalaciones militares que dan servicio al frente sur de la guerra en Ucrania.",
    whyItMatters: "Es una de las tragedias no relacionadas con combate más graves en instalaciones militares rusas este año.",
    consequences: "La investigación por negligencia podría derivar en cargos contra directivos del hospital.",
    mexicoImpact: "Sin impacto directo para México.",
    mapEvent: { lat: 48.708, lng: 44.5133, kind: "evento", label: "Volgogrado, Rusia" },
    sources: [
      src("The Moscow Times — 7 Russian Soldiers Killed in Fire at Volgograd Military Hospital", "https://www.themoscowtimes.com/2026/12/19/7-russian-soldiers-killed-in-fire-at-volgograd-military-hospital-a812575"),
      src("Anadolu — 7 killed in fire at military hospital in Volgograd, Russia", "https://www.aa.com.tr/en/eurasia/7-killed-in-fire-at-military-hospital-in-volgograd-russia/4164584"),
      src("Bernama — 7 Killed In Military Hospital Fire In Russia's Volgograd", "https://bernama.com/en/world/news.php?id=2650059"),
      src("Arab News — 7 Russian soldiers die in fire at military hospital: state media", "https://www.arabnews.com/world/7-russian-soldiers-die-in-fire-at-military-hospital-state-media-3017093"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  // ───────────── MEDIO ORIENTE ─────────────
  {
    at: "2026-12-20T13:00:00Z", eventDate: "2026-12-19T15:00:00Z", slug: "coalicion-saudi-ataca-ras-isa-tres-buques-huties-amenazan-yeda", kind: "noticia",
    title: "La coalición saudí ataca el puerto yemení de Ras Isa y tres buques; los hutíes declaran objetivo a Yeda y los puertos saudíes del Mar Rojo",
    subtitle: "Riad acusa a los barcos de eludir el mecanismo de inspección de la ONU; los hutíes pidieron a las navieras retirar sus buques de los puertos saudíes.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["SAU", "YEM", "IRN"], tags: ["Arabia Saudita", "Yemen", "hutíes", "Ras Isa", "Mar Rojo", "Yeda"],
    summary: [
      "La coalición encabezada por Arabia Saudita dijo el sábado 19 de diciembre que atacó recursos de los hutíes en el puerto de Ras Isa y actuó contra tres buques acusados de contrabando.",
      "Según la coalición, los barcos entraron en aguas yemeníes sin permiso y eludieron el mecanismo de inspección de la ONU.",
      "Los hutíes respondieron declarando objetivos a Yeda y todos los puertos saudíes del Mar Rojo, y pidieron a las navieras retirar sus barcos.",
    ],
    body: `[HECHO] La coalición militar encabezada por Arabia Saudita informó el sábado 19 de diciembre que atacó "recursos vitales" de los rebeldes hutíes en el puerto de Ras Isa, en el oeste de Yemen, y que actuó contra tres buques acusados de llevar suministros de contrabando al grupo, según Anadolu, Arab News y Reuters vía U.S. News.

[DECLARACIÓN: general Turki al Maliki, vocero de la coalición] Afirmó que los barcos entraron y permanecieron en aguas territoriales yemeníes sin permiso y eludieron el mecanismo de inspección y verificación de la ONU, y que los hutíes usan tanques de almacenamiento e instalaciones flotantes del puerto para guardar suministros para sus operaciones militares, según Anadolu y Arab News. Advirtió que la coalición actuará contra cualquier buque que entre sin autorización a puertos yemeníes.

[HECHO] La coalición no dio detalles sobre la identidad, la bandera ni la carga de los tres buques, de acuerdo con Anadolu y Arab News.

[HECHO] En respuesta, los hutíes declararon objetivos el puerto de Yeda y todos los puertos saudíes del Mar Rojo y pidieron a las compañías navieras retirar sus buques, según Reuters vía U.S. News, The Defense Post y Al Jazeera.

[EN DESARROLLO] Al Jazeera recoge además afirmaciones de los hutíes sobre ataques contra centrales eléctricas en la región saudí de Jazán; esas afirmaciones no han sido confirmadas de forma independiente.

## Contexto

[HECHO] El 16 de diciembre un proyectil atribuido a los hutíes alcanzó una planta eléctrica en Jazán y dejó sin luz a parte de la región, y a finales de noviembre ya se había registrado un ataque contra la refinería de Aramco en Jazán.

## Qué sigue

[ANÁLISIS] Yeda es el principal puerto comercial de Arabia Saudita en el Mar Rojo. Una amenaza creíble contra él, sumada a los ataques contra buques en Ormuz, deja a las dos salidas marítimas del Golfo bajo presión al mismo tiempo, lo que eleva el riesgo para el comercio y los seguros marítimos.`,
    context: "Los hutíes reanudaron en septiembre sus ataques con misiles y drones contra Arabia Saudita, lo que puso fin a la tregua de 2022, en el marco de la guerra regional con Irán.",
    whyItMatters: "La escalada amenaza el tráfico por el Mar Rojo justo cuando el estrecho de Ormuz está bajo bloqueo y ataques.",
    consequences: "Las navieras podrían evitar los puertos saudíes del Mar Rojo, con alzas en fletes y seguros y nuevas presiones sobre el petróleo.",
    mexicoImpact: "Un Mar Rojo más riesgoso encarece los fletes entre Asia y Europa y el crudo, con efecto en precios de combustibles e insumos importados por México.",
    mapEvent: { lat: 15.2, lng: 42.65, kind: "conflicto", label: "Puerto de Ras Isa, Yemen" },
    sources: [
      src("Anadolu — Saudi-led coalition targets Houthi resources at Yemen's Port of Ras Isa, acts against 3 ships", "https://www.aa.com.tr/en/middle-east/saudi-led-coalition-targets-houthi-resources-at-yemen-s-port-of-ras-isa-acts-against-3-ships/4164790"),
      src("Arab News — Coalition targets Houthi resources at Yemen's Ras Issa port, says three ships breached inspection rules", "https://www.arabnews.com/saudi-arabia/coalition-targets-houthi-resources-at-yemens-ras-issa-port-says-three-ships-breached-inspection-rules-3017104"),
      src("Reuters vía U.S. News — Yemen's Houthis Threaten Saudi Ports After Ras Isa Operation", "https://www.usnews.com/news/world/articles/2026-12-19/yemens-houthis-threaten-saudi-ports-after-ras-isa-operation"),
      src("The Defense Post — Houthis Declare Jeddah, Saudi Red Sea Ports Targets, Urge Evacuation", "https://thedefensepost.com/2026/12/19/houthis-declare-jeddah-saudi-red-sea-ports-targets-urge-evacuation/"),
      src("Al Jazeera — Houthis claim strikes on Saudi power stations, urge port evacuations", "https://www.aljazeera.com/news/2026/12/19/houthis-claim-strikes-on-saudi-power-stations-urge-port-evacuations"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  // ───────────── ASIA ─────────────
  {
    at: "2026-12-20T13:01:00Z", slug: "india-pakistan-convocan-diplomaticos-disparos-frontera-kasur", kind: "noticia",
    title: "India y Pakistán convocan a los diplomáticos del otro por un tiroteo mortal en la frontera",
    subtitle: "Nueva Delhi habla de un intruso armado que disparó primero; Islamabad dice que el muerto era un civil desarmado que no cruzó la línea.",
    category: "china-asia-pacifico", regions: ["china-asia-pacifico"], countries: ["IND", "PAK"], tags: ["India", "Pakistán", "frontera", "diplomacia", "Cachemira"],
    summary: [
      "India y Pakistán convocaron el domingo 20 de diciembre a diplomáticos del otro país por un incidente con disparos en la frontera ocurrido el 17 de diciembre.",
      "India sostiene que un intruso armado abrió fuego primero; Pakistán afirma que la víctima era un civil desarmado cerca de Kasur.",
      "Las relaciones siguen deterioradas tras la guerra de cuatro días de 2025, la peor en décadas.",
    ],
    body: `[HECHO] India y Pakistán convocaron este domingo 20 de diciembre a diplomáticos de la otra parte por un incidente con disparos en su frontera en el que murió una persona, y cada gobierno culpa al otro, según Reuters vía U.S. News y Al Jazeera.

[DECLARACIÓN: gobierno de India] Nueva Delhi convocó a un diplomático de alto nivel de la Alta Comisión de Pakistán y sostuvo que un intruso armado intentó infiltrarse y disparó primero, lo que obligó a sus tropas a defenderse, alrededor de las 4:00 de la madrugada del 17 de diciembre, en medio de oscuridad y niebla densa, según Reuters vía U.S. News y Al Jazeera. India añadió que la parte paquistaní se negó a identificar al fallecido y a recibir el cuerpo.

[DECLARACIÓN: Ministerio de Relaciones Exteriores de Pakistán] Islamabad convocó al encargado adjunto de la Alta Comisión india para protestar por el tiroteo cerca de Kasur, en la provincia de Punjab, y afirmó que la víctima era un civil desarmado que no había cruzado la frontera ni representaba una amenaza. Calificó el uso de fuerza letal de "totalmente injustificado" y contrario al derecho internacional, de acuerdo con Reuters vía U.S. News y Al Jazeera.

[EN DESARROLLO] Las versiones de ambos gobiernos son contradictorias y no hay una verificación independiente de lo ocurrido.

## Contexto

[HECHO] Las relaciones entre los dos países con armas nucleares están deterioradas desde el ataque de militantes contra turistas en la Cachemira india en 2025, que mató a 26 personas y que Nueva Delhi atribuyó a Pakistán —que lo negó—, y la posterior guerra de cuatro días, la peor en décadas, según Reuters y Al Jazeera.

[ANÁLISIS] Un incidente aislado en la frontera de Punjab no suele escalar por sí solo, pero en un clima de desconfianza cualquier muerte en la línea fronteriza puede alimentar presiones internas para responder con dureza.`,
    context: "India y Pakistán libraron en 2025 un conflicto de cuatro días con ataques aéreos y de drones, que terminó con un alto el fuego.",
    whyItMatters: "Cualquier tensión entre dos potencias nucleares vecinas tiene implicaciones para la estabilidad del sur de Asia.",
    consequences: "Si el intercambio de protestas escala, podría afectar el frágil alto el fuego y el comercio y tránsito fronterizo.",
    mexicoImpact: "Impacto indirecto: India es un socio comercial creciente de México y una crisis regional afectaría mercados emergentes.",
    mapEvent: { lat: 31.12, lng: 74.45, kind: "tension", label: "Frontera cerca de Kasur, Punjab" },
    sources: [
      src("Reuters vía U.S. News — India and Pakistan Summon Diplomats Over Border Gunfire Incident", "https://www.usnews.com/news/world/articles/2026-12-20/india-and-pakistan-summon-diplomats-over-border-gunfire-incident"),
      src("Al Jazeera — Pakistan and India summon diplomats over border incident", "https://www.aljazeera.com/news/2026/12/20/pakistan-and-india-summon-diplomats-over-border-incident"),
      src("Business Upturn — India and Pakistan summon diplomats after deadly border firing, trade rival accusations", "https://businessupturn.com/nation/india-and-pakistan-summon-diplomats-after-deadly-border-firing-trade-rival-accusations/"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  // ───────────── MÉXICO ─────────────
  {
    at: "2026-12-20T13:02:00Z", eventDate: "2026-12-19T12:00:00Z", slug: "volcadura-autobus-carretera-hermosillo-guaymas-siete-muertos", kind: "noticia",
    title: "Vuelca un autobús de pasajeros en la carretera Hermosillo–Guaymas; IMSS-Bienestar eleva a siete los muertos",
    subtitle: "Los primeros reportes hablaban de cinco fallecidos, entre ellos un menor; las cifras de lesionados difieren entre fuentes.",
    category: "mexico", regions: ["mexico"], countries: ["MEX"], tags: ["Sonora", "Guaymas", "accidente carretero", "autobús", "carretera federal 15"],
    summary: [
      "Un autobús de pasajeros volcó el sábado 19 de diciembre en la carretera federal 15, tramo Hermosillo–Guaymas, en Sonora.",
      "La Guardia Nacional reportó inicialmente cinco muertos; IMSS-Bienestar elevó después la cifra a siete.",
      "Los reportes no coinciden en el número de lesionados ni de pasajeros a bordo.",
    ],
    body: `[HECHO] Un autobús de pasajeros volcó el sábado 19 de diciembre en la carretera federal 15, en el tramo Hermosillo–Guaymas, en Sonora, según El Universal, Proyecto Puente, Radio Fórmula, La Razón y Uniradio Informa.

[HECHO] Los primeros reportes, con información de la Guardia Nacional, daban cuenta de cinco personas fallecidas, según Proyecto Puente, Uniradio Informa y Prensa Latina; entre ellas había un menor de edad, de acuerdo con Prensa Latina y Quinto Poder. Más tarde, IMSS-Bienestar elevó la cifra oficial a siete muertos, de acuerdo con Radio Fórmula, La Razón y ABC Noticias.

[EN DESARROLLO] Las fuentes no coinciden en el número de lesionados ni de pasajeros a bordo, ni en el kilómetro exacto del percance, por lo que Argus Global 360 no da cifras únicas. Algunas víctimas no habían sido identificadas. La causa del accidente no ha sido confirmada por las autoridades en los reportes consultados. Argus Global 360 actualizará la nota cuando haya información oficial.

## Un tramo con antecedentes

[HECHO] El tramo Hermosillo–Guaymas, de la carretera federal 15, ha registrado varios accidentes de autobuses de pasajeros en 2026, entre ellos una volcadura en julio que dejó una mujer muerta y ocho lesionados, según El Imparcial.

## Qué sigue

[ANÁLISIS] El accidente ocurre en plena temporada de viajes decembrinos, cuando aumenta el flujo de autobuses en la ruta que conecta el noroeste del país con Sinaloa y el centro. La investigación deberá aclarar el estado de la unidad y las condiciones de operación de la empresa.`,
    context: "La carretera federal 15 es la principal vía que conecta la frontera de Sonora y Baja California con Sinaloa, Nayarit y Jalisco, con alto tránsito de autobuses en diciembre.",
    whyItMatters: "Es uno de los accidentes carreteros más graves de la temporada vacacional en el noroeste del país.",
    consequences: "Las autoridades federales y estatales deberán determinar responsabilidades de la empresa y revisar la seguridad del tramo.",
    mexicoImpact: "Pone de nuevo en la mesa la supervisión del autotransporte federal de pasajeros durante las vacaciones de fin de año.",
    mapEvent: { lat: 28.45, lng: -110.85, kind: "evento", label: "Carretera Hermosillo–Guaymas, Sonora" },
    sources: [
      src("Radio Fórmula — Suman 7 fallecidos tras volcadura de autobús de pasajeros en la carretera Hermosillo-Guaymas", "https://www.radioformula.com.mx/nacional/suman-7-fallecidos-tras-volcadura-de-autobus-de-pasajeros-en-la-carretera-hermosillo-guaymas-20261219-0057.html"),
      src("La Razón — Volcadura de autobús en Guaymas, Sonora, deja 7 muertos y varios lesionados", "https://www.razon.com.mx/estados/2026/12/19/accidente-de-autobus-en-guaymas-sonora-deja-varios-fallecidos-segun-ssp/"),
      src("ABC Noticias — Vuelca autobús en la carretera Hermosillo-Guaymas; confirman 7 muertos y 20 hospitalizados", "https://abcnoticias.mx/nacional/2026/12/19/vuelca-autobus-en-carretera-hermosillo-guaymas-reportan-muertos-299048.html"),
      src("Proyecto Puente — Cinco personas murieron en accidente de autobús en la carretera Guaymas-Hermosillo, confirma Guardia Nacional", "https://proyectopuente.com.mx/2026/12/19/cinco-personas-murieron-en-accidente-de-autobus-en-la-carretera-guaymas-hermosillo-confirma-guardia-nacional"),
      src("El Universal — Autobús vuelca en la carretera Hermosillo-Guaymas; reportan cinco fallecidos", "https://www.eluniversal.com.mx/estados/autobus-de-jornaleros-agricolas-vuelca-en-la-carretera-hermosillo-guaymas-reportan-cinco-fallecidos/"),
      src("Uniradio Informa — Tragedia en carretera Hermosillo-Guaymas; vuelca autobús y mueren cinco pasajeros", "https://www.uniradioinforma.com/policiaca/tragedia-carretera-hermosillo-guaymas-vuelca-autobus-mueren-cinco-pasajeros-n920646"),
      src("Quinto Poder — Vuelca autobús de pasajeros en carretera Hermosillo-Guaymas; reportan cinco muertos y 36 heridos", "https://quinto-poder.mx/alza-la-voz/2026/12/19/vuelca-autobus-de-pasajeros-en-sonora-reportan-cinco-muertos-y-36-heridos-74464.html"),
      src("Prensa Latina — Cinco muertos y 25 heridos tras accidente en norte de México", "https://prensa-latina.cu/2026/12/19/cinco-muertos-y-25-heridos-tras-accidente-en-norte-de-mexico"),
      src("El Imparcial — Una mujer fallecida y ocho lesionados deja volcadura de autobús en la carretera Hermosillo-Guaymas", "https://www.elimparcial.com/son/hermosillo/2026/07/06/una-mujer-fallecida-y-ocho-lesionados-deja-volcadura-de-autobus-en-la-carretera-hermosillo-guaymas/"),
    ],
    authorName: DESK, authorRole: "México",
  },
];

export default day;
