import { DESK, INVEST, photo, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  {
    at: "2026-12-26T12:56:00Z", updatedAt: "2026-12-27T01:56:00Z", eventDate: "2026-12-25T23:00:00Z", slug: "brasil-incendio-asilo-porto-belo-santa-catarina-14-muertos-navidad", kind: "noticia", featured: true,
    title: "Un incendio en una residencia de ancianos deja al menos 14 muertos en Porto Belo, Brasil, la noche de Navidad",
    subtitle: "La alcaldía habló primero de 17 fallecidos; los bomberos confirman 14. Todavía no se conoce la causa.",
    category: "america-latina", regions: ["america-latina"], countries: ["BRA"], tags: ["Brasil", "Porto Belo", "Santa Catarina", "incendio", "adultos mayores", "Navidad"],
    summary: [
      "El fuego consumió la casa de reposo Lírio do Campo la noche del viernes 25.",
      "Entre siete y ocho personas recibieron atención médica, según la fuente.",
      "El estado y el municipio decretaron luto oficial.",
    ],
    body: `[HECHO] Al menos 14 personas murieron la noche del viernes 25 de diciembre en el incendio de una residencia de adultos mayores en Porto Belo, en el estado brasileño de Santa Catarina, según ND Mais, Metrópoles e Infobae.

[HECHO] El inmueble es la casa de reposo Lírio do Campo, un establecimiento privado que no atendía a pacientes de la red pública, según la alcaldía citada por medios brasileños.

## Por qué cambian las cifras

[EN DESARROLLO] El balance pasó por tres versiones. La alcaldía informó al principio de 17 muertos; los bomberos confirmaron después 13 y más tarde elevaron la cuenta a 14, que es el dato más reciente en los reportes consultados. El número de heridos tampoco coincide: Infobae habla de siete y El Conurbano de ocho.

## Qué se sabe del fuego

[HECHO] Las llamas comenzaron en la parte delantera del edificio, lo que dificultó la salida, de acuerdo con reportes de la prensa brasileña que citan a los bomberos. Muchos residentes tenían problemas para moverse.

[HECHO] La causa no está determinada. Las autoridades de Santa Catarina anunciaron un peritaje, según El Tiempo y NSC Total.

[HECHO] Los bomberos terminaron las labores durante la madrugada del sábado, según Brasil 247. El gobernador Jorginho Mello decretó luto oficial en el estado y el municipio hizo lo mismo por siete días, según ND Mais.

[ANÁLISIS] En una residencia de este tipo el tiempo para escapar es mucho menor que en una vivienda común. Si el fuego bloquea la entrada principal y no hay otra salida accesible, el personal del turno de noche tiene que mover uno por uno a residentes que no caminan. Por eso la investigación no debería limitarse a cómo empezó el incendio: también importan las salidas, las alarmas y cuántos trabajadores había.

## Qué sigue

[HECHO] Actualización del sábado 26 por la tarde: la alcaldía afirmó que la casa de reposo tenía sus permisos en regla, según Jornal Razão y Nova Era News.

[EN DESARROLLO] La identificación de los cuerpos avanza, pero los conteos difieren: unos reportes hablan de seis víctimas identificadas y otros de ocho. También varía el número de sobrevivientes. La causa del fuego sigue sin determinarse.

[HECHO] Actualización del sábado 26 por la noche: los peritos estudian si los cilindros de oxígeno que usaban algunos residentes aceleraron el fuego, según ND Mais y Plantão Brasil. Es una hipótesis; no se ha determinado cómo empezó.

[ANÁLISIS] El peritaje y la identificación de los cuerpos marcarán los próximos días. De ahí saldrá si hay responsabilidades de los dueños o fallas en la supervisión pública.`,
    context: "Porto Belo es un municipio turístico del litoral norte de Santa Catarina, en el sur de Brasil.",
    whyItMatters: "Es una de las peores tragedias de esta Navidad en América Latina y afectó a personas que dependían de otros para ponerse a salvo.",
    consequences: "Puede derivar en procesos judiciales y en revisiones a residencias privadas de la región.",
    mexicoImpact: "No hay reportes de víctimas mexicanas. El caso sirve de advertencia para las familias en México: conviene preguntar por salidas de emergencia, detectores de humo y personal nocturno al elegir un asilo.",
    mapEvent: { lat: -27.1578, lng: -48.5531, kind: "evento", label: "Porto Belo, Santa Catarina (Brasil)" },
    sources: [
      src("ND Mais — Sobe para 14 o número de mortos em incêndio em lar de idosos em Porto Belo", "https://ndmais.com.br/seguranca/sobe-para-14-o-numero-de-mortos-em-ince%CC%82ndio-em-lar-de-idosos-em-porto-belo-na-noite-de-natal/"),
      src("Metrópoles — Incêndio em lar de idosos deixa 14 mortos em Porto Belo, litoral de SC", "https://www.metropoles.com/brasil/incendio-em-lar-de-idosos-deixa-13-mortos-em-porto-belo-litoral-de-sc"),
      src("Infobae — Tragedia en Brasil: al menos 14 muertos y siete heridos tras un incendio en una residencia de ancianos", "https://www.infobae.com/america/america-latina/2026/12/26/tragedia-en-brasil-al-menos-14-muertos-y-siete-heridos-tras-un-incendio-en-una-residencia-de-ancianos/"),
      src("NSC Total — O que se sabe sobre incêndio em lar de idosos que deixou 14 mortos em Porto Belo", "https://www.nsctotal.com.br/seguranca/o-que-se-sabe-sobre-incendio-em-lar-de-idosos-que-deixou-14-mortos-em-porto-belo"),
      src("El Tiempo — Incendio en residencia de ancianos en el sur de Brasil deja al menos 13 muertos", "https://www.eltiempo.com/mundo/latinoamerica/incendio-en-residencia-de-ancianos-en-el-sur-de-brasil-deja-al-menos-13-muertos-y-siete-personas-heridas-autoridades-investigan-las-causas-3611965"),
      src("El Conurbano — Incendio en residencia de ancianos en Brasil deja al menos 14 muertos y ocho heridos", "https://elconurbano.com.ar/al-menos-14-muertos-y-ocho-heridos-en-el-incendio-de-una-residencia-de-ancianos-en-el-sur-de-brasil/90838/"),
      src("ND Mais — Jorginho Mello decreta luto oficial em Santa Catarina após incêndio em lar de idosos", "https://ndmais.com.br/politica/jorginho-mello-decreta-luto-oficial-em-santa-catarina-apos-incendio-em-lar-de-idosos-deixar-ao-menos-13-mortos/"),
      src("ND Mais — Após incêndio em lar de idosos, Prefeitura de Porto Belo se manifesta", "https://ndmais.com.br/seguranca/apos-incendio-em-lar-de-idosos-prefeitura-de-porto-belo-se-manifesta/"),
      src("Jornal Razão — Alvarás em dia e 14 idosos mortos: o que diz o prefeito de Porto Belo", "https://jornalrazao.com/seguranca/prefeito-porto-belo-alvaras-incendio-lar-de-idosos"),
      src("Nova Era News — Casa de repouso em Porto Belo tinha alvará regular", "https://novaeranews.com.br/casa-de-repouso-em-porto-belo-tinha-alvara-regular/"),
      src("Metrópoles — Vítimas de incêndio em lar de idosos de SC começam a ser identificadas", "https://www.metropoles.com/brasil/vitimas-de-incendio-em-lar-de-idosos-de-sc-comecam-a-ser-identificadas"),
      src("ND Mais — Cilindros de oxigênio podem ter acelerado propagação de incêndio que matou 14", "https://ndmais.com.br/seguranca/cilindros-de-oxigenio-podem-ter-acelerado-propagacao-de-incendio-que-matou-14-em-lar-de-idosos-em-porto-belo/"),
      src("Plantão Brasil — Tragédia em asilo de Santa Catarina: oxigênio pode ter acelerado chamas", "https://www.plantaobrasil.net/noticias/171210-tragedia-em-asilo-de-santa-catarina-oxigenio-pode-ter-acelerado-chamas-que-mataram-14"),
      src("Brasil 247 — Bombeiros concluem operação de combate a incêndio que deixou 14 mortos em SC", "https://www.brasil247.com/sul/bombeiros-concluemoperacao-de-combate-a-incendio-que-deixou-14-mortos-em-sc/"),
    ],
    developing: true, authorName: DESK, authorRole: "América Latina",
  },
  {
    at: "2026-12-26T12:56:00Z", eventDate: "2026-12-24T12:00:00Z", slug: "chad-boko-haram-56-soldados-muertos-lago-chad-patrulla", kind: "noticia",
    title: "Chad confirma 56 soldados muertos en un ataque de Boko Haram en la región del lago Chad",
    subtitle: "Hay 145 heridos. El ejército afirma que mató a más de 200 atacantes, una cifra sin verificación independiente.",
    category: "africa", regions: ["africa"], countries: ["TCD", "NER", "NGA"], tags: ["Chad", "Boko Haram", "lago Chad", "Sahel", "yihadismo", "Unión Africana"],
    summary: [
      "El ataque fue el jueves 24 contra una patrulla, cerca de la frontera con Níger.",
      "El balance oficial se dio a conocer la noche del viernes.",
      "En mayo, otro ataque en la misma región mató al menos a 23 militares.",
    ],
    body: `[HECHO] El ejército de Chad informó de la muerte de 56 de sus soldados en un ataque de Boko Haram contra una patrulla en la región del lago Chad, según Al Jazeera, France 24 y CBC. Otros 145 militares resultaron heridos.

[HECHO] El choque ocurrió el jueves 24 de diciembre, cerca de la frontera con Níger, y las autoridades difundieron el balance la noche del viernes, según France 24 y The Defense Post.

## Lo que dice el ejército y lo que falta comprobar

[DECLARACIÓN: ejército de Chad] El portavoz militar, general Chanane Issakha Acheikh, sostuvo que murieron más de 200 atacantes, según France 24 y CBC.

[EN DESARROLLO] Esa cifra procede solo del ejército. Tampoco hay una identificación independiente de los agresores. Antes del balance oficial, la AFP, citada por Ouest-France, había recogido de una fuente militar un saldo menor: 24 muertos y 114 heridos.

## Un golpe mayor que el de mayo

[HECHO] En mayo, un ataque contra un puesto militar chadiano en la misma zona dejó al menos 23 soldados muertos, según Al Jazeera; Africanews contó 24.

[ANÁLISIS] El saldo de esta semana es más del doble. Que una patrulla sufra tantas bajas apunta a una fuerza atacante numerosa y con información sobre sus movimientos, aunque el gobierno no ha explicado cómo ocurrió.

## Por qué el lago es tan difícil de controlar

[ANÁLISIS] El lago Chad lo comparten cuatro países: Chad, Níger, Nigeria y Camerún. Sus islas y pantanos permiten a los grupos armados cruzar fronteras más rápido que los ejércitos. La respuesta depende de la cooperación regional, que se debilitó en marzo de 2025, cuando Níger anunció su salida de la fuerza multinacional que operaba en la zona.

## Qué sigue

[ANÁLISIS] Es probable que Chad responda con una ofensiva, como hizo tras ataques anteriores. Habrá que ver si coordina con sus vecinos o actúa por su cuenta, y qué ocurre con los civiles que viven de la pesca en las islas.`,
    context: "Boko Haram surgió en Nigeria y opera desde hace más de una década en la cuenca del lago Chad. En marzo de 2020 mató allí a más de 90 soldados chadianos en un solo ataque.",
    whyItMatters: "Chad tiene uno de los ejércitos con más experiencia del Sahel. Una pérdida así muestra que el grupo conserva capacidad ofensiva.",
    consequences: "Puede haber una campaña militar en la zona y nuevos desplazamientos de población.",
    mexicoImpact: "No hay un efecto directo sobre México. La inestabilidad del Sahel sí influye en la agenda de la ONU y en la presión migratoria hacia Europa.",
    mapEvent: { lat: 13.45, lng: 14.1, kind: "conflicto", label: "Región del lago Chad (ubicación aproximada)" },
    sources: [
      src("Al Jazeera — Chad says 56 soldiers killed in Boko Haram attack", "https://www.aljazeera.com/news/2026/12/26/chad-says-56-soldiers-killed-in-boko-haram-attack"),
      src("France 24 — Boko Haram attack kills more than 50 Chadian soldiers", "https://www.france24.com/en/africa/20261226-boko-haram-attack-kills-more-than-50-chadian-soldiers"),
      src("CBC — Boko Haram killed 56 soldiers in Lake Chad region, army spokesperson says", "https://www.cbc.ca/news/world/boko-haram-attack-chad-9.7474969"),
      src("The Defense Post — Chad Says 56 Soldiers Killed in Boko Haram Attack Near Niger Border", "https://thedefensepost.com/2026/12/25/chad-says-56-soldiers-killed-in-boko-haram-attack-near-niger-border/"),
      src("Ouest-France (AFP) — Tchad : plusieurs dizaines de militaires tués lors d'une attaque de Boko Haram", "https://www.ouest-france.fr/monde/tchad/tchad-lourd-bilan-apres-une-attaque-de-boko-haram-contre-une-patrouille-b231a73c-00bc-11f2-a58a-82dd8596aa49"),
      src("Al Jazeera — Boko Haram attack kills 23 soldiers in Chad's Lake Chad region (mayo de 2026)", "https://www.aljazeera.com/news/2026/5/5/boko-haram-attack-kills-23-soldiers-in-chads-lake-chad-region"),
      src("Africanews — Boko Haram attack on Chad army base kills at least 24 people (mayo de 2026)", "https://www.africanews.com/2026/05/05/boko-haram-attack-on-chad-army-base-kills-at-least-24-people/"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-26T12:56:00Z", slug: "irak-delegacion-teheran-hadi-al-amiri-ataques-buques-tanque-basora", kind: "noticia",
    title: "Irak envía una delegación a Teherán para pedir explicaciones por los ataques a buques tanque frente a Basora",
    subtitle: "La encabeza Hadi al-Amiri, un político cercano a Irán. Bagdad calcula daños por más de 700 millones de dólares y no señala a un culpable.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["IRQ", "IRN", "USA"], tags: ["Irak", "Irán", "Basora", "petróleo", "Hadi al-Amiri", "Ali al-Zaidi", "drones"],
    summary: [
      "La delegación llegó a la capital iraní este sábado 26 de diciembre.",
      "El gobierno iraquí cuenta al menos 13 drones usados contra los barcos.",
      "Teherán no ha reivindicado los ataques.",
    ],
    body: `[HECHO] Una delegación iraquí de alto nivel llegó este sábado 26 de diciembre a Teherán para hablar de los ataques con drones contra buques tanque frente a Basora, según Shafaq News, The National y Arab News (AFP).

[HECHO] La encabeza Hadi al-Amiri, líder de la Organización Badr, una formación política y armada cercana a Irán. Viaja por encargo del primer ministro, Ali al-Zaidi, según The National y Shafaq News.

## El tamaño del daño

[DECLARACIÓN: gobierno de Irak] Su portavoz calculó las pérdidas en más de 700 millones de dólares y dijo que se usaron al menos 13 drones, según The National y Shafaq News.

[EN DESARROLLO] No hay una cuenta única de barcos afectados. Los reportes van de siete a más de diez, según la fecha de corte y la fuente.

## Quién está detrás

[HECHO] Bagdad sostiene que los drones no salieron de su territorio, pero no ha acusado a nadie en público. Irán no ha reivindicado los ataques, según Arab News e Iraqi News.

[EN DESARROLLO] Hay versiones de fuentes anónimas que no están confirmadas. Shafaq News e Iran International publicaron que Teherán habría puesto condiciones para que cesen los ataques, entre ellas la reapertura de cruces fronterizos y aeropuertos. La oficina de Al-Amiri calificó esos reportes de falsos y negó contactos previos con funcionarios iraníes, según la propia Shafaq y 964media.

[ANÁLISIS] La elección del enviado dice mucho. Al-Amiri tiene acceso en Teherán que un diplomático de carrera no tendría, pero también intereses propios. Al-Zaidi consigue un canal directo a cambio de depender de un aliado de la otra parte.

## La otra discusión: las milicias

[HECHO] La agenda incluye los esfuerzos de Bagdad por poner bajo control del Estado a los grupos armados proiraníes, según Arab News y Newswav, que reproducen a la AFP. Estados Unidos presiona a Al-Zaidi para desarmarlos.

[ANÁLISIS] Los dos asuntos se cruzan. Si los ataques son una forma de presión, su mensaje sería que desarmar a las milicias tiene un costo en petróleo. Es una hipótesis, no un hecho probado.

## Qué sigue

[ANÁLISIS] La señal más clara será si los ataques paran en los próximos días. También importará qué informe entrega la delegación y si Bagdad hace público lo que averigüe.`,
    context: "Los ataques a petroleros cerca de Basora comenzaron a mediados de diciembre. El 23 de diciembre tres buques fueron alcanzados en un solo día.",
    whyItMatters: "Casi todo el crudo que exporta Irak sale por sus terminales del sur, y el petróleo sostiene el presupuesto del país.",
    consequences: "Si no hay acuerdo, pueden subir los seguros marítimos y reducirse los embarques desde Basora.",
    mexicoImpact: "Una interrupción en Irak empujaría al alza los precios del crudo. Eso eleva los ingresos por exportación de Pemex, pero encarece la gasolina que México importa.",
    mapEvent: { lat: 35.6892, lng: 51.389, kind: "evento", label: "Teherán, Irán" },
    sources: [
      src("Shafaq News — Iraqi delegation arrives in Tehran over tanker attacks", "https://shafaq.com/en/Iraq/Iraqi-delegation-arrives-in-Tehran-over-tanker-attacks"),
      src("The National — Iraq sends pro-Iran politician to Tehran talks after ship attacks cause $700m in damage", "https://www.thenationalnews.com/news/mena/2026/12/26/iraq-sends-pro-iran-politician-to-tehran-over-oil-tanker-drone-attacks-that-caused-700-million-in-damage/"),
      src("Arab News (AFP) — Iraqi delegation in Iran for talks on tanker attacks, factions: security source", "https://arabnews.com/middle-east/iraqi-delegation-in-iran-for-talks-on-tanker-attacks-factions-security-source-3017835"),
      src("Newswav (AFP) — Iraqi delegation in Tehran to discuss tanker attacks, pro-Iran factions amid US pressure", "https://newswav.com/article/source-iraqi-delegation-in-tehran-to-discuss-tanker-attacks-pro-iran-factio-A2612_bf5P0P"),
      src("Iraqi News — Iraq sends delegation to Iran over oil tanker attacks near Basra", "https://www.iraqinews.com/iraq/iraq-sends-delegation-to-iran-over-oil-tanker-attacks-near-basra/"),
      src("Shafaq News — Sources: Iran sets conditions to halt attacks on Iraqi oil tankers", "https://shafaq.com/en/Iraq/Sources-Iran-sets-conditions-to-halt-attacks-on-Iraqi-oil-tankers"),
      src("Shafaq News — Al-Amiri denies contacts with Iran over attacks on Iraqi oil tankers", "https://shafaq.com/en/Iraq/Al-Amiri-denies-contacts-with-Iran-over-attacks-on-Iraqi-oil-tankers"),
      src("964media — Badr leader denies contacting Iran over tanker attacks, disputes PM's mission", "https://en.964media.com/57707/"),
      src("Iran International — Iranian hardliners cast attacks on Iraqi oil tankers as punishment for Baghdad", "https://www.iranintl.com/en/202612249004"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-26T12:56:00Z", eventDate: "2026-12-24T21:00:00Z", slug: "san-luis-potosi-asesinan-padre-alcalde-cerro-de-san-pedro-santos-nava-amenazas", kind: "noticia",
    title: "Asesinan en San Luis Potosí al padre del alcalde de Cerro de San Pedro; la familia había recibido amenazas",
    subtitle: "Santos Nava Arista, de 61 años, fue atacado a balazos en un puesto de comida el 24 de diciembre. Una mujer resultó herida.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["San Luis Potosí", "Cerro de San Pedro", "violencia política", "Ángel de Jesús Nava Loredo", "elecciones 2027", "alcaldes"],
    summary: [
      "El ataque ocurrió en la colonia Balcones del Valle, en la capital potosina.",
      "El alcalde Ángel de Jesús Nava Loredo dijo que llevaban días recibiendo amenazas.",
      "La Fiscalía abrió una carpeta; no se han reportado detenidos.",
    ],
    body: `[HECHO] Santos Nava Arista, de 61 años y padre del alcalde de Cerro de San Pedro, fue asesinado a balazos el jueves 24 de diciembre en la ciudad de San Luis Potosí, según Proceso, El Universal e Infobae.

[HECHO] El ataque ocurrió en un puesto de comida de la colonia Balcones del Valle, en el cruce de Coronel Romero y Fuente de Hércules, según N+ y El Universal San Luis.

[EN DESARROLLO] Una mujer que lo acompañaba resultó herida. Varios medios la identifican como hermana del alcalde, pero otros la describen solo como su acompañante. En los reportes consultados no hay una confirmación oficial del parentesco.

## Las amenazas

[DECLARACIÓN: Ángel de Jesús Nava Loredo, alcalde de Cerro de San Pedro] «Teníamos días recibiendo amenazas», escribió en sus redes sociales, y aseguró que la muerte de su padre no quedará impune, según Infobae y Debate.

[HECHO] El alcalde no explicó en ese mensaje quién los amenazó, según los reportes consultados.

## La investigación

[HECHO] La Fiscalía General del Estado abrió una carpeta y afirma tener una línea de investigación para dar con los responsables, según El Financiero y UnoTV. No ha informado de detenidos ni de un móvil.

[ANÁLISIS] La cercanía de las elecciones de 2027 hará que el caso se lea en clave política, pero ninguna autoridad ha establecido ese vínculo. El dato que sí debe aclararse es si las amenazas se denunciaron y si alguien ofreció protección a la familia.

## Un municipio pequeño junto a la capital

[ANÁLISIS] Cerro de San Pedro es un antiguo pueblo minero vecino de la capital potosina, con tierras presionadas por el crecimiento urbano. En municipios así, el alcalde suele tener pocos policías y mucha exposición. Atacar a un familiar permite intimidar a una autoridad sin enfrentarse a su escolta.

## Qué sigue

[ANÁLISIS] Hay tres puntos por seguir: si la Fiscalía presenta detenidos, si el alcalde y su familia reciben medidas de protección y si continúa en el cargo. El caso se suma al ataque a balazos contra un aspirante a la alcaldía de Salamanca, Guanajuato, hace unos días.`,
    context: "México renovará en 2027 la Cámara de Diputados y numerosos cargos estatales y municipales. Las autoridades locales y sus familias han sido blanco frecuente de violencia en periodos electorales.",
    whyItMatters: "Muestra el riesgo que enfrentan las autoridades municipales y sus familias incluso después de alertar sobre amenazas.",
    consequences: "Puede aumentar la presión para proteger a alcaldes y aspirantes rumbo a 2027.",
    mexicoImpact: "La violencia contra autoridades locales limita quién se atreve a gobernar o a competir en los municipios.",
    mapEvent: { lat: 22.1565, lng: -100.9855, kind: "evento", label: "San Luis Potosí, capital" },
    sources: [
      src("Proceso — Asesinan al padre del alcalde de Cerro de San Pedro en San Luis Potosí", "https://www.proceso.com.mx/nacional/estados/2026/12/25/asesinan-al-padre-del-alcalde-de-cerro-de-san-pedro-en-san-luis-potosi-386097.html"),
      src("El Universal — Asesinan a padre de alcalde de Cerro de San Pedro en SLP; ataque también deja herida a su hermana", "https://www.eluniversal.com.mx/estados/asesinan-a-padre-de-alcalde-de-cerro-de-san-pedro-en-slp-ataque-tambien-deja-herida-a-su-hermana/"),
      src("Infobae — Asesinan a balazos a padre del alcalde de Cerro de San Pedro en Nochebuena", "https://www.infobae.com/mexico/2026/12/25/asesinan-a-balazos-a-padre-del-alcalde-de-cerro-de-san-pedro-en-nochebuena-teniamos-dias-recibiendo-amenazas/"),
      src("N+ — Asesinan a José Santos Nava Arista, padre del alcalde de Cerro de San Pedro", "https://www.nmas.com.mx/san-luis-potosi/seguridad/asesinan-a-jose-santos-nava-arista-padre-de-alcalde-de-cerro-de-san-pedro-san-luis-potosi-que-paso/"),
      src("El Universal San Luis Potosí — Asesinan al padre del alcalde de Cerro de San Pedro en la capital potosina", "https://sanluis.eluniversal.com.mx/estado/asesinan-al-padre-del-alcalde-de-cerro-de-san-pedro-en-la-capital-potosina/"),
      src("El Financiero — Asesinan a Santos Nava, padre del presidente municipal de Cerro de San Pedro", "https://www.elfinanciero.com.mx/estados/2026/12/25/asesinan-a-santos-nava-padre-del-presidente-municipal-de-cerro-de-san-pedro-san-luis-potosi/"),
      src("UnoTV — Asesinan al padre de alcalde en vísperas de Navidad; familia había recibido amenazas", "https://www.unotv.com/estados/san-luis-potosi/asesinan-al-padre-de-alcalde-en-visperas-de-navidad-familia-habia-recibido-amenazas/"),
      src("Debate — «Teníamos días recibiendo amenazas»: asesinan en Nochebuena al padre del alcalde", "https://www.debate.com.mx/politica/teniamos-dias-recibiendo-amenazas-asesinan-en-nochebuena-al-padre-del-alcalde-de-san-luis-potosi-20261225-0082.html"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2026-12-26T12:56:00Z", eventDate: "2026-12-22T12:00:00Z", slug: "ieps-2027-cuotas-gasolina-diesel-refrescos-1-enero-mexico", kind: "explicador",
    title: "IEPS 2027: cuánto sube el impuesto a la gasolina, el diésel y los refrescos desde el 1 de enero",
    subtitle: "Hacienda actualizó las cuotas 3.87% por la inflación. Eso no significa que el precio final suba en la misma proporción.",
    category: "economia", regions: ["mexico"], countries: ["MEX"], tags: ["IEPS", "gasolina", "diésel", "refrescos", "Hacienda", "impuestos 2027", "inflación"],
    summary: [
      "La gasolina de menos de 91 octanos pagará 6.9593 pesos por litro.",
      "El diésel pagará 7.6483 pesos y la gasolina de 91 octanos o más, 5.8768.",
      "Los refrescos con azúcar pagarán 3.2010 pesos por litro.",
    ],
    body: `[HECHO] La Secretaría de Hacienda publicó el 22 de diciembre en el Diario Oficial de la Federación las cuotas del Impuesto Especial sobre Producción y Servicios (IEPS) para 2027, según UnoTV, El Heraldo de México y Bloomberg Línea. Se aplican desde el 1 de enero.

[HECHO] El ajuste usa un factor de 1.0387, es decir, un aumento de 3.87%, según UnoTV y Siempre al Día. Refleja la inflación entre noviembre de 2025 y noviembre de 2026.

## Las nuevas cuotas

[HECHO] Combustibles, en pesos por litro, según El Heraldo de México y UnoTV:

- Gasolina de menos de 91 octanos (regular o Magna): 6.9593
- Gasolina de 91 octanos o más (Premium): 5.8768
- Diésel: 7.6483

[HECHO] Las bebidas con azúcar pagarán 3.2010 pesos por litro, según Siempre al Día y Antena San Luis.

## Cuánto es en la práctica

[ANÁLISIS] Con ese factor, el impuesto a la gasolina regular sube unos 26 centavos por litro. En un tanque de 40 litros son cerca de 10 pesos más de impuesto. En el diésel el aumento ronda 28 centavos por litro y en un refresco de dos litros, unos 24 centavos. Son cálculos propios a partir de las cuotas publicadas, no precios oficiales.

## Por qué el precio puede no subir igual

[HECHO] La cuota no es el precio. El consumidor no paga de forma automática 3.87% más, y Hacienda puede aplicar estímulos que reducen el impuesto a los combustibles, según UnoTV y Amexi.

[ANÁLISIS] Lo que se paga en la bomba depende también del costo del crudo, del tipo de cambio, del transporte y del margen de la estación. Con el Brent alrededor de 90 dólares esta semana, el gobierno tiene más presión para usar los estímulos, aunque cada peso que descuenta es un peso que deja de recaudar.

## Qué sigue

[ANÁLISIS] Conviene revisar los avisos semanales de Hacienda sobre estímulos. Si el estímulo es de cero, el automovilista paga la cuota completa. El diésel merece atención especial, porque mueve los camiones de carga y su costo termina reflejado en los alimentos.`,
    context: "Las cuotas fijas del IEPS se actualizan cada año con la inflación para que no pierdan valor. La inflación general fue de 4.68% anual en la primera quincena de diciembre.",
    whyItMatters: "Es un impuesto que pagan casi todos los hogares, de forma directa al cargar gasolina o indirecta en el transporte de mercancías.",
    consequences: "Puede haber ajustes moderados de precios en enero, sobre todo en refrescos y en combustibles si no hay estímulos.",
    mexicoImpact: "Afecta el gasto de las familias en plena cuesta de enero y puede sumar algo de presión a la inflación que vigila Banxico.",
    heroImage: photo("zocalo", "Foto de archivo: Palacio Nacional y el Zócalo de la Ciudad de México. Imagen de referencia del gobierno federal."),
    sources: [
      src("UnoTV — Gasolina, diésel y refrescos tendrán nuevo IEPS en 2027: así quedan las cuotas", "https://www.unotv.com/negocios/ieps-2027-nuevas-cuotas-gasolina-diesel-refrescos/"),
      src("El Heraldo de México — Confirman aumento en gasolina, refrescos y cigarros para el 2027 tras actualización del IEPS", "https://heraldodemexico.com.mx/economia/2026/12/22/confirman-aumento-en-gasolina-refrescos-y-cigarros-para-el-2027-tras-actualizacion-del-ieps-2936491.html"),
      src("Bloomberg Línea — IEPS 2027 en México: cuáles serán las cuotas sobre la gasolina, refrescos y cigarros", "https://www.bloomberglinea.com/latinoamerica/mexico/ieps-2027-en-mexico-cuales-seran-las-cuotas-sobre-la-gasolina-refrescos-y-cigarros-desde-enero-segun-el-dof/"),
      src("Siempre al Día — Cuotas IEPS 2027: tablas DOF gasolinas, refrescos y cigarros", "https://siemprealdia.co/mexico/fiscal/cuotas-ieps-2027/"),
      src("Antena San Luis — Hacienda actualiza el IEPS 2027: 6.95 pesos por litro de gasolina y 3.20 en refrescos", "https://antenasanluis.mx/hacienda-actualiza-ieps-2027-gasolina-refrescos/"),
      src("Amexi — IEPS a la gasolina 2027: nuevas cuotas por litro", "https://amexi.com.mx/economia-y-negocios/ieps-gasolina-diesel-2027-nuevas-cuotas-impuestos/"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2026-12-26T12:56:00Z", slug: "ebola-republica-democratica-congo-supera-7000-muertos-13946-casos", kind: "noticia",
    title: "El brote de ébola en la República Democrática del Congo supera los 7,000 muertos",
    subtitle: "Son 7,021 fallecidos y 13,946 casos confirmados desde mayo, según datos oficiales. No hay vacuna aprobada contra esta especie del virus.",
    category: "africa", regions: ["africa"], countries: ["COD"], tags: ["ébola", "República Democrática del Congo", "OMS", "Bundibugyo", "salud global", "vacunas"],
    summary: [
      "A finales de noviembre la cuenta apenas rebasaba los 6,000 muertos.",
      "El virus ha llegado a ocho provincias.",
      "La violencia en Kivu del Norte e Ituri dificulta la respuesta sanitaria.",
    ],
    body: `[HECHO] El brote de ébola en la República Democrática del Congo superó los 7,000 muertos, según cifras oficiales difundidas este sábado 26 de diciembre que recogen Arab News, Infobae (EFE) y Demócrata.

[HECHO] La cuenta es de 7,021 fallecidos y 13,946 casos confirmados, con datos hasta el 24 de diciembre. La mitad de los casos confirmados ha terminado en muerte.

## La velocidad

[HECHO] A finales de noviembre el brote había rebasado los 6,000 muertos, según PBS y WAFB, con datos del gobierno congoleño.

[ANÁLISIS] Eso significa unas mil muertes más en menos de un mes. Es un ritmo alto y sostenido, sin señales claras de que el brote esté cediendo.

[HECHO] Otras instituciones manejan cifras algo menores por la fecha de corte. El Centro Europeo para la Prevención y el Control de las Enfermedades (ECDC) contaba 6,917 muertes y 13,759 casos hasta el 21 de diciembre, y advierte que los datos siguen en revisión.

## Un virus sin vacuna aprobada

[HECHO] El causante es el virus Bundibugyo, una especie de ébola para la que no existe vacuna ni tratamiento aprobado, según Arab News y Diario de Santiago. La OMS impulsa un ensayo clínico con tres vacunas candidatas, pero los resultados pueden tardar meses.

[HECHO] El brote se declaró el 15 de mayo y se extiende a ocho provincias. Es el más mortífero en la historia del país y el segundo del mundo, detrás del de África Occidental de 2014 a 2016.

## La guerra como obstáculo

[HECHO] Los ataques de grupos armados en Kivu del Norte e Ituri complican la contención, según Demócrata e Infobae. El director de la OMS, Tedros Adhanom Ghebreyesus, pidió treguas durante su visita del fin de semana pasado.

[ANÁLISIS] Sin vacuna, frenar el ébola depende de tareas básicas: encontrar a los contactos, aislar a los enfermos y enterrar a los muertos sin riesgo. Todas exigen que los equipos puedan moverse y que la gente confíe en ellos. La violencia rompe ambas condiciones.

## Qué sigue

[ANÁLISIS] El avance del ensayo de vacunas y una eventual pausa en los combates son los dos factores que podrían cambiar la tendencia a principios de 2027.`,
    context: "La OMS declaró el brote emergencia de salud pública de importancia internacional. Es el decimoséptimo que registra el país.",
    whyItMatters: "Es ya la segunda epidemia de ébola más mortífera de la historia y sigue activa en zonas de conflicto.",
    consequences: "Puede requerir más fondos y personal internacional, y mantiene el riesgo de casos en países vecinos.",
    mexicoImpact: "El riesgo para la población en México es bajo. El ébola se transmite por contacto directo con fluidos de personas enfermas, no por el aire.",
    mapEvent: { lat: 1.5593, lng: 30.2522, kind: "evento", label: "Bunia, Ituri (República Democrática del Congo)" },
    sources: [
      src("Arab News — Congo says Ebola outbreak death toll tops 7,000", "https://www.arabnews.com/world/congo-says-ebola-outbreak-death-toll-tops-7000-3017829"),
      src("Infobae (EFE) — La RD del Congo rebasa la barrera de los 7.000 muertos por el brote de ébola", "https://www.infobae.com/america/agencias/2026/12/26/la-rd-del-congo-rebasa-la-barrera-de-los-7000-muertos-por-el-brote-de-ebola/"),
      src("Demócrata — Ébola en RDC: más de 7.000 muertos y 13.946 casos", "https://www.democrata.es/internacional/el-brote-de-ebola-en-rdc-rebasa-los-7-000-muertos-y-se-acerca-a-los-14-000-casos/"),
      src("Diario de Santiago — El brote de ébola en República Democrática del Congo supera los 7.000 muertos", "https://www.diariodesantiago.es/mundo/el-brote-de-ebola-en-republica-democratica-del-congo-supera-los-7-000-muertos/"),
      src("PBS News — Ebola death toll in Congo exceeds 6,000 as attacks disrupt health response", "https://pbs.org/newshour/world/ebola-death-toll-in-congo-exceeds-6000-as-attacks-disrupt-health-response"),
      src("WAFB — Deaths in Congo's Ebola outbreak reach 6,000 as health workers endure attacks", "https://www.wafb.com/2026/11/30/deaths-congos-ebola-outbreak-reach-6000-health-workers-endure-attacks/"),
      src("ECDC — Ebola disease outbreak caused by Bundibugyo virus (23 de diciembre de 2026)", "https://www.ecdc.europa.eu/en/public-health-events/2026-eip-00026/2026-12-23"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-26T12:56:00Z", updatedAt: "2026-12-28T12:56:00Z", eventDate: "2026-12-25T12:00:00Z", slug: "bangladesh-hasina-regreso-28-diciembre-benapole-frontera-condena-muerte", kind: "noticia",
    title: "Sheikh Hasina llega a la frontera de Bangladesh, no logra entrar y promete volver a intentarlo",
    subtitle: "La ex primera ministra, condenada a muerte en ausencia, dio media vuelta en el paso de Benapole. Hubo choques con muertos y periodistas heridos.",
    category: "china-asia-pacifico", regions: ["china-asia-pacifico"], countries: ["BGD", "IND"], tags: ["Bangladesh", "Sheikh Hasina", "Liga Awami", "India", "Benapole", "Asia del Sur"],
    summary: [
      "Hasina llegó el lunes 28 a la línea fronteriza y regresó a territorio indio.",
      "Las autoridades sostienen que no tiene pasaporte vigente ni permiso de viaje.",
      "Al menos 10 periodistas resultaron heridos en Benapole.",
    ],
    body: `[HECHO] La ex primera ministra Sheikh Hasina llegó este lunes 28 de diciembre a la línea fronteriza entre la India y Bangladesh, no pudo entrar y regresó, según The Diplomat y Prothom Alo. Dijo que lo intentará otra vez, según Nation Press y Rozana Spokesman. (Nota actualizada el lunes con el resultado del viaje.)

[EN DESARROLLO] Las versiones difieren. Hasina afirma que las autoridades cerraron la reja y le negaron la entrada. Prothom Alo informa que estuvo unos cinco minutos en la línea y no avanzó hacia la oficina de migración bangladesí.

[HECHO] Al menos 10 periodistas resultaron heridos en un ataque en Benapole, según bdnews24 y The Business Standard de Bangladesh.

[EN DESARROLLO] No hay una cifra única de muertos en los choques de estos días: The Hawk habló de tres y Anewz, de al menos siete.

## El anuncio

[HECHO] Hasina iba a volver a su país el lunes 28 de diciembre, según anunció el viernes su partido, la Liga Awami. Lo reportan Business Standard, The Tribune e India TV.

[HECHO] El plan era entrar por tierra desde la India por el paso de Benapole. El partido pidió a sus seguidores concentrarse esa mañana en Sharsha, en el distrito de Jashore, según Business Standard y Yahoo News (AFP).

## La respuesta del gobierno

[HECHO] Bangladesh reforzó el cruce con barricadas de sacos de arena, guardias armados y vigilancia, según Al Jazeera, Khaleej Times y Yahoo News (AFP).

[HECHO] La representación de Bangladesh en Nueva Delhi restó credibilidad al anuncio y señaló que Hasina no tiene un pasaporte válido, según The Wire y The Tribune. El gobierno quiere que vuelva por medio de una extradición y enfrente a la justicia, según Al Jazeera.

[HECHO] Actualización del domingo 27: Bangladesh suspendió las operaciones comerciales en el puerto terrestre de Benapole los días 27 y 28, según The Statesman y Business Standard.

[HECHO] Actualización de la noche del domingo 27 (mañana del lunes en Bangladesh): un subinspector de policía, Babla Das, murió a tiros el domingo en Jashore durante un choque con simpatizantes de la Liga Awami, según Prothom Alo, bdnews24 y Dhaka Tribune.

[EN DESARROLLO] Medios indios, con base en dirigentes del partido, dicen que Hasina llegó a Calcuta, pero ni el gobierno de la India ni el de Bengala Occidental lo habían confirmado el domingo. La fuerza fronteriza india instaló un retén en el camino al cruce, según ANI y Deccan Chronicle.

## Qué arriesga

[HECHO] Un tribunal de su país la condenó a muerte en ausencia. Ella rechaza la sentencia, según Khaleej Times y Al Jazeera.

[ANÁLISIS] El intento le sirve a Hasina aunque no haya cruzado. Obliga al gobierno a desplegar tropas, moviliza a una base que perdió el poder y la mantiene en el centro de la política. El costo lo pagan sus seguidores, que ya han muerto en choques durante este mes.

## El dilema de la India

[ANÁLISIS] Nueva Delhi le ha dado refugio desde 2024. Que haya podido llegar hasta la línea fronteriza puede interpretarse en Daca como una provocación. Detenerla habría significado abandonar a una aliada histórica.

## Qué sigue

[ANÁLISIS] Hay dos asuntos por seguir: la nueva fecha que anuncie Hasina y el balance definitivo de la violencia. También importa si Daca presenta una protesta formal ante la India.`,
    context: "Hasina gobernó 15 años hasta agosto de 2024, cuando una revuelta encabezada por estudiantes la obligó a huir a la India. El sábado 19 de diciembre hubo muertos en choques entre sus seguidores y las fuerzas de seguridad.",
    whyItMatters: "Bangladesh tiene más de 170 millones de habitantes y es uno de los mayores exportadores de ropa del mundo.",
    consequences: "Puede haber detenciones, nuevos choques y una crisis diplomática entre Daca y Nueva Delhi.",
    mexicoImpact: "El efecto directo es limitado. Un cierre prolongado de carreteras o puertos podría retrasar envíos de ropa que se vende en México.",
    mapEvent: { lat: 23.0417, lng: 88.8958, kind: "tension", label: "Paso fronterizo de Benapole, Bangladesh" },
    sources: [
      src("Business Standard — Awami League announces Sheikh Hasina's return to Bangladesh on Dec 28", "https://www.business-standard.com/world-news/awami-league-announces-sheikh-hasina-s-return-to-bangladesh-on-dec-28-126122500631_1.html"),
      src("The Tribune — Sheikh Hasina pushes Bangladesh return date to December 28 via Benapole", "https://www.tribuneindia.com/news/india/sheikh-hasina-pushes-bangladesh-return-date-to-december-28-via-benapole/"),
      src("India TV — Sheikh Hasina set to return to Bangladesh on Dec 28, Awami League calls supporters to gather at border", "https://www.indiatvnews.com/news/world/sheikh-hasina-set-to-return-to-bangladesh-on-dec-28-awami-league-calls-supporters-to-gather-at-border-2026-12-25-1062865"),
      src("Al Jazeera — Sandbags and diplomacy: Bangladesh on alert for possible Hasina return", "https://www.aljazeera.com/news/2026/12/25/sandbags-and-diplomacy-bangladesh-on-alert-for-possible-hasina-return"),
      src("Yahoo News (AFP) — Bangladesh fortifies Benapole land port as Awami League names Hasina return date", "https://www.yahoo.com/news/politics/articles/bangladesh-fortifies-benapole-land-port-002124911.html"),
      src("Khaleej Times — Bangladesh residents fear new violence as Hasina plans return on Dec 28", "https://www.khaleejtimes.com/world/asia/bangladesh-residents-new-violence-hasina-return-dec-28"),
      src("The Wire — Awami League Sets December 28 for Hasina Return; Dhaka Brands It 'Deception'", "https://m.thewire.in/article/south-asia/awami-league-sets-december-28-for-hasina-return-dhaka-brands-it-deception"),
      src("The Statesman — Bangladesh suspends operations at Benapole Port amid speculation over Sheikh Hasina's return", "https://www.thestatesman.com/world/bangladesh-suspends-operations-at-benapole-port-amid-speculation-over-sheikh-hasinas-return-from-india-1503678978.html"),
      src("Business Standard — Bangladesh agents halt trade at Petrapole amid Hasina's planned return", "https://www.business-standard.com/amp/world-news/trade-at-petrapole-border-closed-as-agents-refuse-goods-amid-hasina-return-126122700307_1.html"),
      src("Prothom Alo — Police sub-inspector killed after being shot in clash with activities-banned Awami League in Jashore", "https://en.prothomalo.com/bangladesh/local-news/s1q1duwzkc"),
      src("bdnews24 — Police officer killed in clash with Awami League in Jashore", "https://bdnews24.com/bangladesh/tgfyc1u1lz"),
      src("Dhaka Tribune — Police officer killed in attack in Jessore, 5 injured", "https://www.dhakatribune.com/bangladesh/428775/police-officer-killed-in-attack-in-jessore-5"),
      src("ANI — BSF sets up temporary security checkpoint on route to Petrapole border", "https://www.aninews.in/news/national/general-news/bsf-sets-up-temporary-security-checkpoint-on-route-to-petrapole-border-ahead-of-sheikh-hasinas-planned-return-to-bangladesh20261228063150/"),
      src("Deccan Chronicle — BSF Sets Up Security Checkpoint Near Petrapole Ahead of Hasina's Planned Return", "https://www.deccanchronicle.com/nation/current-affairs/bsf-tightens-security-at-petrapole-ahead-of-hasinas-planned-return-2017952"),
      src("Oneindia — Sheikh Hasina Reaches West Bengal, Set To Enter Bangladesh Via Petrapole On Monday", "https://www.oneindia.com/india/sheikh-hasina-reaches-west-bengal-set-to-enter-bangladesh-via-petrapole-on-monday-8301597.html"),
      src("The Diplomat — Ousted Prime Minister Sheikh Hasina Turns Back at Border, Says Bangladesh Denied Her Entry", "https://thediplomat.com/2026/12/ousted-prime-minister-sheikh-hasina-turns-back-at-border-says-bangladesh-denied-her-entry/"),
      src("Prothom Alo — 5 minutes at zero line: Sheikh Hasina doesn't advance toward Bangladesh immigration", "https://en.prothomalo.com/bangladesh/es9djy84z9"),
      src("Rozana Spokesman — 'I Will Try Again': Hasina Turned Back at Bangladesh Border", "https://www.rozanaspokesman.com/news/281226/i-will-try-again-hasina-turned-back-at-bangladesh-border.html"),
      src("Nation Press — Sheikh Hasina turned back at Benapole, vows to retry in January", "https://www.nationpress.com/national/hasina-turned-back-at-benapole-border"),
      src("bdnews24 — 10 journalists injured in attack at Benapole port", "https://bdnews24.com/bangladesh/w42pt2t9j8"),
      src("The Business Standard (Bangladesh) — At least 10 journalists injured in attack in Jashore", "https://tbsnews.net/bangladesh/least-10-journalists-injured-bnp-activists-attack-jashore-1645176"),
      src("Anewz — Hasina denied entry to Bangladesh; at least seven killed", "https://anewz.tv/world/world-news/28570/hasina-denied-entry-to-bangladesh-at-least-seven-killed/news"),
      src("The Hawk — Three killed, 25 injured as violence erupts amid Hasina's planned return", "https://www.thehawk.in/news/world/south-asia/bangladesh-three-killed-25-injured-as-violence-erupts-amid-hasinas-planned-return"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-26T12:56:00Z", eventDate: "2026-12-25T12:00:00Z", slug: "yemen-ataque-aereo-buque-combustible-ras-isa-huties-coalicion-saudi", kind: "noticia",
    title: "Un ataque aéreo alcanza un buque que descargaba combustible en el puerto yemení de Ras Isa",
    subtitle: "Los hutíes culpan a Arabia Saudita y reportan dos muertos y 10 heridos. La coalición niega haber atacado a civiles.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["YEM", "SAU"], tags: ["Yemen", "hutíes", "Arabia Saudita", "Ras Isa", "Mar Rojo", "combustible"],
    summary: [
      "El ataque fue el viernes 25 de diciembre en la costa del mar Rojo.",
      "El balance de víctimas procede de medios hutíes y es preliminar.",
      "Es el segundo golpe conocido contra ese puerto en una semana.",
    ],
    body: `[HECHO] Un ataque aéreo alcanzó el viernes 25 de diciembre un buque que intentaba descargar combustible en el puerto de Ras Isa, en la costa yemení del mar Rojo, según Al Jazeera, The New Arab y Business Standard (Reuters).

[DECLARACIÓN: medios hutíes] La televisora Al Masirah, controlada por los hutíes, reportó dos muertos y 10 heridos y atribuyó el ataque a Arabia Saudita, según Al Jazeera y The Times of Israel.

[EN DESARROLLO] Las cifras no están verificadas de forma independiente. Telangana Today habla de un muerto y 10 heridos.

## La versión de la coalición

[DECLARACIÓN: coalición encabezada por Arabia Saudita] El Centro Saudí de Comunicación Internacional rechazó que se atacara a civiles en el puerto, según The Times of Israel y Gulf News.

[ANÁLISIS] La respuesta es cuidadosa: niega que hubiera civiles como objetivo, lo que no equivale a negar la operación.

## Una semana de golpes en los puertos

[HECHO] El sábado 19 de diciembre la coalición atacó recursos de los hutíes en Ras Isa y actuó contra tres buques a los que acusó de contrabando, según Anadolu y Arab News. Los hutíes amenazaron después con atacar los puertos saudíes del mar Rojo.

[ANÁLISIS] El patrón apunta a un cerco. Impedir que los barcos descarguen priva a los hutíes de combustible e ingresos, pero ese mismo combustible mueve ambulancias, bombas de agua y camiones con alimentos en el norte de Yemen. El costo para la población puede crecer aunque los ataques sean limitados.

## El riesgo para la navegación

[ANÁLISIS] Cada ataque a un puerto yemení da a los hutíes un argumento para responder contra Yeda o Yanbu. Si eso ocurre, el mar Rojo volvería a ser una ruta de alto riesgo mientras Ormuz sigue en crisis. Las navieras tendrían cerradas o encarecidas dos salidas del petróleo del Golfo al mismo tiempo.

## Qué sigue

[ANÁLISIS] Hay que observar si el puerto sigue operando, si los hutíes cumplen su amenaza contra puertos saudíes y si la ONU logra garantías para la entrada de combustible de uso civil.`,
    context: "Ras Isa es uno de los principales accesos de combustible a las zonas de Yemen que controlan los hutíes. El conflicto entre los hutíes y Arabia Saudita se recrudeció en diciembre.",
    whyItMatters: "Los puertos se han convertido en blanco directo, con efectos sobre el comercio y la ayuda humanitaria.",
    consequences: "Puede agravar la escasez de combustible en el norte de Yemen y provocar represalias contra puertos saudíes.",
    mexicoImpact: "Más riesgo en el mar Rojo encarece los fletes entre Asia y Europa y presiona el precio del petróleo, con efecto en los combustibles que México importa.",
    mapEvent: { lat: 15.2, lng: 42.65, kind: "conflicto", label: "Puerto de Ras Isa, Yemen" },
    sources: [
      src("Al Jazeera — Air attack kills two at Yemen fuel port", "https://www.aljazeera.com/news/2026/12/25/air-attack-kills-two-at-yemen-fuel-port"),
      src("The New Arab — Vessel struck at Yemen's Ras Isa port", "https://www.newarab.com/news/vessel-struck-yemens-ras-isa-port"),
      src("Business Standard (Reuters) — Fuel vessel struck at Yemen's Ras Isa port amid ongoing Houthi conflict", "https://business-standard.com/world-news/fuel-vessel-struck-at-yemen-s-ras-isa-port-amid-ongoing-houthi-conflict-126122600058_1.html"),
      src("The Times of Israel — Houthi media reports two people killed in Saudi strike on vessel unloading fuel at Yemen port", "https://www.timesofisrael.com/liveblog-december-25-2026/"),
      src("Gulf News — Iraqi militia claims attack on US base in Kuwait as Yemen port strike kills two", "https://gulfnews.com/world/mena/middle-east-war-iran-backed-militia-claims-kuwait-attack-as-yemen-port-hit-1.500796422"),
      src("Telangana Today — One killed, 10 wounded in Saudi airstrikes on Yemen's Ras Issa port", "https://telanganatoday.com/one-killed-10-wounded-in-saudi-airstrikes-on-yemen-s-ras-issa-port"),
      src("Anadolu — Saudi-led coalition targets Houthi resources at Yemen's Port of Ras Isa, acts against 3 ships", "https://www.aa.com.tr/en/middle-east/saudi-led-coalition-targets-houthi-resources-at-yemen-s-port-of-ras-isa-acts-against-3-ships/4164790"),
      src("Arab News — Coalition targets Houthi resources at Yemen's Ras Issa port", "https://www.arabnews.com/saudi-arabia/coalition-targets-houthi-resources-at-yemens-ras-issa-port-says-three-ships-breached-inspection-rules-3017104"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-26T19:55:00Z", slug: "kataib-hezbola-amenaza-embajada-eu-bagdad-250-metros-irak-alerta-detenciones", kind: "noticia", featured: true,
    title: "Kataib Hezbolá pide alejarse de la embajada de EE. UU. en Bagdad e Irak despliega fuerzas de seguridad",
    subtitle: "La milicia fijó un perímetro de 250 metros desde las 18:00 del sábado, después de la detención de varios de sus miembros.",
    category: "medio-oriente", regions: ["medio-oriente", "estados-unidos-canada"], countries: ["IRQ", "USA", "IRN"], tags: ["Irak", "Bagdad", "Kataib Hezbolá", "embajada de Estados Unidos", "Ali al-Zaidi", "milicias"],
    summary: [
      "El grupo proiraní dice que el gobierno cruzó una «línea roja» al detener a sus integrantes.",
      "También amenaza a empresas que vincula con el primer ministro Ali al-Zaidi.",
      "En los reportes consultados no hay constancia de un ataque contra la embajada.",
    ],
    body: `[HECHO] La milicia iraquí Kataib Hezbolá, aliada de Irán, advirtió este sábado 26 de diciembre a los vecinos de la embajada de Estados Unidos en Bagdad que se mantengan al menos a 250 metros del edificio a partir de las 18:00, hora local (9:00 en el centro de México), según Al Jazeera, The Times of Israel y Gulf News.

[DECLARACIÓN: Abu Mujahid al-Assaf, jefe de seguridad de Kataib Hezbolá] Sostuvo que las autoridades iraquíes cruzaron una «línea roja» al detener a miembros del grupo, según Al Jazeera y Arab News.

## La respuesta del gobierno

[HECHO] El Ministerio del Interior ordenó un despliegue amplio de fuerzas en la capital, y el Servicio Antiterrorista prometió responder «con puño de hierro» a cualquier amenaza, según Gulf News y The Times of Israel.

[HECHO] Una fuente de seguridad iraquí dijo que las detenciones continuarán hasta arrestar a todos los dirigentes buscados, según The National y Gulf News.

[EN DESARROLLO] No hay una cifra oficial de detenidos. Los reportes hablan de «varios», y un conteo mayor atribuido a fuentes anónimas no está confirmado.

## La presión sobre el primer ministro

[HECHO] El grupo dio además tres días a los depositantes de un banco y a los empleados de compañías que asocia con el primer ministro, Ali al-Zaidi, para cortar su relación con ellas, según Al Jazeera y The National.

[ANÁLISIS] Ese segundo mensaje importa tanto como el de la embajada. Un perímetro de 250 metros amenaza a Washington; un ultimátum a empresas y ahorradores busca que el costo lo pague Al-Zaidi en lo económico y lo personal. La milicia intenta que desarmarla resulte más caro que tolerarla.

## Cómo se llegó aquí

[HECHO] Un día antes, Kataib Hezbolá reivindicó un ataque con drones contra una base estadounidense en Kuwait. El gobierno iraquí le exige dejar su bastión de Jurf al-Sakhar y entregar las armas, algo que el grupo rechaza, según Middle East Eye y The National.

[ANÁLISIS] Bagdad pasó de fijar plazos a detener gente. Es el paso que varios gobiernos iraquíes evitaron por temor a un choque dentro del propio Estado, donde las milicias tienen aliados y cargos.

## Qué sigue

[EN DESARROLLO] En los reportes consultados no aparece un ataque contra la embajada después de la hora señalada, ni una respuesta pública de Washington.

[ANÁLISIS] Las próximas señales serán tres: si siguen las detenciones, si el grupo cumple la amenaza y si los partidos que apoyan a Al-Zaidi lo respaldan. Un ataque a la sede diplomática haría muy probable una represalia estadounidense en suelo iraquí.`,
    context: "Kataib Hezbolá es una de las milicias proiraníes más fuertes de Irak. La embajada de Estados Unidos está en la Zona Verde de Bagdad y ha sido atacada en otras ocasiones.",
    whyItMatters: "Es un choque abierto entre el Estado iraquí y una milicia armada, con una sede diplomática estadounidense en medio.",
    consequences: "Puede derivar en combates en Bagdad o en una represalia de Estados Unidos, y complicar la gestión iraquí ante Teherán.",
    mexicoImpact: "Una escalada en Irak, gran exportador de crudo, presionaría al alza el petróleo y el costo de los combustibles que México importa.",
    mapEvent: { lat: 33.2989, lng: 44.3964, kind: "tension", label: "Embajada de EE. UU., Bagdad (ubicación aproximada)" },
    sources: [
      src("Al Jazeera — Iraq tightens security across Baghdad as Iran-backed fighters issue threats", "https://www.aljazeera.com/news/2026/12/26/iraq-tightens-security-as-kataib-hezbollah-warns-people-to-avoid-us-embassy"),
      src("The National — Kataib Hezbollah threatens to attack US embassy in Baghdad as commanders arrested", "https://www.thenationalnews.com/news/mena/2026/12/26/iran-backed-kataib-hezbollah-threatens-to-attack-us-embassy-in-baghdad-as-commanders-arrested/"),
      src("The Times of Israel — Iraq authorities vow to respond 'with iron fist' after pro-Iran group threatens US embassy", "https://www.timesofisrael.com/iraq-authorities-vow-to-respond-with-iron-fist-after-pro-iran-group-threatens-us-embassy/"),
      src("Gulf News — Iraq Cracks Down on Pro-Iran Militia After US Embassy Threats Escalate", "https://gulfnews.com/world/mena/iraq-moves-against-pro-iran-militia-after-us-embassy-threat-1.500796870"),
      src("Arab News — Iraq's Kataib Hezbollah warns residents near US embassy to move away", "https://www.arabnews.com/middle-east/iraqs-kataib-hezbollah-warns-residents-near-us-embassy-to-move-away-security-tightened-in-baghdad-3017846"),
      src("Middle East Eye — Iraq on high alert after Kataeb Hezbollah warns residents near US embassy to leave", "https://www.middleeasteye.net/news/iraq-high-alert-after-kataeb-hezbollah-warns-residents-near-us-embassy-leave"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-26T19:55:00Z", eventDate: "2026-12-25T18:00:00Z", slug: "marina-asegura-1-2-toneladas-cocaina-chiapas-navidad-39-bultos", kind: "noticia",
    title: "La Marina asegura 1.2 toneladas de presunta cocaína en el Pacífico, frente a Chiapas",
    subtitle: "La carga flotaba a unas 340 millas náuticas de Puerto Chiapas. No se reportan detenidos y el peso es preliminar.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Marina", "Chiapas", "cocaína", "Puerto Chiapas", "narcotráfico", "FGR"],
    summary: [
      "El hallazgo fue el viernes 25 de diciembre y la Marina lo informó el sábado.",
      "La dependencia calcula una afectación de 310 millones de pesos al crimen organizado.",
      "El cargamento quedó a disposición de la Fiscalía General de la República.",
    ],
    body: `[HECHO] La Secretaría de Marina aseguró el viernes 25 de diciembre alrededor de 1.2 toneladas de una sustancia con características de cocaína en el océano Pacífico, a unas 340 millas náuticas al suroeste de Puerto Chiapas, según El Universal, UnoTV y El Heraldo de México.

[HECHO] El personal naval encontró los bultos durante un operativo de vigilancia por mar y aire. La mayoría de los medios, entre ellos N+ y El Heraldo de México, cuenta 39 paquetes; El Universal habla de cerca de 40.

## Qué pasó con la carga

[HECHO] El buque Chiapas la llevó al muelle de Puerto Chiapas. Quedó a disposición de la Fiscalía General de la República, con apoyo de la Secretaría de Seguridad y Protección Ciudadana, según Político MX y Noticaribe.

[EN DESARROLLO] El peso es preliminar. La cifra definitiva la dará la autoridad ministerial, según El Universal y UnoTV. Tampoco se informó de personas detenidas ni del origen o destino del cargamento.

## Las cifras oficiales

[DECLARACIÓN: Secretaría de Marina] Estima que la droga equivale a cerca de 1.7 millones de dosis y que el decomiso representa una afectación de unos 310 millones de pesos para la delincuencia organizada, según El Universal y Noticaribe.

[DECLARACIÓN: Secretaría de Marina] Afirma que en el actual gobierno se han asegurado más de 100 toneladas de cocaína en el mar, según Noticaribe y Proyecto Puente. La Razón de México lo resume como cerca de 100 toneladas.

[ANÁLISIS] El valor en pesos y el número de dosis son cálculos de la propia autoridad. Sirven para dar una idea de la escala, pero no equivalen a una pérdida comprobada de un grupo concreto.

## No es el primer caso del año

[HECHO] El 1 de julio, la Marina informó de otro aseguramiento de tamaño parecido frente a Chiapas. En aquel operativo sí hubo ocho detenidos, según La Razón de México y El Universal.

[ANÁLISIS] La diferencia es importante para la investigación. Cuando la carga aparece a la deriva y sin tripulación, se saca droga de circulación, pero queda menos información para llegar a quien la envió. Una hipótesis habitual en estos casos es que los traficantes la arrojen al agua al detectar vigilancia o que la dejen para que otra embarcación la recoja. Aquí no hay datos públicos que permitan saberlo.

## Qué sigue

[ANÁLISIS] Falta el dictamen que confirme la sustancia y su peso. También habrá que ver si la Fiscalía abre una línea sobre la ruta de los bultos.`,
    context: "El Pacífico sur mexicano es una de las rutas marítimas que usa el tráfico de cocaína procedente de Sudamérica.",
    whyItMatters: "Muestra que el corredor marítimo frente a Chiapas sigue activo, en un estado donde los grupos criminales se disputan territorio.",
    consequences: "Puede reforzar la vigilancia naval en la zona y sumarse a las cifras que México presenta ante Estados Unidos.",
    mexicoImpact: "La seguridad en la frontera sur y la cooperación antidrogas con Washington dependen en parte de estos operativos.",
    mapEvent: { lat: 14.7, lng: -92.4, kind: "evento", label: "Puerto Chiapas (referencia; el hallazgo fue a unas 340 millas náuticas)" },
    sources: [
      src("El Universal — Semar asegura 1.2 toneladas de presunta cocaína en costas de Chiapas", "https://www.eluniversal.com.mx/nacion/semar-asegura-12-toneladas-de-presunta-cocaina-en-costas-de-chiapas-calcula-afectacion-de-310-mdp-al-crimen/"),
      src("UnoTV — Marina asegura más de 1.2 toneladas de presunta cocaína frente a costas de Chiapas", "https://www.unotv.com/nacional/marina-asegura-mas-de-1-2-toneladas-de-presunta-cocaina-frente-a-costas-de-chiapas/"),
      src("El Heraldo de México — Marina asegura 1.2 toneladas de presunta cocaína frente a las costas de Chiapas en Navidad", "https://heraldodemexico.com.mx/nacional/2026/12/26/marina-asegura-12-toneladas-de-presunta-cocaina-frente-a-las-costas-de-chiapas-en-navidad-2938856.html"),
      src("N+ — Marina decomisa más de una tonelada de posible cocaína frente a costas de Chiapas", "https://www.nmas.com.mx/chiapas/seguridad/marina-decomisa-mas-de-una-tonelada-de-posible-cocaina-frente-a-costas-de-chiapas/"),
      src("Político MX — Marina asegura más de 1.2 toneladas de presunta cocaína en Chiapas", "https://politico.mx/2026/12/26/marina-asegura-mas-de-12-toneladas-de-presunta-cocaina-en-chiapas/"),
      src("Noticaribe — Marina asegura 1.2 toneladas de presunta cocaína frente a Chiapas durante Navidad", "https://noticaribe.com.mx/2026/12/26/marina-asegura-1-2-toneladas-de-presunta-cocaina-frente-a-chiapas-durante-navidad/"),
      src("Proyecto Puente — Marina asegura 1.2 toneladas de presunta cocaína durante Navidad", "https://proyectopuente.com.mx/2026/12/26/marina-asegura-1-2-toneladas-de-presunta-cocaina-durante-navidad-frente-a-las-costas-de-chiapas"),
      src("La Razón de México — Marina asegura más de una tonelada de cocaína frente a costas de Chiapas", "https://www.razon.com.mx/mexico/2026/12/26/marina-asegura-mas-de-una-tonelada-de-cocaina-frente-a-costas-de-chiapas/"),
      src("La Razón de México — La Marina consigue su sexto mayor decomiso de cocaína (1 jul 2026)", "https://www.razon.com.mx/mexico/2026/07/01/marina-asegura-12-toneladas-de-cocaina-frente-a-costa-de-chiapas-hay-8-detenidos/"),
      src("El Universal — Marina asegura más de 1 tonelada de cocaína; detiene a ocho personas (julio)", "https://www.eluniversal.com.mx/estados/secretaria-de-marina-asegura-mas-de-1-tonelada-de-cocaina-frente-a-costas-de-chiapas-detiene-a-ocho-personas/"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2026-12-26T19:55:00Z", updatedAt: "2026-12-27T12:55:00Z", slug: "hezbola-bloquea-carretera-aeropuerto-beirut-26-diciembre-vuelo-doha-cancelado", kind: "noticia",
    title: "Simpatizantes de Hezbolá bloquean los accesos al aeropuerto de Beirut tras la pausa de Navidad",
    subtitle: "Los pasajeros cruzaron a pie entre barricadas de tierra. Middle East Airlines canceló un vuelo a Doha.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["LBN"], tags: ["Líbano", "Hezbolá", "Beirut", "aeropuerto", "protestas", "desarme"],
    summary: [
      "El bloqueo empezó alrededor del mediodía del sábado 26 y seguía horas después.",
      "Es la protesta más larga del grupo ante el aeropuerto, según The Times of Israel.",
      "El detonante es un caso judicial por explosivos y el plan para desarmar a Hezbolá.",
    ],
    body: `[HECHO] Simpatizantes de Hezbolá bloquearon este sábado 26 de diciembre la carretera que lleva al aeropuerto internacional Rafic Hariri de Beirut, con barricadas de tierra y neumáticos encendidos, según Anadolu, Arab News e Infobae (EFE).

[HECHO] La protesta comenzó hacia el mediodía y retomó una campaña que el grupo había suspendido dos días por Navidad. Seis horas más tarde la vía seguía cerrada, según The Times of Israel, que la describe como la más larga ante el aeropuerto.

## Efecto en los vuelos

[HECHO] Los viajeros tuvieron que caminar para llegar a la terminal, con ayuda de soldados libaneses, según The National y Prensa Latina.

[HECHO] Middle East Airlines canceló su vuelo de la noche a Doha «por las circunstancias actuales», según The National y The Times of Israel. Otros vuelos seguían programados.

## Qué reclaman

[HECHO] Las protestas llevan más de tres semanas. Rechazan que el gobierno enviara a una instancia judicial de alto nivel el caso de unos explosivos incautados a Hezbolá, y también las medidas para desarmar al grupo, según Arab News y Prensa Latina.

[DECLARACIÓN: comité organizador de la protesta] Acusó a las autoridades de someterse a «dictados extranjeros», según Anadolu y Prensa Latina.

## La lectura

[ANÁLISIS] El aeropuerto es el punto más sensible que Hezbolá puede tocar sin usar las armas. Es la principal puerta aérea del país y en estas fechas recibe a miles de libaneses que viven fuera. Cerrar su acceso unas horas daña la economía y muestra que el Estado no controla del todo su propia entrada.

[ANÁLISIS] La táctica también tiene un costo para el grupo. Perjudica a viajeros de todas las comunidades y puede reforzar el argumento del gobierno de que solo el Estado debe tener fuerza armada.

## Qué sigue

[HECHO] Actualización del domingo 27: los manifestantes suspendieron el bloqueo tras unas 18 horas para que la gente asistiera al funeral del jefe militar de Hezbolá, y el aeropuerto reanudó los vuelos, según L'Orient Today y Türkiye Today. La suspensión es temporal. El miércoles 23, el ejército despejó las vías después de otro bloqueo.

[ANÁLISIS] El punto por vigilar es si el ejército retira las barricadas por la fuerza. Hasta ahora ha buscado evitar un choque directo, y un enfrentamiento con heridos cambiaría la crisis.`,
    context: "El gobierno libanés se comprometió a desarmar a Hezbolá tras la guerra con Israel. El 20 de diciembre, el grupo realizó en Beirut su mayor manifestación contra el gobierno.",
    whyItMatters: "La disputa por las armas de Hezbolá ya afecta la conexión aérea del país.",
    consequences: "Nuevos cierres pueden provocar más cancelaciones y aumentar el riesgo de choques con el ejército.",
    mexicoImpact: "México tiene una comunidad numerosa de origen libanés. Quien viaje a Beirut en estas fechas debe confirmar su vuelo y calcular más tiempo para llegar a la terminal.",
    mapEvent: { lat: 33.8209, lng: 35.4884, kind: "tension", label: "Aeropuerto Rafic Hariri, Beirut" },
    sources: [
      src("The National — Beirut airport road blocked by Hezbollah protesters as airline cancels flight", "https://www.thenationalnews.com/news/mena/2026/12/26/beirut-airport-road-blocked-by-hezbollah-protesters-as-airline-cancels-flight/"),
      src("Arab News — Hezbollah supporters block Beirut airport as anti-govt protests resume", "https://www.arabnews.com/middle-east/hezbollah-supporters-block-beirut-airport-as-anti-govt-protests-resume-3017849"),
      src("The Times of Israel — Hezbollah stages longest sit-in yet outside Beirut airport", "https://www.timesofisrael.com/liveblog_entry/hezbollah-stages-longest-sit-in-yet-outside-beirut-airport-disrupting-travelers-access/"),
      src("Anadolu — Hezbollah supporters block Beirut airport road as protests resume", "https://aa.com.tr/en/middle-east/hezbollah-supporters-block-beirut-airport-road-as-protests-resume/4171775"),
      src("Infobae (EFE) — Adeptos de Hizbulá retoman protestas y bloquean la carretera al aeropuerto de Beirut", "https://www.infobae.com/america/agencias/2026/12/26/adeptos-de-hizbula-retoman-protestas-y-bloquean-la-carretera-al-aeropuerto-de-beirut/"),
      src("Prensa Latina — Protestas de Hezbolá bloquean acceso al aeropuerto de Beirut", "https://www.prensa-latina.cu/2026/12/26/protestas-de-hezbola-bloquean-acceso-al-aeropuerto-de-beirut/"),
      src("Al Jazeera — Lebanon's army reopens Beirut's roads after Hezbollah protests continue (23 dic)", "https://www.aljazeera.com/news/2026/12/23/hezbollah-supporters-block-many-roads-in-lebanons-beirut"),
      src("L'Orient Today — Hezbollah suspends Beirut airport blockade to allow military chief's funeral", "https://today.lorientlejour.com/article/1558909/hezbollah-suspends-beirut-airport-blockade-to-allow-military-chiefs-funeral.html"),
      src("Türkiye Today — Beirut airport resumes flights after Hezbollah suspends 18-hour blockade", "https://www.turkiyetoday.com/region/beirut-airport-resumes-flights-after-hezbollah-suspends-18-hour-blockade-3235335"),
    ],
    developing: false, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-26T19:55:00Z", eventDate: "2026-12-24T08:00:00Z", slug: "cdmx-asesinan-el-dramas-hijo-fundador-union-tepito-barberia-dos-detenidos", kind: "noticia",
    title: "Asesinan en una barbería de la CDMX a «El Dramas», hijo de un fundador señalado de La Unión Tepito",
    subtitle: "Hay dos detenidos y dos heridos. Circulan mensajes de represalia contra La Anti-Unión.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Ciudad de México", "La Unión Tepito", "La Anti-Unión", "Venustiano Carranza", "seguridad", "homicidio"],
    summary: [
      "El ataque fue la madrugada del jueves 24 de diciembre en la calle San Antonio Tomatlán.",
      "La policía capitalina detuvo a un hombre y una mujer como probables responsables.",
      "Las autoridades investigan si el caso forma parte de la disputa entre grupos rivales.",
    ],
    body: `[HECHO] Edwin Osvaldo «N», alias «El Dramas», murió después de un ataque a balazos dentro de una barbería de la calle San Antonio Tomatlán, en la Ciudad de México, la madrugada del jueves 24 de diciembre, según Milenio, Infobae y Ovaciones.

[HECHO] Los agresores entraron hacia las 2:00 y dispararon contra los presentes. La víctima fue llevada a un hospital, donde falleció. Otros dos hombres resultaron heridos, según Milenio y Telediario.

[EN DESARROLLO] Los medios no coinciden en la alcaldía. Milenio y Ovaciones sitúan el local en Venustiano Carranza; El Gráfico, en la colonia Centro, alcaldía Cuauhtémoc.

## Los detenidos

[HECHO] Policías capitalinos detuvieron cerca del lugar a dos personas, identificadas como Isaías «N» y Raquel «N», según Milenio y Telediario. Fueron presentadas como probables responsables. Su situación jurídica no se ha dado a conocer y se presume su inocencia mientras un juez no resuelva lo contrario.

## Quién era

[HECHO] Era hijo de Raúl Rojas, alias «Mi Jefe», a quien las autoridades señalan como uno de los fundadores de La Unión Tepito, según Milenio e Infobae.

[EN DESARROLLO] Tras el homicidio circularon mensajes de represalia contra integrantes de La Anti-Unión, atribuidos al padre y a otros presuntos mandos, según Infobae y Telediario. Argus Global 360 no los reproduce.

## Por qué preocupa

[HECHO] Las autoridades investigan si el ataque se relaciona con la disputa entre La Unión Tepito y La Anti-Unión, según Infobae y Ovaciones.

[ANÁLISIS] El parentesco de la víctima eleva el riesgo de venganza, pero no prueba quién ordenó el ataque ni por qué. Conviene separar las dos cosas: hay detenidos por el homicidio, y hay una hipótesis sobre el conflicto entre grupos que todavía nadie ha demostrado.

[ANÁLISIS] El lugar también cuenta. Un ataque en un negocio abierto al público pone en riesgo a clientes y trabajadores que nada tienen que ver con esa disputa. En esa zona hay además una actividad comercial intensa en fin de año.

## Qué sigue

[ANÁLISIS] Lo primero será saber si un juez vincula a proceso a los detenidos y qué móvil sostiene la Fiscalía capitalina. Lo segundo, si la policía refuerza la vigilancia en Venustiano Carranza y Cuauhtémoc, las dos alcaldías que mencionan los reportes.`,
    context: "La Unión Tepito y su escisión, conocida como La Anti-Unión, se disputan desde hace años la extorsión y la venta de droga en el centro de la capital.",
    whyItMatters: "Puede abrir un ciclo de represalias en una de las zonas comerciales más concurridas del país.",
    consequences: "Posibles nuevos ataques y más presencia policial en el centro de la ciudad.",
    mexicoImpact: "Los comerciantes y habitantes del centro son los más expuestos, tanto por la violencia como por la extorsión que financia a estos grupos.",
    mapEvent: { lat: 19.4305, lng: -99.1205, kind: "evento", label: "Calle San Antonio Tomatlán, CDMX (ubicación aproximada)" },
    sources: [
      src("Milenio — Asesinan a El Dramas, hijo de líder fundador de La Unión Tepito", "https://www.milenio.com/policia/asesinan-el-dramas-hijo-lider-fundador-la-union-tepito"),
      src("Infobae — Asesinan a 'El Dramas', hijo de fundador de La Unión Tepito, y su padre advierte venganza en CDMX", "https://www.infobae.com/mexico/2026/12/26/asesinan-a-el-dramas-hijo-de-fundador-de-la-union-tepito-y-su-padre-advierte-venganza-en-cdmx/"),
      src("Ovaciones — Asesinan a \"El Dramas\" en una barbería de CDMX", "https://ovaciones.com/noticias/cdmx/asesinan-a-el-dramas-su-padre-es-uno-de-los-fundadores-de-la-union-tepito/1018853"),
      src("Telediario — Asesinan a El Dramas, hijo de Mi Jefe, fundador de Unión Tepito", "https://www.telediario.mx/policia/asesinan-a-el-dramas-hijo-de-mi-jefe-fundador-union-tepito-en-cdmx"),
      src("El Gráfico — Asesinan a El Dramas, hijo de un fundador de La Unión Tepito, en la Cuauhtémoc", "https://www.elgrafico.mx/la-roja/2026/12/26/no-mas-dramas-asesinan-a-el-dramas-hijo-de-un-fundador-de-la-union-tepito-en-la-cuauhtemoc/"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2026-12-26T19:55:00Z", slug: "iran-tercer-buque-tanque-mina-ormuz-26-diciembre-sin-verificar", kind: "noticia",
    title: "Irán reporta otro buque tanque en llamas por una mina junto a Ormuz; no hay verificación independiente",
    subtitle: "La marina iraní habla de un tercer barco desde el viernes por la noche, pero los conteos difieren y ningún buque ha sido identificado.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["IRN", "USA"], tags: ["Irán", "Ormuz", "minas", "buques tanque", "CENTCOM", "petróleo"],
    summary: [
      "Teherán dice que el barco entró en una zona prohibida al este del estrecho.",
      "Reuters no pudo verificar los reportes.",
      "El 13 de diciembre, Estados Unidos desmintió una afirmación parecida.",
    ],
    body: `[DECLARACIÓN: Marina de Irán] Un tercer buque tanque se incendió la madrugada de este sábado 26 de diciembre tras chocar con una mina naval al este del estrecho de Ormuz, según el comunicado iraní recogido por Investing.com, Yeni Şafak y Report. Teherán sostiene que el barco ignoró advertencias y entró en una zona prohibida.

[HECHO] El comunicado no identifica el buque ni informa de víctimas, según Yeni Şafak y Report.

## Los números no cuadran

[EN DESARROLLO] El conteo cambia según el organismo iraní y la hora. La marina habla de tres barcos desde la noche del viernes; otros partes iraníes mencionan cuatro o cinco. Argus Global 360 no da un total.

[HECHO] No hay confirmación externa. Reuters no pudo verificar los reportes y el Comando Central de Estados Unidos (CENTCOM) no había comentado estos últimos incidentes, según MLQ. Los demás reportes consultados atribuyen todo a la versión iraní.

## Lo que dijo antes Washington

[DECLARACIÓN: CENTCOM, 13 de diciembre] Ante una afirmación iraní similar, aseguró que ningún barco ha chocado con minas en las rutas de tránsito reconocidas internacionalmente en Ormuz, según Middle East Eye y National Security Journal.

[ANÁLISIS] Las dos versiones podrían no contradecirse del todo. CENTCOM se refirió a las rutas reconocidas, e Irán dice que los barcos estaban en zonas que él mismo prohíbe. Ese matiz no confirma la versión iraní, pero muestra que ambos eligen con cuidado sus palabras.

## Por qué leerlo con cautela

[ANÁLISIS] A Teherán le conviene que las navieras crean que hay minas. Aunque ninguna estallara, el temor basta para subir el precio de los seguros y alejar barcos. Y hablar de minas, no de un ataque, traslada la culpa a quien navegó por ahí.

[ANÁLISIS] Tampoco hay que descartar los incendios. En la zona se han reportado ataques reales contra buques durante todo el mes. Lo que falta es saber qué barcos fueron, dónde estaban y qué los dañó.

## Qué sigue

[ANÁLISIS] La prueba vendrá de los avisos marítimos, las imágenes satelitales y los dueños de los barcos. El mercado petrolero, cerrado el fin de semana, dará su lectura cuando se reanude la negociación.

${INVEST}`,
    context: "Irán restringe el paso por Ormuz desde que empezó la guerra con Estados Unidos e Israel, en febrero de 2026. El 23 de diciembre hizo una afirmación parecida que tampoco fue verificada.",
    whyItMatters: "Por Ormuz pasa una parte importante del petróleo que se transporta por mar en el mundo.",
    consequences: "Si se confirma, subirían los seguros y los fletes. Si no, queda como parte de la guerra de información en torno al estrecho.",
    mexicoImpact: "Los sobresaltos en Ormuz mueven el precio internacional del crudo, que influye en los ingresos de Pemex y en el costo de la gasolina importada.",
    heroImage: photo("ormuz", "Mapa del estrecho de Ormuz. Imagen de referencia, no muestra el incidente descrito."),
    mapEvent: { lat: 25.9, lng: 57.0, kind: "tension", label: "Este del estrecho de Ormuz (ubicación de referencia)" },
    sources: [
      src("Investing.com — Iran says third tanker on fire after mine strike east of Hormuz", "https://www.investing.com/news/economy-news/iran-says-third-tanker-on-fire-after-mine-strike-east-of-hormuz-5104140"),
      src("Yeni Şafak — Iran says third oil tanker caught fire after striking naval mine", "https://en.yenisafak.com/world/iran-says-third-oil-tanker-caught-fire-after-striking-naval-mine-3727063"),
      src("Report — Iranian Navy says third oil tanker catches fire near Strait of Hormuz", "https://report.az/en/other-countries/iranian-navy-says-third-oil-tanker-catches-fire-near-strait-of-hormuz"),
      src("Al Jazeera — Iran says oil tanker ablaze after sea mine collision in Hormuz", "https://www.aljazeera.com/video/newsfeed/2026/12/26/iran-says-oil-tanker-ablaze-after-sea-mine-collision-in-hormuz"),
      src("MLQ — Iran says more tankers hit mines near Hormuz, with no outside confirmation", "https://mlq.ai/news/iran-says-more-tankers-hit-mines-near-hormuz-with-no-outside-confirmation/"),
      src("Middle East Eye — US Centcom refutes IRGC claims that five tankers hit naval mines in Hormuz (13 dic)", "https://www.middleeasteye.net/live-blog/live-blog-update/us-centcom-refutes-irgc-claims-five-tankers-hit-naval-mines-hormuz-today"),
      src("National Security Journal — Iran Just Got Handed a Flat Denial From CENTCOM", "https://nationalsecurityjournal.org/iran-just-got-handed-a-flat-denial-from-centcom-no-ships-have-ever-hit-sea-mines-in-the-recognized-shipping-lanes-through-hormuz/"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-26T19:55:00Z", eventDate: "2026-12-24T12:00:00Z", slug: "tribunal-amsterdam-prohibe-venta-gafas-inteligentes-meta-paises-bajos-privacidad", kind: "noticia",
    title: "Un tribunal de Ámsterdam ordena a Meta dejar de vender sus gafas con cámara en Países Bajos",
    subtitle: "También le prohíbe usar grabaciones de residentes para entrenar inteligencia artificial. La empresa anunció que apelará.",
    category: "tecnologia", regions: ["europa"], countries: ["NLD", "USA"], tags: ["Meta", "gafas inteligentes", "Ray-Ban", "privacidad", "RGPD", "inteligencia artificial"],
    summary: [
      "La decisión es del jueves 24 de diciembre y se aplica de inmediato.",
      "La multa por incumplir es de 100 mil euros al día, con tope de 10 millones, desde el 18 de enero.",
      "Es una medida provisional: no prohíbe usar las gafas que la gente ya compró.",
    ],
    body: `[HECHO] El Tribunal de Distrito de Ámsterdam ordenó el jueves 24 de diciembre a Meta que deje de vender en Países Bajos sus gafas con cámara, según Quartz, PetaPixel y Yahoo News. La orden abarca los modelos de las marcas Ray-Ban, Oakley y Meta.

[HECHO] El tribunal consideró que la empresa no demostró una base legal suficiente para tratar los datos personales de quienes aparecen en las grabaciones, como exige el Reglamento General de Protección de Datos (RGPD) europeo, según CEA y The Firewall, una de las organizaciones demandantes.

## Lo que incluye la orden

[HECHO] Meta tampoco puede procesar grabaciones de residentes en Países Bajos hechas con las gafas, ni usarlas para entrenar inteligencia artificial, mientras no tenga una base legal válida, según Quartz y The Firewall.

[HECHO] Si no cumple, pagará 100 mil euros por día desde el 18 de enero, con un máximo de 10 millones, según International Business Times y The Firewall.

[HECHO] El tribunal rechazó las demandas contra EssilorLuxottica, el fabricante de lentes asociado con Meta, según Quartz y Techaeris.

## Lo que no dice

[HECHO] Es un fallo en un procedimiento urgente, no una sentencia definitiva. No prohíbe tener o usar gafas ya compradas ni afecta la venta en otros países, según Recording Law y Legal Desire.

[DECLARACIÓN: Meta] La compañía dijo que apelará. Afirma que el fallo se basa en una evaluación incorrecta de su producto y que las gafas cumplen el RGPD, según Quartz y Yahoo News.

## Por qué va más allá de un país

[ANÁLISIS] La discusión no es si alguien puede llevar una cámara en la cara. Es quién responde por los datos de las personas grabadas sin haberlo aceptado. Un teléfono se nota cuando graba; unas gafas de aspecto normal, mucho menos.

[ANÁLISIS] El RGPD es el mismo en toda la Unión Europea. El fallo no obliga a tribunales de otros países, pero les da un argumento ya elaborado. Las organizaciones de consumidores pueden intentar repetirlo.

## Qué sigue

[ANÁLISIS] La apelación dirá si la prohibición se mantiene. La fecha por observar es el 18 de enero, cuando empezarían las multas. Antes de eso sabremos si Meta retira el producto o cambia la forma en que trata las grabaciones.`,
    context: "La demanda fue presentada por las organizaciones Offlimits y The Firewall, junto con la asociación de consumidores Consumentenbond.",
    whyItMatters: "Es una de las primeras decisiones judiciales que frena la venta de gafas inteligentes por motivos de privacidad.",
    consequences: "Puede impulsar demandas similares en Europa y obligar a los fabricantes a cambiar cómo avisan que están grabando.",
    mexicoImpact: "El fallo no se aplica en México. La pregunta de fondo sí: la ley mexicana de datos personales también exige informar y, en muchos casos, pedir consentimiento para tratar la imagen de una persona.",
    mapEvent: { lat: 52.3676, lng: 4.9041, kind: "evento", label: "Ámsterdam, Países Bajos" },
    sources: [
      src("Quartz — Meta will appeal a Dutch court ban on selling its smart glasses over privacy concerns", "https://qz.com/meta-appeal-dutch-court-smart-glasses-ban-122426"),
      src("PetaPixel — Dutch Court Orders Meta to Halt Smart Glasses Sales Over Privacy Fears", "https://petapixel.com/2026/12/24/dutch-court-orders-meta-to-halt-smart-glasses-sales-over-privacy-fears/"),
      src("Yahoo News — Dutch Court Orders Meta to Pull Smart Glasses From Sale in the Netherlands", "https://www.yahoo.com/news/world/articles/dutch-court-orders-meta-pull-155929967.html"),
      src("The Firewall — Offlimits and The Firewall Win: Judge Bans Meta Glasses Effective Immediately", "https://www.thefirewall.eu/en/articles/offlimits-en-the-firewall-winnen-kort-geding-rechter-verbiedt-meta-bril-per-direct"),
      src("International Business Times — Meta Smart Glasses Ban in the Netherlands Puts Firm at Risk of €100,000-a-Day Penalty", "https://www.ibtimes.co.uk/dutch-court-meta-smart-glasses-ban-privacy-1840842"),
      src("CEA — Amsterdam court suspends sales of Meta's smart glasses on privacy grounds", "https://ceadigilaw.org/en/blog/amsterdam-court-suspends-meta-smart-glasses-sales/"),
      src("Techaeris — Dutch Court Bans Meta Glasses Sales in the Netherlands", "https://techaeris.com/2026/12/26/dutch-court-bans-meta-glasses/"),
      src("Recording Law — Dutch Court Bans Meta Glasses Sales in Interim Privacy Ruling", "https://www.recordinglaw.com/news/netherlands-court-bans-meta-glasses-sales/"),
      src("Legal Desire — Meta Smart Glasses Ban: Amsterdam Court Halts Ray-Ban Meta Sales", "https://legaldesire.com/meta-smart-glasses-ban-netherlands/"),
    ],
    authorName: DESK, authorRole: "Tecnología",
  },
  {
    at: "2026-12-26T19:55:00Z", eventDate: "2026-12-24T12:00:00Z", slug: "google-descubre-puerta-trasera-anacron-linux-debian-ubuntu-26-10-como-actualizar", kind: "noticia",
    title: "Google descubre una puerta trasera de un año en Anacron, un programa de Linux: a quién afecta y qué hacer",
    subtitle: "Alcanza a Ubuntu 26.10 y a ramas de prueba de Debian. Las versiones estables más usadas no están afectadas.",
    category: "tecnologia", regions: ["estados-unidos-canada"], countries: ["USA"], tags: ["Linux", "Debian", "Ubuntu", "Anacron", "Google", "ciberseguridad"],
    summary: [
      "El código malicioso se introdujo en diciembre de 2025 y permitía ejecutar programas con permisos de administrador.",
      "Ya hay versiones corregidas para Debian y Ubuntu.",
      "No se sabe si alguien llegó a usarlo en un ataque.",
    ],
    body: `[HECHO] Google informó del hallazgo de una puerta trasera en Anacron, un programa que ejecuta tareas programadas en sistemas Linux, según The Hacker News, BleepingComputer y LWN. El código llevaba alrededor de un año en los paquetes de Debian: se incorporó en diciembre de 2025.

[HECHO] El fallo permite que alguien que ya tiene acceso limitado a un equipo ejecute código como administrador (root), según BleepingComputer y Tenable. Lleva el identificador CVE-2026-159651.

## A quién afecta

[HECHO] Las versiones comprometidas van de la 2.3-46 a la 2.3-53. Se distribuyeron en las ramas de desarrollo y prueba de Debian y en Ubuntu 26.10, según el registro de seguridad de Debian y Tenable. Kali Linux también figura entre los sistemas afectados, según BleepingComputer y Tenable.

[HECHO] Debian 12 y 13, así como Ubuntu 24.04 LTS y 26.04 LTS, no están afectados, según Tenable y Shattered.

## Qué hacer

[HECHO] La versión corregida es la 2.3-53.1 en Debian y la 2.3-50ubuntu1.1 en Ubuntu 26.10, según Tenable y Corgea.

- Para ver la versión instalada: \`dpkg -s anacron | grep Version\`
- Para actualizar: \`sudo apt update && sudo apt upgrade\`

[ANÁLISIS] Actualizar cierra la puerta, pero no revela si alguien entró antes. En un equipo con Ubuntu 26.10 que comparten varias personas o que guarda claves importantes, conviene revisar también los accesos recientes.

## Lo que falta saber

[EN DESARROLLO] No está claro si la puerta trasera se usó en ataques reales, según BleepingComputer y Tenable. Tampoco se conoce qué hacía exactamente el programa que debía activar.

[ANÁLISIS] El alcance práctico es menor de lo que sugiere el titular, porque hace falta tener ya acceso al equipo. Lo grave es otra cosa: el código entró disfrazado de una corrección normal y nadie lo notó en un año. El caso recuerda al de XZ Utils, en 2024, cuando otra puerta trasera llegó a versiones de prueba de Linux.

## Qué sigue

[ANÁLISIS] La investigación tendrá que aclarar cómo se aprobó el cambio y si la misma cuenta tocó otros programas. Es probable que se reabra el debate sobre cuánta infraestructura crítica depende de proyectos que mantienen muy pocas personas.`,
    context: "Debian es la base de muchas otras distribuciones de Linux, entre ellas Ubuntu y Kali. Lo que entra en sus ramas de prueba suele llegar meses después a otros sistemas.",
    whyItMatters: "Linux mueve buena parte de los servidores del mundo, y un cambio malicioso en una pieza pequeña puede propagarse a millones de equipos.",
    consequences: "Se esperan auditorías a otros paquetes y controles más estrictos sobre quién puede modificar el código.",
    mexicoImpact: "Empresas, universidades y dependencias mexicanas usan Debian y Ubuntu. Quien tenga Ubuntu 26.10 o ramas de prueba de Debian debe actualizar cuanto antes.",
    sources: [
      src("The Hacker News — Google Uncovers Linux Backdoor Hidden in Anacron Package Shipped with Ubuntu and Debian", "https://thehackernews.com/2026/12/google-uncovers-linux-backdoor-hidden.html"),
      src("BleepingComputer — Google finds year-old Anacron backdoor affecting Debian, Ubuntu, Kali Linux", "https://www.bleepingcomputer.com/news/security/google-finds-year-old-anacron-backdoor-affecting-debian-ubuntu-kali-linux/"),
      src("LWN — Anacron backdoor discovered in Debian", "https://lwn.net/Articles/1116500/"),
      src("Tenable — CVE-2026-159651: anacron backdoor FAQ", "https://www.tenable.com/blog/cve-2026-159651-frequently-asked-questions-about-the-anacron-supply-chain-backdoor"),
      src("Debian Security Tracker — CVE-2026-159651", "https://security-tracker.debian.org/tracker/CVE-2026-159651"),
      src("Corgea — Anacron root backdoor: which Debian and Ubuntu packages are affected?", "https://corgea.com/research/anacron-root-backdoor-cve-2026-159651-december-2026"),
      src("Shattered — Anacron Root Backdoor: Ubuntu 26.10 Hit, 26.04 LTS Safe", "https://shattered.io/anacron-root-backdoor-cve-2026-159651-ubuntu-26-10-debian-forky-sid-dec-25/"),
    ],
    developing: true, authorName: DESK, authorRole: "Tecnología",
  },
  {
    at: "2026-12-27T01:56:00Z", updatedAt: "2026-12-27T12:55:00Z", slug: "israel-ataca-bilal-abu-issa-jefe-estado-mayor-hezbola-sur-beirut", kind: "noticia", featured: true,
    title: "Israel mata al jefe del Estado Mayor de Hezbolá cerca de Beirut; el grupo lo confirma",
    subtitle: "El objetivo fue Bilal Abu Issa. Es el bombardeo más cercano a la capital libanesa desde el alto el fuego de junio.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["LBN", "ISR"], tags: ["Israel", "Hezbolá", "Bilal Abu Issa", "Beirut", "Líbano", "alto el fuego"],
    summary: [
      "El ataque alcanzó un edificio en Dohat al-Hoss, al sur de Beirut, el sábado 26.",
      "Hezbolá confirmó el domingo 27 la muerte de Abu Issa.",
      "Estados Unidos recibió aviso previo, según medios israelíes.",
    ],
    body: `[HECHO] El ejército de Israel informó este sábado 26 de diciembre que atacó a Bilal Abu Issa, a quien identifica como jefe del Estado Mayor de Hezbolá, en Dohat al-Hoss, una zona residencial al sur de Beirut, según CBS News, The Jerusalem Post e Ynet.

[HECHO] Es el ataque israelí más cercano a la capital libanesa desde el alto el fuego de junio, según AP (vía CTV News) y Türkiye Today.

## ¿Murió Abu Issa?

[HECHO] Actualización del domingo 27: Hezbolá confirmó su muerte, según i24NEWS, Axios y Middle East Eye. El grupo lo identifica como Mohammad Ali Sharaf, conocido como Hajj Abu Issa. Cuando se publicó esta nota, el ejército israelí solo decía que probablemente había muerto.

[EN DESARROLLO] Tampoco hay un balance oficial de víctimas. Al Jazeera habla del comandante y otras dos personas muertas; elDiario.es, de al menos nueve víctimas más. Argus Global 360 no da una cifra única.

## Quién es

[HECHO] Abu Issa ocupa el cargo desde noviembre de 2025. Sustituyó a Haytham Ali Tabatabai, a quien Israel mató ese mes en otro bombardeo en Beirut, según El Informador (EFE) e Israel National News.

[DECLARACIÓN: ejército de Israel] Sostiene que dirigía la reconstrucción militar del grupo y que planeaba ataques, según The Times of Israel y El Informador (EFE). Es la versión de una de las partes y no está verificada de forma independiente.

## El momento

[HECHO] El ataque llegó el mismo día en que simpatizantes de Hezbolá bloquearon los accesos al aeropuerto de Beirut en protesta contra el gobierno libanés y su plan de desarme.

[HECHO] Israel avisó a Estados Unidos antes de actuar, según The Jerusalem Post e Israel National News. Un funcionario israelí dijo al primero de esos medios que fue una notificación, no una petición de permiso.

[ANÁLISIS] La coincidencia complica al gobierno de Líbano. Intenta convencer a Hezbolá de entregar las armas con el argumento de que el Estado puede proteger al país. Un bombardeo a las puertas de la capital da al grupo la razón contraria para conservarlas, aunque también muestra que su mando sigue expuesto.

[ANÁLISIS] Para Israel, el cálculo parece ser que Hezbolá está demasiado ocupado en su pulso interno para responder con fuerza. Es una apuesta: una represalia contra el norte israelí pondría en riesgo lo que queda del alto el fuego.

## Qué sigue

[ANÁLISIS] Con la muerte ya confirmada, hay dos señales por vigilar: si Hezbolá responde y qué dice Washington, que medió en la tregua. El tono del grupo en las próximas horas indicará si lo trata como un golpe aislado o como el fin del acuerdo.`,
    context: "Israel y Hezbolá pactaron un alto el fuego en junio de 2026. Israel ha seguido atacando el sur de Líbano y mantiene tropas en parte de esa zona.",
    whyItMatters: "Golpea a la cúpula militar de Hezbolá y pone a prueba la tregua en plena crisis política libanesa.",
    consequences: "Puede provocar represalias, nuevos bombardeos cerca de Beirut y más tensión entre Hezbolá y el gobierno.",
    mexicoImpact: "México tiene una comunidad numerosa de origen libanés. Una escalada afectaría los viajes de fin de año y sumaría presión a los precios del petróleo.",
    mapEvent: { lat: 33.79, lng: 35.48, kind: "conflicto", label: "Dohat al-Hoss, al sur de Beirut (ubicación aproximada)" },
    sources: [
      src("CBS News — Israel says it targeted Hezbollah's chief of staff in strike south of Beirut", "https://www.cbsnews.com/news/israel-strike-targets-hezbollah-chief-bilal-abu-issa/"),
      src("The Jerusalem Post — IDF strikes Hezbollah chief of staff near Beirut, notified US in advance", "https://www.jpost.com/israel-news/defense-news/article-919420"),
      src("Ynet — IDF targets Hezbollah chief of staff in rare strike near Beirut", "https://www.ynetnews.com/article/sjgds5azql"),
      src("CTV News (AP) — Israel says it targets Hezbollah official in the first strike near the Lebanese capital in months", "https://www.ctvnews.ca/world/article/israel-says-it-targets-hezbollah-official-in-the-first-strike-near-the-lebanese-capital-in-months/"),
      src("The Times of Israel — Hezbollah military chief was target of Beirut-area strike, was likely killed", "https://www.timesofisrael.com/liveblog_entry/idf-says-hezbollah-military-chief-was-target-of-beirut-area-strike-was-likely-killed/"),
      src("El Informador — Israel ataca al jefe de Estado Mayor de Hezbolá en la periferia sur de Beirut", "https://www.informador.mx/internacional/israel-ataca-al-jefe-de-estado-mayor-de-hezbola-en-la-periferia-sur-de-beirut-20261226-0048.html"),
      src("Israel National News — From Radwan deputy to Hezbollah chief of staff: Who is Bilal Abu Issa?", "https://www.israelnationalnews.com/news/439610"),
      src("Türkiye Today — Israeli army strikes Hezbollah figure near Beirut in first attack since ceasefire", "https://www.turkiyetoday.com/region/israeli-army-strikes-hezbollah-figure-near-beirut-in-first-attack-since-ceasefire-3235317"),
      src("France 24 — Israel asegura haber atacado al jefe del Estado Mayor de Hezbolá en un bombardeo cerca de Beirut", "https://www.france24.com/es/medio-oriente/20261226-israel-atac%C3%B3-y-elimin%C3%B3-al-jefe-del-estado-mayor-de-hezbol%C3%A1-en-un-bombardeo-cerca-de-beirut"),
      src("i24NEWS — Hezbollah confirms chief of staff killed in Israeli strike south of Beirut", "https://www.i24news.tv/en/news/israel/defense/artc-hezbollah-confirms-chief-of-staff-killed-in-israeli-strike-south-of-beirut"),
      src("Axios — Hezbollah confirms its top military commander was assassinated by Israel", "https://www.axios.com/2026/12/26/israel-targets-hezbollah-commander"),
      src("Middle East Eye — Hezbollah confirms chief of staff Bilal Abou Issa killed in Israeli strike", "https://www.middleeasteye.net/live-blog/live-blog-update/hezbollah-confirms-chief-staff-bilal-abou-issa-killed-israeli-strike"),
      src("Al Jazeera — Israel pounds Lebanon's Bekaa after killing top Hezbollah commander", "https://www.aljazeera.com/news/2026/12/27/israel-pounds-lebanons-bekaa-after-killing-top-hezbollah-commander"),
      src("elDiario.es — Hizbulá confirma el asesinato de su jefe del Estado Mayor", "https://www.eldiario.es/internacional/hizbula-confirma-asesinato-jefe-mayor-levanta-bloqueos-libano_1_13760282.html"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-27T01:56:00Z", slug: "polonia-dron-probablemente-ruso-cae-mietkie-kolonia-hrubieszow", kind: "noticia",
    title: "Un dron probablemente ruso cae en Polonia; Varsovia cree que lo desvió la defensa ucraniana",
    subtitle: "El aparato voló unos dos minutos y medio en espacio aéreo polaco y cayó en un campo cerca de Hrubieszów, sin heridos.",
    category: "europa", regions: ["europa", "rusia-ucrania"], countries: ["POL", "RUS", "UKR"], tags: ["Polonia", "dron", "Rusia", "OTAN", "Donald Tusk", "Hrubieszów"],
    summary: [
      "El mando polaco informó de la violación de su espacio aéreo a las 19:24, hora local, del sábado 26.",
      "El ministro de Defensa dice que todo apunta a que fuerzas ucranianas interrumpieron su vuelo.",
      "Dos días antes, Finlandia derribó un objeto que considera un misil de crucero ruso.",
    ],
    body: `[HECHO] Un dron que las autoridades consideran probablemente ruso entró este sábado 26 de diciembre en el espacio aéreo de Polonia y se estrelló en Miętkie-Kolonia, unos 13 kilómetros al sur de Hrubieszów, cerca de la frontera con Ucrania, según Rzeczpospolita, Interia y Anadolu.

[HECHO] El Mando Operativo polaco informó de la incursión a las 19:24, hora local (12:24 en el centro de México). El aparato estuvo unos dos minutos y medio en territorio polaco y recorrió cerca de 20 kilómetros, según Lublin112 e Inquisitr.

[HECHO] Cayó en un campo, lejos de viviendas. No hubo heridos ni daños, según Infobae y Portal Samorządowy.

## Por qué entró

[DECLARACIÓN: Władysław Kosiniak-Kamysz, ministro de Defensa de Polonia] Dijo que todo indica que el vuelo fue interrumpido por el ejército ucraniano, según wMeritum e Infobae.

[EN DESARROLLO] El Mando Operativo apunta a la guerra electrónica de Ucrania como la causa más probable, es decir, a interferencias que hacen perder el rumbo al dron. Es una conclusión preliminar, igual que el origen ruso del aparato. Las autoridades revisan los restos.

[HECHO] El primer ministro, Donald Tusk, confirmó que un dron «probablemente ruso» violó el espacio aéreo del país, según Anadolu y LaPresse.

## Los antecedentes

[HECHO] Hace unas semanas, en noviembre, tres misiles rusos Kh-101 cayeron en el sureste de Polonia, según la fiscalía de Lublin citada por The New Voice of Ukraine e IBTimes UK. Tampoco hubo heridos.

[HECHO] El jueves, Finlandia derribó en su espacio aéreo un objeto que describe como un misil de crucero ruso con alta probabilidad, según The Moscow Times y Arab News.

[ANÁLISIS] Conviene no mezclar los casos. Si se confirma que el dron fue desviado por interferencias, no sería un ataque ni una prueba deliberada contra la OTAN, sino un efecto de la guerra junto a la frontera. El riesgo existe de todos modos: un aparato con explosivos que pierde el rumbo puede caer sobre una casa sin que nadie lo haya decidido.

[ANÁLISIS] También llama la atención el tono de Varsovia. El gobierno dio desde el principio una explicación que reduce la tensión con Moscú, a pesar de que incomoda a Kiev. Eso indica que, por ahora, no busca convertir el incidente en una crisis de la alianza.

## Qué sigue

[ANÁLISIS] El examen de los restos dirá qué modelo era y si llevaba carga explosiva. Con más bombardeos previstos antes de la tregua de Año Nuevo, el riesgo de otro incidente parecido seguirá alto.`,
    context: "Polonia es miembro de la OTAN y tiene una frontera larga con Ucrania. En los últimos meses ha registrado varias entradas de drones y misiles rusos.",
    whyItMatters: "Es el segundo incidente en territorio de la OTAN en tres días y muestra lo fácil que puede extenderse la guerra por accidente.",
    consequences: "Puede acelerar el refuerzo de la defensa antiaérea en el este de Polonia y la coordinación con Kiev sobre interferencias.",
    mexicoImpact: "No hay un efecto directo. Un choque entre Rusia y la OTAN afectaría a los mercados de energía y al peso, por lo que México sigue de cerca estos episodios.",
    mapEvent: { lat: 50.69, lng: 23.89, kind: "tension", label: "Zona de Hrubieszów, Polonia (ubicación aproximada)" },
    sources: [
      src("Rzeczpospolita — Naruszenie przestrzeni powietrznej Polski. To prawdopodobnie rosyjski dron", "https://www.rp.pl/konflikty-zbrojne/art45684321-przestrzen-powietrzna-polski-naruszona-kosiniak-kamysz-znaleziono-dron"),
      src("Interia — Upadek drona w Polsce. Wicepremier potwierdza, wskazał lokalizację", "https://wydarzenia.interia.pl/kraj/news-upadek-drona-w-polsce-wicepremier-potwierdza-wskazal-lokaliz,nId,23592977"),
      src("Lublin112 — Dron spadł w miejscowości Miętkie Kolonia", "https://www.lublin112.pl/dron-spadl-w-miejscowosci-mietkie-kolonia-kosiniak-kamysz-ujawnil-szczegoly-lotu-nad-polska/"),
      src("Portal Samorządowy — Kosiniak-Kamysz: prawdopodobnie rosyjski dron spadł pod Hrubieszowem", "https://www.portalsamorzadowy.pl/wydarzenia-lokalne/kosiniak-kamysz-prawdopodobnie-rosyjski-dron-spadl-pod-hrubieszowem-w-polskiej-przestrzeni-byl-2-5-minuty,689830.html"),
      src("wMeritum — Kosiniak-Kamysz wskazuje ws. drona: «Lot został zakłócony przez ukraińskie wojsko»", "https://wmeritum.pl/kosiniak-kamysz-dron-rosyjski-ukrainskie-wojsko/442118"),
      src("Anadolu — Likely Russian drone violates Polish airspace near Hrubieszow, Tusk says", "https://www.aa.com.tr/en/europe/likely-russian-drone-violates-polish-airspace-near-hrubieszow-tusk-says/4172106"),
      src("LaPresse — Poland, Tusk: «The drone likely violated our airspace»", "https://uk.lapresse.it/world-en/2026/12/26/poland-tusk-the-drone-likely-violated-our-airspace/"),
      src("Infobae — Polonia afirma que un dron ruso violó su espacio aéreo al ser desviado por Ucrania", "https://www.infobae.com/america/agencias/2026/12/26/polonia-afirma-que-un-dron-ruso-violo-su-espacio-aereo-al-ser-desviado-por-ucrania/"),
      src("Inquisitr — Russian drone flies about 20 km through Poland before crashing", "https://www.inquisitr.com/russian-drone-crashes-poland-ukraine-border/"),
      src("The Moscow Times — Polish Army Says Airspace Breached by Russian Drone", "https://themoscowtimes.com/2026/12/26/polish-army-says-airspace-breached-by-russian-drone-a812621"),
      src("Arab News — Polish army says airspace breached by Russian drone", "https://arabnews.com/world/polish-army-says-airspace-breached-by-russian-drone-3017876"),
      src("The New Voice of Ukraine — All three 'flying objects' that crashed in Poland were Russian Kh-101 missiles", "https://english.nv.ua/nation/all-three-flying-objects-that-crashed-in-poland-were-russian-kh-101-missiles-50661596.html"),
      src("IBTimes UK — Russia Sends Three Kh-101 Cruise Missiles Into Polish Airspace", "https://www.ibtimes.co.uk/three-russian-missiles-crashed-poland-1834029"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-27T01:56:00Z", slug: "roberto-sandoval-exgobernador-nayarit-siete-anos-seis-meses-lavado-dinero-fgr-apelara", kind: "noticia",
    title: "Condenan al exgobernador de Nayarit Roberto Sandoval a siete años y medio por lavado de dinero; la FGR apelará",
    subtitle: "Es su segunda condena. La Fiscalía considera baja la pena y pedirá que aumente.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["Roberto Sandoval", "Nayarit", "FGR", "lavado de dinero", "corrupción", "San Blas"],
    summary: [
      "La sentencia federal es de siete años y seis meses de prisión.",
      "El caso trata de inmuebles por 156.5 millones de pesos comprados entre 2009 y 2015.",
      "En 2025 ya había recibido otra condena, por falsificación de documentos.",
    ],
    body: `[HECHO] Un juez federal condenó a Roberto Sandoval Castañeda, exgobernador de Nayarit, a siete años y seis meses de prisión por operaciones con recursos de procedencia ilícita, según La Jornada, El Universal y Milenio. La sentencia se conoció este sábado 26 de diciembre.

[HECHO] La Fiscalía General de la República (FGR) anunció que apelará para que la pena aumente, según Expansión Política y Debate. La sentencia, por tanto, no es definitiva.

## Qué se le probó

[HECHO] El caso trata de inmuebles comprados entre 2009 y 2015 por medio de terceras personas. Su valor es de 156 millones 576 mil pesos, según La Jornada y otros medios que citan a la FGR.

[HECHO] En ese periodo Sandoval fue alcalde de Tepic y después gobernador del estado.

[HECHO] Es la segunda condena en su contra. En 2025 recibió otra de siete años por falsificación de documentos, relacionada con un terreno en el municipio de San Blas. Entre las dos suman unos 14 años y medio, según Imagen de Veracruz y Tribuna.

## Su situación

[HECHO] Sandoval está preso desde junio de 2021, así que la nueva sentencia no supone un ingreso a prisión.

[EN DESARROLLO] Los medios no coinciden en el penal. Varios lo sitúan en el Cefereso 4, El Rincón, en Tepic; otro menciona el Cefereso 1. Tampoco está claro en los reportes si las dos penas se cumplirán una después de otra ni si el juez ordenó decomisar los bienes.

## La lectura

[ANÁLISIS] El dato por seguir es la apelación. Si la pena queda como está y se le descuenta el tiempo que lleva en prisión, el efecto práctico de esta condena sería limitado, porque ya pasó más de cinco años recluido. Eso ayuda a entender por qué la FGR no la da por buena, aunque ganó el juicio.

[ANÁLISIS] El caso tiene además un valor de precedente. En México abundan las acusaciones contra exgobernadores y escasean las sentencias por lavado después de un juicio completo. Que aquí se haya llegado a dos condenas muestra que es posible, pero también que toma años: los hechos ocurrieron hace más de una década.

## Qué sigue

[ANÁLISIS] Un tribunal federal deberá revisar la pena. La defensa también puede impugnar la condena. Para Nayarit queda pendiente la pregunta de fondo: si los inmuebles volverán al patrimonio público.`,
    context: "Roberto Sandoval gobernó Nayarit de 2011 a 2017. Fue detenido en 2021, después de permanecer prófugo.",
    whyItMatters: "Es una de las pocas condenas por lavado de dinero contra un exgobernador mexicano.",
    consequences: "La apelación puede aumentar la pena, confirmarla o abrir una nueva revisión del caso.",
    mexicoImpact: "Es una prueba de la capacidad de la FGR para sostener casos de corrupción en juicio y recuperar bienes.",
    mapEvent: { lat: 21.5042, lng: -104.8946, kind: "evento", label: "Tepic, Nayarit" },
    sources: [
      src("La Jornada — Roberto Sandoval, ex gobernador de Nayarit, es sentenciado a 7 años y medio de prisión por lavado de dinero", "https://www.jornada.com.mx/noticia/2026/12/26/politica/roberto-sandoval-ex-gobernador-de-nayarit-es-sentenciado-a-7-anos-y-medio-de-prision-por-lavado-de-dinero"),
      src("El Universal — Condenan a siete años de prisión a Roberto Sandoval, exgobernador de Nayarit", "https://www.eluniversal.com.mx/nacion/condenan-a-siete-anos-de-prision-a-roberto-sandoval-exgobernador-de-nayarit-lo-acusan-de-lavado-de-dinero/"),
      src("Milenio — Roberto Sandoval recibe sentencia por lavado de dinero en Nayarit", "https://www.milenio.com/policia/roberto-sandoval-recibe-sentencia-lavado-dinero-nayarit"),
      src("Expansión Política — Roberto Sandoval: FGR apelará condena de siete años por lavado de dinero", "https://politica.expansion.mx/mexico/2026/12/26/la-fgr-obtiene-sentencia-de-siete-anos-contra-roberto-sandoval-ex-gobernador-de-nayarit"),
      src("Debate — Roberto Sandoval recibe segunda sentencia: FGR apelará condena de 7 años y medio", "https://www.debate.com.mx/politica/roberto-sandoval-recibe-segunda-sentencia-fgr-apelara-condena-de-7-anos-y-medio-por-lavado-de-dinero-20261226-0100.html"),
      src("Imagen de Veracruz — Sentencian a Roberto Sandoval por lavado de dinero; acumula 14 años de cárcel", "https://imagendeveracruz.mx/nacional/sentencian-a-roberto-sandoval-exgobernador-de-nayarit-por-lavado-de-dinero-acumula-14-anos-de-carcel-20261226-0035.html"),
      src("Tribuna — Segunda condena a Roberto Sandoval", "https://tribuna.com.mx/seguridad/2026/12/26/segunda-condena-a-roberto-sandoval-el-exgobernador-de-nayarit-ira-7-anos-preso-por-lavado-de-dinero_739809/"),
      src("Publimetro — Roberto Sandoval recibe 7 años y 6 meses de prisión por lavado de dinero", "https://www.publimetro.com.mx/noticias/2026/12/26/condenan-a-roberto-sandoval-a-7-anos-y-6-meses-de-carcel-por-lavado-de-dinero/"),
    ],
    developing: false, authorName: DESK, authorRole: "México",
  },
  {
    at: "2026-12-27T01:56:00Z", eventDate: "2026-12-21T18:00:00Z", slug: "vinculan-a-proceso-el-preciso-presunto-lider-anti-union-tepito-prision-preventiva", kind: "noticia",
    title: "Vinculan a proceso a «El Preciso», presunto fundador de La Anti-Unión, y seguirá en prisión",
    subtitle: "Se le imputan narcomenudeo, cohecho y portación de un arma de uso exclusivo de las Fuerzas Armadas.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Ciudad de México", "La Anti-Unión", "La Unión Tepito", "El Preciso", "Fiscalía CDMX", "narcomenudeo"],
    summary: [
      "Edwin «N» fue detenido el 13 de diciembre junto con el conductor del vehículo en que viajaba.",
      "El juez dictó la vinculación el 21 de diciembre; la Fiscalía capitalina la difundió el sábado 26.",
      "El caso por el arma pasará a las autoridades federales.",
    ],
    body: `[HECHO] Un juez de control vinculó a proceso a Edwin «N», alias «El Preciso», señalado por la Fiscalía de la Ciudad de México como probable fundador y líder de La Anti-Unión, según El Universal, Milenio y Crónica. Permanecerá en prisión preventiva.

[HECHO] Los delitos que se le imputan son narcomenudeo, cohecho y portación de arma de fuego de uso exclusivo de las Fuerzas Armadas, según Crónica y Proyecto Puente.

## La detención

[HECHO] Fue arrestado el 13 de diciembre, cuando viajaba como copiloto en un automóvil que conducía Edison «N». Policías que vigilaban Circuito Interior lo vieron, según la Fiscalía, manipulando un arma, de acuerdo con SinEmbargo y Proyecto Puente.

[DECLARACIÓN: Fiscalía de la Ciudad de México] Afirma que el detenido ofreció 30 mil pesos a los agentes, según El Universal y 24 Horas. De ahí la imputación por cohecho.

[HECHO] Edison «N» también quedó vinculado a proceso, en su caso por narcomenudeo.

## Lo que decidió el juez

[HECHO] La resolución se dictó el 21 de diciembre, en la continuación de la audiencia inicial. El juez se declaró incompetente en el delito de portación del arma y lo remitió a la autoridad federal, según Proyecto Puente y Tribuna.

[EN DESARROLLO] Los medios difieren en el plazo de la investigación complementaria: unos hablan de tres meses y otros de un mes y 15 días. La vinculación a proceso no es una condena. Los dos acusados conservan la presunción de inocencia.

## La coincidencia con otro caso

[HECHO] La noticia se difundió dos días después del asesinato de «El Dramas», hijo de un hombre señalado como fundador de La Unión Tepito, el grupo rival. Argus Global 360 informó del caso el sábado.

[ANÁLISIS] No hay ningún dato público que vincule los dos expedientes. Cuando mataron a «El Dramas», «El Preciso» llevaba 11 días detenido. Lo que sí existe es un contexto común: la disputa por el centro de la capital, con un grupo que pierde a un presunto líder y otro que acaba de sufrir un homicidio.

[ANÁLISIS] La captura de un mando no siempre reduce la violencia. A veces abre una pelea por sustituirlo. Por eso cuenta más lo que pase con las denuncias por extorsión de los comerciantes en las próximas semanas que el alias del detenido.

## Qué sigue

[ANÁLISIS] Falta saber qué hará la autoridad federal con el caso del arma y si la Fiscalía capitalina suma acusaciones por extorsión u homicidio, delitos que atribuye al grupo pero que no forman parte de esta imputación.`,
    context: "La Anti-Unión surgió como rival de La Unión Tepito. La Fiscalía relaciona al grupo con extorsiones, homicidios y narcomenudeo en el centro de la ciudad.",
    whyItMatters: "Mantiene en prisión a un presunto jefe criminal en un momento de tensión entre los dos grupos.",
    consequences: "Puede haber un relevo en el mando del grupo y más vigilancia en el centro.",
    mexicoImpact: "Los comerciantes del centro de la capital, que son el blanco habitual de la extorsión, serán los primeros en notar si algo cambia.",
    sources: [
      src("El Universal — Vinculan a proceso a «El Preciso», presunto líder de La Anti-Unión; permanecerá en prisión preventiva", "https://www.eluniversal.com.mx/metropoli/vinculan-a-proceso-a-el-preciso-presunto-lider-de-la-anti-union-permanecera-en-prision-preventiva/"),
      src("Milenio — Vinculan a proceso a 'El Lucas' o 'El Preciso', líder de La Anti-Unión", "https://www.milenio.com/policia/vinculan-a-proceso-lucas-preciso-lider-la-anti-union"),
      src("Crónica — Vinculan a proceso a «El Preciso», fundador de la Anti Unión Tepito", "https://www.cronica.com.mx/metropoli/2026/12/26/vinculan-a-proceso-a-el-preciso-fundador-de-la-anti-union-tepito/"),
      src("Proyecto Puente — Vinculan a proceso a 'El Preciso', presunto fundador de La Anti-Unión, por tres delitos", "https://proyectopuente.com.mx/2026/12/26/vinculan-a-proceso-a-el-preciso-presunto-fundador-de-la-anti-union-por-tres-delitos"),
      src("SinEmbargo — La FGJ-CdMx obtiene vinculación a proceso contra «El Preciso»", "https://www.sinembargo.mx/4927506/la-fgj-cdmx-obtiene-vinculacion-a-proceso-contra-el-preciso-lider-de-la-anti-union/"),
      src("24 Horas — Se queda en prisión líder de la Anti-Unión, Edwin «N», alias 'El Preciso'", "https://24-horas.mx/cdmx/se-queda-en-prision-lider-de-la-anti-union-edwin-n-alias-el-preciso/"),
      src("Tribuna — 'El Preciso' seguirá en prisión de CDMX", "https://tribuna.com.mx/seguridad/2026/12/26/el-preciso-seguira-en-prision-de-cdmx-vinculan-a-proceso-al-presunto-fundador-de-la-anti-union_739815/"),
    ],
    developing: false, authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2026-12-27T01:56:00Z", eventDate: "2026-12-22T18:00:00Z", slug: "volaris-viva-fusion-cna-condiciones-45-rutas-tarifas-grupo-mas-vuelos", kind: "noticia",
    title: "Volaris y Viva pueden fusionarse, pero con condiciones: 45 rutas nuevas y boletos al costo",
    subtitle: "La autoridad antimonopolio aprobó la operación el 22 de diciembre. Las dos aerolíneas subieron sus tarifas base este año.",
    category: "economia", regions: ["mexico"], countries: ["MEX"], tags: ["Volaris", "Viva Aerobus", "Comisión Nacional Antimonopolio", "aerolíneas", "tarifas aéreas", "Grupo Más Vuelos"],
    summary: [
      "La Comisión Nacional Antimonopolio (CNA) impuso cinco bloques de condiciones.",
      "La fusión todavía no se cierra: las empresas deben aceptar todo sin reservas.",
      "La tarifa base promedio de Volaris subió 21% anual hasta septiembre; la de Viva, alrededor de 6%.",
    ],
    body: `[HECHO] La Comisión Nacional Antimonopolio (CNA) autorizó el 22 de diciembre la fusión de Volaris y Viva Aerobus, sujeta a cinco bloques de condiciones, según el comunicado de la propia comisión, El Universal y El Financiero.

[HECHO] La operación no está cerrada. Las empresas deben aceptar las condiciones de forma expresa y sin reservas. Si lo hacen, se prevé concretarla a principios de 2027.

## Qué les exige la autoridad

[HECHO] Estas son las obligaciones principales, según El Universal, Imagen Radio, El Imparcial y Correo:

- Vender al menos la mitad de los boletos de sus rutas a un precio igual al costo.
- Subir las tarifas de equipaje solo al ritmo de la inflación.
- No eliminar rutas y abrir al menos 45 nuevas en un máximo de cinco años.
- Transportar ocho millones de pasajeros adicionales en cinco años.
- Mantener, como mínimo, las condiciones laborales actuales de pilotos y tripulación.

[HECHO] Si incumplen, la autoridad puede ordenar que se deshaga la unión, según los mismos reportes.

## Cómo quedaría

[HECHO] Las dos compañías tendrían una sola matriz, Grupo Más Vuelos, repartida a la mitad entre los accionistas de cada una. Conservarían sus marcas y operarían por separado, según Excélsior y El Universal.

## Las tarifas ya subieron

[HECHO] En los primeros nueve meses de 2026, la tarifa base promedio de Volaris creció 21% anual, de 40 a 48 dólares, y la de Viva pasó de 39.3 a 41.7 dólares, según una nota de Reforma basada en los reportes de las empresas, que recogieron Luces del Siglo y MVS Noticias.

[ANÁLISIS] El titular de «21%» que circula esta semana corresponde a una sola aerolínea y a la tarifa base, sin extras. Tampoco prueba que la subida se deba a la fusión: el precio del combustible y la demanda también influyen. Pero deja una pregunta práctica: si el límite se calcula sobre precios que ya aumentaron, protege menos de lo que parece.

[ANÁLISIS] El punto débil es la vigilancia. «Precio igual al costo» depende de cómo se midan los costos, y eso lo informan las propias empresas. El pasajero lo notará sobre todo en las rutas donde hoy solo compiten Volaris y Viva.

## Qué sigue

[HECHO] Organizaciones de pilotos advirtieron de una posible pérdida de empleos, según Animal Político y otros reportes.

[ANÁLISIS] Lo inmediato es la respuesta de las empresas a las condiciones. Después habrá que mirar qué rutas abren primero y cuánto cuestan en Semana Santa, la primera temporada alta tras el cierre previsto.

${INVEST}`,
    context: "Volaris y Viva son las dos grandes aerolíneas de bajo costo de México. Anunciaron su plan de unirse bajo una misma matriz en diciembre de 2025.",
    whyItMatters: "Une a los dos principales competidores en vuelos baratos, el segmento que más influye en el precio de los boletos nacionales.",
    consequences: "Puede traer más rutas y ahorros de operación, o menos competencia si las condiciones no se vigilan bien.",
    mexicoImpact: "Afecta a millones de pasajeros que viajan por precio, en especial en ciudades medianas con pocas alternativas aéreas.",
    sources: [
      src("Comisión Nacional Antimonopolio — El Pleno de la CNA sujeta fusión entre Viva Aerobus y Volaris al cumplimiento de condiciones", "https://www.gob.mx/antimonopolio/prensa/el-pleno-de-la-cna-sujeta-fusion-entre-viva-aerobus-y-volaris-al-cumplimiento-de-condiciones?state=published"),
      src("El Universal — Autorizan fusión de Volaris y Viva Aerobus; CNA fija condiciones para proteger a pasajeros", "https://www.eluniversal.com.mx/cartera/autorizan-fusion-de-volaris-y-viva-aerobus-cna-fija-condiciones-para-proteger-a-pasajeros-y-preservar-la-conectividad/"),
      src("El Financiero — México aprueba fusión de Viva Aerobus y Volaris", "https://www.elfinanciero.com.mx/empresas/2026/12/22/mexico-aprueba-fusion-de-viva-aerobus-y-volaris-con-condiciones/"),
      src("Imagen Radio — Fusión Volaris y Viva Aerobus: CNA autoriza la unión, pero impone 5 condiciones", "https://www.imagenradio.com.mx/finanzas/fusion-volaris-viva-aerobus-cna-autoriza-union-impone-5-condiciones"),
      src("El Imparcial — Comisión Nacional Antimonopolio impone 5 condiciones para la fusión de Viva Aerobus y Volaris", "https://www.elimparcial.com/mexico/2026/12/22/comision-nacional-antimonopolios-impone-5-condiciones-para-la-fusion-de-viva-aerobus-y-volaris-asi-deberan-operar-las-aerolineas/"),
      src("Correo — CNA autoriza fusión de Volaris y Viva Aerobus con condiciones: boletos baratos y 45 nuevas rutas", "https://periodicocorreo.com.mx/nacional/2026/dec/22/cna-autoriza-fusion-de-volaris-y-viva-aerobus-con-condiciones-boletos-baratos-y-45-nuevas-rutas-174534.html"),
      src("Excélsior — Volaris y Viva Aerobus se fusionan: crean Grupo Más Vuelos, pero con condiciones", "https://www.excelsior.com.mx/finanzas/volaris-y-viva-aerobus-fusionan-crean-grupo-mas-vuelos-con-condiciones"),
      src("Luces del Siglo (Reforma) — Suben Viva-Volaris precios hasta 21% antes de fusión", "https://lucesdelsiglo.com/2026/12/23/suben-viva-volaris-precios-hasta-21-antes-de-fusion-negocios/"),
      src("MVS Noticias — Suben Viva-Volaris precios hasta 21% antes de fusión", "https://mvsnoticias.com/economia/2026/12/23/suben-viva-volaris-precios-hasta-21-antes-de-fusion-757866.html"),
      src("Animal Político — Comisión Antimonopolio aprueba fusión entre Volaris y Viva Aerobus; pilotos temen pérdida de empleos", "https://grupoanimal.mx/economia/comision-nacional-antimonopolio-aprueba-fusion-volaris-viva-aerobus-condiciones"),
    ],
    developing: false, authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2026-12-27T01:56:00Z", slug: "nigeria-estampida-bauchi-sede-gobierno-navidad-20-muertos-tinubu-investigacion", kind: "noticia",
    title: "Segunda estampida navideña en Nigeria: al menos 20 muertos en la sede del gobierno de Bauchi",
    subtitle: "La mayoría eran mujeres que acudían a un acto de Navidad. El presidente Tinubu ordenó investigar esta tragedia y la de Calabar.",
    category: "africa", regions: ["africa"], countries: ["NGA"], tags: ["Nigeria", "Bauchi", "estampida", "Bola Tinubu", "Bala Mohammed", "Navidad"],
    summary: [
      "La multitud empujó la puerta de entrada, que cedió, y varias personas cayeron.",
      "El gobernador habla de unas 20 víctimas; otros reportes citan a la policía con 21.",
      "El estado decretó tres días de luto y suspendió el reparto.",
    ],
    body: `[HECHO] Al menos 20 personas murieron este sábado 26 de diciembre en una estampida en la sede del gobierno del estado de Bauchi, en el norte de Nigeria, según Arab News, US News (Reuters) y Blueprint.

[HECHO] La mayoría de las víctimas eran mujeres, muchas de ellas cristianas, que se habían reunido para un acto de Navidad con el gobernador, Bala Mohammed, en el que se repartían regalos.

[EN DESARROLLO] La cifra no es definitiva. El gobernador habló de unas 20 fallecidas y reportes posteriores que citan a la policía elevan la cuenta a 21. No hay un número oficial de heridos en los reportes consultados.

## Cómo ocurrió

[HECHO] La gente presionó contra la puerta de entrada hasta que cedió. Varias personas cayeron y fueron pisoteadas, según la policía estatal citada por varios medios.

[HECHO] El gobernador suspendió la distribución, declaró tres días de luto y dijo que el estado pagará los entierros.

## La segunda en dos días

[HECHO] El viernes 25, otra estampida dejó al menos 19 muertos en Calabar, en el sur del país, donde la gente esperaba un reparto de arroz. Entre las dos suman cerca de 40 víctimas.

[HECHO] El presidente Bola Tinubu lamentó las muertes y ordenó investigar los dos casos, según TheCable y QNC News.

[ANÁLISIS] Las dos tragedias se parecen en lo esencial, pero hay una diferencia importante. En Calabar no está claro si el reparto existía ni quién lo convocó. En Bauchi el acto era oficial y se celebraba en la sede del gobierno estatal, un recinto público. Eso hace más directa la pregunta sobre quién era responsable de la seguridad.

[ANÁLISIS] El presidente había pedido el viernes medidas de seguridad en las entregas de alimentos. Que ocurriera otra tragedia al día siguiente indica que un llamado general no cambia un evento ya organizado. Hacen falta reglas concretas: registro previo, turnos, varias entradas y un límite de asistentes.

## Qué sigue

[ANÁLISIS] La investigación en Bauchi tendrá que examinar al propio gobierno estatal, así que importará quién la dirige. También queda por ver si otros estados cancelan actos parecidos antes de Año Nuevo.`,
    context: "Nigeria ya vivió varias estampidas mortales en repartos navideños en diciembre de 2024. La inflación de los alimentos ha aumentado la demanda de este tipo de ayuda.",
    whyItMatters: "Dos tragedias en dos días exponen la falta de control en los repartos masivos del país más poblado de África.",
    consequences: "Puede haber sanciones, reglas para los repartos y presión política sobre el gobernador de Bauchi.",
    mexicoImpact: "No hay reportes de mexicanos afectados. La lección sirve para los repartos de juguetes y roscas del Día de Reyes: accesos amplios, turnos y un límite de asistentes.",
    mapEvent: { lat: 10.3103, lng: 9.8439, kind: "evento", label: "Bauchi (Nigeria)" },
    sources: [
      src("Arab News — 20 women killed in second Nigeria stampede during Christmas food distribution", "https://www.arabnews.com/world/20-women-killed-in-second-nigeria-stampede-during-christmas-food-distribution-3017853"),
      src("US News (Reuters) — Christmas Crowd Crush Kills at Least 20 in Northern Nigeria, Governor Says", "https://www.usnews.com/news/world/articles/2026-12-26/christmas-crowd-crush-kills-at-least-20-in-northern-nigeria-governor-says"),
      src("Blueprint — After Calabar, another Christmas stampede leaves many dead inside Bauchi government house", "https://blueprint.ng/after-calabar-another-christmas-stampede-leaves-many-dead-inside-bauchi-government-house/"),
      src("TheCable — 'One death is one too many': Tinubu mourns Bauchi stampede victims, orders probe", "https://www.thecable.ng/one-death-is-one-too-many-tinubu-mourns-bauchi-stampede-victims-orders-probe/"),
      src("QNC News — Tinubu Orders Full Investigation Into Bauchi And Calabar Crushes As Bauchi Toll Rises To 21", "https://qncnews.com/2026/12/26/tinubu-orders-full-investigation-into-bauchi-and-calabar-crushes-as-bauchi-toll-rises-to-21-and-mourning-begins/"),
      src("Pen Agency News — Around 20 Killed in Bauchi Government House Christmas Stampede", "https://www.penagencynews.com/around-20-killed-in-bauchi-government-house-christmas-stampede/"),
      src("Dukagjini — Bauchi crowd crush kills at least 21 in northern Nigeria", "https://www.dukagjini.com/en/2026/12/bauchi-crowd-crush-kills-21-northern-nigeria/"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-27T01:56:00Z", slug: "ayotzinapa-familias-43-marchan-basilica-guadalupe-26-diciembre-2026", kind: "noticia",
    title: "Familias de los 43 de Ayotzinapa marchan a la Basílica y reclaman que no hay sentenciados tras 12 años",
    subtitle: "El vocero Melitón Ortega dice que el año termina sin avances significativos en la búsqueda de los estudiantes.",
    category: "mexico", regions: ["mexico"], countries: ["MEX"], tags: ["Ayotzinapa", "43 normalistas", "desaparecidos", "Basílica de Guadalupe", "Ciudad de México", "derechos humanos"],
    summary: [
      "La caminata salió de la zona de Peralvillo y terminó con una misa.",
      "Las familias prometen seguir en las calles.",
      "Reclaman al Ejército cientos de documentos que, según ellas, no ha entregado.",
    ],
    body: `[HECHO] Madres, padres y otros familiares de los 43 normalistas de Ayotzinapa marcharon este sábado 26 de diciembre a la Basílica de Guadalupe, en la Ciudad de México, para exigir justicia y la localización de los estudiantes, según El Universal, Infobae y Proyecto Puente.

[HECHO] La caminata partió de la glorieta de Peralvillo y terminó con una misa que cada año se dedica al caso, a cargo del obispo emérito Raúl Vera, según El Universal y La Jornada San Luis.

## El reclamo

[DECLARACIÓN: Melitón Ortega, vocero de las familias] «Al día de hoy no hay ni un sentenciado», afirmó, según La Jornada San Luis y Zócalo. También dijo que no hay avances significativos para saber dónde están los jóvenes.

[DECLARACIÓN: Melitón Ortega] «No bajaremos la guardia, seguiremos en las calles», agregó. Es tío de Mauricio Ortega, uno de los desaparecidos.

[HECHO] La frase necesita contexto. En noviembre de 2026, un juez federal condenó a 60 años de prisión al exalcalde de Iguala José Luis Abarca y a otras personas por homicidios relacionados con el caso, según Zeta Tijuana, Animal Político y Mexico News Daily. La defensa apeló. En 2025, un tribunal había confirmado su absolución por el secuestro de los 43, según UnoTV y El Imparcial.

[ANÁLISIS] Las dos cosas son compatibles si se distingue el delito. Hay una condena reciente por muertes ligadas a esa noche, todavía impugnada, pero en los reportes consultados no aparece una sentencia firme por la desaparición de los 43 estudiantes, que es lo que las familias reclaman.

## Los documentos militares

[HECHO] A lo largo de 2026, las familias han pedido a la presidenta Claudia Sheinbaum que el Ejército entregue los folios de inteligencia que consideran pendientes. Los reportes hablan de más de 800; algunos precisan 853, según ZonaDocs y Somos el Medio.

[ANÁLISIS] Ese punto explica por qué el caso no avanza al ritmo que piden. Las familias creen que esos papeles contienen datos sobre lo que supieron los militares aquella noche. Mientras no se conozcan, o no se demuestre que no existen, cualquier versión oficial seguirá en duda.

## Por qué en diciembre

[HECHO] La marcha a la Basílica se repite cada 26 de diciembre y forma parte de las protestas que se hacen el día 26 de cada mes. Esta fue la acción global número 147, según El Universal y Amexi.

[ANÁLISIS] La fecha tiene un sentido práctico. En plenas fiestas la atención pública baja, y las familias aprovechan un lugar muy concurrido para recordar que ellas pasan otra Navidad sin respuesta.

## Qué sigue

[ANÁLISIS] En 2027 habrá que ver si se reanuda el diálogo con la Presidencia, si aparecen los documentos militares y si alguien es condenado por la desaparición. Sin al menos uno de esos tres pasos, es probable que la distancia entre las familias y el gobierno crezca.`,
    context: "Los 43 estudiantes de la Normal Rural de Ayotzinapa desaparecieron la noche del 26 al 27 de septiembre de 2014 en Iguala, Guerrero.",
    whyItMatters: "Es el caso de desaparición más conocido de México y una medida de la capacidad del Estado para investigar a sus propias instituciones.",
    consequences: "Las familias anuncian más movilizaciones, y el reclamo por los archivos militares seguirá sobre el gobierno federal.",
    mexicoImpact: "Lo que ocurra con este caso influye en la confianza de miles de familias que buscan a personas desaparecidas en el país.",
    mapEvent: { lat: 19.4847, lng: -99.1177, kind: "evento", label: "Basílica de Guadalupe, Ciudad de México" },
    sources: [
      src("El Universal — Familiares de los 43 normalistas de Ayotzinapa peregrinan a la Basílica de Guadalupe", "https://www.eluniversal.com.mx/nacion/familiares-de-los-43-normalistas-de-ayotzinapa-peregrinan-a-la-basilica-de-guadalupe-exigen-justicia-a-mas-de-12-anos/"),
      src("Infobae — Familiares de los 43 normalistas de Ayotzinapa encabezan marcha hacia la Basílica de Guadalupe", "https://www.infobae.com/mexico/2026/12/26/familiares-de-los-43-normalistas-de-ayotzinapa-encabezan-marcha-hacia-la-basilica-de-guadalupe/"),
      src("Proyecto Puente — Familias de los 43 normalistas de Ayotzinapa exigen justicia desde la Basílica de Guadalupe", "https://proyectopuente.com.mx/2026/12/26/familias-de-los-43-normalistas-de-ayotzinapa-exigen-justicia-desde-la-basilica-de-guadalupe"),
      src("La Jornada San Luis — Familiares de los 43 normalistas marchan a la Basílica; acusan falta de sentenciados a 12 años", "https://lajornadasanluis.com.mx/familiares-de-los-43-normalistas-de-ayotzinapa-marchan-a-la-basilica-acusan-falta-de-sentenciados-a-12-anos/"),
      src("Zócalo — Familiares de los 43 normalistas de Ayotzinapa marchan a la Basílica", "https://www.zocalo.com.mx/familiares-de-los-43-normalistas-de-ayotzinapa-marchan-a-la-basilica-acusan-falta-de-sentenciados-a-12-anos"),
      src("Amexi — Padres de los 43 de Ayotzinapa se reúnen con el EZLN en CDMX", "https://amexi.com.mx/nacional/padres-43-ayotzinapa-reunion-ezln-diciembre-2026/"),
      src("ZonaDocs — Ayotzinapa, 12 años sin justicia: exigen a Sheinbaum abrir los 800 folios del Ejército (27 sep)", "https://www.zonadocs.mx/2026/09/27/ayotzinapa-12-anos-sin-justicia-madres-y-padres-de-los-43-exigen-a-sheinbaum-abrir-los-800-folios-del-ejercito/"),
      src("Somos el Medio — Familias de Ayotzinapa exigen al Ejército entregar 853 folios a 12 años", "https://www.somoselmedio.com/ayotzinapa-ejercito-853-folios-12-anos/"),
      src("Zeta Tijuana — Juez condena a 60 años de prisión a José Luis Abarca y 25 implicados por Ayotzinapa (nov)", "https://zetatijuana.com/2026/11/juez-condena-a-60-anos-de-prision-a-jose-luis-abarca-y-25-implicados-por-ayotzinapa/"),
      src("Animal Político — Dan 60 años de prisión a José Luis Abarca, exalcalde de Iguala, por homicidios", "https://grupoanimal.mx/estados/jose-luis-abarca-60-anos-prision-iguala-ayotzinapa"),
      src("Mexico News Daily — Former Iguala mayor sentenced to 60 years for Ayotzinapa-related crimes", "https://mexiconewsdaily.com/news/former-iguala-mayor-sentenced-t60-years-fayotzinapa-related-crimes/"),
      src("UnoTV — Tribunal absuelve a José Luis Abarca por el caso Ayotzinapa; seguirá preso por otros delitos", "https://www.unotv.com/nacional/tribunal-absuelve-a-jose-luis-abarca-por-el-caso-ayotzinapa-seguira-preso-por-otros-delitos/"),
      src("El Imparcial — Tribunal federal confirma exoneración de exalcalde de Iguala en caso Ayotzinapa (jun 2025)", "https://www.elimparcial.com/mexico/2025/06/04/tribunal-federal-confirma-exoneracion-de-exalcalde-de-iguala-en-caso-ayotzinapa/"),
    ],
    developing: false, authorName: DESK, authorRole: "México",
  },
];

export default day;
