import { DESK, INVEST, photo, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  {
    at: "2026-12-28T12:56:00Z", slug: "eu-ataca-cuba-puerto-la-habana-f-35-drones-misiles-diaz-canel-un-herido", kind: "noticia", featured: true,
    title: "Estados Unidos ataca el puerto de La Habana; Cuba reporta un herido y habla de «golpe limitado»",
    subtitle: "Trump dice que destruyó un programa de drones y misiles. Díaz-Canel lo niega y pone a las fuerzas armadas en plena disposición combativa.",
    category: "ultima-hora", regions: ["america-latina", "estados-unidos-canada", "mexico"], countries: ["CUB", "USA", "MEX"], tags: ["Cuba", "Estados Unidos", "Trump", "Pete Hegseth", "Díaz-Canel", "F-35", "La Habana"],
    summary: [
      "El ataque ocurrió en la madrugada del lunes 28 de diciembre y lo ejecutaron aviones F-35.",
      "Washington y La Habana describen de forma distinta el lugar atacado.",
      "Trump dice que no busca más ataques, pero amenaza con uno mayor si Cuba responde.",
    ],
    body: `[HECHO] Estados Unidos atacó instalaciones en el puerto de La Habana en la madrugada de este lunes 28 de diciembre. Lo anunció Donald Trump en Truth Social y lo confirmó después el gobierno cubano, según NBC News, ABC News e Infobae.

[HECHO] La operación estuvo a cargo del Comando Sur y la realizaron cazas F-35, de acuerdo con el secretario de Guerra, Pete Hegseth, citado por The Defense Post y ABC News.

## Qué dice Washington

[DECLARACIÓN: Donald Trump] El presidente habló de un «ataque de precisión» para eliminar el programa ofensivo de drones y misiles de Cuba. Dijo que se alcanzaron una instalación militar y un astillero naval, según ABC News y The Defense Post.

[DECLARACIÓN: Pete Hegseth] Prometió una respuesta abrumadora si hay represalias, según Daily Beirut y Nicaragua Investiga.

## Qué dice La Habana

[DECLARACIÓN: Miguel Díaz-Canel] El presidente cubano lo llamó un golpe limitado, pero totalmente injustificado. Informó de una persona herida y de un incendio ya apagado, según Infobae, RPP y CiberCuba.

[DECLARACIÓN: Miguel Díaz-Canel] Sostuvo que el blanco fue una instalación del sistema empresarial de las Fuerzas Armadas y negó que Cuba tenga o desarrolle armas ofensivas para atacar a Estados Unidos. También dijo que las tropas están listas para repeler otra agresión, según CiberCuba y ABC (Australia).

## Lo que no está claro

[EN DESARROLLO] No hay verificación independiente de que en el sitio se fabricaran o guardaran drones de ataque. Hegseth difundió imágenes, pero la versión procede solo de funcionarios estadounidenses. El balance de un herido procede solo del gobierno cubano.

## Aviación y Congreso

[HECHO] La autoridad aérea de Estados Unidos (FAA) prohibió a las aerolíneas de ese país volar en la región de La Habana. American Airlines canceló sus 24 vuelos del día con Cuba, según Daily Letter e Inquisitr. La medida no se aplica a compañías extranjeras.

[HECHO] Varios legisladores cuestionaron la operación o pidieron explicaciones porque no hubo autorización del Congreso, según Al Jazeera, CBS News y Law Commentary.

## Qué sigue

[DECLARACIÓN: Donald Trump] Dijo que no busca más ataques, según The Times of Israel y The Week, aunque advirtió a Cuba contra cualquier represalia, según MS NOW.

[ANÁLISIS] Ambos gobiernos dejaron abierta una salida. Washington presenta el golpe como puntual y La Habana lo llama limitado. El riesgo está en un incidente posterior, porque los dos se comprometieron en público a responder.

[ANÁLISIS] La cena de Trump con mandatarios del Escudo de las Américas, prevista para el martes 29, pasa a ser la primera prueba del respaldo regional al ataque.`,
    context: "Trump había dicho el 24 de diciembre que decidiría en las próximas semanas si actuaba contra Cuba. En los días previos llegaron aviones cisterna a Florida y el domingo habló de una «oportunidad de liberar a Cuba».",
    whyItMatters: "Convierte una amenaza de semanas en un ataque militar directo contra la capital cubana, a unos cientos de kilómetros de México.",
    consequences: "Puede haber represalias, más ataques, una disputa en el Congreso estadounidense y un choque diplomático en América Latina.",
    mexicoImpact: "México condenó el ataque y activó la atención consular para sus ciudadanos en la isla. Una escalada afectaría la migración, los vuelos y la navegación en el Caribe mexicano.",
    mapEvent: { lat: 23.1330, lng: -82.3400, kind: "conflicto", label: "Puerto de La Habana, Cuba (ubicación aproximada)" },
    sources: [
      src("NBC News — Live updates: U.S. launches 'precision' strike against Cuba, Trump says", "https://www.nbcnews.com/world/cuba/live-blog/live-updates-us-launches-precision-strike-cuba-trump-rcna616709"),
      src("ABC News — US launches 'precision strike against Cuba,' Trump says", "https://abcnews.com/International/us-launches-precision-strike-cuba-trump/story?id=139204908"),
      src("The Defense Post — US Strikes Havana Port Facility It Says Built Cuban Attack Drones", "https://thedefensepost.com/2026/12/28/us-cuba-havana-strike/"),
      src("Infobae — Díaz-Canel dijo que el ataque de EEUU en La Habana dejó un herido y provocó daños a la infraestructura estatal", "https://www.infobae.com/america/america-latina/2026/12/28/diaz-canel-dijo-que-el-ataque-de-eeuu-en-la-habana-dejo-un-herido-y-provoco-danos-a-la-infraestructura-estatal/"),
      src("RPP — Cuba confirma un herido tras el ataque de EE.UU.", "https://rpp.pe/mundo/norteamerica/cuba-confirma-un-herido-tras-el-ataque-de-eeuu-noticia-1724650"),
      src("CiberCuba — Díaz-Canel denuncia «golpe limitado de EE.UU.» contra una instalación de las FAR", "https://www.cibercuba.com/noticias/2026-12-28-u1-e199370-s27061-nid349337-diaz-canel-denuncia-golpe-limitado-eeuu-contra"),
      src("ABC (Australia) — Live: US launches 'precision strike' against Cuba", "https://www.abc.net.au/news/2026-12-28/trump-launches-a-precision-strike-against-cuba/107541404"),
      src("Al Jazeera — US launches strike against Cuba, Trump says", "https://www.aljazeera.com/news/2026/12/28/trump-says-us-launched-strike-against-cuba"),
      src("CBS News — U.S. military launches strikes against Cuba following weeks of anticipated action", "https://www.cbsnews.com/news/cuba-us-military-strikes/"),
      src("Law Commentary — Trump Announces U.S. Military Strike Against Cuba", "https://www.lawcommentary.com/articles/trump-us-military-strike-cuba"),
      src("MS NOW — U.S. launches military strike in Havana as Trump warns against retaliation", "https://www.ms.now/liveblog/us-strikes-cuba-trump-live-updates"),
      src("Daily Beirut — Hegseth Details Cuba Strikes, Vows Overwhelming Response", "https://dailybeirut.com/en/world/hegseth-reveals-details-cuba-strikes-vows-overwhelming-response/"),
      src("Nicaragua Investiga — EE.UU. ataca Cuba y destruye astillero y almacenes de drones con cazas F-35", "https://nicaraguainvestiga.com/portada/176495-en-vivo-ee-uu-ataca-cuba-y-destruye-astillero-y-almacenes-de-drones-con-cazas-f-35-en-la-habana/"),
      src("The Times of Israel — Trump says no more attacks on Cuba planned", "https://timesofisrael.com/liveblog_entry/trump-says-no-more-attacks-on-cuba-planned"),
      src("The Week — Trump says US not looking for more strikes on Cuba; what images shared by Hegseth show", "https://www.theweek.in/news/world/2026/12/28/trump-says-us-not-looking-for-more-strikes-on-cuba-what-the-images-by-hegseth-show.html"),
      src("Daily Letter — American Cancels 24 Cuba Flights as FAA Bars US Airlines From Cuban Airspace", "https://dailyletter.us/story/american-cancels-all-24-cuba-flights-faa-bars-us-airlines-cuban-airspace-12-hours"),
      src("Inquisitr — American Airlines cancels all 24 Cuba flights after FAA ban", "https://www.inquisitr.com/american-airlines-cancels-cuba-flights-faa-ban/"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-28T12:56:00Z", slug: "sheinbaum-rechaza-ataque-eu-cuba-fuerza-no-puede-sustituir-derecho-onu-consular", kind: "noticia", featured: true,
    title: "Sheinbaum rechaza el ataque a Cuba: «La fuerza no puede sustituir al derecho»",
    subtitle: "La presidenta pide a la ONU actuar y promete mantener la ayuda humanitaria. La embajada en La Habana ofrece protección consular a mexicanos.",
    category: "politica-mexicana", regions: ["mexico", "america-latina", "estados-unidos-canada"], countries: ["MEX", "CUB", "USA"], tags: ["Claudia Sheinbaum", "Cuba", "SRE", "ONU", "protección consular", "política exterior"],
    summary: [
      "México rechazó el ataque estadounidense contra La Habana horas después de que ocurriera.",
      "Sheinbaum pidió a Naciones Unidas actuar para preservar la paz.",
      "La embajada y el consulado mantienen contacto con los mexicanos en la isla.",
    ],
    body: `[HECHO] La presidenta Claudia Sheinbaum rechazó este lunes 28 de diciembre el ataque militar de Estados Unidos contra Cuba y pidió a las Naciones Unidas que actúen, según Infobae México, Excélsior y Diario Red.

[DECLARACIÓN: Claudia Sheinbaum] «La fuerza no puede sustituir al derecho», afirmó, según Excélsior e Infobae México. También sostuvo que las armas no pueden imponerse, de acuerdo con López-Dóriga Digital.

[DECLARACIÓN: Claudia Sheinbaum] Aseguró que México seguirá enviando asistencia humanitaria al pueblo cubano, según La Opinión y Cambio Colombia, que además recoge el ofrecimiento de México como puente de diálogo.

## Si hay mexicanos en la isla

[HECHO] La Embajada y el Consulado de México en La Habana informaron que mantendrán comunicación con los connacionales y darán protección consular cuando haga falta, según Milenio, El Heraldo de México y Enfoque Noticias.

Los datos de contacto vigentes están en la página oficial de la embajada: embamex.sre.gob.mx/cuba. Antes de viajar conviene confirmar el vuelo con la aerolínea.

## De la advertencia a la condena

[HECHO] Un día antes, la Secretaría de Relaciones Exteriores había publicado un comunicado de rechazo a cualquier intervención militar en la isla. El ataque ocurrió pocas horas después.

[ANÁLISIS] Hay un cambio de grado. El domingo México rechazaba una amenaza sin mencionar a Estados Unidos. El lunes la presidenta rechaza un hecho consumado de su principal socio comercial y pide que intervenga la ONU.

## El margen de México

[ANÁLISIS] El llamado a la ONU tiene un límite evidente: Washington puede vetar cualquier resolución en el Consejo de Seguridad. El efecto será sobre todo político, al sumar a México al grupo de países que condenan la operación.

[ANÁLISIS] Lo delicado es la relación bilateral. El gobierno mexicano negocia con Washington en comercio, seguridad y migración. Hasta ahora el mensaje se concentra en principios, como la no intervención, y no anuncia medidas contra Estados Unidos.

## Qué sigue

[ANÁLISIS] Hay tres asuntos por observar: si Washington responde a la postura mexicana, si la ayuda a Cuba enfrenta nuevos obstáculos y si los países de la región acuerdan una posición común. Las diferencias ya son visibles, porque Argentina respaldó el ataque y Brasil lo condenó.`,
    context: "México nunca rompió relaciones con Cuba y le envía alimentos y otros insumos. La no intervención y la solución pacífica de las controversias son principios de política exterior de la Constitución mexicana.",
    whyItMatters: "Coloca a México en desacuerdo abierto con Washington por una acción militar en el Caribe.",
    consequences: "Puede añadir tensión a la agenda bilateral y elevar el papel de México como posible interlocutor.",
    mexicoImpact: "Afecta de forma directa a los mexicanos que están en Cuba, a los viajes a la isla y a la relación con Estados Unidos.",
    heroImage: photo("zocalo", "Zócalo de la Ciudad de México y Palacio Nacional. Foto de archivo, no corresponde a la fecha de la nota."),
    sources: [
      src("Infobae México — Sheinbaum rechaza ataque militar de Estados Unidos contra Cuba y exhorta a la ONU", "https://www.infobae.com/mexico/2026/12/28/sheinbaum-rechaza-ataque-militar-de-estados-unidos-contra-cuba-y-exhorta-a-la-onu-la-fuerza-no-puede-sustituir-al-derecho/"),
      src("Excélsior — Sheinbaum rechaza ataque de EU a Cuba: «La fuerza no puede sustituir al derecho»", "https://www.excelsior.com.mx/nacional/sheinbaum-rechaza-ataque-eu-cuba-fuerza-no-puede-sustituir-derecho"),
      src("Diario Red — Claudia Sheinbaum rechaza el ataque militar de Estados Unidos contra Cuba y exhorta a la ONU a actuar", "https://www.diario-red.com/america-latina/mexico/claudia-sheinbaum-rechaza-ataque-militar-estados-unidos-cuba-exhorta-onu-actuar/20261228134502082756.html"),
      src("López-Dóriga Digital — Sheinbaum condena ataque de EE.UU. a Cuba; «las armas no pueden imponerse», dice", "https://lopezdoriga.com/nacional/sheinbaum-condena-ataque-de-ee-uu-a-cuba-las-armas-no-pueden-imponerse-dice/"),
      src("La Opinión — Claudia Sheinbaum rechaza el ataque de EE.UU. a Cuba y promete asistencia humanitaria", "https://laopinion.com/2026/12/28/claudia-sheinbaum-rechaza-el-ataque-de-ee-uu-a-cuba-y-promete-asistencia-humanitaria/"),
      src("Cambio Colombia — México pide a la ONU actuar y se ofrece como puente de diálogo", "https://cambiocolombia.com/internacional/articulo/2026/12/sheinbaum-rechaza-ataque-de-estados-unidos-a-cuba-mexico-pide-a-la-onu-actuar"),
      src("Milenio — México ofrece protección consular en Cuba tras ataque militar de EU", "https://www.milenio.com/internacional/mexico-ofrece-proteccion-consular-cuba-ataque-militar-eu"),
      src("El Heraldo de México — Embajada de México en Cuba se encuentra lista para ayudar a connacionales", "https://heraldodemexico.com.mx/nacional/2026/12/28/embajada-de-mexico-en-cuba-se-encuentra-lista-para-ayudar-a-connacionales-tras-bombardeo-a-la-habana-2939836.html"),
      src("Enfoque Noticias — México activa canales de protección consular para mexicanos en Cuba", "https://enfoquenoticias.com.mx/noticias/mexico-proteccion-consular-mexicanos-cuba-contactos-emergencia"),
    ],
    authorName: DESK, authorRole: "Política",
  },
  {
    at: "2026-12-28T12:56:00Z", slug: "reacciones-ataque-cuba-china-rusia-brasil-condenan-milei-respalda", kind: "noticia",
    title: "China, Rusia y Brasil condenan el ataque a Cuba; Milei lo respalda",
    subtitle: "Pekín pide a Washington detener sus operaciones y Brasilia habla de una violación flagrante del derecho internacional. América Latina queda dividida.",
    category: "diplomacia", regions: ["america-latina", "china-asia-pacifico", "rusia-ucrania"], countries: ["CUB", "CHN", "RUS", "BRA", "ARG"], tags: ["Cuba", "China", "Rusia", "Brasil", "Javier Milei", "Itamaraty", "ONU"],
    summary: [
      "China exige el fin de las operaciones militares, el bloqueo y las sanciones contra la isla.",
      "Rusia habla de una agresión sin provocación.",
      "El presidente argentino, Javier Milei, respaldó el ataque.",
    ],
    body: `[HECHO] El ataque de Estados Unidos contra instalaciones en La Habana provocó este lunes 28 de diciembre la condena de China, Rusia, Irán y Brasil, según Axios, LBC y O Liberal. Argentina es la excepción más visible en América Latina.

## China y Rusia

[DECLARACIÓN: Ministerio de Exteriores de China] Pekín condenó con firmeza el ataque y pidió a Washington detener de inmediato sus operaciones militares, el bloqueo y las sanciones contra Cuba, según el texto publicado por el propio ministerio y Global Times.

[DECLARACIÓN: gobierno de Rusia] Moscú lo calificó de agresión no provocada, según LBC y Demócrata. Axios informa que China y Rusia expresaron su apoyo a La Habana.

[HECHO] Irán también lo condenó, de acuerdo con LBC y Demócrata.

## América Latina, dividida

[DECLARACIÓN: Itamaraty] La cancillería brasileña condenó el ataque «en los términos más vehementes» y lo consideró una violación flagrante del derecho internacional, según O Liberal y Fan F1. Pidió diálogo, según Agora RN.

[HECHO] El presidente argentino, Javier Milei, respaldó la operación con un mensaje en X, según La Nación y Julio Astillero.

[HECHO] México rechazó el ataque y pidió a la ONU actuar, como informa Argus Global 360 en una nota aparte.

## Europa

[HECHO] Italia llamó a evitar una escalada, según Demócrata y Al Momento.

[EN DESARROLLO] En los reportes consultados no aparece todavía una posición oficial de la Unión Europea. Tampoco hay constancia de que se haya convocado una sesión del Consejo de Seguridad.

## Qué significa

[ANÁLISIS] Las condenas son amplias, pero en los reportes consultados ningún gobierno ofrece apoyo militar a Cuba. China y Rusia elevan el costo diplomático para Washington sin comprometerse a más.

[ANÁLISIS] Para Moscú hay una contradicción evidente: invoca la soberanía de un Estado miembro de la ONU mientras mantiene su invasión de Ucrania.

[ANÁLISIS] En América Latina el ataque obliga a definirse. Brasil y México, las dos mayores economías de la región, están en contra. Los gobiernos cercanos a Trump tendrán que elegir entre respaldarlo en público, como Milei, o guardar silencio.

## Qué sigue

[ANÁLISIS] La cena de Trump con mandatarios aliados del Escudo de las Américas, prevista para el martes 29, mostrará cuántos están dispuestos a apoyarlo. En la ONU, el derecho de veto de Estados Unidos hace muy improbable una resolución vinculante.`,
    context: "Estados Unidos atacó en la madrugada del lunes el puerto de La Habana. Afirma que destruyó un programa de drones y misiles; Cuba lo niega.",
    whyItMatters: "Mide el costo diplomático para Washington y muestra la división política de América Latina.",
    consequences: "El ataque puede complicar otras negociaciones de Estados Unidos con China y Rusia, y dificultar una posición regional común.",
    mexicoImpact: "México y Brasil coinciden en la condena, lo que podría facilitar una iniciativa conjunta. También los expone a la presión de Washington.",
    mapEvent: { lat: 23.1136, lng: -82.3666, kind: "diplomacia", label: "La Habana, Cuba" },
    sources: [
      src("Ministerio de Exteriores de China — Spokesperson's Remarks on U.S. Strike on Cuba", "https://www.fmprc.gov.cn/mfa_eng/xw/fyrbt/202612/t20261228_12087549.html"),
      src("Global Times — China strongly condemns US strike on Cuba, urges immediate halt to coercion", "https://www.globaltimes.cn/page/202612/1377052.shtml"),
      src("Axios — China, Russia condemn U.S. strikes on Cuba, pledge support for Havana", "https://www.axios.com/2026/12/28/china-russia-cuba-us-strikes"),
      src("LBC — 'Unprovoked act of aggression': Iran, China and Russia blast US strike on Cuba", "https://www.lbc.co.uk/article/iran-russia-cuba-strikes-5HjdpyJ_2/"),
      src("O Liberal — Em nota do Itamaraty, Brasil condena ataques dos EUA a Cuba (en portugués)", "https://www.oliberal.com/mundo/em-nota-do-itamaraty-brasil-condena-nos-mais-veementes-termos-ataques-dos-eua-a-cuba-1.1207713"),
      src("Fan F1 — Itamaraty condena ataque dos EUA contra Cuba: «flagrante violação do direito internacional» (en portugués)", "https://fanf1.com.br/2026/12/28/itamaraty-condena-ataque-dos-eua-contra-cuba-e-classifica-como-flagrante-violacao-do-direito-internacional/"),
      src("Agora RN — Itamaraty condena ataque dos EUA a Cuba e pede diálogo (en portugués)", "https://agorarn.com.br/mundo/itamaraty-condena-ataque-eua-cuba-violacao-direito-internacional/"),
      src("La Nación — Milei respaldó el ataque de Estados Unidos a Cuba", "https://www.lanacion.com.ar/politica/milei-respaldo-el-ataque-de-estados-unidos-a-cuba-es-un-imperativo-categorico-nid28122026/"),
      src("Julio Astillero — Ministro de Brasil condena ofensiva de EU; Milei la respalda", "https://julioastillero.com/reacciones-america-latina-ataque-cuba-brasil-condena-milei-respalda/"),
      src("Demócrata — La comunidad internacional reacciona al ataque de Estados Unidos contra Cuba", "https://democrata.es/internacional/comunidad-internacional-reacciona-ataque-estados-unidos-cuba-rusia-iran-condenan"),
      src("Al Momento — Rusia, China, Italia y otros países condenan ataques a Cuba", "https://almomento.net/rusia-sudafrica-italia-y-otros-paises-condenan-ataques-a-cuba/"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-28T12:56:00Z", slug: "mercados-ataque-cuba-oro-3600-plata-41-dolares-peso-brent-28-diciembre-2026", kind: "noticia",
    title: "El oro cae a unos 3,600 dólares y el peso amanece cerca de 20 por dólar tras el ataque a Cuba",
    subtitle: "Los futuros de Wall Street bajan ligeramente y el Brent sigue alrededor de 90 dólares. Un dólar firme pesa más que la búsqueda de refugio.",
    category: "trading", regions: ["mexico", "estados-unidos-canada"], countries: ["MEX", "USA"], tags: ["oro", "plata", "peso", "dólar", "Brent", "Wall Street", "Cuba"],
    summary: [
      "El oro y la plata bajan pese a la tensión en el Caribe.",
      "Las cotizaciones del dólar en México van de 19.85 a 19.97 pesos, según la fuente.",
      "Son datos de la mañana del lunes, no de cierre.",
    ],
    body: `[HECHO] Los mercados comenzaron la última semana del año con movimientos moderados después de que Estados Unidos atacara instalaciones en La Habana. Los futuros de Wall Street bajaron, según Benzinga y KXAN (AP). El contrato del S&P 500 perdía cerca de 0.3%, de acuerdo con AP.

## Oro y plata, a la baja

[HECHO] El oro al contado cotizaba alrededor de 3,600 dólares por onza la mañana del lunes: 3,601.06 según Yahoo Finance, 3,599.10 según Economies.com y 3,600.66 según The Hans India.

[HECHO] La plata rondaba entre 41.70 y 41.83 dólares, con una baja cercana a 2%, según FXStreet, Yahoo Finance y Economies.com.

[HECHO] Los reportes atribuyen la baja a un dólar firme y a la expectativa de nuevas alzas de tasas de la Reserva Federal, según The Hans India y Economies.com.

[ANÁLISIS] El oro suele subir cuando hay un conflicto. Que haya bajado indica que los operadores ven el ataque como un hecho limitado y que hoy las tasas pesan más. Esa lectura cambiaría si Cuba respondiera o si hubiera un segundo ataque.

## El peso

[EN DESARROLLO] Las fuentes no coinciden en la apertura. Infobae la sitúa en 19.96 pesos por dólar, con un alza de 0.56% frente al cierre previo de 19.85. Tribuna y ABC Noticias publican cotizaciones entre 19.85 y 19.97. No se da una cifra única.

[ANÁLISIS] En cualquier caso, el movimiento es pequeño. No hay señales de una salida brusca del peso por la crisis en el Caribe.

## Petróleo

[HECHO] El Brent se mantenía entre unos 90 y 91 dólares por barril, según The Rio Times, Free Press Journal y Garowe Online.

[HECHO] Irán afirmó que otros tres buques tanque chocaron con minas y se incendiaron cerca de Ormuz, según OilPrice y Middle East Eye. Son datos de la parte iraní; los medios no han podido verificarlos y Washington ha desmentido afirmaciones similares este mes.

## Asia

[HECHO] Las bolsas asiáticas bajaron, con las empresas de chips a la cabeza, según KXAN (AP) y DailyForex. El Nikkei operaba en torno a 60,000 puntos.

## Qué sigue

[ANÁLISIS] Con poco volumen por las fiestas, cualquier noticia puede exagerar los movimientos. Los dos focos son una posible respuesta cubana y la situación en Ormuz, que tiene un efecto mucho mayor sobre el petróleo.

${INVEST}`,
    context: "El oro perdió terreno en diciembre por la fortaleza del dólar y la perspectiva de tasas altas en Estados Unidos. El Brent cerró el jueves cerca de 90.80 dólares.",
    whyItMatters: "Es la primera lectura de los inversionistas sobre el riesgo económico del ataque.",
    consequences: "Si la crisis no crece, el efecto puede quedar en un día de volatilidad. Una escalada elevaría la demanda de activos de refugio.",
    mexicoImpact: "Un dólar cerca de 20 pesos encarece importaciones y favorece a quienes reciben remesas. La baja de la plata y el oro afecta a la minería mexicana.",
    heroImage: photo("oro2", "Lingote de oro de 400 onzas troy. Foto de referencia, no corresponde a la jornada descrita."),
    sources: [
      src("Benzinga — Dow Jones, S&P 500 Futures Fall After Trump Announces US Strike on Cuba", "https://benzinga.com/markets/equities/26/12/64444563/stock-market-today-dow-jones-sp-500-futures-fall-after-trump-announces-us-strike-on-cuba-smci-rklb-nvda-in-focus"),
      src("KXAN (AP) — World shares are mixed and US futures slip after US launches strikes on Cuba", "https://kxan.com/news/business/ap-business/ap-asian-shares-and-us-futures-slip-while-oil-prices-rise-as-a-tumultuous-year-winds-down"),
      src("Yahoo Finance — Gold Price Today on December 28, 2026", "https://finance.yahoo.com/markets/commodities/articles/gold-price-today-december-28-110950626.html"),
      src("Economies.com — Gold and silver decline amid renewed dollar strength", "https://www.economies.com/commodities/gold-news/gold-and-silver-decline-amid-renewed-dollar-strength-51375"),
      src("The Hans India — Gold, silver slide as firm dollar, US rate hike jitters weigh", "https://www.thehansindia.com/business/gold-silver-slide-as-firm-dollar-us-rate-hike-jitters-weigh-1156873"),
      src("Yahoo Finance — Silver Falls 1.75% on December 28, 2026", "https://finance.yahoo.com/markets/commodities/articles/silver-price-today-silver-falls-110944920.html"),
      src("FXStreet — Silver price today: falls on December 28", "https://www.fxstreet.com/news/silver-price-today-silver-falls-according-to-fxstreet-data-202612280930"),
      src("Infobae México — Dólar hoy en México: cotización de apertura del 28 de diciembre", "https://www.infobae.com/mexico/2026/12/28/dolar-hoy-en-mexico-cotizacion-de-apertura-del-28-de-diciembre/"),
      src("Tribuna — Precio del dólar hoy lunes 28 de diciembre en México", "https://tribuna.com.mx/mexico/2026/12/28/precio-del-dolar-hoy-lunes-28-de-diciembre-en-mexico-tipo-de-cambio-actual_740118/"),
      src("ABC Noticias — Precio del dólar hoy 28 de diciembre", "https://abcnoticias.mx/negocios/2026/12/28/precio-del-dolar-hoy-28-de-diciembre-en-cuanto-se-vende-en-mexico-299663.html"),
      src("The Rio Times — Brent Holds Near US$90 on Hormuz Tensions", "https://www.riotimesonline.com/brent-crude-near-us90-iran-talks-hormuz-tankers"),
      src("Free Press Journal — Brent Holds Near $91 Per Barrel Amid Strait Of Hormuz Tanker Attacks", "https://www.freepressjournal.in/business/brent-holds-near-91-per-barrel-amid-strait-of-hormuz-tanker-attacks-escalating-us-iran-tensions"),
      src("Garowe Online — Brent Eases Near $90 as U.S.-Iran Talks Hopes Offset Fresh Tanker Attacks", "https://www.garoweonline.com/en/business/markets/brent-eases-near-90-as-us-iran-talks-hopes-offset-fresh-tanker-attacks"),
      src("OilPrice — Iran Claims Three More Tankers Hit Mines in Hormuz", "https://oilprice.com/Latest-Energy-News/World-News/Iran-Claims-Three-More-Tankers-Hit-Mines-in-Hormuz.html"),
      src("Middle East Eye — Oil prices surge after IRGC says three tankers hit mines in Hormuz", "https://www.middleeasteye.net/live-blog/live-blog-update/oil-prices-surge-after-irgc-says-three-tankers-hit-mines-hormuz"),
      src("DailyForex — Forex Today 28/12: Asian Stocks Slip in Thin Holiday Trading", "https://www.dailyforex.com/forex-news/2026/12/forex-today-28-december-2026/253198"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-28T12:56:00Z", slug: "lavrov-rusia-no-aceptara-alto-fuego-permanente-ucrania-drones-kiev-28-diciembre", kind: "noticia",
    title: "Lavrov dice que Rusia no aceptará un alto el fuego permanente con Ucrania",
    subtitle: "El canciller sostiene que Kiev lo usaría para reagrupar sus fuerzas. La capital ucraniana sufrió otra noche de drones, sin víctimas reportadas.",
    category: "rusia-ucrania", regions: ["rusia-ucrania", "europa"], countries: ["RUS", "UKR"], tags: ["Serguéi Lavrov", "Ucrania", "Rusia", "alto el fuego", "Kiev", "drones"],
    summary: [
      "Lavrov habló en una entrevista con la agencia estatal rusa TASS.",
      "Afirma que las operaciones seguirán hasta que haya acuerdos.",
      "Un ataque diurno el domingo mató a una persona en Kiev.",
    ],
    body: `[HECHO] El ministro de Exteriores de Rusia, Serguéi Lavrov, descartó un alto el fuego permanente con Ucrania en una entrevista con la agencia estatal TASS, difundida este lunes 28 de diciembre. La recogen Yahoo News, SBS y Türkiye Today.

[DECLARACIÓN: Serguéi Lavrov] Argumentó que Kiev busca una pausa larga para reagrupar a sus fuerzas. Añadió que el trabajo militar sobre el terreno continuará mientras no haya acuerdos, según Türkiye Today y Anewz.

## Kiev, otra vez bajo ataque

[HECHO] Drones rusos alcanzaron Kiev en la noche del domingo al lunes. Causaron varios incendios y daños en un edificio no residencial, sin muertos ni heridos reportados, según Kyiv Post y h.ua.

[HECHO] El domingo, un ataque diurno contra un edificio de viviendas de la capital mató a una persona e hirió a varias, entre ellas un menor, según Ukrainska Pravda, The Kyiv Independent y Ukrinform.

[EN DESARROLLO] El número de heridos de ese ataque cambió a lo largo del día. Los reportes van de cuatro a ocho.

## Qué cambia

[HECHO] La tregua de Navidad, negociada con la mediación de Estados Unidos, terminó el viernes. Rusia reanudó los bombardeos a gran escala poco después.

[ANÁLISIS] La posición de Lavrov no es nueva: Moscú repite que quiere un acuerdo completo antes de callar las armas. Lo relevante es el momento. Al decirlo entre dos treguas cortas, deja claro que las pausas de fin de año no son el inicio de un cese definitivo.

[ANÁLISIS] Para Ucrania el problema es práctico. Una pausa breve permite reparar parte de la red eléctrica, pero también da tiempo a Rusia para acumular misiles y drones.

## La diplomacia sigue

[HECHO] El mismo lunes, Vladimir Putin recibió en el Kremlin al primer ministro de Eslovaquia, Robert Fico, con la guerra y la relación con Europa en la agenda, según Meduza y TASS.

## Qué sigue

[ANÁLISIS] La prueba inmediata es si se respetan las próximas pausas de 48 horas. Si fallan, la negociación entrará en 2027 con menos margen y con los ataques a la infraestructura energética en pleno invierno.`,
    context: "Rusia invadió Ucrania en febrero de 2022. Las treguas cortas de estas fiestas incluyeron acusaciones mutuas de violaciones.",
    whyItMatters: "Aleja la posibilidad de que las treguas de fin de año se conviertan en un cese duradero.",
    consequences: "Es probable que continúen los ataques contra ciudades y centrales eléctricas, y que aumente la presión sobre los mediadores.",
    mexicoImpact: "Una guerra prolongada mantiene la presión sobre los precios de la energía, los granos y los fertilizantes que México importa.",
    heroImage: photo("kremlin", "Panorámica del Kremlin de Moscú. Foto de archivo, no corresponde a la fecha de la nota."),
    sources: [
      src("Yahoo News — Russia won't agree to a permanent ceasefire, Lavrov tells TASS", "https://www.yahoo.com/news/articles/russia-wont-agree-permanent-ceasefire-040604858.html"),
      src("SBS — Russian FM Says No Permanent Ceasefire With Ukraine", "https://news.sbs.co.kr/english/article.do?news_id=N1008913307"),
      src("Türkiye Today — Lavrov says Russia won't accept permanent ceasefire with Ukraine", "https://www.turkiyetoday.com/world/lavrov-says-russia-wont-accept-permanent-ceasefire-with-ukraine-3235387"),
      src("Anewz — Russia says no to permanent ceasefire with Ukraine: TASS", "https://anewz.tv/world/world-news/28567/russia-says-no-to-permanent-ceasefire-with-ukraine-tass/news"),
      src("Kyiv Post — Russian Drone Attack Sparks 3 Fires Across Kyiv Overnight, Partly Destroying Building", "https://www.kyivpost.com/post/94073"),
      src("h.ua — Drone attack on Kyiv causes fires and damage, no overnight casualties", "https://en.h.ua/index.php/2026/12/28/kyiv-drone-attack-28-december"),
      src("Ukrainska Pravda — One killed and six injured, child among them, in Russian drone strike on residential building in Kyiv", "https://www.pravda.com.ua/eng/news/2026/12/27/8069614/"),
      src("The Kyiv Independent — Russian daytime drone strikes on Kyiv kill 1, injure 6, including child", "https://kyivindependent.com/russian-daytime-drone-strikes-on-kyiv-kill-1-injure-4-including-child-as-city-braces-for-mass-attack/"),
      src("Ukrinform — Eight injured, one killed in drone attacks on Kyiv", "https://www.ukrinform.net/rubric-ato/4199428-eight-injured-one-killed-in-drone-attacks-on-kyiv.html"),
      src("Meduza — Putin hosts Slovak Prime Minister Robert Fico at Kremlin", "https://meduza.io/en/news/2026/12/28/putin-hosts-slovak-prime-minister-robert-fico-at-kremlin-during-his-second-visit-to-russia-this-year"),
      src("TASS — Putin, Fico to discuss conflict in Ukraine in all details — Kremlin aide", "https://tass.com/politics/2242109"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-28T12:56:00Z", eventDate: "2026-12-27T12:00:00Z", slug: "sudan-retira-embajador-etiopia-acusa-aviones-ataque-frontera-gallabat", kind: "noticia",
    title: "Sudán llama a su embajador en Etiopía y la acusa de participar en ataques en su frontera",
    subtitle: "Jartum afirma que unos 5,000 combatientes entraron desde territorio etíope. Las acusaciones no se han verificado.",
    category: "africa", regions: ["africa"], countries: ["SDN", "ETH"], tags: ["Sudán", "Etiopía", "Fuerzas de Apoyo Rápido", "Gallabat", "Cuerno de África"],
    summary: [
      "El gobierno sudanés anunció la medida el domingo 27 de diciembre.",
      "Acusa a aviones etíopes de intervenir en un ataque en el este del país.",
      "Etiopía ha negado que los paramilitares operen desde su territorio.",
    ],
    body: `[HECHO] Sudán llamó a consultas a su embajador en Etiopía y acusó a aviones de ese país de participar en un ataque contra su frontera oriental, según la agencia Anadolu y The Defense Post. El anuncio se hizo el domingo 27 de diciembre en Jartum.

[DECLARACIÓN: gobierno de Sudán] Las autoridades sostienen que unos 5,000 combatientes cruzaron desde territorio etíope y que el ejército los rechazó, según Yeni Şafak y Türkiye Today.

[DECLARACIÓN: gobierno de Sudán] También acusa a Etiopía de dar apoyo militar directo a las Fuerzas de Apoyo Rápido (RSF), el grupo paramilitar que combate al ejército sudanés desde abril de 2023, según Anadolu y Türkiye Today.

## Lo que no está verificado

[EN DESARROLLO] Las acusaciones proceden solo del gobierno sudanés y no se han comprobado de forma independiente. Etiopía ha negado que las RSF operen desde su territorio.

## El antecedente

[HECHO] No es la primera vez este año. En mayo, Sudán ya había llamado a consultas a su embajador tras ataques con drones contra Jartum, que atribuyó a Etiopía y a Emiratos Árabes Unidos, según Al Jazeera y Africanews. Adís Abeba rechazó entonces la acusación.

[HECHO] Los dos países arrastran además una disputa por la zona agrícola de Al Fashaga, en la frontera.

## Por qué preocupa

[ANÁLISIS] La guerra de Sudán ha sido hasta ahora un conflicto interno con apoyos externos. La acusación de que aviones de otro Estado participaron en un ataque lo acerca a un enfrentamiento entre países.

[ANÁLISIS] A Etiopía tampoco le conviene un frente nuevo, por sus propias tensiones internas y su relación difícil con Eritrea. Eso puede contener la escalada, aunque un error en la frontera bastaría para acelerarla.

## Qué sigue

[ANÁLISIS] Hay que observar la respuesta oficial de Etiopía, si aparecen pruebas como imágenes o restos de aeronaves, y si la Unión Africana, que tiene su sede en Adís Abeba, intenta mediar. Sudán puede además llevar el caso ante la ONU.`,
    context: "La guerra entre el ejército sudanés y las RSF comenzó en abril de 2023 y ha causado una de las mayores crisis de desplazamiento del mundo.",
    whyItMatters: "Un choque directo entre Sudán y Etiopía extendería la guerra en una región clave para el mar Rojo y el Nilo.",
    consequences: "Podría cerrar pasos fronterizos, agravar la crisis de refugiados y sumar a otros países al conflicto.",
    mexicoImpact: "Sin efecto directo. Una mayor inestabilidad cerca del mar Rojo encarecería rutas marítimas ya afectadas por otros conflictos.",
    mapEvent: { lat: 12.9667, lng: 36.1500, kind: "conflicto", label: "Gallabat, frontera entre Sudán y Etiopía (ubicación aproximada)" },
    sources: [
      src("Anadolu — Sudan recalls ambassador to Ethiopia, accuses Ethiopian aircraft of attacking its territory", "https://aa.com.tr/en/world/sudan-recalls-ambassador-to-ethiopia-accuses-ethiopian-aircraft-of-attacking-its-territory/4172762"),
      src("The Defense Post — Sudan Recalls Envoy to Ethiopia, Says Ethiopian Aircraft Joined Border Attack", "https://thedefensepost.com/2026/12/28/sudan-recalls-ethiopia-ambassador/"),
      src("Yeni Şafak — Sudan Says 5,000 Fighters Attacked Border From Ethiopia", "https://en.yenisafak.com/world/sudan-says-5000-fighters-attacked-border-from-ethiopia-3727231"),
      src("Türkiye Today — Sudan accuses Ethiopia of backing 5,000 fighters in cross-border attack", "https://www.turkiyetoday.com/world/sudan-accuses-ethiopia-of-backing-5000-fighters-in-cross-border-attack-3235377"),
      src("Al Jazeera — Sudan blames Ethiopia, UAE for recent drone attacks: What we know", "https://www.aljazeera.com/news/2026/5/6/sudan-blames-ethiopia-uae-for-recent-drone-attacks-what-we-know"),
      src("Africanews — Sudan recalls ambassador to Ethiopia amid rising tensions", "https://www.africanews.com/2026/05/06/sudan-recalls-ambassador-to-ethiopia-amid-rising-tensions/"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-28T12:56:00Z", slug: "japon-renuncia-ministro-educacion-yoshihiro-seki-recaudacion-takaichi", kind: "breve",
    title: "Renuncia el ministro de Educación de Japón por un escándalo de recaudación política",
    subtitle: "Yoshihiro Seki es el segundo ministro que deja el gabinete de Sanae Takaichi en menos de tres meses.",
    category: "china-asia-pacifico", regions: ["china-asia-pacifico"], countries: ["JPN"], tags: ["Japón", "Yoshihiro Seki", "Sanae Takaichi", "PLD", "Emiko Takagai"],
    summary: [
      "Seki presentó su renuncia este lunes 28 de diciembre.",
      "Invitó a altos funcionarios a dar charlas en sus actos de recaudación.",
      "Lo sustituye la diputada Emiko Takagai.",
    ],
    body: `[HECHO] El ministro de Educación de Japón, Yoshihiro Seki, renunció este lunes 28 de diciembre por un escándalo relacionado con sus actos de recaudación política, según ABC News (AP), Jiji Press y Arab News Japan. La primera ministra, Sanae Takaichi, aceptó la dimisión.

[HECHO] El caso surgió porque funcionarios del gobierno fueron invitados a dar presentaciones en sus eventos para reunir fondos, según People's Daily y Arab News Japan.

[DECLARACIÓN: Yoshihiro Seki] El político reconoció las invitaciones, pero sostiene que no violó la ley, según los reportes de la renuncia.

[HECHO] Takaichi eligió para el puesto a la diputada Emiko Takagai, según Arab News Japan y Yahoo News (Reuters).

## Un segundo golpe

[HECHO] Seki es el segundo ministro que sale del gabinete. El de Agricultura, Kazuo Yana, renunció en octubre, según The Star y South China Morning Post.

[HECHO] La oposición había intentado forzar la salida de Seki con una moción de censura, que no prosperó en el Senado, según South China Morning Post. En el propio Partido Liberal Democrático crecían los llamados a que se fuera, según The Star.

[ANÁLISIS] El problema para Takaichi es el calendario. Defendió a su ministro durante más de un mes y lo pierde de todas formas, con el desgaste ya hecho. Cambiarlo a fin de año le permite al menos empezar 2027 sin el tema en el Parlamento.

[ANÁLISIS] La recaudación de fondos es un punto sensible para su partido, golpeado en años recientes por escándalos de dinero político. Cada caso nuevo refuerza la idea de que las reformas prometidas no han bastado.`,
    context: "Seki asumió el cargo en la remodelación del gabinete de septiembre de 2026.",
    whyItMatters: "Debilita a la jefa de gobierno de la cuarta o quinta economía mundial, según la medición.",
    consequences: "La oposición puede usar el caso para presionar en el Parlamento y retrasar la agenda del gobierno.",
    mexicoImpact: "Sin efecto directo. Japón es uno de los principales inversionistas en la industria automotriz mexicana, por lo que su estabilidad interesa a México.",
    mapEvent: { lat: 35.6762, lng: 139.6503, kind: "evento", label: "Tokio, Japón" },
    sources: [
      src("ABC News (AP) — Japan's education minister resigns over fundraising scandal", "https://abcnews.com/International/wireStory/japans-education-minister-resigns-fundraising-scandal-blow-takaichi-139207294"),
      src("Jiji Press — Embattled Japanese Education Min. Seki Resigns", "https://jen.jiji.com/japan/politics/2026122800337/"),
      src("Arab News Japan — Education Minister Yoshihiro Seki resigns", "https://www.arabnews.jp/en/japan/japanese-education-minister-resigns-over-fundraising-scandal-3002108"),
      src("Yahoo News (Reuters) — Japanese education minister resigns over fundraising scandal, second cabinet exit", "https://www.yahoo.com/news/articles/japanese-education-minister-seki-submits-003743309.html"),
      src("People's Daily — Calls grow for Japan's education minister to resign over political fundraising scandal", "https://en.people.cn/n3/2026/1123/c90000-20522143.html"),
      src("South China Morning Post — Relief for Japan's Takaichi as scandal-hit education chief survives censure motion", "https://scmp.com/news/asia/east-asia/article/3375984/relief-japans-takaichi-scandal-hit-education-chief-survives-censure-motion"),
      src("South China Morning Post — Japan farm minister submits resignation in first scandal blow to PM Takaichi", "https://scmp.com/news/asia/east-asia/article/3370891/japan-farm-minister-submits-resignation-first-scandal-blow-pm-takaichi"),
      src("The Star — In Japan's LDP, calls grow for Education Minister to resign", "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/11/23/in-japans-ldp-calls-grow-for-education-minister-to-resign"),
      src("The Star — Japan farm minister steps down, first for Takaichi cabinet", "https://www.thestar.com.my/news/world/2026/10/14/japan-farm-minister-steps-down-first-for-takaichi-cabinet"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-28T12:56:00Z", eventDate: "2026-12-27T04:00:00Z", slug: "coatzacoalcos-ataque-bar-la-grandota-dos-muertos-fiscalia-veracruz", kind: "breve",
    title: "Sube a dos el número de muertos por el ataque frente al bar La Grandota, en Coatzacoalcos",
    subtitle: "Uno de los heridos murió en el hospital el domingo. No hay detenidos reportados y circulan versiones distintas sobre lo ocurrido.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Coatzacoalcos", "Veracruz", "seguridad", "homicidio", "Fiscalía de Veracruz"],
    summary: [
      "El ataque ocurrió la noche del sábado 26 de diciembre.",
      "La segunda víctima falleció en el hospital.",
      "En los reportes consultados no hay detenidos.",
    ],
    body: `[HECHO] El ataque ocurrido frente al bar La Grandota, en Coatzacoalcos, Veracruz, dejó dos muertos, según Milenio, Diario del Istmo y Gobernantes.com. Uno murió en el lugar la noche del sábado 26 de diciembre y el otro el domingo, en el hospital donde lo atendían.

[HECHO] La primera información hablaba de un muerto y al menos un herido, según XEU y El Dictamen.

## Versiones distintas

[EN DESARROLLO] No está claro todo lo que pasó. La mayoría de los medios describe un ataque a balazos. Vanguardia de Veracruz habla también de una explosión dentro del local y de quemaduras en la segunda víctima. Otros reportes señalan que las autoridades descartaron un artefacto explosivo.

[EN DESARROLLO] Tampoco coincide el número de heridos ni se conoce el motivo del ataque.

## La investigación

[HECHO] La Fiscalía de Veracruz investiga el caso. En los reportes consultados no se informa de personas detenidas.

Argus Global 360 no publica los nombres de las víctimas, que aparecen en medios locales sin confirmación oficial.

## Por qué importa

[ANÁLISIS] Un ataque a la puerta de un bar en plena temporada de fiestas afecta a toda la vida nocturna de la ciudad, no solo al negocio. La diferencia entre una agresión con armas y una con explosivos también es relevante: lo segundo apuntaría a un nivel de violencia mayor.

[ANÁLISIS] Es el segundo hecho violento con repercusión en Veracruz en pocos días, tras la balacera de Navidad en Xalapa. En los reportes no hay elementos que relacionen los dos casos.

## Qué sigue

[ANÁLISIS] El dictamen pericial debe aclarar si hubo una explosión. También falta que la Fiscalía informe si el ataque iba dirigido a una persona, al negocio o si se trató de una pelea.`,
    context: "Coatzacoalcos, en el sur de Veracruz, es un puerto petrolero y uno de los extremos del Corredor Interoceánico.",
    whyItMatters: "Ocurre en una ciudad clave para los proyectos industriales del sureste y en plena temporada de fiestas.",
    consequences: "Puede aumentar la vigilancia en bares y centros nocturnos del municipio durante el fin de año.",
    mexicoImpact: "La violencia en el sur de Veracruz es un obstáculo para el turismo local y para las inversiones que el gobierno busca atraer al Istmo.",
    mapEvent: { lat: 18.1345, lng: -94.4590, kind: "evento", label: "Coatzacoalcos, Veracruz (ubicación aproximada)" },
    sources: [
      src("Milenio — Atacan bar La Grandota en Coatzacoalcos, Veracruz; hay dos muertos", "https://www.milenio.com/policia/atacan-bar-grandota-coatzacoalcos-veracruz-muertos"),
      src("Diario del Istmo — Aumenta a dos la cifra de muertos tras ataque armado frente al bar La Grandota", "https://diariodelistmo.com/policiaca/aumenta-a-dos-la-cifra-de-muertos-tras-ataque-armado-frente-al-bar-la-grandota-en-coatzacoalcos-20261227-0019.html"),
      src("Gobernantes.com — Fallece en el hospital el segundo lesionado por ataque armado", "https://www.gobernantes.com/vernota.php?id=538897"),
      src("XEU — Ataque armado en bar de Coatzacoalcos deja un muerto y un herido", "https://xeu.mx/policiaca/1445091/ataque-armado-en-bar-de-coatzacoalcos-deja-un-muerto-y-un-herido"),
      src("El Dictamen — Ataque armado afuera de bar en Coatzacoalcos deja un muerto y varios heridos", "https://www.eldictamen.mx/at4que-arm4do-afuera-de-bar-en-coatzacoalcos-deja-un-mu3rto-y-varios-heridos/"),
      src("Vanguardia de Veracruz — Explosión en bar «La Grandota» de Coatzacoalcos cobra otra vida", "https://vanguardiaveracruz.com/explosion-en-bar-la-grandota-de-coatzacoalcos-cobra-otra-vida/"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
];

export default day;
