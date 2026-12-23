import { DESK, INVEST, photo, src, type NewsSeed } from "../news";

/** Miércoles 23 de diciembre de 2026 (centro de México). */
const day: NewsSeed[] = [
  {
    at: "2026-12-23T12:55:00Z", slug: "inflacion-mexico-468-primera-quincena-diciembre-2026-maximo-dos-anos", kind: "noticia", featured: true,
    title: "La inflación en México salta a 4.68% en la primera quincena de diciembre, su nivel más alto en dos años",
    subtitle: "El dato del Inegi superó por mucho el 4.04% que esperaban los analistas; la inflación subyacente quedó en 3.77%.",
    category: "economia", regions: ["mexico"], countries: ["MEX"], tags: ["inflación", "Inegi", "Banxico", "INPC", "IGAE", "tasas de interés"],
    summary: [
      "La inflación anual pasó de 3.88% en noviembre a 4.68% en la primera quincena de diciembre.",
      "Los precios subieron 1.02% en solo una quincena.",
      "Banxico había dejado su tasa en 6.25% seis días antes.",
    ],
    body: `[HECHO] La inflación anual en México llegó a 4.68% en la primera quincena de diciembre, según los datos del Inegi publicados este miércoles 23 de diciembre y recogidos por La Razón, Reuters y FXStreet. Es el nivel más alto desde octubre de 2024, de acuerdo con FXStreet; Reuters también lo describe como el mayor en dos años.

[HECHO] El Índice Nacional de Precios al Consumidor subió 1.02% frente a la quincena anterior, según La Razón y FXStreet.

## Muy por encima de lo previsto

[HECHO] La encuesta de Reuters entre analistas, publicada el 21 de diciembre, anticipaba 4.04%, según Devdiscourse y GazeWire. La diferencia con el dato oficial es de 0.64 puntos porcentuales.

[HECHO] La inflación subyacente, que excluye los precios más volátiles, se ubicó en 3.77% anual, según La Razón y Reuters. Los analistas esperaban 3.70%.

[ANÁLISIS] La brecha entre ambas cifras es la clave de lectura. La inflación general se disparó, pero la subyacente se desvió apenas unas centésimas del pronóstico. Eso apunta a que el salto viene sobre todo de los precios volátiles, como los agropecuarios, y no de un encarecimiento parejo de toda la economía.

## El dilema de Banxico

[HECHO] El Banco de México mantuvo su tasa en 6.25% el 17 de diciembre, en una decisión dividida: el subgobernador Jonathan Heath votó por subirla a 6.50%, según el comunicado del banco central y Reuters.

[ANÁLISIS] El dato da argumentos a quienes piden más cautela. Un solo reporte no obliga a mover la tasa, pero si el alza se contagia a los precios subyacentes será más difícil sostener la pausa.

## La economía, con mejor ritmo

[HECHO] El Inegi también informó que la actividad económica, medida por el IGAE, creció 0.5% en octubre frente a septiembre, mes en que había caído 0.7%, según The Rio Times y Newsquawk.

## Qué sigue

[ANÁLISIS] El reporte de la inflación de todo diciembre, que se publica en enero, dirá si fue un golpe pasajero o el inicio de una racha. El punto por vigilar es la subyacente.

${INVEST}`,
    context: "La meta permanente de Banxico es una inflación de 3%, con un margen de un punto porcentual hacia arriba o hacia abajo. El dato de 4.68% queda fuera de ese rango.",
    whyItMatters: "La inflación reduce lo que alcanza a comprar el salario y pesa en las decisiones sobre tasas de interés, créditos y ahorro.",
    consequences: "Podría enfriar cualquier expectativa de recortes de tasas y reabrir la discusión sobre un alza en 2027.",
    mexicoImpact: "El golpe llega en plena temporada de cenas y compras navideñas, y afecta más a los hogares que destinan la mayor parte de su ingreso a alimentos.",
    heroImage: photo("banxico", "Edificio del Banco de México en el Centro Histórico. Foto de archivo, no corresponde a la fecha de la nota."),
    sources: [
      src("La Razón — Inflación en México llega a 4.68% anual en la primera quincena de diciembre: Inegi", "https://www.razon.com.mx/negocios/2026/12/23/inflacion-en-mexico-llega-a-468-anual-en-la-primera-quincena-de-diciembre-inegi/"),
      src("FXStreet — La inflación de la primera mitad de diciembre se dispara al 4.68% anual, su nivel más alto desde 2024", "https://www.fxstreet.es/news/mexico-la-inflacion-de-la-primera-mitad-de-diciembre-se-dispara-al-468-anual-su-nivel-mas-alto-desde-2024-202612231208"),
      src("WBOW (Reuters) — Mexican inflation hits highest point in two years", "https://1027wbow.com/2026/12/23/mexican-inflation-hits-highest-point-in-two-years-in-early-october/"),
      src("Newsquawk — Mexican Mid-month CPI (Dec YY) 4.68% (Prev. 3.96%)", "https://www.newsquawk.com/headlines/mexican-mid-month-cpi-dec-yy-468-prev-396"),
      src("GazeWire — Mexico inflation hits 4.68%, highest in two years", "https://gazewire.com/economy/mexico-inflation-jumps-to-4-68-highest-in-two-years-overshooting-forecasts"),
      src("Devdiscourse (Reuters) — Poll: Mexico's headline inflation likely rose to highest level in seven months", "https://www.devdiscourse.com/article/international/4024157-poll-mexicos-headline-inflation-likely-rose-to-highest-level-in-seven-months"),
      src("Banco de México — Anuncio de política monetaria, 17 dic 2026", "https://www.banxico.org.mx/publicaciones-y-prensa/anuncios-de-las-decisiones-de-politica-monetaria/%7B14AC4FB4-390E-3B0C-BA3D-C035E78959FF%7D.pdf"),
      src("WTBX (Reuters) — Mexico central bank holds rate at 6.25%", "https://wtbx.com/2026/12/17/mexico-central-bank-holds-rate-at-6-25-suggests-rates-will-remain-steady/"),
      src("The Rio Times — Mexico's Economy Grew 0.5% in October", "https://www.riotimesonline.com/mexico-economic-activity-october-2026-igae"),
      src("Newsquawk — Mexican Economic Activity (Oct MM) 0.50% (Prev. -0.70%)", "https://www.newsquawk.com/headlines/mexican-economic-activity-oct-mm-050-prev--070"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2026-12-23T12:55:00Z", slug: "rusia-ataca-zaporiyia-kiev-14-muertos-horas-antes-tregua-navidad", kind: "noticia",
    title: "Rusia bombardea Zaporiyia y Kiev horas antes de la tregua de Navidad; hay al menos 14 muertos",
    subtitle: "El primer alto el fuego de 48 horas debe comenzar este miércoles a las 15:00, hora del centro de México.",
    category: "rusia-ucrania", regions: ["rusia-ucrania", "europa"], countries: ["UKR", "RUS"], tags: ["Ucrania", "Rusia", "Zaporiyia", "Kiev", "tregua", "Zelenski"],
    summary: [
      "Misiles y drones rusos golpearon varias ciudades entre la noche del martes y la mañana del miércoles.",
      "Zaporiyia concentró la mayoría de las víctimas; en Kiev murieron dos personas.",
      "El Kremlin asegura que respetará la tregua si Ucrania también lo hace.",
    ],
    body: `[HECHO] Rusia lanzó misiles y drones contra Kiev, Zaporiyia y otras zonas de Ucrania entre la noche del martes 22 y la mañana del miércoles 23 de diciembre, horas antes de la tregua navideña. Al menos 14 personas murieron, según Al Jazeera y NBC News.

[EN DESARROLLO] El balance sigue cambiando y los medios no coinciden: los primeros reportes hablaban de 7 a 12 fallecidos y otros posteriores dan cifras superiores a 14. La diferencia depende de la hora del corte y de las regiones incluidas.

## Dónde golpearon

[HECHO] Zaporiyia fue la ciudad más castigada. Un ataque nocturno mató a siete personas, según AP y Euronews. Otro bombardeo, ya por la mañana, elevó el saldo; entre las víctimas hay una madre y sus dos hijas, según reportes de EFE publicados por Infobae y Última Hora.

[HECHO] En Kiev murieron dos personas y unas veinte resultaron heridas, según AP e Infobae.

## La tregua

[HECHO] La primera de tres pausas pactadas debe comenzar a las 21:00 GMT de este miércoles, las 15:00 en el centro de México, según Al Jazeera y The Standard. Las otras dos corresponden al Año Nuevo y a la Navidad ortodoxa.

[DECLARACIÓN: Kremlin] Moscú afirmó que cumplirá el alto el fuego, que los ataques recientes contra el puente de Crimea no lo alteran y que responderá a cualquier violación de Kiev, según The Standard, APA y Clash Report.

[DECLARACIÓN: Volodímir Zelenski] El presidente ucraniano condenó los bombardeos y dijo que Rusia muestra su maldad justo antes de la tregua acordada, según France 24 y NBC News.

## Qué sigue

[ANÁLISIS] Atacar con fuerza hasta el último momento no es extraño antes de una pausa: cada parte busca llegar con ventaja. Pero también encarece la confianza que la tregua necesita. En las fuentes consultadas no se describe un mecanismo independiente de verificación, por lo que lo más probable es que haya acusaciones cruzadas desde las primeras horas. La prueba real será si las armas de largo alcance callan durante las 48 horas completas.`,
    context: "Las treguas de fin de año se anunciaron el 14 de diciembre con mediación de Estados Unidos. Son tres periodos separados, no un alto el fuego continuo.",
    whyItMatters: "Es la primera prueba concreta de los acuerdos limitados entre Moscú y Kiev al cierre de 2026.",
    consequences: "Si la pausa se cumple, daría impulso a las negociaciones; si fracasa, pondría en duda las otras dos.",
    mexicoImpact: "La guerra influye en los precios internacionales de granos, fertilizantes y energía que México importa.",
    mapEvent: { lat: 47.8388, lng: 35.1396, kind: "conflicto", label: "Zaporiyia, Ucrania" },
    sources: [
      src("Al Jazeera — Russia pounds Ukraine's Kyiv, Zaporizhzhia ahead of Christmas ceasefire", "https://www.aljazeera.com/news/2026/12/23/russia-pounds-ukraines-kyiv-zaporizhzhia-ahead-of-christmas-ceasefire"),
      src("NBC News — Russia launches deadly missile barrage on Ukraine hours before Christmas ceasefire", "https://www.nbcnews.com/world/ukraine/russia-deadly-missile-barrage-ukraine-christmas-ceasefire-rcna616099"),
      src("News4Jax (AP) — Russian missile barrages kill civilians in Ukrainian cities on eve of Christmas ceasefire", "https://www.news4jax.com/news/world/2026/12/23/russian-missile-barrages-kill-civilians-in-ukrainian-cities-on-eve-of-christmas-ceasefire/"),
      src("Euronews — Ataques rusos con misiles dejan al menos 7 muertos en Ucrania horas antes de la tregua", "https://es.euronews.com/2026/12/23/ataques-rusos-con-misiles-dejan-al-menos-7-muertos-en-ucrania-horas-antes-de-la-tregua-de-"),
      src("Infobae (EFE) — Al menos doce muertos en ataques rusos contra Zaporiyia y Kiev", "https://www.infobae.com/america/agencias/2026/12/23/al-menos-doce-muertos-en-ataques-rusos-contra-las-ciudades-ucranianas-de-zaporiyia-y-kiev/"),
      src("Última Hora — Al menos doce muertos en ataques rusos contra Zaporiyia y Kiev", "https://www.ultimahora.es/noticias/internacional/2026/12/23/2775855/menos-doce-muertos-ataques-rusos-contra-ciudades-ucranianas-zaporiyia-kiev.html"),
      src("France 24 — Zelensky blasts Russia's 'asinine evil' after pre-ceasefire barrage", "https://www.france24.com/en/europe/20261223-live-russian-ballistic-missiles-strike-kyiv-and-zaporizhzhia-ahead-of-holiday-ceasefires"),
      src("The Standard — Kremlin confirms Christmas ceasefire", "https://www.thestandard.com.hk/world/article/352067/Kremlin-confirms-Christmas-ceasefire"),
      src("APA — Kremlin: Russia will respond to any attempts by Kyiv to violate Christmas ceasefire", "https://en.apa.az/cis-countries/kremlin-russia-will-respond-to-any-attempts-by-kyiv-to-violate-christmas-ceasefire-543989"),
      src("Clash Report — Kremlin Confirms Ukraine Holiday Ceasefire After Bridge Strikes", "https://clashreport.com/world/articles/kremlin-confirms-holiday-ceasefire-despite-crimean-bridge-strikes-y25vl0ka91"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-23T12:55:00Z", slug: "petroleo-brent-cae-trump-sin-plan-inmediato-iran-inventarios-23-diciembre", kind: "noticia",
    title: "El petróleo cede más de 2% después de que Trump descartara una acción inmediata contra Irán",
    subtitle: "El Brent bajó de 93.90 dólares a la zona de 91 dólares; también pesó un aumento de los inventarios de crudo en EE. UU.",
    category: "energia", regions: ["medio-oriente", "estados-unidos-canada", "mexico"], countries: ["USA", "IRN", "MEX"], tags: ["petróleo", "Brent", "Irán", "Trump", "inventarios", "Ormuz"],
    summary: [
      "El Brent había cerrado el martes en 93.90 dólares, con un alza de 3.6%.",
      "Este miércoles retrocedió hasta la zona de 91 dólares por barril.",
      "Una encuesta de la industria mostró 2.48 millones de barriles más en los inventarios de EE. UU.",
    ],
    body: `[HECHO] El petróleo Brent bajaba más de 2% este miércoles 23 de diciembre y cotizaba en la zona de 91 dólares por barril, según EnergyNow, Reuters y Cornerstone Futures. La caída borró buena parte del avance de la víspera.

[HECHO] El martes, el barril había cerrado en 93.90 dólares, un alza de 3.6%, según FinancialMarkets y Global Oil Shock. Lo impulsaron los ataques reivindicados por los hutíes contra instalaciones saudíes y los reportes de buques tanque incendiados cerca de Ormuz.

## Por qué baja

[HECHO] El primer factor fue político. Donald Trump dijo el martes, tras reunirse con el primer ministro israelí, que no tenía un plan inmediato para una nueva acción contra Irán, según Arab News y MarineLink.

[HECHO] El segundo fue el aumento de reservas. El Instituto Americano del Petróleo (API) reportó un incremento semanal de 2.48 millones de barriles en los inventarios de crudo de Estados Unidos, cuando se esperaba una baja de unos 800,000, según Cornerstone Futures y Reuters.

## Qué tan sólida es la baja

[ANÁLISIS] El descenso refleja alivio, no una solución. Los riesgos sobre el transporte marítimo en el Golfo siguen ahí y una sola noticia puede revertir el movimiento, como ocurrió el martes en sentido contrario. Además, en la semana de Navidad hay menos operaciones y eso suele exagerar los cambios de precio.

[ANÁLISIS] El mercado vive entre dos fuerzas opuestas: el temor a que un ataque interrumpa el suministro y la expectativa de que en 2027 sobre petróleo. Mientras no haya una pérdida real y confirmada de producción, la segunda pone un límite a las alzas.

## Qué sigue

[ANÁLISIS] Habrá que ver si el reporte oficial de inventarios del gobierno estadounidense confirma el aumento y si surgen nuevos incidentes en Ormuz o el Mar Rojo. Las cifras de esta nota son de operaciones durante el día, no de cierre.

${INVEST}`,
    context: "El Brent es la referencia internacional del crudo. Las cifras del API son una encuesta privada que se publica antes del reporte oficial del gobierno de Estados Unidos.",
    whyItMatters: "El precio del crudo influye en gasolinas, transporte, inflación y finanzas públicas en todo el mundo.",
    consequences: "Si la tensión con Irán baja, el precio podría volver hacia los 90 dólares; un ataque confirmado a infraestructura lo empujaría de nuevo al alza.",
    mexicoImpact: "Un crudo más barato reduce los ingresos de exportación de Pemex, pero alivia el costo de los combustibles importados.",
    heroImage: photo("ormuz", "Mapa del estrecho de Ormuz. Imagen de referencia."),
    sources: [
      src("EnergyNow — Oil Prices Fall More Than 2% as Trump Eases Iran Attack Concerns and U.S. Crude Inventories Rise", "https://energynow.com/2026/12/oil-prices-fall-more-than-2-as-trump-eases-iran-attack-concerns-and-u-s-crude-inventories-rise"),
      src("NewsBreak (Reuters) — Oil prices fall after Trump says no immediate plan on Iran", "https://www.newsbreak.com/reuters-555486/5086306749470-oil-prices-fall-after-trump-says-no-immediate-plan-on-iran"),
      src("KRRO (Reuters) — Oil prices fall after Trump says no immediate plan on Iran", "https://krro.com/2026/12/22/oil-prices-fall-slightly-after-trump-says-no-iran-attack-plan/"),
      src("Cornerstone Futures — Brent Slides Through $91 as Trump Shelves Immediate Iran Strikes", "https://www.cornerstonefuturesllc.com/post/morning-highlights-brent-slides-through-91-as-trump-shelves-immediate-iran-strikes-and-api-shows-a"),
      src("FinancialMarkets — Oil Slipped After Trump Said There Was \"No Immediate Plan\" on Iran", "https://www.financialmarkets.com/article/oil-slipped-after-trump-said-there-was-no-immediate-plan-on-iran-the-attack-clai"),
      src("Global Oil Shock — Brent Crude Price: $93.90 Close as Tanker Attacks Spread", "https://globaloilshock.com/en/news/brent-crude-price-tankers-hit-iraq-uae-22-december-2026/"),
      src("Arab News — Oil prices fall after Trump says no immediate plan on Iran", "https://www.arabnews.com/energy/oil-prices-fall-after-trump-says-no-immediate-plan-on-iran-3017491"),
      src("MarineLink — Oil Prices Slide as Trump Signals No Immediate Action Against Iran", "https://www.marinelink.com/news/oil-prices-slide-trump-signals-immediate-545298"),
    ],
    authorName: DESK, authorRole: "Energía",
  },
  {
    at: "2026-12-23T12:55:00Z", slug: "oro-3600-dolares-espera-pce-nikkei-cae-kospi-sube-23-diciembre", kind: "noticia",
    title: "El oro se estabiliza cerca de 3,600 dólares a la espera del dato de inflación en EE. UU.; el Nikkei cae 1.3%",
    subtitle: "Las bolsas de Asia cerraron divididas por el golpe a las empresas de chips, mientras los mercados aguardan el índice PCE de noviembre.",
    category: "metales-preciosos", regions: ["china-asia-pacifico", "estados-unidos-canada", "mexico"], countries: ["USA", "JPN", "KOR", "MEX"], tags: ["oro", "PCE", "Reserva Federal", "Nikkei", "Kospi", "chips"],
    summary: [
      "El oro se movía entre 3,595 y 3,607 dólares por onza la mañana del miércoles.",
      "El Nikkei perdió 1.34% y el Kospi ganó 0.97%.",
      "El índice PCE de noviembre se publica a las 7:30, hora del centro de México.",
    ],
    body: `[HECHO] El oro frenó su caída este miércoles 23 de diciembre y cotizaba alrededor de 3,600 dólares por onza. Yahoo Finance lo ubicó en 3,607.21 dólares y Mitrade en 3,595.42, a distintas horas de la mañana.

[HECHO] El metal venía de varias bajas consecutivas. Le pesan los rendimientos de los bonos del Tesoro estadounidense por encima de 5% y las apuestas a una nueva alza de tasas de la Reserva Federal, según Mitrade y The Sunday Guardian.

## El dato que todos esperan

[HECHO] El gobierno de Estados Unidos publica este miércoles, a las 13:30 GMT, el índice de precios PCE de noviembre, la medida de inflación que prefiere la Fed, según FXStreet y MarketIntelLabs. En octubre, su componente subyacente fue de 3.3% anual.

[EN DESARROLLO] El resultado no se conocía al publicarse esta nota. Los pronósticos consultados para la tasa subyacente anual se mueven entre 3.3% y 3.4%.

## Asia, dividida

[HECHO] El Nikkei de Tokio cayó 1.34% y cerró en 60,196.63 puntos, según AP y ad-hoc-news. Las empresas de semiconductores encabezaron las pérdidas, un día después de que la ley estadounidense sobre exportación de chips golpeara a Wall Street.

[HECHO] El Kospi de Seúl fue en sentido contrario: subió 0.97%, a 5,223.44 puntos, según Seoul Economic Daily y AP. El martes había perdido 2.2%.

[ANÁLISIS] La divergencia muestra que los inversionistas aún no saben cuánto daño haría la ley si entra en vigor. Trump no ha dicho si la firmará o la vetará, y esa duda mantiene nerviosas a las acciones tecnológicas.

## Qué sigue

[ANÁLISIS] Un PCE más alto de lo previsto reforzaría la idea de otra alza de la Fed y presionaría al oro. Uno más bajo le daría un respiro. Con poca actividad por las fiestas, la reacción puede ser más brusca de lo habitual en cualquiera de los dos casos.

${INVEST}`,
    context: "El oro no paga intereses, por lo que suele perder atractivo cuando suben las tasas y los rendimientos de los bonos.",
    whyItMatters: "El PCE orienta las decisiones de la Fed, que a su vez mueven al dólar, al oro y al costo del crédito en el mundo.",
    consequences: "El dato definirá el tono de los mercados en las últimas sesiones del año.",
    mexicoImpact: "Una Fed más dura tiende a fortalecer al dólar frente al peso, que este miércoles rondaba las 20 unidades.",
    heroImage: photo("orobdf", "Lingote y barra de oro en el Banco de Francia. Foto de referencia, no corresponde a la jornada descrita."),
    sources: [
      src("Yahoo Finance — Gold Price Today on December 23, 2026", "https://finance.yahoo.com/markets/commodities/articles/gold-price-today-december-23-110949592.html"),
      src("Mitrade — Gold pressured by oil and yields, awaits PCE", "https://www.mitrade.com/insights/commodity-analysis/gold/gold-pressured-oil-yields-awaits-pce"),
      src("The Sunday Guardian — Why Is Gold Trading Near $3,600?", "https://sundayguardianlive.com/trending/gold-price-today-december-23-why-is-gold-trading-near-3600-us-pce-inflation-data-treasury-yields-above-5-and-fed-rate-hike-bets-weigh-on-prices-check-22k-24k-gold-rates-in-india-339974/"),
      src("FXStreet — Dow Jones futures gain ahead of November US PCE inflation data", "https://fxstreet.com/news/dow-jones-futures-gain-ahead-of-november-us-pce-inflation-data-202612230857"),
      src("MarketIntelLabs — November PCE Report Explained Before Today's Release", "https://marketintellabs.com/research/november-pce-report-explained-what-octobers-3-3-core-reading-means-before-the-release"),
      src("Seeking Alpha — November PCE preview: Services inflation expected to be sticking point", "https://seekingalpha.com/news/4685874-november-core-pce-preview-services-inflation"),
      src("Yahoo Finance (AP) — Asian shares are mixed after chip stocks sank on Wall Street", "https://finance.yahoo.com/markets/world-indices/articles/asian-shares-mixed-chip-stocks-053049813.html"),
      src("ad-hoc-news — Nikkei 225 Closes 1.34% Lower at 60,196.63 on Chip Curbs", "https://www.ad-hoc-news.de/boerse/news/marktberichte/nikkei-225-closes-1-34-prozent-lower-at-60-196-63-on-chip-curbs/70697242"),
      src("Seoul Economic Daily — KOSPI Closes at 5,223.44, Up 50.03 Points", "https://en.sedaily.com/market/2026/12/23/kospi-closes-at-522344-up-5003-points-or-097-percent"),
      src("Infobae — Precio del dólar hoy en México: cotización de apertura del 23 de diciembre", "https://www.infobae.com/mexico/2026/12/23/precio-del-dolar-hoy-en-mexico-cotizacion-de-apertura-del-23-de-diciembre/"),
      src("N+ — Peso se mantiene estable: ¿cómo cotiza el dólar este miércoles?", "https://www.nmas.com.mx/economia/dolar/peso-se-mantiene-estable-como-cotiza-el-dolar-estadounidense-este-miercoles-23-diciembre-2026/"),
    ],
    developing: true, authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-23T12:55:00Z", slug: "eu-ejercicios-militares-guantanamo-cuba-comando-sur-tension", kind: "noticia", eventDate: "2026-12-22T18:00:00Z",
    title: "Estados Unidos confirma ejercicios militares cerca de Guantánamo en plena tensión con Cuba",
    subtitle: "El Comando Sur habla de entrenamiento marítimo y anfibio; no informó cuántos militares participan.",
    category: "defensa", regions: ["america-latina", "estados-unidos-canada", "mexico"], countries: ["USA", "CUB", "MEX"], tags: ["Cuba", "Guantánamo", "Comando Sur", "Trump", "Díaz-Canel", "Caribe"],
    summary: [
      "El Comando Sur confirmó el martes maniobras en el Caribe, incluidas las cercanías de la base de Guantánamo.",
      "No hay una decisión confirmada de atacar Cuba, según los reportes consultados.",
      "La Habana dice estar preparada para defenderse y abierta al diálogo.",
    ],
    body: `[HECHO] El Comando Sur de Estados Unidos confirmó el martes 22 de diciembre que realiza ejercicios marítimos y anfibios en el Caribe, incluidas las cercanías de la base naval de Guantánamo, en Cuba, según France 24, The Washington Post y La Jornada.

[HECHO] El entrenamiento incluye interceptación en el mar, rescate de personal y evacuación de heridos, según France 24 y Latin Times. El mando militar no precisó cuántos efectivos participan, de acuerdo con France 24 y Canal 1.

## Rutina o presión

[HECHO] No hay una decisión confirmada de atacar Cuba, según Yahoo Noticias e IBTimes México. Funcionarios citados por la prensa vinculan parte de las maniobras con las operaciones contra el narcotráfico.

[EN DESARROLLO] Otros reportes les dan un sentido distinto. The New York Times, citado por CiberCuba, publicó que uno de los propósitos es mostrar a La Habana que Estados Unidos está en condiciones de incursionar en la isla. La versión se apoya en fuentes anónimas y el Comando Sur no la ha confirmado.

## La respuesta de La Habana

[HECHO] El gobierno cubano sostiene que está preparado para responder a una agresión, pero que mantiene la disposición a dialogar, según France 24 y Arab News.

[ANÁLISIS] Una maniobra militar puede ser entrenamiento y mensaje al mismo tiempo. Anunciarla sin dar cifras ni fecha de término aumenta la incertidumbre, y eso ya es una forma de presión. El riesgo es que un incidente menor en el mar o en torno a la base se interprete como el inicio de algo mayor.

## Qué sigue

[ANÁLISIS] Hay tres señales por vigilar: si llegan más tropas a Guantánamo, si las maniobras se prolongan más allá de las fiestas y si se abre algún canal formal de diálogo. Ninguna de ellas permite, por ahora, anticipar una intervención.`,
    context: "Estados Unidos mantiene la base naval de Guantánamo, en el oriente de Cuba, desde principios del siglo XX. La Habana considera ilegal esa presencia.",
    whyItMatters: "Un choque entre Washington y La Habana tendría efectos en todo el Caribe, en la migración y en la diplomacia regional.",
    consequences: "La tensión puede afectar rutas marítimas y aéreas y dividir a los gobiernos de América Latina.",
    mexicoImpact: "La presidenta Sheinbaum rechazó esta semana una intervención militar en Cuba. Una escalada pondría a México entre su política de no intervención y su relación comercial con Washington.",
    mapEvent: { lat: 19.9023, lng: -75.0967, kind: "evento", label: "Base naval de Guantánamo" },
    sources: [
      src("France 24 (AFP) — US holds military drills near Cuba as tensions grow", "https://www.france24.com/en/live-news/20261222-us-holds-military-drills-near-cuba-as-tensions-grow"),
      src("The Washington Post — U.S. military holds drills near Guantánamo Bay amid strained tensions with Cuba", "https://www.washingtonpost.com/national-security/2026/12/22/us-military-holds-drills-near-guantnamo-bay-amid-strained-tensions-with-cuba/"),
      src("La Jornada — Escala tensión: EU anuncia ejercicios militares en Guantánamo, Cuba", "https://www.jornada.com.mx/noticia/2026/12/22/mundo/escala-tension-eu-anuncia-ejercicios-militares-en-guantanamo-cuba"),
      src("Latin Times — U.S. Military Conducts Caribbean Drills Near Guantánamo", "https://www.latintimes.com/us-military-drills-near-guantanamo-cuba-tensions-603292"),
      src("Canal 1 — Ejército estadounidense confirma ejercicios cerca de la base de Guantánamo", "https://canal1.com.co/noticias/internacional/ejercito-estadounidense-confirma-ejercicios-cerca-de-la-base-de-guantanamo-en-cuba/"),
      src("Yahoo Noticias — ¿Intervención militar en Cuba? Esto se sabe sobre los ejercicios de EEUU", "https://www.yahoo.com/news/articles/intervenci-n-militar-en-cuba-162530563.html"),
      src("IBTimes México — US Military Exercises Near Guantánamo Raise Tensions With Cuba", "https://mx.ibtimes.com/us-exercises-near-guantanamo-8307"),
      src("Arab News — US holds military drills near Cuba as tensions grow", "https://www.arabnews.com/world/us-holds-military-drills-near-cuba-as-tensions-grow-3017444"),
      src("CiberCuba — EE. UU. ordenó guardar silencio sobre los ejercicios, según The New York Times", "https://en.cibercuba.com/noticias/2026-12-22-u1-e208933-s27061-nid348944-eeuu-ordeno-guardar-silencio-ejercicios-militares"),
    ],
    developing: true, authorName: DESK, authorRole: "Defensa",
  },
  {
    at: "2026-12-23T12:55:00Z", slug: "pakistan-bombardea-paktika-afganistan-onu-ocho-civiles-muertos", kind: "noticia",
    title: "Pakistán bombardea el este de Afganistán: la ONU confirma ocho civiles muertos",
    subtitle: "Los talibanes hablan de 12 víctimas civiles; Islamabad afirma que mató a 19 militantes y niega daños a la población.",
    category: "geopolitica", regions: ["china-asia-pacifico"], countries: ["PAK", "AFG"], tags: ["Pakistán", "Afganistán", "talibanes", "Paktika", "ONU", "TTP"],
    summary: [
      "Los ataques alcanzaron el distrito de Barmal, en la provincia de Paktika.",
      "La misión de la ONU confirmó al menos ocho civiles muertos y 19 heridos, entre ellos niños.",
      "Pakistán y los talibanes dan versiones opuestas sobre quiénes murieron.",
    ],
    body: `[HECHO] Pakistán atacó desde el aire la provincia afgana de Paktika, en el este del país, la madrugada de este miércoles 23 de diciembre, según Al Jazeera, AP y Arab News. El gobierno paquistaní reconoció la operación.

[HECHO] La misión de la ONU en Afganistán (UNAMA) confirmó al menos ocho civiles muertos y 19 heridos, entre ellos niños, en el distrito de Barmal, según Amu TV e Infobae.

## Dos versiones opuestas

[DECLARACIÓN: gobierno talibán] El portavoz adjunto Hamdullah Fitrat aseguró que murieron 12 civiles y unos 20 resultaron heridos en el área de Dangar Lagad, según Al Jazeera y Clash Report.

[DECLARACIÓN: gobierno de Pakistán] El ministro de Información, Attaullah Tarar, dijo que se atacaron dos sitios del Talibán paquistaní (TTP) y que los reportes iniciales indican 19 militantes muertos, según AP y Outlook India. Islamabad niega haber causado víctimas civiles.

[EN DESARROLLO] Las cifras de ambos gobiernos no han sido verificadas de forma independiente. El conteo de la ONU es el único de un tercero y se presenta como un mínimo.

## De dónde viene el conflicto

[HECHO] Islamabad acusa a Kabul de dar refugio a grupos que atacan su territorio y los talibanes lo rechazan, según Al Jazeera y Arab News.

[ANÁLISIS] La disputa por las cifras es parte del conflicto. Para Pakistán, admitir víctimas civiles debilitaría su argumento de que solo golpea a insurgentes; para los talibanes, subrayarlas refuerza el reclamo de soberanía. Por eso el dato de la ONU, aunque sea parcial, resulta la referencia más prudente.

## Qué sigue

[ANÁLISIS] El riesgo inmediato es una represalia afgana y un nuevo ciclo de ataques en la frontera. La UNAMA pidió bajar la tensión y retomar el diálogo, pero ninguno de los dos gobiernos ha dado señales claras de ceder en lo central: quién responde por los grupos armados que cruzan de un lado a otro.`,
    context: "Pakistán y Afganistán comparten una frontera de unos 2,600 kilómetros. El TTP es una organización distinta del gobierno talibán afgano, aunque ideológicamente cercana.",
    whyItMatters: "Pakistán tiene armas nucleares y ya enfrenta tensiones con India; otro frente activo agrava la inestabilidad del sur de Asia.",
    consequences: "Podría haber represalias, cierres de cruces fronterizos y más desplazamiento de civiles.",
    mexicoImpact: "No hay un efecto directo para México; importa como parte de un año con varios conflictos abiertos a la vez.",
    mapEvent: { lat: 32.7, lng: 69.35, kind: "conflicto", label: "Distrito de Barmal, Paktika (ubicación aproximada)" },
    sources: [
      src("Al Jazeera — Pakistan launches deadly air raids on Afghanistan", "https://www.aljazeera.com/news/2026/12/23/afghan-taliban-says-12-killed-in-pakistani-air-strike"),
      src("Local 10 (AP) — Pakistan carries out airstrikes in eastern Afghanistan, causing multiple casualties", "https://www.local10.com/news/world/2026/12/23/afghan-officials-say-new-pakistani-airstrikes-killed-12-civilians-pakistan-says-19-militants-killed/"),
      src("Amu TV — UNAMA says 8 civilians killed in Pakistan airstrike in Afghanistan", "https://amu.tv/259423/"),
      src("Infobae (EFE) — La ONU confirma 8 muertos y 19 heridos, con niños, en el ataque paquistaní", "https://www.infobae.com/america/agencias/2026/12/23/la-onu-confirma-8-muertos-y-19-heridos-con-ninos-en-el-ataque-paquistani-en-afganistan/"),
      src("Arab News — Pakistan says it struck two sites in eastern Afghanistan", "https://www.arabnews.com/world/pakistan-says-it-struck-two-sites-in-eastern-afghanistan-3017494"),
      src("Outlook India — Pakistan Airstrikes In Afghanistan: 19 Killed In Paktika, Taliban Reports 12 Civilian Deaths", "https://www.outlookindia.com/international/pakistan-airstrikes-afghanistan-paktika-12-civilians-killed-19-ttp-militants-operation-ghazab-lil-haq"),
      src("Clash Report — Pakistan Strikes Paktika, Taliban Says 12 Afghan Civilians Killed", "https://clashreport.com/world/articles/taliban-says-pakistani-strikes-kill-12-civilians-islamabad-claims-19-militants-5xpwdfzp9s3"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-23T12:55:00Z", slug: "filipinas-congreso-confirma-tito-sotto-vicepresidente-sustituye-sara-duterte", kind: "noticia",
    title: "El Congreso de Filipinas confirma a Tito Sotto como vicepresidente en lugar de Sara Duterte",
    subtitle: "El senador y excomediante rinde protesta el 24 de diciembre, mientras la Suprema Corte aún revisa recursos sobre la destitución.",
    category: "geopolitica", regions: ["china-asia-pacifico"], countries: ["PHL"], tags: ["Filipinas", "Tito Sotto", "Sara Duterte", "Ferdinand Marcos", "juicio político"],
    summary: [
      "Las dos cámaras aprobaron por separado el nombramiento este miércoles.",
      "Duterte fue destituida seis días antes en un juicio político.",
      "Dos senadores aliados de la exvicepresidenta pidieron a la Suprema Corte frenar el relevo.",
    ],
    body: `[HECHO] El Congreso de Filipinas confirmó este miércoles 23 de diciembre al senador Vicente "Tito" Sotto como vicepresidente del país, según NBC News, Rappler y Philstar. La Cámara de Representantes y el Senado votaron por separado.

[HECHO] Sotto sustituye a Sara Duterte, destituida el 17 de diciembre por el Senado, que la declaró culpable en un juicio político relacionado con riqueza sin explicar, según Rappler y Manila Times. El presidente Ferdinand Marcos Jr. propuso a Sotto cuatro días después.

## Qué cambia

[HECHO] El nuevo vicepresidente debe rendir protesta el 24 de diciembre ante el juez de la Suprema Corte Marvic Leonen, según Manila Times y Daily Tribune. Ocupará el cargo hasta junio de 2028, cuando termina el mandato, de acuerdo con Rappler y VERA Files.

## Un relevo todavía impugnado

[HECHO] Los senadores Bong Go y Robin Padilla, aliados de Duterte, pidieron a la Suprema Corte suspender el proceso. La controversia es cuántos votos se necesitaban para condenarla, y las mociones siguen pendientes, según GMA News y VERA Files.

[ANÁLISIS] La rapidez del relevo favorece a Marcos: llena el vacío antes de que la corte resuelva y deja a su lado a un político experimentado en vez de a una rival. Pero también traslada el conflicto a los jueces. Si la corte diera la razón a los aliados de Duterte, el país enfrentaría la pregunta de quién ocupa legítimamente el cargo.

## Qué sigue

[ANÁLISIS] La atención se mueve a la carrera presidencial de 2028. Duterte era una de las figuras con más peso rumbo a esa elección y la condena la deja, por ahora, fuera de la contienda. Su base política sigue activa y el fallo pendiente será decisivo para saber si puede volver.`,
    context: "En Filipinas, presidente y vicepresidente se eligen por separado. Marcos y Duterte ganaron como aliados en 2022 y después rompieron.",
    whyItMatters: "Filipinas es un aliado clave de Estados Unidos en el Mar de China Meridional; su estabilidad política pesa en la región.",
    consequences: "Consolida a Marcos en el corto plazo y puede intensificar la movilización de los seguidores de Duterte.",
    mexicoImpact: "El efecto directo es limitado. Para México es un ejemplo de cómo un juicio político puede terminar definido en los tribunales.",
    mapEvent: { lat: 14.5995, lng: 120.9842, kind: "evento", label: "Manila, Filipinas" },
    sources: [
      src("NBC News — Ex-comedian approved as vice president by Philippine Congress after Duterte ouster", "https://www.nbcnews.com/world/phillipines/philippines-ex-comedian-vice-president-congress-duterte-ouster-rcna616093"),
      src("Rappler — Tito Sotto takes over as vice president from Sara Duterte", "https://rappler.com/philippines/tito-sotto-new-vice-president"),
      src("Philstar — Congress confirms Tito Sotto as Philippines' 16th vice president", "https://www.philstar.com/headlines/2026/12/23/2578705/congress-confirms-tito-sotto-philippines-16th-vice-president"),
      src("The Manila Times — Congress confirms Sotto as new VP; Leonen to administer oath", "https://www.manilatimes.net/2026/12/23/news/congress-confirms-sotto-as-new-vp-leonen-to-administer-oath/2496626"),
      src("Daily Tribune — Tito Sotto to take oath as VP before SC justice on 24 December", "https://tribune.net.ph/2026/12/23/tito-sotto-to-take-oath-as-vp-before-sc-justice-on-24-december"),
      src("VERA Files — Sotto confirmed as 16th vice president, replaces Sara Duterte", "https://verafiles.org/articles/sotto-confirmed-as-16th-vice-president-replaces-sara-duterte"),
      src("GMA News — SC: Motions vs. ruling on votes needed to convict Sara Duterte remain pending", "https://www.gmanetwork.com/news/topstories/nation/1013533/sc-motions-vs-ruling-on-votes-needed-to-convict-sara-duterte-remain-pending/story/"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
];

export default day;
