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
    at: "2026-12-20T13:02:00Z", eventDate: "2026-12-19T12:00:00Z", updatedAt: "2026-12-25T12:55:00Z", slug: "volcadura-autobus-carretera-hermosillo-guaymas-siete-muertos", kind: "noticia",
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

## Actualización del 25 de diciembre: dos órdenes de aprehensión

[HECHO] La Fiscalía de Sonora obtuvo órdenes de aprehensión contra dos personas por este accidente. Una es el chofer del autobús, que huyó del lugar, según N+, El Imparcial y Debate.

[HECHO] La autoridad investiga el exceso de velocidad y posibles fallas mecánicas, y revisa la responsabilidad de la empresa en la reparación del daño a las víctimas, según El Imparcial y Debate.

[EN DESARROLLO] La Fiscalía no ha informado quién es la segunda persona ni qué relación tiene con la empresa. En los reportes consultados no se mencionan detenciones.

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
      src("N+ — Fiscalía emite órdenes de aprehensión por volcadura de autobús en carretera Hermosillo-Guaymas", "https://www.nmas.com.mx/sonora/seguridad/accidentes/fiscalia-emite-ordenes-de-aprehension-por-volcadura-de-autobus-en-carretera-hermosillo-guaymas/"),
      src("El Imparcial — Dictan órdenes de aprehensión por accidente carretero en Hermosillo-Guaymas", "https://www.elimparcial.com/son/sonora/2026/12/23/dictan-ordenes-de-aprehension-por-accidente-carretero-en-hermosillo-guaymas-la-empresa-de-autobuses-deberan-responder-por-reparacion-de-danos/"),
      src("Debate — Buscan al chofer del autobús que volcó y dejó siete muertos", "https://www.debate.com.mx/estados/buscan-al-chofer-del-autobus-que-volco-y-dejo-siete-muertos-en-la-carretera-hermosillo-guaymas-sonora-20261224-0069.html"),
    ],
    authorName: DESK, authorRole: "México",
  },
  // ───────────── MEDIO ORIENTE (tarde) ─────────────
  {
    at: "2026-12-20T19:55:00Z", slug: "hezbola-mayor-protesta-beirut-disparos-cola-muertos-embajador-eu", kind: "noticia",
    title: "Hezbolá realiza en Beirut su mayor protesta contra el gobierno; disparos contra manifestantes dejan al menos un muerto",
    subtitle: "Naim Qassem exigió expulsar al embajador de EE. UU.; el ejército libanés detuvo al tirador en el barrio de Cola y las fuentes difieren sobre el número de víctimas.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["LBN", "USA", "ISR"], tags: ["Líbano", "Hezbolá", "Beirut", "Naim Qassem", "Nawaf Salam", "desarme"],
    summary: [
      "Decenas de miles de simpatizantes de Hezbolá se manifestaron el domingo en el centro de Beirut; una fuente de seguridad calculó más de 150 mil.",
      "El líder del grupo, Naim Qassem, pidió expulsar al embajador estadounidense Michel Issa por \"injerencia\" en asuntos internos.",
      "Tras la marcha, un hombre disparó contra manifestantes en el barrio de Cola; el ejército lo detuvo. Los reportes hablan de uno o dos muertos.",
    ],
    body: `[HECHO] Hezbolá llevó a cabo el domingo 20 de diciembre la mayor manifestación de su campaña contra el gobierno libanés, en el centro de Beirut, según France 24, PBS (AP) y Daily Sabah. Una fuente de seguridad citada por AFP calculó la asistencia en más de 150 mil personas. Las protestas, que llevan alrededor de 20 días, rechazan los planes del gobierno para desarmar al grupo, en el marco del alto el fuego con Israel negociado con apoyo de Estados Unidos.

[DECLARACIÓN: Naim Qassem, secretario general de Hezbolá] Pidió la expulsión del embajador de Estados Unidos en Líbano, Michel Issa, a quien acusó de "interferir en los asuntos internos del país", según France 24 y The Media Line.

[HECHO] Después de la concentración, un hombre abrió fuego contra un grupo de manifestantes que pasaba por el barrio de Cola, en Beirut. El ejército libanés informó que detuvo al tirador, de acuerdo con The Times of Israel, TRT World y The National. Su identidad y su motivo no se habían dado a conocer.

[HECHO] El primer ministro Nawaf Salam ordenó una investigación rápida y dijo que los responsables recibirán el castigo más severo, según su oficina, citada por The National y TRT World.

[EN DESARROLLO] Las fuentes no coinciden en el número de víctimas: AP reportó un muerto, mientras que The National, Daily Sabah y otros medios informaron de dos muertos —un hombre y una mujer que murió en el hospital— y al menos cinco heridos. Argus Global 360 no da una cifra única.

## Qué sigue

[ANÁLISIS] La calle se convirtió en el principal instrumento de presión de Hezbolá contra un gobierno que busca el monopolio estatal de las armas. Un tiroteo en una zona de mayoría suní, tras una marcha chiita, toca la fibra más sensible de Líbano: el riesgo de choques sectarios. La reacción del ejército y el resultado de la investigación serán clave para que la tensión no escale.`,
    context: "Tras la guerra de 2024 con Israel, el gobierno libanés se comprometió a desarmar a Hezbolá dentro de un marco respaldado por Estados Unidos; el grupo rechaza entregar sus armas.",
    whyItMatters: "Es la mayor movilización de Hezbolá contra el Estado libanés y llega con un muerto o más, en un país marcado por la guerra civil sectaria.",
    consequences: "Una escalada podría frenar el plan de desarme, tensar la relación de Beirut con Washington y reabrir frentes con Israel.",
    mexicoImpact: "México tiene una comunidad de origen libanés numerosa y sigue de cerca la estabilidad del país; cualquier escalada regional repercute en el precio del petróleo.",
    mapEvent: { lat: 33.8786, lng: 35.4925, kind: "tension", label: "Barrio de Cola, Beirut" },
    sources: [
      src("France 24 — Hezbollah stages largest ever anti-government protests as tens of thousands rally in Beirut", "https://www.france24.com/en/middle-east/20261220-hezbollah-steps-up-beirut-protests-with-rally-near-lebanese-pm-s-office"),
      src("PBS NewsHour (AP) — Hezbollah supporters stream into Beirut in biggest anti-government protest in weeks", "https://pbs.org/newshour/world/hezbollah-supporters-stream-into-beirut-in-biggest-anti-government-protest-in-weeks"),
      src("The National — Two killed in gunfire on Hezbollah supporters after mass Beirut rally", "https://www.thenationalnews.com/news/mena/2026/12/20/two-killed-as-gunmen-open-fire-on-hezbollah-supporters-after-mass-beirut-rally/"),
      src("The Times of Israel — At least 1 killed in shooting near Hezbollah rally in Beirut, shooter arrested", "https://www.timesofisrael.com/liveblog_entry/at-least-1-killed-in-shooting-near-hezbollah-rally-in-beirut-shooter-arrested"),
      src("TRT World — Lebanon arrests shooter who opened fire on Hezbollah supporters at Beirut rally", "https://www.trtworld.com/article/bcb38c334b8a"),
      src("Daily Sabah — 2 killed as Hezbollah stages massive anti-govt rally in Beirut", "https://www.dailysabah.com/world/mid-east/2-killed-as-hezbollah-stages-massive-anti-govt-rally-in-beirut"),
      src("The Media Line — Hezbollah Calls for US Ambassador's Removal During Mass Demonstration in Beirut", "https://themedialine.org/headlines/hezbollah-calls-for-us-ambassadors-removal-during-mass-demonstration-in-beirut/"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-20T19:56:00Z", eventDate: "2026-12-19T20:00:00Z", slug: "tel-aviv-protesta-violenta-contra-gobierno-eisenkot-29-policias-heridos", kind: "noticia",
    title: "Protesta contra el nuevo gobierno de Eisenkot se vuelve violenta en Tel Aviv: 29 policías heridos y más de 20 detenidos",
    subtitle: "Simpatizantes de Netanyahu bloquearon la autopista Ayalon; el exprimer ministro prometió oponerse al gobierno \"en las calles\", pero dijo rechazar la violencia.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["ISR"], tags: ["Israel", "Gadi Eisenkot", "Benjamin Netanyahu", "protestas", "Tel Aviv"],
    summary: [
      "La policía israelí informó que 29 agentes resultaron heridos y más de 20 personas fueron detenidas en una protesta el sábado 19 de diciembre en Tel Aviv.",
      "Los manifestantes, simpatizantes de Benjamin Netanyahu, protestaban contra el gobierno de Gadi Eisenkot, que asumió el 10 de diciembre.",
      "Netanyahu critica que el nuevo gobierno dependa de legisladores árabes; dijo no querer violencia.",
    ],
    body: `[HECHO] Una manifestación contra el nuevo gobierno israelí encabezado por Gadi Eisenkot terminó en enfrentamientos con la policía el sábado 19 de diciembre en Tel Aviv, según Euronews, The Japan Times, Dawn y Arab News. La concentración, de simpatizantes del exprimer ministro Benjamin Netanyahu, comenzó en la calle Kaplan y se extendió a la autopista Ayalon.

[DECLARACIÓN: Policía de Israel] "Hasta ahora, más de 20 alborotadores han sido detenidos y 29 policías han resultado heridos, con lesiones de diversa gravedad", señaló la corporación en un comunicado, citado por Euronews y Dawn. Las cifras provienen de la policía; no hay un conteo independiente.

[HECHO] De acuerdo con los reportes, manifestantes quemaron llantas y lanzaron piedras y pirotecnia contra los agentes, que usaron cañones de agua.

[DECLARACIÓN: Benjamin Netanyahu, exprimer ministro] Dijo que se opondrá al gobierno "en las calles y en todas partes", y cuestionó que Eisenkot dependa de diputados de la minoría árabe; también afirmó que no quiere violencia y que los ataques son inaceptables, según Arab News y The Japan Times.

## Contexto

[HECHO] Eisenkot juró como el 15.º primer ministro de Israel el 10 de diciembre, después de que la Knesset aprobó su gobierno por 58 votos contra 50, según The Times of Israel y Al Jazeera. Es un gobierno de minoría, que no alcanza los 61 escaños y que contó con el voto a favor del partido árabe Ra'am.

## Qué sigue

[ANÁLISIS] La debilidad aritmética del nuevo gobierno y la movilización de la base de Netanyahu anticipan meses de alta polarización. La forma en que el nuevo ministro de Seguridad Interior gestione las protestas, y si la violencia se repite, marcará la estabilidad de la coalición en sus primeras semanas.`,
    context: "Gadi Eisenkot, exjefe del Estado Mayor, sustituyó a Netanyahu tras las elecciones de 2026 con una coalición diversa y minoritaria.",
    whyItMatters: "La transición de poder en Israel, actor central de la guerra y la diplomacia en Medio Oriente, enfrenta su primera crisis de orden público.",
    consequences: "Más protestas podrían presionar a la frágil coalición y condicionar sus decisiones sobre Gaza, Líbano e Irán.",
    mexicoImpact: "La estabilidad política israelí influye en el riesgo geopolítico de la región, que a su vez mueve el precio del petróleo y los mercados de los que depende México.",
    mapEvent: { lat: 32.0731, lng: 34.7925, kind: "tension", label: "Calle Kaplan, Tel Aviv" },
    sources: [
      src("Euronews — At least 29 police officers injured as Israeli anti-government protests turn violent", "https://www.euronews.com/2026/12/20/at-least-29-police-officers-injured-as-israeli-anti-government-protests-turn-violent"),
      src("The Japan Times — At least 29 police injured at protests against new Israeli government", "https://www.japantimes.co.jp/news/2026/12/20/world/politics/protests-new-israeli-government/"),
      src("Dawn — 29 Israeli cops wounded as protests against new govt turn violent", "https://www.dawn.com/news/2052543/29-israeli-cops-wounded-as-protests-against-new-govt-turn-violent"),
      src("Arab News — Twenty-nine police wounded as protests against new Israeli govt turns violent", "https://www.arabnews.com/middle-east/twenty-nine-police-wounded-as-protests-against-new-israeli-govt-turns-violent-3017120"),
      src("The Times of Israel — Gadi Eisenkot sworn in as Israel's 15th prime minister, ousting Netanyahu", "https://www.timesofisrael.com/gadi-eisenkot-sworn-in-as-israels-15th-prime-minister-ending-netanyahu-era/"),
      src("Al Jazeera — Gadi Eisenkot becomes Israel's new prime minister, replacing Netanyahu", "https://www.aljazeera.com/news/2026/12/10/israels-gadi-eisenkot-wins-confidence-vote-ousting-netanyahu-as-pm"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-20T19:57:00Z", slug: "jordania-ejecuta-nueve-condenados-terrorismo-ataque-iglesia-karak", kind: "breve",
    title: "Jordania ejecuta a nueve condenados por terrorismo, tres de ellos por el ataque a una iglesia en Karak",
    subtitle: "Es la mayor ejecución en el país desde 2017; los tres hombres dispararon contra los asistentes a un funeral ortodoxo el 23 de octubre.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["JOR"], tags: ["Jordania", "pena de muerte", "terrorismo", "cristianos", "Karak"],
    summary: [
      "El gobierno jordano informó que nueve condenados por delitos de terrorismo fueron ahorcados al amanecer del domingo en la prisión de Sawaqa.",
      "Tres de ellos fueron sentenciados por el ataque del 23 de octubre contra un funeral en una iglesia ortodoxa griega de Hamoud, en Karak.",
      "Los otros seis fueron condenados en casos distintos.",
    ],
    body: `[HECHO] Jordania ejecutó en la horca a nueve personas condenadas por delitos de terrorismo al amanecer del domingo 20 de diciembre en la prisión de Sawaqa, según anunció el gobierno, de acuerdo con The National, ABC News (AP), The New Arab y L'Orient Today. Es la mayor ejecución colectiva en el país desde 2017.

[HECHO] Tres de los ejecutados —dos hermanos y su cuñado, según los reportes— fueron condenados por el ataque armado del 23 de octubre contra los asistentes a un funeral en la iglesia ortodoxa griega de San Jorge, en la localidad de Hamoud, gobernación de Karak. Los otros seis fueron sentenciados en casos distintos relacionados con terrorismo.

[EN DESARROLLO] Las fuentes no coinciden sobre el saldo del ataque a la iglesia: algunos medios hablan de nueve muertos y otros de diez, tras la muerte posterior de un herido. Argus Global 360 no da una cifra única.

## Contexto

[HECHO] Jordania había reanudado las ejecuciones en junio, con seis ahorcamientos que pusieron fin a una moratoria de nueve años y que fueron condenados por la Unión Europea, según L'Orient Today y The National. El ataque de Karak fue uno de los pocos episodios de violencia dirigidos contra la comunidad cristiana jordana.

[ANÁLISIS] Amán envía una señal de mano dura en un contexto regional volátil, pero las ejecuciones masivas suelen atraer críticas de organizaciones de derechos humanos, que han cuestionado el uso de la pena capital en el país.`,
    context: "Jordania, aliado clave de Estados Unidos, ha endurecido su política antiterrorista tras el ataque contra la iglesia en Karak.",
    whyItMatters: "Es la mayor ejecución en casi una década en un país considerado pilar de estabilidad en Medio Oriente.",
    consequences: "Puede generar presión diplomática de la UE y de organizaciones de derechos humanos sobre Amán.",
    mexicoImpact: "Impacto directo limitado; México se opone a la pena de muerte y suele respaldar en la ONU las resoluciones por su moratoria.",
    mapEvent: { lat: 31.1853, lng: 35.7048, kind: "evento", label: "Karak, Jordania" },
    sources: [
      src("The National — Jordan hangs nine including three convicted of church attack", "https://www.thenationalnews.com/news/mena/2026/12/20/jordan-hangs-nine-including-three-convicted-of-church-attack/"),
      src("ABC News (AP) — Jordan executes 3 convicted in church attack, and other Mideast news", "https://abcnews.com/International/wireStory/jordan-executes-3-convicted-church-attack-mideast-news-139070690"),
      src("The New Arab — Jordan executes perpetrators of deadly church attack", "https://www.newarab.com/news/jordan-executes-perpetrators-deadly-church-attack"),
      src("L'Orient Today — Jordan executes 9 people convicted of terrorism, including 3 linked to church attack", "https://today.lorientlejour.com/article/1558350/jordan-executes-9-people-convicted-of-terrorism-including-3-linked-to-church-attack.html"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  // ───────────── EUROPA / ÁFRICA ─────────────
  {
    at: "2026-12-20T19:58:00Z", eventDate: "2026-12-18T12:00:00Z", slug: "naufragio-lampedusa-19-muertos-nueve-ninos-libia", kind: "noticia",
    title: "Sube a 19 la cifra de muertos por el naufragio de una lancha migrante en Lampedusa; nueve eran niños",
    subtitle: "La embarcación neumática, que salió de Libia con unas 50 personas, chocó contra las rocas de la isla italiana; 32 personas fueron rescatadas.",
    category: "europa", regions: ["europa", "africa"], countries: ["ITA", "LBY"], tags: ["Italia", "Lampedusa", "migración", "Mediterráneo", "naufragio"],
    summary: [
      "Una lancha neumática con unas 50 personas que había salido de Libia chocó contra las rocas de Lampedusa el 18 de diciembre.",
      "La Guardia Costera italiana elevó a 19 los muertos, entre ellos nueve niños; 32 personas sobrevivieron.",
      "La primera ministra Giorgia Meloni expresó sus condolencias y pidió combatir el tráfico de personas.",
    ],
    body: `[HECHO] El número de muertos por el naufragio de una embarcación con migrantes frente a la isla italiana de Lampedusa subió a 19, entre ellos nueve niños, según Euronews, CBS News y AP (vía The Seattle Times). La lancha neumática, de unos ocho metros de largo, chocó contra las rocas cerca de la costa de la isla el jueves 18 de diciembre y se hundió.

[HECHO] Las primeras cifras hablaban de 14 y luego 15 muertos; el saldo aumentó conforme los rescatistas recuperaron más cuerpos en los días siguientes. Según la Guardia Costera italiana, 32 personas fueron rescatadas. Los migrantes habían zarpado de Libia y procedían de Etiopía, Ghana, Nigeria, Sudán y Somalia, de acuerdo con las mismas fuentes.

[EN DESARROLLO] Los sobrevivientes dijeron inicialmente que iban 49 personas a bordo, pero la suma de muertos y rescatados ya llega a 51, por lo que el número total de pasajeros podría revisarse. Las fuentes difieren sobre el día en que se recuperaron los últimos cuerpos.

[DECLARACIÓN: Giorgia Meloni, primera ministra de Italia] Expresó sus condolencias a las familias y dijo que la tragedia subraya la necesidad de combatir el tráfico de personas, según AP y CBS News.

[DECLARACIÓN: Rosario Valastro, presidente de la Cruz Roja Italiana] Calificó las muertes como "un precio intolerable pagado en la búsqueda de paz y seguridad", según AP y CBS News. Organizaciones de rescate humanitario criticaron la política migratoria del gobierno italiano.

## Por qué importa

[ANÁLISIS] El Mediterráneo central sigue siendo la ruta migratoria más letal hacia Europa. Cada naufragio reabre el debate entre los gobiernos que priorizan el control de salidas desde Libia y las organizaciones que piden más capacidad de búsqueda y rescate.`,
    context: "Lampedusa, más cerca de África que de la península italiana, es el principal punto de llegada de las embarcaciones que salen de Libia y Túnez.",
    whyItMatters: "La muerte de nueve niños convierte el naufragio en uno de los más graves del año en la ruta del Mediterráneo central.",
    consequences: "Presiona al gobierno de Meloni y a la UE en el debate sobre su política migratoria.",
    mexicoImpact: "México enfrenta dilemas similares como país de tránsito migratorio; las políticas de contención europeas suelen citarse en el debate sobre la frontera con EE. UU.",
    mapEvent: { lat: 35.5, lng: 12.6, kind: "evento", label: "Lampedusa, Italia" },
    sources: [
      src("Euronews — Death toll rises to 19 after migrant boat hits rocks off Italy's Lampedusa Island", "https://www.euronews.com/2026/12/19/death-toll-rises-to-19-after-migrant-boat-hits-rocks-off-italys-lampedusa-island"),
      src("CBS News — 19 migrants dead after boat sinks off Italian island", "https://www.cbsnews.com/news/migrants-dead-shipwreck-italy-lampedusa-island/"),
      src("The Seattle Times (AP) — Death toll in migrant shipwreck off Italy rises to 19, including 9 children", "https://www.seattletimes.com/nation-world/world/death-toll-in-migrant-shipwreck-off-italy-rises-to-19-including-9-children/"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-20T19:59:00Z", slug: "tedros-visita-kivu-norte-ebola-pide-treguas-mabalako", kind: "noticia",
    title: "El director de la OMS visita el este del Congo y pide treguas: en Mabalako los casos de ébola se duplicaron tras ataques rebeldes",
    subtitle: "Tedros Adhanom Ghebreyesus dijo que el brote está controlado donde no hay violencia, pero persiste en las zonas de conflicto. \"La mejor medicina es la paz\".",
    category: "africa", regions: ["africa"], countries: ["COD"], tags: ["ébola", "OMS", "Tedros", "República Democrática del Congo", "Kivu del Norte"],
    summary: [
      "Tedros visitó el sábado Bunia, en Ituri, y el domingo Mabalako, en Kivu del Norte, en su tercera visita al Congo desde que se declaró el brote en mayo.",
      "Según la OMS, en Mabalako los casos se duplicaron y las muertes se triplicaron tras dos ataques rebeldes que mataron a casi 100 civiles el mes pasado.",
      "Pidió a todas las partes pausas en los combates y corredores humanitarios.",
    ],
    body: `[HECHO] El director general de la Organización Mundial de la Salud (OMS), Tedros Adhanom Ghebreyesus, visitó el fin de semana el este de la República Democrática del Congo para pedir treguas que permitan contener el brote de ébola, según ABC News (AP), Euronews, The Washington Post y Al Jazeera. Es su tercera visita al país desde que se declaró el brote, en mayo.

[HECHO] El sábado 19, en Bunia (provincia de Ituri), pidió a todas las partes pausar los combates y abrir corredores humanitarios para que el personal de salud llegue a las comunidades afectadas. Dijo que el brote está bajo control en las zonas sin violencia, pero persiste en las de conflicto.

[HECHO] El domingo 20 visitó Mabalako, en Kivu del Norte, donde —según dijo— los casos de ébola se duplicaron y las muertes se triplicaron desde que dos ataques de rebeldes islamistas mataron el mes pasado a casi 100 civiles y desplazaron a unas 34 mil personas, de acuerdo con Euronews y The Washington Post. Entre los desplazados había cinco pacientes confirmados y alrededor de mil personas con alto riesgo de contagio, lo que complicó el rastreo de contactos.

[DECLARACIÓN: Tedros Adhanom Ghebreyesus, director general de la OMS] "La mejor medicina es la paz", dijo, según AP y Euronews.

## Contexto

[HECHO] Tedros ya había pedido al Consejo de Seguridad de la ONU una pausa de al menos seis meses en los combates en todas las provincias afectadas. El brote, el más mortífero en la historia del Congo, se ha extendido a ocho provincias y es emergencia de salud pública de importancia internacional.

## Qué sigue

[ANÁLISIS] La violencia armada se ha vuelto el principal obstáculo sanitario: sin acceso seguro, no hay vacunación ni rastreo. Una tregua humanitaria dependería de grupos rebeldes que no responden a Kinshasa, por lo que el riesgo de que el brote se prolongue en 2027 es alto.`,
    context: "El brote de ébola en el Congo, declarado en mayo de 2026, es emergencia sanitaria internacional y coincide con conflictos armados en el este del país.",
    whyItMatters: "Muestra cómo la guerra multiplica los contagios y frena la respuesta de salud en el brote más mortífero del Congo.",
    consequences: "Sin treguas, el brote podría seguir expandiéndose y elevar el riesgo de casos exportados a países vecinos.",
    mexicoImpact: "Riesgo directo bajo para México, pero las autoridades sanitarias mantienen vigilancia en puntos de entrada ante viajeros de zonas afectadas.",
    mapEvent: { lat: 0.4486, lng: 29.3, kind: "evento", label: "Mabalako, Kivu del Norte" },
    sources: [
      src("ABC News (AP) — WHO chief arrives in eastern Congo to push for truce as violence hampers Ebola response", "https://abcnews.com/Health/wireStory/chief-arrives-eastern-congo-push-truce-violence-hampers-139057658"),
      src("Euronews — WHO chief visits Ebola-stricken eastern Congo as he calls for humanitarian truces", "https://euronews.com/2026/12/20/who-chief-visits-ebola-stricken-eastern-congo-as-he-calls-for-humanitarian-truces"),
      src("The Washington Post — WHO chief visits eastern Congo as fighting disrupts efforts to contain Ebola", "https://www.washingtonpost.com/world/2026/12/20/congo-ebola-world-health-organization-kivu-tedros/5ab20f6a-fc93-11f1-80de-af242cb53285_story.html"),
      src("Al Jazeera — WHO chief urges end to conflict complicating Congo's bid to beat Ebola", "https://aljazeera.com/news/2026/12/18/who-chief-urges-end-to-conflict-complicating-congos-bid-to-beat-ebola"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  // ───────────── MÉXICO ─────────────
  {
    at: "2026-12-20T20:00:00Z", updatedAt: "2026-12-21T19:55:00Z", slug: "frente-frio-14-segunda-tormenta-invernal-lunes-21-diciembre-nieve", kind: "noticia",
    title: "El frente frío 14 entra el lunes y podría originar la segunda tormenta invernal: nieve, vientos fuertes y desplome de temperaturas antes de Navidad",
    subtitle: "El Servicio Meteorológico Nacional prevé un marcado descenso de temperatura desde el martes 22 en el norte y centro del país; las cifras de frío y viento varían entre medios.",
    category: "mexico", regions: ["mexico"], countries: ["MEX"], tags: ["clima", "frente frío 14", "tormenta invernal", "SMN", "nieve", "Navidad"],
    summary: [
      "El frente frío 14 ingresará por la frontera noroeste en las primeras horas del lunes 21 de diciembre, según el SMN.",
      "Al interactuar con una vaguada, podría originar la segunda tormenta invernal de la temporada, con nieve o aguanieve en zonas serranas.",
      "Desde el martes 22 se espera un fuerte descenso de temperaturas en el noroeste, norte, noreste y centro.",
    ],
    body: `**Actualización del lunes 21 de diciembre:**

[HECHO] El SMN prevé que el frente frío 14 dé origen este lunes a la segunda tormenta invernal de la temporada sobre el noroeste, al combinarse con una vaguada y las corrientes en chorro, según N+, La Silla Rota y PorEsto. El martes 22 el frente avanzará sobre el norte del país mientras la tormenta sigue afectando el noroeste, de acuerdo con N+.

[HECHO] Para la madrugada del martes se pronostican mínimas de −10 a −5 °C en zonas montañosas de Chihuahua y Durango, según PorEsto y Ahora Noticias, que citan al SMN. Es un pronóstico, no una medición.

**Nota original del domingo 20:**

[HECHO] El frente frío 14 entrará por la frontera noroeste de México en las primeras horas del lunes 21 de diciembre y, al interactuar con una vaguada en niveles medios y altos de la atmósfera, podría dar origen a la segunda tormenta invernal de la temporada, según el pronóstico del Servicio Meteorológico Nacional (SMN) recogido por Infobae, UnoTV, El Heraldo de México y Radio Fórmula.

[HECHO] El sistema avanzaría hacia el este el martes 22, con mayor probabilidad de lluvias en entidades del norte, y a partir de la madrugada de ese día se registraría un marcado descenso de temperatura en el noroeste, norte, noreste y centro del país. El miércoles 23 una masa de aire polar reforzaría el enfriamiento en el norte, que el jueves 24 se extendería hacia el centro, de acuerdo con las mismas fuentes.

[HECHO] Se prevé caída de nieve o aguanieve en zonas serranas del norte y lluvias fuertes en el noroeste. Este domingo 20, un río atmosférico ya provoca lluvias en el occidente del país, según El Financiero y Ámbito.

[EN DESARROLLO] Las cifras extremas difieren entre medios: algunos hablan de temperaturas inferiores a −15 °C y otros de hasta −20 °C en zonas altas entre lunes y jueves; para el viento se mencionan rachas de 90 y de hasta 100 km/h. Al tratarse de un pronóstico, Argus Global 360 no da un valor único y recomienda seguir los avisos oficiales del SMN y de Protección Civil.

## Qué hacer

[ANÁLISIS] El frío coincide con los traslados por las fiestas de fin de año. Las nevadas en sierras de Chihuahua, Durango y Coahuila suelen provocar cierres carreteros, y las heladas elevan el riesgo de intoxicaciones por calentadores en espacios cerrados. Conviene revisar el estado de las carreteras antes de viajar y abrigar a niños y adultos mayores.

## Contexto

[HECHO] El frente frío 13, que llegó el viernes 19 de diciembre junto con un río atmosférico, ya trajo lluvias y posibilidad de nieve en seis estados del norte del país.`,
    context: "La temporada invernal 2026-2027 avanza con frentes fríos frecuentes; la primera tormenta invernal ya trajo nevadas al norte de México.",
    whyItMatters: "La ola de frío llega en plena temporada de viajes navideños y puede afectar carreteras, vuelos y la salud de la población vulnerable.",
    consequences: "Posibles cierres de tramos carreteros en el norte, suspensión de actividades en zonas serranas y aumento de enfermedades respiratorias.",
    mexicoImpact: "Afecta directamente a los estados del norte y centro; el frío intenso también puede dañar cultivos y elevar el consumo de gas LP y gas natural.",
    mapEvent: { lat: 28.6, lng: -106.1, kind: "evento", label: "Norte de México" },
    sources: [
      src("N+ — Hoy Entra el Frente Frío 14 a México: Dará Origen a la Segunda Tormenta Invernal", "https://www.nmas.com.mx/clima/entra-frente-frio-14-2026-mexico-dara-origen-segunda-tormenta-invernal-y-caida-de-nieve/"),
      src("La Silla Rota — Frente frío 14: segunda tormenta invernal, nieve y heladas", "https://lasillarota.com/nacion/2026/12/21/frente-frio-14-segunda-tormenta-invernal-nieve-y-heladas-542589.html"),
      src("PorEsto — Segunda tormenta invernal y frente frío 14 traerán nieve, lluvias y temperaturas de hasta -10 grados", "https://www.poresto.com/mexico/2026/12/21/segunda-tormenta-invernal-frente-frio-traeran-nieve-lluvias-temperaturas-grados-mexico.html"),
      src("Ahora Noticias — Segunda tormenta invernal se formará este lunes en México", "https://ahoranoticias.com.mx/nacional/segunda-tormenta-invernal-se-formara-este-lunes-en-mexico-preven-temperaturas-de-hasta-10-grados/"),
      src("Infobae — Frente Frío 14 se aproxima a México: prevén nieve y temperaturas de hasta -15 grados en estos estados", "https://www.infobae.com/mexico/2026/12/20/frente-frio-14-se-aproxima-a-mexico-preven-nieve-y-temperaturas-de-hasta-15-grados-en-estos-estados/"),
      src("UnoTV — Frente frío 14 y segunda tormenta invernal: pronóstico de lluvias, nieve y frío en México", "https://www.unotv.com/clima/preparate-frente-frio-14-y-segunda-tormenta-invernal-llegarian-con-lluvias-intensas-y-temperaturas-bajo-cero/"),
      src("El Heraldo de México — Segunda tormenta invernal llegaría a México este lunes 21 de diciembre", "https://heraldodemexico.com.mx/nacional/2026/12/19/segunda-tormenta-invernal-llegaria-a-mexico-este-lunes-21-de-diciembre-caera-nieve-y-habra-tolvaneras-de-90-kmh-2934735.html"),
      src("Radio Fórmula — Segunda tormenta invernal se adelanta con nevadas y heladas de hasta -20° C de lunes a jueves", "https://www.radioformula.com.mx/nacional/segunda-tormenta-invernal-se-adelanta-con-nevadas-y-heladas-de-hasta--20-c-de-lunes-a-jueves-20261219-0050.html"),
      src("El Financiero — Clima en México hoy domingo 20 de diciembre: lluvias fuertes por frente frío 14", "https://www.elfinanciero.com.mx/nacional/2026/12/20/clima-en-mexico-hoy-domingo-20-de-diciembre-lluvias-fuertes-por-frente-frio-14/"),
      src("Ámbito — SMN anuncia que río atmosférico provoca tormentas y vientos de 70 km/h en al menos 5 estados hoy, domingo 20 de diciembre 2026", "https://www.ambito.com/mexico/informacion-general/smn-anuncia-que-rio-atmosferico-provoca-tormentas-y-vientos-70-kmh-al-menos-5-estados-hoy-domingo-20-diciembre-2026-n6357443"),
    ],
    authorName: DESK, authorRole: "México",
  },
  {
    at: "2026-12-21T01:56:00Z", slug: "iran-explosion-safadasht-especialista-tecnologico-asesinato-teheran", kind: "noticia",
    title: "Irán reporta la muerte de un «especialista tecnológico» y su chofer en una explosión al oeste de Teherán; medios locales hablan de asesinato selectivo",
    subtitle: "La agencia Tasnim atribuyó al ataque una «dimensión de seguridad»; los primeros reportes hablaban de un tanque de gas y nadie se ha atribuido la autoría.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["IRN"], tags: ["Irán", "Teherán", "asesinato selectivo", "Israel", "seguridad"],
    summary: [
      "Un especialista de una empresa tecnológica iraní y su chofer murieron el domingo 20 de diciembre en una explosión en Safadasht, al oeste de Teherán.",
      "Medios estatales iraníes calificaron el hecho de asesinato selectivo; reportes iniciales lo atribuían a la rotura de un tanque de gas natural.",
      "Las autoridades no han identificado oficialmente a las víctimas ni nadie ha reivindicado el ataque.",
    ],
    body: `[HECHO] Un «especialista tecnológico» iraní y su chofer murieron la mañana del domingo 20 de diciembre en una explosión que alcanzó su vehículo en la zona de Safadasht, al oeste de Teherán, según medios estatales de Irán citados por UPI, The Times of Israel e i24NEWS.

[HECHO] La agencia Tasnim afirmó que el hecho tenía una «dimensión de seguridad» y lo describió como un asesinato. De acuerdo con los reportes, una camioneta estalló hacia las 8:30 de la mañana, hora local, en la ruta que usaba un experto de alto nivel de una empresa «basada en el conocimiento», como Irán denomina a sus firmas de tecnología. La investigación sigue abierta.

[HECHO] Las versiones iniciales no coincidieron: los primeros reportes de la agencia Fars atribuyeron la explosión a la rotura de un tanque de gas natural comprimido, y después la misma agencia habló de un «asesinato selectivo» en el que habrían participado dos vehículos, según las fuentes citadas. Nadie se ha atribuido la autoría.

[EN DESARROLLO] Las autoridades iraníes no han dado a conocer oficialmente la identidad de las víctimas. Algunos medios internacionales publicaron un nombre citando fuentes propias, pero Argus Global 360 no lo reproduce porque no lo encontró confirmado en dos fuentes independientes. Tampoco hay constancia de que el fallecido trabajara en el programa nuclear iraní.

## Contexto

[HECHO] Teherán ha acusado en el pasado a Israel de asesinar a científicos y expertos vinculados con su programa nuclear dentro del territorio iraní. El nuevo hecho ocurre en medio de la guerra que Estados Unidos e Israel libran contra Irán desde febrero de 2026, con un alto el fuego frágil y el estrecho de Ormuz bajo presión.

[ANÁLISIS] Si se confirma como un ataque dirigido, el caso apuntaría a que la campaña contra la base tecnológica iraní continúa por medios encubiertos pese a la pausa en los bombardeos. Una eventual represalia de Teherán podría volver a tensar el tráfico marítimo en el Golfo.`,
    context: "Irán y la alianza de Estados Unidos e Israel mantienen un conflicto abierto desde febrero de 2026; Teherán acusa desde hace años a Israel de asesinatos selectivos de expertos.",
    whyItMatters: "Un asesinato selectivo dentro de Irán puede desencadenar represalias y debilitar el alto el fuego vigente.",
    consequences: "Posible endurecimiento de la postura iraní, nuevos incidentes en Ormuz y más volatilidad en el precio del petróleo.",
    mexicoImpact: "Cualquier escalada en el Golfo presiona el precio del crudo y de las gasolinas importadas, con efecto en la inflación y en los subsidios a combustibles en México.",
    mapEvent: { lat: 35.68, lng: 51.03, kind: "conflicto", label: "Safadasht, al oeste de Teherán" },
    sources: [
      src("UPI — Iran says 'technological specialist' killed in alleged targeted blast", "https://www.upi.com/Top_News/World-News/2026/12/20/iran-assassination-car-explosion/1471797800870/"),
      src("The Times of Israel — Iranian 'technological specialist' killed in allegedly targeted car blast near Tehran", "https://www.timesofisrael.com/iranian-technological-specialist-killed-in-allegedly-targeted-car-blast-near-tehran/"),
      src("i24NEWS — Expert reportedly tied to Iranian nuclear tech firm and his driver killed in car bombing near Tehran", "https://www.i24news.tv/en/news/middle-east/iran-eastern-states/artc-expert-reportedly-tied-to-iranian-nuclear-tech-firm-and-his-driver-killed-in-car-bombing-near-tehran"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-21T01:57:00Z", eventDate: "2026-12-19T12:00:00Z", slug: "bangladesh-choques-seguidores-hasina-gopalganj-madaripur-muertos", kind: "noticia",
    title: "Choques entre fuerzas de seguridad y seguidores de Sheikh Hasina dejan muertos en Bangladesh ante su anunciado regreso",
    subtitle: "AP contó siete muertos y Reuters seis en Gopalganj y Madaripur; la Liga Awami habla de una docena. Las cifras no coinciden.",
    category: "china-asia-pacifico", regions: ["china-asia-pacifico"], countries: ["BGD"], tags: ["Bangladesh", "Sheikh Hasina", "Liga Awami", "protestas", "Asia del Sur"],
    summary: [
      "Seguidores de la ex primera ministra Sheikh Hasina chocaron el sábado 19 con fuerzas de seguridad en Gopalganj y Madaripur, en el centro de Bangladesh.",
      "AP reportó al menos siete muertos y 61 heridos; Reuters, seis muertos y más de 50 heridos; la Liga Awami asegura que fueron alrededor de una docena.",
      "Los manifestantes bloquearon carreteras en apoyo al regreso de Hasina desde su exilio en la India.",
    ],
    body: `[HECHO] Simpatizantes de la ex primera ministra de Bangladesh Sheikh Hasina se enfrentaron el sábado 19 de diciembre con fuerzas de seguridad en el distrito de Gopalganj, su tierra natal, y en el vecino Madaripur, en el centro del país, según Associated Press, Reuters y Al Jazeera. Los manifestantes bloquearon carreteras en apoyo a su anunciado regreso desde la India, donde vive en el exilio.

[HECHO] Las cifras de víctimas no coinciden. AP reportó al menos siete muertos y 61 heridos, muchos con heridas de bala; Reuters, citando a médicos y policías, contó seis muertos y más de 50 heridos. La Liga Awami, el partido de Hasina, sostiene que murieron alrededor de una docena de personas y difundió una lista de nombres. Argus Global 360 no da una cifra única.

[HECHO] Según Al Jazeera, la violencia relacionada con el anunciado regreso de Hasina, que ella hizo público en noviembre, ha dejado cerca de 20 muertos. La exmandataria fue condenada a muerte en ausencia por un tribunal de su país, sentencia que rechaza.

## Contexto

[HECHO] Hasina gobernó Bangladesh durante 15 años hasta agosto de 2024, cuando un levantamiento encabezado por estudiantes la obligó a huir a la India. Desde entonces su partido ha sido marginado de la vida política y sus seguidores mantienen protestas periódicas, sobre todo en Gopalganj, considerado su bastión.

## Qué sigue

[ANÁLISIS] El regreso de Hasina, de concretarse, sería el mayor desafío para las autoridades de Daca desde su caída: el gobierno tendría que decidir entre detenerla para que cumpla su condena o negociar, con el riesgo de nuevas protestas violentas en ambos casos. La tensión también afecta la relación con la India, que le ha dado refugio.`,
    context: "Sheikh Hasina fue derrocada en agosto de 2024 y huyó a la India; en noviembre de 2026 anunció su intención de volver a Bangladesh.",
    whyItMatters: "Bangladesh es el segundo exportador mundial de ropa y su estabilidad pesa en las cadenas de suministro textiles y en el equilibrio de Asia del Sur.",
    consequences: "Riesgo de más enfrentamientos, bloqueos carreteros y tensión diplomática entre Daca y Nueva Delhi.",
    mexicoImpact: "Impacto directo limitado; la inestabilidad en Bangladesh puede alterar el suministro y los precios de prendas importadas y abrir espacio a la maquila textil mexicana.",
    mapEvent: { lat: 23.0050, lng: 89.8266, kind: "tension", label: "Gopalganj, Bangladesh" },
    sources: [
      src("AP vía U.S. News — Scores Hurt and 7 Killed as Bangladesh Security Forces Clash With Supporters of Ex-Leader Hasina", "https://www.usnews.com/news/world/articles/2026-12-19/5-killed-scores-hurt-after-bangladesh-security-forces-clash-with-supporters-of-ex-leader-hasina"),
      src("Reuters vía U.S. News — Six Killed in Bangladesh as Supporters of Former PM Hasina Clash With Security Forces", "https://www.usnews.com/news/world/articles/2026-12-19/five-people-killed-scores-hurt-in-bangladesh-clashes-ap-reports"),
      src("Al Jazeera — Seven killed as Hasina's supporters clash with Bangladeshi security forces", "https://www.aljazeera.com/news/2026/12/19/seven-killed-as-hasinas-supporters-clash-with-bangladeshi-security-forces"),
      src("Nikkei Asia — 7 killed as Bangladesh security forces clash with Hasina's supporters", "https://asia.nikkei.com/politics/7-killed-as-bangladesh-security-forces-clash-with-hasina-s-supporters"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-21T01:58:00Z", slug: "ecuador-lluvias-el-nino-san-vicente-manabi-19-muertos", kind: "noticia",
    title: "Sube a 19 la cifra de muertos por las lluvias de El Niño en San Vicente, en la costa de Ecuador",
    subtitle: "Los rescatistas hallaron más cuerpos entre el lodo en Manabí; a nivel nacional, las lluvias suman al menos 74 muertos desde agosto, según el organismo de gestión de riesgos.",
    category: "america-latina", regions: ["america-latina"], countries: ["ECU"], tags: ["Ecuador", "El Niño", "lluvias", "Manabí", "deslaves", "clima"],
    summary: [
      "Las autoridades elevaron este domingo 20 a 19 el número de muertos en San Vicente, provincia de Manabí, tras inundaciones repentinas y deslaves.",
      "El sábado la cifra era de nueve; los rescatistas siguen buscando desaparecidos entre los escombros.",
      "Las lluvias asociadas a El Niño suman al menos 74 muertos en Ecuador desde agosto, según la autoridad nacional de riesgos citada por AP.",
    ],
    body: `[HECHO] La cifra de muertos por las lluvias torrenciales en San Vicente, localidad costera de la provincia ecuatoriana de Manabí, subió este domingo 20 de diciembre a 19, según Associated Press y la agencia de noticias citada por Infobae. Los rescatistas encontraron más cuerpos entre el lodo y los escombros que dejó una crecida repentina el viernes 19.

[HECHO] Según AP, el sábado el saldo era de nueve muertos en el pueblo; en la cercana ciudad portuaria de Manta se reportaron otras tres muertes. Alrededor de 250 familias de San Vicente permanecen en albergues, de acuerdo con la prefectura provincial citada por la misma agencia.

[EN DESARROLLO] El número de desaparecidos no está claro: Infobae señala que las autoridades no lo han precisado, mientras que balances anteriores hablaban de 14 o 17 personas buscadas. AP recoge además que el prefecto de Manabí mencionó al menos 27 muertos en San Vicente, cifra que no coincide con la oficial de 19.

[HECHO] A nivel nacional, la Secretaría de Gestión de Riesgos registra al menos 74 muertes asociadas a las lluvias de El Niño desde agosto, más de 80 heridos y unas 142 mil personas afectadas, según AP. El gobierno de Ecuador declaró una emergencia nacional de 90 días el 13 de diciembre, de acuerdo con reportes previos de Infobae.

## Contexto

[HECHO] El fenómeno de El Niño calienta las aguas del Pacífico frente a Sudamérica y suele traer lluvias extremas a la costa de Ecuador y el norte de Perú. La Unión Europea anunció una ayuda de alrededor de 1.2 millones de euros, según AP.

[ANÁLISIS] El pico de lluvias en la costa ecuatoriana suele llegar entre enero y marzo, por lo que la emergencia podría prolongarse. Para la región, El Niño también implica sequías en otras zonas, incluido el sur de México.`,
    context: "Ecuador enfrenta desde agosto de 2026 una temporada de lluvias intensificada por El Niño, con decenas de muertos y más de cien mil afectados.",
    whyItMatters: "La tragedia muestra la vulnerabilidad de la costa del Pacífico latinoamericano ante El Niño, que también altera el clima en México.",
    consequences: "Más búsquedas y evacuaciones, daños a cultivos de exportación como banano y camarón, y presión sobre las finanzas públicas de Ecuador.",
    mexicoImpact: "El mismo episodio de El Niño suele traer menos lluvias al sur y centro de México en invierno y primavera, lo que puede agravar la sequía y afectar cosechas.",
    mapEvent: { lat: -0.6, lng: -80.41, kind: "evento", label: "San Vicente, Manabí, Ecuador" },
    sources: [
      src("AP vía CP24 — The death toll in a coastal town in Ecuador battered by El Niño rains rises to 19", "https://www.cp24.com/news/world/2026/12/20/the-death-toll-in-a-coastal-town-in-ecuador-battered-by-el-nino-rains-rises-to-19/"),
      src("Infobae — Aumentan a 19 los muertos por las fuertes lluvias en el centro de la costa de Ecuador", "https://www.infobae.com/america/agencias/2026/12/20/aumentan-a-19-los-muertos-por-las-fuertes-lluvias-en-el-centro-de-la-costa-de-ecuador/"),
      src("Infobae — Ascendieron a 12 los muertos por las fuertes lluvias de El Niño en la costa de Ecuador", "https://www.infobae.com/america/america-latina/2026/12/19/ascendieron-a-12-los-muertos-por-las-fuertes-lluvias-de-el-nino-en-la-costa-de-ecuador/"),
      src("El Universo — Manabí suma 11 fallecidos y continúa la búsqueda de 17 desaparecidos en San Vicente", "https://www.eluniverso.com/comunidad/ecuador/manabi-suma-11-fallecidos-y-continua-la-busqueda-de-17-desaparecidos-en-san-vicente-nota/"),
    ],
    authorName: DESK, authorRole: "América Latina",
  },
  {
    at: "2026-12-21T01:59:00Z", slug: "vence-plazo-aguinaldo-20-diciembre-como-reclamar-profedet", kind: "explicador",
    title: "Venció el plazo del aguinaldo: qué dice la ley y cómo reclamarlo si tu patrón no te lo pagó",
    subtitle: "La Ley Federal del Trabajo obliga a pagar al menos 15 días de salario antes del 20 de diciembre; quien no lo recibió o lo recibió incompleto tiene un año para reclamar ante la Profedet.",
    category: "economia", regions: ["mexico"], countries: ["MEX"], tags: ["aguinaldo", "Ley Federal del Trabajo", "Profedet", "derechos laborales", "finanzas personales"],
    summary: [
      "El 20 de diciembre fue la fecha límite legal para que los patrones pagaran el aguinaldo.",
      "El mínimo es el equivalente a 15 días de salario, o la parte proporcional para quien no trabajó el año completo.",
      "Quien no lo recibió o lo recibió incompleto puede pedir asesoría gratuita a la Profedet y tiene un año para reclamar.",
    ],
    body: `[HECHO] El domingo 20 de diciembre venció el plazo que fija la Ley Federal del Trabajo (LFT) para que los patrones paguen el aguinaldo a sus trabajadores, según UnoTV, El Imparcial y Emprendedor, que recogen las disposiciones de la ley y las orientaciones de la Procuraduría Federal de la Defensa del Trabajo (Profedet).

## Qué dice la ley

[HECHO] El artículo 87 de la LFT establece que los trabajadores tienen derecho a un aguinaldo anual equivalente a por lo menos 15 días de salario, que debe pagarse antes del 20 de diciembre. Quienes no hayan laborado el año completo tienen derecho a la parte proporcional al tiempo trabajado, sin importar si siguen o no en la empresa. Es una prestación obligatoria para todo trabajador con relación laboral subordinada, incluidos los eventuales.

## Qué hacer si no te pagaron

[HECHO] Si el aguinaldo no se pagó o se pagó incompleto, el trabajador puede exigir el pago completo o la diferencia. La Profedet ofrece orientación, conciliación y, cuando corresponde, representación jurídica gratuita ante los tribunales laborales, de acuerdo con las fuentes consultadas. El plazo para reclamar es de un año contado a partir del 20 de diciembre.

[HECHO] Los patrones que incumplen se exponen a multas previstas en el artículo 1002 de la LFT, según UnoTV y Emprendedor.

[ANÁLISIS] Antes de iniciar un reclamo conviene reunir recibos de nómina, el contrato o cualquier prueba de la relación laboral y del salario. Los datos de contacto de la Profedet cambian con el tiempo; lo más seguro es consultarlos en su página oficial en gob.mx y desconfiar de intermediarios que cobren por un trámite que es gratuito.

## Contexto

[HECHO] El aguinaldo es una de las prestaciones más importantes para el consumo de fin de año en México: llega en plena temporada navideña y suele destinarse a regalos, pago de deudas y gastos de enero.`,
    context: "El aguinaldo es una prestación obligatoria establecida en el artículo 87 de la Ley Federal del Trabajo, con fecha límite de pago el 20 de diciembre.",
    whyItMatters: "Millones de trabajadores dependen del aguinaldo para cerrar el año y afrontar la llamada «cuesta de enero».",
    consequences: "Los patrones que no pagaron pueden enfrentar reclamos ante la Profedet y los tribunales laborales, además de multas.",
    mexicoImpact: "Afecta directamente a los trabajadores formales del país; el pago del aguinaldo impulsa el consumo de diciembre y la recaudación por ventas.",
    sources: [
      src("UnoTV — Se acaba plazo para el aguinaldo: qué pasa si no te depositan antes del 20 de diciembre", "https://www.unotv.com/negocios/se-acaba-plazo-para-el-aguinaldo-que-pasa-si-no-te-depositan-antes-del-20-de-diciembre/"),
      src("El Imparcial — Qué debo hacer si mi jefe no me paga el aguinaldo completo antes del 20 de diciembre", "https://www.elimparcial.com/dinero/2026/10/19/que-debo-hacer-si-mi-jefe-no-me-paga-el-aguinaldo-completo-antes-del-20-de-diciembre-y-cuanto-tiempo-tengo-para-reclamar-la-asesoria-gratuita-ante-la-profedet/"),
      src("Emprendedor — Aguinaldo 2026: qué hacer si no pagan completo, multas a patrones y empresas", "https://emprendedor.com/aguinaldo-2026-que-hacer-si-no-pagan-completo-multas-patrones-empresas-ley-trabajo-profedet/"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
];

export default day;
