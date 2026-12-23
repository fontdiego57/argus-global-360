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
    at: "2026-12-23T12:55:00Z", slug: "rusia-ataca-zaporiyia-kiev-14-muertos-horas-antes-tregua-navidad", kind: "noticia", updatedAt: "2026-12-23T19:55:00Z",
    title: "Rusia bombardea Zaporiyia y Kiev horas antes de la tregua de Navidad; hay al menos 17 muertos",
    subtitle: "El primer alto el fuego de 48 horas debe comenzar este miércoles a las 15:00, hora del centro de México.",
    category: "rusia-ucrania", regions: ["rusia-ucrania", "europa"], countries: ["UKR", "RUS"], tags: ["Ucrania", "Rusia", "Zaporiyia", "Kiev", "tregua", "Zelenski"],
    summary: [
      "Misiles y drones rusos golpearon varias ciudades entre la noche del martes y la mañana del miércoles.",
      "Zaporiyia concentró la mayoría de las víctimas; en Kiev hubo ataques de noche y de día.",
      "El Kremlin asegura que respetará la tregua si Ucrania también lo hace.",
    ],
    body: `[HECHO] Rusia lanzó misiles y drones contra Kiev, Zaporiyia y otras zonas de Ucrania entre la noche del martes 22 y la mañana del miércoles 23 de diciembre, horas antes de la tregua navideña. Al menos 17 personas murieron, según la actualización de AP que publican ABC News y KSAT; un conteo posterior de Reuters habla de al menos 19.

[EN DESARROLLO] Actualización de la tarde: el balance subió durante el día. Al Jazeera y NBC News hablaban de 14 fallecidos por la mañana, AP pasó de 16 a 17 y Reuters llegó a 19. La diferencia depende de la hora del corte y de las regiones incluidas, por lo que la cifra puede volver a cambiar.

## Dónde golpearon

[HECHO] Zaporiyia fue la ciudad más castigada. Un ataque nocturno mató a siete personas, según AP y Euronews. Otro bombardeo, ya por la mañana, elevó el saldo; entre las víctimas hay una madre y sus dos hijas, según reportes de EFE publicados por Infobae y Última Hora.

[HECHO] En Kiev, el ataque nocturno mató a dos personas e hirió a unas veinte, según AP e Infobae. Otro, ya de día, causó cinco muertes más, según AP y Fox News, que cita al gobierno de la ciudad.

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
      src("ABC News (AP) — An hourslong Russian barrage on the eve of a Christmas ceasefire kills 17 in Ukraine", "https://abcnews.com/Business/wireStory/hourslong-russian-barrage-eve-christmas-ceasefire-kills-17-139145296"),
      src("KSAT (AP) — An hourslong Russian barrage on the eve of a Christmas ceasefire kills 17", "https://www.ksat.com/news/world/2026/12/23/russian-missile-barrages-kill-civilians-in-ukrainian-cities-on-eve-of-christmas-ceasefire/"),
      src("MLQ (Reuters) — Russian strikes kill at least 19 in Ukraine hours before Christmas truce", "https://mlq.ai/news/russian-strikes-kill-at-least-19-in-ukraine-hours-before-christmas-truce/"),
      src("KOMO News — Russia kills at least 19 in Ukraine hours before Christmas ceasefire begins", "https://komonews.com/news/nation-world/russia-kills-at-least-19-in-ukraine-hours-before-christmas-ceasefire-begins-is-this-conver"),
      src("Fox News — Zelenskyy says Putin 'cannot celebrate Christmas without destruction and deaths'", "https://foxnews.com/world/russian-missiles-kill-civilians-ukraine-hours-before-holiday-ceasefire"),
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
    at: "2026-12-23T12:55:00Z", slug: "oro-3600-dolares-espera-pce-nikkei-cae-kospi-sube-23-diciembre", kind: "noticia", updatedAt: "2026-12-23T19:55:00Z",
    title: "El oro se estabiliza cerca de 3,600 dólares tras el dato de inflación en EE. UU.; el Nikkei cae 1.3%",
    subtitle: "Las bolsas de Asia cerraron divididas por el golpe a las empresas de chips, y el índice PCE de noviembre salió sin grandes sorpresas para el metal.",
    category: "metales-preciosos", regions: ["china-asia-pacifico", "estados-unidos-canada", "mexico"], countries: ["USA", "JPN", "KOR", "MEX"], tags: ["oro", "PCE", "Reserva Federal", "Nikkei", "Kospi", "chips"],
    summary: [
      "El oro se movía entre 3,595 y 3,607 dólares por onza la mañana del miércoles.",
      "El Nikkei perdió 1.34% y el Kospi ganó 0.97%.",
      "El PCE subyacente de noviembre fue de 3.4% anual y el oro casi no reaccionó.",
    ],
    body: `[HECHO] El oro frenó su caída este miércoles 23 de diciembre y cotizaba alrededor de 3,600 dólares por onza. Yahoo Finance lo ubicó en 3,607.21 dólares y Mitrade en 3,595.42, a distintas horas de la mañana.

[HECHO] El metal venía de varias bajas consecutivas. Le pesan los rendimientos de los bonos del Tesoro estadounidense por encima de 5% y las apuestas a una nueva alza de tasas de la Reserva Federal, según Mitrade y The Sunday Guardian.

## El dato que todos esperaban

