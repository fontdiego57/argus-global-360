/**
 * Notas del 19 de diciembre de 2026 (centro de México).
 * Agregadas por la actualización automática. Cada dato con 2+ fuentes independientes.
 */
import { DESK, INVEST, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  // ───────────── MERCADOS / MÉXICO ─────────────
  {
    at: "2026-12-19T12:55:00Z", eventDate: "2026-12-18T21:00:00Z", slug: "peso-cierra-arriba-20-por-dolar-depreciacion-cerca-1-por-ciento", kind: "noticia",
    title: "El peso cierra la semana por encima de 20 unidades por dólar, con una caída cercana a 1% el viernes",
    subtitle: "Las cotizaciones de cierre van de 20.11 a 20.14 pesos según la fuente; un día antes, tras la pausa de Banxico, el tipo de cambio había terminado en la zona de 19.94.",
    category: "trading", regions: ["mexico", "estados-unidos-canada"], countries: ["MEX", "USA"], tags: ["peso mexicano", "tipo de cambio", "dólar", "Banxico", "mercados"],
    summary: [
      "El peso mexicano se depreció cerca de 1% frente al dólar el viernes 18 de diciembre y cerró por encima de las 20 unidades.",
      "Los reportes de cierre no coinciden en la cifra exacta: Milenio da 20.11, El Financiero 20.13 e Infobae 20.14 pesos por dólar.",
      "Es un retroceso después de que el jueves el tipo de cambio terminara en la zona de 19.94, tras la decisión de Banxico de mantener su tasa.",
    ],
    body: `[HECHO] El peso mexicano perdió terreno frente al dólar el viernes 18 de diciembre y cerró la jornada por encima de las 20 unidades, según El Financiero, Milenio, Infobae y Excélsior. El Financiero describió la caída como una depreciación de casi 1%, y Milenio la calculó en 1.08% respecto al dato de la jornada previa.

[HECHO] Las cifras de cierre difieren según la hora de corte y el tipo de cotización de cada medio: Milenio reportó 20.11 pesos por dólar; El Financiero, 20.13, e Infobae, con datos de Dow Jones, un promedio de 20.14. El Mañana, con base en el reporte del Banco de México, publicó un cierre de 20.1365. Argus Global 360 no da una cifra única.

[HECHO] El movimiento se dio un día después de que el peso cerrara en la zona de 19.94 por dólar el jueves 17, tras la decisión de la Junta de Gobierno del Banco de México de mantener sin cambios su tasa de interés, como informó Argus Global 360 en su nota de ese día.

## Qué pesó

[ANÁLISIS] La semana estuvo marcada por alzas de tasas en el Banco Central Europeo y el Banco de Japón, y por una Reserva Federal que en diciembre volvió a subir su tasa. Con Banxico en pausa, el diferencial de tasas que hace atractivo al peso deja de ampliarse, mientras el resto de los bancos centrales sigue endureciendo su política. A eso se suma la ola de ataques contra buques tanque en Medio Oriente, que eleva la aversión al riesgo en mercados emergentes, aunque el viernes Wall Street cerró al alza.

## Qué sigue

[ANÁLISIS] La última quincena del año suele tener poco volumen de operación, lo que puede amplificar los movimientos del tipo de cambio. El nivel de 20 pesos es una referencia psicológica para importadores, empresas con deuda en dólares y familias que reciben remesas. Para la cotización más reciente, consulte el panel de precios de esta página.

${INVEST}`,
    context: "El peso pasó buena parte de diciembre por debajo de 20 unidades por dólar; el Banco de México decidió el 17 de diciembre mantener su tasa sin cambios.",
    whyItMatters: "El tipo de cambio influye en el precio de productos importados, en el costo de la deuda en dólares y en el poder de compra de las remesas.",
    consequences: "Si el peso se mantiene por encima de 20, los precios de bienes importados podrían presionarse en el arranque de 2027.",
    mexicoImpact: "Un dólar más caro beneficia a quienes reciben remesas o exportan, pero encarece importaciones, viajes y pagos de deuda en moneda extranjera.",
    mapEvent: { lat: 19.4326, lng: -99.1332, kind: "economia", label: "Mercado cambiario en México" },
    sources: [
      src("El Financiero — Pongan piso al peso: se deprecia casi 1% ante el dólar y tipo de cambio cierra en 20.13 unidades", "https://www.elfinanciero.com.mx/mercados/2026/12/18/peso-dolar-precio-hoy-18-de-diciembre-de-2026/"),
      src("Milenio — Cierre del dólar: cotización del peso mexicano hoy 18 de diciembre de 2026", "https://www.milenio.com/negocios/cierre-del-dolar-cotizacion-peso-mexicano-hoy-18-diciembre-2026"),
      src("Infobae — Precio del dólar hoy en México: cotización de cierre del 18 de diciembre", "https://www.infobae.com/mexico/2026/12/18/precio-del-dolar-hoy-en-mexico-cotizacion-de-cierre-del-18-de-diciembre/"),
      src("Excélsior — Peso cae y toca las 20 unidades; precio del dólar hoy 18 de diciembre de 2026", "https://www.excelsior.com.mx/finanzas/precio-dolar-hoy-tipo-cambio-bancos-mexico-18-diciembre-2026"),
      src("El Mañana — Tipo de cambio peso/dólar al cierre hoy viernes 18 de diciembre", "https://elmanana.com.mx/nacional/2026/12/18/tipo-de-cambio-pesodolar-al-cierre-hoy-viernes-18-de-diciembre-186390.html"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  // ───────────── ECONOMÍA / ENERGÍA ─────────────
  {
    at: "2026-12-19T12:56:00Z", eventDate: "2026-12-17T18:00:00Z", slug: "concamin-deuda-pemex-proveedores-700-mil-millones-414-reconocidos", kind: "noticia",
    title: "Concamin calcula que Pemex debe a sus proveedores hasta 700 mil millones de pesos, 70% más de lo que reconoce",
    subtitle: "La petrolera reporta 414 mil millones de pesos en adeudos al tercer trimestre; la confederación industrial pidió a Hacienda acelerar los pagos.",
    category: "economia", regions: ["mexico"], countries: ["MEX"], tags: ["Pemex", "Concamin", "proveedores", "Hacienda", "Edgar Amador", "deuda"],
    summary: [
      "Pemex reconoce en sus reportes financieros al tercer trimestre de 2026 adeudos con proveedores por alrededor de 414 mil millones de pesos.",
      "La Concamin estima que, sumando montos no documentados, la deuda real se acercaría a 700 mil millones, cerca de 70% más.",
      "La confederación anunció una reunión con el secretario de Hacienda, Edgar Amador Zamora, para pedir que se agilicen los pagos.",
    ],
    body: `[HECHO] Petróleos Mexicanos (Pemex) reconoce en sus reportes financieros al cierre del tercer trimestre de 2026 una deuda con proveedores y contratistas de alrededor de 414 mil millones de pesos, según Milenio, El Financiero y El Universal.

[DECLARACIÓN: Alejandro Malagón, presidente de la Concamin] El dirigente de la Confederación de Cámaras Industriales afirmó que el adeudo real es mayor, porque hay montos documentados y otros que no lo están, y que con sus cálculos la cifra llegaría a unos 700 mil millones de pesos, de acuerdo con El Universal, Infobae y El Financiero. Malagón reconoció avances en los pagos, pero dijo que el volumen sigue siendo enorme y que, en su opinión, ya creció.

[HECHO] La estimación de la Concamin implica una deuda cerca de 70% superior a la que reconoce la empresa, según El Universal y El Imparcial. Pemex no ha respaldado la cifra de 700 mil millones; es un cálculo de la confederación, no un dato oficial.

[HECHO] La Concamin informó que se reuniría el viernes 18 de diciembre con el secretario de Hacienda, Edgar Amador Zamora, para pedirle que se aceleren los pagos a los proveedores de la petrolera, según El Financiero y Cúspide México.

[EN DESARROLLO] No se han dado a conocer los resultados de la reunión con Hacienda ni compromisos de calendario de pagos. Argus Global 360 actualizará la nota cuando haya información de ambas partes.

## Quiénes lo resienten

[ANÁLISIS] Los atrasos pegan con más fuerza a las pequeñas y medianas empresas de la cadena de suministro petrolera, que deben financiar con capital propio o con crédito los servicios que ya prestaron mientras esperan el pago.

## Qué sigue

[ANÁLISIS] El adeudo con proveedores es una deuda que no aparece en los bonos de Pemex, pero pesa igual en la economía real: frena inversión y empleo en estados petroleros como Tabasco, Campeche y Veracruz. El gobierno ha inyectado recursos a la empresa durante 2026; la pregunta para 2027 es cuánto de ese apoyo llegará a los proveedores y no solo al servicio de la deuda financiera.`,
    context: "Pemex arrastra una de las deudas más altas entre las petroleras del mundo; el gobierno federal le ha transferido recursos y ha diseñado esquemas de financiamiento para aliviar sus pasivos.",
    whyItMatters: "Los atrasos de Pemex afectan a miles de empresas y empleos, sobre todo en el sureste, y presionan las finanzas públicas.",
    consequences: "Si los pagos no se aceleran, más proveedores podrían reducir operaciones o dejar de prestar servicios, lo que afectaría la producción de la petrolera.",
    mexicoImpact: "La deuda con proveedores frena la actividad económica en los estados petroleros y puede trasladarse a cartera vencida en bancos que financian a esas empresas.",
    mapEvent: { lat: 19.4410, lng: -99.1826, kind: "economia", label: "Torre de Pemex, Ciudad de México" },
    sources: [
      src("Milenio — Pemex debe 414 mil mdp a proveedores; Concamin alerta por adeudos", "https://www.milenio.com/negocios/pemex-414-mil-mdp-proveedores-concamin-alerta-adeudos"),
      src("El Financiero — ¿Cuánto debe Pemex a sus proveedores? Concamin calcula adeudos por 700 mil mdp", "https://www.elfinanciero.com.mx/empresas/2026/12/17/cuanto-debe-pemex-a-sus-proveedores-concamin-calcula-adeudos-por-700-mil-mdp/"),
      src("El Universal — Deuda de Pemex con proveedores es 70% mayor a la reconocida: Concamin", "https://www.eluniversal.com.mx/cartera/deuda-de-pemex-con-proveedores-es-70-mayor-a-la-reconocida-concamin-podria-llegar-a-los-700-mil-mdp-calcula/"),
      src("Infobae — Concamin estima que deuda de Pemex con proveedores supera los 700 mil millones de pesos", "https://www.infobae.com/mexico/2026/12/17/concamin-estima-que-deuda-de-pemex-con-proveedores-supera-los-700-mil-millones-de-pesos/"),
      src("El Imparcial — Concamin señala que la deuda de Pemex con proveedores es 70% más de lo que reconocen", "https://www.elimparcial.com/dinero/2026/12/17/concamin-senala-que-la-deuda-de-pemex-con-proveedores-es-70-mas-de-lo-que-reconocen-y-estiman-podria-llegar-a-los-700-mil-mdp-de-acuerdo-a-sus-calculos/"),
      src("Cúspide México — Concamin pedirá a Hacienda agilizar pagos a proveedores de Pemex", "https://cuspidemexico.com/2026/12/18/concamin-pedira-a-hacienda-agilizar-pagos-a-proveedores-de-pemex-por-cerca-de-700-mil-mdp/"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
  // ───────────── EUROPA / RUSIA-UCRANIA ─────────────
  {
    at: "2026-12-19T12:57:00Z", eventDate: "2026-12-17T12:00:00Z", slug: "ue-adopta-22-paquete-sanciones-rusia-extiende-36-meses-flota-fantasma", kind: "noticia", developing: false, updatedAt: "2026-12-19T19:56:00Z",
    title: "La UE adopta su 22.º paquete de sanciones contra Rusia y las extiende por tres años, hasta 2029",
    subtitle: "Las sanciones económicas dejan de renovarse cada 12 meses y pasan a 36; la lista de buques de la «flota fantasma» rusa llega a 735.",
    category: "rusia-ucrania", regions: ["europa", "rusia-ucrania"], countries: ["RUS", "UKR", "HUN", "SVK"], tags: ["Unión Europea", "sanciones", "Rusia", "Ucrania", "flota fantasma", "adhesión"],
    summary: [
      "El Consejo de la UE adoptó formalmente el 17 de diciembre el 22.º paquete de sanciones contra Rusia.",
      "La vigencia de todas las sanciones económicas pasa de 12 a 36 meses, hasta finales de diciembre de 2029.",
      "Se agregan 74 buques a la lista de la llamada flota fantasma rusa, que suma 735 embarcaciones.",
    ],
    body: `[HECHO] El Consejo de la Unión Europea adoptó formalmente el jueves 17 de diciembre el 22.º paquete de sanciones contra Rusia por su guerra en Ucrania, según el comunicado del propio Consejo, la Comisión Europea, Eunews, Sofia Globe e Interfax-Ucrania.

[HECHO] La medida de mayor alcance es temporal: la vigencia de todas las sanciones económicas se amplía de 12 a 36 meses, hasta finales de diciembre de 2029, de acuerdo con el Consejo, la Comisión Europea y LB.ua. Hasta ahora, la UE tenía que renovarlas por unanimidad cada año, lo que daba a gobiernos como el de Hungría la posibilidad de amenazar con bloquearlas.

[HECHO] El paquete agrega 74 buques a la lista de la llamada flota fantasma, las embarcaciones que Rusia usa para exportar petróleo eludiendo el tope de precios occidental. Con ellos, la lista llega a 735 buques, según el Consejo y USM Media.

[DECLARACIÓN: Consejo de la UE] En su comunicado, el Consejo afirmó que el paquete corta las redes financieras de Rusia, sus fuentes de ingresos y su acceso a la UE.

## La cumbre y la adhesión de Ucrania

[HECHO] Las conclusiones de la cumbre de jefes de Estado y de Gobierno del 16 de diciembre dieron la bienvenida al acuerdo sobre el paquete y expresaron la expectativa de abrir antes de fin de año los grupos de negociación pendientes para la adhesión de Ucrania, según el documento del Consejo Europeo y Ukrainska Pravda.

[HECHO] Actualización del 19 de diciembre: la duda quedó resuelta. Hungría y Eslovaquia retiraron sus objeciones, los 27 Estados miembros dieron su visto bueno y el viernes 18 de diciembre la UE abrió formalmente los grupos cuarto y quinto de negociación con Ucrania y con Moldavia en sendas conferencias intergubernamentales en Bruselas, según Infobae (con información de agencias), Censor.net y The Copenhagen Post. Con ello, ambos países tienen abiertos los seis grupos de la negociación de adhesión. Esta nota decía antes que los reportes no coincidían y que Argus Global 360 no daba la apertura por confirmada.

## Qué sigue

[ANÁLISIS] Extender las sanciones a tres años les quita a los gobiernos más cercanos a Moscú una palanca de negociación anual y da previsibilidad a empresas y aseguradoras. La presión sobre la flota fantasma apunta al corazón de los ingresos rusos: el petróleo. Todo ocurre mientras Rusia y Ucrania preparan tres treguas navideñas de 48 horas a partir del 24 de diciembre.`,
    context: "La UE impone sanciones a Rusia desde la anexión de Crimea en 2014 y las amplió tras la invasión de Ucrania en 2022; este es el 22.º paquete desde entonces.",
    whyItMatters: "Las sanciones europeas limitan los ingresos petroleros y financieros de Rusia y son una de las principales herramientas de presión de Occidente sobre el Kremlin.",
    consequences: "La vigencia de tres años reduce el riesgo de que un solo país bloquee la renovación y endurece el entorno para el comercio marítimo de crudo ruso.",
    mexicoImpact: "México no aplica sanciones a Rusia, pero empresas mexicanas con operaciones en Europa deben cumplirlas; la presión sobre el crudo ruso influye en el precio internacional del petróleo.",
    mapEvent: { lat: 50.8423, lng: 4.3826, kind: "diplomacia", label: "Consejo de la UE, Bruselas" },
    sources: [
      src("Consejo de la UE — 22nd package of sanctions: EU extends sanctions for three more years", "https://www.consilium.europa.eu/en/press/press-releases/2026/12/17/22nd-package-of-sanctions-eu-extends-sanctions-for-three-more-years-and-cuts-off-russia-s-financial-networks-revenue-streams-and-access-to-the-eu/"),
      src("Comisión Europea — EU adopts 22nd package of sanctions against Russia", "https://finance.ec.europa.eu/news/eu-adopts-22nd-package-sanctions-against-russia-2026-12-17_en"),
      src("Eunews — EU Council formally approves 22nd sanctions package against Moscow", "https://www.eunews.it/en/2026/12/17/council-formally-approves-22nd-sanctions-package-against-moscow-kallas-pressure-will-continue-for-as-long-as-necessary/"),
      src("Sofia Globe — EU adopts 22nd package of sanctions against Russia", "https://sofiaglobe.com/2026/12/17/eu-adopts-22nd-package-of-sanctions-against-russia/"),
      src("Interfax-Ucrania — EU formally adopts 22nd sanctions package against Russia", "https://en.interfax.com.ua/news/general/1253876.html"),
      src("LB.ua — EU adopts 22nd sanctions package against Russia, extends economic measures until 2029", "https://en.lb.ua/news/2026/12/17/55030_eu_adopts_22nd_sanctions_package.html"),
      src("USM Media — The EU has adopted a 22nd sanctions package, adding another 74 vessels to the list", "https://en.usm.media/the-eu-has-adopted-a-22nd-sanctions-package-against-the-russian-federation-adding-another-74-vessels-to-the-list"),
      src("Consejo Europeo — Conclusiones, 16 de diciembre de 2026 (EUCO 20/26)", "https://www.consilium.europa.eu/media/pfmelf4j/european-council-2026-12-16-en.pdf"),
      src("Ukrainska Pravda — EU summit backs continued support for Ukraine and further sanctions against Russia", "https://www.pravda.com.ua/eng/news/2026/12/17/8068123/"),
      src("Kyiv Independent — Ukraine, Moldova EU bids held up as Slovakia seeks to link accession to Serbia, Montenegro disputes", "https://kyivindependent.com/ukraine-moldova-eu-bids-held-up-as-slovakia-seeks-to-link-accession-to-serbia-montenegro-disputes/"),
      src("Infobae (agencias) — Ucrania y Moldavia despejan su camino a la adhesión a la UE abriendo todos los capítulos de negociación", "https://www.infobae.com/america/agencias/2026/12/18/ucrania-y-moldavia-despejan-su-camino-a-la-adhesion-a-la-ue-abriendo-todos-los-capitulos-de-negociacion/"),
      src("Censor.net — All EU countries have agreed to opening of final two negotiating clusters for Ukraine", "https://censor.net/en/news/4039169/all-eu-countries-have-agreed-to-opening-of-final-two-negotiating-clusters-for-ukraine"),
      src("The Copenhagen Post — Ukraine opens all six negotiating areas on path to EU membership", "https://cphpost.dk/2026-12-18/global/ukraine-opens-all-six-negotiating-areas-on-path-to-eu-membership/"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  // ───────────── TECNOLOGÍA / MERCADOS ─────────────
  {
    at: "2026-12-19T12:58:00Z", eventDate: "2026-12-18T21:00:00Z", slug: "anthropic-entra-nasdaq-100-lunes-21-diciembre-coreweave-sale", kind: "noticia",
    title: "Anthropic entra al Nasdaq-100 el lunes 21 de diciembre; CoreWeave sale del índice",
    subtitle: "La empresa de inteligencia artificial ingresa por la vía rápida para compañías recién listadas. También entran GM, Hilton, Kimberly-Clark y Medline.",
    category: "tecnologia", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "MEX"], tags: ["Anthropic", "Nasdaq-100", "inteligencia artificial", "CoreWeave", "fondos indexados"],
    summary: [
      "Anthropic (clave ANT) se integra al Nasdaq-100 antes de la apertura del lunes 21 de diciembre, bajo las reglas de entrada rápida para empresas recién listadas.",
      "En la reconfiguración anual también entran General Motors, Hilton, Kimberly-Clark y Medline; salen Alnylam, CoreWeave, DexCom, Microchip y Old Dominion.",
      "Las estimaciones de compras de fondos indexados difieren: Bloomberg citó más de 12 mil millones de dólares y CNBC, 18.7 mil millones.",
    ],
    body: `[HECHO] Anthropic, la empresa estadounidense de inteligencia artificial que cotiza en Nasdaq con la clave ANT, se integrará al índice Nasdaq-100 antes de la apertura del mercado del lunes 21 de diciembre, según el comunicado de Nasdaq, CNBC, Reuters (vía Investing.com) y Bloomberg.

[HECHO] La empresa ingresa bajo las disposiciones de entrada rápida (Fast Entry) para compañías recién listadas, que Nasdaq anunció el 3 de diciembre, de acuerdo con CNBC y el propio comunicado de la bolsa. Sin esa regla, una empresa nueva tendría que esperar más tiempo para ser elegible.

## La reconfiguración anual

[HECHO] El cambio coincide con la revisión anual del índice, anunciada por Nasdaq el 11 de diciembre. Además de Anthropic, entran General Motors, Hilton, Kimberly-Clark y Medline; salen Alnylam Pharmaceuticals, CoreWeave, DexCom, Microchip Technology y Old Dominion Freight Line, según Nasdaq, StockTitan y Yahoo Finanzas. Los ajustes surten efecto después del vencimiento trimestral de opciones y futuros del viernes 18 de diciembre.

## Cuánto podrían comprar los fondos

[HECHO] Los fondos que replican el Nasdaq-100, como el Invesco QQQ, deberán comprar acciones de Anthropic. Las estimaciones no coinciden: Bloomberg citó una demanda de más de 12 mil millones de dólares, mientras CNBC e IBTimes reportaron un cálculo de JPMorgan de unos 18.7 mil millones. Argus Global 360 no da una cifra única.

[HECHO] Benzinga e IBTimes advierten que el vencimiento de periodos de restricción de venta (lock-up) liberará una cantidad importante de acciones en las próximas semanas, lo que podría contrarrestar la demanda de los fondos.

## Qué sigue

[ANÁLISIS] La entrada de Anthropic y la salida de CoreWeave, proveedora de infraestructura para inteligencia artificial, muestran cómo el índice tecnológico más seguido del mundo se reacomoda alrededor de la IA. Para el inversionista mexicano que compra fondos del Nasdaq-100 a través del SIC o de su afore, el cambio significa más exposición a una empresa de IA de reciente debut, con la volatilidad que eso implica. Nota de transparencia: este texto fue redactado con apoyo de herramientas de IA, entre ellas modelos de Anthropic; la información proviene de las fuentes citadas.

${INVEST}`,
    context: "Anthropic, creadora del asistente Claude, es una empresa recién listada en Nasdaq; esta semana se reportó que negocia un financiamiento de unos 17 mil millones de dólares para comprar chips.",
    whyItMatters: "El Nasdaq-100 es la referencia de los fondos tecnológicos más grandes del mundo; su composición mueve decenas de miles de millones de dólares.",
    consequences: "Las compras de los fondos pueden presionar al alza la acción en el corto plazo, mientras la liberación de acciones restringidas podría hacer lo contrario.",
    mexicoImpact: "Inversionistas y afores mexicanas con fondos ligados al Nasdaq-100 tendrán exposición directa a Anthropic a partir del lunes.",
    sources: [
      src("Nasdaq — Nasdaq Announces Annual Reconstitution of the Nasdaq-100 Index", "https://www.nasdaq.com/press-release/nasdaq-announces-annual-reconstitution-nasdaq-100-indexr-2026-12-12"),
      src("CNBC — Anthropic to join Nasdaq-100 Index under fast-entry rules for newly listed companies", "https://www.cnbc.com/2026/12/03/anthropic-will-join-the-nasdaq-100-on-dec-21.html"),
      src("CNBC — Anthropic is set to join the Nasdaq-100. The shares should be in demand next week", "https://www.cnbc.com/2026/12/18/anthropic-is-set-to-join-the-nasdaq-100-the-shares-should-be-in-demand-next-week.html"),
      src("Reuters vía Investing.com — Anthropic to join tech heavyweights in Nasdaq 100 on December 21", "https://www.investing.com/news/stock-market-news/anthropic-to-join-tech-heavyweights-in-nasdaq-100-on-december-21-5083213"),
      src("Bloomberg — Anthropic to Join Nasdaq 100, Paving Way for Passive Fund Buying", "https://www.bloomberg.com/news/articles/2026-12-04/anthropic-to-join-nasdaq-100-at-annual-index-review"),
      src("Yahoo Finanzas — Anthropic to join Nasdaq 100 as CoreWeave drops out in annual reshuffle", "https://finance.yahoo.com/markets/stocks/articles/anthropic-join-nasdaq-100-coreweave-073607928.html"),
      src("StockTitan — Anthropic, GM and Hilton Join the Nasdaq-100 in the December 2026 Reconstitution", "https://www.stocktitan.net/articles/nasdaq-100-reconstitution-december-2026-stocks-added-removed"),
      src("IBTimes — Anthropic's Nasdaq-100 Entry Could Trigger $18.7 Billion In Buying. But A Wave Of New Shares Is Coming", "https://www.ibtimes.com/anthropic-nasdaq-100-index-inclusion-etf-demand-3811067"),
      src("Benzinga — Anthropic Nasdaq 100 Debut Faces Lock-Up Test", "https://www.benzinga.com/trading-ideas/long-ideas/26/12/64161670/anthropic-nasdaq-100-lockup"),
    ],
    authorName: DESK, authorRole: "Tecnología",
  },
  // ───────────── ENERGÍA ─────────────
  {
    at: "2026-12-19T12:59:00Z", eventDate: "2026-12-18T19:30:00Z", slug: "brent-cierra-semana-90-dolares-alza-semanal-6-por-ciento", kind: "breve",
    title: "El Brent cierra la semana en 90 dólares, con un alza semanal de alrededor de 6%",
    subtitle: "El WTI terminó el viernes en 81.25 dólares. Los ataques contra buques tanque en Medio Oriente devolvieron la prima de riesgo al crudo.",
    category: "energia", regions: ["medio-oriente", "mexico"], countries: ["IRN", "IRQ", "USA", "MEX"], tags: ["petróleo", "Brent", "WTI", "buques tanque", "Ormuz"],
    summary: [
      "El Brent cerró el viernes 18 de diciembre en 90.01 o 90.02 dólares por barril, según la fuente, con un alza diaria de alrededor de 0.4%.",
      "El WTI estadounidense bajó 0.32% y terminó en 81.25 dólares.",
      "En la semana, el Brent ganó alrededor de 6.2%, impulsado por la ola de ataques iraníes contra buques tanque.",
    ],
    body: `[HECHO] Los futuros del Brent cerraron el viernes 18 de diciembre en 90.01 dólares por barril, con un alza de 36 centavos o 0.4%, según Reuters (vía NewsBreak) y EnergyNow; The Circuitry y The Nation reportaron un cierre de 90.02 dólares. El WTI estadounidense bajó 26 centavos, o 0.32%, a 81.25 dólares, de acuerdo con Reuters, EnergyNow y The Circuitry.

[HECHO] En el balance semanal, el Brent subió alrededor de 6.2%, según EnergyNow, The Circuitry y The Nation. El WTI también cerró la semana con ganancia superior a 5%, en línea con lo que Argus Global 360 reportó durante la sesión del viernes.

[HECHO] El repunte se explica por la ola de ataques contra buques tanque en Medio Oriente, entre ellos los ataques con drones contra dos petroleros cerca del puerto iraquí de Basora, según Reuters y The Nation.

## Qué sigue

[ANÁLISIS] El crudo cerró la semana con una prima de riesgo que no se veía desde hace semanas, pero el mercado sigue descontando sobreoferta para 2027. Si los ataques se calman durante las fiestas, el precio podría ceder; si alcanzan rutas alternas como Fujairah, el Brent podría mantenerse por encima de 90 dólares.

${INVEST}`,
    context: "Los ataques iraníes contra buques en Ormuz y sus alrededores se intensificaron en diciembre, en medio del bloqueo naval de EE. UU.",
    whyItMatters: "El Brent es la referencia de precio para buena parte del crudo mundial, incluida la mezcla mexicana de exportación.",
    consequences: "Precios más altos del crudo encarecen combustibles importados y elevan la presión inflacionaria global.",
    mexicoImpact: "México importa gran parte de sus gasolinas; un crudo más caro presiona el costo de los subsidios o los precios al consumidor, aunque eleva los ingresos por exportación de Pemex.",
    mapEvent: { lat: 26.5667, lng: 56.25, kind: "economia", label: "Estrecho de Ormuz" },
    sources: [
      src("Reuters vía NewsBreak — Oil set for weekly gain on Middle East tanker attacks", "https://www.newsbreak.com/reuters-555486/5077082097487-oil-set-for-weekly-gain-on-middle-east-tanker-attacks"),
      src("EnergyNow — Oil prices rebound more than 5% this week as Middle East tanker attacks renew supply concerns", "https://energynow.com/2026/12/oil-prices-rebound-more-than-5-this-week-as-middle-east-tanker-attacks-renew-supply-concerns-wti-closes-at-81-25-brent-at-90-01/"),
      src("The Circuitry — Brent settles at $90.02 and WTI at $81.25 on a 6% weekly gain", "https://thecircuitry.to/article/brent-settles-at-9002-and-wti-at-8125-on-a-6-weekly-gain-mxtia3p6"),
      src("The Nation — Brent rises 6.2% in week to Dec 18 after tanker attacks", "https://www.nationthailand.com/news/world/40074805"),
    ],
    authorName: DESK, authorRole: "Energía",
  },
  // ───────────── EUROPA / RUSIA-UCRANIA (tarde) ─────────────
  {
    at: "2026-12-19T19:56:00Z", eventDate: "2026-12-18T12:00:00Z", slug: "ue-abre-todos-grupos-negociacion-adhesion-ucrania-moldavia", kind: "noticia",
    title: "La UE abre los últimos grupos de negociación con Ucrania y Moldavia: ya tienen abiertos los seis",
    subtitle: "Hungría y Eslovaquia levantaron sus objeciones y las conferencias intergubernamentales del 18 de diciembre formalizaron la apertura de los grupos cuarto y quinto.",
    category: "europa", regions: ["europa", "rusia-ucrania"], countries: ["UKR", "MDA", "HUN", "SVK"], tags: ["Unión Europea", "Ucrania", "Moldavia", "adhesión", "Hungría", "Eslovaquia", "Zelenski"],
    summary: [
      "La Unión Europea abrió el viernes 18 de diciembre los dos últimos grupos de capítulos de las negociaciones de adhesión de Ucrania y de Moldavia.",
      "La apertura se formalizó en conferencias intergubernamentales en Bruselas, después de que Hungría y Eslovaquia retiraran sus objeciones.",
      "Con ello, ambos países tienen abiertos los seis grupos temáticos de la negociación; la adhesión, sin embargo, todavía tomará años.",
    ],
    body: `[HECHO] La Unión Europea abrió el viernes 18 de diciembre los grupos cuarto y quinto de las negociaciones de adhesión de Ucrania y de Moldavia, en sendas conferencias intergubernamentales celebradas en Bruselas, según el Consejo de la UE, Infobae (con información de agencias), The Copenhagen Post y 112 Ukraine. Con esos dos, ambos países tienen abiertos los seis grupos temáticos en que se reparten los capítulos de la negociación.

[HECHO] El grupo cuarto corresponde a la agenda verde y la conectividad sostenible, y el quinto a recursos, agricultura y cohesión, el más delicado por el peso del campo ucraniano, de acuerdo con el Consejo de la UE y The Copenhagen Post. La conferencia con Ucrania fue presidida por el ministro irlandés de Asuntos Europeos, Thomas Byrne, cuyo país ocupa la presidencia rotatoria del Consejo.

[HECHO] El paso fue posible porque Hungría y Eslovaquia levantaron sus objeciones y los 27 Estados miembros dieron su visto bueno unánime, según Kyiv Post, Censor.net e Infobae. Hungría había bloqueado estos grupos durante el gobierno de Viktor Orbán; el primer ministro Péter Magyar respaldó en la cumbre del 16 de diciembre las conclusiones que pedían abrirlos antes de fin de año, según Euronews y Kyiv Post. En noviembre, Budapest había anunciado que retiraría su veto tras un acuerdo con Kiev sobre los derechos de la minoría húngara en el oeste de Ucrania, según Euronews y Brussels Signal.

[DECLARACIÓN: Volodímir Zelenski, presidente de Ucrania] Zelenski celebró la decisión como un paso importante en el camino de su país hacia la UE, según Infobae y TRT World.

## Lo que falta

[HECHO] Abrir los grupos no equivale a la adhesión: los candidatos deben adaptar su legislación a la europea y cerrar capítulo por capítulo, y cada etapa requiere unanimidad de los Estados miembros, recordaron Euronews y The Copenhagen Post. Ucrania y Moldavia son candidatas desde junio de 2022.

## Qué sigue

[ANÁLISIS] Con el bloqueo húngaro superado, la discusión se traslada al fondo: la agricultura, los subsidios y los fondos de cohesión, donde productores de Polonia, Hungría o Eslovaquia temen la competencia ucraniana. Para Kiev, el avance es también una señal política en plena guerra, a días de las treguas navideñas anunciadas por Rusia.`,
    context: "Ucrania y Moldavia solicitaron su ingreso a la UE tras la invasión rusa de 2022; las negociaciones arrancaron formalmente en 2024 y Hungría las frenó durante meses.",
    whyItMatters: "Es el mayor avance formal de Ucrania hacia la UE desde que comenzaron las negociaciones y elimina el principal punto de bloqueo político dentro del bloque.",
    consequences: "Las próximas etapas se centrarán en cerrar capítulos; cualquier Estado miembro puede volver a frenar el proceso en cada paso.",
    mexicoImpact: "Una Ucrania integrada a la UE cambiaría el mapa agrícola europeo, un mercado donde México compite con exportaciones agroalimentarias bajo su tratado de libre comercio con el bloque.",
    mapEvent: { lat: 50.8423, lng: 4.3826, kind: "diplomacia", label: "Conferencias de adhesión, Bruselas" },
    sources: [
      src("Consejo de la UE — 5th Accession Conference with Ukraine, 18 de diciembre de 2026", "https://www.consilium.europa.eu/en/meetings/international-ministerial-meetings/2026/12/18/ukraine/"),
      src("Infobae (agencias) — Ucrania y Moldavia despejan su camino a la adhesión a la UE abriendo todos los capítulos de negociación", "https://www.infobae.com/america/agencias/2026/12/18/ucrania-y-moldavia-despejan-su-camino-a-la-adhesion-a-la-ue-abriendo-todos-los-capitulos-de-negociacion/"),
      src("The Copenhagen Post — Ukraine opens all six negotiating areas on path to EU membership", "https://cphpost.dk/2026-12-18/global/ukraine-opens-all-six-negotiating-areas-on-path-to-eu-membership/"),
      src("112 Ukraine — Ukraine opens all EU negotiation clusters", "https://112.ua/en/ukraina-oficijno-vidkrila-vsi-peregovorni-klasteri-z-es-slah-do-clenstva-trivae-205688"),
      src("Censor.net — All EU countries have agreed to opening of final two negotiating clusters for Ukraine", "https://censor.net/en/news/4039169/all-eu-countries-have-agreed-to-opening-of-final-two-negotiating-clusters-for-ukraine"),
      src("Kyiv Post — Hungary and Slovakia Drop Vetoes on Ukraine's EU Membership Bid", "https://www.kyivpost.com/post/93237"),
      src("Euronews — Ukraine and Moldova inch toward opening all EU negotiation clusters", "https://www.euronews.com/2026/12/17/ukraine-and-moldova-inch-toward-opening-all-eu-negotiation-clusters"),
      src("Euronews — Hungary to drop veto on Ukraine's remaining EU accession clusters", "https://www.euronews.com/2026/11/20/hungary-to-drop-veto-on-ukraines-remaining-eu-accession-clusters"),
      src("Brussels Signal — Hungary set to lift veto on Ukraine's final EU accession clusters", "https://brusselssignal.eu/2026/11/hungary-set-to-lift-veto-on-ukraines-final-eu-accession-clusters/"),
      src("Infobae (agencias) — Zelenski celebra el «paso importante» de abrir todos los capítulos de las negociaciones para entrar en la UE", "https://www.infobae.com/america/agencias/2026/12/17/zelenski-celebra-el-paso-importante-de-abrir-todos-los-capitulos-de-las-negociaciones-para-entrar-en-la-ue/"),
      src("TRT World — Ukraine's Zelenskyy hails moving closer to EU accession", "https://trtworld.com/article/c2f26edb0522"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  // ───────────── MEDIO ORIENTE ─────────────
  {
    at: "2026-12-19T19:57:00Z", eventDate: "2026-12-18T20:00:00Z", slug: "onu-aprueba-retirada-gradual-finul-libano-2027-undof-golan", kind: "noticia",
    title: "La ONU aprueba la retirada gradual de los cascos azules del Líbano a lo largo de 2027",
    subtitle: "El Consejo de Seguridad adoptó la propuesta francesa con 13 votos a favor y las abstenciones de Rusia y China; días antes renovó la misión del Golán tras la muerte de cuatro cascos azules nepalíes.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["LBN", "ISR", "SYR", "FRA", "NPL"], tags: ["ONU", "FINUL", "Líbano", "Israel", "Golán", "cascos azules", "Consejo de Seguridad"],
    summary: [
      "El Consejo de Seguridad de la ONU aprobó el 18 de diciembre la retirada gradual de la Fuerza Provisional de la ONU en el Líbano (FINUL).",
      "La resolución, presentada por Francia, obtuvo 13 votos a favor y las abstenciones de Rusia y China; el retiro debe completarse a finales de 2027.",
      "Por separado, el Consejo renovó hasta el 30 de junio de 2027 la misión de observadores del Golán, un día después de que un ataque israelí matara a cuatro cascos azules nepalíes.",
    ],
    body: `[HECHO] El Consejo de Seguridad de las Naciones Unidas aprobó el jueves 18 de diciembre una resolución que ordena la retirada gradual de la Fuerza Provisional de la ONU en el Líbano (FINUL), desplegada en el sur de ese país desde 1978, según Noticias ONU, Infobae y Quartz en español.

[HECHO] El texto, presentado por Francia, obtuvo 13 votos a favor y las abstenciones de Rusia y China; ningún miembro votó en contra, de acuerdo con Infobae, Noticias SIN y El Mundo de El Salvador. El mandato actual vence al cierre de 2026 y la salida de los contingentes se hará de forma escalonada a lo largo de 2027, según Noticias ONU y The Annapurna Express.

[HECHO] Noticias ONU destacó que la resolución organiza la retirada sin definir qué esquema de seguridad la sustituirá en la frontera entre el Líbano e Israel.

## La misión del Golán

[HECHO] Por separado, el Consejo renovó por unanimidad, con la resolución 2842, el mandato de la Fuerza de las Naciones Unidas de Observación de la Separación (FNUOS o UNDOF, por sus siglas en inglés) en los Altos del Golán hasta el 30 de junio de 2027, según el servicio de prensa de la ONU, The New Arab y Yeni Şafak.

[HECHO] La renovación se votó un día después de que un ataque de artillería israelí del 16 de diciembre matara a cuatro cascos azules de Nepal, según la ONU, The National y Yeni Şafak. Los primeros reportes daban una cifra menor, que después se elevó a cuatro. Israel reconoció el ataque y dijo que fue un error, y los miembros del Consejo pidieron una investigación, de acuerdo con The National y The New Arab.

## Qué sigue

[ANÁLISIS] La salida de la FINUL deja al Ejército libanés como principal garante del sur del país en un momento de alta tensión regional por la guerra con Irán y los ataques en el Golfo. La muerte de los cascos azules nepalíes reabre el debate sobre la protección de las misiones de paz, en las que también participa personal mexicano.`,
    context: "La FINUL se creó en 1978 y se amplió en 2006 tras la guerra entre Israel y Hezbolá; la UNDOF vigila desde 1974 la separación entre fuerzas israelíes y sirias en el Golán.",
    whyItMatters: "La retirada de una de las misiones de paz más antiguas de la ONU cambia el equilibrio de seguridad en la frontera entre el Líbano e Israel.",
    consequences: "El Líbano deberá asumir con sus propias fuerzas el control del sur, mientras la ONU define qué apoyo dará después de 2027.",
    mexicoImpact: "México participa en operaciones de paz de la ONU y su diplomacia ha defendido la protección de los cascos azules; la estabilidad en Medio Oriente influye en el precio del petróleo.",
    mapEvent: { lat: 33.2721, lng: 35.2033, kind: "diplomacia", label: "Sur del Líbano, zona de la FINUL" },
    sources: [
      src("Noticias ONU — Líbano: la ONU organiza la retirada de los cascos azules sin definir qué habrá después", "https://news.un.org/es/story/2026/12/1542313"),
      src("Infobae (agencias) — El Consejo de Seguridad aprueba la propuesta de Francia para la retirada gradual de la FINUL en Líbano", "https://www.infobae.com/america/agencias/2026/12/18/el-consejo-de-seguridad-aprueba-la-propuesta-de-francia-para-la-retirada-gradual-de-la-finul-en-libano/"),
      src("Quartz en español — El Consejo de Seguridad de la ONU aprueba la retirada de la FINUL del Líbano", "https://es.qz.com/un-security-council-approves-unifil-phased-withdrawal-lebanon-121826"),
      src("Noticias SIN — La ONU aprueba la retirada progresiva de la FINUL en Líbano", "https://noticiassin.com/mundo/mundo-general/2026/12/18/la-onu-aprueba-la-retirada-progresiva-de-la-finul-en-libano-2191696/"),
      src("The Annapurna Express — Nepali peacekeepers set for phased withdrawal from Lebanon by end of 2027", "https://theannapurnaexpress.com/story/69729/"),
      src("ONU, prensa — Security Council Renews UNDOF Mandate as Delegates Demand Accountability for Deaths of Four Nepali Peacekeepers", "https://press.un.org/en/2026/sc16545.doc.htm"),
      src("The New Arab — Security Council extends Golan Heights mission for six months", "https://www.newarab.com/news/security-council-extends-golan-heights-mission-six-months"),
      src("The National — UN Security Council votes to renew Golan peacekeeping force", "https://www.thenationalnews.com/news/mena/2026/12/17/un-vote-peacekeeping-israel-golan/"),
      src("Yeni Şafak — UN extends UNDOF mandate six months after Nepali peacekeepers killed", "https://en.yenisafak.com/world/un-extends-undof-mandate-six-months-after-nepali-peacekeepers-killed-3726850"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  // ───────────── ASIA-PACÍFICO ─────────────
  {
    at: "2026-12-19T19:58:00Z", eventDate: "2026-12-18T20:00:00Z", slug: "trump-preve-reunirse-kim-jong-un-2027-tropas-corea-del-sur", kind: "noticia",
    title: "Trump dice que prevé reunirse con Kim Jong-un en 2027 y presiona a Corea del Sur por el costo de las tropas",
    subtitle: "Lo anunció junto al presidente surcoreano Lee Jae-myung, sin fecha ni sede; Pyongyang no ha confirmado ningún encuentro.",
    category: "geopolitica", regions: ["china-asia-pacifico", "estados-unidos-canada"], countries: ["USA", "PRK", "KOR"], tags: ["Donald Trump", "Kim Jong-un", "Corea del Norte", "Corea del Sur", "Lee Jae-myung", "tropas"],
    summary: [
      "Donald Trump dijo el 18 de diciembre que espera reunirse con el líder norcoreano Kim Jong-un en algún momento de 2027.",
      "No dio fecha ni lugar, y Corea del Norte no ha confirmado ni aceptado públicamente la cita.",
      "En el mismo encuentro con el presidente surcoreano Lee Jae-myung, Trump ligó la permanencia de unos 28,500 soldados estadounidenses a un acuerdo de costos.",
    ],
    body: `[HECHO] El presidente de Estados Unidos, Donald Trump, dijo el jueves 18 de diciembre que espera reunirse con el líder de Corea del Norte, Kim Jong-un, en algún momento de 2027, según Infobae, Uno TV, El Litoral y WMAL. Lo dijo en un encuentro con el presidente de Corea del Sur, Lee Jae-myung.

[DECLARACIÓN: Donald Trump] «Supongo que se programará una reunión en algún momento del próximo año», dijo Trump, según WMAL y Particle; añadió que no sabía dónde se celebraría.

[HECHO] No hay fecha ni sede, y Pyongyang no ha confirmado ni aceptado públicamente ningún encuentro, de acuerdo con Infobae y Moncloa.com. Si se concreta, sería la cuarta reunión entre ambos: se vieron en Singapur y Hanói, y brevemente en la zona desmilitarizada, durante el primer mandato de Trump.

## Presión sobre Seúl

[HECHO] En la misma comparecencia, Trump calificó de injusto que Estados Unidos mantenga tropas en Corea del Sur sin recibir nada a cambio y condicionó la permanencia de sus cerca de 28,500 soldados en la península a un acuerdo sobre costos, según Infobae, Uno TV y NewsLooks. Trump vinculó el tema con el déficit comercial de su país con Seúl.

[DECLARACIÓN: Donald Trump] Trump dijo que le gustaría que Lee y Kim pudieran hablar y reconoció que ambos líderes en realidad no se hablan, según Infobae y El Litoral.

## Qué sigue

[ANÁLISIS] La oferta de diálogo con Pyongyang y la presión sobre Seúl forman parte del mismo estilo de negociación: Trump usa la presencia militar como moneda de cambio comercial. Para Corea del Sur, el riesgo es quedar en medio de una negociación directa entre Washington y Pyongyang. Corea del Norte, que ha reiterado que no renunciará a sus armas nucleares, tiene hoy menos incentivos que en 2018 para sentarse a la mesa.`,
    context: "Trump y Kim se reunieron tres veces entre 2018 y 2019 sin acuerdo de desnuclearización; Estados Unidos mantiene unos 28,500 soldados en Corea del Sur.",
    whyItMatters: "Un nuevo acercamiento con Corea del Norte y un posible retiro de tropas de Corea del Sur cambiarían el equilibrio de seguridad en Asia oriental.",
    consequences: "Seúl enfrenta presión para pagar más por la presencia militar estadounidense y para hacer concesiones comerciales.",
    mexicoImpact: "La presión de Trump sobre Seúl es el mismo método que aplica con México: vincular seguridad y comercio. Corea del Sur es además un inversionista relevante en la industria automotriz y electrónica mexicana.",
    mapEvent: { lat: 38.3166, lng: 127.2333, kind: "tension", label: "Península de Corea" },
    sources: [
      src("Infobae — Trump dijo que se reunirá con Kim Jong-un en 2027 y analiza retirar tropas estadounidenses de Corea del Sur", "https://www.infobae.com/estados-unidos/2026/12/19/trump-dijo-que-se-reunira-con-kim-jong-un-en-2027-y-amenazo-con-retirar-tropas-estadounidenses-de-corea-del-sur/"),
      src("Uno TV — Donald Trump plantea reunión con Kim Jong Un mientras aumenta presión sobre Corea del Sur", "https://www.unotv.com/internacional/trump-busca-nuevo-encuentro-con-kim-jong-un-y-lanza-advertencia-a-corea-del-sur/"),
      src("El Litoral — Trump busca retomar el diálogo con Corea del Norte y proyecta un encuentro con Kim", "https://www.ellitoral.com/internacionales/donaldtrump-trump-kimjong-un-leejae-myung-mar-a-lago-coreadelnorte-coreadelsur-estadosunidos-apec_0_3E5I5ckzK9.html"),
      src("WMAL — Trump Plans to Meet With North Korean Leader in 2027", "https://www.wmal.com/2026/12/19/trump-plans-to-meet-with-north-korean-leader-in-2027/"),
      src("Moncloa.com — Trump anuncia una cumbre con Kim Jong-un para 2027", "https://www.moncloa.com/2026/12/19/trump-cumbre-kim-jong-un-2027-3489839"),
      src("NewsLooks — Trump Plans to Meet Kim Jong Un in 2027, Warns U.S. Could Pull Troops From South Korea", "https://www.newslooks.com/trump-plans-to-meet-kim-jong-un-in-2027-warns-u-s-could-pull-troops-from-south-korea/"),
      src("Particle — Trump Says He Expects to Meet Kim Jong Un in 2027", "https://particle.news/story/trump-says-he-expects-to-meet-kim-jong-un-in-2027"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  // ───────────── MÉXICO ─────────────
  {
    at: "2026-12-19T19:59:00Z", eventDate: "2026-12-19T04:56:00Z", slug: "sismo-5-5-costa-chiapas-ciudad-hidalgo-sin-danos", kind: "breve",
    title: "Sismo de magnitud 5.5 frente a la costa de Chiapas; no se reportan daños",
    subtitle: "El epicentro estuvo en el Pacífico, a unos 108 kilómetros al sur de Ciudad Hidalgo, a las 22:56 horas del viernes 18 de diciembre.",
    category: "mexico", regions: ["mexico"], countries: ["MEX", "GTM"], tags: ["sismo", "Chiapas", "Servicio Sismológico Nacional", "Protección Civil"],
    summary: [
      "Un sismo de magnitud 5.5 se registró la noche del viernes 18 de diciembre frente a la costa de Chiapas, según el Servicio Sismológico Nacional.",
      "El epicentro se ubicó en el océano Pacífico, a unos 108 kilómetros al sur de Ciudad Hidalgo, con 10 kilómetros de profundidad.",
      "Las autoridades no reportaron daños materiales ni personas lesionadas; el sábado hubo otro sismo, de 4.1, en la misma zona.",
    ],
    body: `[HECHO] Un sismo de magnitud 5.5 se registró a las 22:56 horas (tiempo del centro de México) del viernes 18 de diciembre frente a la costa de Chiapas, según el Servicio Sismológico Nacional (SSN), citado por El Heraldo de México, Infobae y Estrella Digital.

[HECHO] El epicentro se localizó en el océano Pacífico, a unos 108 kilómetros al sur de Ciudad Hidalgo, municipio de Suchiate, en la frontera con Guatemala, con una profundidad de 10 kilómetros, de acuerdo con El Heraldo de México e Infobae.

[HECHO] Protección Civil no reportó afectaciones materiales ni personas lesionadas, según Estrella Digital e Infobae.

[HECHO] El sábado 19 se registró otro sismo, de magnitud 4.1, con epicentro a 119 kilómetros al suroeste de Ciudad Hidalgo, según el SSN, citado por Infobae y El Heraldo de México.

## Qué saber

[ANÁLISIS] La costa de Chiapas es una de las zonas de mayor actividad sísmica del país por el choque entre las placas de Cocos y Norteamérica; ahí se originó el sismo de magnitud 8.2 de septiembre de 2017. Los movimientos de magnitud 5 lejos de la costa rara vez causan daños, pero son un recordatorio para revisar planes familiares de emergencia, sobre todo en temporada de fiestas, cuando muchas familias viajan. La información oficial y actualizada está en el sitio del SSN.`,
    context: "El SSN registra a diario decenas de sismos en México; la mayoría son de baja magnitud y ocurren en la costa del Pacífico, de Jalisco a Chiapas.",
    whyItMatters: "Chiapas concentra buena parte de la actividad sísmica del país y ahí se originó el sismo más fuerte registrado en México en un siglo.",
    consequences: "Sin daños reportados, no se esperan medidas extraordinarias; Protección Civil mantiene la vigilancia habitual.",
    mexicoImpact: "Los sismos frente a Chiapas pueden sentirse en el sureste y en Guatemala; mantener mochila de emergencia y rutas de evacuación reduce riesgos.",
    mapEvent: { lat: 13.71, lng: -92.056, kind: "evento", label: "Epicentro del sismo de magnitud 5.5" },
    sources: [
      src("El Heraldo de México — Sismo magnitud 5.5 en Ciudad Hidalgo, Chiapas", "https://heraldodemexico.com.mx/nacional/2026/12/18/sismo-magnitud-55-en-ciudad-hidalgo-chiapas-hoy-19-de-diciembre-2026-2934722.html"),
      src("Infobae — Sismo de 5.5 de magnitud se registra en Chiapas", "https://www.infobae.com/mexico/2026/12/19/sismo-de-55-de-magnitud-se-registra-en-chiapas/"),
      src("Estrella Digital — Sismo de magnitud 5.5 sacude el estado de Chiapas", "https://estrelladigital.com.mx/estados/sismo-magnitud-chiapas-15/"),
      src("El Heraldo de México — Sismos en México: registran temblores de magnitud 5.5 y 4.1 al sur del país", "https://heraldodemexico.com.mx/nacional/2026/12/19/sismos-en-mexico-registran-temblores-de-magnitud-55-y-41-al-sur-del-pais-2934766.html"),
      src("Infobae — Temblor hoy en México: sismo de magnitud 4.1 al suroeste de Ciudad Hidalgo, Chiapas", "https://www.infobae.com/mexico/2026/12/19/temblor-hoy-en-mexico-noticias-actividad-sismica-19-de-diciembre-de-2026/"),
    ],
    authorName: DESK, authorRole: "México",
  },
  {
    at: "2026-12-19T20:00:00Z", slug: "rio-atmosferico-frente-frio-13-nieve-seis-estados-heladas", kind: "breve",
    title: "Río atmosférico y frente frío 13 traen lluvias, posible nieve en seis estados y heladas severas",
    subtitle: "El Servicio Meteorológico Nacional prevé nevadas o aguanieve en zonas altas de Chihuahua, Durango, Zacatecas, Coahuila, San Luis Potosí y Nuevo León.",
    category: "mexico", regions: ["mexico"], countries: ["MEX"], tags: ["clima", "frente frío", "río atmosférico", "nieve", "heladas", "SMN"],
    summary: [
      "Un río atmosférico y el frente frío número 13 provocan este fin de semana lluvias, viento y descenso de temperatura en gran parte de México.",
      "El SMN prevé posible nieve o aguanieve en zonas altas de seis estados del norte y centro-norte.",
      "Las temperaturas mínimas podrían bajar hasta 15 grados bajo cero en zonas serranas.",
    ],
    body: `[HECHO] La combinación de un río atmosférico con el frente frío número 13 y la masa de aire frío que lo acompaña provoca lluvias, rachas de viento y un marcado descenso de temperatura en buena parte del país, según el Servicio Meteorológico Nacional (SMN), citado por La Silla Rota, El Informador y El Nacional.

[HECHO] El pronóstico mantiene la posibilidad de nevadas o aguanieve en zonas altas de Chihuahua, Durango, Zacatecas, Coahuila, San Luis Potosí y Nuevo León, de acuerdo con El Nacional y El Informador.

[HECHO] Las temperaturas mínimas podrían llegar hasta 15 grados bajo cero en zonas serranas del norte, según El Nacional y Línea Directa. Para el sábado 19 de diciembre se esperan lluvias, frío y aguanieve en varias regiones del país, según López-Dóriga Digital y El Informador.

## Qué hacer

[ANÁLISIS] Las heladas son el mayor riesgo de estos días: afectan sobre todo a personas en situación de calle, adultos mayores y niños, y aumentan las intoxicaciones por usar anafres o calentadores en espacios cerrados. Abrigarse en capas, ventilar los espacios donde se use gas o carbón y evitar carreteras de montaña con hielo son medidas básicas de prevención. Antes de salir a carretera en estas fechas, conviene revisar el aviso más reciente del SMN.`,
    context: "La temporada de frentes fríos va de septiembre a mayo; los ríos atmosféricos son corrientes de humedad del Pacífico que, al combinarse con aire frío, generan lluvias intensas y nieve.",
    whyItMatters: "Las heladas y nevadas coinciden con los viajes de fin de año y elevan el riesgo en carreteras y para la población vulnerable.",
    consequences: "Podría haber cierres temporales de carreteras en zonas serranas del norte y afectaciones a cultivos por heladas.",
    mexicoImpact: "Afecta directamente a millones de personas en el norte y centro del país durante el arranque de las vacaciones decembrinas.",
    mapEvent: { lat: 28.6353, lng: -106.0889, kind: "evento", label: "Norte de México: posible nieve y heladas" },
    sources: [
      src("La Silla Rota — Río atmosférico y frente frío 13: lluvias, nieve y heladas en México", "https://lasillarota.com/nacion/2026/12/18/rio-atmosferico-y-frente-frio-13-lluvias-nieve-y-heladas-en-mexico-542290.html"),
      src("El Informador — Frente frío 13 y río atmosférico congelan a México: ¿Qué estados tendrán nieve hoy?", "https://informador.mx/mexico/frente-frio-13-y-rio-atmosferico-congelan-a-mexico-que-estados-tendran-nieve-hoy-20261218-0047.html"),
      src("El Nacional — Frente frío 13 y río atmosférico activan alerta por nieve en 6 estados y heladas de hasta -15 grados", "https://www.elnacionaldiario.com/nacional/frente-frio-13-alerta-nieve-seis-estados-heladas/"),
      src("Línea Directa — Río atmosférico provocará lluvias intensas y frío en México", "https://lineadirectaportal.com/clima/rio-atmosferico-provocara-lluvias-intensas-y-frio-en-mexico-a-titiritar-con-hasta-10-c-2026-12-19__1753663"),
      src("López-Dóriga Digital — Lluvias, frío y aguanieve: así estará el clima de este sábado 19 de diciembre en México", "https://lopezdoriga.com/nacional/lluvias-frio-y-aguanieve-asi-estara-el-clima-de-este-sabado-19-de-diciembre-en-mexico/"),
      src("El Informador — Río atmosférico y nieve congelarán a México este 19 de diciembre", "https://www.informador.mx/mexico/rio-atmosferico-y-nieve-congelaran-a-mexico-este-19-de-diciembre-estas-regiones-seran-afectadas-20261219-0024.html"),
    ],
    authorName: DESK, authorRole: "México",
  },
  // ───────────── POLÍTICA MEXICANA (noche) ─────────────
  {
    at: "2026-12-20T01:55:00Z", eventDate: "2026-12-19T18:00:00Z", slug: "sheinbaum-decreto-restituye-7039-hectareas-pueblo-yaqui-potam", kind: "noticia",
    title: "Sheinbaum firma en Pótam un decreto que restituye 7 mil 39 hectáreas al pueblo yaqui",
    subtitle: "Con este decreto, el gobierno federal cifra en 509 mil 164 hectáreas el territorio del pueblo yaqui; la inversión del Plan de Justicia suma 19 mil 107 millones de pesos.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["Claudia Sheinbaum", "pueblo yaqui", "Sonora", "Plan de Justicia", "INPI", "tierras"],
    summary: [
      "La presidenta Claudia Sheinbaum firmó el sábado 19 de diciembre, en Pótam, Guaymas, Sonora, un decreto para restituir 7 mil 39 hectáreas al pueblo yaqui.",
      "Según la Presidencia, con este acto el territorio reconocido del pueblo yaqui llega a 509 mil 164 hectáreas.",
      "El INPI informó que la inversión acumulada del Plan de Justicia para el Pueblo Yaqui asciende a 19 mil 107 millones de pesos.",
    ],
    body: `[HECHO] La presidenta Claudia Sheinbaum Pardo firmó el sábado 19 de diciembre, en Pótam, municipio de Guaymas, Sonora, un decreto para restituir alrededor de 7 mil 39 hectáreas al pueblo yaqui, en el marco del Plan de Justicia para ese pueblo originario, según La Razón, Radio Fórmula, El Heraldo de México y Mural Sonorense. Algunos medios precisan la superficie en 7 mil 39.84 hectáreas.

[HECHO] De acuerdo con la Presidencia, citada por La Razón y Radio Fórmula, con este decreto el pueblo yaqui suma 509 mil 164 hectáreas de tierras en su posesión. La presidenta comparó esa cifra con las alrededor de 491 mil hectáreas reconocidas en tiempos de Lázaro Cárdenas, según Radio Fórmula y Edomex Al Día.

[HECHO] El director del Instituto Nacional de los Pueblos Indígenas (INPI), Adelfo Regino Montes, informó que la inversión total del Plan de Justicia asciende a 19 mil 107 millones de pesos, que abarca tierras, agua y programas de bienestar, según Mural Sonorense y El Heraldo de México.

[HECHO] Las cifras sobre la superficie devuelta durante los gobiernos de la llamada Cuarta Transformación no coinciden: La Razón habla de más de 52 mil 800 hectáreas, El Mañana de más de 52 mil y Proyecto Puente de 53 mil 140. Argus Global 360 no da una cifra única.

[EN DESARROLLO] Algunos medios mencionan predios todavía en litigio y un documento de la Conagua sobre los derechos históricos de agua del pueblo yaqui que debe validar la autoridad tradicional; no hay detalles suficientes y coincidentes para precisar plazos. Argus Global 360 actualizará la nota.

## Contexto

[ANÁLISIS] El pueblo yaqui ha reclamado durante más de un siglo la restitución de su territorio y el agua del río Yaqui, desviada para el riego del valle agrícola y para ciudades como Hermosillo. El Plan de Justicia arrancó en el sexenio anterior e incluyó obras como el Acueducto Yaqui. La gira es la última de Sheinbaum por el norte en 2026: el domingo 20 tiene prevista una entrega de viviendas en Los Cabos.

## Qué sigue

[ANÁLISIS] El decreto formaliza la superficie, pero la entrega efectiva depende de la resolución de litigios con particulares y de la delimitación en campo. El agua, más que la tierra, sigue siendo el punto central del reclamo yaqui.`,
    context: "El Plan de Justicia para el Pueblo Yaqui es un programa federal de restitución de tierras, agua e infraestructura iniciado en 2020.",
    whyItMatters: "Es una de las restituciones territoriales indígenas más grandes en la historia reciente del país y toca el conflicto por el agua en Sonora.",
    consequences: "La formalización puede abrir o cerrar litigios con productores y ejidatarios de la región, y presiona la gestión del agua del río Yaqui.",
    mexicoImpact: "Define derechos sobre tierra y agua en una de las principales zonas agrícolas del país, el valle del Yaqui.",
    mapEvent: { lat: 27.6333, lng: -110.4000, kind: "evento", label: "Pótam, Guaymas, Sonora" },
    sources: [
      src("La Razón — Sheinbaum firma decreto del Plan de Justicia para el Pueblo Yaqui; suman 509 mil 164 hectáreas de tierras restituidas", "https://www.razon.com.mx/mexico/2026/12/19/sheinbaum-firma-decreto-del-plan-de-justicia-para-el-pueblo-yaqui-suman-509-mil-164-hectareas-de-tierras-restituidas/"),
      src("Radio Fórmula — Sheinbaum rebasa el reparto de Cárdenas: devuelve más tierras al Pueblo Yaqui", "https://www.radioformula.com.mx/politica/sheinbaum-rebasa-el-reparto-de-cardenas-devuelve-mas-tierras-al-pueblo-yaqui-20261219-0058.html"),
      src("El Heraldo de México — Claudia Sheinbaum restituye más de 7 mil hectáreas al Pueblo Yaqui", "https://heraldodemexico.com.mx/nacional/2026/12/19/claudia-sheinbaum-restituye-mas-de-7-mil-hectareas-al-pueblo-yaqui-2934942.html"),
      src("Mural Sonorense — Sheinbaum firma decreto para restituir 7,039 hectáreas al pueblo yaqui", "https://muralsonorense.com/sheinbaum-firma-decreto-para-restituir-7039-hectareas-al-pueblo-yaqui/"),
      src("Proyecto Puente — Entrega Claudia Sheinbaum más de 7 mil hectáreas al pueblo yaqui durante visita a Sonora", "https://proyectopuente.com.mx/2026/12/19/entrega-claudia-sheinbaum-mas-de-7-mil-hectareas-al-pueblo-yaqui-durante-visita-a-sonora"),
      src("El Mañana — Pueblo Yaqui recibe nuevas hectáreas; suman más de 52 mil", "https://elmanana.com.mx/nacional/2026/12/19/pueblo-yaqui-recibe-nuevas-hectareas-suman-mas-de-52-mil-186454.html"),
    ],
    authorName: DESK, authorRole: "Política",
  },
  // ───────────── ESTADOS UNIDOS / COMERCIO ─────────────
  {
    at: "2026-12-20T01:56:00Z", eventDate: "2026-12-18T20:00:00Z", slug: "senado-eu-aprueba-ley-agricola-88-9-retrasa-recortes-snap", kind: "noticia",
    title: "El Senado de EE. UU. aprueba la primera ley agrícola en ocho años, por 88 votos contra 9",
    subtitle: "La ley, que retrasa dos años el reparto de costos del programa de ayuda alimentaria SNAP entre estados y permite vender gasolina E15 todo el año, pasa a la firma de Trump.",
    category: "comercio", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "MEX"], tags: ["farm bill", "Senado de EE. UU.", "SNAP", "agricultura", "etanol", "Trump"],
    summary: [
      "El Senado de Estados Unidos aprobó el viernes 18 de diciembre la ley agrícola quinquenal por 88 votos a favor y 9 en contra; la Cámara de Representantes la había aprobado por 376 a 43.",
      "Es la primera ley agrícola que aprueba el Congreso desde 2018.",
      "La norma retrasa de octubre de 2027 a octubre de 2029 la obligación de los estados de cofinanciar el programa de ayuda alimentaria SNAP y autoriza la venta de gasolina E15 todo el año.",
    ],
    body: `[HECHO] El Senado de Estados Unidos aprobó el viernes 18 de diciembre la ley agrícola de cinco años (farm bill) por 88 votos contra 9, con lo que el proyecto pasa al presidente Donald Trump, según NBC News, NPR y Al Jazeera. La Cámara de Representantes la había aprobado la semana anterior por 376 votos contra 43, de acuerdo con NBC News y Hoosier Ag Today.

[HECHO] Es la primera ley agrícola que aprueba el Congreso desde 2018; desde entonces, los programas agrícolas se habían mantenido con prórrogas, según NPR y NBC News.

[HECHO] Una de sus disposiciones centrales retrasa de octubre de 2027 a octubre de 2029 la entrada en vigor de los nuevos requisitos para que los estados cofinancien el Programa de Asistencia Nutricional Suplementaria (SNAP, los antiguos cupones de alimentos), según NBC News y NPR. La ley también permite la venta de gasolina con 15% de etanol (E15) durante todo el año, sin depender de dispensas temporales, de acuerdo con NBC News y The Hill.

[DECLARACIÓN: Donald Trump] El presidente elogió en redes sociales la votación bipartidista y dijo que firmará la ley, según AP (vía Yahoo) y NBC News.

[EN DESARROLLO] Los reportes no coinciden del todo en el alcance de los cambios al SNAP: algunos medios señalan que otros recortes, como los requisitos laborales ampliados, siguen en pie. Argus Global 360 no hace una afirmación única sobre ese punto.

## Por qué importa a México

[ANÁLISIS] La ley agrícola fija subsidios, seguros de cosecha y programas de apoyo a productores estadounidenses de maíz, soya, trigo y lácteos, productos que México importa en grandes volúmenes. Más apoyo a esos productores tiende a sostener exportaciones baratas hacia México, en medio de la discusión del maíz y de la revisión del T-MEC. La autorización de E15 todo el año aumenta la demanda de maíz para etanol en EE. UU., lo que puede influir en el precio del grano que compra México.

## Qué sigue

[ANÁLISIS] Con la firma presidencial, el Departamento de Agricultura deberá aplicar la ley desde 2027. El retraso en el SNAP da a los estados dos años más antes de asumir parte del costo del programa.`,
    context: "La ley agrícola de EE. UU. se renueva normalmente cada cinco años; la anterior se aprobó en 2018 y desde entonces se extendió con prórrogas.",
    whyItMatters: "Define la política agrícola y alimentaria del principal socio comercial de México por cinco años.",
    consequences: "Los apoyos a productores estadounidenses pueden mantener la presión de precios sobre los granos que México importa.",
    mexicoImpact: "México es el mayor comprador de maíz estadounidense; los subsidios y el impulso al etanol influyen en el precio y la disponibilidad del grano.",
    mapEvent: { lat: 38.8899, lng: -77.0091, kind: "diplomacia", label: "Capitolio de EE. UU." },
    sources: [
      src("NBC News — Senate passes farm bill that delays some SNAP cuts, sending measure to Trump", "https://www.nbcnews.com/politics/congress/senate-passes-farm-bill-delays-snap-cuts-sending-measure-trump-rcna614507"),
      src("NPR — Congress passes long-awaited farm bill, with 2-year delay to federal SNAP cuts", "https://www.npr.org/2026/12/18/nx-s1-6076328/farm-bill-snap-food-assistance-delay-cuts"),
      src("Al Jazeera — US farm bill passes Senate, heads to Trump for signature", "https://www.aljazeera.com/economy/2026/12/18/us-farm-bill-passes-senate-heads-to-trump-for-signature"),
      src("AP (vía Yahoo) — Senate passes 5-year farm bill to shore up food and agriculture support and Trump says he'll sign it", "https://ca.finance.yahoo.com/news/senate-nearing-passage-5-farm-151536218.html"),
      src("The Hill — Farm bill overhaul modernizes safety net and delays food assistance cuts", "https://thehill.com/homenews/senate/6288468-senate-passes-trillion-dollar-farm-bill/"),
      src("Hoosier Ag Today — Senate Passes Farm Bill: Historic 88-9 Vote Sends Legislation to President's Desk", "https://www.hoosieragtoday.com/2026/12/18/senate-passes-five-year-2026-farm-bill/"),
    ],
    authorName: DESK, authorRole: "Comercio",
  },
  {
    at: "2026-12-20T01:57:00Z", eventDate: "2026-12-18T20:00:00Z", slug: "jueza-sooknanan-anula-detencion-migrantes-ice-guantanamo", kind: "noticia",
    title: "Una jueza federal declara ilegal la detención de migrantes del ICE en Guantánamo",
    subtitle: "La jueza Sparkle Sooknanan anuló la política del gobierno de Trump; el Departamento de Seguridad Nacional criticó el fallo y no ha anunciado si apelará.",
    category: "estados-unidos-canada", regions: ["estados-unidos-canada", "america-latina"], countries: ["USA", "CUB", "NIC"], tags: ["Guantánamo", "ICE", "migración", "ACLU", "Trump", "deportaciones"],
    summary: [
      "La jueza federal Sparkle Sooknanan, en Washington, resolvió el viernes 18 de diciembre que la política de mantener a detenidos del ICE en la base de Guantánamo es ilegal y la anuló.",
      "El caso lo promovió la ACLU en nombre de dos ciudadanos nicaragüenses; la jueza certificó una demanda colectiva.",
      "El fallo no afecta a los presos de Guantánamo detenidos bajo las leyes de guerra.",
    ],
    body: `[HECHO] La jueza federal de distrito Sparkle Sooknanan, en Washington, resolvió el viernes 18 de diciembre que la política del gobierno de Donald Trump de mantener a migrantes detenidos por el Servicio de Inmigración y Control de Aduanas (ICE) en la base naval de Guantánamo, en Cuba, es ilegal, y la anuló, según CBS News, Al Jazeera y la ACLU.

[HECHO] La jueza interpretó que la Ley de Inmigración y Nacionalidad no autoriza la detención migratoria fuera del territorio continental de Estados Unidos, Alaska, Hawái y ciertos territorios, y concluyó que el gobierno no explicó por qué necesitaba la base pese a la amplia red de centros de detención del ICE en el país, de acuerdo con CBS News y Al Jazeera.

[HECHO] La demanda fue presentada por la Unión Estadounidense por las Libertades Civiles (ACLU) en nombre de dos ciudadanos nicaragüenses, y la jueza certificó una clase que abarca a los migrantes detenidos inicialmente en EE. UU. que estén o vayan a estar en la base, según la ACLU y CBS News.

[HECHO] El fallo no afecta a los alrededor de 15 hombres presos en Guantánamo bajo las leyes de guerra, entre ellos los acusados por los atentados del 11 de septiembre, según Al Jazeera y CBS News.

[DECLARACIÓN: My Khanh Ngo, abogada de la ACLU] Calificó la decisión como "una gran victoria para los derechos de los inmigrantes y el Estado de derecho", según la ACLU y CBS News.

[EN DESARROLLO] El Departamento de Seguridad Nacional criticó el fallo, pero hasta el sábado no se había informado de una apelación ni de una solicitud para suspenderlo. Las cifras de personas que han pasado por la base difieren según la fuente y el periodo, por lo que Argus Global 360 no da un número único.

## Por qué importa

[ANÁLISIS] El uso de Guantánamo fue uno de los símbolos de la política migratoria de Trump desde 2025. El fallo no frena las deportaciones, pero limita una herramienta que los defensores de derechos humanos consideraban un castigo adicional por su aislamiento. Es probable que el caso llegue a la Corte de Apelaciones del Distrito de Columbia.`,
    context: "Desde 2025, el gobierno de Trump trasladó a cientos de migrantes en proceso de deportación a la base naval de Guantánamo, en Cuba.",
    whyItMatters: "Pone un límite judicial a dónde puede detener el gobierno de EE. UU. a migrantes en proceso de expulsión.",
    consequences: "Si el fallo se sostiene, los detenidos en la base deberán ser trasladados a centros en territorio estadounidense o deportados.",
    mexicoImpact: "Puede influir en los flujos de deportación hacia México y Centroamérica y en la presión sobre los centros de detención en la frontera.",
    mapEvent: { lat: 19.9036, lng: -75.0997, kind: "tension", label: "Base naval de Guantánamo, Cuba" },
    sources: [
      src("CBS News — Judge says Trump effort to hold ICE detainees at Guantanamo Bay is illegal", "https://www.cbsnews.com/news/trump-ice-guantanamo-bay-judge-ruling/"),
      src("Al Jazeera — US judge bars use of Guantanamo to hold immigrants awaiting deportation", "https://www.aljazeera.com/news/2026/12/19/us-judge-bars-use-of-guantanamo-to-hold-immigrants-awaiting-deportation"),
      src("ACLU — Federal Judge Rules Trump Administration Must Stop Detaining Immigrants at Guantánamo Bay", "https://www.aclu.org/press-releases/federal-judge-rules-trump-administration-must-stop-detaining-immigrants-at-guantanamo-bay"),
      src("The Florida Press — Federal judge strikes down policy of holding ICE detainees at Guantanamo Bay", "https://www.thefloridapress.com/news/federal-judge-strikes-down-policy-of-holding-ice-detainees-at-guantanamo-bay"),
    ],
    authorName: DESK, authorRole: "Estados Unidos",
  },
  // ───────────── RUSIA–UCRANIA ─────────────
  {
    at: "2026-12-20T01:58:00Z", eventDate: "2026-12-19T03:00:00Z", slug: "ucrania-ataca-refineria-ilski-krasnodar-novena-vez-rusia-155-drones", kind: "noticia",
    title: "Ucrania ataca por novena vez en el año la refinería rusa de Ilski; Rusia lanza 155 drones y tres misiles",
    subtitle: "El intercambio de ataques ocurre días antes de las treguas navideñas acordadas con mediación de Trump; dos personas murieron en Zaporiyia y Cherkasi.",
    category: "rusia-ucrania", regions: ["europa"], countries: ["UKR", "RUS"], tags: ["Ucrania", "Rusia", "refinería", "Krasnodar", "drones", "tregua"],
    summary: [
      "El Estado Mayor ucraniano afirmó haber atacado en la noche del 18 al 19 de diciembre la refinería de Ilski, en el distrito de Seversky, región rusa de Krasnodar.",
      "Las autoridades de Krasnodar confirmaron un incendio en una empresa no identificada del distrito; la magnitud de los daños no ha sido precisada.",
      "La Fuerza Aérea ucraniana informó que Rusia lanzó tres misiles balísticos y 155 drones; los ataques dejaron un muerto en Zaporiyia y otro en Cherkasi.",
    ],
    body: `[HECHO] El Estado Mayor de las Fuerzas Armadas de Ucrania afirmó haber atacado en la noche del 18 al 19 de diciembre la refinería de Ilski, en el distrito de Seversky de la región rusa de Krasnodar, con incendios y explosiones, según Kyiv Post, Ukrinform, Bloomberg Línea y El Financiero. La planta procesa alrededor de 6.6 millones de toneladas de petróleo al año, de acuerdo con Kyiv Post y El Financiero.

[HECHO] El Ministerio de Defensa ucraniano dijo que es el noveno ataque contra esa refinería en 2026, según Bloomberg Línea y Ukrainska Pravda. Las autoridades regionales de Krasnodar confirmaron un incendio en una empresa no identificada del distrito de Seversky, sin nombrar la refinería, según Kyiv Post y Bloomberg Línea.

[HECHO] Rusia, por su parte, lanzó durante la noche tres misiles balísticos y 155 drones de ataque contra Ucrania, de los cuales la defensa aérea derribó 126 drones, según la Fuerza Aérea ucraniana citada por Kyiv Independent y Lb.ua. En Cherkasi murió un hombre de 65 años y hubo siete heridos, y en Zaporiyia un ataque dejó un muerto y tres heridos, entre ellos una niña de cinco años, según Kyiv Independent y Al Jazeera. En el conjunto del país, autoridades regionales reportaron ocho muertos y al menos 39 heridos en un día, según Kyiv Independent.

[HECHO] Un ataque ucraniano con drones contra la región rusa de Rostov dejó al menos tres heridos y daños en líneas eléctricas, según Al Jazeera y Kyiv Post.

[EN DESARROLLO] Ninguna de las partes ha dado datos verificables de forma independiente sobre los daños en la refinería ni sobre si dejó de operar. Argus Global 360 actualizará la nota.

## Contexto

[ANÁLISIS] Los ataques ocurren después del golpe ucraniano al puente de Kerch del 18 de diciembre y a pocos días de las treguas temporales de Año Nuevo y Navidad ortodoxa acordadas con mediación de Washington. Kiev ha hecho de las refinerías rusas un blanco prioritario para reducir los ingresos petroleros del Kremlin y el suministro de combustible a sus tropas.

## Qué sigue

[ANÁLISIS] La prueba inmediata será si las treguas navideñas se respetan. Cada golpe a refinerías rusas presiona la oferta de combustibles y se suma a la tensión en Ormuz como factor de alza para el petróleo.`,
    context: "Ucrania ha atacado de forma reiterada refinerías y depósitos de combustible en Rusia durante 2026; ambas partes acordaron treguas temporales para las fiestas de fin de año.",
    whyItMatters: "El intercambio de ataques pone en duda las treguas navideñas y afecta la producción rusa de combustibles.",
    consequences: "Los daños a refinerías pueden reducir la exportación rusa de productos refinados y presionar precios internacionales.",
    mexicoImpact: "México importa gasolinas y diésel; cualquier presión al alza en el mercado internacional de combustibles se refleja en el costo para Pemex y Hacienda.",
    mapEvent: { lat: 44.84, lng: 38.56, kind: "conflicto", label: "Refinería de Ilski, Krasnodar" },
    sources: [
      src("Kyiv Post — General Staff Confirms Strike on Russia's Ilsky Oil Refinery in Krasnodar Krai", "https://www.kyivpost.com/post/93462"),
      src("Ukrinform — General Staff confirms strike on Ilsk Oil Refinery in Krasnodar Region", "https://www.ukrinform.net/rubric-ato/4197067-general-staff-confirms-strike-on-ilsk-oil-refinery-in-krasnodar-region.html"),
      src("Ukrainska Pravda — Ukraine strikes major Ilsky oil refinery in southern Russia", "https://www.pravda.com.ua/eng/news/2026/12/19/8068516/"),
      src("Bloomberg Línea — Ucrania afirma haber atacado la refinería de Ilsky, en el sur de Rusia", "https://www.bloomberglinea.com/actualidad/ucrania-afirma-haber-atacado-la-refineria-de-ilsky-en-el-sur-de-rusia/"),
      src("El Financiero — Ucrania lleva la guerra al sector energético ruso: ataca una de las mayores refinerías del Kremlin", "https://www.elfinanciero.com.mx/mundo/2026/12/19/ucrania-lleva-la-guerra-al-sector-energetico-ruso-ataca-una-de-las-mayores-refinerias-del-kremlin/"),
      src("Al Jazeera — Russia kills one, injures three in attacks on Ukraine's Zaporizhzhia", "https://www.aljazeera.com/news/2026/12/19/russia-kills-one-injures-three-in-attacks-on-ukraines-zaporizhzhia"),
      src("Kyiv Independent — Russian attacks kill 8, injure at least 39 across Ukraine over past day", "https://kyivindependent.com/russian-attacks-kill-8-injure-at-least-39-across-ukraine-over-past-day-as-russia-deploys-attack-helicopter-against-civilians/"),
      src("Lb.ua — Russia Attacks Energy Facility in Novovolynsk, Volyn Region", "https://en.lb.ua/news/2026/12/19/55266_russia_attacks_energy_facility.html"),
      src("Público — Ucrania asegura haber atacado una de las mayores refinerías en el sur de Rusia", "https://www.publico.es/internacional/ucrania-asegura-haber-atacado-mayores-refinerias-sur-rusia.html"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
];

export default day;
