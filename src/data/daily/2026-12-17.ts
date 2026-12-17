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
    at: "2026-12-17T17:11:00Z", eventDate: "2026-12-16T21:00:00Z", slug: "huties-proyectil-planta-electrica-jazan-arabia-saudita", kind: "noticia",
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

[EN DESARROLLO] Los medios controlados por los hutíes reportaron bombardeos sauditas sobre Saná y el puerto petrolero de Ras Isa; esa versión no ha sido confirmada por fuentes independientes.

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
    at: "2026-12-17T19:57:00Z", slug: "wall-street-nasdaq-sube-3-por-ciento-chips-micron", kind: "noticia",
    title: "Wall Street sube con fuerza a media sesión: el Nasdaq gana más de 3% impulsado por los fabricantes de chips",
    subtitle: "Las tecnológicas encabezan el rebote del jueves; Micron reporta resultados al cierre. El Dow avanza menos de 1%.",
    category: "trading", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "MEX"], tags: ["Wall Street", "Nasdaq", "S&P 500", "semiconductores", "Micron", "Nvidia"],
    summary: [
      "El Nasdaq subía más de 3% a mediodía del jueves 17 de diciembre, con las acciones de semiconductores al frente.",
      "El Dow Jones avanzaba entre 0.6% y 0.7%, según la hora del reporte.",
      "Micron presenta su reporte trimestral después del cierre.",
    ],
    body: `[HECHO] Las bolsas de Nueva York operaban con fuertes ganancias a media sesión de este jueves 17 de diciembre. El índice Nasdaq Composite subía más de 3%, impulsado por las acciones tecnológicas y de semiconductores, según Yahoo Finance y The Motley Fool.

[HECHO] El Dow Jones Industrial avanzaba entre 0.6% y 0.7%, de acuerdo con los reportes de Yahoo Finance y The Sunday Guardian, tomados en distintos momentos de la sesión.

[HECHO] El S&P 500 también subía con amplitud: la mayoría de sus componentes operaban en terreno positivo, según The Motley Fool. Las cifras exactas de los índices variaban según la hora de cada reporte, por lo que Argus Global 360 no da un nivel único.

## Qué impulsa el alza

[HECHO] Los fabricantes de chips y las grandes tecnológicas encabezaron el avance; Nvidia figuraba entre las acciones con mayor aportación, según The Motley Fool y The Sunday Guardian.

[HECHO] Los inversionistas esperan el reporte trimestral de Micron, que se publica después del cierre de este jueves, de acuerdo con Yahoo Finance y The Motley Fool.

[HECHO] El rebote se suma a la recuperación del miércoles 16, cuando AMD, Micron y Nvidia impulsaron a los índices tras la fuerte caída del martes 15, ligada a un dato de inflación al productor más alto de lo previsto.

[ANÁLISIS] El mercado sigue moviéndose al ritmo de las tecnológicas ligadas a la inteligencia artificial. El reporte de Micron, uno de los principales fabricantes de memorias, servirá como termómetro de la demanda de chips. Las cifras de esta nota son de media sesión; el cierre puede diferir.

${INVEST}`,
    context: "Wall Street ha tenido una semana volátil, con la Reserva Federal en modo de alzas de tasas y datos de inflación al productor por encima de lo previsto.",
    whyItMatters: "El ánimo en Wall Street influye en el tipo de cambio y en la Bolsa Mexicana de Valores.",
    consequences: "Un reporte débil de Micron podría revertir parte del avance en la sesión de mañana.",
    mexicoImpact: "Las alzas en Nueva York suelen favorecer al peso y a la Bolsa Mexicana, aunque la decisión de Banxico de este jueves también pesa en la jornada local.",
    heroImage: photo("nyse", "Piso de remates de la Bolsa de Nueva York. Foto de archivo, no de la sesión descrita."),
    sources: [
      src("Yahoo Finance — Stock market today: Nasdaq surges over 3%, Dow and S&P 500 rally as tech stocks gallop higher", "https://finance.yahoo.com/markets/live/stock-market-today-thursday-december-17-dow-sp-500-nasdaq-lutnick-hearing-micron-earnings-on-deck-091548221.html"),
      src("The Motley Fool — Stock Market Midday, Dec. 17: Markets Rally as Tech Megacaps Rebound on Chip Optimism", "https://www.fool.com/coverage/stock-market-today/2026/12/17/stock-market-midday-dec-17-markets-rally-as-tech-megacaps-rebound-on-chip-optimism/"),
      src("The Sunday Guardian — US Stock Market Today: Nasdaq jumps, Dow rises 287 points", "https://sundayguardianlive.com/business/us-stock-market-today-nasdaq-jumps-19-sp-500-climbs-14-dow-jones-rises-287-points-06-as-nvidia-tesla-other-tech-stocks-rally-check-what-investors-should-know-337493/"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
];

export default day;