[HECHO] El gobierno de Estados Unidos publicó este miércoles, a las 13:30 GMT, el índice de precios PCE de noviembre, la medida de inflación que prefiere la Fed, según FXStreet y MarketIntelLabs. En octubre, su componente subyacente fue de 3.3% anual.

[HECHO] Actualización con el resultado: el PCE subyacente subió 3.4% anual en noviembre, su nivel más alto en tres años, y el general, 3.8%, según CNBC y StockAnalysis. El oro casi no se movió tras el dato: rondaba los 3,593 dólares según Admiral Markets y los 3,599 según FinanceFeeds.

## Asia, dividida

[HECHO] El Nikkei de Tokio cayó 1.34% y cerró en 60,196.63 puntos, según AP y ad-hoc-news. Las empresas de semiconductores encabezaron las pérdidas, un día después de que la ley estadounidense sobre exportación de chips golpeara a Wall Street.

[HECHO] El Kospi de Seúl fue en sentido contrario: subió 0.97%, a 5,223.44 puntos, según Seoul Economic Daily y AP. El martes había perdido 2.2%.

[ANÁLISIS] La divergencia muestra que los inversionistas aún no saben cuánto daño haría la ley si entra en vigor. Trump no ha dicho si la firmará o la vetará, y esa duda mantiene nerviosas a las acciones tecnológicas.

## Qué sigue

[ANÁLISIS] El dato mantiene viva la idea de otra alza de la Fed en enero, y eso limita al oro. Que el precio no cayera sugiere que el mercado ya lo descontaba. Con poca actividad por las fiestas, cualquier sorpresa puede provocar movimientos más bruscos de lo habitual.

${INVEST}`,
    context: "El oro no paga intereses, por lo que suele perder atractivo cuando suben las tasas y los rendimientos de los bonos.",
    whyItMatters: "El PCE orienta las decisiones de la Fed, que a su vez mueven al dólar, al oro y al costo del crédito en el mundo.",
    consequences: "El dato marca el tono de los mercados en las últimas sesiones del año.",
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
      src("CNBC — Core inflation accelerated to a three-year high, Fed's preferred measure shows", "https://www.cnbc.com/2026/12/23/pce-inflation-november.html"),
      src("StockAnalysis — US PCE inflation eases from 3.9% to 3.8% in November as core rate climbs to 3.4%", "https://stockanalysis.com/news/us-pce-inflation-november-2026/"),
      src("FinanceFeeds — Gold Price Today $3,599: Flat After Core PCE Hits 3.4%", "https://financefeeds.com/gold-price-today-3599-wednesday-flat-after-core-pce-hits-3-4-percent-bull-3745-bear-3515/"),
      src("Admiral Markets — Gold Price Today, 23 December 2026", "https://admiralmarkets.com/analytics/traders-blog/gold-price-today-23-december-2026"),
    ],
    developing: false, authorName: DESK, authorRole: "Mercados",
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
  {
    at: "2026-12-23T19:55:00Z", slug: "inflacion-pce-subyacente-eu-3-4-noviembre-maximo-tres-anos-fed-enero", kind: "noticia", featured: true,
    title: "La inflación que vigila la Fed sube a 3.4%, su nivel más alto en tres años, y refuerza la apuesta por otra alza",
    subtitle: "El índice PCE general se moderó a 3.8% anual en noviembre, pero el componente subyacente volvió a acelerarse.",
    category: "economia", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "MEX"], tags: ["PCE", "inflación", "Reserva Federal", "tasas de interés", "PIB", "Kevin Warsh"],
    summary: [
      "El PCE subyacente pasó de 3.3% en octubre a 3.4% en noviembre, a tasa anual.",
      "El índice general bajó de 3.9% a 3.8%, aunque se esperaba 3.7%.",
      "La economía de EE. UU. creció 4.3% anualizado en el tercer trimestre, sin cambios frente al primer cálculo.",
    ],
    body: `[HECHO] La inflación subyacente de Estados Unidos, medida por el índice de precios PCE, llegó a 3.4% anual en noviembre desde 3.3% en octubre, según los datos oficiales publicados este miércoles 23 de diciembre y recogidos por CNBC, FXStreet y StockAnalysis. Es la lectura más alta en tres años.

[HECHO] El índice general, que sí incluye alimentos y energía, subió 3.8% anual, por debajo del 3.9% revisado de octubre, según CNBC y StockAnalysis.

## Frente a lo esperado

[HECHO] El dato subyacente coincidió con el pronóstico, según Seeking Alpha y FXStreet. En el mes, los precios subyacentes avanzaron 0.2%, de acuerdo con Quartz y Trend & Ticker.

[ANÁLISIS] Los dos índices cuentan historias distintas. El general se modera, pero el subyacente, que excluye lo más volátil, sigue subiendo. Para un banco central, este último pesa más, porque muestra si el encarecimiento se ha extendido al resto de la economía.

## La economía no se enfría

[HECHO] El producto interno bruto creció a una tasa anualizada de 4.3% en el tercer trimestre, igual que en la primera estimación, según FinWire y The Deep Dive.

[ANÁLISIS] Un crecimiento así le quita a la Reserva Federal una razón para esperar. Con la actividad fuerte y los precios lejos de la meta de 2%, el argumento a favor de subir tasas gana peso.

## La mira, en enero

[HECHO] El reporte mantiene sobre la mesa un alza de tasas en la reunión de la Fed de finales de enero, según The Motley Fool y The Deep Dive. La decisión contrasta con lo que pide Donald Trump, que esta semana reclamó un recorte de tres puntos.

