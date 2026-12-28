import { DESK, INVEST, photo, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  {
    at: "2026-12-28T12:56:00Z", updatedAt: "2026-12-28T19:56:00Z", slug: "eu-ataca-cuba-puerto-la-habana-f-35-drones-misiles-diaz-canel-un-herido", kind: "noticia", featured: true,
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

## Cuba rompe relaciones

[HECHO] Actualización de la tarde: Cuba rompió relaciones diplomáticas con Estados Unidos y suspendió los vuelos de deportación, según UPI y Al Jazeera. Argus Global 360 lo detalla en una nota aparte.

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
      src("UPI — Cuba severs diplomatic ties with U.S. after military attack", "https://www.upi.com/Top_News/World-News/2026/12/28/latam-cuba-us-attack-reactions/6491798471991"),
      src("Al Jazeera — Cuba cuts diplomatic ties with US after attack", "https://www.aljazeera.com/news/2026/12/28/cuba-warns-it-will-respond-forcefully-to-any-further-us-attacks"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-28T12:56:00Z", updatedAt: "2026-12-28T19:56:00Z", slug: "sheinbaum-rechaza-ataque-eu-cuba-fuerza-no-puede-sustituir-derecho-onu-consular", kind: "noticia", featured: true,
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

## La oferta de mediación

[HECHO] En su conferencia de la mañana, Sheinbaum ofreció a México como puente de diálogo entre Washington y La Habana, según Milenio, Informador y El Distrito. Ninguno de los dos gobiernos ha pedido esa mediación, según Milenio y Sinaloa en Línea.

[DECLARACIÓN: Claudia Sheinbaum] Descartó que México corra el riesgo de una intervención militar estadounidense, según Informador y SinEmbargo. El Distrito lo recoge con un matiz: la presidenta no tiene información que apunte a eso.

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
      src("Milenio — La Mañanera de Claudia Sheinbaum, 28 de diciembre de 2026", "https://www.milenio.com/politica/claudia-sheinbaum-la-mananera-hoy-28-de-diciembre-2026-en-vivo-atm"),
      src("Informador — Sheinbaum ofrece a México como «puente de diálogo» entre EU y Cuba", "https://www.informador.mx/mexico/sheinbaum-ofrece-a-mexico-como-puente-de-dialogo-entre-eu-y-cuba-tras-ataque-armado-20261228-0043.html"),
      src("Informador — «La Mañanera» de Sheinbaum del lunes 28 de diciembre", "https://www.informador.mx/la-mananera-de-sheinbaum-de-hoy-lunes-28-de-diciembre-de-2026-lb202612280001.html"),
      src("El Distrito — Sheinbaum ofrece la mediación de México tras el ataque de EEUU a Cuba", "https://eldistrito.es/mexico-sheinbaum-mediacion-cuba-estados-unidos/"),
      src("SinEmbargo — La «mañanera» de Sheinbaum del 28 de diciembre", "https://sinembargo.mx/4927887/la-mananera-de-claudia-sheinbaum-en-directo-este-lunes-28-de-diciembre-en-vivo"),
      src("Sinaloa en Línea — Sheinbaum condena el ataque a Cuba: qué dijo hoy en la mañanera", "https://sinaloaenlinea.com/sheinbaum-condena-ataque-cuba/"),
    ],
    authorName: DESK, authorRole: "Política",
  },
  {
    at: "2026-12-28T12:56:00Z", updatedAt: "2026-12-28T19:56:00Z", slug: "reacciones-ataque-cuba-china-rusia-brasil-condenan-milei-respalda", kind: "noticia",
    title: "China, Rusia y Brasil condenan el ataque a Cuba; Argentina y Colombia lo respaldan",
    subtitle: "Pekín pide a Washington detener sus operaciones y Brasilia habla de una violación flagrante del derecho internacional. América Latina queda dividida.",
    category: "diplomacia", regions: ["america-latina", "china-asia-pacifico", "rusia-ucrania"], countries: ["CUB", "CHN", "RUS", "BRA", "ARG"], tags: ["Cuba", "China", "Rusia", "Brasil", "Javier Milei", "Itamaraty", "ONU"],
    summary: [
      "China exige el fin de las operaciones militares, el bloqueo y las sanciones contra la isla.",
      "Rusia habla de una agresión sin provocación.",
      "Los presidentes de Argentina y Colombia respaldaron el ataque.",
    ],
    body: `[HECHO] El ataque de Estados Unidos contra instalaciones en La Habana provocó este lunes 28 de diciembre la condena de China, Rusia, Irán y Brasil, según Axios, LBC y O Liberal. Argentina y Colombia son las excepciones en América Latina.

## China y Rusia

[DECLARACIÓN: Ministerio de Exteriores de China] Pekín condenó con firmeza el ataque y pidió a Washington detener de inmediato sus operaciones militares, el bloqueo y las sanciones contra Cuba, según el texto publicado por el propio ministerio y Global Times.

[DECLARACIÓN: gobierno de Rusia] Moscú lo calificó de agresión no provocada, según LBC y Demócrata. Axios informa que China y Rusia expresaron su apoyo a La Habana.

[HECHO] Irán también lo condenó, de acuerdo con LBC y Demócrata.

## América Latina, dividida

[DECLARACIÓN: Itamaraty] La cancillería brasileña condenó el ataque «en los términos más vehementes» y lo consideró una violación flagrante del derecho internacional, según O Liberal y Fan F1. Pidió diálogo, según Agora RN.

[HECHO] El presidente argentino, Javier Milei, respaldó la operación con un mensaje en X, según La Nación y Julio Astillero.

[HECHO] Actualización de la tarde: el presidente de Colombia, Abelardo de la Espriella, también lo respaldó. Uruguay lo rechazó, según UPI y T13.

[HECHO] México rechazó el ataque y pidió a la ONU actuar, como informa Argus Global 360 en una nota aparte.

## Europa y la ONU

[HECHO] Italia llamó a evitar una escalada, según Demócrata y Al Momento.

[EN DESARROLLO] En los reportes consultados no aparece todavía una posición oficial de la Unión Europea.

[HECHO] El secretario general de la ONU, António Guterres, condenó el ataque y dijo que viola el derecho internacional, según UNRIC y El Día. Rusia, China y Cuba pidieron una reunión urgente del Consejo de Seguridad, según TASS y Unitel. La fecha no estaba confirmada al actualizar esta nota.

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
      src("UPI — Cuba severs diplomatic ties with U.S. after military attack", "https://www.upi.com/Top_News/World-News/2026/12/28/latam-cuba-us-attack-reactions/6491798471991"),
      src("T13 — Las reacciones de los países latinoamericanos tras el ataque de Estados Unidos a Cuba", "https://www.t13.cl/noticia/mundo/las-reacciones-paises-latinoamericanos-frente-al-ataque-estados-unidos-cuba-28-12-2026"),
      src("UNRIC (ONU) — Guterres condena el ataque militar de Estados Unidos a Cuba", "https://unric.org/es/guterres-condena-el-ataque-militar-de-estados-unidos-a-cuba/"),
      src("El Día — Secretario general de la ONU condena ataque de EE.UU. contra Cuba", "https://eldia.com.do/secretario-general-de-la-onu-condena-ataque-de-ee-uu-contra-cuba-y-pide-evitar-una-escalada-militar/"),
      src("TASS — Russia, China request emergency UN Security Council meeting on Cuba", "https://tass.com/politics/2242439"),
      src("Unitel — China y Rusia piden una reunión de urgencia del Consejo de Seguridad sobre Cuba", "https://unitel.bo/noticias/agencias/china-y-rusia-piden-una-reunion-de-urgencia-del-consejo-de-seguridad-de-la-onu-sobre-cuba-IH25779670"),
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
  {
    at: "2026-12-28T19:56:00Z", slug: "cuba-rompe-relaciones-diplomaticas-estados-unidos-suspende-vuelos-deportacion", kind: "noticia", featured: true,
    title: "Cuba rompe relaciones con Estados Unidos y suspende los vuelos de deportación",
    subtitle: "La Habana ordena la salida de los diplomáticos estadounidenses, pero aún no fija la fecha. La ONU condena el ataque y Trump advierte que podría «llegar hasta el final».",
    category: "ultima-hora", regions: ["america-latina", "estados-unidos-canada", "mexico"], countries: ["CUB", "USA", "MEX"], tags: ["Cuba", "Estados Unidos", "Bruno Rodríguez", "Trump", "ONU", "Guterres", "deportaciones"],
    summary: [
      "El canciller Bruno Rodríguez anunció la ruptura horas después del ataque a La Habana.",
      "Cuba dejará de recibir vuelos con cubanos deportados.",
      "Rusia, China y Cuba pidieron una reunión urgente del Consejo de Seguridad.",
    ],
    body: `[HECHO] Cuba rompió este lunes 28 de diciembre sus relaciones diplomáticas con Estados Unidos, horas después del ataque estadounidense contra el puerto de La Habana. Lo anunció el canciller Bruno Rodríguez, según UPI, Al Jazeera y The Jerusalem Post.

[HECHO] El gobierno cubano ordenó la salida del personal diplomático estadounidense y suspendió los vuelos que devolvían a migrantes cubanos, según UPI y Diario Las Américas.

[EN DESARROLLO] La Habana dijo que fijará un plazo para que los diplomáticos se vayan. En los reportes consultados todavía no hay fecha.

## Qué dice cada parte

[DECLARACIÓN: Bruno Rodríguez] Negó que en el lugar atacado hubiera armamento ofensivo, según Al Jazeera y Forbes Centroamérica.

[DECLARACIÓN: Donald Trump] Calificó la operación de éxito completo y advirtió a Cuba contra una represalia. También dijo que Estados Unidos podría «llegar hasta el final», según Il Sole 24 Ore y The Company Chronicle.

[HECHO] La embajada estadounidense en La Habana pidió a sus ciudadanos resguardarse y suspendió los servicios consulares ordinarios hasta el viernes 1 de enero. Mantiene la atención de emergencias, según UPI y Yahoo Noticias.

## La ONU

[DECLARACIÓN: António Guterres] El secretario general condenó el ataque, dijo que viola el derecho internacional y pidió evitar una escalada, según el centro de información de la ONU (UNRIC), T13 y El Día.

[HECHO] Cuba, Rusia y China solicitaron una reunión urgente del Consejo de Seguridad, según TASS, La Nación de Costa Rica y Unitel.

[EN DESARROLLO] Reuters, citada por ThePrint, informó con base en diplomáticos que la sesión sería probablemente el martes. Liberia, que preside el Consejo, no había confirmado la fecha en los reportes consultados.

## Cómo se llegó aquí

[HECHO] Los dos países restablecieron relaciones el 20 de julio de 2015, con Barack Obama y Raúl Castro. La ruptura cierra una etapa de poco más de 11 años.

[ANÁLISIS] El cierre de embajadas quita un canal directo justo cuando más falta hace para evitar errores de cálculo. La comunicación tendrá que pasar por terceros países, y México ya se ofreció como puente.

[ANÁLISIS] Suspender las deportaciones es la medida con mayor efecto práctico sobre Washington. Es una de las pocas herramientas de presión que tiene Cuba sin recurrir a la fuerza.

## Qué sigue

[ANÁLISIS] Lo inmediato es el plazo para los diplomáticos, la sesión de la ONU y la cena de Trump con aliados regionales, prevista para el martes. En el Consejo, Washington puede vetar cualquier resolución.`,
    context: "Estados Unidos atacó en la madrugada del lunes instalaciones en el puerto de La Habana. Dice que destruyó un programa de drones y misiles. Cuba lo niega y reporta una persona herida.",
    whyItMatters: "Es la ruptura formal entre dos vecinos que apenas en 2015 habían vuelto a tener embajadas, en medio de un choque militar.",
    consequences: "Los trámites consulares y migratorios quedan en el aire, y será más difícil negociar de forma directa.",
    mexicoImpact: "Si Cuba no recibe deportados, Washington puede presionar a México para que acepte a más migrantes cubanos. También crece el papel de México como posible intermediario.",
    mapEvent: { lat: 23.1136, lng: -82.3666, kind: "diplomacia", label: "La Habana, Cuba" },
    sources: [
      src("UPI — Cuba severs diplomatic ties with U.S. after military attack", "https://www.upi.com/Top_News/World-News/2026/12/28/latam-cuba-us-attack-reactions/6491798471991"),
      src("Al Jazeera — Cuba cuts diplomatic ties with US after attack, vows to respond forcefully", "https://www.aljazeera.com/news/2026/12/28/cuba-warns-it-will-respond-forcefully-to-any-further-us-attacks"),
      src("The Jerusalem Post — Cuba announces severance of ties with US after strikes on Havana", "https://www.jpost.com/international/article-919589"),
      src("Diario Las Américas — Régimen cubano rompe relaciones diplomáticas con EEUU y suspende vuelos de deportación", "https://www.diariolasamericas.com/america-latina/regimen-cubano-rompe-relaciones-diplomaticas-eeuu-y-suspende-vuelos-deportacion-n5407409"),
      src("Forbes Centroamérica — Cuba rompe relaciones diplomáticas con EE.UU. tras ataque a La Habana", "https://forbescentroamerica.com/2026/12/28/cuba-rompe-relaciones-diplomaticas-con-ee-uu-tras-ataque-a-la-habana"),
      src("Yahoo Noticias — Cuba rompe oficialmente relaciones diplomáticas con EE. UU.", "https://es-us.noticias.yahoo.com/cuba-rompe-oficialmente-relaciones-diplom%C3%A1ticas-161448198.html"),
      src("Il Sole 24 Ore — Attack on Cuba: latest news", "https://en.ilsole24ore.com/art/trump-attacks-cuba-cbs-says-no-further-operations-are-planned-AJMYxeyC"),
      src("The Company Chronicle — Cuba cuts ties with the US; Trump on further action: 'We may go all the way'", "https://thecompanychronicle.com/story/cuba-severs-diplomatic-relations-us-trump-december-28-2026"),
      src("UNRIC (ONU) — Guterres condena el ataque militar de Estados Unidos a Cuba", "https://unric.org/es/guterres-condena-el-ataque-militar-de-estados-unidos-a-cuba/"),
      src("T13 — ONU condena ataque de EE.UU. contra Cuba y dice que viola el derecho internacional", "https://www.t13.cl/noticia/mundo/onu-condena-ataque-eeuu-contra-cuba-dice-viola-derecho-internacional-28-12-2026"),
      src("El Día — Secretario general de la ONU condena ataque de EE.UU. contra Cuba", "https://eldia.com.do/secretario-general-de-la-onu-condena-ataque-de-ee-uu-contra-cuba-y-pide-evitar-una-escalada-militar/"),
      src("TASS — Russia, China request emergency UN Security Council meeting on Cuba", "https://tass.com/politics/2242439"),
      src("La Nación (Costa Rica) — China y Rusia piden reunión urgente del Consejo de Seguridad", "https://www.nacion.com/el-mundo/ataque-de-estados-unidos-a-cuba-este-28-de/RBRDDIBP4JEYXEUSYBELKCFPOE/story/"),
      src("Unitel — China y Rusia piden una reunión de urgencia del Consejo de Seguridad sobre Cuba", "https://unitel.bo/noticias/agencias/china-y-rusia-piden-una-reunion-de-urgencia-del-consejo-de-seguridad-de-la-onu-sobre-cuba-IH25779670"),
      src("ThePrint (Reuters) — Cuba calls for emergency meeting of UN Security Council after US strikes", "https://theprint.in/world/cuba-calls-for-emergency-meeting-of-un-security-council-after-us-strikes/3138732/"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-28T19:56:00Z", slug: "democratas-poderes-de-guerra-cuba-jeffries-kaine-nuevo-congreso-3-enero-2027", kind: "noticia",
    title: "Los demócratas buscarán frenar a Trump en Cuba cuando asuman el Congreso en enero",
    subtitle: "Preparan una resolución de poderes de guerra. El presidente puede vetarla, así que el control del presupuesto del Pentágono sería su arma más fuerte.",
    category: "geopolitica", regions: ["estados-unidos-canada", "america-latina"], countries: ["USA", "CUB"], tags: ["Congreso de Estados Unidos", "Hakeem Jeffries", "Tim Kaine", "Chuck Schumer", "poderes de guerra", "Cuba"],
    summary: [
      "El nuevo Congreso, con mayoría demócrata, toma posesión el 3 de enero.",
      "Jeffries y Kaine prometen votar pronto una resolución sobre Cuba.",
      "Los líderes demócratas aseguran que no se les consultó antes del ataque.",
    ],
    body: `[HECHO] Los demócratas anunciaron este lunes 28 de diciembre que impulsarán una resolución de poderes de guerra para impedir nuevas acciones militares contra Cuba. Lo harán cuando el nuevo Congreso tome posesión, el 3 de enero, según The Hill y The Intercept.

## Qué proponen

[DECLARACIÓN: Hakeem Jeffries] El líder demócrata en la Cámara de Representantes dijo que su bancada presentará la próxima semana una resolución para prohibir las hostilidades contra Cuba, según The Hill y Common Dreams.

[DECLARACIÓN: Tim Kaine] El senador prometió aprobar resoluciones de poderes de guerra y cortar los fondos del Pentágono para guerras no autorizadas, según The Hill y Common Dreams.

## El reclamo por la falta de aviso

[HECHO] Los líderes demócratas afirman que el Congreso no fue informado ni consultado antes del ataque, según The Hill y The Intercept.

[HECHO] También hubo respaldo en Washington. El secretario de Estado, Marco Rubio, defendió la decisión de Trump, y otros legisladores aplaudieron el ataque, según Political.org y Yahoo News.

## Hasta dónde pueden llegar

[ANÁLISIS] Una resolución de este tipo se aprueba por mayoría simple, pero el presidente puede vetarla. Para anular el veto hacen falta dos tercios de cada cámara, lo que obligaría a sumar a muchos republicanos.

[HECHO] Un intento anterior de Kaine para frenar una acción militar en Cuba fracasó este año en el Senado por la oposición republicana, según Common Dreams y Yahoo News.

[ANÁLISIS] El presupuesto es una vía más sólida. Sin el voto del Congreso no hay dinero nuevo para operaciones militares. Pero es un camino lento y no sirve para detener un ataque inmediato.

## Por qué importa la fecha

[ANÁLISIS] El Congreso actual ya terminó sus trabajos del año. Eso deja una semana en la que Trump puede ordenar otras acciones sin que haya una votación en contra. Si el ataque del lunes queda como un hecho aislado, el debate será sobre los límites del presidente. Si hay otro, será sobre una guerra en curso.

## Qué sigue

[ANÁLISIS] Hay tres puntos por observar: el texto de la resolución, cuántos republicanos la apoyan y si los secretarios de Estado y de Guerra comparecen en audiencias públicas.`,
    context: "La Constitución estadounidense reserva al Congreso la facultad de declarar la guerra. La Resolución de Poderes de Guerra de 1973 obliga al presidente a informar en un plazo de 48 horas cuando envía fuerzas a hostilidades.",
    whyItMatters: "Será el primer choque entre Trump y un Congreso controlado por los demócratas.",
    consequences: "Puede haber vetos, audiencias públicas y una disputa por el presupuesto militar en 2027.",
    mexicoImpact: "El debate sobre los límites al uso de la fuerza sin permiso del Congreso interesa a México, porque en Washington también se ha hablado de acciones contra los cárteles.",
    mapEvent: { lat: 38.8899, lng: -77.0091, kind: "diplomacia", label: "Capitolio, Washington D. C." },
    sources: [
      src("The Hill — Democrats vow action against Trump over Cuba strike, say Congress not informed", "https://thehill.com/homenews/house/6304134-democrats-blast-unauthorized-cuba-strikes/"),
      src("The Intercept — Top Democrats Respond to Trump's Cuba Attack by Arguing About Procedure", "https://theintercept.com/2026/12/28/trump-cuba-airstrikes-democrats-congress"),
      src("Common Dreams — Democrats Vow Swift Action to Halt Trump War on Cuba", "https://commondreams.org/news/cuba-war-democrats-reaction"),
      src("Yahoo News — Democrats vow to quickly restrain Trump on Cuba once they take power in Congress", "https://www.yahoo.com/news/politics/articles/democrats-vow-quickly-restrain-trump-190950509.html"),
      src("Yahoo News — Trump's strikes on Cuba draw reproach, cheers from lawmakers", "https://www.yahoo.com/news/politics/articles/trumps-strikes-cuba-draw-reproach-141310026.html"),
      src("Political.org — Rubio Says Trump Had 'Obligation' to Act on Cuba Threat After U.S. Strikes", "https://political.org/2026/12/28/rubio-says-trump-had-obligation-to-act-on-cuba-threat-after-u-s-strikes/"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-28T19:56:00Z", slug: "mexico-evalua-denuncia-ice-agresion-sexual-dos-mexicanas-georgia-consulado-atlanta", kind: "noticia",
    title: "México evalúa denunciar en Estados Unidos la presunta agresión sexual de un agente del ICE a dos mexicanas",
    subtitle: "Sheinbaum condenó los hechos y dijo que la decisión depende de las víctimas. La Cancillería ya envió una nota diplomática.",
    category: "politica-mexicana", regions: ["mexico", "estados-unidos-canada"], countries: ["MEX", "USA"], tags: ["ICE", "Georgia", "Claudia Sheinbaum", "SRE", "protección consular", "migrantes"],
    summary: [
      "Las dos mujeres señalan al mismo agente por hechos ocurridos durante traslados en Georgia.",
      "El Consulado de México en Atlanta les da acompañamiento.",
      "No se han reportado cargos contra el agente.",
    ],
    body: `[HECHO] El gobierno de México analiza presentar una denuncia en Estados Unidos por las presuntas agresiones sexuales contra dos mexicanas que estaban bajo custodia del Servicio de Inmigración y Control de Aduanas (ICE), según Milenio, El Universal y Publimetro.

[DECLARACIÓN: Claudia Sheinbaum] La presidenta condenó los hechos en su conferencia de este lunes 28 de diciembre. Señaló que la denuncia formal depende de lo que decidan las víctimas, según El Universal y Milenio.

[HECHO] La Cancillería mantiene contacto con ellas y ha dado asistencia consular. También envió una nota diplomática a Washington, según Milenio y otros medios que cubrieron la conferencia.

## Qué se sabe de los casos

[HECHO] Las dos mujeres acusan al mismo agente de haberlas agredido durante traslados en Georgia, según Fox 5 Atlanta e Info7.

[EN DESARROLLO] El abogado dice que el FBI fue contactado y que el ICE hace una investigación interna. No hay confirmación independiente de una investigación del FBI. Las autoridades no han identificado al agente en público ni se han reportado cargos.

[ANÁLISIS] Se trata de acusaciones que deben investigarse. El agente señalado conserva la presunción de inocencia y las víctimas tienen derecho a que se proteja su identidad, por lo que esta nota no publica datos que permitan reconocerlas.

## Por qué la decisión es de ellas

[ANÁLISIS] El gobierno mexicano puede protestar, pedir una investigación y pagar o facilitar abogados. Pero en un delito sexual el testimonio de la víctima es central, y obligarla a un proceso público puede causarle más daño. Por eso es razonable que la denuncia dependa de su voluntad.

## Si usted o un familiar está detenido

[ANÁLISIS] Toda persona mexicana detenida en el extranjero puede pedir que se avise a su consulado. Es útil llevar anotado el teléfono del consulado más cercano y dar a la familia el número de registro migratorio, que sirve para localizar a la persona.

## Qué sigue

[ANÁLISIS] Falta saber ante qué autoridad se presentaría la denuncia, si el agente fue separado del servicio y cómo responde Washington a la nota mexicana.`,
    context: "El trato a los mexicanos bajo custodia del ICE ha sido motivo de protestas diplomáticas de México durante 2026, sobre todo por las muertes en centros de detención.",
    whyItMatters: "Pone a prueba la capacidad del consulado para proteger a personas detenidas y la disposición de Estados Unidos a investigar a sus propios agentes.",
    consequences: "Puede haber una denuncia penal o civil y presión para cambiar las reglas de traslado de mujeres detenidas.",
    mexicoImpact: "Afecta de forma directa a las familias mexicanas en Estados Unidos y suma un reclamo a la agenda bilateral.",
    heroImage: photo("zocalo", "Zócalo de la Ciudad de México y Palacio Nacional. Foto de archivo, no corresponde a la fecha de la nota."),
    sources: [
      src("Milenio — Sheinbaum condena agresiones sexuales contra dos mexicanas por ICE", "https://www.milenio.com/politica/sheinbaum-condena-agresiones-sexuales-mexicanas-ice"),
      src("El Universal — Es decisión de las víctimas: Sheinbaum sobre agresión sexual a mujeres mexicanas bajo custodia del ICE", "https://www.eluniversal.com.mx/nacion/sheinbaum-habla-sobre-agresion-sexual-a-mujeres-mexicanas-bajo-custodia-del-ice-denuncia-formal-es-decision-de-las-victimas-dice/"),
      src("Publimetro — México analiza denunciar abusos sexuales contra mexicanas ante EE.UU.", "https://www.publimetro.com.mx/nacional/2026/12/28/mexico-denuncia-agresiones-sexuales-mexicanas-ice/"),
      src("La Crónica de Hoy — México condena actos de abuso contra mexicanas por parte del ICE", "https://cronica.com.mx/nacional/2026/12/28/mexico-condena-actos-de-abuso-contra-mexicanas-por-parte-del-ice"),
      src("Fox 5 Atlanta — Atlanta ICE officer sexual assault: Attorney says 2 women made claims", "https://www.fox5atlanta.com/news/atlanta-ice-officer-sexual-assault-attorney-says-2-women-made-claims"),
      src("Info7 — Señalan dos mexicanas a agente de ICE por abusos en Georgia", "https://www.info7.mx/nacional/senalan-dos-mexicanas-a-agente-de-ice-por-abusos-en-georgia/3047735115"),
    ],
    developing: true, authorName: DESK, authorRole: "Política",
  },
  {
    at: "2026-12-28T19:56:00Z", slug: "sheinbaum-campana-nacional-motocicletas-casco-velocidad-imss-72-mil-atenciones", kind: "noticia",
    title: "Sheinbaum anuncia una campaña nacional para motociclistas: el IMSS pasó de 10 mil a 72 mil atenciones",
    subtitle: "Se enfocará en el casco y la velocidad. No cambia los reglamentos, que dependen sobre todo de los estados.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["motocicletas", "IMSS", "Claudia Sheinbaum", "seguridad vial", "casco", "Zoé Robledo"],
    summary: [
      "Las atenciones por accidentes de moto crecieron 620% entre 2018 y 2025.",
      "La campaña será de concientización, no de multas.",
      "Todavía no hay fecha de inicio ni presupuesto.",
    ],
    body: `[HECHO] La presidenta Claudia Sheinbaum anunció este lunes 28 de diciembre una campaña nacional para reducir los accidentes de motocicleta. Se centrará en el uso del casco y en bajar la velocidad, según Milenio, Reporte Índigo y SDP Noticias.

## Las cifras

[HECHO] Las atenciones del Instituto Mexicano del Seguro Social (IMSS) por accidentes de motocicleta pasaron de 10 mil en 2018 a 72 mil en 2025, según los datos que dio su director, Zoé Robledo, el 15 de diciembre y que retoman Reporte Índigo y El Soberano. Es un aumento de 620%.

[ANÁLISIS] El dato mide a personas atendidas por el IMSS, no todos los accidentes del país. Quedan fuera quienes van a otros hospitales y quienes mueren en el lugar. Tampoco se ajusta por el número de motos, que ha crecido mucho. Sirve para ver la tendencia, no el total.

[DECLARACIÓN: Claudia Sheinbaum] Explicó que los hospitales reportan más pacientes con lesiones graves. También señaló que muchos estados ya regulan el tema, pero que no se usa casco y se circula a alta velocidad, según Reporte Índigo y El Soberano.

## Qué cambia y qué no

[HECHO] La campaña es de concientización. No modifica por sí sola las reglas locales, porque el tránsito corresponde a los estados, salvo en carreteras federales, según SDP Noticias y El Soberano.

[EN DESARROLLO] Milenio informa que se analiza un reglamento nacional. No hay texto, calendario ni presupuesto publicados en los reportes consultados.

## Por qué crece el problema

[ANÁLISIS] La moto es más barata que un auto y evita el tráfico. También es herramienta de trabajo para miles de repartidores. Por eso una campaña dirigida solo a la conducta individual puede quedarse corta si no se atienden las condiciones de trabajo, la calidad de los cascos y la capacitación para obtener la licencia.

## Qué puede hacer desde hoy

[ANÁLISIS] Tres medidas ayudan de inmediato: usar un casco certificado y bien abrochado, también para el acompañante; no llevar a más personas de las permitidas; y no manejar después de beber, sobre todo en la noche de Año Nuevo.

## Qué sigue

[ANÁLISIS] La utilidad de la campaña se verá en tres datos: si hay una meta de reducción, si los estados la acompañan con vigilancia y si el IMSS publica las cifras de 2026 con el mismo método.`,
    context: "Cada estado fija sus requisitos para la licencia, el casco y las sanciones. La Ley General de Movilidad y Seguridad Vial, de 2022, establece bases comunes.",
    whyItMatters: "Los accidentes de moto saturan urgencias y dejan lesiones permanentes en personas que suelen estar en edad de trabajar.",
    consequences: "Podría abrir la discusión sobre un reglamento nacional y sobre la responsabilidad de las plataformas de reparto.",
    mexicoImpact: "Afecta a quienes usan la moto para trabajar o trasladarse y al gasto de los hospitales públicos.",
    heroImage: photo("zocalo", "Zócalo de la Ciudad de México y Palacio Nacional. Foto de archivo, imagen de referencia del gobierno federal."),
    sources: [
      src("Milenio — Gobierno alista campaña para concientizar sobre uso de motocicleta", "https://www.milenio.com/politica/gobierno-alista-campana-para-concientizar-sobre-uso-de-motocicleta"),
      src("Reporte Índigo — Claudia Sheinbaum anuncia campaña sobre uso de motocicleta ante alza de accidentes", "https://www.reporteindigo.com/nacional/claudia-sheinbaum-anuncia-campana-sobre-uso-de-motocicleta-ante-alza-de-accidentes-20261228-0028.html"),
      src("SDP Noticias — Sheinbaum anuncia campaña para prevenir accidentes en motocicleta en México", "https://www.sdpnoticias.com/mexico/sheinbaum-anuncia-campana-para-prevenir-accidentes-en-motocicleta-en-mexico/"),
      src("El Soberano — Sheinbaum alista campaña nacional para reducir accidentes en motocicleta", "https://elsoberano.mx/2026/12/28/la-presidenta-claudia-sheinbaum-alista-campana-nacional-para-reducir-accidentes-en-motocicleta-reportan-aumento-de-percances/"),
    ],
    authorName: DESK, authorRole: "Política",
  },
  {
    at: "2026-12-28T19:56:00Z", slug: "iran-descarta-dialogo-eu-sin-fin-bloqueo-sanciones-buque-tanque-kumzar-ormuz", kind: "noticia",
    title: "Irán descarta dialogar si no se levantan el bloqueo y las sanciones; otro buque tanque es atacado en Ormuz",
    subtitle: "Un tripulante resultó herido frente a Omán. Es el segundo barco alcanzado por un proyectil en dos días.",
    category: "medio-oriente", regions: ["medio-oriente", "estados-unidos-canada"], countries: ["IRN", "USA", "OMN"], tags: ["Irán", "Ormuz", "UKMTO", "Esmaeil Baghaei", "petróleo", "bloqueo naval", "Omán"],
    summary: [
      "Teherán exige el fin de las sanciones y del bloqueo naval antes de negociar.",
      "Un proyectil golpeó un buque tanque al este de Kumzar, Omán.",
      "Nadie se ha atribuido los ataques en los reportes consultados.",
    ],
    body: `[HECHO] Irán no negociará con Estados Unidos mientras no se levanten las sanciones y termine el bloqueo naval, dijo este lunes 28 de diciembre el portavoz de su cancillería, Esmaeil Baghaei, según U.S. News, The New Arab y gCaptain.

[HECHO] El mismo día, un proyectil no identificado alcanzó a un buque tanque que salía del estrecho de Ormuz y dejó herido a un tripulante. Lo informó la oficina británica de seguridad marítima (UKMTO), según Caspian Post y Business Upturn.

## Los ataques a barcos

[HECHO] El ataque del lunes ocurrió a unas 9 millas náuticas al este de Kumzar, Omán. El barco siguió navegando por sus propios medios, según The Times of Israel y Caspian Post.

[HECHO] El domingo otro buque tanque había sido alcanzado a unas 18 millas náuticas al noreste de Khasab, también en Omán. Su tripulación resultó ilesa, según Anadolu y Arab News.

[EN DESARROLLO] No se conoce al responsable de ninguno de los dos ataques. Ambos reportes parten de la UKMTO, que registra los incidentes, pero no señala culpables.

## Las condiciones de Teherán

[HECHO] Washington había ofrecido conversaciones directas. Irán considera que la oferta deja fuera los dos asuntos que más le importan, las sanciones y el bloqueo, según The Jerusalem Post y Modern Diplomacy.

[HECHO] Teherán insiste en siete condiciones para volver a la mesa y normalizar el paso por Ormuz, según CNBC y Khaleej Times. Entre ellas están el fin de los combates en todos los frentes y del bloqueo.

[ANÁLISIS] Cada parte pide primero lo que la otra quiere dejar para el final. Estados Unidos usa el bloqueo como presión para negociar e Irán lo pone como requisito previo. Mientras nadie ceda en el orden, el diálogo directo es poco probable.

## El petróleo

[HECHO] El Brent se movió entre unos 90 y 91 dólares por barril durante el lunes y el estadounidense WTI, entre 80 y 81, según CNBC y Polyestertime. Son datos de la jornada, no de cierre.

[ANÁLISIS] Que el precio casi no se mueva sugiere que el mercado ya descuenta los ataques. El riesgo es que uno de ellos cause un derrame o muertes y cambie esa calma.

## Qué sigue

[ANÁLISIS] Habrá que ver si Washington responde a las condiciones y si las navieras o las aseguradoras reducen más sus viajes por la zona.

${INVEST}`,
    context: "Estados Unidos impuso el bloqueo a los puertos iraníes en abril, lo levantó en junio y lo restableció en julio. En diciembre se multiplicaron los ataques contra buques en torno a Ormuz.",
    whyItMatters: "Por Ormuz pasa una parte decisiva del petróleo y el gas que se comercia en el mundo.",
    consequences: "Sin negociación, siguen altos los seguros marítimos, los fletes y el riesgo de un choque naval.",
    mexicoImpact: "Un petróleo caro mejora los ingresos por exportación de crudo, pero encarece las gasolinas y el diésel que México importa.",
    heroImage: photo("ormuz", "Mapa del estrecho de Ormuz. Imagen de referencia, no muestra los incidentes descritos."),
    sources: [
      src("U.S. News — Iran Says No Talks With US Unless Sanctions Lifted, Naval Blockade Ended", "https://www.usnews.com/news/top-news/articles/2026-12-28/iran-says-no-talks-with-us-unless-sanctions-lifted-naval-blockade-ended"),
      src("The New Arab — Iran says no talks with US unless sanctions lifted", "https://www.newarab.com/news/iran-says-no-talks-us-unless-sanctions-lifted"),
      src("gCaptain — Iran Says No Talks With Washington Until Naval Blockade Ends", "https://gcaptain.com/iran-says-no-talks-with-washington-until-naval-blockade-ends/"),
      src("The Jerusalem Post — Iran says no talks with US unless sanctions lifted, naval blockade ended", "https://www.jpost.com/middle-east/iran-news/article-919585"),
      src("Modern Diplomacy — Iran Sets Conditions for US Talks", "https://moderndiplomacy.eu/2026/12/28/iran-sets-conditions-for-us-talks-demands-end-to-sanctions-and-naval-blockade/"),
      src("Khaleej Times — Live updates December 28, 2026", "https://www.khaleejtimes.com/world/mena/us-israel-iran-saudi-arabia-yemen-war-live-updates-december-28-2026"),
      src("Caspian Post — One Crew Member Injured as Tanker Hit off Oman Near Hormuz", "https://caspianpost.com/iran/one-crew-member-injured-as-tanker-hit-off-oman-near-hormuz"),
      src("Business Upturn — Tanker struck by unidentified projectile near Oman, crew member injured", "https://businessupturn.com/usa/news/tanker-struck-by-unidentified-projectile-near-oman-crew-member-injured-during-strait-of-hormuz-transit/"),
      src("The Times of Israel — Tanker struck by projectile east of Oman's Kumzar", "https://timesofisrael.com/liveblog_entry/tanker-struck-by-projectile-east-of-omans-kumzar-uk-maritime-group-says"),
      src("Anadolu — Tanker struck by unknown projectile near Oman in Strait of Hormuz: UKMTO", "https://aa.com.tr/en/middle-east/tanker-struck-by-unknown-projectile-near-oman-in-strait-of-hormuz-ukmto/4172797"),
      src("Arab News — Tanker struck by unknown projectile off Oman's Khasab, UKMTO says", "https://www.arabnews.com/world/tanker-struck-by-unknown-projectile-off-omans-khasab-ukmto-says-3017985"),
      src("CNBC — Oil falls as U.S. push for direct talks with Iran reduces Middle East tensions", "https://cnbc.com/2026/12/28/oil-price-today-wti-brent-hormuz.html"),
      src("Polyestertime — Brent Near $90 and WTI Around $81 28-12-2026", "https://www.polyestertime.com/us-iran-war-oil-prices-16/"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-28T19:56:00Z", slug: "singapur-acusa-megaspeed-576-servidores-chips-nvidia-aperia-superphi", kind: "noticia",
    title: "Singapur presenta cargos contra Megaspeed por 576 servidores con chips de Nvidia",
    subtitle: "Es la primera acusación penal contra la empresa en cualquier país. La mercancía vale más de 160 millones de dólares y la compañía ha negado haber actuado mal.",
    category: "tecnologia", regions: ["china-asia-pacifico", "estados-unidos-canada"], countries: ["SGP", "USA", "CHN"], tags: ["Megaspeed", "Nvidia", "Singapur", "chips", "inteligencia artificial", "exportaciones"],
    summary: [
      "La empresa enfrenta dos cargos por presuntamente conspirar para transferir los servidores.",
      "En la investigación hay cinco personas y siete empresas acusadas.",
      "No se ha informado dónde terminaron los equipos.",
    ],
    body: `[HECHO] Singapur acusó formalmente este lunes 28 de diciembre a Megaspeed, la empresa que está en el centro del escándalo por el presunto desvío de chips de Nvidia, según NBC News, Al Jazeera y UPI.

[HECHO] La compañía enfrenta dos cargos. Las autoridades sostienen que conspiró con Aperia International para transferir a la firma Superphi 576 servidores con chips de Nvidia, según Fox Business y Gizmodo. Su valor se calcula entre 161 y 162 millones de dólares.

## Qué se investiga

[HECHO] Con Megaspeed suman cinco personas y siete empresas acusadas en la investigación, según NBC News y Euronews.

[HECHO] Es la primera vez que un país presenta cargos penales contra Megaspeed, según Al Jazeera y Gizmodo. En Estados Unidos la investigan varias agencias.

[EN DESARROLLO] Las autoridades no han dicho dónde quedaron los servidores. Esa es la pregunta central, porque Washington sospecha que equipos de este tipo llegaron a China pese a las restricciones.

## La defensa

[DECLARACIÓN: Megaspeed] La empresa ha negado haber actuado mal, según Benzinga y UPI. Los cargos son una acusación y falta que un tribunal los resuelva.

## Lo que el caso no es

[ANÁLISIS] Conviene separar dos asuntos. Singapur usa su ley contra el producto de delitos graves, no los controles de exportación de Estados Unidos. Es decir, juzga cómo se obtuvieron y movieron los equipos dentro de su jurisdicción. Una violación de las reglas estadounidenses tendría que probarse en Estados Unidos.

[ANÁLISIS] Aun así, el momento es relevante. Los cargos llegan pocos días antes de que entre en vigor la ley que prohíbe vender a China los chips más avanzados, y dan argumentos a los legisladores que la impulsaron.

## Los mercados

[HECHO] Las acciones de Nvidia bajaban alrededor de 2% en la mañana del lunes, según Yahoo Finance e Investing.com. Esos medios lo atribuyen sobre todo a la nueva ley, no a este caso.

## Qué sigue

[ANÁLISIS] Habrá que ver si el Departamento de Justicia estadounidense presenta su propia acusación, algo que el secretario de Comercio, Howard Lutnick, dijo esperar cuando compareció ante el Senado a mediados de mes.

${INVEST}`,
    context: "El caso Megaspeed provocó audiencias en el Senado estadounidense en diciembre y ayudó a que el Congreso aprobara por unanimidad controles más estrictos a la exportación de chips.",
    whyItMatters: "Muestra que la vigilancia sobre los chips de inteligencia artificial ya no depende solo de Estados Unidos.",
    consequences: "Los fabricantes y distribuidores tendrán que comprobar mejor quién es el cliente final de sus equipos.",
    mexicoImpact: "México es un gran ensamblador de servidores para Estados Unidos. Reglas de rastreo más duras aumentarían los controles en esas plantas.",
    mapEvent: { lat: 1.2903, lng: 103.8520, kind: "evento", label: "Singapur" },
    sources: [
      src("NBC News — Singapore formally charges Megaspeed with conspiring to illegally transfer Nvidia chips", "https://www.nbcnews.com/world/asia/singapore-formally-charges-megaspeed-conspiring-transfer-nvidia-chips-rcna616693"),
      src("Al Jazeera — Singapore charges Megaspeed with illegally transferring Nvidia chips", "https://www.aljazeera.com/economy/2026/12/28/singapore-charges-megaspeed-with-illegally-transferring-nvidia-chips"),
      src("UPI — Singapore charges Megaspeed in Nvidia chip investigation", "https://www.upi.com/Top_News/World-News/2026/12/28/singapore-Megaspeed-charged/1301798433389"),
      src("Fox Business — Singapore charges Megaspeed with conspiring to illegally transfer $161M in servers", "https://www.foxbusiness.com/fox-news-tech/singapore-charges-megaspeed-conspiring-illegally-transfer-161m-servers-nvidia-chips"),
      src("Gizmodo — Singapore Becomes the First Country to File Criminal Charges Against Nvidia Partner Megaspeed", "https://gizmodo.com/singapore-becomes-the-first-country-to-file-criminal-charges-against-nvidia-partner-megaspeed-2000857069"),
      src("Euronews — Singapore brings criminal charges against Megaspeed", "https://www.euronews.com/2026/12/28/singapore-brings-criminal-charges-against-megaspeed-over-alleged-illegal-transfers-of-nvid"),
      src("Benzinga — Singapore Charges Megaspeed in Nvidia Chip Investigation", "https://www.benzinga.com/markets/prediction-markets/26/12/64462382/nvidia-megaspeed-singapore-server-charges"),
      src("Yahoo Finance — Nasdaq and S&P 500 Falls as Cuba Strike Sends Shockwaves Through Global Markets", "https://finance.yahoo.com/markets/stocks/articles/nasdaq-p-500-falls-cuba-165709158.html"),
      src("Investing.com — Why is NVIDIA stock sliding today?", "https://www.investing.com/news/stock-market-news/why-is-nvidia-stock-sliding-today-93CH-5104769"),
    ],
    developing: true, authorName: DESK, authorRole: "Tecnología",
  },
  {
    at: "2026-12-28T19:56:00Z", slug: "leverkusen-alemania-derrumbe-edificio-alkenrath-dos-muertos-desaparecidos", kind: "noticia",
    title: "Se derrumba un edificio de viviendas en Leverkusen, Alemania: hay al menos dos muertos",
    subtitle: "Unos 300 rescatistas buscan a los desaparecidos. Se investiga una explosión, pero la causa no está confirmada.",
    category: "ultima-hora", regions: ["europa"], countries: ["DEU"], tags: ["Alemania", "Leverkusen", "derrumbe", "explosión", "rescate", "Herbert Reul"],
    summary: [
      "El edificio de cuatro pisos cayó hacia las 3:33 de la madrugada, hora local.",
      "Las cifras de desaparecidos cambian según el medio; un reporte habla de 10.",
      "Los rescatistas planean trabajar toda la noche.",
    ],
    body: `[HECHO] Un edificio de viviendas de cuatro pisos se derrumbó la madrugada de este lunes 28 de diciembre en Leverkusen, en el oeste de Alemania. Hay al menos dos muertos, según The Local y Euronews.

[HECHO] El colapso ocurrió hacia las 3:33, hora local, en el barrio de Alkenrath, según LBC y el sitio alemán Nacionale. Unas 300 personas participan en la búsqueda, según LBC y TVP World.

## Cuántas personas faltan

[EN DESARROLLO] Las cifras no coinciden y han cambiado durante el día. Un reporte difundido por Yahoo News habla de 10 desaparecidos. Otros medios mencionan a varias personas sin precisar el número. Tampoco hay un dato único de cuántas estaban dentro.

[HECHO] Hay sobrevivientes. Los primeros reportes hablaban de cuatro heridos, según LBC y Yahoo News.

## Qué se sabe de la causa

[DECLARACIÓN: Herbert Reul] El ministro del Interior de Renania del Norte-Westfalia dijo que parece haber ocurrido una explosión en la parte alta del edificio y no en la baja, según LBC y Nacionale. Aclaró que es una suposición.

[HECHO] La causa oficial sigue sin determinarse y la policía investiga, según Bluewin y Nacionale.

[ANÁLISIS] El lugar de una explosión ayuda a los peritos a saber qué la provocó. Pero mientras haya personas bajo los escombros, la prioridad es el rescate y las pruebas tardarán. Cualquier explicación definitiva en estas horas debe tomarse con cautela.

## Un nombre conocido

[ANÁLISIS] Leverkusen es sede de un gran parque químico, donde una explosión causó varias muertes en julio de 2021. No hay ninguna información que relacione aquel hecho con el derrumbe de este lunes, que ocurrió en una zona de viviendas.

## La búsqueda

[HECHO] Los equipos prevén seguir durante la noche, según The Local y otros reportes de la tarde.

[ANÁLISIS] Las primeras 24 horas son las más importantes en un derrumbe. El frío de diciembre reduce el tiempo de supervivencia, pero los huecos que quedan entre las losas pueden proteger a una persona.

## Qué sigue

[ANÁLISIS] Falta una lista confirmada de residentes, el estado de los rescatados y los primeros resultados de los peritos.`,
    context: "Leverkusen está junto al río Rin, cerca de Colonia, en el estado más poblado de Alemania.",
    whyItMatters: "Hay personas atrapadas o sin localizar, y la causa puede tener consecuencias para otros edificios.",
    consequences: "Si se confirma una explosión, habrá una investigación penal y posibles revisiones de seguridad en viviendas similares.",
    mexicoImpact: "En los reportes consultados no se mencionan mexicanos entre las víctimas.",
    mapEvent: { lat: 51.0400, lng: 7.0300, kind: "evento", label: "Alkenrath, Leverkusen, Alemania (ubicación aproximada)" },
    sources: [
      src("The Local — Building collapse in western Germany leaves two dead and several missing", "https://www.thelocal.de/20261228/germany-building-collapse-leaves-two-dead-and-several-missing"),
      src("Euronews — Leverkusen apartment building collapse leaves at least two dead", "https://www.euronews.com/2026/12/28/leverkusen-apartment-building-collapse-leaves-at-least-two-dead"),
      src("Yahoo News — Two dead and 10 missing in Germany after apartment building collapses", "https://www.yahoo.com/news/world/articles/two-dead-10-missing-germany-191831002.html"),
      src("LBC — One dead and four injured in Germany as apartment building collapses following explosion", "https://www.lbc.co.uk/article/leverkusen-apartment-collapse-explosion-5HjdpyK_2/"),
      src("TVP World — Hundreds search for survivors as German apartment block collapse kills one", "https://tvpworld.com/97254446/germany-one-dead-as-residential-building-collapses-in-leverkusen"),
      src("Nacionale — Warum ist das Haus in Leverkusen eingestürzt? (en alemán)", "https://www.nacionale.com/de/articles/warum-ist-haus-in-leverkusen-eingestuerzt-ursache-explosion-alkenrath-angehoerige-telefon"),
      src("Bluewin — House Collapse in Leverkusen: No Clues Yet as to the Cause", "https://bluewin.ch/en/news/house-collapse-in-leverkusen-no-clues-yet-as-to-the-cause-li.3733038"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-28T19:56:00Z", slug: "wall-street-baja-ley-chips-ataque-cuba-nasdaq-nvidia-micron-28-diciembre-2026", kind: "noticia",
    title: "Wall Street baja por la ley de chips y el ataque a Cuba; el Nasdaq es el más golpeado",
    subtitle: "Nvidia pierde alrededor de 2% y Micron cae más. Son datos tomados durante la sesión, antes del cierre.",
    category: "trading", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "MEX"], tags: ["Wall Street", "Nasdaq", "S&P 500", "Nvidia", "Micron", "chips", "Cuba"],
    summary: [
      "El S&P 500 retrocedía cerca de 0.5% y el Nasdaq, entre 0.7% y 1%.",
      "Los fabricantes de chips encabezan las pérdidas.",
      "El dólar se mantenía por debajo de 20 pesos.",
    ],
    body: `[HECHO] Las bolsas de Nueva York operaban a la baja este lunes 28 de diciembre. Los inversionistas reaccionaron a la nueva ley que limita la venta de chips a China y al ataque de Estados Unidos contra Cuba, según Investing.com, Yahoo Finance y Benzinga.

## Los índices

[HECHO] El S&P 500 perdía entre 0.4% y 0.6%, en torno a 7,400 puntos, según TheStreet, Benzinga e Investing.com.

[HECHO] El Nasdaq caía entre 0.7% y 1%, según TheStreet, El Financiero e Investing.com. El Dow Jones cedía cerca de 0.3%, según Yahoo Finance e Investing.com.

[EN DESARROLLO] Las cifras cambian con la hora de cada reporte. Al publicar esta nota no había un cierre oficial. Algunos sitios muestran alzas, pero corresponden a la sesión del jueves 24.

## Los chips, en el centro

[HECHO] Nvidia bajaba alrededor de 2%, según Investing.com y Yahoo Finance. Micron perdía entre 2% y 3.3%, según los mismos medios.

[HECHO] El detonante fue el anuncio de Trump de que dejará entrar en vigor la ley sin firmarla, según Yahoo Finance y Kotak Neo.

[ANÁLISIS] La baja es moderada para una noticia de ese tamaño. Buena parte ya estaba en los precios, porque el Congreso aprobó la ley hace una semana y Nvidia había dejado de enviar a China varios de sus productos. Lo que falta conocer es la respuesta de Pekín.

## Cuba pesa menos

[ANÁLISIS] El ataque añade incertidumbre, pero su efecto económico directo es pequeño. Cuba no es un productor importante de petróleo ni un socio comercial de peso para Estados Unidos. El riesgo para los mercados sería una escalada que afecte la navegación en el Golfo de México o el Caribe.

## México

[HECHO] El dólar se cotizaba entre 19.85 y 19.94 pesos, según El Financiero, Líder Empresarial y Red Financiera. Es una depreciación pequeña del peso frente al jueves.

[EN DESARROLLO] Para la Bolsa Mexicana los datos no coinciden. El Financiero reportó una ligera alza en la apertura y otro medio, una baja de 1% más tarde.

## Qué sigue

[ANÁLISIS] El volumen es bajo entre Navidad y Año Nuevo, y eso exagera los movimientos. La atención estará en la reacción de China, en la entrada en vigor de la ley y en lo que haga Cuba.

${INVEST}`,
    context: "El jueves 24 de diciembre el S&P 500 cerró en 7,430.93 puntos y el Nasdaq, en 25,187.15. El viernes no hubo operaciones por Navidad.",
    whyItMatters: "Las empresas de chips han sostenido buena parte de las ganancias de la bolsa estadounidense, y sus caídas arrastran a los fondos de ahorro de todo el mundo.",
    consequences: "Una represalia china con minerales críticos podría ampliar las pérdidas del sector.",
    mexicoImpact: "Las afores tienen inversiones ligadas a los índices de Estados Unidos. Un día de bajas moderadas no cambia el ahorro de largo plazo.",
    heroImage: photo("nyse", "Piso de remates de la Bolsa de Nueva York. Foto de archivo, no corresponde a la jornada descrita."),
    sources: [
      src("Investing.com — U.S. stocks fall as Cuba strikes, AI chip curbs weigh on tech shares", "https://investing.com/news/stock-market-news/premarket-movers--nvidia-micron-fall-usa-rare-earth-jumps-5104498"),
      src("Yahoo Finance — Stock market today: S&P 500, Nasdaq slip following US strike on Cuba", "https://finance.yahoo.com/markets/live/stock-market-today-monday-december-28-dow-sp-500-nasdaq-cuba-strike-143308358.html"),
      src("Yahoo Finance — Micron Falls 2% as Trump Lets China Chip Export Bill Become Law", "https://finance.yahoo.com/markets/stocks/articles/micron-falls-2-trump-lets-152905189.html"),
      src("Benzinga — Tech Slips on Cuba Strike, China Chip Curbs: Stock Market Today", "https://benzinga.com/markets/equities/26/12/64458985/stock-market-today-cuba-strike-china-chip-curbs-natural-gas"),
      src("TheStreet — Stock Market Today: December 28, 2026", "https://pro.thestreet.com/stock-market-today/2026-12-28"),
      src("Kotak Neo — US Chip Stocks Fall as Trump Allows China Export Curbs to Become Law", "https://www.kotakneo.com/news/global-markets/us-chip-stocks-fall-nvidia-amd-micron-and-intel-slide-as-trump-allows-china-export-curbs-to-become-law/"),
      src("El Financiero — BMV y Wall Street hoy 28 de diciembre de 2026", "https://www.elfinanciero.com.mx/mercados/2026/12/28/bmv-wall-street-hoy-28-de-diciembre-de-2026/"),
      src("Líder Empresarial — Wall Street retrocede y el dólar cotiza en 19.91 pesos", "https://www.liderempresarial.com/mercados-financieros-hoy-28-de-diciembre-wall-street-retrocede-y-el-dolar-cotiza-en-19-91-pesos/"),
      src("Red Financiera — Se desliza el peso 8.2 centavos; venden dólar en 19.94", "https://redfinanciera.mx/se-desliza-el-peso-8-2-centavos-venden-dolar-en-19-94/"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
];

export default day;
