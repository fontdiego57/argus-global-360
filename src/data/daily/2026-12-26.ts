import { DESK, INVEST, photo, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  {
    at: "2026-12-26T12:56:00Z", updatedAt: "2026-12-26T19:55:00Z", eventDate: "2026-12-25T23:00:00Z", slug: "brasil-incendio-asilo-porto-belo-santa-catarina-14-muertos-navidad", kind: "noticia", featured: true,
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
    at: "2026-12-26T12:56:00Z", eventDate: "2026-12-25T12:00:00Z", slug: "bangladesh-hasina-regreso-28-diciembre-benapole-frontera-condena-muerte", kind: "noticia",
    title: "Sheikh Hasina anuncia su regreso a Bangladesh para el lunes 28 y el gobierno blinda la frontera",
    subtitle: "La ex primera ministra está condenada a muerte en ausencia. Su partido llama a sus seguidores a reunirse en el paso de Benapole.",
    category: "china-asia-pacifico", regions: ["china-asia-pacifico"], countries: ["BGD", "IND"], tags: ["Bangladesh", "Sheikh Hasina", "Liga Awami", "India", "Benapole", "Asia del Sur"],
    summary: [
      "La Liga Awami dice que cruzará por tierra desde la India la mañana del lunes.",
      "Las autoridades sostienen que no tiene pasaporte vigente ni permiso de viaje.",
      "La fecha ya cambió antes; no es seguro que el cruce ocurra.",
    ],
    body: `[HECHO] La ex primera ministra de Bangladesh Sheikh Hasina volverá a su país el lunes 28 de diciembre, según anunció el viernes su partido, la Liga Awami. Lo reportan Business Standard, The Tribune e India TV.

[HECHO] El plan es entrar por tierra desde la India por el paso de Benapole. El partido pidió a sus seguidores concentrarse esa mañana en Sharsha, en el distrito de Jashore, según Business Standard y Yahoo News (AFP).

## La respuesta del gobierno

[HECHO] Bangladesh reforzó el cruce con barricadas de sacos de arena, guardias armados y vigilancia, según Al Jazeera, Khaleej Times y Yahoo News (AFP).

[HECHO] La representación de Bangladesh en Nueva Delhi restó credibilidad al anuncio y señaló que Hasina no tiene un pasaporte válido, según The Wire y The Tribune. El gobierno quiere que vuelva por medio de una extradición y enfrente a la justicia, según Al Jazeera.

## Qué arriesga

[HECHO] Un tribunal de su país la condenó a muerte en ausencia. Ella rechaza la sentencia, según Khaleej Times y Al Jazeera.

[EN DESARROLLO] No está confirmado que el cruce se vaya a producir. La fecha se ha movido varias veces, el partido no explica cómo entraría sin documentos y no hay constancia de que la India vaya a permitirle salir por ese punto.

[ANÁLISIS] El anuncio le sirve a Hasina aunque no cruce. Obliga al gobierno a desplegar tropas, moviliza a una base que perdió el poder y la mantiene en el centro de la política. El costo lo pagan sus seguidores, que ya han muerto en choques durante este mes.

## El dilema de la India

[ANÁLISIS] Nueva Delhi le ha dado refugio desde 2024. Si la deja llegar a la frontera, Daca lo verá como una provocación. Si la detiene, abandona a una aliada histórica. Lo más cómodo para la India sería que la fecha volviera a aplazarse.

## Qué sigue

[ANÁLISIS] El lunes por la mañana, hora de Bangladesh, será todavía la noche del domingo en México. Lo primero que habrá que confirmar es si Hasina se acerca a Benapole; lo segundo, si la concentración en Sharsha transcurre sin violencia.`,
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
    at: "2026-12-26T19:55:00Z", slug: "hezbola-bloquea-carretera-aeropuerto-beirut-26-diciembre-vuelo-doha-cancelado", kind: "noticia",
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

[EN DESARROLLO] En los reportes consultados no hay confirmación de cuándo se reabrió la carretera. El miércoles 23, el ejército despejó las vías después de otro bloqueo.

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
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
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
];

export default day;