[ANÁLISIS] La tensión entre la Casa Blanca y los datos es ahora evidente: el presidente quiere dinero más barato y la inflación apunta en sentido contrario. Lo que haga la Fed en enero también se leerá como una prueba de su independencia.

## Qué sigue

[ANÁLISIS] Antes de esa reunión se conocerán nuevas cifras de empleo y de precios al consumidor. Si confirman la misma tendencia, será difícil defender una pausa; una sorpresa a la baja reabriría la discusión.

${INVEST}`,
    context: "El PCE es la medida de inflación que prefiere la Reserva Federal, cuya meta es de 2% anual. La versión subyacente excluye alimentos y energía.",
    whyItMatters: "Las tasas de la Fed influyen en el costo del crédito, el dólar y los flujos de inversión en todo el mundo.",
    consequences: "Un alza en enero presionaría a las bolsas y al oro, y encarecería la deuda en dólares.",
    mexicoImpact: "Coincide con el salto de la inflación mexicana a 4.68%. Si la Fed sube su tasa, Banxico tendría menos margen para bajar la suya sin presionar al peso.",
    heroImage: photo("fed", "Sede de la Reserva Federal en Washington. Foto de archivo, no corresponde a la fecha de la nota."),
    sources: [
      src("CNBC — Core inflation accelerated to a three-year high, Fed's preferred measure shows", "https://www.cnbc.com/2026/12/23/pce-inflation-november.html"),
      src("StockAnalysis — US PCE inflation eases from 3.9% to 3.8% in November as core rate climbs to 3.4%", "https://stockanalysis.com/news/us-pce-inflation-november-2026/"),
      src("FXStreet — US core PCE inflation rises to 3.4% YoY in November, as expected", "https://www.fxstreet.com/news/us-core-pce-inflation-seen-easing-slightly-unlikely-to-shift-hawkish-federal-reserve-outlook-202612230830"),
      src("Seeking Alpha — Core PCE Price Index rises 3.4% Y/Y in November, as expected", "https://seekingalpha.com/news/4686074-core-pce-price-index-rises-34-yy-in-november-as-expected"),
      src("Quartz — Core PCE price index rose 0.2% in November from October", "https://qz.com/core-pce-price-index-november-inflation-122326"),
      src("Trend & Ticker — Core PCE inflation rises to 3.4% in November", "https://trendandticker.com/news/markets/capital-markets/2026-12-23/november-pce-inflation-core-prices-3-4-percent"),
      src("FinWire — U.S. Core PCE Nov. 2026: Rose to 3.4% Y/Y; Q3 GDP Holds at 4.3%", "https://finwire.io/news/forex-news/us-core-pce-nov-2026-rose-to-34-yy-q3-gdp-holds-at-43"),
      src("The Deep Dive — Fed's Preferred Inflation Gauge Rises 3.4%, Keeping a January Rate Hike in Play", "https://thedeepdive.ca/feds-preferred-inflation-gauge-rises-3-4-keeping-a-january-rate-hike-in-play/"),
      src("The Motley Fool — The Fed's Preferred Core Inflation Metric Just Hit a Three-Year High", "https://www.fool.com/investing/2026/12/23/the-fed-s-preferred-core-inflation-metric-just-hit-a-three-year-high-increasing-the-odds-of-a-rate-hike-in-january/"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2026-12-23T19:55:00Z", slug: "trump-advierte-guerra-comercial-ley-chips-china-posible-veto", kind: "noticia",
    title: "Trump advierte que la ley de chips podría provocar una guerra comercial y deja abierta la puerta al veto",
    subtitle: "El presidente no ha dicho si firmará la norma, aprobada sin votos en contra. Pekín estudiaría más límites a las tierras raras.",
    category: "tecnologia", regions: ["estados-unidos-canada", "china-asia-pacifico"], countries: ["USA", "CHN"], tags: ["Trump", "China", "chips", "Nvidia", "tierras raras", "veto"],
    summary: [
      "Trump dijo a The Wall Street Journal que la ley causaría probablemente una guerra comercial de gran escala.",
      "Bloomberg y Denver Gazette interpretan sus palabras como una señal de veto.",
      "Reuters informa que China analiza restringir más la exportación de tierras raras.",
    ],
    body: `[HECHO] Donald Trump advirtió que la ley que limita la exportación de chips avanzados a China podría desatar una guerra comercial de gran escala. Lo dijo a The Wall Street Journal, según CNBC, Yahoo News y Denver Gazette en notas publicadas este miércoles 23 de diciembre.

[HECHO] El presidente no ha dicho si firmará o vetará la norma, según CNBC y ABC News. El martes se limitó a responder que ya se vería y que la estaba revisando, de acuerdo con ABC News y The Daily Caller.

## Hacia dónde se inclina

[HECHO] Bloomberg y Denver Gazette interpretan sus declaraciones más recientes como una señal de que podría vetarla.

[HECHO] Un veto no sería necesariamente el final. El Congreso puede anularlo con dos tercios de cada cámara, y la ley se aprobó sin votos en contra, por lo que la norma podría entrar en vigor de todos modos, según Bloomberg y la explicación de Reuters que publica U.S. News.

[EN DESARROLLO] Las fuentes consultadas no coinciden en los plazos ni en si Trump podría dejar morir la ley sin firmarla. Argus Global 360 no da una fecha límite por confirmada.

