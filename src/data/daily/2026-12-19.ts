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
    at: "2026-12-19T12:57:00Z", eventDate: "2026-12-17T12:00:00Z", slug: "ue-adopta-22-paquete-sanciones-rusia-extiende-36-meses-flota-fantasma", kind: "noticia",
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

[EN DESARROLLO] Los reportes no coinciden sobre si ya se despejó el camino para abrir los grupos cuarto y quinto: algunos medios ucranianos informan que Hungría retiró su reserva, mientras Kyiv Independent reporta que Eslovaquia condiciona su visto bueno a disputas de otros candidatos de los Balcanes. Argus Global 360 no da la apertura por confirmada.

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
];

export default day;
