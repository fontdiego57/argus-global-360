import { DESK, INVEST, src, type NewsSeed } from "../news";

// Notas del 29 de diciembre de 2026 (centro de México). Agregar siempre al final.
const day: NewsSeed[] = [
  {
    at: "2026-12-29T12:55:00Z", eventDate: "2026-12-28T20:00:00Z", slug: "trump-responde-sheinbaum-carteles-por-tierra-mexico-descarta-intervencion", kind: "noticia", featured: true,
    title: "Trump responde a Sheinbaum por Cuba: «México está totalmente controlado por los cárteles»",
    subtitle: "También dijo que su gobierno empezará a actuar «por tierra» contra el narcotráfico, sin precisar dónde. Horas antes, Sheinbaum había descartado señales de una intervención.",
    category: "politica-mexicana", regions: ["mexico", "estados-unidos-canada"], countries: ["MEX", "USA", "CUB"], tags: ["Trump", "Sheinbaum", "cárteles", "Cuba", "soberanía", "seguridad"],
    summary: [
      "Trump pidió a la presidenta ocuparse de sus propios asuntos tras la condena mexicana al ataque a Cuba.",
      "Anunció acciones por tierra contra las drogas, pero no dio lugar, fecha ni forma.",
      "Sheinbaum dijo que México no tiene información ni alertas sobre una incursión.",
    ],
    body: `[HECHO] Donald Trump respondió este lunes 28 de diciembre a la condena de Claudia Sheinbaum al ataque estadounidense contra el puerto de La Habana. Le pidió ocuparse de sus propios asuntos, según Excélsior, Infobae y La Razón.

[DECLARACIÓN: Donald Trump] «México está totalmente controlado por los cárteles», afirmó, de acuerdo con Expansión Política y El Nuevo Diario. En la misma respuesta describió a la presidenta como una amiga.

## El anuncio de acciones «por tierra»

[DECLARACIÓN: Donald Trump] Aseguró que la droga que entra a su país por mar bajó alrededor de 97% y que ahora trabajarán por tierra, según Excélsior y El Diario.

[HECHO] No precisó lugares ni qué tipo de acciones serían, según XEVT y Plaza de Armas. Tampoco dijo expresamente que ocurrirían en territorio mexicano en los reportes consultados.

[EN DESARROLLO] La cifra de 97% es una afirmación de Trump. No encontramos en estas notas una verificación independiente.

## Lo que había dicho Sheinbaum

[DECLARACIÓN: Claudia Sheinbaum] En su conferencia de la mañana, la presidenta dijo que su gobierno no tiene información ni alertas sobre una intervención militar de Estados Unidos en México, según El Universal, Proceso e Infobae.

[HECHO] Destacó además que hay comunicación y colaboración con Washington en seguridad, según La Jornada y Local 10 (AP).

## Cronología del lunes

- **Madrugada:** Estados Unidos ataca el puerto de La Habana.
- **Mañana:** Sheinbaum condena el ataque y descarta riesgo de una incursión en México.
- **Más tarde:** Trump le responde y habla de actuar por tierra contra el narcotráfico.

## Qué significa

[ANÁLISIS] El orden importa. Sheinbaum descartó el riesgo antes de que Trump respondiera, así que sus palabras no son una reacción al anuncio de acciones por tierra.

[ANÁLISIS] Trump ha usado antes la idea de que los cárteles gobiernan México. Lo que cambia es el momento: la repite horas después de ordenar un bombardeo en otro país de la región. Eso le da más peso, aunque no equivale a un plan anunciado contra México.

[ANÁLISIS] El gobierno mexicano tiene poco margen. Necesita sostener su rechazo al uso de la fuerza en Cuba sin poner en riesgo la cooperación en seguridad ni la negociación comercial.

## Qué sigue

[ANÁLISIS] Hay que ver si la presidenta contesta en su conferencia de este martes y si Washington aclara a qué se refiere con «por tierra». Si no hay detalles oficiales, conviene tratar el anuncio como una advertencia política.`,
    context: "México condenó el ataque a Cuba y se ofreció como puente de diálogo entre Washington y La Habana. El gobierno mexicano rechaza cualquier operación militar extranjera en su territorio.",
    whyItMatters: "Es la primera respuesta directa de Trump a la postura mexicana sobre Cuba, e incluye un anuncio que podría afectar a México.",
    consequences: "Puede aumentar la presión para que México entregue más resultados contra los cárteles o enfriar la relación bilateral en plena revisión comercial.",
    mexicoImpact: "Directo: están en juego la soberanía, la cooperación en seguridad y el ambiente para la negociación del T-MEC y los aranceles.",
    sources: [
      src("Expansión Política — Trump responde a Sheinbaum: «México está controlado por los cárteles»", "https://politica.expansion.mx/mexico/2026/12/28/trump-responde-sheinbaum-ataque-cuba-carteles-mexico"),
      src("Excélsior — Trump responde a Sheinbaum: «Debería ocuparse de sus propios asuntos»", "https://www.excelsior.com.mx/internacional/trump-responde-sheinbaum-sobre-ataque-cuba-deberia-ocuparse-propios-asuntos"),
      src("Infobae — Trump le respondió a Sheinbaum por su postura sobre Cuba", "https://www.infobae.com/mexico/2026/12/28/trump-responde-a-sheinbaum-tras-postura-de-mexico-por-operacion-militar-de-eeuu-en-cuba-deberia-ocuparse-de-sus-propios-asuntos/"),
      src("La Razón — Revira Trump: «Que se ocupe de sus asuntos»", "https://www.razon.com.mx/mexico/2026/12/29/revira-trump-que-se-ocupe-de-sus-asuntos/"),
      src("El Nuevo Diario — Trump responde a Sheinbaum tras condenar ataque a Cuba", "https://elnuevodiario.com.do/trump-responde-a-sheinbaum-tras-condenar-ataque-a-cuba-mexico-esta-totalmente-controlado-por-los-carteles/"),
      src("El Diario — Amaga Trump con actuar en tierra contra cárteles", "https://diario.mx/estados-unidos/2026/dec/28/amaga-trump-con-actuar-en-tierra-contra-carteles-1154966.html"),
      src("XEVT — Trump pide a Sheinbaum ocuparse de México y los cárteles", "https://www.xevt.com/internacional/trump-pide-a-sheinbaum-ocuparse-de-mexico-y-los-carteles-antes-de-criticar-a-estados-unidos/458160"),
      src("Plaza de Armas — Trump advierte que comenzará a actuar «en tierra»", "https://plazadearmas.com.mx/trump-advierte-acciones-tierra/"),
      src("El Universal — Sheinbaum descarta riesgo de intervención militar de EU en México", "https://eluniversal.com.mx/nacion/sheinbaum-descarta-riesgo-de-intervencion-militar-de-estados-unidos-en-mexico-no-tenemos-ninguna-informacion"),
      src("Proceso — No hay alertas sobre una posible intervención de Estados Unidos en México: Sheinbaum", "https://www.proceso.com.mx/nacional/2026/12/28/no-hay-alertas-sobre-una-posible-intervencion-de-estados-unidos-en-mexico-sheinbaum-386254.html"),
      src("La Jornada — Descarta Sheinbaum incursión de EU en México; Trump le pide ocuparse del narco", "https://www.jornada.com.mx/2026/12/29/politica/015n1pol?partner=rss"),
      src("Local 10 (AP) — Trump insiste en que los cárteles controlan México; Sheinbaum descarta una intervención", "https://www.local10.com/espanol/2026/12/28/trump-insiste-en-que-los-carteles-controlan-mexico-sheinbaum-descarta-una-intervencion/"),
    ],
    developing: true, authorName: DESK, authorRole: "Política",
  },
  {
    at: "2026-12-29T12:55:00Z", eventDate: "2026-12-28T12:00:00Z", slug: "sinaloa-jornada-violenta-mazatlan-escuinapa-28-diciembre-2026-cifras-no-coinciden", kind: "noticia",
    title: "Ola de asesinatos en Mazatlán y Escuinapa: los reportes van de 9 a 18 muertos",
    subtitle: "Los conteos cubren periodos y zonas distintas. El triple homicidio en el centro de Escuinapa es el hecho mejor documentado.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Sinaloa", "Mazatlán", "Escuinapa", "homicidios", "violencia", "Fiscalía de Sinaloa"],
    summary: [
      "Tres hombres fueron asesinados en la madrugada del lunes en el centro de Escuinapa.",
      "Reforma y Revista Espejo cuentan 18 homicidios en todo el estado, 12 de ellos en Mazatlán.",
      "Otros medios reportan 9 u 11 muertos porque suman horas y municipios diferentes.",
    ],
    body: `[HECHO] El sur de Sinaloa vivió una jornada de ataques armados entre el domingo 27 y el lunes 28 de diciembre, con Mazatlán y Escuinapa como los puntos más golpeados, según La Silla Rota, La Razón y Noroeste.

## El ataque en Escuinapa

[HECHO] Tres hombres murieron a balazos la madrugada del lunes en la colonia Centro de Escuinapa, según El Universal, Diario de Yucatán y Sinaloa Hoy. La investigación está a cargo de la Fiscalía estatal.

## Cuántas personas murieron

[EN DESARROLLO] No hay una cifra única. Los reportes no coinciden:

- **18 en todo Sinaloa el lunes**, 12 de ellas en Mazatlán, según Reforma (publicado por El Diario de Chihuahua) y Revista Espejo.
- **11 entre el domingo y la tarde del lunes**, ocho en Mazatlán y tres en Escuinapa, según La Silla Rota.
- **9 en ambos municipios**, según La Razón y Sinaloa en Línea.

[ANÁLISIS] Las diferencias se explican en parte por el periodo y el territorio que cuenta cada medio, y porque hubo más casos conforme avanzó el lunes. Por eso no deben sumarse entre sí.

[HECHO] Entre las víctimas del lunes en Sinaloa hay cinco mujeres, según Reforma y Revista Espejo.

[HECHO] También murió un adolescente atacado a tiros en un negocio de lavado de autos del fraccionamiento Valles del Ejido, en Mazatlán, según La Razón y Reforma.

## Lo que no se sabe

[EN DESARROLLO] En los reportes consultados no se informa de personas detenidas ni de una línea de investigación oficial que relacione todos los ataques. Tampoco hay un balance consolidado de la Fiscalía.

## Qué significa

[ANÁLISIS] Sinaloa lleva más de dos años bajo la disputa entre facciones del Cártel de Sinaloa. Aun así, sería prematuro atribuir cada homicidio a esa pelea sin datos de la autoridad.

[ANÁLISIS] El momento agrava el problema para Mazatlán: el repunte ocurre en plena temporada alta de fin de año, cuando hoteles, restaurantes y transporte obtienen buena parte de sus ingresos.

## Si va a viajar

Consulte los avisos de las autoridades estatales y municipales, prefiera las autopistas de cuota y evite los trayectos nocturnos. En una emergencia, marque al 911.

## Qué sigue

[ANÁLISIS] Falta el conteo oficial del lunes y saber si las autoridades refuerzan la vigilancia antes del Año Nuevo.`,
    context: "En Nochebuena ya se habían reportado un ataque a un autobús y el asesinato de una mujer de la Marina en Mazatlán.",
    whyItMatters: "Es una de las jornadas más violentas de diciembre en el estado, en un destino turístico lleno de visitantes.",
    consequences: "Puede haber más despliegue de fuerzas federales y cancelaciones en la temporada de fin de año.",
    mexicoImpact: "Afecta la seguridad de residentes y viajeros en el sur de Sinaloa y la imagen turística del Pacífico mexicano.",
    mapEvent: { lat: 23.2494, lng: -106.4111, kind: "conflicto", label: "Mazatlán, Sinaloa" },
    sources: [
      src("La Silla Rota — Violencia y ataques simultáneos dejan 11 muertos en Mazatlán y el sur de Sinaloa", "https://lasillarota.com/estados/2026/12/28/ataques-simultaneos-en-mazatlan-y-escuinapa-dejan-11-muertos-543415.html"),
      src("El Diario de Chihuahua (Reforma) — Deja 18 asesinatos jornada violenta en Sinaloa", "https://www.eldiariodechihuahua.mx/nacional/2026/dec/28/deja-18-asesinatos-jornada-violenta-en-sinaloa-869339.html"),
      src("Revista Espejo — Asesinan a 18 personas en Sinaloa este lunes; cinco de las víctimas son mujeres", "https://revistaespejo.com/2026/12/29/asesinan-a-15-personas-en-sinaloa-este-lunes-cinco-de-las-victimas-son-mujeres"),
      src("La Razón — Ola de violencia en Escuinapa y Mazatlán deja 9 homicidios", "https://www.razon.com.mx/estados/2026/12/29/ola-de-violencia-en-escuinapa-y-mazatlan-deja-9-homicidios/"),
      src("Sinaloa en Línea — Violencia en Mazatlán hoy: 6 asesinatos y 3 en Escuinapa", "https://sinaloaenlinea.com/violencia-en-mazatlan-escuinapa/"),
      src("Noroeste — Asesinan a ocho personas en Mazatlán en diferentes ataques", "https://www.noroeste.com.mx/portada/envivo-este-lunes-a-detalle-asesinan-a-ocho-personas-en-mazatlan-en-diferentes-ataques-CW1273297"),
      src("El Universal — Mazatlán y Escuinapa registran hechos de violencia", "https://www.eluniversal.com.mx/estados/mazatlan-y-escuinapa-registran-hechos-de-violencia-asesinan-a-3-personas-y-atacan-tienda-deportiva-con-explosivo-artesanal/"),
      src("Diario de Yucatán — Asesinan a tres hombres en calles del centro de Escuinapa", "https://www.yucatan.com.mx/mexico/2026/12/28/asesinan-a-tres-hombres-en-calles-del-centro-de-escuinapa-sinaloa.html"),
      src("Sinaloa Hoy — Ataque en Escuinapa deja tres hombres sin vida en la colonia Centro", "https://www.sinaloahoy.com.mx/portal/ataque-escuinapa-tres-hombres-centro"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2026-12-29T12:55:00Z", eventDate: "2026-12-27T12:00:00Z", slug: "guanajuato-domingo-violento-leon-dos-viviendas-cinco-muertos-27-diciembre-2026", kind: "noticia",
    title: "Atacan dos viviendas en León y matan a cinco personas; Guanajuato suma unos 10 homicidios en un día",
    subtitle: "Los dos ataques ocurrieron el domingo con horas de diferencia. No se han reportado detenidos.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Guanajuato", "León", "homicidios", "Salamanca", "Pénjamo", "violencia"],
    summary: [
      "Una pareja fue atacada de madrugada en su casa y murió.",
      "Por la tarde, hombres armados mataron a tres personas en otra vivienda.",
      "El total del domingo en el estado va de 9 a 10 muertos, según la fuente.",
    ],
    body: `[HECHO] Cinco personas murieron el domingo 27 de diciembre en dos ataques armados contra viviendas en León, Guanajuato, según El Universal, Diario de Yucatán y Sociedad Noticias.

## Los dos ataques

[HECHO] El primero ocurrió de madrugada en la colonia Villas de San Juan II. Hombres armados entraron a una casa y dispararon contra una pareja; ambos murieron, según El Universal y Diario de Yucatán.

[HECHO] El segundo fue por la tarde en la colonia Ampliación San Francisco. Allí murieron tres personas, entre ellas un padre y su hijo, según los mismos medios.

[HECHO] La Fiscalía de Guanajuato investiga los casos. No se han reportado detenidos, según El Universal y Sociedad Noticias.

[EN DESARROLLO] Ninguna autoridad ha dicho que los dos ataques estén relacionados. Tampoco se conoce el motivo.

## Un domingo violento en el estado

[HECHO] Los medios locales cuentan al menos 10 homicidios en Guanajuato el domingo, en León, Salamanca, Pénjamo y Purísima del Rincón, según El Otro Enfoque y Cinco Radio.

[EN DESARROLLO] La cifra no es definitiva. Meganoticias, con datos preliminares del gabinete federal de seguridad, reporta nueve víctimas ese día.

## Por qué cambian los números

[ANÁLISIS] El conteo federal diario se arma con reportes preliminares de las fiscalías. Suele ajustarse cuando un herido muere en el hospital o cuando un caso cambia de clasificación. Una diferencia de una víctima es común en las primeras 48 horas.

## Qué significa

[ANÁLISIS] Los ataques dentro de casas tienen un efecto particular: rompen la idea de que el riesgo está solo en la calle o en negocios nocturnos. También dificultan la investigación, porque suele haber pocos testigos fuera de la propia familia.

## Si tiene información

Las denuncias anónimas se reciben en el 089. En una emergencia, marque al 911.

## Qué sigue

[ANÁLISIS] Falta que la Fiscalía informe sobre el móvil y posibles sospechosos, y que confirme el total del fin de semana.`,
    context: "Guanajuato está desde hace años entre los estados con más homicidios del país, en medio de la disputa entre grupos criminales.",
    whyItMatters: "Cinco personas murieron dentro de sus casas en menos de un día en una de las ciudades más pobladas del país.",
    consequences: "Aumenta la presión sobre las autoridades estatales y federales para reforzar la vigilancia antes de Año Nuevo.",
    mexicoImpact: "Es un hecho de seguridad nacional interna: León es un centro industrial, comercial y logístico clave del Bajío.",
    mapEvent: { lat: 21.1250, lng: -101.6860, kind: "conflicto", label: "León, Guanajuato" },
    sources: [
      src("El Universal — Ataques armados en dos viviendas dejan cinco muertos en León; no hay detenidos", "https://www.eluniversal.com.mx/estados/ataques-armados-en-dos-viviendas-dejan-cinco-muertos-en-de-leon-guanajuato-no-hay-detenidos/"),
      src("Diario de Yucatán — Dos familias son atacadas a balazos en viviendas de León", "https://www.yucatan.com.mx/mexico/2026/12/28/dos-familias-son-atacadas-a-balazos-en-viviendas-de-leon-guanajuato-reportan-cinco-muertos.html"),
      src("Sociedad Noticias — Ataques armados contra dos familias dejan cinco muertos en León", "https://sociedad-noticias.com/2026/12/28/ataques-armados-contra-dos-familias-dejan-cinco-muertos-en-leon-guanajuato/"),
      src("El Otro Enfoque — Deja 10 muertos violenta jornada dominical en Guanajuato", "https://elotroenfoque.mx/2026/12/28/deja-10-muertos-violenta-jornada-dominical-en-guanajuato/"),
      src("Cinco Radio — Guanajuato registra 10 asesinatos en una jornada violenta este domingo", "https://cincoradio.com.mx/guanajuato-registra-10-asesinatos-en-una-jornada-violenta-este-domingo/"),
      src("Meganoticias — Guanajuato registra catorce homicidios durante Navidad; violencia repunta el domingo 27", "https://www.meganoticias.mx/leon/noticia/guanajuato-registra-catorce-homicidios-durante-navidad-violencia-repunta-el-domingo-27/801708"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2026-12-29T12:55:00Z", slug: "trump-control-total-ormuz-dron-naval-irani-minas-dos-buques-tanque-atacados", kind: "noticia",
    title: "Trump presume «control total» de Ormuz el mismo día en que dos buques tanque son atacados",
    subtitle: "Estados Unidos dice que destruyó un dron naval iraní sospechoso de colocar minas. Teherán insiste en que no negociará con el bloqueo vigente.",
    category: "medio-oriente", regions: ["medio-oriente", "estados-unidos-canada"], countries: ["IRN", "USA", "OMN"], tags: ["Ormuz", "Irán", "Trump", "buques tanque", "minas", "CENTCOM", "Baghaei"],
    summary: [
      "Dos buques tanque recibieron el impacto de proyectiles cerca de Omán el lunes.",
      "El Comando Central estadounidense destruyó un dron naval iraní en el estrecho.",
      "Irán pone como condición tratar primero el bloqueo naval y las sanciones.",
    ],
    body: `[DECLARACIÓN: Donald Trump] Estados Unidos tiene «control total» del estrecho de Ormuz, afirmó el presidente este lunes 28 de diciembre, según CNBC y Business Standard. También sostuvo que la guerra con Irán está en su periodo final, según este último medio y otros reportes.

[HECHO] Ese mismo día, dos buques tanque fueron alcanzados por proyectiles cerca de Omán mientras cruzaban el estrecho. Lo informó la agencia británica de seguridad marítima UKMTO, según GMA News y Kayhan Life.

[EN DESARROLLO] La UKMTO no identificó a los barcos ni dijo quién disparó. Ninguna parte ha asumido la autoría en los reportes consultados.

## El dron naval

[HECHO] El Comando Central de Estados Unidos (CENTCOM) informó que destruyó un dron naval iraní, según Fox News y Financial Markets. Lo consideraba sospechoso de intentar colocar minas en Ormuz.

[EN DESARROLLO] Es la versión estadounidense. No está claro si el aparato llegó a colocar alguna mina.

## La postura de Irán

[DECLARACIÓN: Esmaeil Baghaei] El portavoz de la cancillería confirmó que Teherán recibió una propuesta estadounidense de diálogo directo. Sostuvo que no habrá negociación si no se atienden antes el bloqueo naval y las sanciones, según Iran International y Asharq Al-Awsat.

## Qué significa

[ANÁLISIS] Controlar un paso marítimo no significa que sea seguro. Estados Unidos puede dominar militarmente la zona y, aun así, no impedir que un proyectil o una mina alcance a un barco comercial.

[ANÁLISIS] Para las navieras cuenta el riesgo, no la declaración. Mientras sigan los ataques, los seguros serán caros y habrá empresas que eviten la ruta.

[ANÁLISIS] El choque de fondo es el orden de los pasos. Washington quiere hablar primero; Teherán exige que antes se alivie la presión. Sin un mediador que logre pasos simultáneos, es difícil que alguno ceda.

## Qué sigue

[ANÁLISIS] Hay que seguir tres cosas: nuevos avisos de la UKMTO, la confirmación de minas en el agua y cualquier cambio en el bloqueo naval.`,
    context: "Irán y Estados Unidos mantienen un pulso por Ormuz desde la guerra iniciada en 2026. Washington conserva un bloqueo naval sobre los puertos iraníes.",
    whyItMatters: "Por Ormuz circula una parte importante del petróleo y el gas que se exportan en el mundo.",
    consequences: "Más ataques pueden encarecer fletes, seguros y combustibles, y alejar una negociación.",
    mexicoImpact: "El efecto llega por el precio del petróleo: mejora el ingreso por exportación de crudo, pero encarece los combustibles que México importa.",
    mapEvent: { lat: 26.5667, lng: 56.2500, kind: "tension", label: "Estrecho de Ormuz" },
    sources: [
      src("CNBC — Trump says U.S. has 'total control' of Hormuz as Iran questions Washington's commitment to talks", "https://www.cnbc.com/2026/12/29/us-trump-iran-war-oil.html"),
      src("Business Standard — Trump says Iran war in final period, US has total control of Hormuz", "https://www.business-standard.com/amp/world-news/trump-says-iran-war-in-final-period-us-has-total-control-of-hormuz-126122900034_1.html"),
      src("GMA News — Two tankers struck by projectiles near Oman while transiting Hormuz, UKMTO says", "https://www.gmanetwork.com/news/topstories/world/1013985/two-tankers-struck-by-projectiles-near-oman-while-transiting-hormuz-ukmto-says/story/"),
      src("Kayhan Life — Two Tankers Struck by Projectiles Near Oman", "https://kayhanlife.com/news/iran/two-tankers-struck-by-projectiles-near-oman-while-transiting-hormuz-ukmto-says/"),
      src("Fox News — US strikes Iranian sea drone suspected of laying mines in Strait of Hormuz", "https://www.foxnews.com/world/us-forces-take-out-iranian-sea-drone-suspected-attempting-plant-mines-critical-waterway"),
      src("Financial Markets — Two More Tankers Were Struck Near Hormuz", "https://www.financialmarkets.com/article/two-more-tankers-were-struck-near-hormuz-and-the-us-says-it-destroyed-a-suspecte"),
      src("Iran International — Iran rejects US terms for direct talks, demands end to sanctions and blockade", "https://iranintl.com/en/202612285828"),
      src("Asharq Al-Awsat — Iran Casts Doubt on Trump's Remarks", "https://english.aawsat.com/world/5356575-iran-casts-doubt-trump%E2%80%99s-remarks-threatens-raise-bar-negotiation-terms"),
      src("Unbiased Headlines — Trump Says U.S. Has 'Total Control' of Hormuz as UKMTO Logs Tanker Attack Alerts", "https://unbiasedheadlines.com/article/trump-says-us-has-total-control-of-hormuz-as-ukmto-logs-four-tanker-attack"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-29T12:55:00Z", slug: "rusia-ataca-residencia-estudiantil-zaporiyia-tres-muertos-169-drones-shostka-29-diciembre", kind: "noticia",
    title: "Rusia golpea una residencia estudiantil en Zaporiyia; al menos tres muertos en la ciudad",
    subtitle: "Ucrania reportó 169 drones durante la noche. La tregua de Año Nuevo debe empezar el miércoles.",
    category: "rusia-ucrania", regions: ["rusia-ucrania", "europa"], countries: ["UKR", "RUS"], tags: ["Ucrania", "Rusia", "Zaporiyia", "Shostka", "drones", "tregua"],
    summary: [
      "Dos pisos de la residencia quedaron destruidos y se buscaba a una persona bajo los escombros.",
      "La defensa aérea ucraniana dice que neutralizó 130 de 169 drones.",
      "En Shostka, los ataques con drones del lunes dejaron tres muertos.",
    ],
    body: `[HECHO] Ataques rusos mataron a por lo menos tres personas este martes 29 de diciembre en Zaporiyia, en el sureste de Ucrania, según Meduza y The New Voice of Ukraine. Uno de los impactos dio en una residencia estudiantil, según Ukrinform y Censor.net.

[HECHO] El cuarto y el quinto piso de la residencia quedaron destruidos, según Meduza y otros reportes. Los equipos de rescate buscaban a una persona que podría estar atrapada, según Ukrinform y Censor.net.

[EN DESARROLLO] El número de heridos cambia según el reporte: va de cuatro a nueve en toda la ciudad. Los muertos no necesariamente estaban en la residencia, porque hubo impactos en varios distritos.

[ANÁLISIS] No hay que confundir este ataque con el del día anterior, que mató a tres personas en una vivienda de la misma ciudad. Son hechos distintos con la misma cifra.

## La noche de los drones

[HECHO] La Fuerza Aérea ucraniana informó que Rusia lanzó 169 drones desde la tarde del lunes. Dijo haber derribado o neutralizado 130 y registró impactos en 23 lugares, según Interfax-Ukraine y LB.ua.

[EN DESARROLLO] Son datos de la parte ucraniana. En los reportes consultados no hay confirmación independiente.

## Shostka

[HECHO] En Shostka, en la región de Sumy, tres personas murieron el lunes por ataques con drones en dos lugares, según Ukrinform y ZMINA.

## Qué significa

[ANÁLISIS] El gran ataque con misiles que Kiev anunció el lunes no aparece en estos reportes. Eso no descarta que ocurra antes de la pausa. Lo que sí continúa es el desgaste diario con drones, que obliga a Ucrania a gastar defensas cada noche.

[ANÁLISIS] Al neutralizar 130 de 169 aparatos, la defensa frenó cerca de 77%. Con ataques de este tamaño, el resto basta para causar daños en decenas de puntos.

## Qué sigue

[HECHO] La segunda pausa acordada debe empezar el miércoles 30 a las 23:01, hora de Kiev, y durar 48 horas. Son las 15:01 en el centro de México.

[ANÁLISIS] Las horas previas serán las más delicadas: en Navidad ambos bandos intensificaron los ataques antes y después de la tregua.`,
    context: "Rusia y Ucrania acordaron tres pausas de 48 horas para las fiestas. La inteligencia ucraniana advirtió el lunes de un posible ataque con unos 70 misiles.",
    whyItMatters: "Los ataques a edificios habitados siguen a pocas horas de una tregua que debe dar un respiro a la población civil.",
    consequences: "Más víctimas antes del miércoles debilitarían la confianza en la pausa y en la negociación.",
    mexicoImpact: "Sin efecto inmediato. La guerra mantiene la presión sobre los precios de energía, granos y fertilizantes que México importa.",
    mapEvent: { lat: 47.8388, lng: 35.1396, kind: "conflicto", label: "Zaporiyia, Ucrania" },
    sources: [
      src("Meduza — Russian strikes on Zaporizhzhia destroy two floors of a dormitory, killing at least three", "https://meduza.io/en/news/2026/12/29/russian-strikes-on-ukraine-s-zaporizhzhia-destroy-two-floors-of-a-dormitory-killing-at-least-three"),
      src("The New Voice of Ukraine — Russian attack on Zaporizhzhia kills woman, two men and wounds several more", "https://english.nv.ua/nation/russian-attack-on-zaporizhzhia-kills-woman-two-men-and-wounds-several-more-50671683.html"),
      src("Ukrinform — Russian attack on Zaporizhzhia student dormitory causes casualties", "https://www.ukrinform.net/rubric-ato/4199909-russian-attack-on-zaporizhzhia-student-dormitory-causes-casualties.html"),
      src("Censor.net — Russian forces struck student hall of residence in Zaporizhzhia", "https://censor.net/en/news/4041131/russian-forces-struck-student-hall-of-residence-in-zaporizhzhia-two-people-injured-one-person-may"),
      src("Interfax-Ukraine — Air defense forces shoot down or neutralize 130 out of 169 enemy UAVs", "https://en.interfax.com.ua/news/general/1259104.html"),
      src("LB.ua — Russia Attacks Ukraine With 169 Drones Overnight Hitting 23 Locations", "https://en.lb.ua/news/2026/12/29/56686_russia_attacks_ukraine_169.html"),
      src("Ukrinform — Death toll from Russian drone attacks on Shostka rises to three", "https://www.ukrinform.net/rubric-ato/4199753-death-toll-from-russian-drone-attacks-on-shostka-rises-to-three.html"),
      src("ZMINA — Russian forces strike Shostka, killing three and hitting site as crews respond", "https://zmina.info/en/news-en/russian-forces-strike-shostka-killing-three-and-hitting-site-as-crews-respond/"),
      src("Kyiv Post — New Year Ceasefire Between Ukraine and Russia Set to Begin Dec. 30", "https://www.kyivpost.com/post/94109"),
      src("The Gulf Observer — New Year Ceasefire: Russia Readies Crucial 48-Hour Truce", "https://thegulfobserver.com/new-year-ceasefire-russia-ukraine-peskov/"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-29T12:55:00Z", slug: "mercados-29-diciembre-2026-brent-90-ormuz-oro-3595-peso-1988-asia-rebota", kind: "noticia",
    title: "El Brent toca 91 dólares por los ataques en Ormuz y luego cede; el peso abre en 19.86–19.89",
    subtitle: "El oro ronda 3,600 dólares y las bolsas de Asia recuperan parte de lo perdido el lunes.",
    category: "trading", regions: ["mexico", "estados-unidos-canada", "china-asia-pacifico", "medio-oriente"], countries: ["MEX", "USA", "JPN", "KOR"], tags: ["Brent", "WTI", "oro", "peso", "dólar", "Nikkei", "Kospi"],
    summary: [
      "El petróleo subió más de 1% por la mañana europea y después borró casi toda la ganancia.",
      "El peso gana algo de terreno un día después del ataque a Cuba.",
      "Los fabricantes de chips encabezan el rebote asiático.",
    ],
    body: `[HECHO] El petróleo Brent llegó a unos 91 dólares por barril este martes 29 de diciembre, impulsado por los nuevos ataques a buques tanque cerca de Ormuz, según Invezz y Sunday Guardian. Más tarde regresó a cerca de 90 dólares, según reportes con datos de Reuters. El estadounidense WTI se movió alrededor de 80 y 81 dólares.

## Peso y dólar

[HECHO] El dólar abrió en México entre 19.86 y 19.89 pesos, según El Heraldo de México e Infobae. El tipo de cambio FIX que publicó Banxico el lunes fue de unos 19.92 pesos, según Tribuna y N.N.C.

[ANÁLISIS] El peso recupera poco, pero la señal es relevante: el ataque a Cuba no provocó una salida desordenada de capitales. La marca de 20 por dólar sigue muy cerca.

## Oro

[HECHO] El oro cotizaba alrededor de 3,595 dólares por onza a primera hora de Nueva York, según Yahoo Finance y Asianet Newsable. Horas antes había superado los 3,615 dólares, según Matrix News y LSE.co.uk.

[ANÁLISIS] Que el oro no suba con fuerza en plena crisis de Cuba y de Ormuz muestra cuánto pesan las tasas de interés altas. Un petróleo caro alimenta la inflación y eso aleja los recortes, que son los que suelen favorecer al metal.

## Asia

[HECHO] El Nikkei japonés ganó cerca de 1.4%, según MLQ y News Beep. El Kospi surcoreano subió alrededor de 1.9%, según Economy Middle East y News Beep.

[HECHO] El impulso vino de las empresas de chips, que habían caído el lunes por la nueva ley estadounidense de exportaciones. Samsung y SK Hynix recuperaron solo una parte, según Financial Markets.

## Cómo leer el día

[ANÁLISIS] Hay poco volumen por las fiestas. Con menos operadores, una noticia mueve más los precios y los cambios se revierten con facilidad, como ocurrió hoy con el petróleo.

## Qué vigilar

- La sesión del Consejo de Seguridad de la ONU sobre Cuba, a las 9:00 del centro de México.
- El miércoles, el reporte semanal de inventarios de petróleo de Estados Unidos.
- Nuevos avisos de ataques a barcos en Ormuz.

Las cifras son aproximadas y corresponden a la mañana del martes; pueden haber cambiado.

${INVEST}`,
    context: "El lunes, las bolsas de Asia y Wall Street bajaron por la ley de chips y el ataque a Cuba, y el peso se depreció hasta acercarse a 20 por dólar.",
    whyItMatters: "Petróleo, dólar y oro son los tres indicadores que más rápido reflejan el riesgo de Cuba e Irán.",
    consequences: "Un ataque mayor en Ormuz o en Cuba podría llevar al Brent por encima de 91 dólares y al dólar por encima de 20 pesos.",
    mexicoImpact: "Un dólar cerca de 20 pesos encarece importaciones y viajes, y da más pesos por cada remesa. El petróleo alto presiona el costo de la gasolina importada.",
    sources: [
      src("Invezz — Why oil prices are rising despite forecasts of cheaper crude in 2027", "https://invezz.com/news/2026/12/29/oil-price-today-brent-wti-hormuz-attacks-eia-preview/"),
      src("Sunday Guardian — Brent Rises Above $90, WTI Crude Near $81", "https://sundayguardianlive.com/trending/brent-crude-oil-price-today-december-29-brent-rises-above-90-wti-crude-near-81-as-strait-of-hormuz-attacks-fuel-global-supply-fears-check-latest-brent-wti-oil-rates-today-342528/"),
      src("NewsBreak (Reuters) — Oil prices steady, though Hormuz tanker attacks revive some supply concerns", "https://www.newsbreak.com/reuters-555486/5096116654756-oil-prices-rise-as-hormuz-tanker-attacks-revive-supply-concerns"),
      src("Infobae — Dólar hoy en México: cotización de apertura del 29 de diciembre", "https://www.infobae.com/mexico/2026/12/29/dolar-hoy-en-mexico-cotizacion-de-apertura-del-29-de-diciembre/"),
      src("El Heraldo de México — Dólar pierde terreno frente al peso un día después del ataque a Cuba", "https://heraldodemexico.com.mx/economia/2026/12/29/dolar-pierde-terreno-frente-al-peso-un-dia-despues-del-ataque-de-estados-unidos-a-cuba-2940313.html"),
      src("Tribuna — Banxico fija referencia en 19.9152 pesos", "https://tribuna.com.mx/politica-y-economia/2026/12/29/cual-es-el-precio-del-dolar-en-mexico-hoy-29-de-diciembre-consulta-el-tipo-de-cambio_740443/"),
      src("N.N.C. — Precio del dólar hoy: $19.91", "https://nnc.mx/articulo/asi-cotiza-el-precio-del-dolar-hoy-martes-29-de-diciembre-de-2026-en-mexico"),
      src("Yahoo Finance — Gold Price Today on December 29, 2026", "https://finance.yahoo.com/markets/commodities/articles/gold-price-today-december-29-110912368.html"),
      src("Asianet Newsable — Gold, Silver Rate Today, December 29", "https://newsable.asianetnews.com/gallery/business/gold-silver-rate-today-december-29-gold-rebounds-silver-gains-what-delhi-bullion-prices-signal-for-2027-dmlxofb"),
      src("Matrix News — Gold prices rise, with spot trading at $3,618 an ounce", "https://web.matrixnews.in/news/p3zj6yo7k27wa/gold-prices-rise-with-spot-trading-at-3-618-an-ounce"),
      src("LSE.co.uk — London market early call: FTSE 100 seen up despite Cuba tensions", "https://www.lse.co.uk/news/london-market-early-call-ftse-100-seen-up-despite-cuba-tensions-5qiyc6rtm6l67qh.html"),
      src("MLQ — Taiex jumps 2.4% and Nikkei 1.4% as Asian chip stocks rebound", "https://mlq.ai/news/taiex-jumps-24-and-nikkei-14-as-asian-chip-stocks-rebound/"),
      src("News Beep — Stock market today: Live updates", "https://www.newsbeep.com/us/964604/"),
      src("Economy Middle East — KOSPI advances 1.85 percent", "https://economymiddleeast.com/news/stock-market-today-wall-street-futures-rebound-as-south-koreas-kospi-advances-1-85-percent-despite-u-s-china-chip-tensions-and-rising-geopolitical-risks/"),
      src("Financial Markets — Asian Chip Stocks Rebounded, but Samsung and SK Hynix Won Back Only About Half", "https://www.financialmarkets.com/article/asian-chip-stocks-rebounded-but-samsung-and-sk-hynix-won-back-only-about-half-of"),
    ],
    developing: false, authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-29T12:55:00Z", eventDate: "2026-12-28T08:40:00Z", slug: "nigeria-camion-estado-niger-lapai-lambata-41-muertos-71-heridos", kind: "breve",
    title: "Un camión con más de 100 personas a bordo se accidenta en Nigeria: 41 muertos y 71 heridos",
    subtitle: "Llevaba pasajeros junto con mercancía en la carretera Lapai–Lambata, en el estado de Níger.",
    category: "ultima-hora", regions: ["africa"], countries: ["NGA"], tags: ["Nigeria", "accidente", "seguridad vial", "FRSC", "estado de Níger"],
    summary: [
      "El accidente ocurrió el lunes por la mañana, sin otro vehículo involucrado.",
      "La autoridad vial apunta de forma preliminar al exceso de velocidad.",
      "Los heridos fueron llevados a varios hospitales.",
    ],
    body: `[HECHO] Al menos 41 personas murieron y 71 resultaron heridas el lunes 28 de diciembre al accidentarse un camión en el centro de Nigeria, según The Guardian Nigeria, Arise News y Xinhua.

[HECHO] Ocurrió en la carretera Lapai–Lambata, en el estado de Níger, según PRNigeria y Prime Times. Ese estado nigeriano no debe confundirse con el país vecino del mismo nombre.

## Qué pasó

[HECHO] El camión llevaba a más de 100 personas, además de mercancía, según los reportes que citan al Cuerpo Federal de Seguridad Vial (FRSC). No hubo otro vehículo involucrado.

[EN DESARROLLO] La causa no está cerrada. El FRSC habla de exceso de velocidad y pérdida de control como hallazgo preliminar. La investigación sigue abierta.

## Un riesgo conocido

[ANÁLISIS] Viajar en camiones de carga es frecuente donde el transporte de pasajeros es caro o escaso. En esos vehículos no hay asientos ni cinturones, y la mercancía puede aplastar a las personas en una volcadura. Por eso un solo accidente deja tantas víctimas.

[ANÁLISIS] Las fiestas de fin de año aumentan el problema, porque crece la demanda de viajes de larga distancia.

## Qué sigue

[ANÁLISIS] Falta la investigación oficial, la identificación de las víctimas y saber si habrá responsabilidades para el operador del camión.`,
    context: "Nigeria es el país más poblado de África y registra con frecuencia accidentes graves en carretera.",
    whyItMatters: "Es uno de los accidentes viales más mortales de las fiestas en ese país.",
    consequences: "Puede reforzar la presión para impedir el traslado de pasajeros en camiones de carga.",
    mexicoImpact: "En los reportes consultados no se mencionan mexicanos entre las víctimas.",
    mapEvent: { lat: 9.0500, lng: 6.5700, kind: "evento", label: "Zona de Lapai, estado de Níger, Nigeria (ubicación aproximada)" },
    sources: [
      src("The Guardian Nigeria — FRSC rescues 71, 41 die in Niger truck crash", "https://guardian.ng/news/nigeria/metro/frsc-rescues-71-41-die-in-niger-truck-crash/"),
      src("Arise News — 41 Killed, 71 Injured In Niger State Truck Crash", "https://www.arise.tv/41-killed-71-injured-in-niger-state-truck-crash/"),
      src("Xinhua — 41 killed, 71 injured in truck crash in central Nigeria", "https://english.news.cn/africa/20261229/dd8f4c701778410fb31e079313d505ea/c.html"),
      src("PRNigeria — FRSC Confirms 41 Dead, 71 Injured", "https://prnigeria.com/2026/12/29/niger-truck-crash-frsc/"),
      src("Prime Times — FRSC Confirms 41 Dead, 71 Injured On Lapai–Lambata Road", "https://primetimes.com.ng/2026/12/niger-truck-crash-frsc-confirms-41-dead-71-injured-on-lapai-lambata-road/"),
      src("TimesLIVE (Reuters) — Truck crash kills at least 41, injures more than 70 in Nigeria", "https://www.timeslive.co.za/news/africa/2026-12-29-truck-crash-kills-at-least-41-injures-more-than-70-in-nigeria/"),
      src("Premium Times — Dozens killed, scores injured in Niger trailer crash", "https://premiumtimesng.com/regional/north-central/935417-dozens-killed-scores-injured-in-niger-trailer-crash.html"),
    ],
    developing: false, authorName: DESK, authorRole: "Internacional",
  },
];

export default day;
