/**
 * Notas del 17 de diciembre de 2026 (centro de México).
 * Agregadas por la actualización automática. Cada dato con 2+ fuentes independientes.
 */
import { DESK, INVEST, photo, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  {
    at: "2026-12-17T17:08:00Z", slug: "bce-sube-tasas-275-tercera-alza-2026-boe-pausa", kind: "noticia", featured: true,
    title: "El BCE sube sus tasas a 2.75%, su tercera alza del año; el Banco de Inglaterra se detiene en 4%",
    subtitle: "Fráncfort sigue los pasos de la Fed por un choque energético que mantiene la inflación alta; en Londres, la pausa se decidió por un solo voto.",
    category: "economia", regions: ["europa", "mexico"], countries: ["DEU", "GBR", "MEX"], tags: ["BCE", "Banco de Inglaterra", "tasas de interés", "inflación", "euro"],
    summary: [
      "El Banco Central Europeo elevó sus tres tasas clave en 25 puntos base; la de depósito queda en 2.75%.",
      "Su personal ahora prevé una inflación promedio de 3.1% en 2026 y 2027, y un regreso a la meta de 2% hasta 2029.",
      "El Banco de Inglaterra mantuvo su tasa en 4% por cinco votos contra cuatro; la minoría pedía subir a 4.25%.",
    ],
    body: `[HECHO] El Consejo de Gobierno del Banco Central Europeo (BCE) decidió este jueves 17 de diciembre subir en 25 puntos base sus tres tasas de interés de referencia, de acuerdo con el comunicado oficial de la institución y con la cobertura de CNBC y Euronews. Es la tercera alza de 2026.

[HECHO] Con el ajuste, la tasa de la facilidad de depósito —la referencia principal de su política— pasa a 2.75%; la de operaciones principales de financiamiento, a 2.90%, y la de la facilidad marginal de crédito, a 3.15%. Las nuevas tasas entran en vigor el 23 de diciembre, según el comunicado del BCE.

[HECHO] El banco central explicó que el choque energético que comenzó en marzo ha durado más de lo previsto y seguirá presionando la inflación en el corto plazo. Las nuevas proyecciones de su personal ubican la inflación general en un promedio de 3.1% tanto en 2026 como en 2027, con un regreso a la meta de 2% hasta 2029, según el propio BCE y Euronews.

[HECHO] La decisión estaba ampliamente anticipada por el mercado. El BCE reiteró que no se compromete de antemano con una trayectoria de tasas y que decidirá reunión por reunión.

## El relevo en Fráncfort

[HECHO] Christine Lagarde dejará la presidencia del BCE en febrero. Los líderes europeos eligieron en noviembre al español Pablo Hernández de Cos, exgobernador del Banco de España y actual director del Banco de Pagos Internacionales, como su sucesor, según Al Jazeera y Associated Press.

## Londres, en pausa por un voto

[HECHO] Horas antes, el Banco de Inglaterra mantuvo su tasa en 4% en una votación dividida de cinco contra cuatro: los cuatro miembros en minoría querían subirla a 4.25%, de acuerdo con Quartz y CNBC. La decisión sorprendió a una parte del mercado, que esperaba un aumento.

[ANÁLISIS] Con la Fed (que subió el 9 de diciembre), el BCE y el Banco de Japón —que se espera actúe el viernes— endureciendo su política, el mundo desarrollado vive un ciclo de alzas impulsado por la energía. Para Banxico, que anuncia hoy su decisión con la tasa en 6.25%, ese entorno reduce el margen para seguir recortando sin presionar al peso.

${INVEST}`,
    context: "La guerra en Medio Oriente que comenzó a finales de febrero disparó los precios de la energía y obligó a varios bancos centrales a revertir el ciclo de recortes de 2024–2025.",
    whyItMatters: "El BCE fija el costo del dinero para los 20 países del euro, el segundo bloque económico del mundo y un socio comercial clave de México.",
    consequences: "Tasas más altas en Europa y EE. UU. encarecen el financiamiento global y tienden a restar atractivo relativo a las monedas emergentes.",
    mexicoImpact: "Un endurecimiento global coordinado limita el espacio de Banxico para bajar tasas y puede influir en el tipo de cambio y en el costo de la deuda que México coloca en euros.",
    mapEvent: { lat: 50.1096, lng: 8.7032, kind: "economia", label: "Decisión del BCE" },
    sources: [
      src("Banco Central Europeo — Monetary policy decisions (17.12.2026)", "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html", "oficial"),
      src("CNBC — European Central Bank follows Fed with rate hike after surprise UK hold", "https://www.cnbc.com/2026/12/17/boe-ecb-fed-interest-rates.html"),
      src("Euronews — ECB raises interest rates for third time in 2026 as energy shock keeps inflation high", "https://www.euronews.com/2026/12/17/ecb-raises-interest-rates-for-third-time-in-2026-as-energy-shock-keeps-inflation-high"),
      src("Quartz — Bank of England holds rates at 4% as ECB raises rates 25 basis points", "https://qz.com/bank-england-holds-rate-ecb-raises-121726"),
      src("Al Jazeera — Spanish economist to become new European Central Bank chief", "https://www.aljazeera.com/news/2026/11/26/spanish-economist-to-become-new-european-central-bank-chief"),
      src("AP vía WRAL — Leaders choose Spain's former central bank head as next ECB president", "https://www.wral.com/news/ap/d308b-leaders-choose-spains-former-central-bank-head-as-next-european-central-bank-president/"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2026-12-17T17:09:00Z", slug: "trenes-pasajeros-avance-mexico-queretaro-43-queretaro-irapuato-33", kind: "noticia",
    title: "Trenes de pasajeros: el tramo México–Querétaro lleva 43% de avance y Querétaro–Irapuato, 33%",
    subtitle: "El Gobierno presentó en la mañanera el estado de las obras; la meta es que México–Pachuca y México–Querétaro operen en 2027.",
    category: "mexico", regions: ["mexico"], countries: ["MEX"], tags: ["trenes de pasajeros", "infraestructura", "Querétaro", "Guanajuato", "Andrés Lajous"],
    summary: [
      "El tramo Ciudad de México–Querétaro tiene un avance físico de 43%, según los ingenieros militares que lo construyen.",
      "El tramo Querétaro–Irapuato, de unos 100 kilómetros, reporta 33% de avance y 8,216 empleos generados.",
      "El Gobierno estima que la red beneficiará a 41.3 millones de personas.",
    ],
    body: `[HECHO] El Gobierno federal presentó este jueves 17 de diciembre, en la conferencia matutina de la presidenta Claudia Sheinbaum, el avance de las obras de los nuevos trenes de pasajeros, según El Universal, Milenio y el periódico AM.

[HECHO] El tramo Querétaro–Irapuato, de alrededor de 100 kilómetros, registra un avance de 33%. Andrés Lajous, titular de la Agencia de Trenes y Transporte Público Integrado, informó que en la obra trabajan 1,259 máquinas y equipos y que se han generado 8,216 empleos, de acuerdo con El Universal y AM.

[HECHO] Para el tramo Ciudad de México–Querétaro, que recorrerá 232 kilómetros por el Estado de México e Hidalgo, el Agrupamiento de Ingenieros Felipe Ángeles reportó un avance físico de 43%.

[HECHO] El Gobierno estimó que la red de trenes beneficiará a 41.3 millones de personas, con una demanda potencial de 220 mil viajes diarios, según El Heraldo de México y Milenio.

## Qué sigue

[HECHO] La meta anunciada por Presidencia es que los servicios México–Pachuca (vía AIFA) y México–Querétaro comiencen a operar durante 2027.

[ANÁLISIS] El avance de 43% a poco más de un año de la meta deja un calendario apretado para el tramo más largo. La liberación del derecho de vía —el cuello de botella histórico de estas obras— será el indicador a vigilar en los próximos reportes.`,
    context: "El plan ferroviario de pasajeros es una de las obras insignia del sexenio; busca recuperar el transporte de pasajeros por tren en el centro y el Bajío.",
    whyItMatters: "Los trenes conectarían algunas de las zonas industriales y urbanas más dinámicas del país con la capital.",
    consequences: "Retrasos en los tramos encarecerían la obra y aplazarían los beneficios de movilidad prometidos.",
    mexicoImpact: "Afecta directamente a quienes viajan entre la CDMX, el Estado de México, Hidalgo, Querétaro y Guanajuato.",
    mapEvent: { lat: 20.5888, lng: -100.3899, kind: "evento", label: "Tren México–Querétaro–Irapuato" },
    sources: [
      src("El Universal — Tramo Querétaro-Irapuato registra avance de 33%; trenes tendrán hasta 76% de contenido nacional", "https://www.eluniversal.com.mx/nacion/tramo-queretaro-irapuato-registra-avance-de-33-lajous-trenes-tendran-hasta-76-de-contenido-nacional/"),
      src("AM — Tren Querétaro-Irapuato tiene un avance del 33%; genera más de ocho mil empleos", "https://www.am.com.mx/guanajuato/2026/12/17/tren-queretaro-irapuato-tiene-un-avance-del-33-genera-mas-de-ocho-mil-empleos-1878416.html"),
      src("Milenio — Nuevos trenes de México beneficiarán a más de 41 millones de personas", "https://www.milenio.com/politica/avance-trenes-de-mexico-beneficiaran-mas-de-41-millones-de-personas"),
      src("El Heraldo de México — Trenes beneficiarán a 41.3 millones de personas", "https://heraldodemexico.com.mx/nacional/2026/12/17/trenes-beneficiaran-a-413-millones-de-personas-en-todo-mexico-2933758.html"),
      src("Publimetro — Trenes en México: avances de las obras rumbo a 2027", "https://www.publimetro.com.mx/nacional/2026/12/17/trenes-mexico-avances-obras-2026-2027/"),
    ],
    authorName: DESK, authorRole: "México",
  },
  {
    at: "2026-12-17T17:10:00Z", slug: "sheinbaum-comida-chatarra-universidades-unam-itam", kind: "noticia",
    title: "Sheinbaum pide a la UNAM, el ITAM y otras universidades cumplir con la restricción a la comida chatarra",
    subtitle: "La presidenta apeló a la conciencia de las instituciones autónomas tras el fallo de la Corte que extendió la regulación a los campus universitarios.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["comida chatarra", "UNAM", "ITAM", "SCJN", "salud pública", "mañanera"],
    summary: [
      "En la mañanera del 17 de diciembre, Sheinbaum mencionó a Ciudad Universitaria y al ITAM como lugares donde se sigue vendiendo comida chatarra.",
      "Dijo que, por la autonomía universitaria, más que imponer desde el Gobierno hay que apelar a la conciencia.",
      "En octubre, la Suprema Corte validó por unanimidad que la restricción alcanza también a las universidades.",
    ],
    body: `[HECHO] La presidenta Claudia Sheinbaum pidió este jueves 17 de diciembre a las universidades públicas y privadas que cumplan con la regulación que restringe la venta de comida chatarra en las escuelas, y mencionó en particular a Ciudad Universitaria de la UNAM y al ITAM, según Excélsior, El Mañana y Eje Central.

[DECLARACIÓN: Claudia Sheinbaum] "Tienen que trabajar las propias universidades; es muy difícil desde el Gobierno, particularmente con instituciones autónomas. Más bien hay que apelar a la conciencia y al trabajo", dijo en Palacio Nacional, de acuerdo con Excélsior y El Mañana.

[HECHO] La mandataria aclaró que la intención no es retirar los puestos ni afectar a los pequeños comerciantes de los campus, sino que se ajuste la oferta para cumplir con la ley y cuidar la salud de los estudiantes, según Eje Central y Uno TV. Recordó que el país enfrenta un problema de salud pública por la diabetes y que la mayoría de edad de los alumnos no exime del cumplimiento de la norma.

## El antecedente judicial

[HECHO] El 13 de octubre de 2026, el Pleno de la Suprema Corte de Justicia de la Nación declaró constitucional, por unanimidad, la regulación que restringe la preparación, distribución y venta de alimentos y bebidas de bajo valor nutricional en las escuelas, y determinó que alcanza también a las universidades, según Publimetro y Xataka México.

[ANÁLISIS] El llamado de Sheinbaum reconoce un límite práctico: la regulación existe y fue validada por la Corte, pero su aplicación en instituciones autónomas y privadas depende en buena medida de ellas mismas. El tono conciliador, sin anunciar sanciones, sugiere que el Gobierno apostará a la presión pública antes que a la inspección.`,
    context: "La estrategia federal contra la comida chatarra se aplicó primero en educación básica; la Corte la extendió a todos los niveles educativos.",
    whyItMatters: "México tiene una de las tasas de obesidad y diabetes más altas del mundo; los campus universitarios concentran a millones de jóvenes.",
    consequences: "Las universidades podrían tener que renegociar contratos con comercios y cafeterías dentro de sus instalaciones.",
    mexicoImpact: "Afecta a estudiantes, trabajadores y comerciantes de las universidades del país, públicas y privadas.",
    mapEvent: { lat: 19.3321, lng: -99.1868, kind: "evento", label: "Ciudad Universitaria, UNAM" },
    sources: [
      src("Excélsior — Sheinbaum llama a la conciencia para frenar venta de comida chatarra en universidades", "https://www.excelsior.com.mx/nacional/sheinbaum-llama-conciencia-para-frenar-venta-comida-chatarra-universidades"),
      src("El Mañana — UNAM e ITAM bajo la lupa por la comida chatarra; esto dijo Sheinbaum", "https://elmanana.com.mx/nacional/2026/12/17/unam-e-itam-bajo-la-lupa-por-la-comida-chatarra-esto-dijo-sheinbaum-186294.html"),
      src("Eje Central — Mañanera de Sheinbaum hoy 17 de diciembre", "https://www.ejecentral.com.mx/nuestro-eje/mananera-de-sheinbaum-hoy-17-de-diciembre-avance-del-tren-a-queretaro-presidenta-pide-retirar-la-comida-chatarra-de-la-unam-y-el-itam"),
      src("Uno TV — Temas de la mañanera de Claudia Sheinbaum, 17 de diciembre de 2026", "https://www.unotv.com/nacional/la-mananera-de-claudia-sheinbaum-17-de-diciembre-de-2026/"),
      src("Publimetro — Adiós a la comida chatarra: SCJN frena su venta hasta en universidades", "https://www.publimetro.com.mx/noticias/2026/10/14/adios-a-la-comida-chatarra-scjn-frena-su-venta-hasta-en-universidades/"),
      src("Xataka México — Ni siquiera las universidades podrán vender comida chatarra: la SCJN avala la prohibición", "https://www.xataka.com.mx/legislacion-y-derechos/siquiera-universidades-podran-vender-comida-chatarra-mexico-scjn-avala-prohibicion"),
    ],
    authorName: DESK, authorRole: "Política",
  },
  {
    at: "2026-12-17T17:11:00Z", eventDate: "2026-12-16T21:00:00Z", slug: "huties-proyectil-planta-electrica-jazan-arabia-saudita", kind: "noticia", updatedAt: "2026-12-20T13:02:00Z",
    title: "Un proyectil atribuido a los hutíes impacta una planta eléctrica en Jazán y deja sin luz a parte de la región saudí",
    subtitle: "La coalición encabezada por Arabia Saudita advirtió que habrá respuesta; la embajada de EE. UU. emitió una alerta de seguridad para toda la región.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["SAU", "YEM", "USA"], tags: ["hutíes", "Arabia Saudita", "Yemen", "infraestructura energética", "Mar Rojo"],
    summary: [
      "La coalición saudí dijo que un proyectil lanzado por los hutíes golpeó una planta de generación eléctrica en Jazán.",
      "El ataque cortó la electricidad a un número limitado de usuarios; no se reportaron víctimas.",
      "Es el segundo ataque contra instalaciones eléctricas de la zona de Jazán en diciembre.",
    ],
    body: `[HECHO] Un proyectil impactó una planta de generación eléctrica en la región de Jazán, en el suroeste de Arabia Saudita, y provocó un corte de luz limitado, según The National y The Defense Post. Las autoridades sauditas atribuyeron el ataque a los rebeldes hutíes de Yemen, respaldados por Irán.

[DECLARACIÓN: general Turki al Maliki, vocero de la coalición] El portavoz de la coalición militar encabezada por Arabia Saudita afirmó que el proyectil fue lanzado por los hutíes y advirtió que los ataques tendrán respuesta, de acuerdo con The National y The Defense Post.

[HECHO] Los equipos técnicos restablecieron el servicio a la mayoría de los usuarios afectados y no se reportaron víctimas. Los hutíes no habían reivindicado el ataque.

[HECHO] Tras el incidente, la embajada de Estados Unidos en Riad emitió una alerta de seguridad en la que pidió a sus ciudadanos en Medio Oriente extremar la vigilancia, según ANI y Business Standard.

## Una cadena de ataques en Jazán

[HECHO] El 6 de diciembre, la coalición ya había denunciado un ataque hutí contra una central eléctrica en la isla de Farasán, frente a la costa de Jazán, según The National y Teleamazonas (con información de AFP). A finales de noviembre, un ataque contra la refinería de Aramco en Jazán mató a un trabajador, según Al Jazeera y Khaleej Times.

[HECHO] Actualización (20 de diciembre): el sábado 19 de diciembre la coalición encabezada por Arabia Saudita confirmó que atacó recursos de los hutíes en el puerto de Ras Isa y actuó contra tres buques acusados de contrabando, según Anadolu y Arab News. Los hutíes respondieron declarando objetivos a Yeda y los demás puertos saudíes del Mar Rojo, según Reuters y The Defense Post. Detalles en la nota "La coalición saudí ataca el puerto yemení de Ras Isa y tres buques".

[EN DESARROLLO] La versión de los medios hutíes sobre bombardeos sauditas en Saná sigue sin confirmación de fuentes independientes.

[ANÁLISIS] Los ataques reiterados contra infraestructura energética del sur saudí mantienen una prima de riesgo latente en el Mar Rojo, aunque el petróleo cotiza cerca de mínimos de cuatro meses por las expectativas de sobreoferta en 2027.`,
    context: "Los hutíes reanudaron en septiembre sus ataques con misiles y drones contra Arabia Saudita, lo que puso fin a la tregua de 2022, en el marco de la guerra regional con Irán.",
    whyItMatters: "Arabia Saudita es el mayor exportador de petróleo del mundo; los ataques a su infraestructura afectan la percepción de riesgo en el mercado energético.",
    consequences: "Una represalia saudí amplia podría reabrir el frente yemení y elevar el riesgo para el transporte marítimo en el Mar Rojo.",
    mexicoImpact: "Las tensiones en el Golfo influyen en el precio internacional del crudo, que afecta los ingresos petroleros de México y el costo de las gasolinas importadas.",
    mapEvent: { lat: 16.8892, lng: 42.5511, kind: "conflicto", label: "Ataque a planta eléctrica en Jazán" },
    sources: [
      src("The National — Houthi attack disrupts power supplies in Saudi Arabia's Jazan region", "https://www.thenationalnews.com/news/gulf/2026/12/17/houthi-attack-disrupts-power-supplies-in-saudi-arabias-jazan-region/"),
      src("The Defense Post — Saudi Arabia says Houthi projectile hit Jazan power plant", "https://thedefensepost.com/2026/12/17/saudi-arabia-says-houthi-projectile-hit-jazan-power-plant-cutting-electricity/"),
      src("ANI — Houthi attack hits Saudi power plant in Jazan; US issues security alert", "https://www.aninews.in/news/world/middle-east/houthi-attack-hits-saudi-power-plant-in-jazan-us-issues-security-alert-for-citizens-in-middle-east20261217060731/"),
      src("Business Standard — US issues security alert for citizens in West Asia after Houthi attack", "https://www.business-standard.com/world-news/us-issues-security-alert-for-citizens-in-west-asia-after-houthi-attack-126121700083_1.html"),
      src("Teleamazonas — Hutíes de Yemen atacan central eléctrica en isla saudí de Farasán", "https://www.teleamazonas.com/actualidad/noticias/internacional/huties-yemen-atacan-central-electrica-isla-saudi-farasan-heridos-135147/"),
      src("Al Jazeera — Attack on Saudi's Jazan refinery kills one person", "https://www.aljazeera.com/news/2026/11/26/attack-on-saudi-aramcos-jazan-refinery-kills-worker-disrupts-operations"),
      src("Khaleej Times — 1 killed after attack on Saudi's Jazan Aramco refinery", "https://www.khaleejtimes.com/world/gulf/saudi-arabia-jazan-aramco-refinery-attack-death-operations-halt"),
      src("Anadolu — Saudi-led coalition targets Houthi resources at Yemen's Port of Ras Isa, acts against 3 ships", "https://www.aa.com.tr/en/middle-east/saudi-led-coalition-targets-houthi-resources-at-yemen-s-port-of-ras-isa-acts-against-3-ships/4164790"),
      src("Arab News — Coalition targets Houthi resources at Yemen's Ras Issa port", "https://www.arabnews.com/saudi-arabia/coalition-targets-houthi-resources-at-yemens-ras-issa-port-says-three-ships-breached-inspection-rules-3017104"),
      src("Reuters vía U.S. News — Yemen's Houthis Threaten Saudi Ports After Ras Isa Operation", "https://www.usnews.com/news/world/articles/2026-12-19/yemens-houthis-threaten-saudi-ports-after-ras-isa-operation"),
      src("The Defense Post — Houthis Declare Jeddah, Saudi Red Sea Ports Targets, Urge Evacuation", "https://thedefensepost.com/2026/12/19/houthis-declare-jeddah-saudi-red-sea-ports-targets-urge-evacuation/"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  // ───────────── ENERGÍA ─────────────
  {
    at: "2026-12-17T17:12:00Z", slug: "petroleo-rebota-ataques-buques-ormuz-basora", kind: "noticia",
    title: "El petróleo rebota cerca de 2% tras nuevos ataques a buques tanque en Ormuz y cerca de Basora",
    subtitle: "El Brent volvió a la zona de 87 a 89 dólares por barril después de tocar mínimos de cuatro meses a inicios de semana.",
    category: "energia", regions: ["medio-oriente"], countries: ["IRN", "IRQ", "OMN", "MEX"], tags: ["petróleo", "Brent", "Ormuz", "Basora", "buques tanque"],
    summary: [
      "El Brent subía alrededor de 2% el jueves y cotizaba entre 87 y 89 dólares por barril, según la hora.",
      "Varios buques tanque fueron alcanzados por proyectiles en el estrecho de Ormuz y cerca del puerto iraquí de Basora.",
      "Nadie se ha atribuido los ataques; las cifras de barcos afectados difieren entre fuentes.",
    ],
    body: `[HECHO] Los precios del petróleo subieron alrededor de 2% este jueves 17 de diciembre. El Brent, referencia internacional, cotizaba en torno a 87.75 dólares por barril en la mañana europea y cerca de 88.9 dólares a media jornada, según reportes de Reuters y de FXEmpire.

[HECHO] El repunte siguió a una serie de ataques contra buques tanque en el estrecho de Ormuz y en las inmediaciones del puerto iraquí de Basora, en el norte del golfo Pérsico, reportados entre el 15 y el 17 de diciembre por medios especializados en transporte marítimo y agencias de la región.

## Lo que se sabe de los ataques

[HECHO] Varias embarcaciones fueron alcanzadas por proyectiles de origen no identificado; al menos una se incendió. Hasta el momento ningún grupo se ha atribuido los ataques.

[EN DESARROLLO] Las fuentes no coinciden en el número de buques afectados ni en el saldo de daños y tripulantes heridos, por lo que Argus Global 360 no da una cifra única.

## De mínimos de cuatro meses al rebote

[HECHO] El rebote ocurre después de que el Brent cayera a mínimos de cuatro meses a inicios de semana: el 15 de diciembre cotizaba alrededor de 85 dólares por barril, de acuerdo con Fortune y Bloomberg Government, presionado por la expectativa de exceso de oferta en 2027.

[ANÁLISIS] El mercado se mueve entre dos fuerzas: un pronóstico de sobreoferta para el próximo año, que empuja los precios a la baja, y el riesgo físico de interrupciones en Ormuz, por donde pasa cerca de una quinta parte del petróleo que se consume en el mundo. Cada nuevo ataque reactiva la prima de riesgo.

${INVEST}`,
    context: "Desde la guerra de 2026 en torno a Irán se mantiene bajo amenaza el tránsito por Ormuz; los ataques a buques han provocado alzas puntuales del crudo a lo largo del año.",
    whyItMatters: "Ormuz es el principal cuello de botella del petróleo mundial; cualquier interrupción se traslada a precios de gasolinas y a la inflación.",
    consequences: "Mayor volatilidad del crudo, seguros marítimos más caros y presión sobre la inflación global.",
    mexicoImpact: "Un crudo más caro mejora los ingresos petroleros, pero encarece las importaciones de gasolinas y el costo de mantener los precios de combustibles estables.",
    mapEvent: { lat: 26.5667, lng: 56.25, kind: "tension", label: "Estrecho de Ormuz" },
    heroImage: photo("ormuz", "Mapa del estrecho de Ormuz. Imagen de referencia, no del incidente."),
    sources: [
      src("Sunday Guardian (con Reuters) — Brent crude nears $88 after fresh tanker attacks in the Strait of Hormuz", "https://sundayguardianlive.com/world/brent-crude-oil-price-today-17-december-2026-brent-crude-nears-88-after-fresh-tanker-attacks-in-the-strait-of-hormuz-will-prices-cross-100-per-barrel-check-goldman-sachs-latest-forecast-337370"),
      src("FXEmpire — Oil prices rise as Gulf shipping risks disrupt supply routes", "https://fxempire.com/forecasts/article/oil-prices-rise-as-gulf-shipping-risks-disrupt-supply-routes-1653243"),
      src("Seatrade Maritime — Flurry of attacks may mark record day in Middle East conflict", "https://seatrade-maritime.com/security/flurry-of-attacks-may-mark-record-day-in-middle-east-conflict"),
      src("SANA — Tankers hit by unidentified projectiles in Strait of Hormuz and near Iraq's Basra", "https://sana.sy/en/middle-east/2369315/"),
      src("HNGN — Tanker attacks spread across Gulf as Iran threatens US warships", "https://www.hngn.com/articles/274151/20261217/tanker-attacks-spread-across-gulf-iran-threatens-us-warships.htm"),
      src("Fortune — Price of oil, 15 de diciembre de 2026", "https://fortune.com/article/price-of-oil-12-15-2026/"),
      src("Bloomberg Government — Oil near four-month low as glut outlook outweighs Hormuz risks", "https://news.bgov.com/international-trade/oil-near-four-month-low-as-glut-outlook-outweighs-hormuz-risks"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },

  // ───────────── ORO ─────────────
  {
    at: "2026-12-17T17:13:00Z", eventDate: "2026-12-15T00:00:00Z", slug: "banco-australia-vende-36-toneladas-oro", kind: "noticia",
    title: "El banco central de Australia vendió 36 toneladas de oro, casi la mitad de sus reservas del metal",
    subtitle: "Es su primera venta desde 1997. Obtuvo unos 7,200 millones de dólares australianos a un precio promedio de 4,140 dólares por onza; el oro cotiza hoy cerca de 3,680.",
    category: "metales-preciosos", regions: ["china-asia-pacifico"], countries: ["AUS", "MEX"], tags: ["oro", "bancos centrales", "reservas", "Australia"],
    summary: [
      "El Banco de la Reserva de Australia (RBA) vendió cerca de 36 toneladas de oro entre finales de septiembre e inicios de diciembre.",
      "Recibió alrededor de 7,200 millones de dólares australianos, a un precio promedio cercano a 4,140 dólares por onza.",
      "El RBA dijo que la venta responde a la gestión de riesgos de su portafolio y no a una apuesta sobre el precio del oro.",
    ],
    body: `[HECHO] El Banco de la Reserva de Australia (RBA) vendió alrededor de 36 toneladas de oro, un poco menos de la mitad de sus tenencias del metal, según reveló el subgobernador adjunto Christopher Kent en un discurso el 15 de diciembre, recogido por CNBC, Al Jazeera y Mining.com.

[HECHO] La operación le generó cerca de 7,200 millones de dólares australianos, que el banco mantuvo en divisas extranjeras. El precio promedio de venta fue de unos 4,140 dólares estadounidenses por onza. Las ventas comenzaron a finales de septiembre y las entregas concluyeron a inicios de diciembre.

[HECHO] Es la primera venta de oro del RBA desde 1997, cuando se deshizo de 167 toneladas.

## Por qué vendió

[HECHO] El banco central explicó que la decisión responde a criterios de liquidez y diversificación de sus reservas, y que no refleja una opinión sobre el precio actual del oro ni sobre su dirección futura. El RBA adoptará una nueva referencia de asignación de 10% de su portafolio no cubierto para el metal.

## El precio hoy

[HECHO] El oro al contado subía este jueves entre 0.5% y 0.8%, según la hora, y rondaba los 3,680 dólares por onza, de acuerdo con Estrategias de Inversión y Rumbo Minero. El nivel está más de 10% por debajo del precio promedio que obtuvo el RBA.

[ANÁLISIS] La venta va a contracorriente de la tendencia de los últimos años, en que los bancos centrales —sobre todo de economías emergentes— fueron compradores netos de oro. No implica por sí sola un cambio en esa tendencia, pero muestra que algunos bancos centrales aprovecharon los máximos de 2026 para reducir posiciones que habían crecido en valor.

${INVEST}`,
    context: "El oro alcanzó máximos históricos en 2026 y luego retrocedió con las alzas de tasas de la Reserva Federal y de otros bancos centrales.",
    whyItMatters: "Las compras y ventas de los bancos centrales son uno de los factores que más mueven la demanda de oro.",
    consequences: "Si otros bancos centrales siguen el ejemplo, la demanda oficial de oro podría moderarse en 2027.",
    mexicoImpact: "México es uno de los principales productores de oro y plata; el precio internacional incide en los ingresos de la minería y en el precio en pesos para ahorradores.",
    mapEvent: { lat: -33.8688, lng: 151.2093, kind: "economia", label: "Banco de la Reserva de Australia, Sídney" },
    heroImage: photo("oro2", "Lingote de oro de 400 onzas troy. Foto de archivo, no de las reservas del RBA."),
    sources: [
      src("Reserve Bank of Australia — Managing Australia's Official Reserve Assets (discurso de Christopher Kent)", "https://www.rba.gov.au/speeches/2026/sp-ag-2026-12-15.html", "oficial"),
      src("CNBC — Reserve Bank of Australia sells nearly half its gold", "https://www.cnbc.com/2026/12/15/australia-central-bank-gold-sale.html"),
      src("Al Jazeera — Why has Australia sold half of its gold reserves?", "https://www.aljazeera.com/news/2026/12/16/why-has-australia-sold-half-of-its-gold-reserves"),
      src("Mining.com — Australia's central bank sold about 36 tons of gold, just under half of holdings", "https://www.mining.com/web/australias-central-bank-sold-about-36-tons-of-gold-just-under-half-of-holdings/"),
      src("South China Morning Post — Australia's central bank sells nearly half its gold reserves in first sale since 1997", "https://www.scmp.com/news/asia/australasia/article/3378079/australias-central-bank-sells-nearly-half-its-gold-reserves-first-sale-1997"),
      src("Estrategias de Inversión — Bolsa hoy en directo, 17 de diciembre de 2026", "https://estrategiasdeinversion.com/actualidad/la-bolsa-hoy-en-directo/17-12-2026"),
      src("Rumbo Minero — Australia: Banco Central vende 36 toneladas de oro", "https://www.rumbominero.com/otros-paises/australia-banco-central-vende-36-toneladas-de-oro-por-us-4-650-millones/"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-17T19:54:00Z", slug: "sheinbaum-pide-austeridad-ministros-scjn-tarjetas-alimentos", kind: "noticia",
    title: "Sheinbaum pide a los ministros de la Corte \"comportarse con austeridad\" y cuestiona tarjetas de apoyo para alimentos",
    subtitle: "La presidenta respondió en la mañanera a reportes de que en la nueva Suprema Corte se planteó recuperar apoyos para gastos de alimentación con recursos públicos.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["Sheinbaum", "SCJN", "Suprema Corte", "austeridad", "reforma judicial"],
    summary: [
      "Claudia Sheinbaum pidió a los ministros de la Suprema Corte conducirse con austeridad y no regresar a privilegios de la Corte anterior.",
      "Cuestionó el uso de tarjetas de apoyo pagadas con recursos públicos para cubrir alimentos.",
      "Pidió a los ministros \"no traicionar\" la reforma judicial que les dio origen.",
    ],
    body: `[HECHO] La presidenta Claudia Sheinbaum pidió este jueves 17 de diciembre a los ministros de la Suprema Corte de Justicia de la Nación (SCJN) que se conduzcan con austeridad, durante su conferencia matutina en Palacio Nacional, según Excélsior, El Financiero y El Heraldo de México.

[HECHO] La mandataria respondió a reportes sobre la intención de asignar a los ministros tarjetas de apoyo para gastos de alimentación con cargo al presupuesto de la Corte, de acuerdo con El Financiero y Excélsior.

[DECLARACIÓN: Claudia Sheinbaum, presidenta de México] Dijo que los ministros "tienen que comportarse con austeridad" y que "ganan muy bien", según SinEmbargo y El Heraldo de México. También afirmó que no es correcto que se usen recursos públicos para ese tipo de gastos, de acuerdo con El Financiero y Excélsior.

[HECHO] Sheinbaum también pidió a los integrantes de la nueva Corte no traicionar la reforma judicial, informaron Milenio y MVS Noticias.

## El contexto

[HECHO] La actual integración de la SCJN surgió de la reforma judicial de 2024, que llevó a la elección por voto popular de ministros, magistrados y jueces. Uno de los argumentos del oficialismo para esa reforma fueron los salarios y las prestaciones de la Corte anterior.

[EN DESARROLLO] Los reportes difieren sobre el monto de los apoyos planteados y sobre si la propuesta fue aprobada o rechazada al interior de la Corte, por lo que Argus Global 360 no da una cifra ni un resultado.

[ANÁLISIS] El mensaje marca una línea pública de la presidenta frente a una Corte que, por su origen, es percibida como cercana al oficialismo. Que el reclamo venga de Palacio Nacional muestra que el gobierno quiere evitar que el tema de los privilegios judiciales —bandera de la reforma— se vuelva en su contra.`,
    context: "La reforma judicial de 2024 cambió la forma de elegir a los ministros de la Suprema Corte; los nuevos integrantes asumieron en 2025.",
    whyItMatters: "Las prestaciones de la Corte fueron uno de los argumentos centrales de la reforma judicial; su regreso pondría en duda uno de sus objetivos.",
    consequences: "La Corte podría verse presionada a aclarar públicamente qué apoyos recibirán sus integrantes en 2027.",
    mexicoImpact: "El presupuesto del Poder Judicial se financia con recursos públicos; las decisiones sobre prestaciones inciden en el gasto federal.",
    mapEvent: { lat: 19.4326, lng: -99.1332, kind: "evento", label: "Suprema Corte de Justicia de la Nación" },
    heroImage: photo("zocalo", "Zócalo de la Ciudad de México y Palacio Nacional, sede de la conferencia matutina. Foto de archivo."),
    sources: [
      src("Excélsior — Sheinbaum pide austeridad a ministros de la SCJN ante intento de recuperar gastos de representación", "https://www.excelsior.com.mx/nacional/sheinbaum-pide-austeridad-ministros-scjn-gastos-representacion-pensiones"),
      src("El Financiero — 'No es correcto que se usen recursos públicos': Sheinbaum cuestiona tarjetas de apoyo para ministros", "https://www.elfinanciero.com.mx/nacional/2026/12/17/no-es-correcto-que-se-usen-recursos-publicos-sheinbaum-cuestiona-tarjetas-de-apoyo-para-ministros/"),
      src("El Heraldo de México — Sheinbaum llama a ministros de la Corte a no restituir privilegios", "https://heraldodemexico.com.mx/nacional/2026/12/17/sheinbaum-llama-a-ministros-de-la-corte-a-no-restituir-privilegios-tienen-que-comportarse-con-austeridad-2933786.html"),
      src("SinEmbargo — Sheinbaum pide a los ministros \"comportarse con austeridad\"; \"ganan muy bien\"", "https://www.sinembargo.mx/4922435/sheinbaum-pide-a-los-ministros-comportarse-con-austeridad-ganan-muy-bien-afirma/"),
      src("Milenio — Sheinbaum llama a ministros a no traicionar reforma judicial", "https://www.milenio.com/politica/sheinbaum-pide-ministros-no-traicionar-reforma-judicial"),
      src("MVS Noticias — Pide Sheinbaum a ministros austeridad y no traicionar al pueblo", "https://mvsnoticias.com/nacional/2026/12/17/pide-sheinbaum-a-ministros-austeridad-y-no-traicionar-al-pueblo-757232.html"),
    ],
    authorName: DESK, authorRole: "Política",
  },
  {
    at: "2026-12-17T19:55:00Z", slug: "sheinbaum-relevo-jonathan-heath-banxico-candidatas-candidatos", kind: "noticia",
    title: "Sheinbaum aún no define quién relevará a Jonathan Heath en Banxico: \"tengo candidatas y candidatos\"",
    subtitle: "El periodo del subgobernador termina el 31 de diciembre; la propuesta de la presidenta debe pasar por el Senado y podría llegar hasta 2027.",
    category: "economia", regions: ["mexico"], countries: ["MEX"], tags: ["Banxico", "Jonathan Heath", "Sheinbaum", "Junta de Gobierno"],
    summary: [
      "La presidenta dijo que analiza perfiles para sustituir al subgobernador Jonathan Heath, cuyo periodo concluye el 31 de diciembre.",
      "No dio fecha para enviar su propuesta; varios medios apuntan a que la designación quedaría para 2027.",
      "El mismo día, Heath fue el único integrante de la Junta que votó por subir la tasa de interés.",
    ],
    body: `[HECHO] La presidenta Claudia Sheinbaum afirmó este jueves 17 de diciembre que todavía no decide quién sustituirá a Jonathan Heath en la Junta de Gobierno del Banco de México (Banxico), según Infobae, El CEO y El Cronista.

[DECLARACIÓN: Claudia Sheinbaum, presidenta de México] "En eso estoy, tengo candidatas y candidatos", dijo en su conferencia matutina, de acuerdo con 24 Horas e Imagen del Golfo. No precisó una fecha para presentar su propuesta.

[HECHO] MVS Noticias y El CEO reportaron que el nombramiento podría quedar para 2027, después de que concluya el periodo de Heath el 31 de diciembre.

## Quién es Heath y por qué se va

[HECHO] Jonathan Heath forma parte de la Junta de Gobierno de Banxico desde 2019 y su periodo concluye el 31 de diciembre de 2026, según El CEO y El Cronista.

[HECHO] Horas después de las declaraciones de la presidenta, Heath fue el único de los cinco integrantes de la Junta que votó por subir la tasa de interés a 6.50%; la mayoría la dejó en 6.25%, según Excélsior y Bloomberg Línea.

## Cómo se designa

[HECHO] Los subgobernadores de Banxico son propuestos por el Ejecutivo federal y ratificados por el Senado (o por la Comisión Permanente durante los recesos), conforme a la Ley del Banco de México.

[ANÁLISIS] Heath ha sido la voz más restrictiva de la Junta en los últimos años: votó en contra de varios recortes y ahora a favor de un alza. Su sustituto definirá en buena medida el tono de las decisiones de 2027. Un perfil más afín a bajar tasas reforzaría la mayoría actual; uno más cauto mantendría el contrapeso que Heath representó.`,
    context: "La Junta de Gobierno de Banxico tiene cinco integrantes: la gobernadora y cuatro subgobernadores, con periodos escalonados de ocho años.",
    whyItMatters: "La Junta de Gobierno decide la tasa de interés que determina el costo del crédito y el rendimiento del ahorro en México.",
    consequences: "Si la designación se retrasa, la Junta podría operar con cuatro integrantes al inicio de 2027.",
    mexicoImpact: "La composición de la Junta influye en la trayectoria de tasas de 2027, que afecta créditos, hipotecas y Cetes.",
    heroImage: photo("banxico", "Edificio del Banco de México en la Ciudad de México. Foto de archivo."),
    sources: [
      src("Infobae — Sheinbaum alista propuesta para nombrar nuevo subgobernador del Banco de México", "https://www.infobae.com/mexico/2026/12/17/sheinbaum-alista-propuesta-para-nombrar-nuevo-subgobernador-del-banco-de-mexico-ante-la-salida-de-jonathan-heath/"),
      src("El CEO — Sheinbaum aún no define quién sustituirá a Jonathan Heath en Banxico", "https://elceo.com/economia/claudia-sheinbaum-no-ha-decidido-sustituto-jonathan-heath-banxico/"),
      src("El Cronista — Sheinbaum todavía no definió quién reemplazará a Jonathan Heath", "https://www.cronista.com/mexico/finanzas-economia/claudia-sheinbaum-confeso-que-todavia-no-definio-quien-reemplazara-a-jonathan-heath-en-la-junta-de-gobierno-de-banxico/"),
      src("24 Horas — Sheinbaum analiza quién sustituirá a Heath: \"Tengo candidatas y candidatos\"", "https://24-horas.mx/mexico/claudia-sheinbaum-analiza-quien-sustituira-a-jonathan-heath-en-banxico-tengo-candidatas-y-candidatos/"),
      src("Imagen del Golfo — Sheinbaum aún no define relevo de Jonathan Heath en Banxico", "https://imagendelgolfo.mx/nacional/sheinbaum-aun-no-define-relevo-de-jonathan-heath-en-banxico-analiza-candidatas-y-candidatos-20261217-0029.html"),
      src("MVS Noticias — Sheinbaum deja para 2027 la sucesión de subgobernador en Banxico", "https://mvsnoticias.com/nacional/2026/12/17/sheinbaum-deja-para-2027-la-sucesion-de-subgobernador-en-banxico-757223.html"),
      src("Excélsior — Banxico mantiene su tasa en 6.25%; Heath votó por subirla", "https://www.excelsior.com.mx/finanzas/banxico-mantiene-tasa-interes-6-25-votacion-dividida-heath-voto-por-subirla"),
      src("Bloomberg Línea — Banxico deja la tasa en 6.25%", "https://www.bloomberglinea.com/latinoamerica/mexico/banxico-deja-la-tasa-en-625-en-medio-de-riesgos-al-alza-para-la-inflacion-al-cierre-de-2026/"),
      src("Banco de México — Ley del Banco de México (texto vigente)", "https://www.banxico.org.mx/marco-normativo/marco-juridico/ley-del-banco-de-mexico/ley-banco-mexico.html", "oficial"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2026-12-17T19:56:00Z", eventDate: "2026-12-16T12:00:00Z", slug: "rusia-ucrania-mayor-canje-prisioneros-guerra-bielorrusia", kind: "noticia",
    title: "Rusia y Ucrania realizan el mayor canje de prisioneros de la guerra; más de 2,000 liberados en dos días",
    subtitle: "El intercambio, en Bielorrusia y con enviados de EE. UU. como observadores, busca devolver a unos 3,400 prisioneros en total; las fuentes difieren en el saldo final.",
    category: "rusia-ucrania", regions: ["rusia-ucrania"], countries: ["RUS", "UKR", "BLR", "USA", "ARE"], tags: ["Ucrania", "Rusia", "prisioneros de guerra", "Witkoff", "Kushner"],
    summary: [
      "Cada bando entregó 500 prisioneros el 15 de diciembre y 502 el 16, según los reportes de ambos días.",
      "El canje total anunciado es de unos 3,400 prisioneros, la mitad de cada país; sería el mayor de la guerra.",
      "Los enviados estadounidenses Steve Witkoff y Jared Kushner supervisaron el intercambio.",
    ],
    body: `[HECHO] Rusia y Ucrania llevaron a cabo esta semana el mayor intercambio de prisioneros desde el inicio de la invasión rusa en 2022, según Al Jazeera, PBS NewsHour (AP) y The Washington Times. El canje se realiza en territorio de Bielorrusia.

[HECHO] En la primera jornada, el martes 15 de diciembre, cada bando entregó 500 prisioneros, informaron UPI y Al Jazeera. El miércoles 16 se intercambiaron otros 502 por lado, con lo que la cifra de liberados en dos días superó los 2,000, de acuerdo con AP y El Universal.

[HECHO] El acuerdo completo contempla el regreso de unos 3,400 prisioneros, la mitad de cada país, según Al Jazeera y Euronews. El presidente de EE. UU., Donald Trump, atribuyó el canje a sus llamadas con Vladímir Putin y Volodímir Zelenski, de acuerdo con Al Jazeera y El Universal.

[HECHO] Los enviados estadounidenses Steve Witkoff y Jared Kushner estuvieron presentes y se reunieron con representantes de ambos bandos, según PBS NewsHour (AP) y El Universal. Emiratos Árabes Unidos también participó como mediador.

[EN DESARROLLO] Las fuentes no coinciden en el calendario de las fases restantes ni en el total final: algunas hablan de entregas adicionales antes de fin de año y otras citan cifras distintas por bando. Argus Global 360 no da un saldo único hasta que haya confirmación oficial de ambas partes.

## El contexto

[HECHO] El canje se anunció junto con tres treguas navideñas de 48 horas, mientras las negociaciones de paz siguen estancadas, según Al Jazeera.

[ANÁLISIS] Los intercambios de prisioneros han sido uno de los pocos terrenos de cooperación entre Moscú y Kiev durante la guerra. Su escala actual, junto con las treguas, muestra que la mediación de Washington logra acuerdos humanitarios, pero no ha movido todavía las posiciones de fondo sobre territorio y seguridad.`,
    context: "Rusia invadió Ucrania en febrero de 2022. Desde entonces, ambos países han hecho decenas de canjes de prisioneros con mediación de terceros, entre ellos Emiratos Árabes Unidos y Turquía.",
    whyItMatters: "Es el mayor gesto humanitario entre ambos países en casi cinco años de guerra y coincide con un nuevo impulso diplomático de EE. UU.",
    consequences: "Si se completan las fases restantes y las treguas se respetan, podría abrirse espacio para retomar negociaciones directas en 2027.",
    mexicoImpact: "El curso de la guerra influye en los precios internacionales de energía y granos, que inciden en la inflación en México.",
    mapEvent: { lat: 51.5, lng: 30.6, kind: "conflicto", label: "Frontera Bielorrusia–Ucrania, zona del canje" },
    sources: [
      src("Al Jazeera — Russia and Ukraine conduct largest prisoner swap of war", "https://www.aljazeera.com/news/2026/12/15/russia-and-ukraine-conduct-largest-prisoner-swap-of-war"),
      src("PBS NewsHour (AP) — Russia and Ukraine conduct their biggest prisoner swap of the war as U.S. envoys watch", "https://www.pbs.org/newshour/world/russia-and-ukraine-conduct-their-biggest-prisoner-swap-of-the-war-as-us-envoys-watch", "agencia"),
      src("The Washington Times — The biggest Russia-Ukraine prisoner swap to take place over the next two days", "https://www.washingtontimes.com/news/2026/dec/15/biggest-russia-ukraine-prisoner-swap-take-place-next-two-days/"),
      src("UPI — First batch of 500 prisoners in Ukraine-Russia exchange come home", "https://www.upi.com/Top_News/World-News/2026/12/15/ukraine-prisoner-swap-russia/3851797360053/"),
      src("Euronews — Russia-Ukraine prisoner exchange continues with 3,404 releases planned", "https://www.euronews.com/video/2026/12/16/russia-ukraine-prisoner-exchange-continues-with-3404-releases-planned"),
      src("El Universal — Rusia y Ucrania intercambian más prisioneros; emisarios de Trump supervisan canje", "https://www.eluniversal.com.mx/mundo/rusia-y-ucrania-intercambian-mas-prisioneros-emisarios-de-trump-supervisan-canje-y-se-reunen-con-representantes-de-ambos-bandos/"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-17T19:57:00Z", slug: "wall-street-nasdaq-sube-3-por-ciento-chips-micron", kind: "noticia", updatedAt: "2026-12-18T02:05:00Z",
    title: "Wall Street cierra con su segundo mejor día de 2026: el Nasdaq sube 4.1% y Nvidia casi 12%",
    subtitle: "Los fabricantes de chips encabezaron el rebote del jueves; los 11 sectores del S&P 500 terminaron en positivo. Micron reportó tras el cierre.",
    category: "trading", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "MEX"], tags: ["Wall Street", "Nasdaq", "S&P 500", "semiconductores", "Micron", "Nvidia"],
    summary: [
      "El Nasdaq cerró el jueves 17 de diciembre con un alza de alrededor de 4.1% y el S&P 500 con cerca de 3.2%, su segunda mayor subida diaria del año.",
      "Nvidia ganó casi 12%, impulsada por reportes de que Anthropic negocia un financiamiento de unos 17 mil millones de dólares para comprar sus chips.",
      "Los 11 sectores del S&P 500 terminaron en terreno positivo.",
    ],
    body: `**Actualización (17 de diciembre, 20:05 h del centro de México):** se agregaron las cifras de cierre; la versión anterior tenía datos de media sesión.

[HECHO] Las bolsas de Nueva York cerraron este jueves 17 de diciembre con fuertes ganancias. El Nasdaq Composite subió alrededor de 4.1% y el S&P 500 cerca de 3.2%, según AP (vía The Telegraph), Invezz y The Company Chronicle. Para el S&P 500 fue su segunda mayor alza diaria de 2026, de acuerdo con AP y Chip Dispatch.

[HECHO] El Dow Jones Industrial también terminó con ganancias, aunque más moderadas que las del Nasdaq, según AP e Invezz.

[HECHO] Los 11 sectores del S&P 500 cerraron en positivo, con tecnología al frente, de acuerdo con The Motley Fool y Vista Global.

## Qué impulsó el alza

[HECHO] Nvidia subió casi 12% y fue la acción que más aportó al avance del S&P 500, según AP y The Motley Fool.

[HECHO] Anthropic negocia con Goldman Sachs, Apollo Global Management y Blackstone un financiamiento de deuda de alrededor de 17 mil millones de dólares para comprar chips de Nvidia, informaron Bloomberg y Reuters. Las conversaciones están en una etapa temprana y el acuerdo se cerraría, en su caso, el próximo año; no hay una operación firmada.

[HECHO] El rebote se da después de una fuerte caída: al cierre del martes 15, Nvidia cotizaba muy por debajo de su máximo histórico de octubre, según TipRanks y The Motley Fool.

[HECHO] Micron, que subió durante la sesión regular, presentó su reporte trimestral después del cierre y sus acciones bajaron en las operaciones fuera de horario (ver nota aparte).

[ANÁLISIS] Una jornada así no borra la debilidad reciente: el S&P 500 sigue lejos de su máximo y parte del alza es recuperación tras las pérdidas de la semana pasada. El mercado sigue atado a la demanda de chips para inteligencia artificial y a las expectativas de nuevas alzas de la Reserva Federal.

${INVEST}`,
    context: "Wall Street ha tenido una semana volátil, con la Reserva Federal en modo de alzas de tasas y un dato de inflación al productor por encima de lo previsto.",
    whyItMatters: "El ánimo en Wall Street influye en el tipo de cambio y en la Bolsa Mexicana de Valores.",
    consequences: "La caída de Micron en operaciones fuera de horario podría moderar el ánimo en la sesión del viernes.",
    mexicoImpact: "El alza en Nueva York y el retroceso del dólar acompañaron la apreciación del peso tras la decisión de Banxico de este jueves.",
    heroImage: photo("nyse", "Piso de remates de la Bolsa de Nueva York. Foto de archivo, no de la sesión descrita."),
    sources: [
      src("Yahoo Finance — Stock market today: Nasdaq surges over 3%, Dow and S&P 500 rally as tech stocks gallop higher", "https://finance.yahoo.com/markets/live/stock-market-today-thursday-december-17-dow-sp-500-nasdaq-lutnick-hearing-micron-earnings-on-deck-091548221.html"),
      src("The Motley Fool — Stock Market Midday, Dec. 17: Markets Rally as Tech Megacaps Rebound on Chip Optimism", "https://www.fool.com/coverage/stock-market-today/2026/12/17/stock-market-midday-dec-17-markets-rally-as-tech-megacaps-rebound-on-chip-optimism/"),
      src("The Sunday Guardian — US Stock Market Today: Nasdaq jumps, Dow rises 287 points", "https://sundayguardianlive.com/business/us-stock-market-today-nasdaq-jumps-19-sp-500-climbs-14-dow-jones-rises-287-points-06-as-nvidia-tesla-other-tech-stocks-rally-check-what-investors-should-know-337493/"),
      src("The Telegraph (AP) — How major US stock indexes fared Thursday 12/17/2026", "https://www.thetelegraph.com/business/article/how-major-us-stock-indexes-fared-thursday-22586631.php"),
      src("Invezz — Nasdaq jumps 4.1% as Nvidia leads Wall Street rally, chip stocks surge", "https://invezz.com/news/2026/12/17/nasdaq-jumps-4-1-as-nvidia-leads-wall-street-rally-chip-stocks-surge/"),
      src("The Company Chronicle — Stocks close sharply higher: S&P 500 jumps 3.2%, Nasdaq 4.1%", "https://thecompanychronicle.com/story/stocks-close-sp500-up-3-2-percent-nasdaq-4-1-percent-chips-december-17-2026"),
      src("Chip Dispatch — Nvidia jumps 12% as chip stocks power S&P 500's second-biggest rally of 2026", "https://chipdispatch.com/articles/nvidia-jumps-12-as-chip-stocks-power-s-p-500-s-second-biggest-rally"),
      src("The Motley Fool — Stock Market Today, Dec. 17: Stocks surge as Nvidia jumps nearly 12%", "https://www.fool.com/coverage/stock-market-today/2026/12/17/stock-market-today-dec-17-stocks-surge-as-nvidia-jumps-nearly-12-is-wall-street-s-ai-sell-off-over/"),
      src("Vista Global — Stock Market Today, December 17, 2026: all S&P 500 sectors green", "https://vistapglobal.com/stock-market-today-december-17-2026-nvidia-strongly-rebounds-as-all-sp-500-sectors-along-go-along-for-green-ride-ant-eprx-googl-mood-mu-nvda-ser-spcx-tsla-tsm-wimi/"),
      src("Bloomberg — Goldman, Apollo in talks on $17 billion Anthropic chip financing deal", "https://www.bloomberg.com/news/articles/2026-12-16/goldman-apollo-weigh-17-billion-chip-debt-deal-for-anthropic"),
      src("Reuters (vía Investing.com) — Anthropic in talks for $17 billion financing to buy Nvidia chips", "https://www.investing.com/news/stock-market-news/goldman-apollo-in-talks-for-anthropics-17-billion-chip-financing-bloomberg-news-reports-5090601"),
      src("TipRanks — Why Nvidia stock is surging today", "https://www.tipranks.com/news/why-nvidia-stock-is-surging-today-december-17-2026"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-18T02:06:00Z", slug: "micron-ingresos-record-63-mil-millones-acciones-caen-costos", kind: "noticia", developing: false, updatedAt: "2026-12-18T19:58:00Z",
    title: "Micron reporta ingresos récord de 63,600 millones de dólares, pero sus acciones caen por el alza de costos",
    subtitle: "El fabricante de memorias superó las estimaciones y prevé otro trimestre récord; el mercado castigó la advertencia sobre costos de arranque de nuevas fábricas.",
    category: "tecnologia", regions: ["estados-unidos-canada"], countries: ["USA"], tags: ["Micron", "semiconductores", "memorias", "HBM", "inteligencia artificial", "resultados"],
    summary: [
      "Micron reportó ingresos de 63,610 millones de dólares en su primer trimestre fiscal de 2027, por encima de lo que esperaban los analistas.",
      "Para el siguiente trimestre prevé ingresos de 68,000 millones de dólares, más o menos 1,500 millones.",
      "Sus acciones cayeron fuera de horario y siguieron a la baja en la sesión del viernes, con pérdidas de entre 7.9% y 9.6% según la hora.",
    ],
    body: `[HECHO] Micron Technology, uno de los mayores fabricantes de chips de memoria del mundo, reportó este jueves 17 de diciembre, después del cierre de Wall Street, ingresos de 63,610 millones de dólares en el primer trimestre de su año fiscal 2027, una cifra récord, según Investing.com, StockTitan y GazeWire.

[HECHO] La utilidad por acción ajustada fue de 39.93 dólares, frente a 38.44 dólares que esperaban los analistas; los ingresos también superaron el consenso, de alrededor de 62,160 millones, de acuerdo con GazeWire e Investing.com.

[HECHO] El margen bruto se mantuvo cerca de 87%, informaron Investing.com y StockTitan.

## Lo que viene

[HECHO] Para el segundo trimestre fiscal, Micron prevé ingresos de 68,000 millones de dólares, más o menos 1,500 millones, un margen bruto de alrededor de 87% y una utilidad por acción diluida de 43.50 dólares, más o menos un dólar, según Investing.com y GazeWire.

## Por qué cayó la acción

[HECHO] Pese a las cifras récord, las acciones de Micron bajaron en las operaciones posteriores al cierre. El director financiero, Mark Murphy, advirtió que los costos de arranque de nuevas fábricas aumentarán en el segundo y tercer trimestres fiscales, y la empresa reconoció que la rentabilidad de sus memorias de alto ancho de banda (HBM) sigue por debajo de la de la memoria DRAM convencional, según Investing.com y GazeWire.

[HECHO] _Actualización del 18 de diciembre:_ en la sesión regular del viernes 18 de diciembre, las acciones de Micron cayeron con fuerza y devolvieron parte de lo que habían ganado en los dos días previos, según Yahoo Finance, The Motley Fool y Benzinga. Los reportes citan bajas de entre 7.9% y 9.6%, con la acción entre unos 777 y 793 dólares, según la hora de cada medición, por lo que Argus Global 360 no da una cifra única de cierre.

[HECHO] El mercado consideró insuficiente el pronóstico: el punto medio de 68,000 millones de dólares en ingresos para el segundo trimestre fiscal apenas supera el consenso de analistas, de alrededor de 67,400 millones, según Benzinga y Yahoo Finance.

[ANÁLISIS] Micron es un termómetro de la demanda de chips para inteligencia artificial: las memorias HBM acompañan a los procesadores de Nvidia y otros fabricantes en los centros de datos. Que los ingresos sigan creciendo con fuerza confirma esa demanda; que el mercado venda tras un reporte récord muestra que la atención ya está en los márgenes y en el costo de ampliar la capacidad.

${INVEST}`,
    context: "Micron ha encadenado trimestres récord gracias a la demanda de memorias para centros de datos de inteligencia artificial.",
    whyItMatters: "Los resultados de Micron se leen como señal de la salud del ciclo de inversión en inteligencia artificial, que mueve a buena parte de Wall Street.",
    consequences: "La reacción de su acción puede influir en el resto del sector de semiconductores en la sesión del viernes.",
    mexicoImpact: "México participa en la cadena de ensamble de servidores y equipo electrónico para centros de datos; el ritmo de esa inversión incide en exportaciones manufactureras del país.",
    mapEvent: { lat: 43.5258, lng: -116.1478, kind: "economia", label: "Sede de Micron, Boise (Idaho)" },
    sources: [
      src("Investing.com — Micron FQ1 2027 slides: record $63.6B revenue, shares swing on costs", "https://www.investing.com/news/company-news/micron-fq1-2027-slides-record-636b-revenue-ai-demand-drives-outlook-93CH-5093856"),
      src("Investing.com — Earnings call transcript: Micron tops Q1 2027 estimates, shares swing lower", "https://www.investing.com/news/transcripts/earnings-call-transcript-micron-tops-q1-2027-estimates-shares-swing-lower-93CH-5093921"),
      src("GazeWire — Micron tops Q1 estimates, shares fall on cost outlook", "https://gazewire.com/technology-innovation/semiconductors/micron-beats-q1-estimates-but-shares-fall-on-rising-startup-costs-and-hbm-margin-gap"),
      src("StockTitan — Micron posts record $63.61 billion in fiscal Q1 2027 revenue", "https://www.stocktitan.net/news/MU/micron-technology-inc-reports-record-results-for-the-first-quarter-qjlfmydl3gzl.html"),
      src("Micron — Reports Record Results for the First Quarter of Fiscal 2027", "https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/default.aspx", "oficial"),
      src("Yahoo Finance — Micron stock slumps as Wall Street says some guidance was 'underwhelming'", "https://finance.yahoo.com/markets/stocks/article/micron-stock-slumps-as-wall-street-says-some-guidance-was-underwhelming-171536827.html"),
      src("The Motley Fool — Micron Is Plummeting After Earnings. Is the Stock a Buy Right Now?", "https://www.fool.com/investing/2026/12/18/micron-is-plummeting-after-earnings-is-the-stock-a-buy-right-now/"),
      src("Benzinga — Micron Posts Seventh Straight Revenue Record, but Near-Term Demand Headwinds Persist", "https://www.benzinga.com/analyst-stock-ratings/price-target/26/12/64299407/micron-posts-seventh-straight-revenue-record-but-near-term-demand-headwinds-persist"),
    ],
    authorName: DESK, authorRole: "Tecnología",
  },
  {
    at: "2026-12-18T02:07:00Z", slug: "peso-cierra-19-94-por-dolar-tras-pausa-banxico", kind: "noticia",
    title: "El peso se aprecia tras la pausa de Banxico y cierra cerca de 19.94 por dólar",
    subtitle: "La moneda mexicana recuperó terreno después de que el banco central mantuvo su tasa en 6.25%; el dólar retrocedió desde su nivel más alto en 21 meses.",
    category: "economia", regions: ["mexico"], countries: ["MEX", "USA"], tags: ["peso", "tipo de cambio", "Banxico", "dólar"],
    summary: [
      "El peso cerró el jueves 17 de diciembre alrededor de 19.94 unidades por dólar, con una ganancia de alrededor de 0.3%.",
      "Un día antes había terminado por encima de 20 pesos por dólar.",
      "El dólar retrocedió a nivel global desde su máximo en 21 meses.",
    ],
    body: `[HECHO] El peso mexicano cerró este jueves 17 de diciembre con una apreciación frente al dólar y se ubicó alrededor de 19.94 unidades por billete verde, según El Financiero, Heraldo Binario y Ahora Noticias.

[HECHO] Las fuentes difieren ligeramente en la magnitud: El Financiero reporta una ganancia de 0.29%, mientras que Cadena Política la sitúa en 0.34%. Ambas coinciden en que el peso se fortaleció tras el anuncio de Banxico.

[HECHO] El miércoles 16, el tipo de cambio había cerrado en 20.0009 pesos por dólar, de acuerdo con El Financiero y Palco Quintanarroense.

## Qué movió al peso

[HECHO] El Banco de México mantuvo su tasa de interés en 6.25% en su última decisión del año, con el voto en contra del subgobernador Jonathan Heath, que propuso subirla a 6.50%, según El Financiero y Cadena Política.

[HECHO] En el mercado internacional, el dólar retrocedió este jueves desde su nivel más alto en 21 meses, informaron Reuters (vía Investing.com) y Kitco.

[ANÁLISIS] La pausa conserva un diferencial de 2 puntos porcentuales entre la tasa de Banxico y el tope del rango de la Reserva Federal, lo que sostiene el atractivo de los activos en pesos. La guía de mantener la tasa "por un tiempo prolongado" y el voto de Heath a favor de subir alejaron, por ahora, la expectativa de recortes. El nivel de 20 pesos por dólar sigue siendo una referencia que el mercado vigila, sobre todo mientras persistan las expectativas de nuevas alzas de la Fed.

${INVEST}`,
    context: "El peso llegó a la decisión de Banxico debilitado, por encima de 20 por dólar, presionado por un dólar fuerte y por la incertidumbre comercial con Estados Unidos.",
    whyItMatters: "El tipo de cambio afecta el precio de importaciones, viajes, deudas en dólares y el poder de compra de las remesas.",
    consequences: "Si la Fed vuelve a subir su tasa en enero, el diferencial con Banxico se estrecharía y podría presionar de nuevo al peso.",
    mexicoImpact: "Un peso más fuerte abarata importaciones y ayuda a contener la inflación, pero reduce el valor en pesos de las remesas y de las exportaciones.",
    mapEvent: { lat: 19.4352, lng: -99.1395, kind: "economia", label: "Banco de México, Ciudad de México" },
    sources: [
      src("El Financiero — Peso gana tras la decisión sobre la tasa de interés del Banxico: así cierra ante el dólar", "https://www.elfinanciero.com.mx/mercados/2026/12/17/peso-dolar-precio-hoy-17-de-diciembre-de-2026/"),
      src("Heraldo Binario — Peso cierra con ligera apreciación este jueves 17 de diciembre", "https://www.heraldobinario.com.mx/tendencias/2026/12/17/precio-dolar-peso-cierra-con-ligera-apreciacion-este-jueves-17-de-diciembre-44502.html"),
      src("Ahora Noticias — Peso mexicano se fortalece y cierra en 19.94 unidades por dólar tras decisión de Banxico", "https://ahoranoticias.com.mx/nacional/peso-mexicano-se-fortalece-y-cierra-en-19-94-unidades-por-dolar-tras-decision-de-banxico/"),
      src("Cadena Política — Banxico cierra 2026 con tasa de 6.25%; peso mantiene ganancias frente al dólar", "https://cadenapolitica.com/2026/12/17/banxico-cierra-2026-con-tasa-de-interes-de-6-25-peso-mantiene-ganancias-frente-al-dolar/"),
      src("Palco Quintanarroense — Tipo de cambio peso dólar: cierra en 20.0009 antes de Banxico", "https://www.palcoquintanarroense.com.mx/tipo-de-cambio-peso-dolar-bmv-cierre-16-diciembre-2026/"),
      src("Reuters (vía Investing.com) — Dollar retreats from 21-month peak ahead of central bank decisions", "https://www.investing.com/news/economy-news/dollar-retreats-from-21month-peak-ahead-of-central-bank-decisions-5092251"),
      src("Kitco — Gold and silver rebound as U.S. dollar eases", "http://www.kitco.com/news/article/2026-12-17/gold-and-silver-rebound-us-dollar-eases-wall-street-surges-despite-elevated"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2026-12-18T02:08:00Z", eventDate: "2026-12-16T18:00:00Z", slug: "cepal-eleva-pronostico-crecimiento-mexico-1-9-2026-2-3-2027", kind: "noticia",
    title: "La Cepal eleva su pronóstico para México: prevé un crecimiento de 1.9% en 2026 y 2.3% en 2027",
    subtitle: "El organismo de la ONU revisó al alza ambos años en su Balance Preliminar; atribuye la mejora a la inversión pública, el consumo y el comercio.",
    category: "economia", regions: ["mexico", "america-latina"], countries: ["MEX"], tags: ["Cepal", "PIB", "crecimiento económico", "pronósticos"],
    summary: [
      "La Cepal estima que la economía mexicana crecerá 1.9% en 2026, por encima del 1.6% que preveía en octubre.",
      "Para 2027 subió su previsión de 2.2% a 2.3%.",
      "Para América Latina y el Caribe proyecta 1.9% en 2026 y 2.4% en 2027.",
    ],
    body: `[HECHO] La Comisión Económica para América Latina y el Caribe (Cepal) elevó su pronóstico de crecimiento para México en 2026 a 1.9%, desde el 1.6% que estimaba en octubre, según Infobae, La Jornada y La Razón. La revisión forma parte del Balance Preliminar de las Economías de América Latina y el Caribe 2026, publicado el miércoles 16 de diciembre.

[HECHO] Para 2027, el organismo prevé que la economía mexicana crezca 2.3%, frente al 2.2% estimado previamente, de acuerdo con La Jornada e IMER Noticias. La Jornada destacó que México es de los pocos países de la región con revisiones al alza para ambos años.

## Por qué la mejora

[HECHO] La Cepal atribuye el mejor desempeño de 2026 a una mayor inversión pública, al consumo y al dinamismo del comercio, según Infobae y La Razón.

[HECHO] Para 2027, el organismo condiciona su pronóstico a que se concreten las inversiones previstas y a que mejoren las perspectivas internacionales, en particular las de Estados Unidos, informaron Infobae y Debate.

## El panorama regional

[HECHO] Para el conjunto de América Latina y el Caribe, la Cepal proyecta un crecimiento de 1.9% en 2026 y de 2.4% en 2027, y advierte que la región sigue en una trayectoria de bajo crecimiento, según La Jornada e Infobae.

[ANÁLISIS] La revisión es una buena noticia relativa, pero las cifras siguen siendo modestas: crecer menos de 2% no basta para cerrar rezagos en empleo formal y salarios. El pronóstico de 2027 depende de dos variables que México no controla del todo: la revisión del T-MEC y la política comercial de Washington, y el ritmo de la economía estadounidense en un entorno de alzas de tasas de la Reserva Federal.`,
    context: "Los pronósticos para México se habían recortado durante buena parte de 2025 y 2026 por la incertidumbre comercial con Estados Unidos.",
    whyItMatters: "Los pronósticos de organismos internacionales influyen en las expectativas de inversionistas y en la planeación fiscal.",
    consequences: "Si las inversiones anunciadas no se concretan o la economía de EE. UU. se desacelera, el pronóstico de 2027 podría revisarse a la baja.",
    mexicoImpact: "Un crecimiento cercano a 2% implica una mejora moderada en empleo y recaudación, sin cambiar de fondo el panorama de bajo crecimiento.",
    mapEvent: { lat: -33.3932, lng: -70.5856, kind: "economia", label: "Sede de la Cepal, Santiago de Chile" },
    sources: [
      src("Infobae — Cepal eleva su previsión de crecimiento para México en 2026 y 2027", "https://www.infobae.com/mexico/2026/12/16/cepal-eleva-su-prevision-de-crecimiento-para-mexico-en-2026-y-2027/"),
      src("La Jornada — Eleva Cepal proyecciones de crecimiento en 2026 y 2027", "https://www.jornada.com.mx/2026/12/17/economia/017n2eco"),
      src("La Razón — Cepal mejora expectativa del PIB de México para 2026 y prevé mayor crecimiento en 2027", "https://www.razon.com.mx/negocios/2026/12/16/cepal-mejora-expectativa-del-pib-de-mexico-para-2026-y-preve-mayor-crecimiento-en-2027/"),
      src("IMER Noticias — Economía mexicana crecerá 2.3% en 2027: Cepal", "https://noticias.imer.mx/blog/economia-mexicana-crecera-2-3-en-2027-cepal/"),
      src("Debate — México crecería 2.3% en 2027, estima Cepal", "https://www.debate.com.mx/economia/mexico-creceria-2.3-en-2027-estima-cepal-estos-factores-impulsan-la-economia-20261216-0195.html"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2026-12-18T02:09:00Z", slug: "lutnick-senado-audiencia-chips-nvidia-megaspeed-china", kind: "noticia",
    title: "Lutnick enfrenta críticas de ambos partidos en el Senado por el desvío de chips de Nvidia a China",
    subtitle: "El secretario de Comercio defendió el manejo de su departamento en el caso Megaspeed y dijo que espera una acusación formal contra una exejecutiva de esa empresa.",
    category: "geopolitica", regions: ["estados-unidos-canada", "china-asia-pacifico"], countries: ["USA", "CHN"], tags: ["Howard Lutnick", "Nvidia", "controles de exportación", "chips", "China", "Senado de EE. UU."],
    summary: [
      "El secretario de Comercio, Howard Lutnick, compareció ante el Comité de Banca del Senado en una audiencia sobre controles de exportación.",
      "Senadores republicanos y demócratas lo cuestionaron por el caso de Megaspeed, empresa con sede en Singapur acusada de desviar chips de Nvidia a China.",
      "Lutnick dijo que espera que el Departamento de Justicia acuse formalmente pronto a una exejecutiva de Megaspeed.",
    ],
    body: `[HECHO] El secretario de Comercio de Estados Unidos, Howard Lutnick, compareció este jueves 17 de diciembre ante el Comité de Banca del Senado, en una audiencia titulada "Supervisión de los controles de exportación de EE. UU.", según el propio comité y CBS News.

[HECHO] La audiencia se centró en el caso de Megaspeed, una empresa con sede en Singapur señalada de desviar a China chips de inteligencia artificial de Nvidia, cuya venta a ese país está restringida, de acuerdo con Time, NBC News y CBS News.

[HECHO] El presidente del comité, el republicano Tim Scott, y la principal demócrata, Elizabeth Warren, presionaron a Lutnick sobre cómo manejó el Departamento de Comercio el contrabando de chips, informaron CBS News y Time.

## Lo que dijo Lutnick

[DECLARACIÓN: Howard Lutnick, secretario de Comercio] Reconoció que el contrabando de chips ocurre y dijo que hacen falta mejores reglas, según CBS News y ABC News.

[HECHO] Lutnick se deslindó de la decisión de no incluir a Megaspeed en la lista de entidades restringidas del gobierno y trasladó parte de la responsabilidad a otros funcionarios del gobierno de Trump, informaron CBS News y ABC News.

[HECHO] Lutnick dijo que espera que el Departamento de Justicia acuse formalmente "muy pronto" a una exejecutiva de Megaspeed, según NBC News y CNBC. No se ha confirmado que esa acusación se haya presentado; la persona señalada goza de la presunción de inocencia.

[HECHO] Varios senadores de ambos partidos se dijeron insatisfechos con sus respuestas, de acuerdo con Time y CBS News.

[ANÁLISIS] El caso pone a prueba la credibilidad de los controles de exportación con los que Washington busca frenar el avance tecnológico de China. Si los chips más avanzados llegan a China a través de terceros países, la presión del Congreso irá hacia reglas más estrictas para intermediarios en Asia, lo que puede afectar a fabricantes y distribuidores de servidores.`,
    context: "Estados Unidos restringe desde hace años la venta a China de los chips más avanzados para inteligencia artificial, y el desvío a través de terceros países es una preocupación recurrente del Congreso.",
    whyItMatters: "Los controles de exportación de chips son una pieza central de la competencia tecnológica entre Estados Unidos y China.",
    consequences: "El Congreso podría impulsar reglas más estrictas para intermediarios y nuevas comparecencias de otros funcionarios del gobierno.",
    mexicoImpact: "México es un centro de ensamble de servidores y equipo electrónico; reglas más estrictas sobre el destino final de los chips implicarían mayores controles para las plantas y distribuidores que operan en el país.",
    mapEvent: { lat: 38.8926, lng: -77.0042, kind: "evento", label: "Senado de EE. UU., Washington" },
    sources: [
      src("Comité de Banca del Senado — Oversight of U.S. Export Controls", "https://www.banking.senate.gov/hearings/oversight-of-u-s-export-controls/", "oficial"),
      src("CBS News — Defiant Lutnick deflects blame for Nvidia chip scandal at fiery Senate hearing", "https://www.cbsnews.com/live-updates/howard-lutnick-senate-hearing-nvidia-chips-jensen-huang/"),
      src("Time — 'You're Hurting Your Country': Lutnick endures bipartisan grilling over Nvidia scandal", "https://time.com/article/2026/12/17/howard-lutnick-senate-testimony-nvidia-chip-diversions-to-china"),
      src("NBC News — Live updates: Lutnick says he expects DOJ will indict Megaspeed executive", "https://www.nbcnews.com/politics/trump-administration/live-blog/trump-howard-lutnick-senate-nvidia-huang-china-epstein-live-updates-rcna615075"),
      src("ABC News — Lutnick deflects blame in hearing on Nvidia chip scandal", "https://abcnews.com/Politics/live-updates/howard-lutnick-testimony-live-updates/?id=138951567"),
      src("CNBC — Howard Lutnick goes on defense in testimony before Senate panel", "https://www.cnbc.com/2026/12/17/howard-lutnick-testimony-congress-nvidia.html"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-18T02:10:00Z", slug: "plata-sube-2-5-por-ciento-oro-3680-dolar-retrocede", kind: "noticia",
    title: "La plata sube más de 2.5% y el oro avanza ligeramente mientras el dólar se aleja de su máximo en 21 meses",
    subtitle: "Los metales preciosos rebotaron el jueves; la expectativa de otra alza de la Fed en enero limita la recuperación.",
    category: "metales-preciosos", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "MEX"], tags: ["oro", "plata", "dólar", "Reserva Federal"],
    summary: [
      "La plata ganó entre 2.5% y 2.7% el jueves 17 de diciembre y cotizó alrededor de 43 a 44 dólares la onza.",
      "El oro subió alrededor de medio punto porcentual, cerca de 3,680 dólares la onza.",
      "El dólar retrocedió desde su nivel más alto en 21 meses.",
    ],
    body: `[HECHO] La plata subió con fuerza este jueves 17 de diciembre: los reportes ubican la ganancia entre 2.5% y 2.7%, con el precio al contado entre unos 43.3 y 43.9 dólares por onza troy, según USAGold, The Eastern Herald y FinScans. Las cifras varían según la hora de cada reporte, por lo que Argus Global 360 no da un precio único.

[HECHO] El oro avanzó de forma más moderada, alrededor de 0.5%, y cotizó cerca de 3,680 dólares por onza troy, de acuerdo con USAGold, The Rio Times y Baltimore Chronicle.

## Qué los movió

[HECHO] El dólar retrocedió este jueves desde su nivel más alto en 21 meses, informaron Reuters (vía Investing.com) y Kitco. Un dólar más débil suele favorecer a los metales, que se cotizan en esa moneda.

[HECHO] Los mercados de tasas aún asignan una probabilidad de alrededor de 80% a otra alza de la Reserva Federal en enero, según USAGold y FinScans.

[ANÁLISIS] El rebote es un respiro, no un cambio de tendencia: con la Fed subiendo tasas, mantener metales que no pagan intereses resulta más costoso, y la plata sigue muy por debajo de los máximos que alcanzó a inicios de año. Para el ahorrador mexicano, el precio en pesos depende también del tipo de cambio: la apreciación del peso de este jueves moderó la ganancia en moneda local.

${INVEST}`,
    context: "El oro y la plata han retrocedido en las últimas semanas por la fortaleza del dólar y las alzas de tasas de la Reserva Federal.",
    whyItMatters: "El oro y la plata son refugio de valor y la plata tiene un peso importante en la economía mexicana como productor mundial.",
    consequences: "Una nueva alza de la Fed en enero podría volver a presionar los precios de los metales.",
    mexicoImpact: "México es uno de los principales productores de plata del mundo; su precio incide en la minería y en los ingresos de estados productores.",
    heroImage: photo("plata", "Barra de plata de 100 onzas troy. Foto de archivo/referencia."),
    sources: [
      src("USAGold — Silver jumps 2.7% to $43.94 as dollar retreats from 21-month high; gold firms at $3,680", "https://www.usagold.com/daily-precious-metals-market-report-december-17-2026/"),
      src("The Eastern Herald — Silver price today, Dec 17, 2026: spot jumps 2.5% as dollar eases", "https://easternherald.com/market/silver-price-today-december-17-2026/"),
      src("FinScans — Silver rallies 3% to $43.66 as US dollar pullback offers temporary relief", "https://finscans.com/news/2026/12/17/silver-rallies-3-to-4366-as-us-dollar-pullback-offers"),
      src("The Rio Times — Gold rises 0.6% to US$3,683 as dollar slips", "https://www.riotimesonline.com/gold-silver-precious-metals-thursday-december-17-2026"),
      src("Baltimore Chronicle — Gold price today, December 17, 2026", "https://baltimorechronicle.com/finances/gold-price-today-december-17-2026-bullion-rebounds-as-us-dollar-retreats-from-21-month-high/"),
      src("Reuters (vía Investing.com) — Dollar retreats from 21-month peak ahead of central bank decisions", "https://www.investing.com/news/economy-news/dollar-retreats-from-21month-peak-ahead-of-central-bank-decisions-5092251"),
      src("Kitco — Gold and silver rebound as U.S. dollar eases, Wall Street surges", "http://www.kitco.com/news/article/2026-12-17/gold-and-silver-rebound-us-dollar-eases-wall-street-surges-despite-elevated"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
];

export default day;