## La carta de Pekín

[EN DESARROLLO] Reuters publicó, con base en fuentes anónimas, que China analiza ampliar sus restricciones a la exportación de tierras raras, e incluso prohibirla, si la ley entra en vigor. CTV News, HuffPost y Benzinga recogen ese reporte. No hay un anuncio oficial del gobierno chino en las notas consultadas.

[ANÁLISIS] Cada parte apunta a un cuello de botella distinto. Estados Unidos domina el diseño de los chips más avanzados; China domina el procesamiento de minerales que se usan en motores, imanes y armamento. Ninguna puede sustituir a la otra con rapidez, y por eso la amenaza funciona en ambos sentidos.

## Qué sigue

[ANÁLISIS] Trump tiene tres costos por comparar: firmar y arriesgar la tregua con Pekín, vetar y exponerse a que su propio partido lo derrote, o ganar tiempo. Que mida la ley en términos comerciales, y no de seguridad nacional, indica qué le preocupa más. La reacción de Nvidia y de las demás empresas de semiconductores dependerá de esa decisión.`,
    context: "La Cámara de Representantes aprobó la ley por 331 votos a 0 el 21 de diciembre. La tregua comercial entre Washington y Pekín está vigente hasta el 10 de enero.",
    whyItMatters: "La decisión puede redefinir el comercio de tecnología entre las dos mayores economías del mundo.",
    consequences: "Una represalia con tierras raras afectaría a las industrias automotriz, electrónica y de defensa.",
    mexicoImpact: "Las plantas automotrices y electrónicas en México usan componentes que dependen de tierras raras. Una restricción china podría encarecerlos o retrasarlos.",
    sources: [
      src("CNBC — Trump reportedly warns AI chip export curbs risk major trade war", "https://www.cnbc.com/2026/12/23/trump-ai-chip-exports-china-trade-war.html"),
      src("Bloomberg — Trump Signals Veto Threat on US Chip Curbs as China Considers Rare Earth Ban", "https://www.bloomberg.com/news/articles/2026-12-23/trump-signals-doubts-over-chip-curbs-as-china-weighs-retaliation"),
      src("Denver Gazette — Trump signals veto on chip export controls, warns of trade war", "https://www.denvergazette.com/2026/12/23/trump-signals-veto-on-chip-export-controls-warns-of-trade-war/"),
      src("Yahoo News — Trump warns China chip curbs could force trade war, hinting at veto", "https://www.yahoo.com/news/politics/articles/trump-warns-china-chip-curbs-120958159.html"),
      src("ABC News — 'We'll see': Trump noncommittal on signing chip export control bill", "https://abcnews.com/Politics/trump-noncommittal-signing-chip-export-control-bill-congress/story?id=139132170"),
      src("The Daily Caller — Trump Noncommittal About Signing Major AI Chip Export-Control Package", "https://dailycaller.com/2026/12/23/trump-noncommittal-signing-ai-chip-export-bill-passed-unanimously-congress/"),
      src("U.S. News (Reuters) — Explainer: Trump Must Sign, Veto or Ignore AI Chip Export Restrictions", "https://www.usnews.com/news/politics/articles/2026-12-23/explainer-after-nvidia-scandal-trump-must-sign-veto-or-ignore-ai-chip-export-restrictions"),
      src("CTV News (Reuters) — China weighs broader rare earth export curbs in showdown over U.S. chip bill", "https://www.ctvnews.ca/sci-tech/article/china-weighs-broader-rare-earth-export-curbs-in-showdown-over-us-chip-bill-sources-say-reuters-exclusive/"),
      src("HuffPost (Reuters) — China Weighs Broader Rare Earth Export Curbs", "https://www.huffpost.com/entry/china-weighs-rare-earth-export-curbs_n_6b2ba68be4b02ac3e347a48a"),
      src("Benzinga — China Reportedly Weighs Sweeping Rare Earth Export Ban in Retaliation", "https://www.benzinga.com/markets/tech/26/12/64400621/china-reportedly-weighs-sweeping-rare-earth-export-ban-in-retaliation-as-trump-warns-chip-bill-could-trigger-large-scale-trade-war"),
    ],
    developing: true, authorName: DESK, authorRole: "Tecnología",
  },
  {
    at: "2026-12-23T19:55:00Z", slug: "iran-buques-tanque-minas-ormuz-incendio-sin-confirmacion-independiente", kind: "noticia",
    title: "Irán afirma que varios buques tanque ardieron tras chocar con minas cerca de Ormuz; nadie más lo confirma",
    subtitle: "Los conteos iraníes van de dos a seis barcos. Los reportes consultados no recogen una respuesta de Estados Unidos.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["IRN", "USA"], tags: ["Irán", "Ormuz", "buques tanque", "minas", "Guardia Revolucionaria", "petróleo"],
    summary: [
      "La Guardia Revolucionaria habla de tres o cuatro buques; el ejército regular, de seis desde el martes por la noche.",
      "Teherán asegura que aviones de Estados Unidos escoltaban a parte de los barcos.",
      "Reuters no pudo verificar los reportes y el Comando Central estadounidense no había comentado.",
    ],
    body: `[DECLARACIÓN: Guardia Revolucionaria de Irán] La fuerza iraní afirmó este miércoles 23 de diciembre que varios buques tanque chocaron con minas marinas y se incendiaron cuando intentaban cruzar la zona del estrecho de Ormuz, según Al Jazeera y The Times of Israel.

