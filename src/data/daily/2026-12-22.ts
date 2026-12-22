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
      "Sigue su proceso en libertad; Sheinbaum y el gobernador Lemus pidieron explicaciones a la Fiscalía.",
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
    updatedAt: "2026-12-22T19:55:00Z", developing: true, authorName: DESK, authorRole: "México",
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
    at: "2026-12-22T19:55:00Z", slug: "huties-reivindican-ataques-uthmaniyah-aramco-riad-brent-sube-3-por-ciento", kind: "noticia",
    title: "Los hutíes dicen haber atacado una planta de gas y a Aramco en Arabia Saudita; el Brent sube cerca de 3%",
    subtitle: "Riad no ha confirmado daños. El crudo de referencia superó los 93 dólares durante la sesión y encadena cinco jornadas de alzas.",
    category: "energia", regions: ["medio-oriente"], countries: ["SAU", "YEM"], tags: ["hutíes", "Arabia Saudita", "Aramco", "Brent", "petróleo", "Uthmaniyah"],
    summary: [
      "Los hutíes reivindicaron ataques contra la planta de gas de Uthmaniyah, instalaciones de Aramco en Riad y el puerto de Jazán.",
      "Las autoridades saudíes no habían respondido a esas afirmaciones en los reportes consultados.",
      "El Brent subía alrededor de 3% y rebasaba los 93 dólares por barril.",
    ],
    body: `[HECHO] Los hutíes de Yemen reivindicaron el martes 22 de diciembre ataques contra la planta de gas de Uthmaniyah, en el este de Arabia Saudita, instalaciones de la petrolera Aramco en Riad y el puerto de Jazán, según The Jerusalem Post, Middle East Eye y Türkiye Today.

[DECLARACIÓN: los hutíes] El grupo asegura que la planta de Uthmaniyah recibió un impacto directo que provocó un incendio, según Türkiye Today y Nation Press.

[EN DESARROLLO] No hay confirmación independiente de esos daños. Las autoridades saudíes no habían respondido a las afirmaciones, según Voice of Emirates y Türkiye Today.

## La reacción del petróleo

[HECHO] El Brent subía alrededor de 3% y superaba los 93 dólares por barril durante la sesión, según Herqles y Yahoo Finance. Sería su quinta alza consecutiva, de acuerdo con FXStreet y Herqles. Son precios intradía, no de cierre.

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
    ],
    developing: true, authorName: DESK, authorRole: "Energía",
  },
  {
    at: "2026-12-22T19:55:00Z", slug: "peru-huaico-san-gaban-puno-buses-carretera-interoceanica-23-muertos", kind: "noticia",
    title: "Un huaico arrastra dos autobuses en Puno, Perú; el gobierno reporta 23 muertos",
    subtitle: "El alud cayó el lunes por la noche sobre la carretera Interoceánica Sur, en San Gabán. Los balances aún difieren y sigue la búsqueda.",
    category: "america-latina", regions: ["america-latina"], countries: ["PER"], tags: ["Perú", "Puno", "San Gabán", "huaico", "lluvias", "desastres"],
    eventDate: "2026-12-22T04:00:00Z",
    summary: [
      "Un alud de lodo y piedras arrastró varios vehículos, entre ellos dos autobuses interprovinciales.",
      "El ministro Marco Vinelli informó de 23 fallecidos; un balance policial anterior hablaba de tres.",
      "La carretera Interoceánica quedó bloqueada y continúan las labores de búsqueda.",
    ],
    body: `[HECHO] Un huaico, como se llama en Perú a los aludes de lodo y piedras, arrastró el lunes 21 de diciembre por la noche varios vehículos en la carretera Interoceánica Sur, en el distrito de San Gabán, región de Puno, según RPP, La República y la agencia Andina. Entre ellos había dos autobuses interprovinciales.

[HECHO] El ministro peruano Marco Vinelli informó de 23 fallecidos, según RPP y Crónica Viva. Diario Correo y Trome publican la misma cifra de muertes.

## Las cifras no coinciden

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
];

export default day;
