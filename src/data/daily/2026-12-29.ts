import { DESK, INVEST, photo, src, type NewsSeed } from "../news";

// Notas del 29 de diciembre de 2026 (centro de México). Agregar siempre al final.
const day: NewsSeed[] = [
  {
    at: "2026-12-29T12:55:00Z", eventDate: "2026-12-28T20:00:00Z", updatedAt: "2026-12-29T19:56:00Z", slug: "trump-responde-sheinbaum-carteles-por-tierra-mexico-descarta-intervencion", kind: "noticia", featured: true,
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

[HECHO] Actualización del martes 29: Sheinbaum contestó que su gobierno hace su trabajo contra los cárteles y que México tiene derecho a discrepar sobre Cuba, según Swissinfo y Forbes México.

[ANÁLISIS] Falta que Washington aclare a qué se refiere con «por tierra». Si no hay detalles oficiales, conviene tratar el anuncio como una advertencia política.`,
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
      src("Swissinfo — Sheinbaum responde a Trump y defiende el derecho de México a discrepar sobre Cuba", "https://www.swissinfo.ch/spa/sheinbaum-responde-a-trump-y-defiende-el-derecho-de-m%C3%A9xico-a-discrepar-sobre-cuba/92611087"),
      src("Forbes México — EU sabe que trabajamos en seguridad, responde Sheinbaum a Trump", "https://forbes.com.mx/eu-sabe-que-trabajamos-en-seguridad-responde-sheinbaum-a-trump-defiende-el-derecho-a-discrepar-sobre-cuba/"),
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
  {
    at: "2026-12-29T19:56:00Z", slug: "sheinbaum-responde-trump-estamos-haciendo-nuestro-trabajo-derecho-discrepar-cuba-29-diciembre", kind: "noticia", featured: true,
    title: "Sheinbaum responde a Trump: «Estamos haciendo nuestro trabajo» y México puede discrepar sobre Cuba",
    subtitle: "La presidenta afirmó que Washington conoce la coordinación contra los cárteles. Descartó por ahora una llamada con el mandatario.",
    category: "politica-mexicana", regions: ["mexico", "estados-unidos-canada"], countries: ["MEX", "USA", "CUB"], tags: ["Sheinbaum", "Trump", "cárteles", "Cuba", "soberanía", "mañanera"],
    summary: [
      "Sheinbaum defendió el derecho de México a tener una postura distinta a la de Washington.",
      "Dijo que su gobierno se encarga de los cárteles y que Trump lo sabe.",
      "No prevé hablar con él en el corto plazo.",
    ],
    body: `[HECHO] Claudia Sheinbaum respondió este martes 29 de diciembre a Donald Trump, que un día antes le había pedido ocuparse de sus propios asuntos. La presidenta defendió el derecho de México a discrepar sobre el ataque estadounidense a Cuba, según Swissinfo, Forbes México y Alto Nivel.

[DECLARACIÓN: Claudia Sheinbaum] «Estamos haciendo nuestro trabajo», dijo sobre el combate al crimen organizado, según POSTA y Luz Noticias. Añadió que su gobierno se está encargando de los cárteles y que Trump lo sabe porque hay coordinación entre los dos países, según El Financiero y La Voz de Michoacán.

## De dónde viene el choque

[HECHO] El lunes, Trump afirmó en Mar-a-Lago que México está totalmente controlado por los cárteles. Respondía a la condena mexicana del bombardeo en La Habana, según El Siglo de Durango y Swissinfo.

[HECHO] También habló de empezar a actuar por tierra contra el narcotráfico, sin precisar dónde. Lo contamos en una nota anterior.

## Qué dijo sobre las acciones por tierra

[EN DESARROLLO] Los reportes no coinciden en este punto. Uno señala que la presidenta no se pronunció sobre el anuncio. Luz Noticias, en cambio, informa que recordó que no es la primera vez que Trump lo dice y que México promueve la cooperación en inteligencia.

## Sin llamada por ahora

[HECHO] Sheinbaum descartó una conversación próxima con Trump, según El Financiero y Luz Noticias.

[HECHO] Sobre Cuba, mantuvo la exigencia de no intervención y del fin del bloqueo, posición que México llevó el mismo día a la ONU, según El Universal y El Tiempo MX.

## Qué significa

[ANÁLISIS] La respuesta separa dos temas que Trump había unido. En seguridad, la presidenta subraya la cooperación. En política exterior, sostiene el desacuerdo. Así evita que la posición sobre Cuba se convierta en una negociación sobre los cárteles.

[ANÁLISIS] El riesgo sigue ahí. Mientras Washington no aclare qué significa actuar por tierra, cualquier incidente de seguridad puede reabrir la discusión. La falta de una llamada prevista deja el asunto en manos de los equipos de ambos gobiernos.

## Qué sigue

[ANÁLISIS] Conviene vigilar si la Casa Blanca da detalles y si hay contactos entre las cancillerías.`,
    context: "México condenó el ataque estadounidense del 28 de diciembre contra el puerto de La Habana y ofreció sus buenos oficios para una salida diplomática.",
    whyItMatters: "Fija la posición mexicana ante una advertencia de Trump que podría afectar la soberanía y la cooperación en seguridad.",
    consequences: "El desacuerdo puede quedarse en declaraciones o contaminar la agenda comercial y de seguridad de enero.",
    mexicoImpact: "Directo: están en juego la relación con el principal socio comercial del país y la cooperación contra el crimen organizado.",
    heroImage: photo("zocalo", "Zócalo de la Ciudad de México y Palacio Nacional. Foto de archivo, no corresponde a la conferencia descrita."),
    sources: [
      src("Swissinfo — Sheinbaum responde a Trump y defiende el derecho de México a discrepar sobre Cuba", "https://www.swissinfo.ch/spa/sheinbaum-responde-a-trump-y-defiende-el-derecho-de-m%C3%A9xico-a-discrepar-sobre-cuba/92611087"),
      src("El Financiero — Sheinbaum responde a Trump: «Nos estamos encargando de los cárteles, él lo sabe»", "https://www.elfinanciero.com.mx/nacional/2026/12/29/conferencia-mananera-claudia-sheinbaum-hoy-29-de-diciembre-de-2026-en-vivo/"),
      src("Forbes México — EU sabe que trabajamos en seguridad, responde Sheinbaum a Trump", "https://forbes.com.mx/eu-sabe-que-trabajamos-en-seguridad-responde-sheinbaum-a-trump-defiende-el-derecho-a-discrepar-sobre-cuba/"),
      src("Alto Nivel — Sheinbaum responde a Trump: México tiene derecho a discrepar", "https://www.altonivel.com.mx/sheinbaum-responde-trump-mexico-postura-ataque-cuba/"),
      src("POSTA — Sheinbaum responde a Trump sobre cárteles: «Estamos haciendo nuestro trabajo»", "https://www.posta.com.mx/mexico/sheinbaum-responde-a-trump-sobre-carteles-estamos-haciendo-nuestro-trabajo/vl2296636"),
      src("Luz Noticias — «Estamos haciendo nuestro trabajo en México», responde Sheinbaum a Trump", "https://www.luznoticias.mx/2026-12-29/mexico/estamos-haciendo-nuestro-trabajo-en-mexico-responde-sheinbaum-a-trump-defiende-postura-contra-bloqueo-a-cuba/321284"),
      src("La Voz de Michoacán — Sheinbaum responde a Trump sobre cárteles y postura en Cuba", "https://www.lavozdemichoacan.com.mx/mexico/nos-estamos-encargando-carteles-sheinbaum-responde-trump/"),
      src("El Siglo de Durango — Claudia Sheinbaum responde a Donald Trump", "https://www.elsiglodedurango.com.mx/noticia/2026/claudia-sheinbaum-responde-a-donald-trump-y-defiende-el-derecho-de-mexico-a-discrepar-sobre-cuba.html"),
      src("El Universal — México insta al Consejo de Seguridad a impulsar diálogo urgente y levantar embargo contra Cuba", "https://www.eluniversal.com.mx/mundo/mexico-insta-al-consejo-de-seguridad-a-impulsar-dialogo-urgente-y-levantar-embargo-contra-cuba-aboga-por-el-respeto-a-la-soberania/"),
      src("El Tiempo MX — Esto anunció Sheinbaum en La Mañanera: avances del IMSS y mensaje sobre Cuba", "https://eltiempomx.com/noticia/2026/esto-anuncio-sheinbaum-mananera-avances-imss-mensaje.html"),
    ],
    developing: true, authorName: DESK, authorRole: "Política",
  },
  {
    at: "2026-12-29T19:56:00Z", slug: "onu-consejo-seguridad-cuba-sin-medidas-guterres-mexico-vasconcelos-combustible-veto", kind: "noticia", featured: true,
    title: "El Consejo de Seguridad debate el ataque a Cuba y termina sin medidas; México propone un acuerdo de combustible",
    subtitle: "Guterres dijo que el bombardeo violó el derecho internacional. Estados Unidos lo defendió como respuesta a una amenaza de drones.",
    category: "diplomacia", regions: ["america-latina", "estados-unidos-canada", "mexico"], countries: ["CUB", "USA", "MEX", "RUS", "CHN"], tags: ["ONU", "Consejo de Seguridad", "Cuba", "Guterres", "Mike Waltz", "Héctor Vasconcelos", "combustible"],
    summary: [
      "La reunión de emergencia se hizo a petición de Rusia y China.",
      "Washington mostró a Cuba como una amenaza regional; La Habana lo negó.",
      "México pidió no recurrir al veto y levantar el embargo.",
    ],
    body: `[HECHO] El Consejo de Seguridad de la ONU celebró este martes 29 de diciembre una reunión de emergencia sobre el ataque de Estados Unidos contra Cuba. Terminó sin adoptar medidas, según la cobertura de AP que publica KSAT y A Diario.

[HECHO] El secretario general, António Guterres, sostuvo que los bombardeos violaron el derecho internacional, según Cyprus Mail y The Washington Post. Pidió evitar más acciones militares, según Cyprus Mail y A Diario.

## Lo que dijo cada parte

[DECLARACIÓN: Mike Waltz] El embajador estadounidense defendió el ataque. Dijo que su país no permitirá que Cuba se convierta en «los hutíes del Caribe», según WJLA y Yahoo Noticias (EFE). Alegó que la isla tenía drones de ataque capaces de amenazar a la región.

[DECLARACIÓN: Ernesto Soberón] El representante cubano rechazó la justificación de Washington y la calificó de falsa, según WJLA y WINK News.

[HECHO] Rusia y China, que pidieron la sesión, condenaron el bombardeo, según The Washington Post y Cyprus Mail.

[EN DESARROLLO] El Consejo no emitió una conclusión propia sobre la amenaza que alega Washington. La existencia y el alcance de ese arsenal siguen en disputa.

## La propuesta mexicana

[HECHO] México no es miembro del Consejo, pero pidió la palabra. Habló su representante permanente, Héctor Vasconcelos, según Publimetro y Milenio.

[DECLARACIÓN: Héctor Vasconcelos] Recurrir al veto «sería contrario a los intereses colectivos de la humanidad», afirmó, según Forbes México y La Silla Rota. Ofreció trabajar en un entendimiento internacional para que, por razones humanitarias, llegue combustible a la isla, según N+ y Síntesis. Pidió además levantar el embargo, según El Universal.

## Qué significa

[ANÁLISIS] El resultado era previsible. Estados Unidos es miembro permanente y puede bloquear cualquier resolución en su contra. La utilidad de la sesión fue medir apoyos y dejar constancia de las posiciones.

[ANÁLISIS] La idea del combustible es la parte más concreta de lo que planteó México. Evita discutir quién tiene razón sobre el ataque y se enfoca en una necesidad inmediata de la población. Para funcionar necesitaría la tolerancia de Washington, y no hay señales públicas de ello en los reportes consultados.

## Qué sigue

[ANÁLISIS] Los aliados de Cuba podrían llevar el tema a la Asamblea General, donde no existe el veto, pero sus resoluciones no obligan. También falta saber si alguien recoge la propuesta mexicana.`,
    context: "Estados Unidos atacó el puerto de La Habana la madrugada del 28 de diciembre. Cuba respondió con la ruptura de relaciones diplomáticas.",
    whyItMatters: "Es el primer debate formal de la ONU sobre el ataque y muestra los límites del Consejo cuando el señalado tiene derecho de veto.",
    consequences: "Sin acción del Consejo, la presión se traslada a la vía bilateral, a la Asamblea General y a los países que se ofrezcan como mediadores.",
    mexicoImpact: "México se expone como puente diplomático en plena tensión con Washington; un acuerdo de combustible podría involucrar a sus envíos a la isla.",
    mapEvent: { lat: 40.7489, lng: -73.9680, kind: "evento", label: "Sede de la ONU, Nueva York" },
    sources: [
      src("KSAT (AP) — The Latest: UN holds emergency meeting over US attack on Cuba", "https://www.ksat.com/news/2026/12/29/the-latest-un-holds-emergency-meeting-over-us-attack-on-cuba/"),
      src("A Diario — Consejo de Seguridad cierra reunión sobre Cuba sin medidas", "https://www.adiario.mx/orbe/consejo-de-seguridad-cuba-sin-medidas/"),
      src("Cyprus Mail — Guterres condemns US strikes on Cuba as violation of international law", "https://cyprus-mail.com/2026/12/29/guterres-condemns-us-strikes-on-cuba-as-violation-of-international-law"),
      src("The Washington Post — U.N. chief, China, Russia condemn Trump's Cuba strikes at emergency meeting", "https://www.washingtonpost.com/national-security/2026/12/29/un-chief-china-russia-condemn-trumps-cuba-strikes-emergency-meeting/"),
      src("WJLA — Waltz: US strikes stopped Cuba from becoming 'Houthis of the Caribbean'", "https://wjla.com/news/nation-world/united-states-ambassador-mike-waltz-says-us-strikes-stopped-cuba-from-becoming-houthis-of-the-caribbean-president-trump-military-drones-missiles-havana-naval-shipyard-shipping-lanes-florida-terrorist-groups-chief-guterres-international-law-rubio"),
      src("Yahoo Noticias (EFE) — Solicita que México participe en reunión de Consejo de Seguridad ONU", "https://es-us.noticias.yahoo.com/solicita-m%C3%A9xico-participe-reuni%C3%B3n-consejo-104809576.html"),
      src("WINK News — Top US and Cuban diplomats spar over airstrikes at emergency UN Security Council meeting", "https://www.winknews.com/news/international/top-us-and-cuban-diplomats-spar-over-airstrikes-at-emergency-un-security-council-meeting/article_9446872d-ce24-4d98-8b71-c0e4b44b3751.html"),
      src("Publimetro — México pide participar en reunión de la ONU sobre Cuba", "https://www.publimetro.com.mx/nacional/2026/12/29/mexico-consejo-seguridad-onu-cuba/"),
      src("Milenio — México exhorta a respetar la soberanía de Cuba en reunión de la ONU", "https://www.milenio.com/politica/mexico-exhorta-a-respetar-la-soberania-de-cuba-en-reunion-de-la-onu"),
      src("Forbes México — México urge a la ONU impedir una escalada militar contra Cuba y advierte contra el veto", "https://forbes.com.mx/mexico-urge-a-la-onu-impedir-una-escalada-militar-contra-cuba-y-advierte-contra-el-veto/"),
      src("La Silla Rota — México pide en la ONU evitar escalada militar contra Cuba", "https://lasillarota.com/nacion/2026/12/29/mexico-insto-este-martes-al-consejo-de-seguridad-de-las-naciones-unidas-a-impedir-una-escalada-militar-tras-el-ataque-de-estados-u-543516.html"),
      src("N+ — México pide ante la ONU frenar escalada militar y permitir llegada de combustible a Cuba", "https://www.nmas.com.mx/internacional/mexico-pide-a-la-onu-frenar-una-escalada-militar-contra-cuba-y-evitar-el-veto-de-eua/"),
      src("Síntesis — México pide en la ONU frenar escalada en Cuba y propone acuerdo para combustible", "https://sintesis.mx/2026/12/29/mexico-onu-frenar-escalada-cuba/"),
      src("El Universal — México insta al Consejo de Seguridad a impulsar diálogo urgente y levantar embargo", "https://www.eluniversal.com.mx/mundo/mexico-insta-al-consejo-de-seguridad-a-impulsar-dialogo-urgente-y-levantar-embargo-contra-cuba-aboga-por-el-respeto-a-la-soberania/"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-29T19:56:00Z", slug: "imss-12-acciones-120-dias-8646-bases-807-especialistas-avance-dia-63", kind: "noticia",
    title: "El IMSS entrega 8,646 bases, pero solo ha contratado a 807 de los 2,500 especialistas que busca",
    subtitle: "El plan de 12 acciones en 120 días llegó al día 63 con un avance cercano a 60%, según el instituto. Debe concluir en febrero.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["IMSS", "Zoé Robledo", "salud", "médicos especialistas", "basificación", "Sheinbaum"],
    summary: [
      "La entrega de bases va en 76% de la meta de 11,325.",
      "La contratación de especialistas es el punto más rezagado: 32%.",
      "El plan termina el 24 de febrero de 2027.",
    ],
    body: `[HECHO] El Instituto Mexicano del Seguro Social (IMSS) ha entregado 8,646 plazas de base dentro de su plan de 12 acciones en 120 días, según Excélsior, El Sol de Nayarit y Hoy Tamaulipas. Equivale a 76% de la meta de 11,325.

[HECHO] El director del instituto, Zoé Robledo, presentó los datos este martes 29 de diciembre en la conferencia de la presidenta Claudia Sheinbaum. El avance general ronda 60%, según Imagen Radio y Edomex Al Día.

## Dónde va bien y dónde no

- **Bases:** 8,646 de 11,325 (76%).
- **Médicos especialistas:** 807 de 2,500 (32%), según Hoy Tamaulipas y Los Noticieristas.

[HECHO] Faltan cerca de 1,700 especialistas para cumplir el objetivo.

[ANÁLISIS] La diferencia tiene lógica. Dar una base a quien ya trabaja como eventual es sobre todo un trámite laboral y presupuestal. Contratar a un especialista exige encontrarlo, y muchos prefieren el sector privado o las grandes ciudades.

## El calendario

[HECHO] El plan contempla 120 días y termina el 24 de febrero de 2027. El corte presentado corresponde al día 63, según los reportes de la conferencia.

[ANÁLISIS] Con poco más de la mitad del tiempo consumido, las bases van por delante del calendario y los especialistas van muy por detrás. Para llegar a la meta, el instituto tendría que contratar en los 57 días restantes más del doble de lo que logró hasta ahora.

## Qué cambia para el paciente

[ANÁLISIS] Una base da estabilidad al personal, pero no aumenta por sí sola el número de consultas. Lo que más influye en la espera para ver a un cardiólogo o a un traumatólogo es que haya más especialistas y quirófanos disponibles.

[EN DESARROLLO] Las cifras provienen del propio IMSS. En los reportes consultados no hay una evaluación externa ni datos de cuánto se han reducido los tiempos de espera.

## Si es derechohabiente

Las citas de medicina familiar pueden consultarse en la aplicación IMSS Digital o en su clínica. Confirme los horarios de fin de año antes de acudir; las urgencias atienden todos los días.

## Qué sigue

[ANÁLISIS] El siguiente corte permitirá ver si la contratación de especialistas se acelera en enero. Es el dato que conviene vigilar.`,
    context: "El gobierno lanzó el plan a finales de octubre para mejorar consultas, cirugías, personal e infraestructura del IMSS.",
    whyItMatters: "El IMSS es la mayor institución de seguridad social del país y la falta de especialistas es una de las quejas más frecuentes.",
    consequences: "Si no se cubren las plazas, el plan podría cumplir en lo laboral sin que el paciente note menos espera.",
    mexicoImpact: "Directo para los trabajadores afiliados, sus familias y el personal eventual del instituto.",
    sources: [
      src("Excélsior — IMSS presenta avances de las 12 acciones en 120 días; reporta 8 mil 646 basificaciones", "https://www.excelsior.com.mx/nacional/imss-presenta-avances-12-acciones-120-dias-reporta-8-mil-646-basificaciones"),
      src("El Sol de Nayarit — IMSS reporta 76% de avance en basificación dentro de su plan de 12 acciones", "https://elsoldenayarit.mx/sociedad/imss-reporta-76-de-avance-en-basificacion-dentro-de-su-plan-de-12-acciones"),
      src("Hoy Tamaulipas — Entrega IMSS más de 8 mil plazas de base y contrata a 807 especialistas", "https://www.hoytamaulipas.net/notas/637448/Entrega-IMSS-mas-de-8-mil-plazas-de-base-y-contrata-a-807-especialistas.html"),
      src("Los Noticieristas — Pendientes 1,700 médicos especialistas por contratar", "https://losnoticieristas.com/mananera/2026/12/29/imss-reporta-avances-en-plan-de-120-dias-faltan-medicos-especialistas-167638.html"),
      src("Imagen Radio — Presidenta informa avance del 60% del programa de 12 acciones del IMSS", "https://www.imagenradio.com.mx/ultima-hora/presidenta-informa-avance-60-programa-integral-12-acciones-120-dias-imss"),
      src("Edomex Al Día — Va muy bien programa integral de 12 acciones en 120 días del IMSS", "https://edomexaldia.com/va-muy-bien-programa-integral-de-12-acciones-en-120-dias-del-imss-presidenta-claudia-sheinbaum-registra-un-avance-general-de-cerca-de-60/"),
      src("UnoTV — IMSS presenta 12 acciones para 120 días", "https://www.unotv.com/nacional/imss-12-acciones-plan-120-dias/"),
    ],
    developing: false, authorName: DESK, authorRole: "Política",
  },
  {
    at: "2026-12-29T19:56:00Z", eventDate: "2026-12-28T12:00:00Z", slug: "qatar-buque-gas-bu-samra-ormuz-objetos-no-identificados-guardia-revolucionaria-tres-tanqueros-minas", kind: "noticia",
    title: "Otro buque de gas de Qatar es alcanzado en Ormuz; Irán dice que tres petroleros chocaron con minas",
    subtitle: "El Bu Samra sufrió daños y su tripulación está a salvo. La versión de la Guardia Revolucionaria no tiene confirmación independiente.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["QAT", "IRN", "OMN"], tags: ["Ormuz", "Qatar", "Nakilat", "Bu Samra", "gas natural licuado", "minas", "Guardia Revolucionaria"],
    summary: [
      "La naviera Nakilat reportó el impacto de varios objetos no identificados.",
      "Nadie resultó herido y los daños están en evaluación.",
      "La Guardia Revolucionaria habla de tres petroleros incendiados, sin identificarlos.",
    ],
    body: `[HECHO] Un buque qatarí de gas natural licuado, el Bu Samra, fue alcanzado por varios objetos no identificados el lunes 28 de diciembre mientras cruzaba el estrecho de Ormuz. Lo informó este martes su operador, Nakilat, según Al Jazeera, The Peninsula y TASS.

[HECHO] La tripulación está a salvo. El barco sufrió daños que aún se evalúan, según Al Jazeera y Qatar Tribune.

[EN DESARROLLO] Nakilat no dijo quién o qué causó el impacto. Ningún reporte consultado aporta pruebas de la autoría.

## La versión de Irán

[DECLARACIÓN: Guardia Revolucionaria de Irán] La fuerza naval iraní aseguró que tres petroleros se incendiaron tras chocar con minas en el estrecho, según Asharq Al-Awsat e Iran International. Uno estaría al norte del puerto omaní de Khasab y los otros dos en la parte occidental del paso.

[EN DESARROLLO] El comunicado no dio nombres, banderas ni carga de los barcos, y tampoco informó de víctimas. No hay verificación independiente. No está claro si alguno coincide con los dos buques que la agencia británica UKMTO reportó alcanzados el lunes cerca de Omán.

## Lo que ya se sabía

[HECHO] Es el cuarto caso de este tipo con un buque de gas qatarí en diciembre, según Al Jazeera. El anterior, el Al Shamal, fue alcanzado días antes en aguas del Golfo.

[HECHO] El lunes, el Comando Central estadounidense dijo haber destruido un dron naval iraní sospechoso de intentar colocar minas.

## Por qué importa el gas

[ANÁLISIS] Un buque de gas licuado no se sustituye con facilidad. La flota mundial es limitada, cada barco es muy costoso y repararlo puede tomar meses. Por eso varios ataques seguidos contra una sola naviera pesan más que el mismo número de incidentes repartidos entre petroleros.

[ANÁLISIS] Hay que tratar con cautela la versión de las minas. Irán ha presentado estos casos como consecuencia de usar rutas no autorizadas, un mensaje que también busca disuadir a otras empresas.

## Qué sigue

[ANÁLISIS] Falta la inspección del Bu Samra, algún aviso de la UKMTO que permita contrastar los tres casos y saber si Qatar cambia sus rutas o reduce envíos.`,
    context: "Qatar es uno de los mayores exportadores de gas natural licuado del mundo y sus cargamentos salen por el estrecho de Ormuz.",
    whyItMatters: "Los ataques alcanzan de nuevo a un país que no es parte del pulso entre Washington y Teherán.",
    consequences: "Pueden subir los seguros y fletes, y encarecerse el gas para compradores de Asia y Europa.",
    mexicoImpact: "Indirecto: México compra la mayor parte de su gas por ducto a Estados Unidos, pero un alza internacional puede influir en los precios de referencia.",
    heroImage: photo("ormuz", "Mapa del estrecho de Ormuz. Imagen de referencia."),
    mapEvent: { lat: 26.5667, lng: 56.2500, kind: "tension", label: "Estrecho de Ormuz" },
    sources: [
      src("Al Jazeera — Qatari gas carrier struck by unidentified objects in Strait of Hormuz", "https://www.aljazeera.com/news/2026/12/29/qatari-gas-carrier-struck-by-unidentified-objects-in-strait-of-hormuz"),
      src("The Peninsula — Qatar's LNG carrier hit by multiple unidentified objects in Strait of Hormuz", "https://thepeninsulaqatar.com/article/29/12/2026/qatars-lng-carrier-hit-by-multiple-unidentified-objects-in-strait-of-hormuz"),
      src("Qatar Tribune — Nakilat LNG carrier Bu Samra hit by multiple unidentified objects", "https://www.qatar-tribune.com/article/271941/latest-news/nakilat-lng-carrier-bu-samra-hit-by-multiple-unidentified-objects-in-strait-of-hormuz"),
      src("TASS — Qatari LNG tanker Bu Samra attacked in Strait of Hormuz", "https://tass.com/world/2242643"),
      src("Asharq Al-Awsat — Iran Says 3 Oil Tankers Struck Mines in Strait of Hormuz", "https://english.aawsat.com/world/5358062-iran-says-3-oil-tankers-struck-mines-strait-hormuz"),
      src("Iran International — IRGC claims three tankers struck naval mines near Strait of Hormuz", "https://www.iranintl.com/en/202612299619"),
      src("GMA News — Two tankers struck by projectiles near Oman while transiting Hormuz, UKMTO says", "https://www.gmanetwork.com/news/topstories/world/1013985/two-tankers-struck-by-projectiles-near-oman-while-transiting-hormuz-ukmto-says/story/"),
      src("Fox News — US strikes Iranian sea drone suspected of laying mines in Strait of Hormuz", "https://www.foxnews.com/world/us-forces-take-out-iranian-sea-drone-suspected-attempting-plant-mines-critical-waterway"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-29T19:56:00Z", eventDate: "2026-12-28T12:00:00Z", slug: "ciclon-bomba-costa-este-estados-unidos-virginia-nueva-york-muertos-apagones-vuelos-28-diciembre-2026", kind: "noticia",
    title: "Un «ciclón bomba» golpea la costa este de Estados Unidos: al menos tres muertos y cientos de miles sin luz",
    subtitle: "Las víctimas murieron por la caída de árboles en Virginia y Nueva York. Más de mil vuelos fueron cancelados el lunes.",
    category: "ultima-hora", regions: ["estados-unidos-canada"], countries: ["USA"], tags: ["ciclón bomba", "tormenta", "Virginia", "Nueva York", "apagones", "vuelos cancelados"],
    summary: [
      "AP y NBC cuentan al menos tres muertos; otros reportes hablan de cuatro.",
      "Más de 500,000 clientes seguían sin electricidad a primera hora del martes.",
      "Boston, Nueva York y Washington concentraron las cancelaciones.",
    ],
    body: `[HECHO] Una fuerte tormenta que se intensificó hasta convertirse en un «ciclón bomba» golpeó la costa este de Estados Unidos el lunes 28 de diciembre. Hay al menos tres muertos, según WCPO y Yahoo News.

[HECHO] Dos personas murieron en Virginia y una en el sur del estado de Nueva York, en incidentes distintos con árboles caídos, según esos medios, que citan a AP.

[EN DESARROLLO] El balance puede cambiar. The Daily Jagran y Newsy Today hablan de cuatro muertos.

## Sin electricidad

[HECHO] Los cortes dejaron sin servicio a cientos de miles de hogares y negocios. Más de 500,000 clientes, de Virginia a Maine, seguían a oscuras a primera hora del martes, según Yahoo News, que cita a ABC News.

[EN DESARROLLO] No hay una cifra única del punto máximo. Weather.com habla de 680,000 clientes afectados y HNGN de más de 750,000. Cada medición corresponde a una hora diferente.

## Vuelos

[HECHO] El lunes se cancelaron más de mil vuelos en Estados Unidos, según The Daily Jagran y la cobertura de AP, que llega a contar más de 1,750 al final del día. Los aeropuertos de Boston, Nueva York y Washington estuvieron entre los más afectados.

Si viaja al noreste de Estados Unidos o hace conexión allí, revise el estado de su vuelo con la aerolínea antes de salir. Los retrasos suelen extenderse uno o dos días, porque aviones y tripulaciones quedan fuera de lugar.

## Qué es un ciclón bomba

[ANÁLISIS] El término describe una tormenta cuya presión central baja muy rápido, por lo general 24 milibares o más en 24 horas. No es un huracán ni un artefacto. Esa caída produce vientos intensos en poco tiempo, y por eso los árboles y el tendido eléctrico son lo primero que falla.

## Qué sigue

[ANÁLISIS] El mayor riesgo ahora es el frío en las casas sin calefacción. También preocupa el uso de generadores o parrillas en interiores, que puede causar intoxicación por monóxido de carbono.

[ANÁLISIS] Falta el conteo definitivo de víctimas y el calendario para restablecer el servicio en Virginia, el estado con más cortes.`,
    context: "La región ya había tenido una tormenta en Nochebuena que afectó vuelos y suministro eléctrico.",
    whyItMatters: "Afecta a una de las zonas más pobladas de Estados Unidos en plena temporada de viajes de fin de año.",
    consequences: "Puede haber más retrasos aéreos y días sin luz en zonas con muchos árboles caídos.",
    mexicoImpact: "Importa a los viajeros con vuelos a Nueva York, Boston o Washington y a la comunidad mexicana de la región. En los reportes consultados no se mencionan mexicanos entre las víctimas.",
    mapEvent: { lat: 37.5407, lng: -77.4360, kind: "evento", label: "Virginia, Estados Unidos (referencia: Richmond)" },
    sources: [
      src("WCPO — Powerful East Coast storm kills at least 3, disrupts travel and knocks out power", "https://www.wcpo.com/weather/powerful-east-coast-storm-kills-at-least-3-disrupts-travel-and-knocks-out-power"),
      src("Yahoo News — Bomb cyclone slams East Coast, leaving at least 3 dead and 500,000 without power", "https://www.yahoo.com/news/weather-news/article/bomb-cyclone-slams-east-coast-leaving-at-least-3-dead-and-700000-without-power-104220702.html"),
      src("The Daily Jagran — US Bomb Cyclone: At Least Four Dead, Over 1,000 Flights Cancelled", "https://www.thedailyjagran.com/world/news/us-bomb-cyclone-at-least-four-dead-over-1000-flights-cancelled-as-powerful-storm-batters-east-coast-virginia-new-york-world-news-10341667"),
      src("Newsy Today — Bomb Cyclone Kills Four as Millions Face East Coast Storm Alerts", "https://www.newsy-today.com/bomb-cyclone-kills-four-millions-face-east-coast-storm/"),
      src("Weather.com — Nor'easter hammers the East Coast", "https://weather.com/2026/12/28/news/weather/liveblogs/east-coast-noreaster-updates"),
      src("HNGN — Bomb Cyclone Kills 3, Knocks Out Power to Over 750,000", "https://hngn.com/articles/274261/20261228/bomb-cyclone-buries-appalachians-cuts-power-600000-east.htm"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-29T19:56:00Z", slug: "sheinbaum-no-ira-toma-posesion-lula-velasco-cardenas-batel-acuerdo-pemex-petrobras-por-firmarse", kind: "breve",
    title: "Sheinbaum no irá a la toma de posesión de Lula y dice que el acuerdo Pemex–Petrobras está por firmarse",
    subtitle: "El canciller Roberto Velasco y Lázaro Cárdenas Batel representarán a México. No hay fecha para la firma del convenio petrolero.",
    category: "diplomacia", regions: ["mexico", "america-latina"], countries: ["MEX", "BRA"], tags: ["Sheinbaum", "Lula", "Brasil", "Pemex", "Petrobras", "Roberto Velasco"],
    summary: [
      "La presidenta citó su agenda de inicios de año.",
      "Buscará una llamada con Lula para invitarlo a México.",
      "El convenio entre las dos petroleras sigue sin fecha.",
    ],
    body: `[HECHO] Claudia Sheinbaum no asistirá a la toma de posesión del presidente de Brasil, Luiz Inácio Lula da Silva, por compromisos de agenda. Lo dijo este martes 29 de diciembre, según La Jornada, Forbes México y Meganoticias.

[HECHO] En su lugar irán el canciller Roberto Velasco y el jefe de la Oficina de la Presidencia, Lázaro Cárdenas Batel, según Ovaciones y Yahoo Noticias (EFE).

[HECHO] La presidenta buscará una llamada con Lula para felicitarlo e invitarlo a visitar México, según La Jornada y POSTA.

[EN DESARROLLO] Las fuentes no coinciden en la fecha de la ceremonia. La Jornada, La Política Online y Ovaciones señalan el 5 de enero de 2027; otros reportes dicen que será el 1 de enero.

## El acuerdo petrolero

[DECLARACIÓN: Claudia Sheinbaum] El convenio entre Pemex y Petrobras está por firmarse, afirmó, según POSTA y La Política Online.

[HECHO] No precisó cuándo ni qué compromisos tendrá cada empresa, según Ovaciones. El anuncio tiene antecedentes: en junio ya se hablaba de una firma próxima, según Por Esto, y en agosto ambos mandatarios revisaron el tema, según El Diario.

## Qué significa

[ANÁLISIS] Petrobras tiene una larga experiencia en aguas profundas, un terreno en el que Pemex ha avanzado poco. Ese es el atractivo para México. Para Brasil, el interés está en abrir oportunidades fuera de su territorio.

[ANÁLISIS] Conviene esperar el texto. Un convenio de intercambio técnico es muy distinto de un contrato para explotar campos en conjunto, que implica inversión, riesgo y reparto de producción. Después de varios meses de anuncios, lo que cuenta es el documento firmado.

## Qué sigue

[ANÁLISIS] El viaje de la delegación mexicana a Brasilia es una ocasión natural para avanzar en el convenio, aunque nadie ha confirmado que se vaya a firmar allí.`,
    context: "Lula fue reelegido en 2026. México y Brasil son las dos mayores economías de América Latina.",
    whyItMatters: "La relación con Brasil gana peso para México en un momento de tensión con Washington.",
    consequences: "La firma daría a Pemex un socio técnico; otro aplazamiento restaría credibilidad al anuncio.",
    mexicoImpact: "Directo para Pemex, que necesita tecnología y capital para sostener su producción.",
    sources: [
      src("La Jornada — Sheinbaum invitará a Lula a México; por agenda, no irá a su toma de protesta", "https://www.jornada.com.mx/noticia/2026/12/29/politica/sheinbaum-invitara-a-lula-a-mexico-por-agenda-no-ira-a-su-toma-de-protesta"),
      src("Forbes México — Sheinbaum no asistirá a la toma de posesión de Lula pero enviará una representación", "https://forbes.com.mx/sheinbaum-no-asistira-a-la-toma-de-posesion-de-lula-pero-enviara-una-representacion-de-mexico"),
      src("Meganoticias — Sheinbaum no asistirá a investidura de Lula; lo invitará a México", "https://www.meganoticias.mx/cdmx/noticia/sheinbaum-no-asistir%C3%A1-a-investidura-de-lula-lo-invitar%C3%A1-a-m%C3%A9xico/802050"),
      src("Yahoo Noticias (EFE) — Sheinbaum no asistirá a la toma de posesión de Lula", "https://es-us.noticias.yahoo.com/sheinbaum-asistir%C3%A1-toma-posesi%C3%B3n-lula-152031453.html"),
      src("La Política Online — Sheinbaum no viajará a la asunción de Lula, pero anunció avances con Petrobras", "https://www.lapoliticaonline.com/mexico/politica-mx/sheinbaum-no-viajara-a-la-asuncion-de-lula-pero-anuncio-avances-en-la-firma-del-acuerdo-con-petrobras/"),
      src("POSTA — Sheinbaum felicitará a Lula por su reelección, pero no asistirá a su toma de protesta", "https://www.posta.com.mx/mexico/sheinbaum-felicitara-a-lula-por-su-reeleccion-pero-no-asistira-a-su-toma-de-protesta/vl2296670"),
      src("Ovaciones — Gobierno alista acuerdo con Petrobras; Sheinbaum no irá a investidura", "https://ovaciones.com/noticias/nacional/gobierno-alista-acuerdo-con-petrobras-y-encuentro-con-lula/1019069"),
      src("Por Esto — Claudia Sheinbaum y Lula impulsan acuerdo entre Pemex y Petrobras", "https://www.poresto.com/mexico/2026/6/10/claudia-sheinbaum-y-lula-impulsan-acuerdo-entre-pemex-y-petrobras-esto-negociaron-mexico-y-brasil.html"),
      src("El Diario — Habla Sheinbaum con Lula sobre acuerdo Pemex-Petrobras", "https://diario.mx/nacional/2026/aug/13/habla-sheinbaum-con-lula-sobre-acuerdo-pemex-petrobras-1133167.html"),
    ],
    developing: true, authorName: DESK, authorRole: "Política",
  },
];

export default day;