[EN DESARROLLO] El número de barcos no está claro. The Times of Israel y Al Jazeera recogen un conteo de cuatro; Euronews y la agencia Anadolu, de tres. El ejército regular iraní, por su parte, habla de seis desde la noche del martes. Pueden ser incidentes distintos o partes que se superponen, por lo que Argus Global 360 no da un total.

## Lo que no se ha comprobado

[HECHO] No hay verificación independiente. Reuters señaló que no podía confirmar de inmediato el reporte, según The Times of Israel, y otras notas subrayan que las afirmaciones iraníes no han sido corroboradas.

[HECHO] El Comando Central de Estados Unidos no había hecho comentarios sobre estas afirmaciones, según TAFS y Unbiased Headlines.

[DECLARACIÓN: Guardia Revolucionaria de Irán] La fuerza asegura además que aviones estadounidenses escoltaban a dos de los buques y que aun así no lograron pasar, según Al Jazeera. Es una versión de parte.

## Por qué importa la palabra "minas"

[ANÁLISIS] Decir que los barcos chocaron con minas no es lo mismo que reconocer un ataque. La versión deja la responsabilidad en quien navegó por una ruta que Teherán no autoriza y, a la vez, avisa a las navieras de que el riesgo es permanente. Una mina, además, no distingue banderas y sigue ahí después de un acuerdo político.

[ANÁLISIS] También conviene la cautela en sentido contrario: que Washington guarde silencio no prueba que los incidentes no ocurrieran. Imágenes satelitales, avisos marítimos y los propios armadores serán la mejor forma de aclararlo.

## Qué sigue

[ANÁLISIS] Hay que vigilar los avisos de las autoridades marítimas, la identidad de los buques y el costo de los seguros. El mercado, por ahora, dio más peso a que Donald Trump descartara una acción inmediata contra Irán: el petróleo bajaba este miércoles.`,
    context: "Irán restringe el tránsito por Ormuz desde el inicio de la guerra con Estados Unidos e Israel en febrero, y Washington mantiene un bloqueo a los puertos iraníes.",
    whyItMatters: "Por Ormuz circula una parte decisiva del petróleo y del gas que se comercian por mar en el mundo.",
    consequences: "Si se confirma la presencia de minas, subirían los seguros y más navieras evitarían la zona.",
    mexicoImpact: "Un corte prolongado elevaría el precio internacional del crudo y de las gasolinas que México importa.",
    heroImage: photo("ormuz", "Mapa del estrecho de Ormuz. Imagen de referencia."),
    sources: [
      src("Al Jazeera — Iran war live: Strikes target Yemen's Sanaa as tankers burn in Hormuz", "https://www.aljazeera.com/news/liveblog/2026/12/23/iran-war-live-irgc-says-four-iranians-killed-in-iraq-attack-vows-response"),
      src("The Times of Israel (Reuters) — IRGC says 4 oil tankers on fire near Strait of Hormuz", "https://timesofisrael.com/liveblog_entry/irgc-says-4-oil-tankers-on-fire-near-strait-of-hormuz-state-media-reports"),
      src("Anadolu — Iran says 3 more oil tankers catch fire after striking sea mines near Strait of Hormuz", "https://www.aa.com.tr/en/middle-east/iran-says-3-more-oil-tankers-catch-fire-after-striking-sea-mines-near-strait-of-hormuz/4168617"),
      src("Newswav (Euronews) — IRGC says three tankers exploded after hitting mines in Hormuz", "https://newswav.com/article/irgc-says-three-tankers-exploded-after-hitting-mines-in-hormuz-A2612_B6nmWB"),
      src("Iran International — Iran's army says two oil tankers hit mines and caught fire east of Hormuz", "https://www.iranintl.com/en/202612224271"),
      src("TAFS — Three tankers explode in the Strait of Hormuz: IRGC blames mines, US remains silent", "https://tafs.uz/en/2026/12/23/three-tankers-explode-in-the-strait-of-hormuz-irgc-blames-mines-us-remains-silent"),
      src("Unbiased Headlines — IRGC Says Three Tankers Hit Mines in Hormuz, CENTCOM Silent", "https://unbiasedheadlines.com/article/irgc-says-three-tankers-hit-mines-in-hormuz-centcom-silent-brent-falls-2-to-92"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-23T19:55:00Z", slug: "yemen-ataque-campamento-ahfad-bilal-sana-17-muertos-huties-culpan-riad", kind: "noticia", eventDate: "2026-12-22T12:00:00Z",
    title: "Un ataque a un campamento cerca de Saná deja al menos 17 muertos; los hutíes y el gobierno yemení se culpan",
    subtitle: "El sitio alojaba a familias de la minoría muhamashín. Los hutíes acusan a Arabia Saudita; sus rivales hablan de un misil hutí.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["YEM", "SAU"], tags: ["Yemen", "hutíes", "Arabia Saudita", "Saná", "civiles", "muhamashín"],
    summary: [
      "Las autoridades de salud hutíes reportan 17 muertos y 30 heridos en el campamento Ahfad Bilal.",
      "El gobierno yemení respaldado por Riad atribuye la explosión a un misil lanzado por los propios hutíes.",
      "Un vocero hutí dio después una cifra mayor, de 19 fallecidos.",
    ],
    body: `[HECHO] Un ataque contra el campamento Ahfad Bilal, en las afueras de Saná, la capital de Yemen, mató al menos a 17 personas el martes 22 de diciembre, según las autoridades de salud de los hutíes citadas por New Straits Times, 3News y UrduPoint. Los heridos son 30.

