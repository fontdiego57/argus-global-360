import { DESK, INVEST, photo, src, type NewsSeed } from "../news";

// Notas del martes 22 de diciembre de 2026 (hora del centro de México).
const day: NewsSeed[] = [
  {
    at: "2026-12-22T12:55:00Z", eventDate: "2026-12-21T15:00:00Z", slug: "irak-dron-dhi-qar-tres-iranies-comandante-kataib-hezbola-iran-culpa-eu", kind: "noticia", featured: true,
    title: "Un dron mata a tres iraníes y a un comandante proiraní en el sur de Irak; Teherán culpa a EE. UU.",
    subtitle: "Un funcionario estadounidense citado por Axios atribuyó el ataque a Washington; el primer ministro iraquí lo llamó una violación flagrante y ordenó investigar.",
    category: "medio-oriente", regions: ["medio-oriente", "estados-unidos-canada"], countries: ["IRQ", "IRN", "USA"], tags: ["Irak", "Irán", "Estados Unidos", "Kataib Hezbolá", "drones", "Dhi Qar"],
    summary: [
      "Un dron alcanzó el lunes un vehículo en la provincia de Dhi Qar, en el sur de Irak, y murieron cuatro personas.",
      "Irán afirma que tres eran ciudadanos suyos y acusa a Estados Unidos de un ataque «terrorista».",
      "El primer ministro iraquí, Ali al-Zaidi, ordenó una investigación sin señalar a un responsable.",
    ],
    body: `[HECHO] Un dron atacó el lunes 21 de diciembre un vehículo en la provincia de Dhi Qar, en el sur de Irak, y causó la muerte de cuatro personas, según Al Jazeera, The Times of Israel y Cyprus Mail.

[HECHO] Entre los muertos hay tres iraníes, de acuerdo con las autoridades de Irán citadas por Al Jazeera e Iran International, y un comandante de la milicia proiraní Kataib Hezbolá, según The Times of Israel, que cita a AFP. Los medios no coinciden en el cargo ni en la identidad exacta del comandante.

## Quién atacó

[EN DESARROLLO] Washington no lo ha confirmado de manera oficial en los reportes consultados. La atribución proviene de un funcionario estadounidense que habló con Axios, reproducida por Cyprus Mail e Iran International: dijo que el ataque iba dirigido contra elementos iraníes.

[DECLARACIÓN: Ali al-Zaidi, primer ministro de Irak] Calificó lo ocurrido como una «violación flagrante» y ordenó una investigación inmediata, según Middle East Online y The Times of Israel. No nombró a un responsable.

[DECLARACIÓN: gobierno de Irán] El Ministerio de Exteriores acusó a Estados Unidos de un ataque «terrorista», según Al Jazeera y The Times of Israel.

## El contexto

[HECHO] El ataque llega en plena disputa entre el gobierno de Al-Zaidi y Kataib Hezbolá, a la que Bagdad exige desarmarse, según The Times of Israel y Cyprus Mail. Horas más tarde, la Guardia Revolucionaria iraní dijo haber lanzado misiles contra una base en Kuwait que aloja tropas estadounidenses; Argus Global 360 lo cuenta en una nota aparte.

## Qué sigue

[ANÁLISIS] El episodio pone a Bagdad en una posición incómoda: intenta someter a las milicias con el respaldo de Washington, pero no puede mostrarse indiferente ante un ataque extranjero en su territorio. También eleva la tensión el mismo día en que Donald Trump recibe en Florida al primer ministro israelí, Gadi Eisenkot, con Irán como tema central.`,
    context: "Kataib Hezbolá es una de las milicias más poderosas de Irak y es aliada de Irán; Estados Unidos e Irán están enfrentados militarmente desde el 28 de febrero de 2026.",
    whyItMatters: "Un ataque contra iraníes en suelo iraquí amplía el conflicto a un país que busca mantenerse al margen.",
    consequences: "Puede haber represalias contra intereses estadounidenses y más presión interna sobre el gobierno iraquí.",
    mexicoImpact: "Irak es un exportador importante de crudo: una escalada en su territorio presionaría los precios internacionales y el costo de los combustibles que México importa.",
    mapEvent: { lat: 31.05, lng: 46.26, kind: "conflicto", label: "Provincia de Dhi Qar, Irak (ubicación aproximada)" },
    sources: [
      src("Al Jazeera — Iran blames US for Iraq strike that killed three Iranians and an Iraqi", "https://www.aljazeera.com/news/2026/12/22/iran-blames-us-for-iraq-strike-that-kills-three-iranians-and-an-iraqi"),
      src("Cyprus Mail — Iraq PM says drone hit vehicle after report of US strike targeting Iranians", "https://cyprus-mail.com/2026/12/22/iraq-pm-says-drone-hit-vehicle-after-report-of-us-strike-targeting-iranians"),
      src("The Times of Israel — Commander in pro-Iran Kataeb Hezbollah said among 4 killed in Iraq car attack", "https://www.timesofisrael.com/commander-in-pro-iran-kataeb-hezbollah-said-among-4-killed-in-iraq-car-attack"),
      src("The Times of Israel — Tehran says US behind 'terrorist' attack that killed 3 Iranians in Iraq", "https://www.timesofisrael.com/liveblog_entry/tehran-says-us-behind-terrorist-attack-that-killed-3-iranians-in-iraq/"),
      src("Iran International — Three Iranians killed in reported US strike on vehicle in southern Iraq", "https://www.iranintl.com/en/202612211687"),
      src("Middle East Online — Iraq PM orders probe into deadly drone strike", "https://middle-east-online.com/en/iraq-pm-orders-probe-deadly-drone-strike"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-22T12:55:00Z", slug: "iran-guardia-revolucionaria-misiles-base-ali-al-salem-kuwait-patriot", kind: "noticia",
    title: "Irán dice haber atacado un sistema Patriot de EE. UU. en Kuwait; el ejército kuwaití reporta intercepciones",
    subtitle: "La Guardia Revolucionaria reivindicó misiles y drones contra la base Ali Al Salem. No hay confirmación independiente de que alcanzaran su objetivo.",
    category: "defensa", regions: ["medio-oriente", "estados-unidos-canada"], countries: ["IRN", "KWT", "USA"], tags: ["Irán", "Kuwait", "Guardia Revolucionaria", "Patriot", "Ali Al Salem"],
    summary: [
      "La Guardia Revolucionaria iraní afirma que lanzó misiles y drones contra la base aérea Ali Al Salem, en Kuwait.",
      "El ejército kuwaití informó que sus defensas interceptaban misiles y drones.",
      "No está claro si los proyectiles dieron en el blanco ni si hubo víctimas.",
    ],
    body: `[HECHO] La Guardia Revolucionaria de Irán reivindicó un ataque con misiles y drones contra un sistema de defensa antiaérea Patriot de Estados Unidos en la base Ali Al Salem, en Kuwait, según Deccan Herald, BNO News y Yahoo News. Los reportes lo ubican entre la noche del lunes 21 y la madrugada del martes 22 de diciembre.

[HECHO] El ejército de Kuwait informó que sus defensas aéreas respondían a amenazas de misiles y drones, y que las explosiones que se escucharan se debían a las intercepciones, de acuerdo con BNO News y Yahoo News. No identificó el origen de los proyectiles.

## Lo que no se sabe

[EN DESARROLLO] No hay confirmación independiente de que los misiles alcanzaran el sistema Patriot, y la Guardia Revolucionaria no precisó cuántos proyectiles lanzó. Los reportes consultados no recogen una versión oficial de Estados Unidos ni un balance de víctimas.

## La justificación iraní

[DECLARACIÓN: Guardia Revolucionaria de Irán] Presentó el ataque como respuesta a una supuesta violación de su espacio aéreo y a una operación estadounidense «fallida» en la zona de Jask, en el sur de Irán, según Deccan Herald y The Defense Watch. Argus Global 360 no encontró confirmación independiente de ese hecho.

## Contexto

[HECHO] No es la primera vez en el mes: la misma base fue objeto de otro ataque con drones reivindicado por Irán a mediados de diciembre, según Stars and Stripes y Scripps News, como informó entonces Argus Global 360.

[HECHO] El anuncio llegó tras el ataque con dron que mató el lunes a tres iraníes en el sur de Irak y del que Teherán culpa a Washington, según Al Jazeera y The Times of Israel.

## Qué sigue

[ANÁLISIS] En este tipo de anuncios conviene separar tres cosas: lo que Irán dice haber hecho, lo que Kuwait dice haber interceptado y el daño real, que aún se desconoce. La respuesta de Washington dirá si queda en un intercambio limitado o si abre otra ronda. Para Kuwait, el riesgo es seguir siendo escenario de un conflicto ajeno.`,
    context: "Kuwait alberga tropas estadounidenses en varias instalaciones, entre ellas la base aérea Ali Al Salem, al oeste de la capital.",
    whyItMatters: "Los ataques contra bases en países del Golfo arrastran a terceros al enfrentamiento entre Irán y Estados Unidos.",
    consequences: "Podría haber una respuesta militar estadounidense y nuevas restricciones aéreas y marítimas en la zona.",
    mexicoImpact: "El efecto para México sería indirecto: petróleo más caro, mayor costo de fletes y volatilidad del peso si crece la aversión al riesgo.",
    mapEvent: { lat: 29.3467, lng: 47.5208, kind: "conflicto", label: "Base aérea Ali Al Salem, Kuwait" },
    sources: [
      src("Deccan Herald — IRGC claims strike on US Patriot missile system at Kuwait military base", "https://www.deccanherald.com/world/west-asia/irgc-claims-strike-on-us-patriot-missile-system-at-kuwait-military-base-4263142"),
      src("BNO News — Iran claims it fired missiles at air base housing U.S. troops in Kuwait", "https://bnonews.com/index.php/2026/12/iran-claims-it-fired-missiles-at-air-base-housing-u-s-troops-in-kuwait/"),
      src("Yahoo News — Iran claims missile, drone barrage targeted US air base, Patriot defenses in Kuwait", "https://www.yahoo.com/news/world/articles/iran-claims-missile-drone-barrage-001808057.html"),
      src("Yahoo News — Iran's Revolutionary Guards says they struck US Patriot system at Kuwait airbase", "https://ca.news.yahoo.com/kuwaits-army-says-responding-hostile-220642398.html"),
      src("Stars and Stripes — Drone attack on Kuwait (14 dic)", "https://www.stripes.com/theaters/middle_east/2026-12-14/iran-trump-veto-ndaa-drone-attack-kuwait-23755321.html"),
      src("Scripps News — Iran claims a drone attack on a Kuwaiti air base used by the US (14 dic)", "https://www.scrippsnews.com/us-news/iran-war/iran-claims-a-drone-attack-on-a-kuwaiti-air-base-used-by-the-us-military"),
      src("The Times of Israel — Tehran says US behind 'terrorist' attack that killed 3 Iranians in Iraq", "https://www.timesofisrael.com/liveblog_entry/tehran-says-us-behind-terrorist-attack-that-killed-3-iranians-in-iraq/"),
      src("AviGo — Kuwait Intercepts Incoming Missiles and Drones", "https://avi-go.com/news/articles/a926a0dfa0e1d61f5b10b0da8cac087a"),
      src("The Defense Watch — Iran Claims Strike on U.S. Patriot Defense Site at Kuwait Airbase", "https://thedefensewatch.com/global-news/iran-claims-patriot-strike-kuwait-airbase/"),
      src("Al Jazeera — Iran blames US for Iraq strike that killed three Iranians and an Iraqi", "https://www.aljazeera.com/news/2026/12/22/iran-blames-us-for-iraq-strike-that-kills-three-iranians-and-an-iraqi"),
    ],
    developing: true, authorName: DESK, authorRole: "Defensa",
  },
  {
    at: "2026-12-22T12:55:00Z", slug: "rusia-154-drones-ucrania-zaporiyia-heridos-tren-puente-kerch", kind: "noticia",
    title: "Rusia lanza 154 drones contra Ucrania y Zaporiyia suma decenas de heridos",
    subtitle: "Kiev dice haber neutralizado 114; en Crimea volvieron los trenes de cercanías al puente de Kerch, pero los pasajeros de larga distancia cruzan en transbordador.",
    category: "rusia-ucrania", regions: ["rusia-ucrania", "europa"], countries: ["UKR", "RUS"], tags: ["Ucrania", "Rusia", "drones", "Zaporiyia", "puente de Kerch"],
    summary: [
      "La Fuerza Aérea ucraniana reportó 154 drones rusos desde la tarde del lunes y 114 neutralizados.",
      "Hubo impactos en 19 lugares.",
      "Zaporiyia fue la zona más golpeada; la ONU habla de más de 10 muertos y más de 70 heridos en tres días en esa ciudad.",
    ],
    body: `[HECHO] Rusia atacó Ucrania con 154 drones entre la tarde del lunes 21 y la mañana del martes 22 de diciembre, según la Fuerza Aérea ucraniana citada por LB.ua y UA.News. Las defensas derribaron o neutralizaron 114, y hubo impactos en 19 lugares. Las cifras son preliminares.

## Zaporiyia

[HECHO] La región de Zaporiyia, en el sureste, volvió a llevarse la peor parte. Las autoridades regionales reportaron un muerto y 36 heridos en la ciudad y su distrito, según LB.ua. Ukrinform informó de 25 heridos solo en uno de los ataques contra la ciudad.

[EN DESARROLLO] No hay un total nacional único: dos recuentos publicados hablan de siete muertos en un día en todo el país, pero difieren en los heridos, con 71 en uno y al menos 88 en otro. Argus Global 360 no da una sola cifra.

[HECHO] La oficina humanitaria de la ONU indicó el lunes que en tres días los ataques contra la ciudad habrían causado más de 10 muertos y más de 70 heridos, según Noticias ONU. Los recuentos diarios de Ukrinform y RBC-Ucrania apuntan en la misma dirección.

## El puente de Kerch

[HECHO] El tráfico ferroviario se reanudó de forma parcial el lunes en el puente que une Rusia con la Crimea ocupada, un día después del ataque ucraniano, según ABC News y Kyiv Post. Los pasajeros de trenes de larga distancia cruzan en transbordador mientras se hacen reparaciones, según Kyiv Post y The Kyiv Independent.

## Qué sigue

[ANÁLISIS] Los dos frentes muestran lógicas distintas. Rusia desgasta una ciudad cercana a la línea de combate con ataques casi diarios; Ucrania busca encarecer el abasto de Crimea golpeando una y otra vez el mismo punto. Con treguas navideñas propuestas pero sin acuerdo de extensión, nada en estas cifras indica que baje la intensidad.`,
    context: "Zaporiyia es una capital regional bajo control ucraniano, próxima al frente. El puente de Kerch es la principal conexión terrestre directa entre Rusia y la península.",
    whyItMatters: "El daño a civiles en Zaporiyia y la presión sobre Crimea influyen en el margen de negociación de ambos lados.",
    consequences: "Más ataques dificultarán la reparación de viviendas y de la red eléctrica en pleno invierno.",
    mexicoImpact: "La guerra sigue influyendo en los precios internacionales de granos, fertilizantes y energía que paga México.",
    mapEvent: { lat: 47.8388, lng: 35.1396, kind: "conflicto", label: "Zaporiyia, Ucrania" },
    sources: [
      src("LB.ua — Russia Launches 154 Drones in Overnight Attack; Ukraine Neutralises 114", "https://en.lb.ua/news/2026/12/22/55682_russia_launches_154_drones.html"),
      src("UA.News — Air defense forces shot down 114 of 154 Russian drones", "https://ua.news/en/war-vs-rf/ppo-zneshkodila-114-zi-154-rosiiskikh-droniv-pid-chas-nichnoyi-ataki-na-ukrayinu"),
      src("LB.ua — One Killed, 36 Injured in Russian Strikes on Zaporizhzhia Region", "https://en.lb.ua/news/2026/12/22/55684_killed_36_injured_russian.html"),
      src("Ukrinform — Russian mass attack on Zaporizhzhia injures 25 people", "https://www.ukrinform.net/rubric-ato/4197679-russian-mass-attack-on-zaporizhzhia-injures-25-people.html"),
      src("Yahoo News — Russian attacks kill 7, injure 71 across Ukraine over past day", "https://www.yahoo.com/news/world/articles/russian-attacks-kill-7-injure-065438001.html"),
      src("Yahoo News — Russian attacks kill seven, injure at least 88 across Ukraine", "https://www.yahoo.com/news/world/articles/russian-attacks-kill-seven-injure-101304591.html"),
      src("Noticias ONU — World News in Brief: Deadly attacks on Zaporizhzhia", "https://news.un.org/en/story/2026/12/1169043"),
      src("RBC-Ucrania — Russian attacks kill six and injure 17 in Zaporizhzhia region", "https://newsukraine.rbc.ua/news/russian-attacks-kill-six-and-injure-17-in-1797836301.html"),
      src("ABC News — Rail traffic resumes on Crimea's Kerch Bridge day after Ukrainian attack, Russia says", "https://abcnews.com/International/wireStory/rail-traffic-resumes-crimeas-kerch-bridge-day-after-139087421"),
      src("Kyiv Post — Russia Ferries Train Passengers to Occupied Crimea as Kerch Bridge Rail Section Undergoes Repairs", "https://kyivpost.com/post/93631"),
      src("The Kyiv Independent — Russia to transport passengers to occupied Crimea by ferry", "https://kyivindependent.com/russia-to-transport-passengers-to-occupied-crimea-by-ferry-following-ukrainian-attack-on-crimean-bridge"),
    ],
    authorName: DESK, authorRole: "Rusia y Ucrania",
  },
  {
    at: "2026-12-22T12:55:00Z", slug: "ue-desembolsa-9820-millones-euros-ucrania-prestamo-patriot", kind: "noticia",
    title: "La UE entrega 9,820 millones de euros a Ucrania y casi completa el préstamo previsto para 2026",
    subtitle: "La mayor parte es para defensa, incluida la compra de misiles para sistemas Patriot; el resto cubre gastos del presupuesto ucraniano.",
    category: "europa", regions: ["europa", "rusia-ucrania"], countries: ["UKR", "BEL"], tags: ["Unión Europea", "Ucrania", "préstamo", "Patriot", "Comisión Europea"],
    summary: [
      "La Comisión Europea desembolsó 9,820 millones de euros a Ucrania el martes 22 de diciembre.",
      "De ese monto, 8,370 millones son para defensa y 1,450 millones para el presupuesto.",
      "Con ello se acerca a los 45,000 millones previstos para 2026.",
    ],
    body: `[HECHO] La Comisión Europea transfirió el martes 22 de diciembre 9,820 millones de euros a Ucrania, dentro del préstamo de apoyo de 90,000 millones aprobado por la Unión Europea, según un comunicado de la propia Comisión y European Pravda.

[HECHO] El dinero se divide en dos partes: 8,370 millones de euros para defensa y 1,450 millones de asistencia macrofinanciera, que sirve para cubrir gastos del presupuesto, según la Comisión, European Pravda y UNN.

## En qué se gastará

[HECHO] La parte militar incluye la compra de misiles PAC-3, de fabricación estadounidense, para los sistemas antiaéreos Patriot, según la Comisión y European Pravda. El grueso de las compras de defensa se hará a empresas ucranianas.

[DECLARACIÓN: Ursula von der Leyen, presidenta de la Comisión Europea] Señaló que con este pago la UE está más cerca de desembolsar los 45,000 millones de euros previstos para 2026, según la Comisión. MarketScreener también recogió su anuncio de la transferencia.

## Lo que falta

[HECHO] La Comisión propuso en noviembre un préstamo adicional de hasta 45,000 millones de euros para 2027, pero los líderes de la UE aplazaron la decisión en su cumbre de diciembre, según la propia Comisión, Time News y Canada News Media. European Pravda señala que el tema volverá a la mesa en enero.

## Qué sigue

[ANÁLISIS] El desembolso le da a Kiev liquidez para el arranque del año, cuando el gasto en defensa aérea aumenta por los ataques contra ciudades e infraestructura. La incógnita ya no es 2026, sino 2027: si los líderes europeos no aprueban el préstamo adicional, Ucrania tendría que planear compras militares de largo plazo sin financiamiento asegurado. También muestra un límite de la autonomía europea, pues parte de ese dinero termina en misiles estadounidenses.`,
    context: "El préstamo de apoyo a Ucrania suma 90,000 millones de euros, de los que 45,000 millones estaban previstos para 2026, y combina gasto militar con ayuda presupuestaria.",
    whyItMatters: "La UE es un sostén financiero central de Ucrania, y este dinero determina cuánta defensa aérea puede comprar.",
    consequences: "La discusión se traslada a la cumbre de enero, donde podría discutirse el préstamo adicional para 2027.",
    mexicoImpact: "No hay un efecto directo; importa como señal de que la guerra y sus costos sobre energía y alimentos podrían prolongarse en 2027.",
    mapEvent: { lat: 50.8437, lng: 4.3827, kind: "evento", label: "Comisión Europea, Bruselas" },
    sources: [
      src("Comisión Europea — Commission disburses nearly €10 billion to Ukraine under the €90 billion Ukraine Support Loan", "https://defence-industry-space.ec.europa.eu/commission-disburses-nearly-eur10-billion-ukraine-under-eur90-billion-ukraine-support-loan-2026-12-22_en"),
      src("European Pravda — EU disburses nearly €10bn to Ukraine, with over €8bn for weapons and Patriot missiles", "https://www.eurointegration.com.ua/eng/news/2026/12/22/7252665"),
      src("UNN — Ukraine has received all the money from the EU under the Ukraine Support Loan for this year", "https://unn.ua/en/news/ukraine-has-received-all-the-money-from-the-eu-under-the-ukraine-support-loan-for-this-year-where-the-nearly-euro10-billion-will-go"),
      src("Comisión Europea — Commission proposes €45 billion in additional financial support for Ukraine in 2027", "https://enlargement.ec.europa.eu/news/commission-proposes-eur45-billion-additional-financial-support-ukraine-2027-2026-11-18_en"),
      src("Time News — EU Leaders Approve Ukraine Talks Clusters, Defer €45 Billion Loan", "https://time.news/eu-leaders-approve-ukraine-talks-clusters-defer-e45-billion-loan/"),
      src("Canada News Media — EU leaders again leave Ukraine's €45B 2027 funding undecided", "https://canadanewsmedia.ca/eu-leaders-again-leave-ukraines-e45b-2027-funding-undecided/"),
      src("MarketScreener — EU transfers nearly EUR10 billion to Ukraine", "https://www.marketscreener.com/news/eu-transfers-nearly-eur10-billion-to-ukraine-ce7850d3d189f320"),
    ],
    authorName: DESK, authorRole: "Europa",
  },
  {
    at: "2026-12-22T12:55:00Z", slug: "serbia-detienen-alcalde-belgrado-sapic-ex-primer-ministro-vucevic-corrupcion", kind: "noticia",
    title: "Serbia detiene al alcalde de Belgrado un día después de arrestar al ex primer ministro Vučević",
    subtitle: "Las fiscalías investigan bienes no declarados en un caso y una compra de terrenos en Novi Sad en el otro; Aleksandar Vučić habla de persecución política.",
    category: "europa", regions: ["europa"], countries: ["SRB"], tags: ["Serbia", "Miloš Vučević", "Aleksandar Šapić", "corrupción", "Aleksandar Vučić"],
    summary: [
      "El alcalde de Belgrado, Aleksandar Šapić, fue detenido el martes por presuntos bienes no declarados.",
      "El lunes fueron arrestados el ex primer ministro Miloš Vučević y otras ocho personas.",
      "Vučić, ex presidente y líder del partido SNS, califica los casos como persecución política.",
    ],
    body: `[HECHO] El alcalde de Belgrado, Aleksandar Šapić, fue detenido el martes 22 de diciembre bajo la sospecha de no haber declarado todos sus bienes e ingresos ante la agencia anticorrupción, según la fiscalía citada por Euronews, Balkan Insight y la agencia búlgara BTA.

[HECHO] La detención ocurrió un día después del arresto del ex primer ministro Miloš Vučević y de otras ocho personas, según Euronews y ABC News. Ambos políticos pertenecen al Partido Progresista Serbio (SNS), que perdió el poder este año.

## El caso Vučević

[HECHO] La fiscalía de Novi Sad investiga una compra de terrenos hecha cuando Vučević era alcalde de esa ciudad. El suelo estaba destinado a una carretera que nunca se construyó y la operación habría beneficiado a una empresa privada con unos 38 millones de dinares, cerca de 322,000 euros, según Euronews y ABC News.

[DECLARACIÓN: Aleksandar Vučić, ex presidente de Serbia] Calificó el arresto de «persecución política» y sostuvo que Vučević no cometió delitos, según Euronews y UNN.

[HECHO] Se trata de sospechas en etapa de investigación. Las personas detenidas conservan la presunción de inocencia.

## El contexto

[HECHO] Vučević dejó el cargo de primer ministro en enero de 2025 en medio de las protestas por el derrumbe de la marquesina de la estación de trenes de Novi Sad, según Euronews y otros medios internacionales.

## Qué sigue

[ANÁLISIS] Dos detenciones de alto nivel en 48 horas indican que las nuevas autoridades quieren mostrar resultados pronto. El reto es que los expedientes se sostengan en tribunales: si se perciben como revancha, reforzarán el relato de Vučić; si avanzan con pruebas, marcarán un cambio en un país donde los políticos poderosos rara vez enfrentaban a la justicia.`,
    context: "El SNS gobernó Serbia durante más de una década; la tragedia de Novi Sad, en noviembre de 2024, detonó un movimiento de protesta encabezado por estudiantes.",
    whyItMatters: "Es una prueba para la justicia serbia y para la aspiración del país de entrar a la Unión Europea.",
    consequences: "Podría haber más detenciones de exfuncionarios y mayor polarización política.",
    mexicoImpact: "Sin efecto directo, pero ofrece un punto de comparación para el debate mexicano sobre cómo investigar a exfuncionarios sin que parezca revancha.",
    mapEvent: { lat: 44.8125, lng: 20.4612, kind: "evento", label: "Belgrado, Serbia" },
    sources: [
      src("Euronews — Belgrade mayor Aleksandar Šapić detained over undeclared assets, prosecutors say", "https://www.euronews.com/2026/12/22/belgrade-mayor-aleksandar-sapic-detained-over-undeclared-assets-prosecutors-say"),
      src("Balkan Insight — Serbian Capital's Mayor Detained Over Undeclared Assets", "https://balkaninsight.com/2026/12/22/serbian-capitals-mayor-detained-over-undeclared-assets/bi/"),
      src("BTA — Belgrade Mayor Aleksandar Sapic Arrested over Undeclared Income and Assets", "https://bta.bg/en/news/balkans/1272280-belgrade-mayor-aleksandar-sapic-arrested-over-undeclared-income-and-assets"),
      src("Euronews — Serbia's former PM Miloš Vučević arrested for alleged corruption", "https://www.euronews.com/2026/12/21/serbias-former-pm-milos-vucevic-arrested-for-alleged-corruption-officials-say"),
      src("ABC News — Former Serbian prime minister and others arrested for alleged corruption", "https://abcnews.com/International/wireStory/former-serbian-prime-minister-arrested-alleged-corruption-139085245"),
      src("UNN — Former Prime Minister Miloš Vučević arrested in Serbia", "https://unn.ua/en/news/former-prime-minister-milos-vucevic-arrested-in-serbia-what-is-he-suspected-of"),
    ],
    authorName: DESK, authorRole: "Europa",
  },
  {
    at: "2026-12-22T12:55:00Z", eventDate: "2026-12-21T18:00:00Z", slug: "jalisco-escritor-sergio-jesus-rodriguez-proceso-novela-apologia-delito", kind: "noticia",
    title: "Procesan en Jalisco a un escritor por una novela que, según la Fiscalía, inspiró un asesinato",
    subtitle: "Sergio Jesús Rodríguez publicó «Expediente Is 34:14» en 2013; escritores y juristas advierten riesgos para la libertad de expresión.",
    category: "mexico", regions: ["mexico"], countries: ["MEX"], tags: ["Jalisco", "libertad de expresión", "Fiscalía de Jalisco", "literatura", "Zapopan"],
    summary: [
      "La Fiscalía de Jalisco detuvo al escritor Sergio Jesús Rodríguez Méndez, autor de una novela de vampiros de 2013.",
      "Fue vinculado a proceso por provocación o apología de un delito.",
      "El caso abrió un debate sobre si una obra de ficción puede generar responsabilidad penal.",
    ],
    body: `[HECHO] El escritor Sergio Jesús Rodríguez Méndez, de 59 años, fue detenido en Guadalajara y vinculado a proceso por provocación o apología de un delito, según La Jornada, El Universal, Aristegui Noticias e Infobae. La detención ocurrió el 18 de diciembre y se dio a conocer esta semana.

[HECHO] El origen es su novela «Expediente Is 34:14», una historia de vampiros publicada en 2013, según La Jornada y El Universal.

## La acusación

[HECHO] La Fiscalía de Jalisco sostiene que la obra inspiró a un hombre que asesinó a una joven nutrióloga en Zapopan en septiembre de 2025, según Reforma, La Jornada e Infobae. Es la hipótesis de la autoridad, no un hecho probado, y el escritor conserva la presunción de inocencia.

[EN DESARROLLO] En los reportes consultados, la Fiscalía no detalla qué pasajes habría imitado el agresor ni cómo estableció el vínculo entre la lectura y el crimen. Tampoco queda claro qué medida cautelar enfrenta el autor.

## Las críticas

[HECHO] La detención fue cuestionada por escritores y juristas, que ven un riesgo para la libertad de expresión, según Aristegui Noticias y La Jornada. Entre los críticos está el novelista Antonio Ortuño, según La Jornada.

## Qué sigue

[ANÁLISIS] El punto jurídico es estrecho pero de gran alcance. La apología castiga, en principio, a quien incita o elogia un delito; retratar un crimen en una ficción es otra cosa. Si se aceptara que un autor responde por lo que un lector haga más de una década después, el criterio podría alcanzar novelas, películas, series y canciones. Es previsible que la defensa lleve el caso a tribunales federales. El debate, sin embargo, no debe hacer olvidar lo central: una mujer fue asesinada, y su familia merece una investigación sólida sobre quien lo cometió.`,
    context: "La apología del delito es una figura penal poco usada en México y suele chocar con la protección constitucional de la libre expresión.",
    whyItMatters: "Puede sentar un precedente sobre los límites penales a la creación artística.",
    consequences: "Se esperan recursos legales de la defensa y pronunciamientos del gremio literario.",
    mexicoImpact: "Toca de lleno la libertad de expresión en el país y la forma en que las fiscalías investigan los asesinatos de mujeres.",
    mapEvent: { lat: 20.6736, lng: -103.344, kind: "evento", label: "Guadalajara, Jalisco" },
    sources: [
      src("La Jornada — Autoridades de Jalisco acusan a escritor de «provocar» con su novela un asesinato", "https://www.jornada.com.mx/noticia/2026/12/21/cultura/autoridades-de-jalisco-acusan-a-escritor-de-provocar-con-su-novela-el-asesinato-de-daniela-julieth"),
      src("El Universal — Por apología del delito en novela de vampiros aprehenden a escritor en Guadalajara", "https://www.eluniversal.com.mx/cultura/vinculan-a-proceso-a-escritor-por-novela-de-vampiros-fiscalia-la-relaciona-con-feminicidio-en-zapopan/"),
      src("Aristegui Noticias — Procesan a escritor en Jalisco por presunta influencia de su novela en un feminicidio", "https://aristeguinoticias.com/2212/mexico/procesan-a-escritor-en-jalisco-por-presunta-influencia-de-su-novela-en-un-feminicidio/"),
      src("Reforma — Procesan a escritor por novela que habría inspirado crimen", "https://reforma.com/procesan-a-escritor-por-novela-que-habria-inspirado-crimen/ar3337052"),
      src("Infobae — Sergio Jesús Rodríguez: quién es el escritor que fue detenido por la Fiscalía de Jalisco", "https://www.infobae.com/mexico/2026/12/22/sergio-jesus-rodriguez-quien-es-el-escritor-que-fue-detenido-por-la-fiscalia-de-jalisco/"),
    ],
    developing: true, authorName: DESK, authorRole: "México",
  },
  {
    at: "2026-12-22T12:55:00Z", slug: "oro-baja-3600-dolares-bolsas-asia-chips-petroleo-22-diciembre", kind: "noticia",
    title: "El oro cae por debajo de 3,600 dólares y las bolsas de Asia ceden por el veto a los chips",
    subtitle: "El Kospi surcoreano perdió 2.2% y el Nikkei 0.7%; el Brent se mantiene cerca de 90 dólares, a la espera del dato de inflación PCE en EE. UU.",
    category: "metales-preciosos", regions: ["china-asia-pacifico", "estados-unidos-canada"], countries: ["JPN", "KOR", "USA"], tags: ["oro", "Nikkei", "Kospi", "chips", "Brent", "bonos del Tesoro"],
    summary: [
      "El oro spot llegó a cotizar por debajo de 3,600 dólares por onza la mañana del martes, cerca de su nivel más bajo en tres semanas.",
      "El Kospi cerró con una baja de 2.21% y el Nikkei de 0.69%, arrastrados por los fabricantes de chips.",
      "El bono del Tesoro a 10 años rinde más de 5%.",
    ],
    body: `[HECHO] El oro spot cayó el martes 22 de diciembre por debajo de los 3,600 dólares por onza: Finway lo ubicó en 3,596 y Metalcharts en 3,586 dólares, con bajas de entre 0.6% y 0.9%. Otros reportes de primera hora aún lo situaban por encima de 3,610, así que la cifra depende de la hora de consulta.

[HECHO] El metal ya había bajado el lunes hasta la zona de 3,612 dólares, su nivel más bajo desde el 2 de diciembre, según Investor Ideas. Finway también lo describe cerca de un mínimo de tres semanas.

## Por qué baja

[HECHO] Pesan el dólar fuerte y los rendimientos altos: el bono del Tesoro estadounidense a 10 años paga poco más de 5%, según CNBC e Investor Ideas.

## Las bolsas de Asia

[HECHO] El Nikkei 225 de Tokio cerró con una baja de 0.69%, en 61,013.60 puntos, y el Kospi de Seúl perdió 2.21%, según Yahoo Finance e Investing.com. Cayeron sobre todo los fabricantes de chips, como SK Hynix.

[HECHO] El detonante fue la aprobación en el Congreso de Estados Unidos de una ley que endurece los controles a la exportación de chips avanzados, según Business Standard e Investing.com. Argus Global 360 informó de esa votación el lunes.

## Petróleo

[HECHO] El Brent se movía el martes temprano entre 90.3 y 90.7 dólares por barril y el WTI entre 81.4 y 81.7, según The Express Tribune y Aktiencheck. El aumento de las exportaciones saudíes de octubre, las mayores desde febrero, compensa los ataques a buques en la región.

## Qué sigue

[ANÁLISIS] El dato clave de la semana es la inflación PCE de noviembre en Estados Unidos, prevista para el miércoles. Un número alto reforzaría las apuestas de más alzas de la Reserva Federal y mantendría la presión sobre el oro; uno bajo le daría un respiro. Con poca liquidez por las fiestas, los movimientos pueden exagerarse en ambos sentidos.

${INVEST}`,
    context: "La Reserva Federal elevó su tasa el 9 de diciembre al rango de 4.00% a 4.25%. El oro no paga intereses, por lo que suele sufrir cuando suben los rendimientos.",
    whyItMatters: "Que el bono a 10 años supere 5% encarece el crédito en todo el mundo y resta atractivo a los activos de refugio.",
    consequences: "La sesión del miércoles, con el dato PCE, puede definir el cierre de año de metales y bolsas.",
    mexicoImpact: "Rendimientos altos en EE. UU. presionan al peso y a las tasas mexicanas; la baja del oro afecta a la minería y a quienes ahorran en el metal.",
    heroImage: photo("oro2", "Lingote de oro de 400 onzas troy. Foto de referencia, no corresponde a la jornada descrita."),
    sources: [
      src("Finway — Gold falls below $3,600 as dollar strengthens and Fed expectations weigh", "https://finway.com.ua/en/gold-falls-below-3600-dollar/"),
      src("Metalcharts — Gold Price Today", "https://metalcharts.org/gold-price"),
      src("Investor Ideas — Daily Gold Trading Report, December 22, 2026", "https://www.investorideas.com/news/2026/mining/12222-daily-gold-trading-report-tuesday-december-22-2026.asp"),
      src("CNBC — Stock market today: live updates", "https://www.cnbc.com/2026/12/21/stock-market-today-live-updates.html"),
      src("Yahoo Finance — Asian stocks take a pause as global rebound runs out of steam", "https://finance.yahoo.com/markets/world-indices/articles/asian-stocks-pause-global-rebound-072122670.html"),
      src("Investing.com — Asian stocks fall as chipmakers retreat after U.S. export-control vote", "https://za.investing.com/news/stock-market-news/asian-stocks-fall-as-chipmakers-retreat-after-us-exportcontrol-vote-4639811"),
      src("Business Standard — Asian shares drift as US chip curbs revive concerns over AI trade", "https://www.business-standard.com/markets/news/asian-shares-drift-as-us-chip-curbs-revive-concerns-over-ai-trade-126122200074_1.html"),
      src("The Express Tribune — Oil prices little changed as rising supply in Middle East offsets shipping risks", "https://tribune.com.pk/story/2646842/oil-prices-little-changed-as-rising-supply-in-middle-east-offsets-shipping-risks"),
      src("Aktiencheck — Oil Price: Saudi Exports at Eight-Month High, US Reserve at Record Low", "https://aktiencheck.de/en/artikel/oelpreis-brent-90-dollar-saudi-exporte-us-reserve-rekordtief-22-12-2026"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
];

export default day;
