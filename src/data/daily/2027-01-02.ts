import { DESK, INVEST, photo, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  {
    at: "2027-01-02T12:56:00Z", slug: "mojtaba-jamenei-muerto-fuentes-israelies-iran-lo-niega-vahidi-television-trump-50-50-2-enero-2027", kind: "noticia", featured: true,
    title: "Fuentes israelíes dan por muerto a Mojtaba Jamenei; Irán asegura que está vivo",
    subtitle: "Ningún gobierno ha confirmado la muerte del líder supremo. El jefe de la Guardia Revolucionaria, a quien también daban por muerto, habló por teléfono en la televisión estatal.",
    category: "medio-oriente", regions: ["medio-oriente", "estados-unidos-canada"], countries: ["IRN", "ISR", "USA"], tags: ["Mojtaba Jamenei", "Irán", "Israel", "Ahmad Vahidi", "Guardia Revolucionaria", "Mashhad", "Trump"],
    summary: [
      "La versión de la muerte viene de fuentes anónimas citadas por medios israelíes.",
      "Israel reconoce que lo atacó, pero no ha confirmado el resultado.",
      "Trump calculó la probabilidad entre «50-50» y «70-30».",
    ],
    body: `[EN DESARROLLO] No se sabe con certeza si Mojtaba Jamenei, líder supremo de Irán, sobrevivió al bombardeo de Mashhad. Medios israelíes lo dan por muerto y Teherán lo niega. Ninguna de las dos partes ha mostrado pruebas.

## Lo que dice cada parte

[HECHO] El Canal 12 de Israel informó, con base en fuentes israelíes no identificadas, que Jamenei murió en el ataque a su búnker en Mashhad, según The Times of Israel y Enlace Judío.

[HECHO] El ejército israelí reconoce que lo atacó, pero sigue evaluando el resultado y no ha confirmado la muerte, según NBC News e Iran International.

[HECHO] Irán comunicó a líderes de la región que Jamenei está vivo, según The Guardian, citado por Haaretz. La agencia Report atribuye el mensaje al canciller Abás Araghchi.

[DECLARACIÓN: Donald Trump] El presidente dijo a The New York Times que la probabilidad de que haya muerto es de «50-50, quizá 70-30», según Khaleej Times e Iran International.

## El caso de Vahidi

[HECHO] Las mismas versiones daban por muerto a Ahmad Vahidi, jefe de la Guardia Revolucionaria. Horas después, habló por teléfono en la televisión estatal iraní y llamó mentiras a esos reportes, según Iran International y Clash Report.

[ANÁLISIS] Esa llamada debilita una parte de la versión israelí, pero no resuelve la otra: que Vahidi esté vivo no prueba que Jamenei también lo esté.

## Por qué es tan difícil saberlo

[HECHO] Jamenei no ha aparecido en público desde que asumió el cargo, hace unos diez meses, según The Statesman y El Informador. Por eso, su ausencia de hoy no demuestra nada.

[ANÁLISIS] Las dos partes tienen motivos para adelantarse. A Israel le conviene sembrar dudas en la cadena de mando iraní. A Irán le conviene mostrar continuidad. Un video reciente y verificable, o un anuncio oficial de sucesión, valdría más que cualquier fuente anónima.

## Qué pasaría si se confirma

[HECHO] Su padre, Alí Jamenei, murió en un bombardeo el 28 de febrero de 2026, el primer día de la guerra. Mojtaba lo sucedió.

[ANÁLISIS] Irán tendría que elegir a su tercer líder supremo en menos de un año, en plena guerra. La muerte del padre no derrumbó al gobierno, así que tampoco hay que dar por hecho que la del hijo lo haría.

## Qué sigue

[HECHO] Trump anunció una conferencia de prensa para la mañana de este sábado en Mar-a-Lago, como informamos. Al publicar esta nota aún no empezaba.

[EN DESARROLLO] Actualizaremos la nota si hay una confirmación oficial o una prueba de vida.`,
    context: "Estados Unidos e Israel reanudaron el viernes los bombardeos contra Irán tras una pausa de meses. Jamenei fue uno de los blancos de la primera oleada.",
    whyItMatters: "El líder supremo tiene la última palabra sobre las fuerzas armadas y el programa nuclear. De su estado depende quién puede ordenar más ataques o aceptar una tregua.",
    consequences: "Una confirmación abriría una sucesión en plena guerra y podría endurecer las represalias iraníes.",
    mexicoImpact: "Indirecto: mientras más incierto sea el mando en Irán, más volátil será el precio del petróleo y de los combustibles que México importa.",
    mapEvent: { lat: 36.2972, lng: 59.6067, kind: "conflicto", label: "Mashhad, Irán" },
    sources: [
      src("The Times of Israel — Khamenei, IRGC chief killed in overnight airstrike, Israeli sources say; Iran said to deny", "https://www.timesofisrael.com/liveblog_entry/khamenei-irgc-chief-killed-in-overnight-airstrike-israeli-sources-say-iran-said-to-deny/"),
      src("Enlace Judío — Fuentes israelíes afirman que Jamenei y el jefe de la Guardia Revolucionaria murieron; Irán lo desmiente", "https://www.enlacejudio.com/2027/01/02/fuentes-israelies-afirman-que-jamenei-y-el-jefe-de-la-guardia-revolucionaria-murieron-en-ataque-aereo-durante-la-noche-iran-lo-desmiente/"),
      src("Haaretz — Iran Reportedly Says Mojtaba Khamenei Is Alive, Conflicting With Israeli Assessment", "https://www.haaretz.com/israel-news/israel-security/2027-01-02/ty-article/israel-assesses-irans-supreme-leader-mojtaba-khamenei-was-killed-in-strike/000001a2-d5d6-d607-a7ff-ffdfb3940000"),
      src("NBC News — U.S. and Israel launch major new attack on Iran", "https://www.nbcnews.com/world/middle-east/live-blog/live-updates-iran-trump-us-israel-launch-attack-mojtaba-khamenei-rcna617414"),
      src("Iran International — What we know: Khamenei's fate unknown as US and Israel resume war on Iran", "https://www.iranintl.com/en/202701029854"),
      src("Iran International — Trump says Khamenei and IRGC chief may have been killed in US strike", "https://www.iranintl.com/en/202701023171"),
      src("Khaleej Times — Trump says there was «50-50, maybe 70-30» chance Iran supreme leader was killed", "https://khaleejtimes.com/world/mena/trump-interview-new-york-times-iran-supreme-leader-mojtaba-khamenei-iran"),
      src("Report — Araghchi denies reports of Mojtaba Khamenei's death", "https://report.az/en/other-countries/araghchi-denies-reports-of-mojtaba-khamenei-s-death"),
      src("Clash Report — Mojtaba Khamenei Death Rumors: IRGC Chief Vahidi Calls Them Lies", "https://clashreport.com/world/articles/mojtaba-khamenei-death-reports-are-lies-iranian-irgc-chief-says-6gann4ldue9"),
      src("The Statesman — Mojtaba Khamenei killed in US-Israeli strikes, report claims; Tehran says he is alive", "https://www.thestatesman.com/world/iranian-supreme-leader-mojtaba-khamenei-killed-in-us-israeli-strikes-claims-report-tehran-says-he-is-alive-1503681538.html"),
      src("El Informador — Israel da por muerto al ayatolá tras el bombardeo en Mashdad; Irán lo niega", "https://www.informador.mx/internacional/israel-da-por-muerto-al-ayatola-tras-el-bombardeo-en-mashdad-iran-lo-niega-20270102-0027.html"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2027-01-02T12:56:00Z", slug: "iran-prohibe-petroleros-puertos-golfo-persico-eu-suspende-apoyo-ormuz-qatar-ras-laffan-petroleo-2-enero-2027", kind: "noticia", featured: true,
    title: "Irán prohíbe a los petroleros atracar en el Golfo y Estados Unidos deja de proteger el paso por Ormuz",
    subtitle: "La orden empieza este sábado a las 7:30 de la mañana, hora del centro de México. Qatar detuvo dos puertos y se suspendió la carga en una plataforma cerca de Basora, en Irak.",
    category: "energia", regions: ["medio-oriente", "mexico"], countries: ["IRN", "QAT", "IRQ", "USA"], tags: ["petróleo", "Ormuz", "Guardia Revolucionaria", "QatarEnergy", "Ras Laffan", "Basora", "gas natural licuado", "Brent"],
    heroImage: photo("ormuz", "Mapa de referencia del estrecho de Ormuz, por donde sale el petróleo del golfo Pérsico."),
    summary: [
      "La Guardia Revolucionaria amenaza con atacar las terminales que reciban buques.",
      "El Brent cerró 2026 en 90.33 dólares; los mercados reabren el domingo por la noche.",
      "Analistas ven posible un barril de 100 dólares si se daña la infraestructura.",
    ],
    body: `[HECHO] La Guardia Revolucionaria de Irán prohibió a los buques petroleros atracar en terminales del golfo Pérsico y del golfo de Omán, según Infobae, The New Arab y Washington Examiner. La orden rige desde las 17:00 de Teherán de este sábado, las 7:30 en el centro de México.

[DECLARACIÓN: Guardia Revolucionaria de Irán] El cuerpo militar advirtió que cualquier terminal que desobedezca será un «blanco legítimo», según Washington Examiner y Quinta Fuerza.

## Ormuz se queda sin escolta

[EN DESARROLLO] Estados Unidos suspendió el apoyo de seguridad a los barcos que cruzan el estrecho y desaconsejó el paso. El dato tiene un solo origen, la agencia Bloomberg, que cita a personas enteradas; LB.ua y Türkiye Today lo recogen. No encontramos un anuncio oficial.

[EN DESARROLLO] Bloomberg también reporta que el tránsito se detuvo, según LB.ua y The Japan Times. Eso no equivale a un cierre formal del estrecho.

## Los puertos que ya pararon

[HECHO] QatarEnergy suspendió las operaciones en los puertos de Ras Laffan y Mesaieed y pidió a todos los buques que salieran, según Free Press Journal y Sambad English, que citan el comunicado de la empresa. Ras Laffan es la principal salida del gas natural licuado de Qatar.

[EN DESARROLLO] La empresa no aclaró si también detuvo la producción de gas.

[EN DESARROLLO] En Irak se suspendió la carga de crudo en una plataforma cercana a Basora después de que dos drones estallaron en la zona. La información proviene de Reuters y la publican Iraqi News y otros medios. No se sabe cuánto durará.

## Qué puede pasar con el precio

[HECHO] El Brent subió 7.13% el jueves 31 de diciembre y terminó en 90.33 dólares por barril, según Trading News y CNBC. Los contratos no han cotizado de forma regular desde que empezó la ofensiva, por el feriado y el fin de semana.

[DECLARACIÓN: Andy Lipow, analista] Calcula un aumento de unos 5 dólares por el solo anuncio de los ataques. Si se dañan refinerías u oleoductos, el Brent podría llegar a 100 dólares, según CNBC y CNN Chile.

[ANÁLISIS] Circulan cotizaciones de fin de semana en plataformas alternativas. Tienen poco volumen y no sustituyen el precio oficial, así que no las usamos como referencia.

## Qué significa

[ANÁLISIS] Antes, el riesgo era cruzar el estrecho. Ahora también lo es cargar en el puerto. Irán no necesita bloquear el mar si logra que las navieras y las aseguradoras decidan no ir.

[ANÁLISIS] La amenaza también tiene límites. Irán vende su propio petróleo por esas aguas, y atacar terminales de sus vecinos podría llevarlos a entrar en la guerra.

## Qué sigue

[ANÁLISIS] Hay que mirar tres cosas: si algún puerto desafía la orden después de las 7:30, si Qatar reabre sus terminales y cómo abre el crudo el domingo por la noche.

${INVEST}`,
    context: "Antes de la guerra, cerca de una quinta parte del petróleo mundial pasaba por el estrecho de Ormuz. Durante 2026 hubo bloqueos, ataques a buques y minas en la zona.",
    whyItMatters: "El paro afecta al petróleo y también al gas natural licuado, del que dependen Asia y Europa para la electricidad y la calefacción.",
    consequences: "Podrían subir los fletes, los seguros y los combustibles desde la próxima semana, aunque ninguna terminal resulte dañada.",
    mexicoImpact: "México exporta crudo, pero importa gasolina y diésel. La Magna y la Premium empezaron el año sin estímulo al IEPS, así que un alza internacional presionaría el precio en la bomba o las finanzas públicas.",
    mapEvent: { lat: 26.5667, lng: 56.25, kind: "tension", label: "Estrecho de Ormuz" },
    sources: [
      src("Infobae — La Guardia iraní prohíbe a buques petroleros el atraque en el Golfo Pérsico y de Omán", "https://www.infobae.com/america/agencias/2027/01/02/la-guardia-irani-prohibe-a-buques-petroleros-el-atraque-en-el-golfo-persico-y-de-oman/"),
      src("The New Arab — Iran bans oil tankers from Gulf ports, threatens strikes", "https://www.newarab.com/news/iran-bans-oil-tankers-gulf-ports-threatens-strikes"),
      src("Washington Examiner — IRGC announces prohibition on the docking of all oil tankers in region", "https://www.washingtonexaminer.com/news/world/4850022/irgc-announces-prohibition-on-the-docking-of-all-oil-tankers-in-persian-gulf-and-sea-of-oman/"),
      src("Quinta Fuerza — Irán amenaza con atacar terminales petroleras del Golfo que reciban buques", "https://quintafuerza.mx/mundo/iran-amenaza-con-atacar-terminales-petroleras-del-golfo-que-reciban-buques/"),
      src("LB.ua — Bloomberg: US Suspends Security Support for Ships in Strait of Hormuz", "https://en.lb.ua/news/2027/01/02/57264_bloomberg_us_suspends_security.html"),
      src("LB.ua — Bloomberg: Shipping Through Strait of Hormuz Halts After Fresh US Strikes on Iran", "https://en.lb.ua/news/2027/01/02/57304_bloomberg_shipping_through.html"),
      src("Türkiye Today — US suspends security support for ships crossing Strait of Hormuz after IRGC warning", "https://www.turkiyetoday.com/business/us-suspends-security-support-for-ships-crossing-strait-of-hormuz-after-irgc-warning-3235734"),
      src("The Japan Times — Hormuz shipping halts again as attacks on Iran reignite risk", "https://japantimes.co.jp/business/2027/01/02/economy/hormuz-shipping-halts-iran-us-attacks"),
      src("Free Press Journal — QatarEnergy Suspends All Operations At Ras Laffan And Mesaieed Ports", "https://www.freepressjournal.in/world/west-asia-conflict-qatarenergy-suspends-all-operations-at-ras-laffan-and-mesaieed-ports-raising-concerns-over-indias-lng-supplies"),
      src("Sambad English — West Asia conflict: QatarEnergy halts all port operations amid rising tensions", "https://sambadenglish.com/national-international-news/world/west-asia-conflict-qatarenergy-halts-all-port-operations-amid-rising-tensions-12980048"),
      src("Iraqi News — Iraq suspends crude oil loading at platform near Basra oil terminal", "https://www.iraqinews.com/business/iraq-suspends-crude-oil-loading-at-platform-near-basra-oil-terminal/"),
      src("CNBC — Oil prices could top $100 again, analysts say, amid fresh U.S. strikes on Iran", "https://cnbc.com/2027/01/02/oil-prices-could-top-100-analysts-say-amid-new-us-strikes-on-iran.html"),
      src("CNN Chile — Analista prevé que el petróleo Brent podría llegar a US$100", "https://www.cnnchile.com/negocios/precio-petroleo-brent-iran-ataques-estrecho-ormuz-infraestructura-energetica/"),
      src("Trading News — Oil Price Forecast: WTI ($80.87, +5.9%), Brent ($90.33, +7.1%)", "https://www.tradingnews.com/news/oil-wti-80-87-brent-90-33-iran-strike-risk-86-11-wti-94-80-brent-usd-targets"),
    ],
    developing: true, authorName: DESK, authorRole: "Energía",
  },
  {
    at: "2027-01-02T12:56:00Z", slug: "riad-12-muertos-restos-misiles-iranies-kuwait-tres-egipcios-embajada-eu-drones-golfo-2-enero-2027", kind: "noticia", featured: true,
    title: "La represalia iraní mata a 12 personas en Riad y a tres en Kuwait",
    subtitle: "Las víctimas murieron por restos de misiles y drones interceptados, según las autoridades. La embajada de Estados Unidos en la capital saudí también fue alcanzada.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["SAU", "KWT", "JOR", "QAT", "IRN"], tags: ["Riad", "Kuwait", "Irán", "misiles", "embajada de Estados Unidos", "Jordania", "Qatar", "Arabia Saudita"],
    summary: [
      "En Riad hay además 13 heridos, según Defensa Civil.",
      "Jordania dice que derribó siete misiles balísticos.",
      "Qatar reporta daños materiales, sin heridos.",
    ],
    body: `[HECHO] Doce personas murieron y 13 resultaron heridas en Riad por la caída de restos de misiles iraníes interceptados, informó Defensa Civil de Arabia Saudita, según Gulf News, Saudi Gazette y The Times of Israel.

[HECHO] Los fragmentos eran de dos misiles balísticos dirigidos hacia la región de la capital y cayeron en el sur de la ciudad, según The Times of Israel y CBS News.

[EN DESARROLLO] Las autoridades no han dado la nacionalidad de las víctimas.

## Kuwait

[HECHO] Tres ciudadanos egipcios murieron y otros tres fueron heridos en los ataques iraníes contra Kuwait, según Xinhua, Gulf News y Times Kuwait, que citan al Ministerio de Defensa.

## La embajada de Estados Unidos

[HECHO] Dos drones lanzados desde Irán alcanzaron la embajada estadounidense en Riad, de acuerdo con el Ministerio de Defensa saudí. Hubo un incendio pequeño y daños menores, sin heridos, según Arab News. The Times of Israel y The Standard también reportan el ataque, con fuentes diplomáticas.

## Otros países

[HECHO] Jordania informó que destruyó siete misiles balísticos lanzados desde Irán, según Gulf News y Demócrata.

[HECHO] Arabia Saudita también interceptó misiles que iban hacia Al-Kharj, donde está la base aérea Príncipe Sultán, con presencia de tropas estadounidenses. Las fuentes no coinciden en el número: unas hablan de cinco y otras de siete.

[HECHO] En Qatar, un dron causó daños en una zona logística, sin heridos, según Gulf News. Middle East Eye reportó además un ataque contra la embajada estadounidense en Doha.

## Qué dice Irán

[DECLARACIÓN: Guardia Revolucionaria de Irán] Afirma que sus blancos fueron instalaciones militares de Estados Unidos, entre ellas las de Al-Kharj y la base Ali Al Salem, en Kuwait, según Iran International y The Defense Post. No encontramos confirmación independiente de daños en esas bases.

## Por qué mata un misil interceptado

[ANÁLISIS] Interceptar no significa desaparecer. El misil se rompe en el aire, pero sus partes caen a gran velocidad y pueden llevar combustible o explosivo. Sobre una ciudad, una defensa exitosa también puede dejar muertos.

## Qué significa

[ANÁLISIS] Estos gobiernos no lanzaron la ofensiva contra Irán, pero ya cuentan muertos. Eso los pone ante una decisión difícil: seguir pidiendo que se negocie o responder. Si alguno entra en la guerra, el conflicto cambia de tamaño.

## Qué sigue

[EN DESARROLLO] Los balances pueden subir. Irán no ha dicho cuándo terminarán sus represalias.`,
    context: "En la primera etapa de la guerra, desde febrero de 2026, Irán también atacó países del Golfo que alojan bases de Estados Unidos.",
    whyItMatters: "Es la señal más clara de que la nueva etapa de la guerra ya no se limita a Irán e Israel.",
    consequences: "Podría haber más cierres aéreos, evacuaciones de personal diplomático y presión sobre los gobiernos árabes para responder.",
    mexicoImpact: "La Cancillería pidió a los mexicanos en la región mantenerse en lugares seguros y evitar viajes no esenciales.",
    mapEvent: { lat: 24.7136, lng: 46.6753, kind: "conflicto", label: "Riad, Arabia Saudita" },
    sources: [
      src("Gulf News — Saudi Arabia: 12 killed, 13 injured by Iranian missile debris in Riyadh", "https://gulfnews.com/world/gulf/saudi/saudi-arabia-12-killed-13-injured-by-falling-missile-debris-in-riyadh-1.500803526"),
      src("Saudi Gazette — 12 killed, 13 injured by debris from intercepted Iranian missiles in Riyadh", "https://saudigazette.com.sa/article/667401/saudi-arabia/12-killed-13-injured-by-debris-from-intercepted-iranian-missiles-in-riyadh"),
      src("The Times of Israel — Saudi civil defense says Iranian attacks kill 12, wound 13 in Riyadh", "https://www.timesofisrael.com/liveblog_entry/saudi-civil-defense-says-iranian-attacks-kill-12-wound-13-in-riyadh/"),
      src("CBS News — U.S. and Israel launch renewed strikes on Iran: live updates", "https://www.cbsnews.com/live-updates/us-airstrikes-iran-trump-tehran/"),
      src("Xinhua — 3 Egyptians killed, 3 wounded in Iranian attacks on Kuwait: military", "https://english.news.cn/africa/20270102/bd0d4b969a0d4456a64cf6afabd63629/c.html"),
      src("Gulf News — Three Egyptians killed in Kuwait following Iranian missile and drone attacks", "https://gulfnews.com/world/mena/three-egyptians-killed-in-kuwait-following-iranian-missile-and-drone-attacks-1.500803460"),
      src("Times Kuwait — Three Egyptian nationals killed, three injured in Iranian attacks on Kuwait", "https://timeskuwait.com/three-egyptian-nationals-killed-three-injured-in-iranian-attacks-on-kuwait/"),
      src("Arab News — Saudi Arabia says US Embassy in Riyadh attacked by drones launched from Iran", "https://www.arabnews.pk/saudi-arabia/saudi-arabia-says-us-embassy-in-riyadh-attacked-by-drones-launched-from-iran-3011729"),
      src("The Times of Israel — US embassy in Riyadh hit by drones, sources say", "https://www.timesofisrael.com/liveblog_entry/us-embassy-in-riyadh-hit-by-drones-sources-say/"),
      src("The Standard — US embassy in Riyadh hit by drones: Western diplomatic sources to AFP", "https://www.thestandard.com.hk/world/article/352900/US-embassy-in-Riyadh-hit-by-drones-Western-diplomatic-sources-to-AFP"),
      src("Gulf News — Iran attacks Gulf states, Jordan and Israel in retaliation", "https://gulfnews.com/world/gulf/iran-attacks-gulf-states-and-israel-as-jordan-shoots-down-seven-missiles-1.500802968"),
      src("Demócrata — Jordan intercepts seven missiles launched from Iran", "https://democrata.es/en/international/jordan-shoots-down-seven-ballistic-missiles-from-iran-amid-a-regional-escalation"),
      src("Gulf News — Drone attack hits logistics facility in Qatar", "https://gulfnews.com/world/gulf/qatar/qatar-confirms-drone-attack-on-wadi-aba-saleel-logistics-facility-1.500803249"),
      src("Middle East Eye — US embassy in Doha and Riyadh targeted by drones", "https://middleeasteye.net/news/drone-hits-us-embassy-qatar-iran-launches-wave-retaliatory-strikes-across-gulf"),
      src("The Defense Post — Gulf States, Jordan Report Incoming Missiles as Iran Retaliates", "https://thedefensepost.com/2027/01/02/gulf-states-jordan-report-incoming-missiles-as-iran-retaliates/"),
      src("Iran International — Cobertura en vivo del 2 de enero", "https://iranintl.com/en/liveblog/202701023937"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2027-01-02T12:56:00Z", slug: "iran-97-muertos-389-heridos-pide-consejo-de-seguridad-onu-china-rusia-condenan-ue-moderacion-2-enero-2027", kind: "noticia",
    title: "Irán reporta 97 muertos y pide una reunión urgente de la ONU; China y Rusia condenan los ataques",
    subtitle: "Los líderes de la Unión Europea piden «máxima moderación». El balance es del Ministerio de Salud iraní y no ha sido verificado de forma independiente.",
    category: "diplomacia", regions: ["medio-oriente", "europa", "china-asia-pacifico"], countries: ["IRN", "CHN", "RUS"], tags: ["ONU", "Consejo de Seguridad", "Irán", "China", "Rusia", "Unión Europea", "víctimas"],
    summary: [
      "Hay también 389 heridos; 25 son menores de edad.",
      "Irán invocó su derecho a la legítima defensa.",
      "Estados Unidos puede vetar cualquier resolución.",
    ],
    body: `[DECLARACIÓN: Ministerio de Salud de Irán] Al menos 97 personas murieron y 389 resultaron heridas por los bombardeos de Estados Unidos e Israel, según CNN Chile, Perfil y The New Arab.

[DECLARACIÓN: Ministerio de Salud de Irán] De los heridos, 215 siguen hospitalizados y 25 son menores de edad, según CNN Chile y otros medios que recogen el mismo parte.

[ANÁLISIS] La cifra viene de una de las partes en guerra y no distingue entre civiles y militares. Es preliminar: los reportes de anoche hablaban de apenas dos muertos en Mashhad.

## Irán va a la ONU

[HECHO] Irán pidió una reunión de emergencia del Consejo de Seguridad de la ONU, según la agencia rusa TASS, Channels Television e IANS. En su carta cita el artículo 51 de la Carta de la ONU, que reconoce el derecho a la legítima defensa.

[EN DESARROLLO] No encontramos confirmación de la hora ni de un resultado de la reunión.

## Cómo reaccionó el mundo

[DECLARACIÓN: Ministerio de Exteriores de China] Pekín se opone a los ataques, los condena y pide detener de inmediato las operaciones militares, según el propio ministerio, Xinhua y Al Arabiya.

[DECLARACIÓN: María Zajárova, portavoz de la cancillería rusa] Llamó a los ataques un acto de agresión «no provocado», según The Times of Israel y The Moscow Times.

[DECLARACIÓN: Ursula von der Leyen y António Costa] Los líderes de la Unión Europea pidieron «máxima moderación» y volver a negociar, según Euronews y The Boston Report.

[ANÁLISIS] La postura rusa tiene una contradicción evidente: Moscú condena una agresión mientras mantiene su invasión de Ucrania. Europa eligió un tono intermedio, sin condenar a Washington ni respaldar la ofensiva.

## ¿Puede la ONU frenar la guerra?

[ANÁLISIS] Es poco probable. Estados Unidos es miembro permanente del Consejo y tiene derecho de veto, igual que China y Rusia. Una reunión sirve para fijar posturas y abrir canales, pero no para imponer un alto al fuego contra la voluntad de Washington.

## Qué sigue

[ANÁLISIS] Importará más lo que hagan los mediadores de la región que una votación en Nueva York. También habrá que ver si China usa su peso como gran comprador de petróleo iraní para pedir que Teherán no cierre el Golfo.`,
    context: "La guerra empezó el 28 de febrero de 2026 y tuvo una pausa de meses. Estados Unidos e Israel reanudaron los bombardeos el viernes 1 de enero.",
    whyItMatters: "Las reacciones muestran quién está dispuesto a presionar a cada parte y qué tan aislado queda cada gobierno.",
    consequences: "Un Consejo de Seguridad dividido dejaría la salida diplomática en manos de mediadores regionales.",
    mexicoImpact: "Al cierre de esta nota no encontramos una postura política del gobierno mexicano sobre esta nueva ofensiva, solo recomendaciones para connacionales. En febrero de 2026, México llamó a evitar la escalada.",
    mapEvent: { lat: 40.7489, lng: -73.968, kind: "diplomacia", label: "Sede de la ONU, Nueva York" },
    sources: [
      src("CNN Chile — Irán cifra en al menos 97 los muertos tras ofensiva de Estados Unidos e Israel", "https://www.cnnchile.com/mundo/iran-97-muertos-389-heridos-ataques-estados-unidos-israel/"),
      src("CNN Chile — Irán reporta al menos 97 muertos y 389 heridos tras los nuevos ataques", "https://www.cnnchile.com/mundo/iran-balance-muertos-heridos-ataques-estados-unidos-israel/"),
      src("Perfil — Irán confirmó 97 muertos tras ataque de EE.UU. e Israel", "https://www.perfil.com/politica/iran-confirmo-97-muertos-tras-ataque-de-ee.uu.-e-israel-exige-respuesta-internacional-y-defiende-su-legitima-defensa-a77L22a9ohQe"),
      src("The New Arab — Renewed US-Israeli attacks on Iran kill 97, wound over 380", "https://www.newarab.com/news/renewed-us-israeli-attacks-iran-kill-97-wound-over-380"),
      src("TASS (agencia estatal rusa) — Iran requests UN Security Council emergency meeting", "https://tass.com/world/2244247"),
      src("Channels Television — Iran Calls For Emergency UN Security Council Meeting After Strikes", "https://www.channelstv.com/2027/01/02/us-israel-want-to-subjugate-country-iran-calls-for-emergency-un-security-council-meeting-after-strikes/"),
      src("IANS — Iran calls for emergency UNSC meet following US-Israeli strikes", "https://ianslive.in/iran-calls-for-emergency-unsc-meet-following-us-israeli-strikes--20270102105256"),
      src("Ministerio de Exteriores de China — Spokesperson's Remarks on the Latest Strikes on Iran", "https://www.fmprc.gov.cn/mfa_eng/xw/fyrbt/202701/t20270102_12090061.html"),
      src("Xinhua — China condemns renewed U.S.-Israel strikes on Iran: foreign ministry", "https://english.news.cn/20270102/409542b487234da5bbc4ec95751a78b6/c.html"),
      src("Al Arabiya — International reactions to renewed Israeli-US strikes on Iran", "https://english.alarabiya.net/News/middle-east/2027/01/02/china-condemns-usisraeli-strikes-on-iran-calls-for-immediate-halt"),
      src("The Times of Israel — Russia condemns «unprovoked» US-Israeli strikes on Iran", "https://www.timesofisrael.com/liveblog_entry/russia-condemns-unprovoked-us-israeli-strikes-on-iran/"),
      src("The Moscow Times — Russia Condemns Renewed U.S.-Israeli Strikes on Iran", "https://themoscowtimes.com/2027/01/02/russia-condemns-renewed-us-israeli-strikes-on-iran-a812652"),
      src("Euronews — European leaders call for «maximum restraint» as US and Israel resume strikes on Iran", "https://www.euronews.com/2027/01/02/european-leaders-call-for-maximum-restraint-as-us-and-israel-resume-strikes-on-iran"),
      src("The Boston Report — Russia, China Condemn Attack; EU Urges Restraint", "https://thebostonreport.com/2027/01/02/russia-china-iran-strikes-europe-restraint"),
    ],
    developing: true, authorName: DESK, authorRole: "Diplomacia",
  },
  {
    at: "2027-01-02T12:56:00Z", eventDate: "2027-01-02T02:00:00Z", slug: "sre-mexicanos-medio-oriente-que-hacer-sirme-embajada-israel-restricciones-vuelos-2-enero-2027", kind: "explicador",
    title: "Mexicanos en Medio Oriente: qué pide la Cancillería tras los ataques a Irán",
    subtitle: "La SRE recomienda quedarse en lugares seguros, registrarse en el SIRME y no viajar a la región si no es indispensable.",
    category: "mexico", regions: ["mexico", "medio-oriente"], countries: ["MEX", "ISR", "IRN"], tags: ["SRE", "mexicanos en el exterior", "SIRME", "Israel", "Medio Oriente", "vuelos", "embajada"],
    summary: [
      "Israel limita las actividades hasta el domingo 3 de enero a las 20:00, hora local.",
      "La SRE pide revisar los vuelos antes de ir al aeropuerto.",
      "No hay reporte oficial de mexicanos afectados ni de una evacuación.",
    ],
    body: `[HECHO] La Secretaría de Relaciones Exteriores (SRE) pidió a los mexicanos que están en Medio Oriente permanecer en lugares seguros y evitar desplazamientos innecesarios, según Noroeste, 24 Horas y Plaza de Armas.

## Si está en la región

[HECHO] Estas son las recomendaciones de la Cancillería, según los mismos medios:

- Seguir las indicaciones de las autoridades locales.
- Mantener contacto con la embajada o el consulado de México.
- Registrarse o actualizar sus datos en el SIRME, el registro para mexicanos en el exterior: sirme.sre.gob.mx.

## Si está en Israel

[HECHO] Las autoridades israelíes suspendieron clases, reuniones y trabajos no esenciales, según la embajada de México en ese país, citada por La Razón y Uno TV. La medida dura hasta el domingo 3 de enero a las 20:00, hora local, cuando habrá una nueva evaluación.

[ANÁLISIS] Ubique desde ahora el refugio más cercano y cuánto tarda en llegar. Muchos de los primeros heridos en Israel se lastimaron al correr durante las alarmas, como informamos.

## Si tiene un vuelo

[HECHO] La SRE recomienda no hacer viajes no esenciales a la región y consultar a la aerolínea antes de ir al aeropuerto, por posibles cancelaciones, según 24 Horas y Plaza de Armas.

[ANÁLISIS] Esto incluye las escalas. Si su vuelo a Asia pasa por Dubái, Abu Dabi o Doha, pregunte por cambios de ruta sin costo. No cancele por su cuenta antes de hablar con la aerolínea: podría perder el derecho a un reembolso.

## Lo que no se sabe

[EN DESARROLLO] La SRE no ha dicho cuántos mexicanos hay en la zona ni ha anunciado evacuaciones. Tampoco encontramos reportes de mexicanos muertos o heridos.

[ANÁLISIS] En redes circulan teléfonos de emergencia de la primera etapa de la guerra, y las notas consultadas no coinciden en varios de ellos. Por eso no los publicamos. Tome los números de las cuentas oficiales de la SRE o de cada embajada.

## Qué pasó la vez anterior

[HECHO] En marzo de 2026, la Cancillería reportó la salida de 1,154 mexicanos de Medio Oriente, según El Imparcial y El Tiempo.

## Qué sigue

[ANÁLISIS] Si los espacios aéreos siguen cerrados, la salida más viable podría ser por tierra hacia un país vecino. Esa decisión debe tomarse con la embajada, no por consejos en redes.`,
    context: "Estados Unidos e Israel reanudaron los bombardeos contra Irán el viernes 1 de enero. Irán respondió contra Israel y países del Golfo.",
    whyItMatters: "Hay mexicanos que viven, trabajan o hacen escala en países que hoy reciben ataques.",
    consequences: "Si los vuelos no se normalizan, podría hacer falta otra operación de salida como la de marzo.",
    mexicoImpact: "Directo para los mexicanos en la región, sus familias y quienes tengan viajes programados.",
    mapEvent: { lat: 32.0853, lng: 34.7818, kind: "evento", label: "Tel Aviv, Israel" },
    sources: [
      src("Noroeste — SRE pide a mexicanos en Medio Oriente permanecer en «lugares seguros»", "https://www.noroeste.com.mx/internacional/sre-pide-a-mexicanos-en-medio-oriente-permanecer-en-lugares-seguros-tras-ataques-contra-iran-DU1273686"),
      src("24 Horas — SRE emite recomendaciones a mexicanos por la guerra en Irán", "https://24-horas.mx/mundo/sre-emite-recomendaciones-a-mexicanos-por-la-guerra-en-iran/"),
      src("Plaza de Armas — Pide SRE a mexicanos en Medio Oriente extremar precauciones", "https://plazadearmas.com.mx/pide-sre-a-mexicanos-en-medio-oriente-extremar-precauciones/"),
      src("Quinta Fuerza — Mexicanos en Medio Oriente: qué pide la Cancillería", "https://quintafuerza.mx/mundo/mexicanos-en-medio-oriente-que-pide-la-cancilleria-y-a-donde-llamar-en-israel/"),
      src("La Razón — Embajada de México en Israel alerta por suspensión de clases y actividades laborales", "https://www.razon.com.mx/mexico/2027/01/01/embajada-de-mexico-en-israel-alerta-por-suspension-de-clases-y-actividades-laborales-tras-ataque-a-iran/"),
      src("Uno TV — Israel prohíbe actividades educativas y laborales; hacen llamado a mexicanos", "https://www.unotv.com/internacional/israel-prohibe-actividades-educativas-laborales-ataques-iran/"),
      src("El Imparcial — SRE evacúa a 1,154 mexicanos del Medio Oriente (marzo de 2026)", "https://www.elimparcial.com/mexico/2026/03/12/sre-evacua-a-1154-mexicanos-del-medio-oriente-no-se-reportan-heridos-y-recomiendan-no-viajar-a-la-region/"),
      src("El Tiempo — SRE reporta mil 154 mexicanos evacuados de Medio Oriente", "https://eltiempomx.com/noticia/2026/sre-reporta-mil-154-mexicanos-evacuados-de-medio-oriente.html"),
    ],
    developing: true, authorName: DESK, authorRole: "México",
  },
  {
    at: "2027-01-02T12:56:00Z", eventDate: "2027-01-02T00:00:00Z", slug: "rusia-107-drones-ucrania-tras-tregua-ano-nuevo-sumy-edificio-heridos-sloviansk-tres-muertos-2-enero-2027", kind: "noticia",
    title: "Rusia lanza 107 drones contra Ucrania al terminar la tregua; un edificio de Sumy deja al menos 11 heridos",
    subtitle: "La defensa ucraniana dice que neutralizó 92. En Sloviansk, tres personas murieron el viernes por ataques con drones.",
    category: "rusia-ucrania", regions: ["rusia-ucrania"], countries: ["UKR", "RUS"], tags: ["Ucrania", "Rusia", "drones", "Sumy", "Sloviansk", "tregua", "Navidad ortodoxa"],
    summary: [
      "Hubo impactos de drones en nueve lugares.",
      "También se usaron misiles aire-superficie.",
      "La próxima pausa está prevista para la Navidad ortodoxa.",
    ],
    body: `[DECLARACIÓN: Fuerza Aérea de Ucrania] Rusia atacó con 107 drones y misiles aire-superficie durante la noche del 1 al 2 de enero, según Ukrainska Pravda, LB.ua y UNN. Las defensas derribaron o inutilizaron 92 drones, y hubo impactos en nueve lugares.

[ANÁLISIS] El ataque llegó en cuanto terminó la tregua de Año Nuevo. Es mucho menor que el del 30 de diciembre, cuando Rusia lanzó 55 misiles y 350 drones, pero confirma que la pausa no se extendió.

## Un edificio en Sumy

[HECHO] Un ataque ruso alcanzó un edificio de viviendas de nueve pisos en la ciudad de Sumy, en el noreste, según Ukrinform y The Boston Report.

[HECHO] Hay al menos 11 heridos, entre ellos dos niños, según esos dos medios. El conteo cambia: London Business News y un balance regional preliminar hablan de 13.

## Muertos en Sloviansk

[HECHO] Tres personas murieron en Sloviansk, en la región de Donetsk, por ataques con drones pequeños guiados por video, según Censor.net y The Boston Report, que cita a la policía. Censor.net reporta otros cuatro heridos.

## El saldo final de la tregua

[DECLARACIÓN: gobierno de Ucrania] Kiev elevó a 16 los civiles muertos durante la pausa de 48 horas y a 9,775 las violaciones que atribuye a Rusia, según The Journal y News.az. El corte anterior era de seis muertos.

[DECLARACIÓN: Ministerio de Defensa de Rusia] Moscú acusa a Ucrania de 4,007 violaciones, según The Journal e Infobae. También afirma que atacó en el mar Negro un barco con carga militar para Ucrania, según The Journal y Yahoo News UK.

[ANÁLISIS] Nadie independiente ha verificado esas cuentas.

## Qué significa

[ANÁLISIS] Las pausas acordadas reducen los ataques de largo alcance mientras duran, pero no cambian la guerra. Cada una termina con drones en pocas horas. Además, la ofensiva contra Irán puede quitarle atención y defensas aéreas a Ucrania, porque los mismos interceptores se necesitan ahora en el Golfo.

## Qué sigue

[HECHO] La tercera y última pausa acordada con mediación de Estados Unidos está prevista para la Navidad ortodoxa, el 7 de enero, como informamos.

[EN DESARROLLO] Los balances de heridos pueden cambiar durante el día.`,
    context: "Es la segunda de tres treguas cortas negociadas por Washington. La primera fue por Navidad, del 24 al 26 de diciembre.",
    whyItMatters: "Mide si las pausas pueden convertirse en algo más largo. Por ahora, no hay señales de eso.",
    consequences: "El regreso de los ataques complica las conversaciones previstas para enero.",
    mexicoImpact: "Sin efecto directo inmediato. Una guerra larga mantiene la presión sobre granos, fertilizantes y energía que México importa.",
    mapEvent: { lat: 50.9077, lng: 34.7981, kind: "conflicto", label: "Sumy, Ucrania" },
    sources: [
      src("Ukrainska Pravda — Ukraine's air defences intercept 92 Russian drones in overnight attack", "https://www.pravda.com.ua/eng/news/2027/01/02/8070418/"),
      src("LB.ua — Russia Attacks Ukraine Overnight With 107 Drones and Kh-59/69 Missiles", "https://en.lb.ua/news/2027/01/02/57232_russia_attacks_ukraine_overnight.html"),
      src("UNN — The ceasefire is over: Russia attacked Ukraine with missiles and a hundred drones", "https://unn.ua/en/news/the-ceasefire-is-over-russia-attacked-ukraine-with-missiles-and-a-hundred-drones-how-many-were-destroyed"),
      src("Ukrinform — Injury toll from Russian strike on apartment building in Sumy rises to 11", "https://www.ukrinform.net/rubric-ato/4201082-injury-toll-from-russian-strike-on-apartment-building-in-sumy-rises-to-11.html"),
      src("The Boston Report — Strike Hits Sumy Apartments After Truce, Ukraine Says", "https://thebostonreport.com/2027/01/02/sumy-strike-new-year-truce-ends"),
      src("London Business News — Putin's holiday truce ends in devastation as Sumy apartment block is hit", "https://londonlovesbusiness.com/some-ceasefire-putins-holiday-truce-ends-in-devastation-as-sumy-apartment-block-is-hit"),
      src("Censor.net — Russia attacks Sloviansk with FPV drones: three killed, four others wounded", "https://censor.net/en/news/4041666/russia-attacks-sloviansk-and-surrounding-community-with-fpv-drones-three-killed-four-others-wounded"),
      src("The Journal — Fragile New Year truce between Ukraine and Russia comes to an end", "https://thejournal.ie/new-year-truce-ukraine-russia-ends-strikes-kyiv-7272626-Jan2027"),
      src("News.az — Ukraine says it neutralized 92 Russian drones in overnight attack", "https://news.az/news/ukraine-says-it-neutralized-92-russian-drones-in-overnight-attack"),
      src("Infobae — Terminó la tregua de Año Nuevo entre Rusia y Ucrania", "https://www.infobae.com/america/mundo/2027/01/01/termino-la-tregua-de-ano-nuevo-entre-rusia-y-ucrania-entre-denuncias-cruzadas-de-miles-de-violaciones/"),
      src("Yahoo News UK — Putin's forces strike «ship carrying military cargo» in Black Sea after truce ends", "https://uk.news.yahoo.com/ukraine-russia-war-latest-putin-110328588.html"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2027-01-02T12:56:00Z", slug: "ces-2027-las-vegas-6-al-9-enero-que-esperar-amd-intel-nova-lake-nvidia-robots", kind: "explicador",
    title: "CES 2027: qué esperar de la feria de tecnología que abre el miércoles en Las Vegas",
    subtitle: "AMD e Intel presentan el martes. Nvidia no aparece en el calendario oficial de conferencias, y eso también es noticia.",
    category: "tecnologia", regions: ["estados-unidos-canada"], countries: ["USA"], tags: ["CES 2027", "AMD", "Intel", "Nvidia", "Nova Lake", "robots", "inteligencia artificial", "chips"],
    summary: [
      "La feria va del 6 al 9 de enero; los anuncios para la prensa empiezan el 4.",
      "Se esperan nuevos procesadores para computadoras.",
      "La fecha de venta de varios productos no está confirmada.",
    ],
    body: `[HECHO] El CES 2027, una de las ferias de tecnología más grandes del mundo, se celebra del miércoles 6 al sábado 9 de enero en Las Vegas, según TecAdmin y Tech or Coffee. Los días 4 y 5 son para la prensa.

## Los chips, otra vez al centro

[HECHO] AMD e Intel tienen eventos programados para el martes 5 de enero, según TecAdmin y StockTitan. Las horas publicadas no coinciden entre medios, así que conviene consultarlas en la página de cada empresa.

[EN DESARROLLO] De Intel se espera más información sobre Nova Lake, su próxima familia de procesadores. Algunos reportes creen que el lanzamiento formal sería después, en otro evento. La empresa no lo ha aclarado.

[EN DESARROLLO] De AMD se espera su arquitectura Zen 6. Es una previsión de la prensa especializada, no un anuncio.

## El caso Nvidia

[HECHO] Nvidia no está en la lista oficial de conferencias, según TecAdmin y BigGo Finance. Su director, Jensen Huang, participaría en un encuentro aparte, pero los detalles no están confirmados.

[ANÁLISIS] Si espera una tarjeta gráfica nueva para jugar, baje las expectativas: lo que se anticipa va más hacia robots, autos autónomos y servidores.

## Los robots

[HECHO] Los robots con forma humana serán otro de los temas. TrendForce prevé el debut de uno de Samsung, y varios avances de la feria los señalan como protagonistas.

[ANÁLISIS] Un robot que camina en un escenario no es un producto a la venta. En el CES conviene hacer tres preguntas: cuánto cuesta, cuándo se vende y si la demostración fue en vivo.

## ¿Espero para comprar computadora?

[ANÁLISIS] Si su equipo funciona, puede valer la pena esperar unas semanas. Los modelos nuevos suelen tardar en llegar a México, pero su anuncio a veces abarata los anteriores. Si la necesita para trabajar o estudiar, no hay razón para detener la compra por productos sin precio ni fecha.

## Qué sigue

[ANÁLISIS] La guerra en Irán puede restarle atención a la feria y mover las acciones tecnológicas el lunes, antes del primer anuncio.

[HECHO] Publicaremos lo que se confirme a partir del martes, cuando las empresas hagan sus presentaciones.`,
    context: "El CES se celebra cada enero en Las Vegas. Muchas marcas lo usan para mostrar productos que llegan a las tiendas meses después, o que nunca llegan.",
    whyItMatters: "Lo que presentan los fabricantes de chips define las computadoras y los autos que se venderán durante el año.",
    consequences: "Los anuncios pueden mover el precio de los equipos actuales y las acciones del sector.",
    mexicoImpact: "México ensambla servidores, computadoras y autopartes para las marcas que exponen ahí, y es un mercado importante para sus productos.",
    mapEvent: { lat: 36.1316, lng: -115.1517, kind: "evento", label: "Centro de Convenciones de Las Vegas" },
    sources: [
      src("TecAdmin — CES 2027: Dates, Keynotes & What AMD, Intel, Nvidia Will Show", "https://tecadmin.net/ces-2027/"),
      src("TrendForce — CES 2027 Preview: NVIDIA May Outline Server Rental Plans, AMD, Intel CPU Updates, Samsung Humanoid Debut", "https://www.trendforce.com/news/2026/12/28/news-ces-2027-preview-nvidia-may-outline-server-rental-plans-amd-intel-cpu-updates-samsung-humanoid-debut/"),
      src("StockTitan — CES 2027 Schedule: Keynote Dates, Times and Where to Watch AMD and Intel", "https://www.stocktitan.net/articles/ces-2027-dates-keynote-schedule-amd-intel-nvidia"),
      src("Tech or Coffee — CES 2027: Dates, Keynotes and What to Expect in Las Vegas", "https://techorcoffee.com/blog/ces-2027-dates-keynotes-and-what-to-expect-in-las-vegas"),
      src("BigGo Finance — Nvidia, AMD, Intel Chiefs to Make CES 2027 Pitch for AI Beyond the Data Center", "https://finance.biggo.com/news/d0398eb0-bb99-49ec-a21f-71ed63cd1322"),
    ],
    authorName: DESK, authorRole: "Tecnología",
  },
];

export default day;
