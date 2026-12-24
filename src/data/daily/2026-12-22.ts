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
      "El 23 de diciembre, la propia Fiscalía pidió a un juez cerrar el proceso; falta la resolución.",
    ],
    body: `[HECHO] El escritor Sergio Jesús Rodríguez Méndez, de 59 años, fue detenido en Guadalajara y vinculado a proceso por provocación o apología de un delito, según La Jornada, El Universal, Aristegui Noticias e Infobae. La detención ocurrió el 18 de diciembre y se dio a conocer esta semana.

[HECHO] El origen es su novela «Expediente Is 34:14», una historia de vampiros publicada en 2013, según La Jornada y El Universal.

## La acusación

[HECHO] La Fiscalía de Jalisco sostiene que la obra inspiró a un hombre que asesinó a una joven nutrióloga en Zapopan en septiembre de 2025, según Reforma, La Jornada e Infobae. Es la hipótesis de la autoridad, no un hecho probado, y el escritor conserva la presunción de inocencia.

[EN DESARROLLO] En los reportes consultados, la Fiscalía no detalla qué pasajes habría imitado el agresor ni cómo estableció el vínculo entre la lectura y el crimen.

## Sigue su proceso en libertad (actualización del martes 22, tarde)

[HECHO] Rodríguez enfrenta el proceso en libertad, con medidas cautelares, según La Jornada, Diario de Yucatán y SDP Noticias. Incluyen límites a la difusión: el portal de José Cárdenas habla de material relacionado con la investigación y La Jornada, de la propia novela.

[DECLARACIÓN: Claudia Sheinbaum, presidenta de México] Pidió a la Fiscalía de Jalisco explicar qué pruebas tiene y defendió la libertad de expresión, según El Financiero, Forbes México y Excélsior.

[HECHO] El gobernador de Jalisco, Pablo Lemus, también cuestionó el proceso y pidió información a la Fiscalía, según Publimetro, El Universal y Radio Fórmula.

## La Fiscalía da marcha atrás (actualización del miércoles 23)

[HECHO] La Fiscalía de Jalisco pidió a un juez de control el sobreseimiento del proceso, es decir, darlo por terminado, según Expansión Política, Excélsior y Latinus. También anunció que devolverá los ejemplares de la novela que había asegurado, según Latinus y El Imparcial.

[HECHO] La dependencia basa su petición en una resolución de la Suprema Corte, la acción de inconstitucionalidad 48/2026, según Debate y El Heraldo de México. La solicitud no cierra la investigación por el asesinato.

[EN DESARROLLO] El proceso no ha concluido: falta que el juez resuelva la petición.

## Las críticas

[HECHO] La detención fue cuestionada por escritores y juristas, que ven un riesgo para la libertad de expresión, según Aristegui Noticias y La Jornada. Entre los críticos está el novelista Antonio Ortuño, según La Jornada.

## Qué sigue

[ANÁLISIS] El punto jurídico es estrecho pero de gran alcance. La apología castiga, en principio, a quien incita o elogia un delito; retratar un crimen en una ficción es otra cosa. Si se aceptara que un autor responde por lo que un lector haga más de una década después, el criterio podría alcanzar novelas, películas, series y canciones. La petición de cerrar el caso reduce ese riesgo, pero no lo elimina hasta que el juez decida. El debate, sin embargo, no debe hacer olvidar lo central: una mujer fue asesinada, y su familia merece una investigación sólida sobre quien lo cometió.`,
    context: "La apología del delito es una figura penal poco usada en México y suele chocar con la protección constitucional de la libre expresión.",
    whyItMatters: "Puede sentar un precedente sobre los límites penales a la creación artística.",
    consequences: "Si el juez acepta el sobreseimiento, terminará el proceso contra el autor; la investigación por el asesinato continúa.",
    mexicoImpact: "Toca de lleno la libertad de expresión en el país y la forma en que las fiscalías investigan los asesinatos de mujeres.",
    mapEvent: { lat: 20.6736, lng: -103.344, kind: "evento", label: "Guadalajara, Jalisco" },
    sources: [
      src("Expansión Política — Fiscalía de Jalisco pide cerrar proceso contra Sergio Jesús Rodríguez", "https://politica.expansion.mx/mexico/2026/12/23/fiscalia-jalisco-sobreseimiento-proceso-contra-escritor"),
      src("Excélsior — Fiscalía de Jalisco pide cerrar proceso contra el escritor", "https://www.excelsior.com.mx/nacional/fiscalia-jalisco-pide-cerrar-proceso-contra-escritor-sergio-jesus-rodriguez-mendez"),
      src("Latinus — Fiscalía de Jalisco pide a un juez sobreseer el proceso penal contra escritor", "https://latinus.us/mexico/2026/12/23/fiscalia-de-jalisco-pide-a-un-juez-sobreseer-el-proceso-penal-contra-escritor-por-apologia-del-delito-devolveran-libros-incautados-186131.html"),
      src("El Imparcial — Fiscalía de Jalisco solicita cerrar el proceso penal y devolverá los libros asegurados", "https://www.elimparcial.com/mexico/2026/12/23/fiscalia-de-jalisco-solicita-cerrar-el-proceso-penal-contra-el-escritor-sergio-jesus-rodriguez-acusado-de-inspirar-un-feminicidio-con-su-novela-y-anuncia-que-devolvera-los-libros-asegurados/"),
      src("Debate — Da un giro el caso del escritor Sergio Jesús Rodríguez", "https://www.debate.com.mx/guadalajara/da-un-giro-el-caso-del-escritor-sergio-jesus-rodriguez-fiscalia-pide-sobreseerlo-20261223-0078.html"),
      src("El Heraldo de México — Fiscalía de Jalisco solicita sobreseimiento del proceso penal contra escritor", "https://heraldodemexico.com.mx/nacional/2026/12/23/fiscalia-de-jalisco-solicita-sobreseimiento-del-proceso-penal-contra-escritor-2937237.html"),
      src("La Jornada — Autoridades de Jalisco acusan a escritor de «provocar» con su novela un asesinato", "https://www.jornada.com.mx/noticia/2026/12/21/cultura/autoridades-de-jalisco-acusan-a-escritor-de-provocar-con-su-novela-el-asesinato-de-daniela-julieth"),
      src("El Universal — Por apología del delito en novela de vampiros aprehenden a escritor en Guadalajara", "https://www.eluniversal.com.mx/cultura/vinculan-a-proceso-a-escritor-por-novela-de-vampiros-fiscalia-la-relaciona-con-feminicidio-en-zapopan/"),
      src("Aristegui Noticias — Procesan a escritor en Jalisco por presunta influencia de su novela en un feminicidio", "https://aristeguinoticias.com/2212/mexico/procesan-a-escritor-en-jalisco-por-presunta-influencia-de-su-novela-en-un-feminicidio/"),
      src("Reforma — Procesan a escritor por novela que habría inspirado crimen", "https://reforma.com/procesan-a-escritor-por-novela-que-habria-inspirado-crimen/ar3337052"),
      src("Infobae — Sergio Jesús Rodríguez: quién es el escritor que fue detenido por la Fiscalía de Jalisco", "https://www.infobae.com/mexico/2026/12/22/sergio-jesus-rodriguez-quien-es-el-escritor-que-fue-detenido-por-la-fiscalia-de-jalisco/"),
      src("La Jornada — Escritor acusado de «apología del delito» enfrenta proceso en libertad: Fiscalía", "https://www.jornada.com.mx/noticia/2026/12/22/cultura/sergio-rodriguez-escritor-acusado-de-apologia-del-delito-en-jalisco-enfrenta-proceso-en-libertad-fiscalia"),
      src("Diario de Yucatán — Sergio Jesús enfrenta proceso en libertad", "https://www.yucatan.com.mx/imagen/2026/12/22/sergio-jesus-rodriguez-mendez-enfrenta-proceso-en-libertad-tras-ser-vinculado-a-proceso-quien-es-el-escritor-acusado-de-inspirar-un-feminicidio.html"),
      src("SDP Noticias — Obtiene libertad condicional tras caso por su novela", "https://www.sdpnoticias.com/mexico/sergio-jesus-rodriguez-obtiene-libertad-condicional-tras-caso-por-su-novela/"),
      src("José Cárdenas — Escritor Sergio Jesús Rodríguez seguirá su proceso en libertad", "https://josecardenas.com/2026/12/escritor-sergio-jesus-rodriguez-seguira-su-proceso-en-libertad/"),
      src("El Financiero — Sheinbaum cuestiona detención de autor de novela de vampiros", "https://www.elfinanciero.com.mx/nacional/2026/12/22/sheinbaum-cuestiona-detencion-de-escritor-sergio-jesus-rodriguez/"),
      src("Forbes México — Sheinbaum exige pruebas tras detención del escritor", "https://forbes.com.mx/sheinbaum-exige-pruebas-tras-detencion-del-escritor-sergio-jesus-rodriguez/"),
      src("Excélsior — Sheinbaum pide a Fiscalía de Jalisco explicar detención de escritor", "https://excelsior.com.mx/nacional/sheinbaum-pide-explicar-detencion-escritor-sergio-jesus-rodriguez-jalisco"),
      src("Radio Fórmula — Sheinbaum y Lemus piden explicar detención de escritor", "https://www.radioformula.com.mx/politica/sheinbaum-y-lemus-piden-explicar-detencion-de-escritor-acusado-de-apologia-del-delito-por-escribir-una-novela-20261222-0012.html"),
      src("Publimetro — Lemus y Máynez rechazan proceso contra escritor", "https://www.publimetro.com.mx/jalisco/2026/12/22/lemus-y-maynez-rechazan-proceso-contra-escritor-sergio-jesus-rodriguez-en-jalisco/"),
      src("El Universal — «Escribir no es asesinar»: gremio cultural rechaza detención", "https://www.eluniversal.com.mx/cultura/escribir-no-es-asesinar-gremio-cultural-rechaza-detencion-de-sergio-jesus-rodriguez/"),
    ],
    updatedAt: "2026-12-24T02:05:00Z", developing: true, authorName: DESK, authorRole: "México",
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
  {
    at: "2026-12-22T19:55:00Z", slug: "sheinbaum-indignante-muerte-ricardo-rojas-morales-custodia-ice-tennessee", kind: "noticia", featured: true,
    title: "Sheinbaum llama «muy indignante» la muerte de un mexicano bajo custodia del ICE en Tennessee",
    subtitle: "Ricardo Rojas Morales, de 37 años, murió cuatro días después de ser detenido; México envió una nota diplomática y pide una investigación completa.",
    category: "mexico", regions: ["mexico", "estados-unidos-canada"], countries: ["MEX", "USA"], tags: ["ICE", "migración", "Claudia Sheinbaum", "SRE", "Tennessee", "Ricardo Rojas Morales"],
    summary: [
      "Ricardo Rojas Morales murió el 18 de diciembre en un hospital de Knoxville, bajo custodia migratoria.",
      "El ICE menciona de forma preliminar una hemorragia cerebral; la causa oficial está pendiente.",
      "El gobierno mexicano cuenta 19 connacionales muertos bajo custodia o en operativos del ICE.",
    ],
    body: `[HECHO] Ricardo Rojas Morales, mexicano de 37 años, murió el viernes 18 de diciembre en el Centro Médico de la Universidad de Tennessee, en Knoxville, mientras estaba bajo custodia del Servicio de Inmigración y Control de Aduanas (ICE), según un comunicado de la propia agencia, UPI e Infobae.

[DECLARACIÓN: Claudia Sheinbaum, presidenta de México] Calificó el caso de «muy indignante» en su conferencia del martes 22 de diciembre y lo consideró una violación de derechos humanos, según La Jornada, El Universal y El Comercio.

## Cómo ocurrió

[HECHO] Rojas Morales había sido detenido el 14 de diciembre, según el ICE y El Imparcial. La agencia afirma que el día 17 el personal médico de la cárcel del condado de Knox reportó una aparente convulsión y que por eso fue llevado al hospital; WBIR, medio local, también informa que enfermó en esa cárcel.

[EN DESARROLLO] El ICE señala como causa preliminar una hemorragia intracerebral hipertensiva, dato que recoge Radio Fórmula. La causa oficial depende de exámenes médicos aún no concluidos, y no hay una versión independiente sobre la atención que recibió.

## La respuesta de México

[HECHO] La Secretaría de Relaciones Exteriores envió una nota diplomática a la embajada de Estados Unidos y, mediante el consulado en Atlanta, pidió los reportes médicos y una investigación inmediata, exhaustiva y transparente, según Infobae y Excélsior.

[HECHO] Con este caso, el gobierno mexicano cuenta 19 connacionales fallecidos en hechos relacionados con el ICE, según El Imparcial y El Vigía. La cifra reúne muertes bajo custodia y durante operativos.

## Qué sigue

[ANÁLISIS] Hay dos preguntas separadas que conviene no mezclar: de qué murió y si recibió atención a tiempo. La primera la responderá el examen médico; la segunda exige los registros de la cárcel, que México ya solicitó. Las notas diplomáticas dejan constancia, pero no obligan a Washington a entregar resultados. La presión efectiva dependerá de lo que hagan las autoridades de Tennessee y la familia, si decide litigar.`,
    context: "El ICE utiliza cárceles de condado, además de centros propios, para retener a personas detenidas por motivos migratorios.",
    whyItMatters: "Pone a prueba la capacidad de México para proteger a sus ciudadanos detenidos en Estados Unidos.",
    consequences: "Podrían venir más gestiones diplomáticas y acciones legales, además de nuevos roces en una relación ya tensa por el comercio.",
    mexicoImpact: "Afecta de manera directa a las familias mexicanas con parientes en Estados Unidos y a la red consular.",
    mapEvent: { lat: 35.9606, lng: -83.9207, kind: "evento", label: "Knoxville, Tennessee" },
    sources: [
      src("ICE — Comunicado sobre la muerte en Tennessee", "https://www.ice.gov/news/releases/illegal-alien-mexico-passes-away-tennessee", "oficial"),
      src("La Jornada — \"Indignante\", Sheinbaum sobre la muerte de otro mexicano bajo custodia del ICE", "https://www.jornada.com.mx/noticia/2026/12/22/politica/indignante-califica-sheinbaum-la-muerte-de-otro-mexicano-bajo-custodia-del-ice"),
      src("El Universal — Sheinbaum condena muerte de mexicano Ricardo Rojas bajo custodia del ICE", "https://www.eluniversal.com.mx/nacion/sheinbaum-condena-muerte-de-mexicano-bajo-custodia-del-ice-levantamos-la-voz-por-la-defensa-de-nuestros-paisanos-dice/"),
      src("El Comercio — Sheinbaum considera \"violación de derechos humanos\" muerte de mexicano", "https://elcomercio.pe/mundo/mexico/claudia-sheinbaum-considera-violacion-de-derechos-humanos-muerte-de-mexicano-custodiado-por-el-ice-en-estados-unidos-ricardo-rojas-morales-mexico-ultimas-noticia"),
      src("UPI — Mexican immigrant dies in ICE custody; Mexico demands answers", "https://www.upi.com/Top_News/US/2026/12/21/latam-Mexican-national-dies-ICE-custody/1151797909887"),
      src("WBIR — TBI investigating death of Mexican man who fell ill while in Knox County jail", "https://www.wbir.com/article/news/crime/tbi-investigating-death-of-mexican-man-who-fell-ill-while-in-knox-county-jail/51-1bb35b91-0000-4a4a-ae50-c1c5f6f1342e"),
      src("Infobae — SRE lamenta y exige una investigación por la muerte de Ricardo Rojas Morales", "https://www.infobae.com/mexico/2026/12/22/sre-lamenta-y-exige-una-investigacion-por-la-muerte-del-mexicano-ricardo-rojas-morales-bajo-custodia-de-ice/"),
      src("Excélsior — SRE exige investigar muerte de mexicano bajo custodia del ICE", "https://www.excelsior.com.mx/nacional/sre-exige-investigar-muerte-mexicano-ricardo-rojas-morales-bajo-custodia-ice"),
      src("Radio Fórmula — Muere mexicano bajo custodia de ICE por hemorragia cerebral; SRE exige aclarar", "https://www.radioformula.com.mx/nacional/muere-mexicano-bajo-custodia-de-ice-por-hemorragia-cerebral-sre-exige-aclarar-las-circunstancias-20261221-0080.html"),
      src("El Imparcial — Ricardo Rojas-Morales fue detenido por ICE en Tennessee y murió cuatro días después", "https://elimparcial.com/mexico/2026/12/22/ricardo-rojas-morales-fue-detenido-por-ice-en-tennessee-y-murio-cuatro-dias-despues-mexico-exige-investigar-un-caso-que-eleva-a-19-los-mexicanos-fallecidos-en-hechos-relacionados-con-la-agencia"),
      src("El Vigía — México exige investigar muerte bajo custodia del ICE; suman 19 casos", "https://elvigia.com.mx/2026/12/22/mexico-exige-investigar-muerte-de-ricardo-rojas-morales-bajo-custodia-del-ice-suman-19-casos/"),
    ],
    developing: true, authorName: DESK, authorRole: "México",
  },
  {
    at: "2026-12-22T19:55:00Z", slug: "sheinbaum-sin-fecha-acuerdo-comercial-eu-rechaza-sobrecapacidad-constitucion", kind: "noticia",
    title: "Sheinbaum no pone fecha al acuerdo comercial con EE. UU. y dice que pide temas fuera de la Constitución",
    subtitle: "La presidenta rechazó que México tenga sobrecapacidad de producción, como concluyó la oficina comercial estadounidense el 11 de diciembre.",
    category: "comercio", regions: ["mexico", "estados-unidos-canada"], countries: ["MEX", "USA"], tags: ["T-MEC", "aranceles", "Claudia Sheinbaum", "USTR", "Sección 301", "sobrecapacidad"],
    summary: [
      "Sheinbaum reconoció que las pláticas con Washington no han sido sencillas y evitó dar un plazo.",
      "Afirmó que en la negociación se piden temas que no caben en la Constitución ni en las leyes mexicanas.",
      "Negó que el país tenga sobrecapacidad industrial, acusación que sostiene la USTR.",
    ],
    body: `[HECHO] La presidenta Claudia Sheinbaum evitó el martes 22 de diciembre fijar una fecha para cerrar el acuerdo comercial con Estados Unidos y admitió que las negociaciones no han sido sencillas, según Infobae, Excélsior y La Silla Rota.

[DECLARACIÓN: Claudia Sheinbaum, presidenta de México] Dijo que en ocasiones Washington pide temas que no están dentro de la Constitución ni de las leyes mexicanas y con los que su gobierno no está de acuerdo, según La Silla Rota, Ángulo 7 y El Diario de Chihuahua.

[EN DESARROLLO] En los reportes consultados no se precisa cuáles son esas exigencias.

## La acusación de sobrecapacidad

[HECHO] El 11 de diciembre, la Oficina del Representante Comercial de Estados Unidos (USTR), que dirige Jamieson Greer, concluyó que México mantiene un exceso de capacidad manufacturera que afecta al comercio estadounidense, según Infobae y Mexico Business News. La conclusión se apoya en la Sección 301 de la ley comercial de ese país, que permite imponer aranceles.

[DECLARACIÓN: Claudia Sheinbaum, presidenta de México] Rechazó que exista tal sobrecapacidad, según Infobae y El Sureste.

## Lo que está en juego

[HECHO] El T-MEC sigue vigente aunque Estados Unidos no aceptó prorrogarlo en julio, según El Universal y Transporte.mx. La Secretaría de Economía sostiene que los aranceles propuestos bajo la Sección 301 no contemplan a los productos que cumplen las reglas del tratado, punto que también recoge Líder Empresarial.

## Qué sigue

[ANÁLISIS] El mensaje tiene dos destinatarios. Hacia Washington, marca un límite: hay concesiones que el Ejecutivo no puede firmar por sí solo. Hacia adentro, prepara a las empresas para que la incertidumbre siga en 2027. Sin saber qué pide exactamente Estados Unidos, es imposible medir qué tan lejos están las partes. La señal útil será si la USTR convierte su conclusión en tasas concretas o la usa solo como palanca.`,
    context: "La Sección 301 permite a Estados Unidos investigar prácticas comerciales que considera injustas y responder con aranceles.",
    whyItMatters: "Estados Unidos es el principal destino de las exportaciones mexicanas y la incertidumbre frena decisiones de inversión.",
    consequences: "Las conversaciones se extenderían a 2027, con los aranceles a autos y acero entre los temas abiertos.",
    mexicoImpact: "Afecta a la industria exportadora, al empleo manufacturero y al tipo de cambio.",
    heroImage: photo("ustr", "Edificio Winder, sede de la USTR en Washington. Foto de archivo."),
    sources: [
      src("Infobae — Sheinbaum evita poner fecha a acuerdo comercial con EEUU, niega sobrecapacidad", "https://infobae.com/mexico/2026/12/22/sheinbaum-evita-poner-fecha-a-acuerdo-comercial-con-eeuu-niega-sobrecapacidad-de-produccion-en-mexico-platicas-no-han-sido-sencillas"),
      src("Excélsior — Aún no hay fecha para concretar un acuerdo arancelario con Estados Unidos", "https://www.excelsior.com.mx/nacional/sheinbaum-sin-fecha-acuerdo-aranceles-estados-unidos-trump"),
      src("La Silla Rota — Sheinbaum: EU pone exigencias que rebasan la Constitución mexicana", "https://lasillarota.com/nacion/2026/12/22/sheinbaum-eu-pone-exigencias-que-rebasan-la-constitucion-mexicana-542754.html"),
      src("Ángulo 7 — EU pide en negociación comercial acciones fuera de la Constitución: Sheinbaum", "https://www.angulo7.com.mx/2026/nacional/eu-pide-en-negociacion-comercial-acciones-fuera-de-la-constitucion-sheinbaum/743199/"),
      src("El Diario de Chihuahua — Admite CSP exigencias de EU que rebasan leyes mexicanas", "https://www.eldiariodechihuahua.mx/nacional/2026/dec/22/admite-csp-exigencias-de-eu-que-rebasan-leyes-mexicanas-867671.html"),
      src("Mexico Business News — México rechaza acusaciones de sobrecapacidad de EE. UU.", "https://mexicobusiness.news/es/trade-and-investment/news/mexico-rechaza-acusaciones-de-sobrecapacidad-de-ee-uu"),
      src("El Sureste — Sheinbaum rechaza acusación de sobrecapacidad industrial y busca acuerdo", "https://www.elsureste.com.mx/sobrecapacidad-produccion-mexico-sheinbaum-rechaza-eu/"),
      src("Secretaría de Economía — Propuesta de aranceles de la Sección 301 no contempla a comercio que cumpla el T-MEC", "https://www.gob.mx/se/prensa/propuesta-de-aranceles-como-resultado-de-investigacion-de-la-seccion-301-no-contempla-a-comercio-que-cumpla-con-las-reglas-del-t-mec?state=published", "oficial"),
      src("Líder Empresarial — ¿México queda fuera de los nuevos aranceles de Estados Unidos?", "https://www.liderempresarial.com/mexico-queda-fuera-de-los-nuevos-aranceles-de-estados-unidos-esto-sabemos/"),
      src("El Universal — El T-MEC sin prórroga y la estrategia de agencia mexicana", "https://www.eluniversal.com.mx/opinion/articulista-invitado/el-t-mec-sin-prorroga-y-la-estrategia-de-agencia-mexicana/"),
      src("Transporte.mx — T-MEC: EU no lo renovó y sigue vigente hasta 2036", "https://transporte.mx/tmec-no-renovado-vigente-2036-ebrard-10-anos-arancel-efectivo-mexico-2-7-por-ciento/"),
    ],
    authorName: DESK, authorRole: "Comercio",
  },
  {
    at: "2026-12-22T19:55:00Z", slug: "china-amenaza-contramedidas-ley-chips-eu-nvidia-cae-nasdaq-22-diciembre", kind: "noticia",
    title: "China promete contramedidas por la ley de chips de EE. UU. y Nvidia arrastra al Nasdaq",
    subtitle: "Pekín no detalla qué hará; a media jornada, Nvidia perdía más de 4% y el Nasdaq cerca de 1.5%. La tregua comercial vence el 10 de enero.",
    category: "tecnologia", regions: ["china-asia-pacifico", "estados-unidos-canada"], countries: ["CHN", "USA"], tags: ["China", "chips", "Nvidia", "Marvell", "Nasdaq", "controles a la exportación"],
    summary: [
      "El Ministerio de Comercio chino advirtió que responderá si Estados Unidos sigue adelante con la ley.",
      "Las acciones de fabricantes de chips cayeron el martes, con Nvidia y Marvell entre las más golpeadas.",
      "La ley aprobada por el Congreso está en manos de Donald Trump.",
    ],
    body: `[HECHO] El Ministerio de Comercio de China advirtió el martes 22 de diciembre que tomará contramedidas si Estados Unidos sigue adelante con la ley que endurece los controles a la exportación de chips avanzados, según Quartz, The Daily Star y TRT World. No especificó cuáles serían.

[HECHO] El Congreso estadounidense terminó de aprobar el paquete el lunes, con 331 votos a favor y ninguno en contra en la Cámara de Representantes, según Infobae y Bloomberg Línea. Falta la decisión del presidente Donald Trump. Argus Global 360 explicó el contenido de la ley el lunes.

## El golpe en la bolsa

[HECHO] A media jornada del martes, el Nasdaq Composite bajaba alrededor de 1.5% y el S&P 500 cerca de 0.8%, según The Motley Fool y Quartz, este último con una caída del Nasdaq de 1.1% en una hora anterior. Son datos durante la sesión, no de cierre, y cambian según la hora de consulta.

[HECHO] Nvidia perdía entre 4% y 5%, según The Motley Fool e Infobae. Marvell fue otra de las más castigadas, según The Motley Fool y CNBC.

## El calendario

[HECHO] La disputa coincide con el fin próximo de la tregua comercial entre ambos países, que vence el 10 de enero, según Stock Analysis. Argus Global 360 informó el 18 de diciembre, con otras fuentes, sobre la negociación de su extensión.

## Qué sigue

[ANÁLISIS] Hay tres decisiones pendientes: la de Trump sobre la ley, la de Pekín sobre su respuesta y la de ambos sobre la tregua. Que China no haya anunciado medidas concretas sugiere que prefiere conservar margen para negociar. Su carta más fuerte son las tierras raras, insumo de buena parte de la industria electrónica y automotriz. El cierre de la sesión dirá si la caída fue una toma de ganancias tras cuatro alzas seguidas o algo más duradero.

${INVEST}`,
    context: "La ley busca impedir que los chips más avanzados para inteligencia artificial lleguen a China, directamente o por terceros países.",
    whyItMatters: "Las empresas de chips pesan mucho en los índices de EE. UU. y su acceso a China influye en la inversión en inteligencia artificial.",
    consequences: "Una represalia china podría encarecer componentes electrónicos y complicar la prórroga de la tregua.",
    mexicoImpact: "México ensambla electrónica, servidores y autos con insumos de ambos países; nuevas restricciones encarecerían esas cadenas.",
    heroImage: photo("nyse", "Piso de remates de la Bolsa de Nueva York. Foto de archivo, no corresponde a la jornada descrita."),
    sources: [
      src("Quartz — China threatens countermeasures after Congress passes AI chip export bill", "https://qz.com/china-countermeasures-ai-chip-export-bill-congress-122226"),
      src("The Daily Star — China threatens 'countermeasures' over new US chip restrictions", "https://www.thedailystar.net/business/news/china-threatens-countermeasures-over-new-us-chip-restrictions-4366891"),
      src("TRT World — China calls new US chip export restrictions 'egregious', vows countermeasures", "https://www.trtworld.com/article/8f04f4ae3728"),
      src("Stock Analysis — China threatens countermeasures as trade truce nears January 10 expiry", "https://stockanalysis.com/news/china-countermeasures-us-chip-export-bill"),
      src("The Motley Fool — Stock Market Midday, Dec. 22: Nvidia Drops 4%, Marvell Plunges 9%", "https://www.fool.com/coverage/stock-market-today/2026/12/22/stock-market-midday-dec-22-nvidia-drops-4-marvell-plunges-9-as-new-china-chip-restrictions-rattle-wall-street/"),
      src("Quartz — El Nasdaq cae un 1.1% mientras las acciones de chips bajan", "https://es.qz.com/nasdaq-chip-stocks-china-export-bill-122226"),
      src("Infobae — Wall Street cotiza a la baja por los chips: Nvidia cede tras la ley", "https://www.infobae.com/america/mundo/2026/12/22/wall-street-abrio-a-la-baja-por-los-chips-nvidia-cede-casi-5-tras-la-ley-que-endurece-la-venta-de-tecnologia-de-ia-a-china/"),
      src("Bloomberg Línea — S&P 500 cae arrastrado por Nvidia ante nuevos controles", "https://www.bloomberglinea.com/mercados/sp-500-cae-arrastrado-por-nvidia-ante-nuevos-controles-a-las-exportaciones-de-chips-a-china/"),
      src("CNBC — Stocks making the biggest moves Tuesday: Nvidia, Marvell, Cadence Design", "https://www.cnbc.com/2026/12/22/stocks-making-the-biggest-moves-premarket-tuesday-nvidia-amd-qualcomm-fmc-amrize.html"),
    ],
    authorName: DESK, authorRole: "Tecnología",
  },
  {
    at: "2026-12-22T19:55:00Z", slug: "huties-reivindican-ataques-uthmaniyah-aramco-riad-brent-sube-3-por-ciento", kind: "noticia", updatedAt: "2026-12-23T01:55:00Z",
    title: "Los hutíes dicen haber atacado una planta de gas y a Aramco en Arabia Saudita; el Brent sube cerca de 3%",
    subtitle: "Riad no ha confirmado daños. El crudo de referencia superó los 93 dólares durante la sesión y encadena cinco jornadas de alzas.",
    category: "energia", regions: ["medio-oriente"], countries: ["SAU", "YEM"], tags: ["hutíes", "Arabia Saudita", "Aramco", "Brent", "petróleo", "Uthmaniyah"],
    summary: [
      "Los hutíes reivindicaron ataques contra la planta de gas de Uthmaniyah, instalaciones de Aramco en Riad y el puerto de Jazán.",
      "Las autoridades saudíes no habían respondido a esas afirmaciones en los reportes consultados.",
      "El Brent cerró en 93.90 dólares por barril, con un alza de 3.6%.",
    ],
    body: `[HECHO] Los hutíes de Yemen reivindicaron el martes 22 de diciembre ataques contra la planta de gas de Uthmaniyah, en el este de Arabia Saudita, instalaciones de la petrolera Aramco en Riad y el puerto de Jazán, según The Jerusalem Post, Middle East Eye y Türkiye Today.

[DECLARACIÓN: los hutíes] El grupo asegura que la planta de Uthmaniyah recibió un impacto directo que provocó un incendio, según Türkiye Today y Nation Press.

[EN DESARROLLO] No hay confirmación independiente de esos daños. Las autoridades saudíes no habían respondido a las afirmaciones, según Voice of Emirates y Türkiye Today.

## La reacción del petróleo

[HECHO] El Brent subía alrededor de 3% y superaba los 93 dólares por barril durante la sesión, según Herqles y Yahoo Finance. Sería su quinta alza consecutiva, de acuerdo con FXStreet y Herqles. Son precios intradía.

[HECHO] Actualización con el cierre: el Brent terminó en 93.90 dólares por barril, 3.6% arriba, y el WTI rondó los 84.3 dólares, según Global Oil Shock y The Circuitry. Además de los ataques, influyó una caída inesperada de los inventarios de crudo en Estados Unidos, según AsiaOne e InvestingLive.

[HECHO] El movimiento contrasta con la mañana, cuando el crudo se mantenía casi sin cambios, entre 90 y 91 dólares, como informó Argus Global 360 con datos de The Express Tribune y Aktiencheck.

## Lo que ya había pasado

[HECHO] Jazán ya había sido atacado: un trabajador murió y dos resultaron heridos en un golpe previo que la coalición encabezada por Arabia Saudita atribuyó a los hutíes. El domingo, un dron alcanzó además una planta de gas en Yeda. Argus Global 360 publicó ambos hechos el lunes, con sus fuentes.

## Qué sigue

[ANÁLISIS] El mercado no reacciona solo a lo ocurrido, sino a dónde pudo ocurrir. Los ataques recientes se concentraban en el mar Rojo; Uthmaniyah está en el este, corazón de la industria petrolera saudí. Si Riad confirma daños ahí, el alza tendría sustento físico; si los desmiente, parte del aumento podría deshacerse tan rápido como llegó. Con poca liquidez por las fiestas, los movimientos se amplifican.

${INVEST}`,
    context: "Los hutíes, aliados de Irán, han intensificado este mes los ataques contra territorio saudí. Uthmaniyah forma parte de la zona del gran yacimiento de Ghawar.",
    whyItMatters: "Arabia Saudita es el mayor exportador de crudo del mundo; un daño real en su infraestructura reduciría la oferta.",
    consequences: "Podría haber una respuesta militar de la coalición saudí y más volatilidad en los precios de la energía.",
    mexicoImpact: "Un petróleo más caro mejora los ingresos por exportación de Pemex, pero encarece las gasolinas importadas y presiona la inflación.",
    mapEvent: { lat: 25.2, lng: 49.3, kind: "conflicto", label: "Zona de Uthmaniyah, Arabia Saudita (ubicación aproximada)" },
    sources: [
      src("The Jerusalem Post — Iran-backed Houthis claim to target port, energy facilities in Saudi Arabia", "https://www.jpost.com/middle-east/article-919017"),
      src("Middle East Eye — Houthis say they attacked Saudi Arabia's Jazan port and energy facilities", "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-say-they-attacked-saudi-arabias-jazan-port-and-energy-facilities"),
      src("Türkiye Today — Houthis claim strike sparks fire at Saudi Arabia's Uthmaniyah gas plant", "https://www.turkiyetoday.com/region/houthis-claim-strike-sparks-fire-at-saudi-arabias-uthmaniyah-gas-plant-3235056"),
      src("Nation Press — Houthis claim attacks on Aramco, Saudi gas plant and Jazan port", "https://www.nationpress.com/international/houthis-claim-strikes-on-aramco-saudi-gas-plant"),
      src("Voice of Emirates — Houthi group announces targeting Jazan port amid official silence from Riyadh", "https://www.voiceofemirates.com/en/news/2026/12/22/the-houthi-group-announces-targeting-jazan-port-and-energy-facilities-in-saudi-arabia-amid-official-silence-from-riyadh/"),
      src("Yahoo Finance — Oil prices jump 3% on escalating Middle East attacks", "https://finance.yahoo.com/news/oil-holds-steady-middle-east-012746428.html"),
      src("Herqles — El petróleo Brent sube más de un 3% hasta los 93 dólares por los ataques a buques", "https://herqles.com/2026/12/22/petroleo-brent-sube-ataques-buques/"),
      src("FXStreet — Attacks on Saudi energy sites lift Crude Oil for a fifth day", "https://www.fxstreet.com/news/attacks-on-saudi-energy-sites-lift-crude-oil-for-a-fifth-day-202612221642"),
      src("The Express Tribune — Oil prices little changed as rising supply in Middle East offsets shipping risks", "https://tribune.com.pk/story/2646842/oil-prices-little-changed-as-rising-supply-in-middle-east-offsets-shipping-risks"),
      src("Aktiencheck — Oil Price: Saudi Exports at Eight-Month High", "https://aktiencheck.de/en/artikel/oelpreis-brent-90-dollar-saudi-exporte-us-reserve-rekordtief-22-12-2026"),
      src("Global Oil Shock — Brent Crude Price: $93.90 Close as Tanker Attacks Spread", "https://globaloilshock.com/en/news/brent-crude-price-tankers-hit-iraq-uae-22-december-2026/"),
      src("The Circuitry — Brent settles at $93.90 and WTI at $84.34 as tanker attacks widen", "https://thecircuitry.to/article/brent-settles-at-9390-and-wti-at-8434-as-tanker-attacks-widen-mxz8115b"),
      src("AsiaOne — Oil settles 3% higher on surprise US crude draw, Middle East tanker attacks", "https://www.asiaone.com/money/oil-settles-3-higher-surprise-us-crude-draw-middle-east-tanker-attacks"),
      src("InvestingLive — Oil settles circa 3% higher as tanker attacks and a US stock draw trump surplus fears", "https://investinglive.com/commodities/oil-settles-circa-3-higher-as-tanker-attacks-and-a-us-stock-draw-trump-surplus-fears/"),
    ],
    developing: true, authorName: DESK, authorRole: "Energía",
  },
  {
    at: "2026-12-22T19:55:00Z", slug: "peru-huaico-san-gaban-puno-buses-carretera-interoceanica-23-muertos", kind: "noticia", updatedAt: "2026-12-23T19:55:00Z",
    title: "Un huaico arrastra dos autobuses en Puno, Perú; el balance sube a entre 32 y 54 muertos, según la fuente",
    subtitle: "El alud cayó el lunes por la noche sobre la carretera Interoceánica Sur, en San Gabán. Los balances aún difieren y sigue la búsqueda.",
    category: "america-latina", regions: ["america-latina"], countries: ["PER"], tags: ["Perú", "Puno", "San Gabán", "huaico", "lluvias", "desastres"],
    eventDate: "2026-12-22T04:00:00Z",
    summary: [
      "Un alud de lodo y piedras arrastró varios vehículos, entre ellos dos autobuses interprovinciales.",
      "El alcalde informó de 32 fallecidos; el centro regional de emergencias, de 54 de manera preliminar.",
      "La carretera Interoceánica quedó bloqueada y continúan las labores de búsqueda.",
    ],
    body: `[HECHO] Un huaico, como se llama en Perú a los aludes de lodo y piedras, arrastró el lunes 21 de diciembre por la noche varios vehículos en la carretera Interoceánica Sur, en el distrito de San Gabán, región de Puno, según RPP, La República y la agencia Andina. Entre ellos había dos autobuses interprovinciales.

[HECHO] El ministro peruano Marco Vinelli informó el martes de 23 fallecidos, según RPP y Crónica Viva. Diario Correo y Trome publican la misma cifra de muertes.

## Las cifras no coinciden

[EN DESARROLLO] Actualización del miércoles 23: el alcalde de San Gabán informó de 32 muertos, según El Peruano y Diario Correo. Después, el Centro de Operaciones de Emergencia Regional de Puno dio un saldo preliminar de 54 fallecidos, 60 heridos y 60 desaparecidos, según La República y Diario Correo. Las cifras que siguen son anteriores y se conservan como cronología.

[EN DESARROLLO] Actualización del martes por la noche: autoridades de San Gabán elevaron el saldo. Un reporte municipal citado por la agencia Andina habla de 28 muertos y el alcalde, citado por RPP, de 29. El gobierno nacional había informado de 23. Argus Global 360 no da un total único. También difieren los reportes sobre desaparecidos, que van de unas 30 personas a más de 100.

[EN DESARROLLO] El número de heridos varía: 38 según RPP y Crónica Viva, 42 según Diario Correo y Trome, y cerca de 120 según Caretas. Argus Global 360 no da un total único.

[EN DESARROLLO] También hubo diferencias sobre los muertos. Un primer balance policial, citado por La República, hablaba de tres. El Nuevo Diario, de República Dominicana, llegó a plantear que los 23 correspondían a otro deslizamiento, en Huancavelica; los medios peruanos consultados, que citan al ministro, los ubican en San Gabán.

## El rescate

[HECHO] La búsqueda de víctimas continuaba el martes, según Altavoz y ATV. La vía quedó bloqueada, según la agencia Andina y Altavoz.

## Qué sigue

[ANÁLISIS] El balance puede cambiar por una razón práctica: en autobuses de ruta no siempre hay una lista completa de quienes viajaban, sobre todo si suben pasajeros en el camino. La prioridad es cotejar listas con familiares y hospitales. Después vendrá la discusión de siempre en los Andes: qué tramos deben cerrarse de noche cuando hay lluvias intensas y quién toma esa decisión.`,
    context: "La Interoceánica Sur une la selva de Madre de Dios con el altiplano y cruza laderas inestables, propensas a aludes en temporada de lluvias.",
    whyItMatters: "Es una de las rutas principales entre el sureste peruano y Brasil, y el accidente expone el riesgo de viajar en ella con lluvias.",
    consequences: "Se esperan nuevos balances, interrupciones en el transporte y revisión de los protocolos de cierre.",
    mexicoImpact: "No hay reportes de víctimas mexicanas en las notas consultadas. Sirve de alerta para carreteras de montaña mexicanas con riesgos parecidos.",
    mapEvent: { lat: -13.44, lng: -70.4, kind: "evento", label: "San Gabán, Puno, Perú (ubicación aproximada)" },
    sources: [
      src("RPP — Huaico arrastró varios vehículos en Puno: ministro Vinelli reporta 23 fallecidos", "https://rpp.pe/peru/puno/puno-huaico-arrastro-varios-vehiculos-entre-ellos-dos-buses-interprovinciales-en-la-interoceanica-noticia-1723891"),
      src("La República — Huaico en Puno arrastra dos buses interprovinciales y deja tres fallecidos, 40 heridos", "https://larepublica.pe/sociedad/2026/12/22/huaico-en-puno-arrastra-dos-buses-interprovinciales-y-deja-pasajeros-fallecidos-y-desaparecidos-en-san-gaban-1943920"),
      src("Andina — Puno: huaico de grandes proporciones arrastra vehículos", "https://andina.pe/agencia/noticia-puno-huaico-grandes-proporciones-arrastra-vehiculos-y-deja-fallecidos-y-desaparecidos-1104644.aspx"),
      src("Crónica Viva — Al menos 23 muertos y 38 heridos tras caer huaico en San Gabán", "https://www.cronicaviva.com.pe/puno-huaico-en-san-gaban-deja-23-fallecidos-y-38-heridos/"),
      src("Diario Correo — Aumenta a 23 la cifra de fallecidos y a 42 los heridos", "https://diariocorreo.pe/edicion/puno/puno-aumenta-a-23-la-cifra-de-fallecidos-y-a-42-los-heridos-por-huaico-en-san-gaban-noticia/"),
      src("Trome — Gobierno confirma que huaico en San Gabán deja 23 muertos y 42 heridos", "https://trome.com/actualidad/nacional/tragedia-en-puno-gobierno-confirma-que-huaico-en-san-gaban-deja-23-muertos-y-42-heridos-tras-arrastrar-buses-y-vehiculos-video-noticia/"),
      src("Caretas — Huaico arrastró vehículos y deja al menos 23 fallecidos", "https://caretas.pe/nacional/huaico-en-puno-deja-23-fallecidos-y-cerca-de-120-heridos-en-la-carretera-interoceanica"),
      src("El Nuevo Diario — Deslizamiento de tierra en el sur de Perú", "https://elnuevodiario.com.do/deslizamiento-de-tierra-deja-23-muertos-y-mas-de-100-heridos-en-el-sur-de-peru/"),
      src("Altavoz — Confirman 23 muertos; sigue la búsqueda en la vía", "https://altavoz.pe/locales/puno-confirman-23-muertos-y-mas-de-30-heridos-por-huaico-sigue-la-busqueda-en-la-via/"),
      src("ATV — Puno: continúan las labores de rescate tras deslizamiento", "https://www.atv.pe/noticia/deslizamiento-san-gaban-puno-fallecidos/"),
      src("RPP — Asciende a 29 la cifra de muertos por huaico en San Gabán, confirma alcalde", "https://rpp.pe/peru/puno/huaico-en-puno-aumenta-cifra-de-muertos-en-san-gaban-noticia-1724007"),
      src("Andina — Municipio de San Gabán: se eleva a 28 los muertos por huaico en Tihuni", "https://andina.pe/agencia/noticia-ultimo-reporte-del-municipio-san-gaban-se-eleva-a-28-los-muertos-huaico-tihuni-1104762.aspx"),
      src("Radio Kollasuyo — Huaico deja 23 muertos y más de 100 desaparecidos", "https://radiokollasuyo.bo/2026/12/22/tragedia-en-puno-huaico-deja-23-muertos-y-mas-de-100-desaparecidos-tras-sepultar-10-vehiculos-en-san-gaban/"),
      src("Radio Onda Azul — Huaico en San Gabán deja fallecidos, heridos y desaparecidos", "https://radioondaazul.com/huaico-en-san-gaban-deja-fallecidos-heridos-y-desaparecidos-ronderos-cuestionan-falta-de-apoyo-regional/"),
      src("La República — Huaico en Puno: asciende a 54 la cifra de fallecidos", "https://larepublica.pe/sociedad/2026/12/23/huaico-en-puno-asciende-a-54-la-cifra-de-fallecidos-y-familias-siguen-buscando-a-desaparecidos-en-san-gaban-1416938"),
      src("Diario Correo — Huaico en San Gabán deja 54 fallecidos, 60 heridos y 60 desaparecidos", "https://diariocorreo.pe/edicion/puno/puno-huaico-en-san-gaban-deja-54-fallecidos-60-heridos-y-60-desaparecidos-noticia/"),
      src("El Peruano — Puno: sube a 32 la cifra de víctimas mortales por el huaico en San Gabán", "https://www.elperuano.pe/noticia/311746-puno-sube-a-32-la-cifra-de-victimas-mortales-por-el-devastador-huaico-en-san-gaban"),
      src("Diario Correo — Puno: asciende a 32 el número de fallecidos tras huaico", "https://diariocorreo.pe/edicion/puno/puno-asciende-a-32-el-numero-de-fallecidos-tras-huaico-de-gran-magnitud-en-san-gaban-noticia/"),
    ],
    developing: true, authorName: DESK, authorRole: "América Latina",
  },
  {
    at: "2026-12-22T19:55:00Z", slug: "serbia-explosiones-prva-iskra-baric-sube-20-muertos-rusia-niega", kind: "noticia",
    title: "Suben a 20 los muertos por las explosiones en la fábrica Prva Iskra, en Serbia",
    subtitle: "El ministro del Interior en funciones actualizó el saldo del desastre del 12 de diciembre. La causa sigue sin determinarse y Rusia niega estar implicada.",
    category: "europa", regions: ["europa"], countries: ["SRB", "RUS"], tags: ["Serbia", "Prva Iskra", "Barič", "explosión", "Eurojust", "Rusia"],
    summary: [
      "El saldo oficial pasó de 16 a 20 muertos.",
      "Más de 1,700 personas resultaron heridas en las explosiones de Barič, cerca de Belgrado.",
      "Funcionarios de inteligencia citados por The New York Times apuntan a Rusia, que lo rechaza.",
    ],
    body: `[HECHO] El número de muertos por las explosiones en la fábrica de explosivos Prva Iskra, en Barič, cerca de Belgrado, subió de 16 a 20, informó el martes 22 de diciembre el ministro del Interior en funciones, Ivica Dačić, según TRT World, Arab News y The New Voice of Ukraine.

[HECHO] Las detonaciones ocurrieron el 12 de diciembre. Los heridos superan los 1,700, según ABC News; Arab News eleva el número a más de 1,800.

## La causa, sin resolver

[EN DESARROLLO] Las autoridades serbias no han determinado qué provocó las explosiones. El sabotaje no está descartado, según ABC News y Gulf News.

[EN DESARROLLO] The New York Times publicó que la inteligencia estadounidense considera responsable al espionaje militar ruso, según Arab News. The Moscow Times también recoge esa acusación. Se basa en funcionarios anónimos y Argus Global 360 no encontró pruebas públicas que la respalden.

[DECLARACIÓN: Kremlin] El gobierno ruso rechaza cualquier participación, según The Moscow Times, TRT World y la cadena australiana ABC.

## La investigación

[HECHO] Especialistas de Eurojust, la agencia de cooperación judicial de la Unión Europea, apoyan la investigación, según Arab News y N1. Su presencia no implica una conclusión sobre el origen.

## Qué sigue

[ANÁLISIS] Entre un accidente industrial y un sabotaje de otro país hay consecuencias opuestas: lo primero llevaría a revisar permisos y responsabilidades de la empresa y el Estado; lo segundo abriría una crisis diplomática con un socio histórico de Serbia. Mientras no haya un peritaje público, atribuir culpas es prematuro. El caso se suma a una semana agitada en Belgrado, con la detención del alcalde y de un ex primer ministro por asuntos distintos.`,
    context: "Prva Iskra es una planta de explosivos situada en una zona habitada al suroeste de la capital serbia.",
    whyItMatters: "Es uno de los peores desastres industriales recientes en Europa y tiene posibles implicaciones de seguridad.",
    consequences: "El peritaje definirá si el caso queda en el terreno penal e industrial o pasa al diplomático.",
    mexicoImpact: "Sin efecto directo. Recuerda la importancia de vigilar la distancia entre plantas de explosivos o pirotecnia y zonas habitadas.",
    mapEvent: { lat: 44.65, lng: 20.26, kind: "evento", label: "Barič, Serbia (ubicación aproximada)" },
    sources: [
      src("TRT World — Serbia factory blast death toll rises to 20 as Russia rejects involvement", "https://www.trtworld.com/article/143444d2fcc5"),
      src("Arab News — Serbia factory blast death toll rises to 20: minister", "https://www.arabnews.com/world/serbia-factory-blast-death-toll-rises-to-20-minister-3017417"),
      src("The New Voice of Ukraine — Prva Iskra plant blast near Belgrade: Death toll rises to 20", "https://english.nv.ua/nation/prva-iskra-plant-blast-near-belgrade-death-toll-rises-to-20-50670247.html"),
      src("Gulf News — Serbia Explosives Factory Blasts: Death Toll Rises to 20 Amid Sabotage Concerns", "https://gulfnews.com/world/europe/death-toll-from-serbias-explosives-factory-blasts-climbs-to-20-1.500792579"),
      src("ABC News — 14 dead, over 1,700 injured in blast at Serbian explosives factory", "https://abcnews.com/International/huge-blast-reported-serbian-explosives-factory-belgrade/story?id=138867932"),
      src("The Moscow Times — Kremlin Denies Role in Serbia Explosives Blast as Death Toll Rises to 20", "https://www.themoscowtimes.com/2026/12/22/kremlin-denies-role-in-serbia-explosives-blast-as-death-toll-rises-to-20-a812595"),
      src("ABC (Australia) — Serbia explosion death toll climbs to 20, as Russia continues to deny involvement", "https://www.abc.net.au/news/2026-12-23/serbia-blast-russian-involvement/107530198"),
      src("N1 — Eurojust to assist investigation into deadly factory explosions in Serbia", "https://n1info.rs/eurojust-to-assist-investigation-into-deadly-factory-explosions-in-serbia/"),
    ],
    developing: true, authorName: DESK, authorRole: "Europa",
  },
  {
    at: "2026-12-22T19:55:00Z", eventDate: "2026-12-21T20:00:00Z", slug: "buffalo-payton-gendron-culpable-27-cargos-federales-odio-pena-muerte", kind: "noticia",
    title: "Declaran culpable de crímenes de odio al autor de la matanza de Buffalo; la fiscalía pide la pena de muerte",
    subtitle: "Un jurado federal condenó a Payton Gendron por los 27 cargos. El mismo jurado decidirá a partir de enero si es ejecutado o no.",
    category: "estados-unidos-canada", regions: ["estados-unidos-canada"], countries: ["USA"], tags: ["Buffalo", "crímenes de odio", "Payton Gendron", "pena de muerte", "racismo"],
    summary: [
      "Payton Gendron fue hallado culpable el lunes de los 27 cargos federales en su contra.",
      "En 2022 asesinó a diez personas negras en un supermercado de Buffalo, Nueva York.",
      "Ya cumple cadena perpetua por la condena estatal; ahora enfrenta una posible pena de muerte.",
    ],
    body: `[HECHO] Un jurado federal declaró culpable el lunes 21 de diciembre a Payton Gendron de los 27 cargos en su contra, entre ellos crímenes de odio, por la matanza de 2022 en un supermercado de Buffalo, Nueva York, según CBS News, UPI y ABC News.

[HECHO] Gendron, supremacista blanco, mató a diez personas negras en ese ataque, según UPI y Democracy Now.

## Lo que decidirá el jurado

[HECHO] La fiscalía federal pide la pena de muerte, según The Washington Post y Fox News. La decisión se tomará en una segunda etapa del juicio, según CBS News y UPI, prevista para comienzos de 2027.

## La condena que ya tenía

[HECHO] El atacante ya cumple cadena perpetua sin libertad condicional por los cargos estatales, de los que se declaró culpable en 2022, según ABC News y CBS News.

## Qué sigue

[ANÁLISIS] El veredicto de culpabilidad era previsible, pues el atacante ya había admitido los hechos ante la justicia estatal. Lo que está en juego es el castigo. Para imponer la muerte, un jurado federal debe ser unánime; si no lo es, la pena es de prisión. Entre las familias de víctimas de crímenes como este suele haber opiniones distintas sobre la ejecución, y la etapa de enero volverá a exponerlas al relato del ataque. Aunque hubiera sentencia de muerte, las apelaciones suelen durar años.`,
    context: "El ataque ocurrió el 14 de mayo de 2022 en un supermercado Tops, en un barrio de mayoría negra. Nueva York no aplica la pena de muerte, pero el sistema federal sí la contempla.",
    whyItMatters: "Es una prueba del uso de la pena de muerte federal en casos de terrorismo racista.",
    consequences: "La etapa de sentencia empezará en enero; cualquiera que sea el resultado, se esperan apelaciones.",
    mexicoImpact: "El caso recuerda la matanza de El Paso de 2019, en la que murieron ciudadanos mexicanos y que también tuvo motivación racista.",
    mapEvent: { lat: 42.8864, lng: -78.8784, kind: "evento", label: "Buffalo, Nueva York" },
    sources: [
      src("CBS News — Buffalo supermarket shooter convicted of federal hate crimes and could get death sentence", "https://www.cbsnews.com/news/buffalo-hate-crime-trial-veridct-could-lead-to-death-penalty/"),
      src("The Washington Post — Buffalo shooter convicted of federal hate crimes; prosecutors seek death penalty", "https://www.washingtonpost.com/politics/2026/12/21/buffalo-shooter-convicted-federal-hate-crimes-prosecutors-seek-death-penalty/"),
      src("UPI — Shooter who killed 10 Black people at Buffalo grocery store convicted of hate crimes", "https://www.upi.com/Top_News/US/2026/12/21/buffalo-supermarket-shooter-found-guilty-federal-charges/7541797886692"),
      src("ABC News — Payton Gendron, Buffalo supermarket mass shooter, found guilty in federal court", "https://abcnews.com/US/payton-gendron-buffalo-supermarket-mass-shooter-found-guilty/story?id=139100749"),
      src("Fox News — Buffalo supermarket mass killer found guilty on all 27 federal counts", "https://www.foxnews.com/us/buffalo-supermarket-mass-killer-found-guilty-all-27-federal-counts-now-faces-death-penalty"),
      src("Democracy Now — Headlines for December 22, 2026", "https://www.democracynow.org/2026/12/22/headlines"),
    ],
    authorName: DESK, authorRole: "Estados Unidos",
  },
  {
    at: "2026-12-23T01:55:00Z", slug: "trump-eisenkot-mar-a-lago-sin-plan-inmediato-iran-ayuda-militar-israel", kind: "noticia", featured: true,
    title: "Trump dice que no hay «plan inmediato» de atacar a Irán tras reunirse con Eisenkot",
    subtitle: "El presidente de EE. UU. y el nuevo primer ministro israelí hablaron más de una hora en Mar-a-Lago; la ayuda militar a Israel también quedó sobre la mesa.",
    category: "diplomacia", regions: ["medio-oriente", "estados-unidos-canada"], countries: ["ISR", "USA", "IRN"], tags: ["Donald Trump", "Gadi Eisenkot", "Irán", "Israel", "ayuda militar", "Mar-a-Lago"],
    summary: [
      "Trump afirmó que no existe un plan inmediato para nuevas acciones militares contra Irán.",
      "La reunión fue la primera cara a cara con Gadi Eisenkot, sucesor de Benjamin Netanyahu.",
      "El presidente sostuvo que Israel ya no espera dinero estadounidense, tras el recorte de la asistencia.",
    ],
    body: `[HECHO] El presidente Donald Trump dijo el martes 22 de diciembre que no hay un «plan inmediato» para emprender nuevas acciones militares contra Irán, al terminar su primera reunión con el primer ministro israelí, Gadi Eisenkot, según CBC y 24 Horas.

[HECHO] El encuentro se realizó en Mar-a-Lago, Florida. Además de Irán, hablaron de Hamás y Hezbolá, de acuerdo con NBC News, y de la ayuda militar a Israel, según La Nación e Infobae.

## Irán: pausa, no renuncia

[HECHO] Trump argumentó que Irán está debilitado en lo militar y en lo económico, y que por ahora no hace falta otra acción, según CBC y 24 Horas. Axios había informado el 13 de diciembre que el presidente sopesaba nuevos ataques.

[HECHO] Eisenkot llegó con una postura distinta a la de su antecesor. Su oficina adelantó que diría a Trump que el régimen iraní no puede ser derribado desde el aire y que la prioridad debe ser impedir que obtenga armas nucleares, según The Times of Israel y CBS News.

## El dinero para Israel

[HECHO] Trump aseguró que Israel ya no espera dinero de Estados Unidos, según Infobae y Noticias SIN. Antes de la cita, la oficina de Eisenkot había indicado que pediría mantener la asistencia militar, de acuerdo con CBS News.

[EN DESARROLLO] Las fuentes no coinciden en el monto anual de la ayuda recortada: unas hablan de 3,800 millones de dólares y otras de 4,000 millones. Tampoco se encontró un comunicado conjunto con acuerdos concretos.

## Cronología

El lunes, un dron mató en el sur de Irak a tres iraníes y a un comandante de una milicia aliada, y Teherán culpó a Washington. Argus Global 360 informó de ese ataque el martes por la mañana, con sus fuentes.

## Qué sigue

[ANÁLISIS] «Inmediato» es la palabra clave. Trump no descartó atacar más adelante; dijo que hoy no hay prisa. Eso reduce la probabilidad de una sorpresa durante las fiestas, pero no despeja 2027. Para Eisenkot el resultado es mixto: coincide con Washington en no buscar un cambio de régimen, aunque vuelve a casa sin una garantía pública sobre la asistencia militar.`,
    context: "Eisenkot asumió este mes tras desplazar a Benjamin Netanyahu después de las elecciones de octubre. Es la primera visita que hace a Trump como jefe de gobierno.",
    whyItMatters: "La coordinación entre Washington e Israel determina en buena medida si el conflicto con Irán escala o se contiene.",
    consequences: "La atención pasa a la posible respuesta iraní por el ataque en Irak y a la negociación sobre la asistencia militar.",
    mexicoImpact: "Menos riesgo de un ataque próximo ayuda a contener el petróleo, que se encareció esta semana y presiona el costo de los combustibles importados por México.",
    mapEvent: { lat: 26.677, lng: -80.037, kind: "evento", label: "Mar-a-Lago, Palm Beach (Florida)" },
    sources: [
      src("CBC — 'No immediate plan' for new military action against Iran, Trump says after meeting with Eisenkot", "https://www.cbc.ca/news/world/trump-eisenkot-meeting-mar-a-lago-iran-9.7472685?cmp=rss"),
      src("24 Horas — Trump recibe a Eisenkot en Florida; descarta «plan inmediato» contra Irán", "https://24-horas.mx/mundo/trump-recibe-a-eisenkot-en-florida-descarta-plan-inmediato-contra-iran/"),
      src("NBC News — Eisenkot calls Trump 'the best friend of Israel' at Mar-a-Lago meeting", "https://www.nbcnews.com/now/video/eisenkot-calls-trump-the-best-friend-of-israel-at-mar-a-lago-meeting-275754565864"),
      src("La Nación — Trump y Eisenkot abren un nuevo capítulo en la relación entre ambos países", "https://www.lanacion.com.ar/estados-unidos/trump-recibio-a-eisenkot-en-un-encuentro-que-puede-marcar-el-rumbo-de-la-relacion-entre-los-dos-nid22122026/"),
      src("Infobae — Trump asegura que Israel ya «no espera dinero» de EE. UU. tras reunión con Eisenkot", "https://www.infobae.com/america/agencias/2026/12/23/trump-asegura-que-israel-ya-no-espera-dinero-de-eeuu-tras-reunion-con-eisenkot/"),
      src("Noticias SIN — Trump dice que Israel ya no espera dinero de EE. UU.", "https://noticiassin.com/estados-unidos/2026/12/23/trump-dice-que-israel-ya-no-espera-dinero-de-ee-uu-tras-reunion-con-eisenkot-2194489/"),
      src("CBS News — Israeli leader to pivot away from Iran regime change strategy", "https://www.cbsnews.com/news/gadi-eisenkot-president-trump-iran-regime-change-funding-first-meeting/"),
      src("The Times of Israel — Eisenkot to tell Trump Iranian regime can't be toppled from the air", "https://www.timesofisrael.com/eisenkot-to-tell-trump-iranian-regime-cant-be-toppled-from-the-air-pms-office/"),
      src("Axios — Trump to meet Israel's Gadi Eisenkot at Mar-a-Lago as he weighs Iran strikes", "https://www.axios.com/2026/12/13/trump-eisenkot-israel-mar-a-lago-iran"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-23T01:55:00Z", slug: "wall-street-corta-racha-sp500-7318-nasdaq-ley-chips-trump-ya-veremos", kind: "noticia",
    title: "Wall Street corta su racha de cuatro alzas; Trump responde «ya veremos» sobre la ley de chips",
    subtitle: "El S&P 500 cerró en 7,318.07 puntos y el Nasdaq perdió 1.08%, arrastrados por las empresas de semiconductores.",
    category: "trading", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "MEX"], tags: ["Wall Street", "S&P 500", "Nasdaq", "chips", "Donald Trump", "peso"],
    summary: [
      "El S&P 500 bajó 0.42% y el Nasdaq 1.08%; el Dow Jones terminó casi sin cambio.",
      "El sector de los chips cayó por la ley que endurece las exportaciones a China.",
      "Trump no se comprometió a firmarla; el peso mexicano cerró cerca de 19.95 por dólar.",
    ],
    body: `[HECHO] Las bolsas de Estados Unidos cerraron a la baja el martes 22 de diciembre y terminaron una racha de cuatro sesiones con ganancias, según El Tiempo Latino y Virginia Business. El S&P 500 cedió 0.42%, hasta 7,318.07 puntos, y el Nasdaq Composite perdió 1.08%, según CEO Economy y El Tiempo Latino. El Dow Jones quedó casi plano, con una baja de 0.04%.

## La causa: los chips

[HECHO] La presión vino de los fabricantes de semiconductores, después de que el Congreso aprobara endurecer los controles a la exportación de chips avanzados a China, según El Imparcial y Virginia Business. Influyó también la rebaja de la calificación crediticia de Nvidia, cuya acción cerró con una caída de alrededor de 4.6%.

## Trump no se compromete

[DECLARACIÓN: Donald Trump] «Ya veremos», respondió a la prensa cuando le preguntaron si firmará la ley, según ABC News y U.S. News. Explicó que la estaba estudiando y que acababa de recibirla, de acuerdo con La Nación.

[HECHO] La Cámara de Representantes la aprobó el lunes por 331 votos a favor y ninguno en contra, después de que el Senado la respaldara por unanimidad, según Infobae y ABC News.

## El peso

[HECHO] El peso mexicano cerró en torno a 19.95 unidades por dólar, según Milenio e Infobae. Durante el día llegó a rebasar las 20 unidades, según Excélsior y La Razón.

## Qué sigue

[ANÁLISIS] Una votación sin oposición le quita fuerza a un veto, porque el Congreso podría intentar anularlo. Pero el calendario le da margen a la Casa Blanca: la legislatura actual está por terminar. Mientras no haya decisión, las acciones de chips cotizarán según cada declaración. La semana es corta por la Navidad y hay menos operaciones, lo que suele exagerar los movimientos en ambas direcciones.

${INVEST}`,
    context: "El lunes el S&P 500 había sumado su cuarta alza consecutiva. Argus Global 360 publicó ese cierre y el contenido de la ley de chips.",
    whyItMatters: "Las empresas ligadas a la inteligencia artificial concentran buena parte del valor de los índices de EE. UU.",
    consequences: "La firma o el veto de la ley será el siguiente factor de peso para el sector tecnológico.",
    mexicoImpact: "La aversión al riesgo llevó al dólar por encima de 20 pesos durante la sesión, aunque el peso recuperó terreno antes del cierre.",
    heroImage: photo("nyse", "Piso de remates de la Bolsa de Nueva York. Foto de archivo, no corresponde a la jornada descrita."),
    sources: [
      src("El Tiempo Latino — Ley de chips corta la racha de Wall Street", "https://eltiempolatino.com/2026/12/22/mercados/ley-de-chips-corta-la-racha-de-wall-street-nasdaq-se-hunde-1-1-s-p-500-cede-0-4-y-dow-jones-cierra-casi-plano-0-04/"),
      src("CEO Economy — S&P 500 falls 0.42% to 7,318.07 as semiconductor index drops", "https://ceoeconomy.com/article/nyse-market-close-2026-12-22"),
      src("Virginia Business — S&P 500, Nasdaq end lower on chip-export curbs, Nvidia downgrade", "https://virginiabusiness.com/sp-500-nasdaq-end-lower-on-chip-export-curbs-nvidia-downgrade/"),
      src("El Imparcial — Wall Street cierra con pérdidas por la incertidumbre sobre las exportaciones de chips de IA", "https://www.elimparcial.com/mundo/2026/12/22/wall-street-cierra-con-perdidas-por-la-incertidumbre-sobre-las-exportaciones-de-chips-de-ia/"),
      src("ABC News — 'We'll see': Trump noncommittal on signing chip export control bill", "https://abcnews.com/Politics/trump-noncommittal-signing-chip-export-control-bill-congress/story?id=139132170"),
      src("U.S. News — Trump Says 'We'll See' When Asked if He Will Sign AI Chips Export Control Bill", "https://www.usnews.com/news/top-news/articles/2026-12-22/trump-says-well-see-when-asked-if-he-will-sign-ai-chips-export-control-bill"),
      src("La Nación — Trump pone en duda posible veto a la ley que restringe las exportaciones de chips", "https://www.lanacion.com.ar/estados-unidos/trump-pone-en-duda-posible-veto-a-la-ley-que-restringe-las-exportaciones-de-chips-nid22122026/"),
      src("Infobae — El Congreso de Estados Unidos aprobó nuevas restricciones a la exportación de chips", "https://www.infobae.com/estados-unidos/2026/12/21/el-congreso-de-estados-unidos-aprobo-nuevas-restricciones-a-la-exportacion-de-chips-para-limitar-el-acceso-de-china/"),
      src("Milenio — Cierre del dólar: cotización del peso mexicano hoy 22 de diciembre", "https://www.milenio.com/negocios/cierre-del-dolar-cotizacion-peso-mexicano-hoy-22-diciembre-2026"),
      src("Infobae — Dólar hoy en México: cotización de cierre del 22 de diciembre", "https://www.infobae.com/mexico/2026/12/22/dolar-hoy-en-mexico-cotizacion-de-cierre-del-22-de-diciembre/"),
      src("Excélsior — Peso cae y toca las 20 unidades; precio del dólar hoy 22 de diciembre", "https://www.excelsior.com.mx/finanzas/precio-dolar-hoy-tipo-cambio-bancos-mexico-22-diciembre-2026"),
      src("La Razón — Este es el precio del dólar hoy martes 22 de diciembre", "https://www.razon.com.mx/negocios/2026/12/22/este-es-el-precio-del-dolar-hoy-martes-22-de-diciembre-de-2026/"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-23T01:55:00Z", slug: "sp-rebaja-calificacion-nvidia-aa-menos-perspectiva-negativa-gobernanza", kind: "noticia",
    title: "S&P rebaja la calificación de Nvidia por fallas de control y pesquisas de exportación",
    subtitle: "La nota baja de AA a AA- con perspectiva negativa. La agencia aclara que las finanzas de la empresa siguen siendo sólidas.",
    category: "tecnologia", regions: ["estados-unidos-canada"], countries: ["USA"], tags: ["Nvidia", "S&P Global", "calificación crediticia", "Jensen Huang", "chips", "China"],
    summary: [
      "S&P Global Ratings redujo un escalón la calificación de largo plazo de Nvidia, a AA-.",
      "Citó debilidades de supervisión directiva y posibles violaciones a los controles de exportación.",
      "Las investigaciones siguen abiertas y no han establecido ninguna infracción.",
    ],
    body: `[HECHO] S&P Global Ratings rebajó el martes 22 de diciembre la calificación crediticia de largo plazo de Nvidia de AA a AA- y le asignó una perspectiva negativa, según CNBC, Quartz y MarketScreener. Una perspectiva negativa significa que podría haber otra reducción.

[HECHO] La agencia citó deficiencias en la supervisión de los directivos y el riesgo de que se confirmen violaciones a los controles de exportación, según CNBC y MLQ. También señaló debilidades en los controles internos, de acuerdo con Stock Analysis y GSM Global News.

## Lo que no dice la rebaja

[HECHO] S&P mantiene que la posición competitiva y las finanzas de la empresa son sólidas, según Stock Analysis y ByteWire. Las investigaciones no han establecido que Nvidia haya cometido infracciones, de acuerdo con GSM Global News y ByteWire.

[ANÁLISIS] AA- sigue siendo una nota muy alta, lejos de cualquier alerta de impago. Lo relevante es el motivo: no se castiga el negocio, sino la forma en que se dirige y se vigila la compañía.

## Cronología

[HECHO] A finales de noviembre, S&P ya había puesto la calificación en revisión con implicaciones negativas. Lo hizo días después de que Jensen Huang fuera restituido como director general, según Stock Analysis y ByteWire.

[HECHO] El 21 de diciembre el Congreso terminó de aprobar una ley que endurece la venta de chips avanzados a China. Un día después, las acciones de Nvidia cerraron con una baja de alrededor de 4.6%, según Virginia Business y Eurasia Business News.

## Qué sigue

[ANÁLISIS] Hay dos frentes por vigilar. Uno es judicial y regulatorio: si las pesquisas concluyen sin hallazgos graves, la perspectiva podría volver a estable. El otro es interno: la empresa tendrá que demostrar que corrigió sus controles. El efecto inmediato en su costo de financiamiento sería limitado; el daño mayor es de reputación, justo cuando Washington decide cuánto podrá venderle a China.

${INVEST}`,
    context: "Nvidia domina el mercado de procesadores para inteligencia artificial. En diciembre el Senado realizó audiencias sobre el presunto desvío de sus chips a China a través de Megaspeed, empresa con sede en Singapur.",
    whyItMatters: "Es una de las compañías con más peso en los índices bursátiles y su gobierno corporativo afecta a millones de inversionistas.",
    consequences: "Otra rebaja es posible si se comprueban infracciones o si no se corrigen los controles internos.",
    mexicoImpact: "En México se ensamblan servidores que usan estos procesadores; un cambio en su oferta o en las reglas de exportación llega a esas plantas.",
    sources: [
      src("CNBC — Nvidia credit rating cut by S&P on potential export violations and lack of executive oversight", "https://www.cnbc.com/2026/12/22/nvidia-nvda-downgrade.html"),
      src("Quartz — S&P cuts Nvidia credit rating, citing governance and export risks", "https://qz.com/sp-nvidia-credit-rating-downgrade-governance-export-122226"),
      src("MarketScreener — S&P downgrades Nvidia by one notch amid governance concerns, export scrutiny", "https://www.marketscreener.com/news/s-p-downgrades-nvidia-by-one-notch-amid-governance-concerns-export-scrutiny-ce7959dad980ff21"),
      src("Stock Analysis — S&P cuts Nvidia from AA to AA- over weak controls and export probes", "https://stockanalysis.com/news/nvidia-credit-rating-cut-sp-aa-minus/"),
      src("MLQ — S&P cuts Nvidia to AA- over export-control risks and executive oversight", "https://mlq.ai/news/sp-cuts-nvidia-to-aa-over-export-control-risks-and-executive-oversight/"),
      src("GSM Global News — S&P Downgrades Nvidia to AA-, Outlook Negative", "https://gsmglobalnews.com/article/d20261222-spnvidia2.html"),
      src("ByteWire — S&P Downgrades Nvidia to AA- on Governance Concerns", "https://bytewire.news/downgrades-nvidia-aa-governance-concerns/"),
      src("Virginia Business — S&P 500, Nasdaq end lower on chip-export curbs, Nvidia downgrade", "https://virginiabusiness.com/sp-500-nasdaq-end-lower-on-chip-export-curbs-nvidia-downgrade/"),
      src("Eurasia Business News — Chip Export Curbs and Nvidia Downgrade End Wall Street's Winning Streak", "https://eurasiabusinessnews.com/2026/12/23/stock-market-today-december-22-2026-chip-export-curbs-and-nvidia-downgrade-end-wall-streets-winning-streak/"),
    ],
    authorName: DESK, authorRole: "Tecnología",
  },
  {
    at: "2026-12-23T01:55:00Z", slug: "zelenski-fp-7-misil-balistico-ucraniano-primer-ataque-exitoso-jerson", kind: "noticia",
    title: "Zelenski anuncia el primer ataque plenamente exitoso con un misil balístico ucraniano",
    subtitle: "El FP-7, de la empresa Fire Point, habría alcanzado un objetivo militar ruso en la zona ocupada de Jersón. No hay verificación independiente ni comentario de Moscú.",
    category: "rusia-ucrania", regions: ["rusia-ucrania", "europa"], countries: ["UKR", "RUS"], tags: ["Ucrania", "Rusia", "FP-7", "Fire Point", "Volodímir Zelenski", "misiles", "Jersón"],
    summary: [
      "Volodímir Zelenski dijo que un misil balístico FP-7, de fabricación ucraniana, dio en un blanco militar ruso.",
      "El presidente no reveló el lugar; otras fuentes lo ubican en la zona ocupada de Jersón.",
      "La afirmación no ha podido verificarse de forma independiente.",
    ],
    body: `[HECHO] El presidente de Ucrania, Volodímir Zelenski, anunció el martes 22 de diciembre que un misil balístico FP-7, de fabricación nacional, alcanzó un objetivo militar ruso, según The Korea Times, Euronews y RTÉ. Lo presentó como el primer ataque plenamente exitoso con un arma de este tipo hecha en su país.

[EN DESARROLLO] La afirmación no pudo verificarse de manera independiente y Rusia no había hecho comentarios al publicarse los reportes consultados. Zelenski difundió un video en el que se observa un proyectil que cae sobre un blanco, sin precisar el sitio.

## Dónde habría ocurrido

[HECHO] El fabricante, Fire Point, ubicó el objetivo en la región de Jersón, según Fox News. Kyiv Post cita a analistas de fuentes abiertas que también lo sitúan en la parte ocupada de esa región. Ninguna de las dos versiones equivale a una confirmación independiente de los daños.

## ¿De verdad es el primero?

[EN DESARROLLO] Hay un matiz importante. Kyiv Post recuerda que Zelenski ya había hablado el 1 de octubre de un uso exitoso del FP-7 en el frente. La novedad que ahora presume el gobierno sería la efectividad completa del ataque, no el estreno del misil en combate.

## El contexto de la guerra

[HECHO] El anuncio llega a días de las treguas navideñas que ha planteado el Kremlin y mientras continúan los ataques de ambos lados. Argus Global 360 informó esta semana sobre esas treguas y los bombardeos en Zaporiyia, con sus fuentes.

## Qué sigue

[ANÁLISIS] Un misil balístico propio le daría a Kiev algo que hoy le falta: golpear lejos y rápido sin pedir permiso a sus aliados. Pero un acierto no demuestra una capacidad. Lo que contará es cuántos puede fabricar Ucrania, con qué precisión y a qué costo. También hay un mensaje político: mostrar fuerza antes de una pausa y de una eventual negociación. Conviene esperar imágenes satelitales u otra evidencia antes de medir su efecto militar.`,
    context: "Ucrania ha dependido de armas occidentales para atacar a distancia y ha impulsado una industria propia de drones y misiles, de la que Fire Point es una de las empresas más conocidas.",
    whyItMatters: "Los misiles balísticos son más difíciles de interceptar que los drones y reducirían la dependencia ucraniana del armamento extranjero.",
    consequences: "Rusia podría responder con más ataques contra la industria militar ucraniana.",
    mexicoImpact: "No hay un efecto directo; una escalada de la guerra influiría sobre todo en los precios internacionales de energía, granos y fertilizantes.",
    mapEvent: { lat: 46.4, lng: 33.3, kind: "conflicto", label: "Región de Jersón, Ucrania (ubicación aproximada)" },
    sources: [
      src("The Korea Times — Zelenskyy claims first successful strike using Ukrainian-made ballistic missile", "https://www.koreatimes.co.kr/world/20261222/zelenskyy-claims-first-successful-strike-on-russian-target-using-ukrainian-made-ballistic-missile"),
      src("Euronews — Zelenskyy claims first strike on Russian target using domestically-produced missile", "https://www.euronews.com/2026/12/22/zelenskyy-claims-first-strike-on-russian-target-using-domestically-produced-missile"),
      src("RTÉ — Ukraine hits Russian target with own missiles, Zelensky", "https://www.rte.ie/news/2026/1222/1603791-russia-ukraine/"),
      src("Kyiv Post — Ukraine's Own FP-7 Ballistic Missile Scores First '100% Effective' Strike", "https://www.kyivpost.com/post/93644"),
      src("Fox News — Ukraine's FP-7 ballistic missile hits Russian target, Zelenskyy says", "https://www.foxnews.com/world/ukraine-unleashes-homegrown-atacms-rival-first-100-percent-effective-strike-russia-troops"),
      src("Ukrinform — Ukraine uses FP-7 ballistic missile for first time to strike Russian target", "https://www.ukrinform.net/rubric-ato/4197794-zelensky-ukraine-uses-fp7-ballistic-missile-for-first-time-to-strike-russian-target.html"),
    ],
    developing: true, authorName: DESK, authorRole: "Defensa",
  },
  {
    at: "2026-12-23T01:55:00Z", slug: "sheinbaum-ley-seguridad-interior-2027-retiro-ejercito-marzo-2028", kind: "noticia", eventDate: "2026-12-21T15:00:00Z",
    title: "Sheinbaum prepara una ley para definir dónde seguirá el Ejército después de marzo de 2028",
    subtitle: "La iniciativa llegaría en el segundo semestre de 2027. La regla sería el regreso a los cuarteles, con excepciones en zonas donde su presencia se considere indispensable.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Claudia Sheinbaum", "Ley de Seguridad Interior", "Fuerzas Armadas", "Guardia Nacional", "militarización"],
    summary: [
      "La presidenta adelantó una iniciativa de seguridad interior para el segundo semestre de 2027.",
      "La Constitución fija marzo de 2028 como límite para el uso de militares en seguridad pública.",
      "Aún se analiza si será una ley nueva o cambios a la Ley de Seguridad Nacional.",
    ],
    body: `[HECHO] La presidenta Claudia Sheinbaum informó el lunes 21 de diciembre que su gobierno prepara una iniciativa de seguridad interior para el segundo semestre de 2027, según Excélsior, La Silla Rota y Noroeste.

[HECHO] El objetivo es ordenar la salida de las Fuerzas Armadas de las tareas de seguridad pública y establecer en qué lugares podrían permanecer porque su presencia sea «indispensable», según Expansión Política y Político MX.

## El límite de 2028

[HECHO] La reforma constitucional de 2022 permite la participación de militares en seguridad pública hasta marzo de 2028, según Excélsior y El Financiero. Sin un marco nuevo, después de esa fecha la tarea correspondería a la Guardia Nacional y a las policías.

## Lo que falta definir

[EN DESARROLLO] No hay un texto de la iniciativa. El gobierno analiza si conviene crear una ley o incorporar las disposiciones en la Ley de Seguridad Nacional, según los reportes consultados. Los medios tampoco coinciden en el énfasis: unos destacan el regreso a los cuarteles y otros, la permanencia en ciertas zonas.

## El antecedente

[HECHO] México ya tuvo una Ley de Seguridad Interior, promulgada en el gobierno de Enrique Peña Nieto. La Suprema Corte la invalidó por completo en noviembre de 2018, según Expansión Política y Animal Político.

## Qué sigue

[ANÁLISIS] Las dos lecturas de la prensa son ciertas a la vez: habría retiro general y permanencia selectiva. La discusión real estará en la letra pequeña. Importa quién decide que una zona es indispensable, por cuánto tiempo, con qué controles civiles y qué ocurre si no se cumplen los plazos. Hay además un problema práctico: para que los militares se vayan, las policías locales deben poder sustituirlos. La iniciativa coincidirá con la nueva Cámara de Diputados que surja de las elecciones de 2027, de modo que su contenido dependerá también de esa votación.`,
    context: "El Ejército y la Marina participan en labores de seguridad desde hace casi dos décadas. La Guardia Nacional, creada en 2019, depende hoy de la Secretaría de la Defensa.",
    whyItMatters: "Definirá el papel de los militares en la vida pública después de 2028 y los límites legales de su actuación.",
    consequences: "Se abrirá un debate con la oposición, los gobernadores y organizaciones de derechos humanos antes de que haya un texto.",
    mexicoImpact: "Afecta de manera directa a estados con fuerte presencia militar y obliga a los gobiernos locales a fortalecer sus policías.",
    heroImage: photo("zocalo", "Zócalo y Palacio Nacional, sede de las conferencias presidenciales. Foto de archivo."),
    sources: [
      src("Excélsior — Sheinbaum presentará iniciativa de seguridad interior en segundo semestre de 2027", "https://www.excelsior.com.mx/nacional/sheinbaum-ley-seguridad-interior-2027-fuerzas-armadas-guardia-nacional"),
      src("Expansión Política — ¿El Ejército no se irá en 2028? Sheinbaum prepara una ley para mantenerlo en algunas zonas", "https://politica.expansion.mx/presidencia/2026/12/21/ejercito-en-las-calles-despues-de-2028-sheinbaum-ley"),
      src("El Financiero — Ejército seguiría en las calles después de 2028", "https://www.elfinanciero.com.mx/nacional/2026/12/21/conferencia-claudia-sheinbaum-21-de-diciembre-ultimas-noticias-en-vivo/"),
      src("La Silla Rota — Sheinbaum prepara ley de seguridad interior para 2027", "https://lasillarota.com/nacion/2026/12/21/sheinbaum-prepara-ley-de-seguridad-interior-para-2027-542617.html"),
      src("Político MX — Sheinbaum prepara salida del Ejército de las calles, pero busca mantenerlo en zonas clave", "https://politico.mx/2026/12/21/sheinbaum-prepara-salida-del-ejercito-de-las-calles-pero-busca-mantenerlo-en-zonas-clave/"),
      src("Noroeste — Sheinbaum prepara Ley de Seguridad Interior; anuncia el regreso del Ejército a sus cuarteles en 2028", "https://www.noroeste.com.mx/nacional/sheinbaum-prepara-ley-de-seguridad-interior-anuncia-el-regreso-del-ejercito-a-sus-cuarteles-en-2028-LZ1272680"),
      src("Expansión Política — La Suprema Corte invalida la polémica Ley de Seguridad Interior (2018)", "https://politica.expansion.mx/mexico/2018/11/15/la-suprema-corte-invalida-la-polemica-ley-de-seguridad-interior"),
      src("Animal Político — Corte invalida Ley de Seguridad por el riesgo que implica convertir a militares en policías (2018)", "https://grupoanimal.mx/noticias/corte-ley-seguridad-interior"),
    ],
    authorName: DESK, authorRole: "México",
  },
  {
    at: "2026-12-23T01:55:00Z", slug: "queretaro-tlacote-el-bajo-cinco-detenidos-beltran-leyva-quimicos-metanfetamina", kind: "noticia",
    title: "Detienen en Querétaro a cinco presuntos integrantes de los Beltrán Leyva con 20 mil litros de químicos",
    subtitle: "La Defensa calcula en 462 millones de pesos la afectación económica. El caso quedó en manos de la Fiscalía General de la República.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Querétaro", "Beltrán Leyva", "metanfetamina", "Guardia Nacional", "Defensa", "FGR"],
    summary: [
      "El operativo se realizó en un inmueble de Tlacote el Bajo, en el municipio de Querétaro.",
      "Se aseguraron 20 mil litros y mil kilos de sustancias químicas, además de ocho vehículos.",
      "Los cinco detenidos quedaron a disposición de la FGR y conservan la presunción de inocencia.",
    ],
    body: `[HECHO] Fuerzas federales detuvieron en Querétaro a cinco personas señaladas como presuntas integrantes del grupo criminal de los Beltrán Leyva, informó el martes 22 de diciembre la Secretaría de la Defensa Nacional, según Noticias SIN, Diario de México y En Blanco y Negro.

[HECHO] La acción se llevó a cabo en un inmueble de Tlacote el Bajo, en el municipio de Querétaro, después de labores de inteligencia militar. Participó el grupo «Lobos» de la Guardia Nacional, según La Jiribilla y Entorno Informativo.

## Lo asegurado

[HECHO] Las autoridades reportaron 20 mil litros y mil kilogramos de sustancias químicas, presuntamente destinadas a fabricar metanfetamina. También 300 gramos de esa droga y ocho vehículos, según la información oficial que recogen Noticias SIN y UDG TV.

[DECLARACIÓN: Secretaría de la Defensa Nacional] La dependencia calcula una afectación económica de 462 millones de pesos, unos 23 millones de dólares, para la organización, según UDG TV y Diario de México. Es una estimación del gobierno, no una valoración independiente.

## La situación legal

[HECHO] Los detenidos, los químicos y los vehículos quedaron a disposición de la Fiscalía General de la República en Querétaro. Un juez deberá resolver si hay elementos para procesarlos; mientras tanto, conservan la presunción de inocencia.

## Qué sigue

[ANÁLISIS] El dato que más dice no son las detenciones, sino los litros. Un volumen así apunta a un punto de acopio dentro de una cadena más larga, con proveedores, transporte y laboratorios. Querétaro suele aparecer como uno de los estados menos violentos del centro del país, pero también es un cruce de carreteras e industria, condiciones útiles para mover precursores. La prueba del operativo será si la investigación llega a quienes suministraban las sustancias.`,
    context: "Los Beltrán Leyva se separaron del Cártel de Sinaloa en 2008. La organización perdió a sus líderes históricos, pero las autoridades mexicanas y estadounidenses siguen atribuyéndole actividades de narcotráfico.",
    whyItMatters: "Los precursores químicos son el eslabón que permite producir drogas sintéticas a gran escala.",
    consequences: "La FGR deberá presentar el caso ante un juez y rastrear el origen de los químicos.",
    mexicoImpact: "Muestra que la logística de las drogas sintéticas alcanza estados con baja percepción de violencia. El decomiso ocurre además en plena negociación con Washington sobre seguridad y comercio.",
    mapEvent: { lat: 20.66, lng: -100.5, kind: "evento", label: "Tlacote el Bajo, Querétaro (ubicación aproximada)" },
    sources: [
      src("Noticias SIN — México golpea al cartel Beltrán Leyva y captura a cinco en Querétaro", "https://noticiassin.com/mundo/2026/12/22/mexico-golpea-al-cartel-beltran-leyva-y-captura-a-cinco-en-queretaro-2194290"),
      src("UDG TV — México golpea a los Beltrán Leyva por 23 millones de dólares", "https://udgtv.com/noticias/en-queretaro-fuerzas-federales-detienen-cartel-beltran-leyva/342190"),
      src("Diario de México — Golpe de 23 mdd al Cártel de los Beltrán Leyva", "https://www.diariodemexico.com/mi-nacion/golpe-23-mdd-cartel-beltran-leyva-detienen-5-presuntos-integrantes-en-queretaro"),
      src("En Blanco y Negro — Operativo de los «Lobos» en Querétaro deja cinco detenidos", "https://enblancoynegro.com.mx/2026/12/22/operativo-de-los-lobos-en-queretaro-deja-cinco-detenidos-y-un-decomiso-millonario/"),
      src("La Jiribilla — «Lobos» de la Guardia Nacional detienen a 5 y aseguran 20 mil litros de químicos", "https://lajiribilla.com.mx/lobos-de-la-guardia-nacional-detienen-a-5-presuntos-integrantes-de-los-beltran-leyva-en-queretaro-y-aseguran-20-mil-litros-de-quimicos"),
      src("Entorno Informativo — «Lobos» de la Guardia Nacional detienen a cinco en Querétaro", "https://entornoinformativo.com.mx/lobos-de-la-guardia-nacional-detienen-a-cinco-presuntos-integrantes-de-los-beltran-leyva-en-queretaro/"),
    ],
    authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2026-12-23T01:55:00Z", slug: "maradona-condenan-seis-profesionales-salud-luque-10-anos-cosachov-9", kind: "noticia",
    title: "Condenan a seis profesionales de la salud por la muerte de Maradona; Luque recibe 10 años",
    subtitle: "Un tribunal de San Isidro dictó el fallo por unanimidad. Los condenados seguirán en libertad mientras se resuelven las apelaciones.",
    category: "america-latina", regions: ["america-latina"], countries: ["ARG"], tags: ["Diego Maradona", "Argentina", "Leopoldo Luque", "Agustina Cosachov", "justicia"],
    summary: [
      "El neurocirujano Leopoldo Luque recibió 10 años de prisión y la psiquiatra Agustina Cosachov, 9.",
      "Los seis acusados fueron declarados culpables, con penas de entre 3 y 10 años.",
      "Nadie irá a prisión hasta que la sentencia quede firme.",
    ],
    body: `[HECHO] Un tribunal de San Isidro, en la provincia de Buenos Aires, condenó el martes 22 de diciembre a seis profesionales de la salud por la muerte de Diego Armando Maradona, según Infobae, Ámbito y Cadena 3. El fallo fue unánime.

## Las penas

[HECHO] La condena más alta fue para el neurocirujano Leopoldo Luque: 10 años de prisión. La psiquiatra Agustina Cosachov recibió 9 y la coordinadora médica Nancy Forlini, 8, según Ámbito, iProfesional y ESPN. Los tres fueron declarados culpables de homicidio simple con dolo eventual.

[HECHO] El psicólogo Carlos Díaz fue sentenciado a 4 años. Los enfermeros Ricardo Almirón y Mariano Perroni recibieron 3 años cada uno, de ejecución condicional. En estos tres casos el delito fue homicidio culposo, según iProfesional y El Destape.

## Qué significa «dolo eventual»

[HECHO] En Argentina, el homicidio simple se castiga con 8 a 25 años de prisión, y el culposo con 1 a 5, según explica iProfesional. El dolo eventual implica que la persona previó la posibilidad de la muerte y siguió adelante; el homicidio culposo se refiere a la negligencia.

## Por qué siguen libres

[HECHO] Los condenados permanecerán en libertad hasta que la sentencia quede firme, según Infobae y A24. Las defensas anunciaron que apelarán, de acuerdo con Periodista Digital y Elonce.

## Cronología

[HECHO] Maradona murió el 25 de noviembre de 2020, a los 60 años. Un primer juicio fue anulado el 29 de mayo de 2025, tras la recusación de la jueza Julieta Makintach por su participación en un documental sobre el caso, según Telemundo y La Capital.

## Qué sigue

[ANÁLISIS] El fallo no cierra el caso: lo traslada a los tribunales de apelación, donde se discutirá sobre todo si hubo dolo o negligencia. De esa diferencia depende que Luque, Cosachov y Forlini enfrenten penas altas o mucho menores. Más allá del nombre de la víctima, la sentencia manda un mensaje sobre la internación domiciliaria: quien acepta coordinarla responde por ella.`,
    context: "Maradona fue campeón del mundo con Argentina en México 1986 y dirigió a Dorados de Sinaloa entre 2018 y 2019.",
    whyItMatters: "Es una de las sentencias por responsabilidad médica de mayor visibilidad en América Latina.",
    consequences: "Se abre la etapa de apelaciones, que puede confirmar, reducir o revocar las condenas.",
    mexicoImpact: "El caso tiene eco en México, donde ganó el Mundial de 1986 y donde trabajó como entrenador en Culiacán.",
    mapEvent: { lat: -34.4708, lng: -58.5286, kind: "evento", label: "San Isidro, Buenos Aires" },
    sources: [
      src("Infobae — Condenaron a Luque, Cosachov y al resto de los acusados por homicidio, pero no irán presos", "https://www.infobae.com/sociedad/policiales/2026/12/22/juicio-por-la-muerte-de-maradona-condenaron-al-neurocirujano-luque-y-a-la-psiquiatra-cosachov-por-homicidio-pero-no-iran-presos/"),
      src("Ámbito — Condenan a Leopoldo Luque a 10 años de prisión y a Agustina Cosachov a 9 años", "https://www.ambito.com/informacion-general/juicio-la-muerte-maradona-este-martes-se-conoce-el-el-veredicto-ocho-meses-proceso-n6358203"),
      src("Cadena 3 — Luque, Cosachov y los otros cuatro acusados fueron condenados por unanimidad", "https://www.cadena3.com/noticia/juntos/caso-maradona-luque-cosachov-y-los-otros-cuatro-acusados-fueron-condenados-por-unanimidad_623643"),
      src("iProfesional — Juicio por muerte de Maradona: condenaron a todos los acusados", "https://www.iprofesional.com/legales/473039-juicio-muerte-maradona-penas-durisimas-veredicto-final"),
      src("iProfesional — Qué es el dolo eventual y qué es el homicidio culposo", "https://iprofesional.com/legales/473046-muerte-diego-maradona-que-es-dolo-eventual-y-que-homicidio-culposo"),
      src("ESPN — Juicio por la muerte de Diego Maradona: las condenas a los acusados", "https://espndeportes.espn.com/futbol/nota/_/id/17668140/diego-maradona-muerte-juicio-sentencia-veredicto-condena-medico-luque"),
      src("El Destape — Una por una, las condenas a todos los imputados", "http://www.eldestapeweb.com/sociedad/juicio-muerte-maradona-condenas-todos-imputados-20261222122904"),
      src("A24 — Por qué Luque y Cosachov seguirán en libertad pese a ser condenados", "https://www.a24.com/policiales/juicio-la-muerte-maradona-que-luque-cosachov-y-forlini-seguiran-libertad-pese-ser-condenados-n1628450"),
      src("Periodista Digital — Condenas de hasta diez años por su muerte, a la espera de la apelación", "https://www.periodistadigital.com/deportes/20261223/maradona-condenas-diez-anos-muerte-espera-apelacion-noticia-689405279610/"),
      src("Elonce — Condenaron a los seis acusados con penas de hasta diez años", "https://www.elonce.com/sociedad/juicio-por-la-muerte-de-maradona-condenaron-a-los-seis-acusados-con-penas-de-hasta-diez-anos.htm"),
      src("Perfil — Quiénes son los seis condenados por la muerte de Maradona y por qué ninguno irá preso por ahora", "https://www.perfil.com/sociedad/quienes-son-los-seis-condenados-por-la-muerte-de-maradona-a4dTv0K6XktG"),
      src("Telemundo — Una corte de Argentina declara nulo el juicio por la muerte de Maradona (2025)", "https://www.telemundo.com/noticias/noticias-telemundo/internacional/una-corte-de-argentina-declara-nulo-el-juicio-por-la-muerte-de-maradon-rcna209764"),
      src("La Capital — Declaran nulo el juicio por la muerte de Maradona y recusan a la jueza Makintach (2025)", "https://www.lacapital.com.ar/informacion-general/declaran-nulo-el-juicio-la-muerte-maradona-y-recusan-la-jueza-julieta-makintach-n10198835.html/amp"),
    ],
    authorName: DESK, authorRole: "América Latina",
  },
  {
    at: "2026-12-23T01:55:00Z", slug: "spacex-starship-vuelo-16-captura-nave-recuperacion-completa-cohete-orbital", kind: "noticia",
    title: "SpaceX recupera por primera vez un cohete orbital completo tras el vuelo 16 de Starship",
    subtitle: "La torre de Starbase atrapó el lunes el propulsor y el martes la nave, que antes puso en órbita 24 satélites Starlink.",
    category: "tecnologia", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "MEX"], tags: ["SpaceX", "Starship", "Starlink", "Starbase", "espacio", "Artemis"],
    summary: [
      "La nave Ship 43 regresó de la órbita y fue capturada por la torre de lanzamiento el martes.",
      "El propulsor Super Heavy había sido atrapado el lunes, minutos después del despegue.",
      "Es la primera vez que se recuperan ambas etapas en la misma misión.",
    ],
    body: `[HECHO] SpaceX capturó el martes 22 de diciembre la nave superior de Starship con los brazos mecánicos de su torre de lanzamiento en Starbase, Texas, y completó la primera recuperación total de un cohete orbital, según Space.com y GSM Global News.

[HECHO] La primera etapa, el propulsor Super Heavy, había vuelto a la misma torre el lunes, unos seis minutos y medio después del despegue, según SpaceQ y Satnews. La nave permaneció en órbita casi un día antes de regresar.

## Qué llevaba

[HECHO] La misión, la número 16 del programa, desplegó 24 satélites Starlink, según Satnews y Spacepolicyonline. Son de la nueva generación V3.

## Por qué es distinto

[HECHO] SpaceX ya había atrapado propulsores en vuelos anteriores, pero era la primera vez que lo lograba con uno de la versión 3, según Spaceflight Now y SpaceQ. Nunca antes se habían recuperado las dos etapas de una misma misión, de acuerdo con Space.com y Compound.

[ANÁLISIS] En los cohetes parcialmente reutilizables, la etapa superior se pierde en cada viaje. Recuperar todo el vehículo abre la puerta a bajar costos, pero recuperar no es lo mismo que reutilizar. Falta saber en qué estado quedó la nave tras el reingreso y cuánto trabajo exige volver a lanzarla.

## Qué sigue

[HECHO] Entre los próximos pasos están los lanzamientos desde Florida y las pruebas de reabastecimiento de combustible en órbita, según Nacionale y Compound.

[ANÁLISIS] Esa última prueba es la que más importa para la Luna: el módulo lunar que la NASA contrató a SpaceX necesita cargar combustible en el espacio. El resultado de esta semana da confianza al programa, pero no resuelve esa parte. La empresa tendrá que demostrar que puede repetir la maniobra con frecuencia y sin incidentes.`,
    context: "Starship es el cohete más grande y potente construido hasta ahora. La NASA eligió una versión para llevar astronautas a la superficie lunar dentro del programa Artemis.",
    whyItMatters: "Un cohete totalmente reutilizable podría abaratar el acceso al espacio y ampliar la ventaja de SpaceX sobre sus competidores.",
    consequences: "Aumentará la presión para que otras empresas y agencias aceleren sus propios sistemas reutilizables.",
    mexicoImpact: "Starbase está a pocos kilómetros de la frontera con Matamoros, Tamaulipas. Más vuelos significan más ruido, cierres y vigilancia ambiental en esa zona.",
    mapEvent: { lat: 25.9972, lng: -97.1561, kind: "evento", label: "Starbase, Texas" },
    sources: [
      src("Space.com — SpaceX achieves 'holy grail of rocketry' with back-to-back Starship landings", "https://www.space.com/space-exploration/launches-spacecraft/spacex-starship-flight-16-ship-upper-stage-chopsticks-catch-starbase"),
      src("GSM Global News — Tower Catches Starship Ship 43 as Flight 16 Completes First Full Recovery", "https://gsmglobalnews.com/article/d20261222-starship16catch1.html"),
      src("Compound — SpaceX Catches Starship Ship 43: First Full Rocket Recovery Explained", "https://compound.ie/news/spacex-starship-ship-catch-flight-16/"),
      src("SpaceQ — SpaceX catches its first V3 booster on Starship Flight 16", "https://spaceq.ca/starship-flight-16-first-v3-booster-catch/"),
      src("Satnews — SpaceX Catches Version 3 Super Heavy Booster, Deploys 24 Starlink Satellites", "https://satnews.com/2026/12/22/spacex-catches-version-3-super-heavy-booster-on-starship-flight-16-deploys-24-starlink-satellites/"),
      src("Spacepolicyonline — Starship Flight 16 Lifts Off, Booster Returns for a Catch", "https://spacepolicyonline.com/news/starship-flight-16-lifts-off-booster-returns-for-a-catch/"),
      src("Spaceflight Now — SpaceX catches first Version 3 Super Heavy booster on Starship Flight 16", "https://spaceflightnow.com/2026/12/20/live-coverage-spacex-attempts-full-rocket-recovery-with-starship-flight-16/"),
      src("Nacionale — What's next for Starship after Flight 16?", "https://www.nacionale.com/en/articles/whats-next-for-starship-after-flight-16-florida-launch-refueling-artemis"),
    ],
    authorName: DESK, authorRole: "Tecnología",
  },
];

export default day;
