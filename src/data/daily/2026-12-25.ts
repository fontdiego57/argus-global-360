import { DESK, INVEST, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  {
    at: "2026-12-25T12:55:00Z", slug: "leon-xiv-urbi-et-orbi-navidad-2026-despertar-conciencias-ia-ninos-guerras", kind: "noticia", featured: true,
    title: "León XIV pide un «despertar de las conciencias» en Navidad ante las guerras y la inteligencia artificial",
    subtitle: "En su mensaje «Urbi et Orbi», el papa habló de los niños de Ucrania, Gaza y Sudán y del aumento de la violencia en las ciudades.",
    category: "europa", regions: ["europa", "medio-oriente", "africa"], countries: ["VAT", "UKR", "SDN"], tags: ["León XIV", "Vaticano", "Urbi et Orbi", "Navidad", "inteligencia artificial", "Gaza", "Sudán"],
    summary: [
      "El papa nombró esta vez conflictos concretos, algo que evitó en la misa de Nochebuena.",
      "Dedicó parte de la homilía de la mañana a los retos de la inteligencia artificial.",
      "También lamentó la violencia urbana y un modelo social guiado por el egoísmo.",
    ],
    body: `[HECHO] El papa León XIV pidió este viernes 25 de diciembre un «despertar de las conciencias» en su mensaje de Navidad, pronunciado desde el balcón de la Basílica de San Pedro, según El Español y COPE. Es la segunda bendición «Urbi et Orbi» navideña de su pontificado.

## Los niños de la guerra

[DECLARACIÓN: León XIV] El pontífice lamentó «la oscuridad y el frío» que padecen los niños en Ucrania, Gaza y Sudán, según La Nación y WTOP (AP).

[HECHO] También denunció que en los conflictos del mundo se cometen violaciones del derecho internacional, según Reuters y CNN. No señaló a un responsable concreto, de acuerdo con Reuters.

[HECHO] El mensaje recordó además a los niños a los que se ha negado el derecho a nacer, según Diario Libre y WTOP (AP).

## La inteligencia artificial

[HECHO] En la misa de la mañana, el papa se refirió a los desafíos que plantea la inteligencia artificial, que considera cada vez más complejos y urgentes, según AP y National Catholic Reporter. Reuters y CNN también destacan ese llamado a «despertar» ante la tecnología.

[ANÁLISIS] Conviene distinguir los dos momentos. La advertencia sobre la inteligencia artificial está sobre todo en la homilía; la referencia a las guerras, en el mensaje del mediodía. Lo que las une es una misma idea: la técnica y el poder avanzan más rápido que la responsabilidad de quienes los usan.

## La violencia cotidiana

[HECHO] León XIV lamentó el aumento de la violencia en muchas ciudades, también entre jóvenes, y un modelo social guiado por el egoísmo, según Infobae (EFE) y Diario Libre.

[ANÁLISIS] El cambio de tono frente a la víspera es claro. El jueves habló de paz sin mencionar países; este viernes puso nombres. Es el reparto habitual entre la homilía de Nochebuena, de carácter religioso, y el mensaje del día 25, que el Vaticano reserva para la actualidad.

## Qué sigue

[ANÁLISIS] El mensaje no obliga a ningún gobierno. Su efecto puede medirse pronto en Ucrania, donde la primera tregua navideña vence este mismo viernes y no hay acuerdo para prolongarla.`,
    context: "«Urbi et Orbi» significa «a la ciudad y al mundo». Es la bendición solemne que el papa imparte en Navidad y en Pascua.",
    whyItMatters: "Es el discurso papal de mayor alcance del año junto con el de Pascua y fija las prioridades diplomáticas de la Santa Sede.",
    consequences: "Refuerza el papel del Vaticano en el debate sobre reglas para la inteligencia artificial y en los llamados a proteger a civiles.",
    mexicoImpact: "La referencia a la violencia urbana y juvenil resuena en México, uno de los países con más católicos del mundo.",
    mapEvent: { lat: 41.9022, lng: 12.4539, kind: "evento", label: "Plaza de San Pedro, Ciudad del Vaticano" },
    sources: [
      src("El Español — León XIV pide un «despertar de las conciencias» en Navidad", "https://www.elespanol.com/mundo/europa/20261225/leon-xiv-pide-despertar-conciencias-navidad-sufrimiento-ninos-ucrania-gaza-sudan/1003744507391_0.html"),
      src("COPE — León XIV llama a despertar las conciencias en Navidad", "https://www.cope.es/religion/hoy-en-dia/vaticano/noticias/leon-xiv-llama-despertar-conciencias-navidad-sufrimiento-ninos-guerras-perdida-humanidad-20261225_3500124.html"),
      src("La Nación — El dramático pedido de León XIV en Navidad", "https://www.lanacion.com.ar/el-mundo/el-dramatico-pedido-de-leon-xiv-en-navidad-recuperemos-la-conciencia-de-lo-que-significa-ser-humanos-nid25122026/"),
      src("WTOP (AP) — Pope Leo XIV laments suffering of children in Ukraine, Gaza and Sudan", "https://wtop.com/world/2026/12/pope-leo-xiv-highlights-challenges-of-ai-in-christmas-appeal-for-human-dignity/"),
      src("U.S. News (Reuters) — Pope Leo Issues Christmas 'Wake-Up' Call Over AI and Global Wars", "https://www.usnews.com/news/world/articles/2026-12-25/pope-leo-sounds-alarm-about-ai-in-christmas-sermon"),
      src("KEYT (CNN) — Pope Leo's Christmas message: 'Wake-up call' needed on AI", "https://keyt.com/news/national-world/cnn-world/2026/12/25/pope-leos-christmas-message-wake-up-call-needed-on-ai/"),
      src("National Catholic Reporter — Pope Leo issues Christmas Day 'wake-up call' for humanity amid AI advancements", "https://www.ncronline.org/pope-leo-issues-christmas-day-wake-call-humanity-amid-ai-advancements"),
      src("Infobae (EFE) — León XIV alerta en el Urbi et Orbi del aumento de la violencia entre jóvenes y el egoísmo", "https://www.infobae.com/america/agencias/2026/12/25/leon-xiv-alerta-en-el-urbi-et-orbi-del-aumento-de-la-violencia-entre-jovenes-y-el-egoismo/"),
      src("Diario Libre — León XIV alerta sobre la violencia juvenil y el egoísmo", "https://www.diariolibre.com/mundo/europa/2026/12/25/leon-xiv-alerta-sobre-la-violencia-juvenil-y-el-egoismo/3758421"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-25T12:55:00Z", slug: "finlandia-derriba-misil-crucero-ruso-kh-101-stubb-pyhajarvi", kind: "noticia",
    title: "Finlandia cree que el objeto que derribó el miércoles era un misil de crucero ruso con explosivos",
    subtitle: "El presidente Alexander Stubb lo identifica como un Kh-101, pero dice que no hay indicios de un ataque deliberado.",
    category: "defensa", regions: ["europa", "rusia-ucrania"], countries: ["FIN", "RUS"], tags: ["Finlandia", "Rusia", "OTAN", "misil", "Kh-101", "Stubb"],
    summary: [
      "El objeto cruzó desde Rusia y estuvo unos 35 minutos en el espacio aéreo finlandés.",
      "Un caza F/A-18 lo derribó sobre una zona poco poblada; no hubo heridos.",
      "La investigación sigue abierta y Moscú no había respondido a Helsinki.",
    ],
    body: `[HECHO] El presidente de Finlandia, Alexander Stubb, dijo este viernes 25 de diciembre que el objeto derribado el miércoles por la fuerza aérea de su país era, con alta probabilidad, un misil de crucero ruso cargado con explosivos. Lo informan Yle, NBC News y ABC News (AP).

[HECHO] Stubb lo identificó como un Kh-101, un arma que se lanza desde el aire y que Rusia ha usado contra ciudades y redes eléctricas de Ucrania, según Yle y NBC News.

## Sin señales de un ataque deliberado

[DECLARACIÓN: Alexander Stubb] El mandatario afirmó que no hay motivos para pensar que el misil iba dirigido contra Finlandia y que el país no enfrenta una amenaza militar directa, según NBC News y El Español.

[EN DESARROLLO] La identificación es la evaluación del presidente. La investigación continúa y las autoridades no han explicado por qué el misil terminó en territorio finlandés.

## Cómo ocurrió

[HECHO] El objeto cruzó la frontera oriental la mañana del miércoles 23 y fue derribado unos 35 minutos después por un caza F/A-18, según Helsinki Times y Hype Aero. Cayó en la zona de Pyhäjärvi, en el centro-norte del país. No se reportaron heridos.

[HECHO] La cercanía de un depósito de explosivos de las fuerzas armadas influyó en la decisión de disparar, según LB.ua y Helsinki Times. No se ha establecido que el depósito fuera el objetivo, según este último.

## Las reacciones

[HECHO] El secretario general de la OTAN, Mark Rutte, expresó su respaldo a Finlandia y habló de reforzar la defensa del flanco oriental, según LBC y Demócrata.

[HECHO] La guardia fronteriza finlandesa pidió información a su contraparte rusa y no había recibido respuesta, según Helsinki Times y Demócrata.

[ANÁLISIS] El dato más delicado es el tiempo. Un arma con explosivos recorrió durante más de media hora el cielo de un país de la OTAN antes de ser derribada. Eso puede mostrar prudencia, porque se buscó una zona despoblada, pero también plantea dudas sobre la vigilancia de una frontera de más de 1,300 kilómetros.

## Qué sigue

[ANÁLISIS] Los restos deberán confirmar el modelo y la ruta. Si se concluye que fue un desvío, el caso quedará como un accidente grave de la guerra. Si aparecen indicios de otra cosa, la OTAN tendría que decidir una respuesta.`,
    context: "Finlandia entró en la OTAN en abril de 2023, tras la invasión rusa de Ucrania. El derribo ocurrió el mismo día de un ataque ruso de gran escala contra ciudades ucranianas, horas antes de la tregua navideña.",
    whyItMatters: "Muestra que la guerra puede alcanzar por error a un país de la alianza atlántica.",
    consequences: "Es previsible más vigilancia aérea en el norte de Europa y nuevas exigencias de explicación a Moscú.",
    mexicoImpact: "No hay un efecto directo. Un choque entre Rusia y la OTAN, sin embargo, movería de inmediato los precios de la energía y los mercados.",
    mapEvent: { lat: 63.68, lng: 25.98, kind: "conflicto", label: "Pyhäjärvi, Finlandia (ubicación aproximada)" }, eventDate: "2026-12-23T09:55:00Z",
    sources: [
      src("Yle — Stubb: Object shot down by Finland «highly likely» a Russian cruise missile", "https://yle.fi/a/74-20264001"),
      src("NBC News — Object shot down over Finland was likely a Russian cruise missile, president says", "https://www.nbcnews.com/world/europe/object-shot-finland-was-likely-russian-cruise-missile-president-says-rcna616394"),
      src("ABC News (AP) — Finnish president says downed object was likely a Russian cruise missile", "https://abcnews.com/International/wireStory/finnish-president-downed-object-russian-cruise-missile-139178340"),
      src("Helsinki Times — Missile shot down over Finland was most likely Russian, no evidence of deliberate attack", "https://www.helsinkitimes.com/finland/finland-news/domestic/29640-stubb-missile-shot-down-over-finland-was-most-likely-russian-no-evidence-of-deliberate-attack.html"),
      src("El Español — Finlandia derriba un misil de crucero «muy probablemente» ruso", "https://elespanol.com/mundo/europa/20261225/finlandia-derriba-misil-crucero-probablemente-ruso-descarta-ahora-ataque-deliberado/1003744507409_0.html"),
      src("LB.ua — Stubb Says Object Shot Down Over Finland Was Probably a Russian Missile", "https://en.lb.ua/news/2026/12/25/56126_stubb_says_object_shot_down_over.html"),
      src("LBC — Nato to strengthen defences after Finland airspace violation", "https://www.lbc.co.uk/article/nato-strengthen-defences-finland-airspace-violation-5Hjdptd_2/"),
      src("Demócrata — Finlandia investiga la incursión de un misil Kh-101", "https://www.democrata.es/internacional/finlandia-apunta-a-un-misil-de-crucero-ruso-kh-101-en-la-incursion-aerea-de-diciembre/"),
      src("Hype Aero — Finland's 2 F/A-18s shoot down object after 35 minutes in its airspace", "https://hype.aero/cluster/finlands-2-fa-18s-shoot-down-object-after-35-minutes-in-its-airspace/3e5a92a7-fb2f-4da1-9e31-6a5d8e98c2a7/"),
    ],
    developing: true, authorName: DESK, authorRole: "Defensa",
  },
  {
    at: "2026-12-25T12:55:00Z", eventDate: "2026-12-24T20:00:00Z", slug: "trump-decidira-proximas-semanas-accion-militar-cuba-nbc-diaz-canel", kind: "noticia",
    title: "Trump dice que en las próximas semanas decidirá si hay una acción militar contra Cuba",
    subtitle: "El presidente habló con NBC News en Nochebuena y no dio una fecha. Díaz-Canel pidió reforzar la preparación defensiva.",
    category: "geopolitica", regions: ["america-latina", "estados-unidos-canada", "mexico"], countries: ["USA", "CUB", "MEX"], tags: ["Cuba", "Trump", "Díaz-Canel", "Marco Rubio", "Guantánamo", "NBC News"],
    summary: [
      "No hay una orden de ataque: Trump habla de revisar el tema en semanas.",
      "Asesores cercanos piden cautela, según The Wall Street Journal.",
      "La Habana advierte que una agresión sería «un infierno».",
    ],
    body: `[HECHO] El presidente Donald Trump dijo que su gobierno resolverá en las próximas semanas si es necesaria una acción militar contra Cuba. Lo declaró el jueves 24 de diciembre en una llamada con NBC News, según The Hill, WLRN y The Korea Times.

[DECLARACIÓN: Donald Trump] El mandatario señaló que Cuba está todavía «un poco temprano en la agenda», según The Hill y Türkiye Today. Sobre si una intervención haría caer al gobierno de La Habana, respondió que «nadie sabe», según Unitel (AFP) y The Hill.

[EN DESARROLLO] El plazo no es firme. Unos medios traducen la frase como «las próximas dos semanas» y otros como «las próximas semanas». Argus Global 360 no da una fecha.

## Dudas dentro de la Casa Blanca

[HECHO] The Wall Street Journal informó que Trump pidió opciones sobre Cuba y que varios asesores recomiendan cautela. El secretario de Estado, Marco Rubio, tendría reservas ante una operación sin un objetivo claro ni un plan de salida. La información la recogen Yahoo News, CiberCuba y WORLD.

[ANÁLISIS] Es una versión basada en fuentes del diario, no un anuncio oficial. Aun así, encaja con lo que Trump dijo el martes a Politico: que no había una situación inmediata que exigiera usar la fuerza.

## La respuesta de La Habana

[DECLARACIÓN: Miguel Díaz-Canel] El presidente cubano pidió mantener la vigilancia y la preparación para la defensa, y advirtió que quien ataque la isla encontrará «un infierno», según Semana y WLRN.

## El factor político

[HECHO] Los demócratas asumirán el control del Congreso en enero, según The Hill y La Nación. El senador Jack Reed sostiene que no hay una amenaza inminente desde Cuba, según Türkiye Today y WLRN.

[ANÁLISIS] Ese calendario importa. Un Congreso opositor puede exigir explicaciones y tratar de limitar una operación. La indefinición, mientras tanto, también funciona como presión: obliga a Cuba a mantenerse en alerta sin que Washington asuma ningún costo.

## Qué sigue

[ANÁLISIS] Habrá que observar los movimientos de tropas en Guantánamo, lo que haga el nuevo Congreso y si se abre un canal de negociación. Por ahora hay amenazas y maniobras, no una decisión.`,
    context: "Estados Unidos confirmó el 22 de diciembre ejercicios militares cerca de la base de Guantánamo, tras meses de presión sobre el gobierno cubano.",
    whyItMatters: "Una operación contra Cuba sería una crisis mayor en el Caribe, a poca distancia de México.",
    consequences: "La tensión puede afectar vuelos, rutas marítimas, migración y las relaciones de Washington con América Latina.",
    mexicoImpact: "La presidenta Claudia Sheinbaum ya rechazó una intervención militar en la isla. Una escalada complicaría la relación con Washington en plena negociación comercial.",
    mapEvent: { lat: 23.1136, lng: -82.3666, kind: "evento", label: "La Habana, Cuba" },
    sources: [
      src("The Hill — Trump says US will 'figure out' potential military action in Cuba in next few weeks", "https://thehill.com/homenews/administration/6301679-trump-reviews-cuba-military-action/"),
      src("WLRN — President Trump says he will review Cuba military action within weeks", "https://www.wlrn.org/americas/2026-12-24/president-trump-tells-nbc-news-he-will-review-cuba-military-action-within-weeks"),
      src("The Korea Times — Trump says weighing whether Cuba military action necessary", "https://www.koreatimes.co.kr/world/20261225/trump-says-weighing-whether-cuba-military-action-necessary-nbc"),
      src("Türkiye Today — US to decide on Cuba military action in coming weeks, Trump says", "https://www.turkiyetoday.com/world/us-to-decide-on-cuba-military-action-in-coming-weeks-trump-says-3235202"),
      src("Unitel (AFP) — Trump decidirá en «las próximas dos semanas» si ordena acción militar en Cuba", "https://unitel.bo/noticias/agencias/trump-decidira-en-las-proximas-dos-semanas-si-ordena-accion-militar-en-cuba-AC25725140"),
      src("La Nación — Trump fija un plazo para decidir si lanza un ataque militar contra Cuba", "https://www.lanacion.com.ar/estados-unidos/trump-fija-un-plazo-para-decidir-si-lanza-un-ataque-militar-contra-cuba-nid25122026/"),
      src("Yahoo News — Trump Mulls Military Action In Cuba, While Advisers Express Reservations: WSJ", "https://www.yahoo.com/news/politics/articles/trump-mulls-military-action-cuba-045055621.html"),
      src("CiberCuba — The Wall Street Journal revela qué preocupa a Marco Rubio", "https://cibercuba.com/noticias/2026-12-24-u1-e208933-s27061-nid349086-wall-street-journal-revela-preocupa-marco-rubio"),
      src("WORLD — Friday morning news: December 25, 2026", "https://wng.org/podcasts/friday-morning-news-december-25-2026-1798152307"),
      src("Semana — «Va a entrar en un verdadero infierno»: la advertencia de Miguel Díaz-Canel", "https://www.semana.com/mundo/articulo/va-a-entrar-en-un-verdadero-infierno-miguel-diaz-canel-hizo-advertencia-a-donald-trump/202648/"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-25T12:55:00Z", eventDate: "2026-12-24T12:00:00Z", slug: "mazatlan-nochebuena-balean-autobus-omnibus-de-mexico-asesinan-mujer-marina", kind: "noticia",
    title: "Mazatlán: balean un autobús que iba de la CDMX a Los Mochis y asesinan a una mujer en Nochebuena",
    subtitle: "Los pasajeros resultaron ilesos. La Marina reforzó la vigilancia por tierra y aire en el puerto.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Mazatlán", "Sinaloa", "autobús", "Marina", "carretera México 15", "violencia"],
    summary: [
      "El autobús de Ómnibus de México recibió disparos en la carretera México 15.",
      "Una mujer fue asesinada en la colonia Valle del Ejido y un expolicía resultó herido.",
      "No se ha informado de detenidos ni de un móvil.",
    ],
    body: `[HECHO] Hombres armados dispararon el jueves 24 de diciembre contra un autobús de Ómnibus de México en la carretera México 15, a la altura de Infonavit Playas, en Mazatlán, Sinaloa. Lo reportan Línea Directa, Proyecto Puente y Radio Fórmula.

[HECHO] La unidad viajaba de la Ciudad de México a Los Mochis. Los impactos quedaron en la carrocería y no hubo pasajeros heridos, según N+ y Línea Directa.

## Los otros ataques del día

[HECHO] Una mujer fue asesinada a balazos en la colonia Valle del Ejido, al norte del puerto, según Línea Directa y El Imparcial.

[HECHO] Un exagente de la policía municipal también fue atacado y recibió atención médica, según TV Azteca y Radio Fórmula.

[EN DESARROLLO] Las notas no coinciden en algunos detalles. Ciertos titulares hablan de un conductor herido, pero los reportes sobre el autobús señalan que nadie resultó lesionado a bordo. Tampoco está confirmado que los ataques estén relacionados entre sí.

## La respuesta

[HECHO] La Marina reforzó la seguridad en Mazatlán con patrullajes por tierra y vigilancia aérea, según Ovaciones y TV Azteca.

[HECHO] En los reportes consultados no se mencionan detenidos ni una explicación oficial del ataque al autobús.

[ANÁLISIS] Disparar contra un autobús de línea en una de las carreteras principales del Pacífico afecta a personas que no tienen relación alguna con el conflicto. Aunque nadie haya resultado herido, el mensaje de riesgo alcanza a miles de viajeros en la semana de mayor movimiento del año.

## Por qué ocurre en Sinaloa

[ANÁLISIS] El estado vive desde septiembre de 2024 una disputa entre facciones del Cártel de Sinaloa. Ninguna autoridad ha vinculado estos hechos de forma pública con esa pugna, así que por ahora solo puede señalarse como contexto y no como causa.

## Qué sigue

[ANÁLISIS] La Fiscalía de Sinaloa debe aclarar si el autobús era el objetivo o quedó en medio de otra agresión. De esa respuesta depende saber si las líneas de pasajeros necesitan medidas especiales en la ruta. Quienes viajen por la zona deben consultar a su línea y los avisos de la Guardia Nacional.`,
    context: "La carretera México 15 conecta el centro del país con Sinaloa, Sonora y la frontera norte. Mazatlán es uno de los principales destinos de playa en vacaciones de invierno.",
    whyItMatters: "La violencia tocó al transporte de pasajeros en plena temporada alta.",
    consequences: "Puede haber más operativos en la carretera y un golpe a la imagen turística del puerto.",
    mexicoImpact: "Afecta a viajeros de la Ciudad de México y del noroeste, y a una economía local que depende del turismo.",
    mapEvent: { lat: 23.2494, lng: -106.4111, kind: "evento", label: "Mazatlán, Sinaloa" },
    sources: [
      src("Línea Directa — Balean autobús de pasajeros por la carretera México 15 en Mazatlán", "https://lineadirectaportal.com/policiaca/balean-autobus-de-pasajeros-por-la-carretera-mexico-15-en-mazatlan-2026-12-24__1755286"),
      src("Proyecto Puente — Balean autobús de Ómnibus de México con pasajeros a bordo en carretera de Mazatlán", "https://proyectopuente.com.mx/2026/12/24/balean-autobus-de-omnibus-de-mexico-con-pasajeros-a-bordo-en-carretera-de-mazatlan"),
      src("N+ — Atacan a balazos autobús de pasajeros en Mazatlán; no hay heridos", "https://www.nmas.com.mx/sinaloa/seguridad/foro-tv-atacan-a-balazos-autobus-de-pasajeros-en-carretera-internacional-de-mazatlan-no-hay-heridos-video/"),
      src("Radio Fórmula — Nochebuena violenta en Sinaloa: el recuento del 24 de diciembre", "https://www.radioformula.com.mx/nacional/nochebuena-violenta-en-sinaloa-operativo-asesinatos-y-un-autobus-baleado-el-recuento-del-24-de-diciembre-20261224-0068.html"),
      src("El Imparcial — Mazatlán espera la Navidad en medio de ataques armados", "https://www.elimparcial.com/mexico/2026/12/24/mazatlan-espera-la-navidad-enmedio-de-ataques-armados-este-24-de-diciembre/"),
      src("Línea Directa — Asesinan a balazos a una mujer en la colonia Valle del Ejido", "https://lineadirectaportal.com/policiaca/gabriela-es-asesinada-a-balazos-por-un-motociclista-en-la-colonia-valle-del-ejido-en-mazatlan-2026-12-24__1755397"),
      src("TV Azteca — Rafaguean autobús de pasajeros, atacan a ex policía y Marina despliega operativo", "https://www.tvazteca.com/aztecanoticias/terror-en-sinaloa-durante-nochebuena-rafaguean-autobus-de-pasajeros-atacan-a-ex-policia-y-marina-despliega-intenso-operativo-por-tierra-y-aire/"),
      src("Ovaciones — Marina refuerza seguridad en Mazatlán tras ataques armados", "https://ovaciones.com/noticias/nacional/que-esta-pasando-en-mazatlan-marina-refuerza-seguridad-tras-ataques-armados/1018813"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2026-12-25T12:55:00Z", slug: "nikkei-cae-0-61-inflacion-tokio-3-1-chips-navidad-2026", kind: "noticia",
    title: "El Nikkei cae 0.61% por los chips y la inflación de Tokio sube a 3.1%, su mayor nivel desde junio de 2025",
    subtitle: "Japón fue de los pocos mercados abiertos en Navidad. El dato de precios quedó por debajo de lo esperado.",
    category: "trading", regions: ["china-asia-pacifico"], countries: ["JPN", "USA"], tags: ["Nikkei", "Japón", "inflación", "Banco de Japón", "semiconductores", "yen"],
    summary: [
      "El índice cerró en 60,245.04 puntos, con pocas operaciones.",
      "Advantest y Tokyo Electron fueron los valores que más restaron.",
      "El Banco de Japón subió su tasa a 1.5% la semana pasada y mantiene el sesgo al alza.",
    ],
    body: `[HECHO] El índice Nikkei 225 de Tokio cerró este viernes 25 de diciembre en 60,245.04 puntos, con una baja de 370.35 puntos o 0.61%, según Xinhua y QNC News. El Topix, más amplio, también bajó, según Xinhua y Matrix News.

## El peso de los semiconductores

[HECHO] Los fabricantes de equipo para chips encabezaron las pérdidas. Advantest y Tokyo Electron fueron los que más restaron al índice, según QNC News y Business Recorder.

[HECHO] El detonante fue el anuncio de Donald Trump de que firmará la ley que endurece la exportación de chips avanzados a China, según Xinhua y The Nation. Los inversionistas temen además represalias de Pekín, según Xinhua y Matrix News.

[ANÁLISIS] Las empresas japonesas no venden los procesadores que restringe Washington, pero sí las máquinas para fabricarlos y probarlos. Si el comercio de chips entre las dos potencias se reduce, sus pedidos pueden resentirse.

## La inflación de Tokio

[HECHO] La inflación subyacente de la capital japonesa, que excluye alimentos frescos, subió a 3.1% anual en diciembre desde 2.9% en noviembre. El consenso esperaba 3.2%. Es la primera lectura superior a 3% desde junio de 2025, según InvestingLive y The Private Banker.

[HECHO] Sin alimentos frescos ni energía, el indicador fue de 2.6%, según InvestingLive y FX Broker Trust.

[HECHO] El Banco de Japón elevó su tasa a 1.5% el 18 de diciembre. Su gobernador, Kazuo Ueda, dijo el jueves que seguirá subiéndola si la economía y los precios evolucionan como prevé, según InvestingLive y BusinessToday.

[ANÁLISIS] El dato de Tokio se publica antes que el nacional y sirve de anticipo. No obliga a otra alza inmediata, porque quedó por debajo de lo previsto, pero mantiene abierta la puerta para los primeros meses de 2027.

## Poca liquidez

[HECHO] La sesión tuvo poco volumen por la Navidad, con muchos mercados cerrados, según Xinhua y QNC News. Con menos operaciones, los movimientos pueden exagerarse.

## Qué sigue

[ANÁLISIS] Lo próximo a vigilar es la firma de la ley en Washington, la respuesta china y la reapertura de los mercados occidentales tras el feriado.

${INVEST}`,
    context: "El Banco de Japón ha subido su tasa tres veces en 2026, después de décadas de tasas cercanas a cero.",
    whyItMatters: "Tasas más altas en Japón pueden atraer de vuelta capital que hoy está invertido en otros países.",
    consequences: "Un yen más fuerte o nuevas alzas podrían encarecer operaciones financiadas en esa moneda y mover a los mercados emergentes.",
    mexicoImpact: "El peso es una de las monedas usadas en operaciones financiadas en yenes. Cambios bruscos en Japón suelen sentirse en el tipo de cambio mexicano.",
    mapEvent: { lat: 35.6828, lng: 139.7784, kind: "evento", label: "Bolsa de Tokio, Japón" },
    sources: [
      src("Xinhua — Tokyo stocks end lower on renewed concerns over U.S. chip curbs", "https://english.news.cn/20261225/f5e3ea7e22b340fabcebd9ae4fadffce/c.html"),
      src("QNC News — Nikkei 225 Falls 0.61 Per Cent To 60,245.04 As Chip Stocks Slide", "https://qncnews.com/2026/12/25/nikkei-225-falls-0-61-per-cent-to-60245-04-as-chip-stocks-slide-in-thin-christmas-day-trading/"),
      src("Matrix News — Tokyo stocks fall as tighter US chip export controls loom", "https://web.matrixnews.in/news/6mjlbbbw24v74/tokyo-stocks-fall-as-tighter-us-chip-export-controls-loom"),
      src("Business Recorder — Archivo de mercados, 25 de diciembre de 2026", "https://www.brecorder.com/markets/stocks/2026-12-25"),
      src("The Nation — Global markets pause for Christmas as Asian equities slip on US chip controls", "https://www.nation.com.pk/25-Dec-2026/global-markets-pause-christmas-asian-equities-slip-us-chip-controls"),
      src("InvestingLive — Tokyo core inflation tops 3% in December but falls just short of forecast", "https://investinglive.com/central-banks/tokyo-core-inflation-tops-3-in-december-but-falls-just-short-of-forecast/"),
      src("The Private Banker — Tokyo Core Inflation Hits 3.1% in December", "https://leprivatebanker.com/2026/12/25/tokyo-core-inflation-hits-3-1-in-december-the-first-reading-above-3-since-june-2025-but-misses-the-3-2-forecast/"),
      src("BusinessToday — Tokyo Core Inflation Accelerates To 3.1%, Keeping BOJ Rate Hike In View", "https://www.businesstoday.com.my/2026/12/25/tokyo-core-inflation-accelerates-to-3-1-keeping-boj-rate-hike-in-view/"),
      src("FX Broker Trust — Tokyo Core Inflation Tops 3% but Falls Short of Forecasts", "https://www.fxbrokertrust.com/insights/tokyo-core-inflation-tops-3-but-falls-short-of-forecasts"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-25T12:55:00Z", eventDate: "2026-12-24T10:00:00Z", slug: "pakistan-atentado-suicida-funeral-khyber-bara-27-muertos-ttp-niega", kind: "noticia",
    title: "Atentado suicida en un funeral deja al menos 27 muertos en el noroeste de Pakistán",
    subtitle: "La policía acusa al Talibán paquistaní, que lo niega. Islamabad apunta a suelo afgano.",
    category: "geopolitica", regions: ["china-asia-pacifico"], countries: ["PAK", "AFG"], tags: ["Pakistán", "Khyber", "TTP", "atentado", "Afganistán", "terrorismo"],
    summary: [
      "La explosión ocurrió durante los rezos fúnebres en una aldea del distrito de Khyber.",
      "Las cifras de heridos van de 37 a más de 50.",
      "Nadie se ha atribuido el ataque.",
    ],
    body: `[HECHO] Un atacante suicida mató al menos a 27 personas durante un funeral en Qambar Khel, en la zona de Bara, distrito de Khyber, en el noroeste de Pakistán. Ocurrió el jueves 24 de diciembre, según Al Jazeera, Dawn y The Express Tribune.

[EN DESARROLLO] El número de heridos no está claro. Dawn habla de 37 y UPI de 52. Los primeros reportes daban entre 13 y 22 muertos antes de que el gobierno provincial elevara la cifra a 27.

## Quién está detrás

[HECHO] Ningún grupo se atribuyó el atentado, según Al Jazeera y Nacionale. La policía provincial responsabilizó al Talibán paquistaní, conocido como TTP, y a otros grupos armados, según Al Jazeera y The Express Tribune.

[DECLARACIÓN: Talibán paquistaní (TTP)] La organización negó cualquier participación, según Al Jazeera y UPI.

[DECLARACIÓN: Attaullah Tarar, ministro de Información] El funcionario afirmó que los primeros hallazgos vinculan el ataque con suelo afgano, según The Express Tribune y Dawn. No se han presentado pruebas públicas en los reportes consultados.

## La condena oficial

[HECHO] El presidente Asif Ali Zardari calificó el atentado de acto cobarde e inhumano, según Al Jazeera y Kyiv Post.

## Un día después de los bombardeos

[HECHO] El atentado llegó un día después de que Pakistán bombardeara la provincia afgana de Paktika, donde la ONU confirmó al menos ocho civiles muertos, según Al Jazeera y Amu TV.

[ANÁLISIS] La cercanía de las fechas no demuestra una relación entre los dos hechos. Sí explica por qué la acusación contra Kabul es tan delicada: puede servir para justificar nuevos ataques aéreos antes de que termine la investigación.

[ANÁLISIS] La negativa del TTP tampoco cierra el caso. En la región operan varios grupos armados y facciones que actúan por su cuenta, y es frecuente que los ataques contra civiles no sean reivindicados.

## Qué sigue

[ANÁLISIS] Hay que vigilar tres cosas: si aumenta la cifra de víctimas, si aparece una reivindicación y si Pakistán responde con otro bombardeo al otro lado de la frontera.`,
    context: "Khyber es un distrito fronterizo con Afganistán. El TTP es una organización distinta del gobierno talibán afgano, aunque cercana en ideología.",
    whyItMatters: "Pakistán, un país con armas nucleares, enfrenta a la vez violencia interna y un conflicto abierto con Afganistán.",
    consequences: "El ataque eleva el riesgo de más bombardeos y de cierres en los cruces fronterizos.",
    mexicoImpact: "No tiene un efecto directo en México. Importa como parte de una frontera cada vez más inestable en el sur de Asia.",
    mapEvent: { lat: 33.92, lng: 71.46, kind: "conflicto", label: "Bara, distrito de Khyber (ubicación aproximada)" },
    sources: [
      src("Al Jazeera — Bomb kills at least 27 people at funeral ceremony in northwestern Pakistan", "https://www.aljazeera.com/news/2026/12/24/bomb-kills-at-least-10-people-at-funeral-ceremony-in-northwestern-pakistan"),
      src("Dawn — At least 27 killed, 37 injured in suicide attack during funeral prayers in KP's Khyber", "https://www.dawn.com/news/2053455/at-least-27-killed-37-injured-in-suicide-attack-during-funeral-prayers-in-kps-khyber"),
      src("The Express Tribune — At least 27 killed in suicide attack during funeral prayer in Khyber", "https://tribune.com.pk/story/2647202/12-killed-several-injured-in-explosion-during-funeral-prayer-in-khyber-dpo"),
      src("The Express Tribune — Tarar says initial findings link Khyber suicide attack to Afghan soil", "https://tribune.com.pk/story/2647274/tarar-says-initial-findings-link-khyber-suicide-attack-to-afghanistan"),
      src("NewsBreak (UPI) — At least 27 killed, dozens hurt in Pakistan in suicide bombing of funeral", "https://www.newsbreak.com/upi-news-510013/5089307026036-at-least-27-killed-dozens-hurt-in-pakistan-in-suicide-bombing-of-funeral"),
      src("Kyiv Post — At Least 27 Killed in Suicide Attack During Funeral Prayers", "https://www.kyivpost.com/post/93886"),
      src("Nacionale — Who was behind the Pakistan funeral bombing?", "https://www.nacionale.com/en/articles/who-was-behind-pakistan-funeral-bombing-khyber-bara-suicide-attack-27-killed"),
      src("Amu TV — UNAMA says 8 civilians killed in Pakistan airstrike in Afghanistan", "https://amu.tv/259423/"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
];

export default day;