[HECHO] El primer balance era de 13 muertos y 18 heridos, según Free Malaysia Today. El lugar alojaba a personas de la minoría muhamashín, una de las comunidades más pobres y marginadas del país.

[EN DESARROLLO] Otros medios publicaron después una cifra de 19 civiles muertos, atribuida también a voceros hutíes. No hay un conteo independiente en los reportes consultados.

## Dos versiones opuestas

[DECLARACIÓN: los hutíes] El grupo responsabiliza a Arabia Saudita y habla de un bombardeo aéreo, según The Times of Israel y New Straits Times.

[DECLARACIÓN: gobierno yemení reconocido] Un vocero militar del gobierno que respalda Riad afirmó que se detectó el lanzamiento de un misil balístico hutí desde la provincia de Dhamar, y que cayó en esa zona, según 3News y War History.

[ANÁLISIS] Ninguna de las dos versiones está probada. Los restos del proyectil, la forma del cráter y los registros de vuelo permitirían distinguir entre una bomba aérea y un misil fallido, pero para eso haría falta el acceso de investigadores independientes, algo poco común en esta guerra.

## Una escalada de cinco meses

[HECHO] Los hutíes y Arabia Saudita intercambian ataques desde que en julio se rompió una tregua de cuatro años. El martes, el grupo reivindicó además ataques contra instalaciones de gas y petróleo saudíes, como informó Argus Global 360.

## Qué sigue

[ANÁLISIS] El riesgo inmediato es una represalia hutí contra ciudades o instalaciones energéticas saudíes. A más largo plazo, el caso muestra el costo para quienes no tienen a dónde ir: los campamentos no cuentan con refugios ni alertas, y quedan expuestos sin importar de dónde venga el proyectil.`,
    context: "Los hutíes, aliados de Irán, controlan Saná desde 2014. Arabia Saudita encabeza una coalición que apoya al gobierno reconocido internacionalmente.",
    whyItMatters: "Es uno de los ataques con más víctimas civiles de los últimos días en Yemen y puede acelerar la escalada.",
    consequences: "Podría motivar nuevos ataques contra territorio saudí y peticiones de una investigación internacional.",
    mexicoImpact: "La escalada afecta la seguridad del mar Rojo y el precio del petróleo, con efecto en los costos de transporte y combustibles.",
    mapEvent: { lat: 15.47, lng: 44.22, kind: "conflicto", label: "Bani al Harith, norte de Saná, Yemen (ubicación aproximada)" },
    sources: [
      src("New Straits Times — Yemen's Houthis say 17 killed in Saudi strike on Sanaa outskirts", "https://www.nst.com.my/world/world/2026/12/1604354/yemens-houthis-say-17-killed-saudi-strike-sanaa-outskirts"),
      src("3News — Sanaa camp attack kills 17 as Houthis and Yemen's government trade blame", "https://3news.com/news/world/sanaa-camp-attack-17-killed-houthis-saudi-blame"),
      src("UrduPoint — 17 Killed, 30 Injured in Camp Attack Near Yemen's Capital Sanaa, Houthi Officials Say", "https://urdupoint.com/en/world/attack-camp-near-sanaa-yemen-17-killed-30-injured-2318366.html"),
      src("The Times of Israel — 17 reported killed in strike on Sanaa that Houthis blame on Saudi Arabia", "https://www.timesofisrael.com/liveblog_entry/17-reported-killed-in-strike-on-sanaa-that-houthis-blame-on-saudi-arabia/"),
      src("War History — At least 17 killed in a strike on the Ahfad Bilal camp", "https://warhistory.org/maps/yemen/2026-12-22/at-least-17-killed-in-a-strike-on-the-ahfad-bilal-camp-in-bani-al-harith-northern-sanaa-the-houthis-blame-a-saudi-air-strike-yemens-government-a-houthi-missile-fired-from-dhamar"),
      src("Free Malaysia Today — Yemen's Houthis say 13 killed in Saudi strike on Sanaa outskirts", "https://www.freemalaysiatoday.com/category/world/2026/12/22/yemen-s-houthis-say-13-killed-in-saudi-strike-on-sanaa-outskirts"),
      src("Archyde — Houthis Say Saudi Strike on Ahfad Bilal Camp Kills 19", "https://archyde.com/houthis-saudi-strike-ahfad-bilal-camp-kills-19-group"),
      src("Memesita — Saudi Strike on Yemen Camp Kills 19 Civilians, Houthis Say", "https://www.memesita.com/saudi-strike-yemen-camp-kills-19-civilians-houthis-tops/"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-23T19:55:00Z", slug: "tren-interoceanico-pasajeros-reabrira-mediados-2027-sheinbaum", kind: "noticia",
    title: "El Tren Interoceánico volverá a llevar pasajeros a mediados de 2027, estima Sheinbaum",
    subtitle: "La reapertura depende de mejorar tramos de vía y cumplir recomendaciones de seguridad, casi un año después del accidente con 14 muertos.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["Tren Interoceánico", "Sheinbaum", "Oaxaca", "Istmo de Tehuantepec", "trenes de pasajeros", "seguridad ferroviaria"],
    summary: [
      "La presidenta calculó que el servicio de pasajeros podría regresar a mediados de 2027, sin fecha exacta.",
      "Una consultora internacional especializada en seguridad ferroviaria revisó la línea.",
      "El accidente del 28 de diciembre de 2025 dejó 14 muertos y cerca de cien heridos.",
    ],
    body: `[HECHO] La presidenta Claudia Sheinbaum estimó este miércoles 23 de diciembre que el Tren Interoceánico podría volver a transportar pasajeros a mediados de 2027, según El Universal, Expansión Política e Informador. No dio una fecha exacta.

