import { DESK, photo, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  {
    at: "2026-12-26T12:56:00Z", eventDate: "2026-12-25T23:00:00Z", slug: "brasil-incendio-asilo-porto-belo-santa-catarina-14-muertos-navidad", kind: "noticia", featured: true,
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

[EN DESARROLLO] En los reportes consultados no hay información clara sobre los permisos de funcionamiento del lugar ni una lista oficial de víctimas.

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
];

export default day;