[HECHO] La reapertura está condicionada a que se cumplan las recomendaciones de una consultora internacional especializada en seguridad ferroviaria, según Capital México y Crónica de Xalapa.

## Qué falta por hacer

[HECHO] El gobierno prevé mejorar la vía y modificar parte del trazo antes de reanudar el servicio, según El Universal y Grupo Animal.

[ANÁLISIS] Cambiar el trazo es más que dar mantenimiento: implica ingeniería, permisos y obra en terreno complicado. Por eso, el plazo de mediados de 2027 debe leerse como una meta y no como un compromiso cerrado.

## El accidente

[HECHO] El 28 de diciembre de 2025, un tren de pasajeros se salió de la vía cerca de Nizanda, en Oaxaca. Murieron 14 personas y unas cien resultaron heridas, según Expansión Política y otros reportes consultados.

[HECHO] El anuncio se dio cinco días antes del primer aniversario, en la última conferencia matutina antes de Navidad. Sheinbaum suspendió las del 24 y 25 de diciembre y las retomará el lunes 28, según Periódico Correo y otros medios.

## Lo que queda pendiente

[ANÁLISIS] Las notas consultadas no detallan qué recomendaciones hizo la consultora ni cuáles se han cumplido. Publicar esa lista, con avances y fechas, sería la manera más directa de recuperar la confianza de quienes usaban el tren. También permitiría comprobar que la fecha responde a criterios técnicos.

## Qué sigue

[ANÁLISIS] Habrá que vigilar el inicio de las obras y si el gobierno difunde el dictamen. El aniversario del día 28 pondrá de nuevo la atención en las víctimas y en las responsabilidades por el accidente.`,
    context: "La línea une Salina Cruz, Oaxaca, con Coatzacoalcos, Veracruz. Es parte del corredor con el que el gobierno busca conectar por tierra los océanos Pacífico y Atlántico.",
    whyItMatters: "Es una de las obras emblemáticas del sureste y su seguridad influye en la confianza hacia los nuevos trenes de pasajeros.",
    consequences: "Las comunidades del Istmo seguirán al menos varios meses más sin este servicio de pasajeros.",
    mexicoImpact: "La experiencia puede marcar los estándares de seguridad de otros proyectos, como los trenes a Querétaro e Irapuato.",
    mapEvent: { lat: 16.67, lng: -95.03, kind: "evento", label: "Zona de Nizanda, Oaxaca (ubicación aproximada)" },
    sources: [
      src("El Universal — Sheinbaum perfila reapertura del Tren Interoceánico para pasajeros en 2027", "https://www.eluniversal.com.mx/nacion/sheinbaum-perfila-reapertura-del-tren-interoceanico-para-pasajeros-en-2027-tiene-que-mejorarse-la-via-afirma/"),
      src("Expansión Política — Tren Interoceánico reabrirá para pasajeros en 2027 tras el accidente que dejó 14 muertos", "https://politica.expansion.mx/presidencia/2026/12/23/tren-interoceanico-reabrira-para-pasajeros-2027"),
      src("Informador — Reapertura del Tren Interoceánico de pasajeros: esta es la fecha estimada por Sheinbaum", "https://www.informador.mx/mexico/reapertura-del-tren-interoceanico-de-pasajeros-esta-es-la-fecha-estimada-por-sheinbaum-20261223-0066.html"),
      src("Capital México — Tren Interoceánico reabrirá a mediados de 2027 tras revisión de seguridad", "https://www.capitalmexico.com.mx/nacional/tren-interoceanico-reabrira-a-mediados-de-2027-tras-revision-de-seguridad-sheinbaum/"),
      src("Grupo Animal — Sheinbaum prevé reabrir el Tren Interoceánico a mediados de 2027; modificarán trazo ferroviario", "https://grupoanimal.mx/politica/sheinbaum-tren-interoceanico-reapertura-mediados-2027-trazo-ferroviario"),
      src("Crónica de Xalapa — Aún se trabaja en adecuaciones y recomendaciones para reanudar el Tren Interoceánico", "https://cronicadexalapa.com.mx/aun-se-trabaja-en-adecuaciones-y-recomendaciones-para-reanudar-el-tren-interoceanico-de-pasajeros-sheinbaum/"),
      src("24 Horas — Claudia Sheinbaum prevé reapertura del Tren Interoceánico a mediados de 2027", "https://24-horas.mx/mexico/claudia-sheinbaum-preve-reapertura-del-tren-interoceanico-a-mediados-de-2027/"),
      src("Periódico Correo — Sheinbaum envía mensaje navideño y pausa mañaneras", "https://periodicocorreo.com.mx/nacional/2026/dec/23/sheinbaum-envia-mensaje-navideno-y-pausa-mananeras-cuando-regresan-174604.html"),
    ],
    authorName: DESK, authorRole: "México",
  },
  {
    at: "2026-12-23T19:55:00Z", slug: "coatepec-harinas-queman-taxis-27-detenidos-extorsion-halconeo-edomex", kind: "noticia", eventDate: "2026-12-22T18:00:00Z",
    title: "Queman unos diez taxis en Coatepec Harinas, Edomex, tras acusaciones de extorsión; hay 27 detenidos",
    subtitle: "Habitantes acusan a taxistas de vigilar para un grupo criminal. La autoridad estatal descarta un enfrentamiento armado.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Coatepec Harinas", "Estado de México", "extorsión", "halconeo", "taxistas", "Guardia Nacional"],
    summary: [
      "La Secretaría de Seguridad estatal informó de 27 detenidos por presunta extorsión y halconeo.",
      "Cerca de diez taxis fueron incendiados y hubo bloqueos en los caminos.",
      "No está claro cuántos de los detenidos son taxistas ni quién prendió fuego a los vehículos.",
    ],
    body: `[HECHO] Unos diez taxis fueron incendiados en Coatepec Harinas, en el sur del Estado de México, en medio de protestas de habitantes contra la extorsión, según La Silla Rota, Quinto Poder y ABC Noticias en notas del martes 22 de diciembre.

[HECHO] La Secretaría de Seguridad estatal informó de la detención de 27 personas por presunta extorsión y "halconeo", como se conoce a la vigilancia para grupos criminales, según La Silla Rota y ABC Noticias. Quedaron a disposición de la Fiscalía mexiquense, que debe definir su situación jurídica.

## Qué denuncian los habitantes

[HECHO] Pobladores retuvieron a varios taxistas, a quienes señalan de vigilar y colaborar en extorsiones, según 24 Horas y SinEmbargo. También hubo bloqueos en los caminos de la zona.

[EN DESARROLLO] Algunos medios vinculan a los detenidos con La Familia Michoacana. Es una acusación que no se ha probado ante un juez, y todas las personas detenidas conservan la presunción de inocencia. Otra versión señala un intento de secuestro como detonante de la protesta.

## Lo que la autoridad no ha aclarado

[HECHO] La dependencia descartó que hubiera un enfrentamiento armado, según Infobae y Quinto Poder.

[EN DESARROLLO] En los reportes consultados no se precisa cuántos de los 27 detenidos son taxistas ni qué relación tienen con el incendio de los vehículos.

## Cuando la comunidad actúa por su cuenta

[ANÁLISIS] Retener personas y quemar vehículos no es justicia, y puede dañar a trabajadores sin relación con ningún delito. Pero suele ocurrir donde la gente siente que denunciar no sirve o que la pone en peligro. El transporte local es un blanco habitual: a los choferes se les puede cobrar cuota y también obligar a informar, de modo que una misma persona puede ser víctima y parecer cómplice.

## Qué sigue

[ANÁLISIS] La clave será si la Fiscalía presenta pruebas individuales contra cada detenido o si los casos se caen.. Mantener presencia policial después de las fiestas será la prueba de fondo.`,
    context: "Coatepec Harinas es un municipio agrícola y productor de flor en el sur mexiquense.",
    whyItMatters: "Muestra el hartazgo social ante la extorsión, uno de los delitos que más golpean a comunidades y negocios pequeños.",
    consequences: "Puede haber más operativos en la zona y afectaciones al transporte público local.",
    mexicoImpact: "La extorsión encarece alimentos, transporte y servicios, y es una de las prioridades declaradas de la estrategia federal de seguridad.",
    mapEvent: { lat: 18.92, lng: -99.77, kind: "tension", label: "Coatepec Harinas, Estado de México" },
    sources: [
      src("La Silla Rota — Incendian diez taxis en Coatepec Harinas, Edomex; hay 27 detenidos", "https://lasillarota.com/metropoli/2026/12/22/incendian-diez-taxis-en-coatepec-harinas-edomex-hay-27-detenidos-542820.html"),
      src("ABC Noticias — Quema de taxis y bloqueos en Coatepec de Harinas, Edomex, deja 27 detenidos", "https://abcnoticias.mx/nacional/2026/12/22/quema-de-taxis-y-bloqueos-en-coatepec-de-harinas-27-detenidos-299327.html"),
      src("Quinto Poder — Coatepec Harinas: 27 detenidos, taxis quemados y bloqueos", "https://quinto-poder.mx/tendencias/2026/12/22/coatepec-harinas-edomex-27-detenidos-taxis-quemados-y-bloqueos-74573.html"),
      src("24 Horas — Coatepec Harinas: ¿qué pasó con los taxistas retenidos?", "https://24-horas.mx/estados/coatepec-harinas-que-paso-con-los-taxistas-retenidos-y-que-se-sabe-de-los-detenidos-en-edomex"),
      src("SinEmbargo — Habitantes del Edomex queman taxis por ser \"halcones del narco\"", "https://www.sinembargo.mx/4925647/habitantes-del-edomex-estallan-contra-mana-queman-taxis-por-ser-halcones-del-narco/"),
      src("Infobae — Coatepec Harinas pide reforzar seguridad", "https://www.infobae.com/mexico/2026/12/23/coatepec-harinas-pide-reforzar-seguridad-tras-intento-de-secuestro-retencion-de-personas-e-incendio-de-vehiculos/"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
];

export default day;
