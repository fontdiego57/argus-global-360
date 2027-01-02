import { DESK, INVEST, photo, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  {
    at: "2026-12-31T12:56:00Z", eventDate: "2026-12-30T22:00:00Z", updatedAt: "2027-01-01T12:55:00Z", slug: "trump-arancel-15-por-ciento-cobre-refinado-1-enero-2027-mexico-sin-exencion-30-en-2028", kind: "noticia", featured: true,
    title: "Trump impone un arancel de 15% al cobre refinado desde el 1 de enero; México no queda exento",
    subtitle: "La tasa subirá a 30% en 2028. El metal llegó a dispararse más de 9% en Londres tras el anuncio.",
    category: "comercio", regions: ["estados-unidos-canada", "mexico", "america-latina"], countries: ["USA", "MEX", "CHL"], tags: ["cobre", "aranceles", "Trump", "Sección 232", "Chile", "minería", "T-MEC"],
    summary: [
      "La medida empieza a cobrarse la noche de este jueves, hora del centro de México.",
      "Quedan fuera los minerales, los concentrados y la chatarra.",
      "México aparece entre los socios cuyo cobre puede dar derecho a un reembolso, con condiciones.",
    ],
    body: `[HECHO] Donald Trump firmó el miércoles 30 de diciembre una proclamación que impone un arancel de 15% al cobre refinado que entre a Estados Unidos a partir del 1 de enero de 2027. La tasa subirá a 30% el 1 de enero de 2028, según la Casa Blanca, Proceso y El Financiero.

[HECHO] El cobro inicia a las 00:01 del viernes en Washington, según Reuters e Infobae. Son las 23:01 de este jueves en el centro de México.

## Qué productos paga y cuáles no

[HECHO] El arancel alcanza a los cátodos, que son las planchas de cobre ya purificado, y a las aleaciones sin trabajar. No incluye minerales, concentrados ni chatarra, según Reuters y Traders Agency.

[HECHO] La base legal es la Sección 232, una norma que permite gravar importaciones por motivos de seguridad nacional, según Infobae y Moncloa.

## Qué pasa con México

[HECHO] La proclamación no exime de entrada a ningún país, de acuerdo con el análisis de Reuters. Tampoco encontramos en los reportes una excepción para México por el T-MEC.

[HECHO] Sí hay un alivio parcial. Las empresas que importen cobre para fabricar productos de exportación podrían recuperar lo pagado. Para eso, el metal debe haberse fundido y moldeado por completo en países socios. Reuters incluye a México y Canadá entre ellos; el texto de la Casa Blanca fija la condición de origen.

[HECHO] Actualización del 1 de enero: el arancel ya está vigente. Las acciones de mineras mexicanas, entre ellas Grupo México, subieron tras el anuncio, según Infobae y El Diario de Chihuahua.

[EN DESARROLLO] No encontramos una reacción de la Secretaría de Economía ni de las mineras mexicanas. Los medios tampoco coinciden en el lugar que ocupa México entre los proveedores, así que no damos una cifra.

## El golpe al mercado

[HECHO] El cobre subió más de 9% en Londres, según Business Recorder y Mining.com.au. Después recortó parte del avance: Bloomberg registró un máximo de 12,974.50 dólares por tonelada antes de moderarse.

[HECHO] Chile es el principal proveedor de cobre refinado de Estados Unidos, según Reuters y Quartz. Es también el país más expuesto.

## Qué significa

[ANÁLISIS] El alza no significa que falte cobre. Los compradores intentan calcular dónde será más caro: el metal que ya está dentro de Estados Unidos gana valor, y el que está fuera tendrá que pagar 15% para entrar.

[ANÁLISIS] Para México el efecto es mixto. Un precio internacional alto favorece a las mineras, pero el arancel encarece las ventas de cátodos al norte. Quien exporta concentrado no lo paga. Los fabricantes de cables, motores y autopartes pueden enfrentar insumos más caros.

## Qué sigue

[HECHO] El gobierno estadounidense podrá modificar las tasas para los países que negocien, según Reuters e Infobae.

[ANÁLISIS] Hay que ver si México busca un trato especial dentro de la revisión del T-MEC y cómo se aplicará el reembolso en la práctica.

${INVEST}`,
    context: "Desde agosto de 2025 Estados Unidos cobra 50% a productos semiterminados de cobre, como tubos y láminas. El cobre refinado había quedado fuera.",
    whyItMatters: "El cobre está en cables, motores, autos eléctricos y centros de datos. Un arancel en el mayor mercado de consumo de la región mueve los costos de muchas industrias.",
    consequences: "Puede desviar embarques hacia otros mercados, encarecer manufacturas en Estados Unidos y abrir negociaciones con Chile, Canadá, Perú y México.",
    mexicoImpact: "Las exportaciones mexicanas de cobre refinado pagarían 15%. La cadena de autopartes y equipo eléctrico deberá revisar si puede pedir el reembolso.",
    heroImage: photo("ustr", "Sede de la Oficina del Representante Comercial de Estados Unidos. Foto de archivo."),
    sources: [
      src("Infobae — Nuevo arancel al cobre anunciado por Trump beneficia a las mineras mexicanas", "https://www.infobae.com/mexico/2027/01/01/anuncio-de-trump-sobre-aranceles-al-cobre-impulsa-acciones-de-mineras-mexicanas/"),
      src("El Diario de Chihuahua — Impulsa a mineras arancel al cobre; sube GMéxico 5%", "https://www.eldiariodechihuahua.mx/economia/2026/dec/31/impulsa-a-mineras-arancel-al-cobre-sube-gmexico-5-870014.html"),
      src("Casa Blanca — Further Strengthening Actions Taken to Adjust Imports of Copper into the United States", "https://www.whitehouse.gov/presidential-actions/2026/12/further-strengthening-actions-taken-to-adjust-imports-of-copper-into-the-united-states/"),
      src("Reuters (vía Investing.com) — What do Trump's new copper tariffs cover and who supplies the US?", "https://www.investing.com/news/stock-market-news/factboxwhat-do-trumps-new-copper-tariffs-cover-and-who-supplies-the-us-5108501"),
      src("Proceso — Trump impone un arancel del 15% al cobre refinado desde 2027, y subirá al 30% en 2028", "https://www.proceso.com.mx/economia/2026/12/30/trump-impone-un-arancel-del-15-al-cobre-refinado-desde-2027-386441.html"),
      src("El Financiero — Trump impondrá aranceles de 15% al cobre refinado en 2027 y los duplicará en 2028", "https://www.elfinanciero.com.mx/mundo/2026/12/30/trump-impondra-aranceles-de-15-al-cobre-refinado-en-2027-y-los-duplicara-en-2028/"),
      src("Infobae — Trump impuso un arancel del 15% al cobre refinado y el precio del metal se disparó", "https://www.infobae.com/estados-unidos/2026/12/31/trump-impuso-un-arancel-del-15-al-cobre-refinado-y-el-precio-del-metal-se-disparo-en-el-mundo/"),
      src("Bloomberg — Copper Spikes After US Announces Tariffs on Imports of the Metal", "https://www.bloomberg.com/news/articles/2026-12-31/copper-spikes-after-us-announces-tariffs-on-imports-of-the-metal"),
      src("Business Recorder — Copper surges over 9% on Trump tariffs, wiping out annual losses", "https://www.brecorder.com/news/40456145/copper-surges-over-9-on-trump-tariffs-wiping-out-annual-losses"),
      src("Mining.com.au — Copper surges over 9% as Trump imposes US import tariffs", "https://mining.com.au/copper-surges-over-9-as-trump-imposes-us-import-tariffs/"),
      src("Quartz — Analistas reaccionan al arancel del 15% de importación de cobre refinado de Trump", "https://es.qz.com/analysts-react-trump-refined-copper-import-tariff-123126"),
      src("Traders Agency — Trump Proclamation Imposes 15% Tariff on Refined Copper Imports in 2027", "https://tradersagency.com/blog/trump-proclamation-imposes-15percent-tariff-on-refined-copper-imports-in-2027-rising-to-30percent-in-2028"),
      src("Moncloa — Trump firma la proclama que refuerza los aranceles al cobre de la Sección 232", "https://www.moncloa.com/2026/12/31/aranceles-cobre-seccion-232-trump-3497064"),
    ],
    developing: true, authorName: DESK, authorRole: "Comercio",
  },
  {
    at: "2026-12-31T12:56:00Z", updatedAt: "2027-01-01T01:55:00Z", slug: "petroleo-sube-mas-de-5-por-ciento-trump-iran-brent-89-oro-3570-dolar-20-pesos-31-diciembre-2026", kind: "noticia", featured: true,
    title: "El petróleo salta más de 5% ante un posible ataque a Irán; el dólar abre en torno a 20 pesos",
    subtitle: "El Brent recupera lo perdido el miércoles y ronda 89 dólares. El oro avanza, aunque cierra su peor año desde 2013.",
    category: "trading", regions: ["mexico", "estados-unidos-canada", "medio-oriente"], countries: ["MEX", "USA", "IRN"], tags: ["petróleo", "Brent", "oro", "peso", "dólar", "Irán", "Wall Street"],
    summary: [
      "El alza llegó tras los reportes de que Trump estudia nuevos ataques contra Irán.",
      "El peso arranca la última jornada del año casi sin cambios.",
      "Los futuros de Wall Street apuntan a otra baja.",
    ],
    body: `[HECHO] El petróleo subió más de 5% la mañana de este jueves 31 de diciembre, después de que se publicara que Donald Trump evalúa nuevos ataques contra Irán, según Oilprice, Quartz y Euronews.

[HECHO] Actualización del cierre: el Brent terminó la jornada en 90.33 dólares y el WTI en 80.87, según CNBC y The Circuitry. El S&P 500 bajó 0.9%, según AP y CNBC. El balance completo está en nuestra nota de cierre de 2026. Lo que sigue describe la apertura.

[HECHO] El Brent, la referencia internacional, rondaba los 89 dólares por barril, según Oilprice y CNN. Al Jazeera lo reportó por encima de 88 en otro momento de la mañana.

## Un giro de un día para otro

[HECHO] El miércoles, el Brent había caído más de 2.5%, hasta cerca de 87 dólares para el contrato que publicamos en nuestro cierre, por el aumento de las reservas en Estados Unidos.

[ANÁLISIS] Los porcentajes de hoy no siempre se calculan sobre ese mismo precio. A fin de mes cambia el contrato de referencia, y por eso dos medios pueden dar niveles distintos sin que uno esté equivocado.

[ANÁLISIS] Lo que se paga es el riesgo. No se ha interrumpido el suministro por un nuevo ataque. El mercado calcula qué pasaría si se cierra aún más el paso por Ormuz.

## El peso

[HECHO] El dólar abrió en torno a 20 pesos. Infobae da un promedio de apertura de 20.04 y Tribuna, 20.02. Son niveles casi iguales a los del cierre del miércoles.

[ANÁLISIS] Un petróleo más caro no fortalece al peso de forma automática. México vende crudo, pero compra buena parte de sus combustibles.

## Oro y Wall Street

[HECHO] El oro subía más de 1% y se acercaba a 3,570 dólares por onza, según Euronews y ByteWire. Aun así, se encamina a su peor año desde 2013, según los mismos medios.

[HECHO] Los futuros de las bolsas de Estados Unidos bajaban antes de la apertura, según CNBC y The Company Chronicle. Wall Street acumula tres días de pérdidas.

## Cobre

[HECHO] El cobre fue el otro protagonista: llegó a subir más de 9% por el arancel de 15% que Estados Unidos aplicará desde el 1 de enero, según Business Recorder y Mining.com.au.

## Qué significa

[ANÁLISIS] Un petróleo caro complica el trabajo de la Reserva Federal. Sus minutas mostraron preocupación por la inflación, y la energía la empuja hacia arriba. Tasas altas por más tiempo suelen pesar sobre las bolsas y el oro.

[ANÁLISIS] Es la última sesión del año y se opera poco. Con tan pocos participantes, una noticia mueve los precios más de lo normal.

## Qué sigue

[HECHO] Los mercados estadounidenses cierran el viernes por Año Nuevo.

[ANÁLISIS] Si Trump toma una decisión sobre Irán durante el feriado, el efecto en los precios se verá cuando reabran las operaciones.

${INVEST}`,
    context: "El miércoles el dólar cerró por encima de 20 pesos y el Dow Jones perdió la marca de 50,000 puntos tras las minutas de la Fed.",
    whyItMatters: "El precio del crudo influye en la gasolina, el transporte y la inflación al arrancar 2027.",
    consequences: "Un ataque a Irán podría llevar el crudo más arriba; una señal de diálogo borraría buena parte del avance.",
    mexicoImpact: "Mejora el ingreso por exportación de crudo, pero encarece la gasolina y el diésel importados.",
    heroImage: photo("nyse", "Piso de remates de la Bolsa de Nueva York. Foto de archivo."),
    sources: [
      src("CNBC — Oil prices post biggest annual gain in 5 years", "https://www.cnbc.com/2026/12/31/oil-price-trump-iran-war-2026.html"),
      src("The Circuitry — Brent settles at $90.33 and WTI at $80.87", "https://thecircuitry.to/article/brent-settles-at-9033-and-wti-at-8087-as-iran-strike-fears-lift-oil-myc2yiuo"),
      src("AP (vía WTOP) — How major US stock indexes fared Thursday 12/31/2026", "https://wtop.com/national/2026/12/how-major-us-stock-indexes-fared-thursday-12-31-2026/"),
      src("Oilprice — Oil Prices Jump 5.7% as Trump Weighs New Iran Strikes", "https://oilprice.com/Latest-Energy-News/World-News/Oil-Prices-Jump-45-as-Trump-Weighs-New-Iran-Strikes.html"),
      src("Quartz — Oil prices jump more than 5% on report Trump weighs Iran strikes", "https://qz.com/oil-prices-jump-trump-weighs-iran-strikes-123126"),
      src("Euronews — Oil prices jump more than 5% as crude heads for biggest annual gain in five years", "https://www.euronews.com/2026/12/31/oil-prices-jump-more-than-5-as-crude-heads-for-biggest-annual-gain-in-five-years"),
      src("Al Jazeera — Oil prices spike after reports Trump considering new strikes on Iran", "https://www.aljazeera.com/economy/2026/12/31/oil-prices-spike-after-reports-trump-considering-new-strikes-on-iran"),
      src("CNN — Iran threatens 'painful' Middle East war if US renews attacks", "https://www.cnn.com/2026/12/30/politics/iran-strikes-meeting-trump"),
      src("Infobae México — Precio del dólar hoy en México: cotización de apertura del 31 de diciembre", "https://www.infobae.com/mexico/2026/12/31/precio-del-dolar-hoy-en-mexico-cotizacion-de-apertura-del-31-de-diciembre/"),
      src("Tribuna — Precio del dólar en México hoy jueves 31 de diciembre", "https://tribuna.com.mx/politica-y-economia/2026/12/31/precio-del-dolar-en-mexico-hoy-jueves-31-de-diciembre-tipo-de-cambio-actual_741144/"),
      src("ByteWire — Trump Proposes Tiered Copper Tariffs, Weighs Iran Strikes to Close 2026", "https://bytewire.news/trump-proposes-tiered-copper-tariffs-weighs-iran-strikes-close/"),
      src("CNBC — Stock futures fall as traders limp into final trading day of 2026", "https://www.cnbc.com/2026/12/30/stock-market-today-live-updates.html"),
      src("The Company Chronicle — Before the bell: oil jumps 6% on Iran strike reports, stock futures slip", "https://thecompanychronicle.com/story/before-the-bell-december-31-2026"),
      src("Business Recorder — Copper surges over 9% on Trump tariffs", "https://www.brecorder.com/news/40456145/copper-surges-over-9-on-trump-tariffs-wiping-out-annual-losses"),
      src("Mining.com.au — Copper surges over 9% as Trump imposes US import tariffs", "https://mining.com.au/copper-surges-over-9-as-trump-imposes-us-import-tariffs/"),
    ],
    developing: false, authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-31T12:56:00Z", eventDate: "2026-12-30T23:00:00Z", slug: "inteligencia-eu-contradice-trump-cuba-misiles-drones-cia-reuters-cnn-carta-congreso", kind: "noticia", featured: true,
    title: "Reportes de inteligencia de EE. UU. contradicen a Trump sobre los misiles y drones de Cuba",
    subtitle: "Reuters y CNN citan fuentes anónimas. La carta del presidente al Congreso defiende el ataque como una acción limitada.",
    category: "geopolitica", regions: ["america-latina", "estados-unidos-canada"], countries: ["USA", "CUB"], tags: ["Cuba", "Trump", "CIA", "drones", "misiles", "Congreso", "poderes de guerra"],
    summary: [
      "Según Reuters, las agencias no han determinado que Cuba desarrolle misiles capaces de llegar a Estados Unidos.",
      "Según CNN, la CIA concluyó que los drones cubanos no alcanzaban el territorio continental.",
      "Expertos advierten que podría haber información clasificada que no se conoce.",
    ],
    body: `[EN DESARROLLO] Las evaluaciones de inteligencia de Estados Unidos no respaldan la afirmación de Donald Trump de que Cuba desarrolla misiles capaces de alcanzar territorio estadounidense, informó Reuters, que cita a tres personas con conocimiento del tema. El reporte fue publicado por U.S. News y ARY News.

[EN DESARROLLO] Por separado, CNN informó que una evaluación reciente de la CIA concluyó que los drones fabricados en la isla no tenían alcance para llegar al territorio continental. The Jerusalem Post y Business Standard recogieron ese reporte.

[ANÁLISIS] Son dos investigaciones distintas, sobre armas distintas, que apuntan en la misma dirección. Pero ambas dependen de fuentes que no dan su nombre, y los documentos no se han hecho públicos.

## Lo que dice el gobierno

[HECHO] Trump justificó el ataque del 28 de diciembre con el argumento de que en La Habana se desarrollaban drones y misiles que amenazaban a Estados Unidos.

[HECHO] El presidente informó al Congreso con una carta fechada el 29 de diciembre y dirigida al senador Chuck Grassley. Dice que los ataques fueron limitados y que no participaron tropas terrestres, según Telemundo, Perfil y Los Andes.

[HECHO] La carta añade que las fuerzas estadounidenses están listas para defender la base de Guantánamo y la embajada en La Habana si Cuba eleva la tensión, según Telemundo 51 y Perfil.

## ¿Había una amenaza inminente?

[HECHO] El propio Trump reconoció que no había una señal expresa de ataque, aunque habló de indicios claros, según Los Andes y CNN.

[ANÁLISIS] La diferencia importa. Un presidente tiene más margen para actuar sin permiso del Congreso cuando enfrenta un peligro inmediato. Avisar a los legisladores, como hizo Trump, no equivale a recibir su autorización.

## Lo que no se sabe

[EN DESARROLLO] Según Reuters, algunos expertos creen que podría existir información clasificada sobre armas más avanzadas. La agencia tampoco pudo establecer si se difundieron todas las imágenes disponibles.

## Qué significa

[ANÁLISIS] El debate deja de ser solo entre Washington y La Habana. Ahora incluye a las propias agencias estadounidenses. Eso da argumentos a quienes piden limitar otra operación, y presiona a la Casa Blanca para mostrar más pruebas.

## Qué sigue

[HECHO] El nuevo Congreso inicia funciones el 3 de enero. Los demócratas preparan una resolución para frenar nuevas acciones militares, como hemos informado.

[ANÁLISIS] La clave será si se desclasifica parte de la evidencia o si los legisladores la revisan a puerta cerrada.`,
    context: "Estados Unidos atacó instalaciones en el puerto de La Habana el 28 de diciembre. Cuba rompió relaciones y sostiene que muchos de los drones eran comerciales.",
    whyItMatters: "La amenaza de las armas cubanas es la razón central que Washington dio para el ataque.",
    consequences: "Puede fortalecer los intentos del Congreso por limitar al presidente y debilitar el respaldo internacional a la operación.",
    mexicoImpact: "México condenó el uso de la fuerza y propuso una salida diplomática. Estas dudas refuerzan esa posición ante la ONU.",
    mapEvent: { lat: 23.1330, lng: -82.3400, kind: "tension", label: "Puerto de La Habana, Cuba" },
    sources: [
      src("Reuters (vía U.S. News) — US Intelligence Has Not Found That Cuba Is Developing Missiles Cited by Trump", "https://www.usnews.com/news/world/articles/2026-12-31/us-intelligence-has-not-found-that-cuba-is-developing-missiles-cited-by-trump-sources-say"),
      src("CNN — Recent CIA assessment about Cuban drone capability calls into question Trump's justification for strikes", "https://www.cnn.com/2026/12/30/politics/cia-assessment-cuba-drones-trump"),
      src("ARY News — US intelligence has not found that Cuba is developing missiles cited by Trump", "https://arynews.tv/us-intelligence-has-not-found-that-cuba-is-developing-missiles-cited-by-trump-sources-say"),
      src("The Jerusalem Post — CIA assessment found Cuban drones could not reach continental US", "https://www.jpost.com/international/article-919886"),
      src("Business Standard — CIA assessment challenges Trump's claim of Cuban drone threat to US", "https://www.business-standard.com/amp/world-news/cia-assessment-challenges-trump-s-claim-of-cuban-drone-threat-to-us-126123100061_1.html"),
      src("Telemundo — Trump notifica al Congreso de ataques «limitados» y «mesurados» contra Cuba", "https://www.telemundo.com/noticias/noticias-telemundo/internacional/live-blog/cuba-teme-nuevos-ataques-de-eeuu-el-papa-pide-dialogo-y-muchos-viajero-rcna617036"),
      src("Telemundo 51 — La carta de Trump al Congreso sobre el ataque en Cuba: qué revela sobre Guantánamo", "https://www.telemundo51.com/noticias/cuba/trump-informa-al-congreso-sobre-ataque-en-cuba-segun-nbc-news/2865174/"),
      src("Perfil — La Casa Blanca notificó formalmente al Congreso los ataques contra Cuba", "https://www.perfil.com/internacional/la-casa-blanca-notifico-formalmente-al-congreso-los-ataques-contra-cuba-y-no-descarto-nuevas-acciones-aovNN8p1F0rj"),
      src("Los Andes — Trump notificó al Congreso por los ataques a Cuba y reconoció que no había una amenaza inminente", "https://www.losandes.com.ar/mundo/trump-notifico-al-congreso-los-ataques-cuba-y-reconocio-que-no-habia-una-amenaza-inminente-n6019770"),
    ],
    developing: true, authorName: DESK, authorRole: "Geopolítica",
  },
  {
    at: "2026-12-31T12:56:00Z", eventDate: "2026-12-30T10:00:00Z", slug: "ixhuatlan-del-sureste-cateo-caso-roxana-guzman-muere-exescolta-exalcalde-profugo-veracruz", kind: "noticia",
    title: "Muere el exescolta de un exalcalde prófugo en un cateo por el asesinato de la periodista Roxana Guzmán",
    subtitle: "La Fiscalía de Veracruz dice que sus agentes fueron recibidos a balazos. Movimiento Ciudadano pide una investigación independiente.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Veracruz", "Roxana Guzmán", "periodistas", "Ixhuatlán del Sureste", "Fiscalía de Veracruz", "libertad de expresión"],
    summary: [
      "El operativo dejó un muerto, dos policías ministeriales heridos y dos familiares detenidos.",
      "El exalcalde Raúl González Martínez tiene orden de aprehensión y sigue prófugo.",
      "La periodista fue secuestrada en Nanchital en junio.",
    ],
    body: `[HECHO] Valentín Díaz Barrera, exescolta y exsecretario particular del exalcalde de Ixhuatlán del Sureste, Veracruz, murió la madrugada del miércoles 30 de diciembre durante un cateo, según Infobae, Excélsior y La Jornada Veracruz.

[HECHO] El operativo forma parte de la investigación por el asesinato de la periodista Roxana Guzmán, según Infobae y Tribuna.

## La versión de la Fiscalía

[DECLARACIÓN: Fiscalía de Veracruz] La institución afirma que sus agentes fueron atacados a balazos cuando ejecutaban la orden de cateo. Dos policías ministeriales resultaron heridos, según Infobae y La Nigua.

[HECHO] Dos familiares del fallecido fueron detenidos, según los mismos medios. Los reportes no coinciden en el parentesco: unos hablan de la esposa y el hijo, y otro, de la esposa y una hija. Su situación legal no estaba definida.

[DECLARACIÓN: Fiscalía de Veracruz] También sostiene que Díaz Barrera mantenía comunicación con el exalcalde, según Infobae y Diario de Yucatán.

## Piden aclarar los hechos

[HECHO] Movimiento Ciudadano exigió una investigación independiente de la muerte, según La Silla Rota. El ayuntamiento también pidió que se esclarezca, de acuerdo con los reportes locales.

[EN DESARROLLO] No hay una versión independiente de cómo ocurrió el tiroteo. Lo publicado se apoya sobre todo en la Fiscalía.

## El caso

[HECHO] Roxana Guzmán fue sacada de su casa en Nanchital el 2 de junio de 2026. La Fiscalía confirmó su asesinato en julio, tras identificar sus restos, según Tribuna y La Jornada Veracruz.

[HECHO] El exalcalde Raúl González Martínez tiene una orden de aprehensión por homicidio doloso calificado y está prófugo, según Infobae y Diario de Yucatán. No ha sido sentenciado y se le presume inocente.

## Qué significa

[ANÁLISIS] Que la investigación llegue al círculo de un exalcalde muestra que no se limita a los autores materiales. En los crímenes contra periodistas, llegar a quien pudo ordenarlos es lo menos frecuente.

[ANÁLISIS] La muerte de alguien que pudo aportar información también tiene un costo. Por eso es relevante que se revise el operativo, sea cual sea el resultado.

## Qué sigue

[ANÁLISIS] Falta conocer la situación de los dos detenidos, si se encontró evidencia en la vivienda y si hay avances para localizar al exalcalde.`,
    context: "Varias personas están detenidas por el caso, entre ellas policías municipales de Ixhuatlán del Sureste, según reportes de julio.",
    whyItMatters: "Es una de las investigaciones más importantes del año por el asesinato de una periodista en México.",
    consequences: "El operativo puede acercar a la Fiscalía al exalcalde o abrir una nueva disputa sobre el uso de la fuerza.",
    mexicoImpact: "Pone a prueba la capacidad del Estado para investigar crímenes contra la prensa cuando se señala a autoridades locales.",
    mapEvent: { lat: 18.0190, lng: -94.3800, kind: "evento", label: "Ixhuatlán del Sureste, Veracruz (ubicación aproximada)" },
    sources: [
      src("Infobae México — Abaten a exescolta de Raúl González Martínez durante cateo vinculado al homicidio de Roxana Guzmán", "https://www.infobae.com/mexico/2026/12/30/abaten-a-exescolta-de-raul-gonzalez-martinez-durante-cateo-vinculado-al-homicidio-de-la-periodista-roxana-guzman/"),
      src("Excélsior — Escolta de exalcalde de Veracruz muere durante enfrentamiento en cateo", "https://www.excelsior.com.mx/nacional/escolta-exalcalde-veracruz-muere-enfrentamiento-cateo"),
      src("La Jornada Veracruz — Cateo por crimen de periodista deja un muerto y dos detenidos", "https://jornadaveracruz.com.mx/cateo-ixhuatlan-sureste-crimen-periodista/"),
      src("Tribuna — Exescolta de exalcalde prófugo abatido en cateo en Veracruz", "https://tribuna.com.mx/seguridad/2026/12/30/cateo-por-el-asesinato-de-roxana-guzman-deja-abatido-a-exescolta-de-exalcalde-profugo-en-veracruz_740951/"),
      src("La Nigua — Fiscalía confirma resultados del cateo en Ixhuatlán del Sureste", "https://lanigua.com.mx/fiscalia-confirma-resultados-del-cateo-en-ixhuatlan-del-sureste-un-abatido-dos-policias-lesionados-y-dos-detenidos/"),
      src("Diario de Yucatán — Abaten en Veracruz a escolta de exalcalde prófugo por el asesinato de la periodista", "https://www.yucatan.com.mx/mexico/2026/12/30/abaten-en-veracruz-a-escolta-de-exalcalde-profugo-por-el-asesinato-de-la-periodista-roxana-guzman.html"),
      src("La Silla Rota — MC exige investigación independiente por crimen de escolta de Ixhuatlán del Sureste", "https://lasillarota.com/veracruz/estado/2026/12/30/mc-exige-investigacion-independiente-por-crimen-de-escolta-de-ixhuatlan-del-sureste-543671.html"),
      src("Tribuna — FGE de Veracruz confirma el asesinato de la periodista Roxana Guzmán", "https://tribuna.com.mx/seguridad/2026/07/03/fge-de-veracruz-confirma-el-asesinato-de-la-periodista-roxana-guzman-hay-ocho-detenidos_596419/"),
      src("La Jornada Veracruz — Confirma FGE la muerte de la periodista Roxana Guzmán", "https://jornadaveracruz.com.mx/fge-confirma-asesinato-roxana-guzman-identifica-restos/"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2026-12-31T12:56:00Z", eventDate: "2026-12-30T18:00:00Z", slug: "zacatecas-detienen-dos-jovenes-ataque-los-nuevos-de-santa-cecilia-el-tambo-villanueva", kind: "noticia",
    title: "Detienen a dos jóvenes por el ataque a Los Nuevos de Santa Cecilia; uno tenía ficha de búsqueda",
    subtitle: "Los músicos volvían de tocar cuando les dispararon en Villanueva, Zacatecas. Se investiga si los confundieron con otras personas.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Zacatecas", "Villanueva", "Los Nuevos de Santa Cecilia", "Carlos Soto", "desaparecidos", "reclutamiento", "Jalisco"],
    summary: [
      "Murió Carlos Soto, «El Tambo», integrante del grupo.",
      "Los detenidos tienen 18 y 19 años y son de Jalisco.",
      "La familia de uno de ellos lo buscaba desde noviembre.",
    ],
    body: `[HECHO] Dos jóvenes de Jalisco fueron detenidos en Zacatecas por su posible relación con el ataque al grupo Los Nuevos de Santa Cecilia, en el que murió Carlos Soto, «El Tambo», según Infobae, Debate y Express Zacatecas.

[HECHO] Las autoridades los identificaron como Cristian «N», de 18 años, y Alexis «N», de 19, según Debate y Diario del Yaqui. La Fiscalía debe determinar si participaron y se les presume inocentes.

## Uno de ellos estaba reportado como desaparecido

[HECHO] Al revisar sus datos, las autoridades encontraron que Cristian tenía una ficha de la Comisión de Búsqueda de Personas de Jalisco, según Infobae y Debate.

[EN DESARROLLO] Su familia lo buscaba desde noviembre, después de que viajó a Guadalajara por una supuesta oferta de trabajo. Su madre teme que haya sido reclutado a la fuerza, según Infobae. Las autoridades no han explicado cómo llegó a Zacatecas.

## El ataque

[HECHO] Los músicos regresaban de una presentación cuando les dispararon en el municipio de Villanueva, según Infobae y Grupo Marmor. Carlos Soto murió por las heridas.

[EN DESARROLLO] Los reportes no coinciden en varios datos. Infobae ubica el ataque en la noche del 28 de diciembre y Express Zacatecas, el día 29. La Fiscalía habla de un lesionado, ya dado de alta, y Zacatecas Online mencionó a tres mujeres graves.

## Las hipótesis

[DECLARACIÓN: autoridades de Zacatecas] Una línea de investigación es que los músicos hayan sido confundidos con otras personas, según Diario del Yaqui y Zacatecas Online. No es la única, y el motivo sigue sin aclararse.

## Qué significa

[ANÁLISIS] El caso reúne dos problemas. Uno es la violencia en carreteras que recorren músicos y trabajadores de noche. El otro es el de los jóvenes que desaparecen tras una oferta de empleo.

[ANÁLISIS] Si se comprueba que Cristian fue llevado por la fuerza, la Fiscalía tendrá que resolver si es responsable, víctima o ambas cosas. Es una pregunta legal que todavía no tiene respuesta.

[ANÁLISIS] Una precaución útil ante ofertas de trabajo en otra ciudad: confirme la vacante directamente con la empresa y comparta con su familia la dirección, el contacto y el trayecto.

## Qué sigue

[ANÁLISIS] Falta que un juez defina la situación de los detenidos y que las fiscalías de Zacatecas y Jalisco crucen la información de los dos casos.`,
    context: "Los Nuevos de Santa Cecilia es una agrupación de música tradicional de tamborazo. El ataque ocurrió después de que tocaran en un evento de la región.",
    whyItMatters: "Muestra cómo pueden cruzarse un homicidio y una desaparición en una misma investigación.",
    consequences: "Podría abrir otra investigación por posible reclutamiento forzado de jóvenes.",
    mexicoImpact: "Las ofertas de empleo falsas son un riesgo para jóvenes de todo el país.",
    mapEvent: { lat: 22.3540, lng: -102.8830, kind: "evento", label: "Villanueva, Zacatecas (ubicación aproximada)" },
    sources: [
      src("Infobae México — Joven desaparecido en Jalisco es detenido en Zacatecas por ataque a músicos", "https://www.infobae.com/mexico/2026/12/31/joven-desaparecido-en-jalisco-es-detenido-en-zacatecas-por-ataque-a-musicos-madre-denuncio-posible-reclutamiento/"),
      src("Debate — Detienen a dos jóvenes de Jalisco por ataque a Los Nuevos de Santa Cecilia", "https://www.debate.com.mx/policiacas/detienen-a-dos-jovenes-de-jalisco-por-ataque-a-los-nuevos-de-santa-cecilia-en-zacatecas-uno-era-buscado-20261231-0010.html"),
      src("Express Zacatecas — Detienen a dos jaliscienses vinculados a ataque en Villanueva", "https://expresszacatecas.com/seguridad/policia/detienen-a-dos-jaliscienses-vinculados-a-ataque-en-villanueva"),
      src("Diario del Yaqui — Detienen a dos jóvenes por ataque contra músicos en Zacatecas; investigan posible confusión", "https://diariodelyaqui.mx/nacional/detienen-a-dos-jovenes-por-ataque-contra-musicos-en-zacatecas-investigan-posible-confusion/150899"),
      src("Zacatecas Online — Detienen a 2 sospechosos de ataque a músicos en Villanueva", "https://zacatecasonline.com.mx/sospechosos-ataque-musicos-villanueva/"),
      src("Zacatecas Online — Tres mujeres graves y el conductor muerto, tras el ataque a músicos en Villanueva", "https://zacatecasonline.com.mx/tres-mujeres-graves-conductor-ataque-musicos-villanueva/"),
      src("Grupo Marmor — Matan a integrante de Los Nuevos de Santa Cecilia tras presentación en Zacatecas", "https://grupomarmor.com.mx/2026/12/29/matan-a-integrante-de-los-nuevos-de-santa-cecilia-tras-presentacion-en-zacatecas/"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2026-12-31T12:56:00Z", slug: "frente-frio-16-tercera-tormenta-invernal-baja-california-sonora-ano-nuevo-2027-lluvias-nieve", kind: "noticia",
    title: "Frente frío 16: Baja California y Sonora recibirán 2027 con lluvias intensas y posible nieve",
    subtitle: "El norte y centro de Baja California podrían acumular hasta 150 milímetros. En las sierras de Chihuahua y Durango se esperan hasta 10 grados bajo cero.",
    category: "mexico", regions: ["mexico"], countries: ["MEX"], tags: ["clima", "frente frío 16", "tormenta invernal", "Baja California", "Sonora", "SMN", "Año Nuevo"],
    summary: [
      "El sistema entra por el noroeste el viernes 1 de enero.",
      "Baja California mantiene una alerta para la noche de Año Nuevo.",
      "El centro del país tendrá frío y heladas en zonas altas.",
    ],
    body: `[HECHO] El frente frío número 16 y la tercera tormenta invernal de la temporada llegarán al noroeste de México el viernes 1 de enero, con lluvias intensas y posible nieve, según N+, Informador y Debate.

[HECHO] La presidenta Claudia Sheinbaum pidió a la población de Baja California y Sonora tomar precauciones, según La Jornada y SinEmbargo.

## Dónde lloverá más

[HECHO] Se esperan hasta 150 milímetros en el norte y centro de Baja California, según Tribuna de México y Súper Channel 12, con datos de las autoridades federales. En Sonora, los acumulados llegarían a 75 milímetros.

[ANÁLISIS] Para dimensionarlo: 150 milímetros equivalen a 150 litros de agua por metro cuadrado. Es mucho para ciudades secas como Tijuana o Ensenada, con cañones, laderas y arroyos que se llenan en poco tiempo.

[HECHO] Hay posibilidad de nieve o aguanieve en las sierras de Baja California, según La Jornada y N+.

## Viento y oleaje

[HECHO] También se prevén vientos fuertes y oleaje elevado, según Informador y Debate. Los pronósticos cambian de un reporte a otro: los más altos hablan de rachas de hasta 90 kilómetros por hora.

## Frío en el resto del país

[HECHO] En las sierras de Chihuahua y Durango las mínimas podrían bajar a 10 grados bajo cero, según Acento 21 e Informador. Hay riesgo de heladas en zonas altas del norte y el centro.

[ANÁLISIS] En la Ciudad de México lo principal será el frío de la madrugada. Los reportes de este jueves no anticipan lluvia importante para la capital.

## Qué hacer

[HECHO] El gobierno de Baja California pidió evitar traslados que no sean necesarios y no cruzar calles ni arroyos inundados, según Debate y Grupo Animal.

[ANÁLISIS] Si va a salir a celebrar en Tijuana, Rosarito o Ensenada, decida antes dónde pasará la noche. La lluvia puede empezar o intensificarse cuando la gente vuelve a casa.

[ANÁLISIS] En casas con calentador de gas o anafre, deje una ventana abierta. El monóxido de carbono no huele y causa muertes cada invierno. En una emergencia, llame al 911.

## Qué sigue

[HECHO] El sistema avanzará después hacia Chihuahua y Durango, donde también podría nevar en las sierras, según N+ y los reportes consultados.

[ANÁLISIS] El pronóstico puede cambiar en horas. Conviene revisar el aviso más reciente del Servicio Meteorológico Nacional antes de tomar carretera.`,
    context: "Es el decimosexto frente frío de la temporada 2026-2027. El anterior dejó lluvias en el sureste y heladas en el norte el último fin de semana de diciembre.",
    whyItMatters: "Coincide con una de las noches con más gente en la calle y en carretera.",
    consequences: "Podría causar inundaciones urbanas, deslaves y cierres de caminos en Baja California y Sonora.",
    mexicoImpact: "Afecta sobre todo al noroeste, además de viajeros que cruzan la frontera por Tijuana y Mexicali.",
    mapEvent: { lat: 31.8670, lng: -116.5960, kind: "evento", label: "Ensenada, Baja California" },
    sources: [
      src("N+ — Frente Frío 16 y Tercera Tormenta Invernal: Sheinbaum Alerta por Lluvias Intensas y Caída de Nieve", "https://www.nmas.com.mx/clima/pronostico-del-tiempo/frente-frio-16-y-tercera-tormenta-invernal-sheinbaum-alerta-por-lluvias-intensas-y-caida-de-nieve/"),
      src("La Jornada — La Presidenta alerta a BC y Sonora ante previsión de lluvias y nieve", "https://www.jornada.com.mx/2026/12/31/estados/020n3est?partner=rss"),
      src("SinEmbargo — Sheinbaum alerta por lluvias y posibles nevadas en 2 estados por el Frente Frío 16", "https://www.sinembargo.mx/4929693/sheinbaum-alerta-por-lluvias-y-posibles-nevadas-en-2-estados-por-el-frente-frio-16/"),
      src("Informador — Frente Frío y tormenta invernal marcan el clima de Año Nuevo", "https://www.informador.mx/mexico/frente-frio-y-tormenta-invernal-marcan-el-clima-de-ano-nuevo-20261230-0103.html"),
      src("Debate — Frente frío 16 y tercera tormenta invernal: así arrancará 2027", "https://www.debate.com.mx/clima/frente-frio-16-y-tercera-tormenta-invernal-asi-arrancara-2027-con-lluvias-nieve-y-fuertes-vientos-20261231-0011.html"),
      src("Debate — Gobernadora de BC emite alerta por lluvias", "https://www.debate.com.mx/bajacalifornia/no-den-por-hecho-que-sera-seguro-regresar-a-casa-gobernadora-de-bc-emite-alerta-por-lluvias-20261229-0336.html"),
      src("Tribuna de México — Prevén lluvias y posible nieve por frente frío 16", "https://tribunademexico.com/preven-lluvias-posible-nieve-frente-frio/"),
      src("Súper Channel 12 — Prevé CNPC un Fin de Año frío en diferentes partes del País", "https://superchannel12.com/nacional/preve-cnpc-un-fin-de-ano-frio-en-diferentes-partes-del-pais-714497"),
      src("Acento 21 — Prevén temperaturas de hasta -10 grados y lluvias por frente frío 16", "https://acento21.com/clima/cnpc-preve-bajas-temperaturas-y-lluvias-cierre-2026/92832/"),
      src("Grupo Animal — Baja California se prepara para intensas lluvias de Año Nuevo", "https://grupoanimal.mx/baja-california/sociedad/baja-california-intensas-lluvias-ano-nuevo-sheinbaum"),
    ],
    authorName: DESK, authorRole: "México",
  },
  {
    at: "2026-12-31T12:56:00Z", eventDate: "2026-12-30T10:00:00Z", updatedAt: "2027-01-01T19:55:00Z", slug: "cachemira-avalancha-sepulta-aldea-gurez-tulail-28-muertos-decenas-desaparecidos-india", kind: "noticia",
    title: "Una avalancha sepulta una aldea en la Cachemira india; suman 72 muertos",
    subtitle: "Diez personas siguen desaparecidas y un niño fue rescatado con vida. El mal tiempo y el riesgo de nuevos aludes frenan el rescate.",
    category: "china-asia-pacifico", regions: ["china-asia-pacifico"], countries: ["IND"], tags: ["India", "Cachemira", "Gurez", "avalancha", "Omar Abdullah", "rescate", "clima"],
    summary: [
      "El alud cayó sobre una comunidad del valle de Gurez, aislada por la nieve.",
      "El recuento más reciente es de 72 muertos y 10 desaparecidos.",
      "Es una de las peores nevadas en décadas en la región.",
    ],
    body: `[HECHO] Una avalancha sepultó casas en una aldea del valle de Gurez, en la Cachemira administrada por la India, según CNN, Al Jazeera y ANI. La comunidad está cerca de la línea que divide el territorio controlado por la India y el de Pakistán.

## Un balance que no está cerrado

[HECHO] Actualización de la tarde del 1 de enero: el balance subió a 72 muertos y 10 desaparecidos en la zona de Gurez y Tulail, según Greater Kashmir y Rising Kashmir. Otras 120 personas fueron evacuadas, según Rising Kashmir y Dynamite News.

[HECHO] Más temprano ese día se contaban 41 cuerpos recuperados, según Deccan Herald, The Week y The Global Kashmir. Los reportes no coinciden en cuántas personas siguen bajo la nieve: Deccan Herald habla de 13 y The Week, de 22.

[HECHO] La tarde del 31 de diciembre, los rescatistas habían recuperado 31 cuerpos y sacado con vida a un niño, según Greater Kashmir y Deccan Herald. Unas 25 personas seguían desaparecidas, según Particle, con datos de la policía.

Estas fueron las primeras cifras oficiales, que no coincidían entre sí:

[DECLARACIÓN: Surinder Choudhary] El viceministro principal de Jammu y Cachemira informó de 28 muertos y 60 desaparecidos, según ANI y NewsMobile.

[DECLARACIÓN: Omar Abdullah] El ministro principal dijo que todo indica que los muertos serán alrededor de 60, según ABC News y ANI.

[EN DESARROLLO] Otro funcionario, el ministro federal Jitendra Singh, habló de más de 65 fallecidos, según ANI. Como las autoridades no coinciden, no damos una cifra única.

## Por qué se supo tarde

[HECHO] La zona estaba incomunicada por la nieve. Los primeros reportes salieron el miércoles y no está claro cuándo ocurrió el alud, según CNN y ANI.

## El rescate

[HECHO] El Ejército y la Fuerza Aérea participan en la operación, según NewsMobile y The Quint. El mal tiempo y el terreno complican el acceso, según ANI y Onmanorama.

[EN DESARROLLO] Los vuelos se detuvieron por momentos, porque el aire de los helicópteros puede desprender más nieve, según ANI.

## Qué lo provocó

[HECHO] La región registra una de sus nevadas más fuertes en décadas, según CNN y Al Jazeera. El sábado, otros aludes en Gurez y Ladakh ya habían causado al menos nueve muertes, como informamos.

[ANÁLISIS] Cuando se acumula mucha nieve nueva sobre una pendiente, la capa pierde estabilidad y puede caer con su propio peso. El peligro no termina con el primer alud: las laderas cercanas suelen estar en la misma condición.

## Qué significa

[ANÁLISIS] El número final puede tardar. Bajo una avalancha, la probabilidad de encontrar sobrevivientes cae mucho después de la primera hora. En una aldea aislada, los equipos llegaron bastante después.

## Qué sigue

[ANÁLISIS] Falta que mejore el clima para que entren más rescatistas y maquinaria. También se espera una lista oficial de víctimas. Los gobiernos locales ya enfrentan preguntas sobre si la comunidad debió evacuarse antes.`,
    context: "Gurez es un valle de gran altura en el distrito de Bandipora. Cada invierno pasa semanas sin comunicación por carretera.",
    whyItMatters: "Podría ser uno de los aludes más mortales en Cachemira en los últimos años.",
    consequences: "Aumentará la presión para evacuar aldeas en riesgo y mejorar los sistemas de alerta.",
    mexicoImpact: "Sin efecto directo. No hay reportes de mexicanos afectados en las fuentes consultadas.",
    mapEvent: { lat: 34.6330, lng: 74.8330, kind: "evento", label: "Valle de Gurez, Bandipora (ubicación aproximada)" },
    sources: [
      src("Greater Kashmir — Gurez avalanche death toll reaches 72, 10 still missing", "https://www.greaterkashmir.com/kashmir/gurez-avalanche-death-toll-reaches-72-10-still-missing-12976719"),
      src("Rising Kashmir — Gurez avalanche death toll rises to 72, 10 missing, CM reviews rescue ops", "https://risingkashmir.com/jammu-and-kashmir-news/kashmir/gurez-avalanche-death-toll-rises-to-72-10-missing-cm-reviews-rescue-ops-12977019"),
      src("Dynamite News — 72 Killed in Gurez and Tulail Avalanches; Army Evacuates 120", "https://www.dynamitenews.com/national/72-killed-in-gurez-and-tulail-avalanches-army-evacuates-120-amid-rescue-efforts"),
      src("Deccan Herald — Gurez avalanche: 41 bodies recovered", "https://www.deccanherald.com/india/jammu-and-kashmir/gurez-avalanche-41-bodies-recovered-army-iaf-battle-harsh-weather-as-rescue-operation-continues-4274101"),
      src("The Week — More than 40 killed in Gurez as Pahalgam hit in second wave", "https://www.theweek.in/news/india/2027/01/01/gurez-avalanche-death-toll-rises.html"),
      src("The Global Kashmir — Gurez Avalanche Tragedy: Death Toll Rises to 41", "https://theglobalkashmir.com/gurez-avalanche-tragedy-death-toll-rises-to-41-five-more-bodies-recovered-four-airlifted-27-families-evacuated/"),
      src("Greater Kashmir — Child rescued alive as 31 bodies recovered from Gurez avalanche site", "https://www.greaterkashmir.com/kashmir/child-rescued-alive-as-31-bodies-recovered-from-gurez-avalanche-site-12971238"),
      src("Deccan Herald — Gurez avalanche: 31 bodies recovered, one child rescued, many trapped", "https://www.deccanherald.com/india/jammu-and-kashmir/gurez-avalanche-31-bodies-recovered-one-child-rescued-many-trapped-4273541"),
      src("Particle — Avalanche Buries Gurez Village as Rescue Teams Recover 31 Bodies", "https://particle.news/story/avalanche-buries-gurez-village-as-rescue-teams-recover-31-bodies"),
      src("CNN — Around 60 feared dead in avalanche in Indian Kashmir amid worst snowfall in decades", "https://www.cnn.com/2026/12/31/asia/indian-kashmir-avalanche-snow-incident-intl"),
      src("Al Jazeera — Dozens feared dead as avalanche hits India-administered Kashmir's village", "https://www.aljazeera.com/news/2026/12/31/heaviest-snowfall-in-decades-kills-at-least-25-people-in-kashmir"),
      src("ABC News — Dozens feared dead in 'massive avalanche' in Indian Kashmir after heavy snowfall", "https://abcnews.com/International/dozens-feared-dead-massive-avalanche-indian-kashmir-after/story?id=139277869"),
      src("ANI — JK Dy CM says 28 dead, 60 missing after Gurez avalanche", "https://www.aninews.in/news/national/general-news/jk-dy-cm-says-28-dead-60-missing-after-gurez-avalanche-air-forces-launches-rescue-op-hm-assures-assistance20261231150051/"),
      src("ANI — Over 65 lives lost in J&K's Gurez avalanche: Union Minister Jitendra Singh", "https://www.aninews.in/news/national/general-news/over-65-lives-lost-in-jampks-gurez-avalanche-inclement-weather-hampering-rescue-ops-union-minister-jitendra-singh20261231160810/"),
      src("NewsMobile — Gurez Avalanche: 28 Dead, Over 60 Missing; Air Force Launches Rescue Operation", "https://www.newsmobile.in/nation/gurez-avalanche-28-dead-over-60-missing-air-force-launches-rescue-operation/"),
      src("Onmanorama — Avalanche buries J&K village in Gurez; 28 dead, 35 feared trapped", "https://www.onmanorama.com/news/india/2026/12/31/gurez-avalanche-deaths-jammu-kashmir.html"),
      src("The Quint — 60 Feared Dead As Massive Avalanche Hits Kashmir, Army Launches Rescue Ops", "https://www.thequint.com/news/breaking-news/60-feared-dead-as-massive-avalanche-hits-kashmir-army-launches-rescue-ops"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-31T12:56:00Z", eventDate: "2026-12-30T23:25:00Z", slug: "turquia-autobus-turistico-erzurum-tortum-barranco-23-muertos-viaje-ano-nuevo-georgia", kind: "breve",
    title: "Cae a un barranco un autobús turístico en Turquía: 23 muertos",
    subtitle: "El grupo viajaba de Diyarbakir a Georgia. El gobernador de Erzurum apunta a la conducción con nieve y hielo como posible causa.",
    category: "ultima-hora", regions: ["medio-oriente", "europa"], countries: ["TUR", "GEO"], tags: ["Turquía", "Erzurum", "accidente", "autobús", "Georgia", "Año Nuevo"],
    summary: [
      "El accidente ocurrió la madrugada del jueves cerca de Tortum, en el este del país.",
      "Hay 25 o 26 heridos, según la fuente.",
      "El autobús iba en una caravana de siete.",
    ],
    body: `[HECHO] Un autobús turístico cayó a un barranco en la provincia de Erzurum, en el este de Turquía, y murieron 23 personas, según ABC News, The National y Milliyet.

[HECHO] El accidente ocurrió cerca de las 2:25 de la madrugada del jueves, hora local, en la zona de Tortum, según Haberler y ABC News. Eran alrededor de las 17:25 del miércoles en el centro de México.

[EN DESARROLLO] El número de heridos varía: 26 según ABC News y Haberler; 25 según Memurlar.

## El viaje

[HECHO] El vehículo salió de Diyarbakir con destino a Tiflis, la capital de Georgia. Formaba parte de una caravana de siete autobuses, según The National y Haberler.

[HECHO] Veinte personas murieron en el lugar y tres en hospitales, según el gobernador, citado por The National y Milliyet.

## La posible causa

[DECLARACIÓN: gobernador de Erzurum] La autoridad sugirió que la conducción no fue adecuada para el estado del camino y el clima, según ABC News y The National.

[EN DESARROLLO] Es una primera hipótesis. La investigación está abierta y varios fiscales fueron asignados al caso, según Haberler.

## Qué significa

[ANÁLISIS] Reúne tres riesgos conocidos: carretera de montaña, hielo y viaje nocturno. En temporada alta también pesa la presión por cumplir horarios. Los peritajes deberán revisar la velocidad, el estado de las llantas y el descanso del conductor.

[ANÁLISIS] Es una advertencia útil para estas fechas. Si contrata un viaje por carretera de montaña, pregunte si llevan dos conductores y si es posible hacer de día el tramo más difícil.

## Qué sigue

[ANÁLISIS] Se espera la identificación de las víctimas y saber si había extranjeros a bordo. Las autoridades no lo habían informado en los reportes consultados.`,
    context: "Muchos viajeros turcos cruzan por tierra a Georgia para celebrar el Año Nuevo.",
    whyItMatters: "Es uno de los accidentes carreteros más graves de la temporada de fiestas.",
    consequences: "Puede llevar a más controles a los viajes turísticos nocturnos en zonas con nieve.",
    mexicoImpact: "Sin efecto directo. No hay reportes de mexicanos entre las víctimas en las fuentes consultadas.",
    mapEvent: { lat: 40.2980, lng: 41.5520, kind: "evento", label: "Tortum, provincia de Erzurum (ubicación aproximada)" },
    sources: [
      src("ABC News — Bus crash on highway in Turkey kills 23 people, injures 26", "https://abcnews.com/International/wireStory/bus-crash-highway-eastern-turkey-kills-23-people-139277022"),
      src("The National — Tour bus accident kills 23 and injures dozens in Turkey", "https://www.thenationalnews.com/news/mena/2026/12/31/turkey-crash-23-killed-and-dozens-injured-as-tour-bus-plunges-off-a-cliff/"),
      src("Milliyet — Yolcu otobüsü şarampole devrildi: 23 ölü", "https://www.milliyet.com.tr/gundem/live-son-dakika-yolcu-otobusu-sarampole-devrildi-olu-ve-yaralilar-var-7835223"),
      src("Haberler — Erzurum Tortum'da otobüs kazasında 23 kişi öldü, 26 yaralı", "https://www.haberler.com/3-sayfa/erzurum-tortum-da-otobus-kazasinda-23-kisi-oldu-26-20577504-haberi/"),
      src("Memurlar — Erzurum'da tur otobüsü uçuruma yuvarlandı: 23 ölü, 25 yaralı", "https://www.memurlar.net/haber/1188967/turkiye-gune-faciayla-uyandi-tur-otobusu-ucuruma-yuvarlandi.html"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-31T19:56:00Z", eventDate: "2026-12-31T11:00:00Z", updatedAt: "2027-01-01T12:55:00Z", slug: "jarkov-dron-mata-menor-tregua-ano-nuevo-putin-juntos-venceremos-31-diciembre", kind: "noticia", featured: true,
    title: "Un dron mata a un menor en Járkov en plena tregua; Putin promete la victoria en su mensaje de Año Nuevo",
    subtitle: "El alcalde culpa a Rusia por el ataque a un auto familiar. La pausa se sostiene en general, pero cada lado acusa al otro de miles de violaciones.",
    category: "rusia-ucrania", regions: ["rusia-ucrania", "europa"], countries: ["UKR", "RUS"], tags: ["Járkov", "tregua de Año Nuevo", "Putin", "Ucrania", "Rusia", "drones", "Terekhov"],
    summary: [
      "El padre, que conducía, y otro de sus hijos resultaron heridos.",
      "Las dos partes se acusan de miles de violaciones de la tregua.",
      "Putin elogió a sus tropas y no habló de negociaciones, según los reportes.",
    ],
    body: `[HECHO] Un dron alcanzó un automóvil particular en Járkov, en el noreste de Ucrania, este jueves 31 de diciembre. Murió un menor de edad, según The Kyiv Independent, Kyiv Post y RBC-Ukraine. La tregua de Año Nuevo llevaba menos de un día en vigor.

[DECLARACIÓN: Ihor Terekhov] El alcalde de la ciudad atribuyó el ataque a Rusia. Informó que también resultaron heridos el padre, que conducía, y otro de sus hijos, según The Kyiv Independent y Ukranews.

[EN DESARROLLO] Al principio se dijo que el muerto era el conductor, y el alcalde lo corrigió después. No encontramos una respuesta de Moscú sobre este caso, y los reportes tampoco coinciden en la edad de la víctima.

## ¿Sigue en pie la tregua?

[HECHO] En general, sí. CNN y Kyiv Post reportaron que la pausa se mantenía el jueves, a pesar de las acusaciones de los dos lados.

[DECLARACIÓN: Estado Mayor de Ucrania] Actualización del 1 de enero: seis civiles han muerto y 15 resultaron heridos desde que empezó la pausa, con 5,726 violaciones rusas, según Interfax-Ukraine y CBS News. Moscú elevó su cuenta a más de 4,000, según CBS News y Archyde. Las cifras siguientes son las del jueves.

[DECLARACIÓN: Ejército de Ucrania] Kiev contabilizaba 674 violaciones rusas, según CNN y Pollar.

[DECLARACIÓN: Ministerio de Defensa de Rusia] Moscú acusa a Ucrania de más de 420 y afirma que respeta el acuerdo, según France 24 y CNN.

[ANÁLISIS] Son conteos de las partes en guerra y nadie independiente los ha verificado. No sirven para saber quién incumple más.

## El mensaje de Putin

[DECLARACIÓN: Vladímir Putin] «Sabemos que juntos venceremos», dijo el presidente ruso en su mensaje de Año Nuevo, según Meduza y Fox News. Llamó héroes a quienes combaten en Ucrania.

[HECHO] El discurso no mencionó la tregua ni las negociaciones, según Clash Report y Fox News.

## El mensaje de Zelenski

[DECLARACIÓN: Volodímir Zelenski] Actualización de la noche: en su propio mensaje de Año Nuevo, el presidente ucraniano dijo que su país quiere la paz, pero que debe ser más fuerte para conseguirla, por la diplomacia o por la fuerza, según Ukrainska Pravda y United24 Media.

## Qué significa

[ANÁLISIS] El miércoles, el Kremlin hablaba de otra ronda de diálogo en Abu Dabi. Un día después, Putin habló a su país de ganar, no de negociar. Un mensaje interno no cierra la puerta a un acuerdo, pero tampoco prepara a la población para hacer concesiones.

[ANÁLISIS] Para la gente de Járkov, muy cerca de la frontera rusa, una tregua «que se sostiene» no equivale a estar a salvo.

## Qué sigue

[HECHO] La pausa termina el viernes 1 de enero a las 15:01, hora del centro de México. Hay otra prevista del 6 al 8 de enero, por la Navidad ortodoxa.

[ANÁLISIS] Las primeras horas después del viernes serán la prueba. Tras la tregua de Navidad, los ataques con misiles volvieron muy pronto.`,
    context: "Es la segunda de tres treguas de 48 horas acordadas con mediación de Estados Unidos. La primera fue del 24 al 26 de diciembre.",
    whyItMatters: "Una muerte civil pone a prueba el acuerdo justo cuando se habla de retomar las conversaciones.",
    consequences: "Puede endurecer la posición de Kiev y restar credibilidad a la pausa de la Navidad ortodoxa.",
    mexicoImpact: "Sin efecto directo. Un acuerdo real ayudaría a bajar los precios de energía, granos y fertilizantes que México importa.",
    mapEvent: { lat: 49.9935, lng: 36.2304, kind: "conflicto", label: "Járkov, Ucrania" },
    sources: [
      src("Interfax-Ukraine — Russia violates New Year ceasefire 5,726 times, six civilians killed", "https://en.interfax.com.ua/news/general/1260735.html"),
      src("CBS News — Ukraine accuses Russia of killing 6 people during New Year truce", "https://cbsnews.com/news/ukraine-russia-war-new-year-ceasefire-violations-deaths"),
      src("Archyde — Ukraine Says Russian Ceasefire Violations Kill Six People", "https://www.archyde.com/ukraine-russian-ceasefire-violations-kill-six-people/"),
      src("Ukrainska Pravda — Zelenskyy delivers New Year address to Ukrainians", "https://www.pravda.com.ua/eng/news/2027/01/01/8070305/"),
      src("United24 Media — Peace «Through Diplomacy» or «Through Strength»: Zelenskyy's New Year's Address", "https://united24media.com/life-in-ukraine/peace-through-diplomacy-or-through-strength-zelenskyys-new-years-address-25737"),
      src("The Kyiv Independent — Child killed, 2 other people injured in Kharkiv as Russia violates New Year's ceasefire", "https://kyivindependent.com/child-killed-2-other-people-injured-in-kharkiv-as-russia-violates-new-years-ceasefire/"),
      src("Kyiv Post — Child Killed as Russia Violates New Year Truce in Kharkiv", "https://www.kyivpost.com/post/94297"),
      src("RBC-Ukraine — Russia breaks New Year's ceasefire, kills child in drone strike on Kharkiv", "https://newsukraine.rbc.ua/news/russia-breaks-new-year-s-ceasefire-kills-1798722922.html"),
      src("Ukranews — Russian military strikes Kharkiv despite ceasefire", "https://ukranews.com/en/news/1197320-the-russian-military-struck-kharkiv-despite-the-ceasefire-a-child-was-killed-and-there-are-other"),
      src("CNN — Russia-Ukraine New Year ceasefire largely holding despite accusations of violations", "https://www.cnn.com/2026/12/30/europe/russia-strikes-ukraine-power-new-year-ceasefire-intl-hnk"),
      src("Kyiv Post — Russia-Ukraine New Year Truce Appears to Hold", "https://www.kyivpost.com/post/94303"),
      src("Pollar — Ukraine reports 674 Russian violations of New Year truce", "https://pollar.news/en/event/ukraine-reports-674-truce-violations"),
      src("France 24 — Live: Ukraine says Russia struck Kharkiv during New Year ceasefire, killing child", "https://www.france24.com/en/europe/20261231-live-new-year-s-ceasefire-between-ukraine-and-russia-begins-as-us-monitors"),
      src("Meduza — Putin's 2027 New Year's address hails troops as «heroes»", "https://meduza.io/en/news/2026/12/31/putin-tells-russian-troops-together-we-will-win-in-new-year-s-address"),
      src("Fox News — Putin vows victory in Ukraine New Year's address as ceasefire takes effect", "https://www.foxnews.com/world/putin-rallies-troops-sons-daughters-fatherland-vows-victory-defiant-new-years-address"),
      src("Clash Report — Putin New Year Address 2027: War Support Praised, No Truce Mentioned", "https://clashreport.com/world/articles/putin-thanks-russians-for-nationwide-support-of-war-in-2027-address-wxge6oez2wk"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-31T19:56:00Z", eventDate: "2026-12-30T12:00:00Z", slug: "ingresos-publicos-caen-0-5-por-ciento-enero-noviembre-2026-hacienda-isr-iva-petroleo-deuda-52-8-pib", kind: "noticia", featured: true,
    title: "Los ingresos públicos de México caen 0.5% hasta noviembre; el IVA sube 15.2% y el ISR baja",
    subtitle: "Hacienda destaca un déficit menor al programado. Los ingresos petroleros retroceden 8.6% en el acumulado.",
    category: "economia", regions: ["mexico"], countries: ["MEX"], tags: ["Hacienda", "finanzas públicas", "ISR", "IVA", "Pemex", "deuda pública", "déficit"],
    summary: [
      "El sector público ingresó 7.72 billones de pesos entre enero y noviembre.",
      "El déficit fue 282 mil millones de pesos menor al previsto.",
      "La medida más amplia de la deuda equivale a 52.8% del PIB.",
    ],
    body: `[HECHO] Los ingresos del sector público sumaron 7.72 billones de pesos entre enero y noviembre de 2026, una caída de 0.5% descontada la inflación, según el informe de Hacienda que citan Infobae, Informador y AMLAC.

[ANÁLISIS] Todas las cifras de esta nota salen de Hacienda. Los medios citados las reportan por separado, pero el origen es el mismo informe oficial.

## Qué subió y qué bajó

[HECHO] El IVA, que se paga al consumir, creció 15.2% real. El ISR, que grava sueldos y ganancias, bajó 4.3%, según El Universal e Informador.

[HECHO] Los ingresos petroleros cayeron 8.6%, a poco más de un billón de pesos, según Milenio y El Universal.

[HECHO] Esa caída tiene una explicación parcial. En 2025 el gobierno dio a Pemex un apoyo extraordinario que elevó la base de comparación, según Milenio y El Universal. Solo en noviembre, los ingresos petroleros subieron 93.8% frente al mismo mes de 2025.

## El déficit y la deuda

[HECHO] El déficit presupuestario fue 282 mil millones de pesos menor al programado, según Infobae y Cadena Política.

[HECHO] La deuda pública, en su medida más amplia, llegó a 52.8% del PIB al cierre de noviembre, según El Universal y Cadena Política.

## Qué significa

[ANÁLISIS] Hay dos lecturas, y las dos son ciertas. El gobierno gastó más de lo que ingresó, pero la diferencia fue menor a la que había planeado. Eso no quiere decir que haya más dinero: los ingresos bajaron.

[ANÁLISIS] El cambio de fondo está en la composición. La recaudación se apoya más en el consumo y menos en las ganancias. Si las familias compran menos en 2027, el IVA difícilmente crecerá otra vez a ese ritmo.

[ANÁLISIS] Para el contribuyente no cambia nada hoy. Este informe no crea impuestos. Los ajustes que entran en vigor el 1 de enero están en la nota que publicamos el miércoles.

## Qué sigue

[ANÁLISIS] Falta el dato de diciembre para conocer el balance del año. Conviene seguir tres cosas: si el ISR se recupera, cuánto apoyo necesita Pemex y si la deuda se estabiliza como proporción de la economía.`,
    context: "Hasta octubre la caída acumulada de los ingresos era de 1.7%, así que noviembre mejoró el resultado.",
    whyItMatters: "De estos ingresos dependen los programas sociales, la salud, la inversión y el pago de la deuda.",
    consequences: "Si los ingresos siguen débiles, el gobierno tendrá que elegir entre recortar gasto, endeudarse más o recaudar mejor.",
    mexicoImpact: "Define el margen con el que el país arranca 2027, el año en que comienza a operar el Servicio Universal de Salud.",
    heroImage: photo("zocalo", "Zócalo de la Ciudad de México y Palacio Nacional. Foto de archivo."),
    sources: [
      src("Infobae México — Hacienda informa avances en recaudación y gasto público en 2026", "https://www.infobae.com/mexico/2026/12/30/hacienda-reporta-mejores-resultados-en-las-finanzas-publicas-deficit-queda-282-mil-mdp-por-debajo-de-lo-programado/"),
      src("Informador — Ingresos públicos de México caen 0.5% en 2026: Hacienda", "https://www.informador.mx/economia/ingresos-publicos-de-mexico-caen-05-en-2026-hacienda-20261230-0094.html"),
      src("El Universal — Ingresos públicos caen 0.5%; desplome del ISR y petróleo presiona las finanzas públicas", "https://www.eluniversal.com.mx/cartera/ingresos-publicos-caen-05-desplome-del-isr-y-petroleo-presiona-las-finanzas-publicas-hacienda/"),
      src("Milenio — Hacienda: gobierno obtiene 8.6 por ciento menos recursos por petróleo en 2026", "https://www.milenio.com/negocios/hacienda-gobierno-obtiene-8-6-por-ciento-recursos-petroleo-2026"),
      src("Cadena Política — Finanzas públicas y deuda pública a noviembre de 2026", "https://cadenapolitica.com/2026/12/30/finanzas-publicas-y-deuda-publica-a-noviembre-de-2026/"),
      src("AMLAC — Ingresos públicos suman 7.72 bdp en 2026", "https://www.amlac.org.mx/31122026/ingresos-publicos-suman-7-72-bdp-en-2026/"),
      src("Amexi — Ingresos públicos bajan 1.7% de enero a octubre, su primera caída desde 2020", "https://amexi.com.mx/economia-y-negocios/ingresos-presupuestarios-caen-octubre-2026-primera-baja-desde-2020/"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2026-12-31T19:56:00Z", updatedAt: "2027-01-01T01:55:00Z", slug: "peso-mexicano-termina-2026-perdida-anual-dolar-20-pesos-tasas-fed-banxico-pronosticos-2027", kind: "analisis",
    title: "El peso termina 2026 con una pérdida de alrededor de 10% y el dólar en torno a 20 pesos",
    subtitle: "Los cálculos van de 9.5% a 11.8%, según la fecha y el método. La diferencia de tasas con Estados Unidos aparece como causa principal.",
    category: "trading", regions: ["mexico", "estados-unidos-canada"], countries: ["MEX", "USA"], tags: ["peso", "dólar", "tipo de cambio", "Banxico", "Reserva Federal", "remesas"],
    summary: [
      "El año anterior el peso había ganado terreno frente al dólar.",
      "El dólar terminó más caro de lo que preveían las encuestas de analistas.",
      "Para 2027, la encuesta de Citi apunta a 19.50 pesos.",
    ],
    body: `[HECHO] El peso mexicano llega al final de 2026 con el dólar en torno a 20 pesos, según La Jornada, UnoTV y Diario de Yucatán. A finales de 2025 costaba alrededor de 18.

[HECHO] La pérdida anual ronda 10%, pero los medios no dan la misma cifra. Monex, citada por Bloomberg Línea, calculó 9.5% hasta el 29 de diciembre. La Jornada publicó 11.2% y Heraldo Binario, 11.8%.

[HECHO] Actualización del cierre: el dólar terminó el año en torno a 20 pesos, según Milenio y UnoTV. Milenio, con datos de Banxico, calcula una depreciación de 11.31%, dentro del rango que ya reportaban otros medios.

[ANÁLISIS] No es necesariamente un error. Cambia el resultado según el día de corte, el tipo de cotización y si se mide cuánto subió el dólar o cuánto bajó el peso. Por eso no damos una cifra única.

## Por qué se debilitó

[HECHO] La causa más citada son las tasas de interés: suben en Estados Unidos y bajaron en México durante el año. La Jornada la coloca por encima de la incertidumbre del T-MEC.

[ANÁLISIS] Funciona así: muchos inversionistas compran pesos porque aquí las tasas pagan más. Cuando esa ventaja se reduce, algunos se van y el peso pierde demanda.

[HECHO] También influyó la búsqueda de refugio, según Bloomberg Línea. Debate agrega la renegociación del T-MEC y los aranceles.

## Los pronósticos fallaron

[HECHO] La encuesta de Citi de mediados de diciembre esperaba un cierre de 19.71 pesos, según Bloomberg Línea. El dólar terminó por arriba. En abril, los analistas consultados por El Financiero esperaban 18.10.

[EN DESARROLLO] Para el cierre de 2027, Citi reporta una mediana de 19.50 pesos, según Bloomberg Línea. Son estimaciones, no certezas, y este año muestra cuánto pueden equivocarse.

## Qué significa para usted

[ANÁLISIS] Un dólar más caro ayuda a quien recibe remesas o exporta. Perjudica a quien compra productos importados, viaja o debe en dólares.

[ANÁLISIS] El efecto en los precios no es inmediato. Las empresas suelen absorber una parte y trasladar el resto poco a poco.

## Qué sigue

[ANÁLISIS] En las próximas semanas pesarán las decisiones de la Reserva Federal y de Banxico, la revisión del T-MEC y lo que ocurra con Irán.

${INVEST}`,
    context: "En 2025 el peso había tenido uno de sus mejores años en décadas, según reportes de entonces.",
    whyItMatters: "El tipo de cambio influye en la inflación, las remesas, la deuda y el costo de lo que México importa.",
    consequences: "Si el dólar se mantiene en este nivel, Banxico tendrá menos espacio para bajar su tasa.",
    mexicoImpact: "Encarece combustibles, granos y tecnología importados, y eleva en pesos el valor de las remesas.",
    heroImage: photo("banxico", "Edificio del Banco de México en el Centro Histórico de la Ciudad de México. Foto de archivo."),
    sources: [
      src("Milenio — Cierre del dólar y cotización del peso, 31 de diciembre de 2026", "https://www.milenio.com/negocios/cierre-del-dolar-cotizacion-peso-mexicano-hoy-31-diciembre-2026"),
      src("La Jornada — Cayó el peso 11.2% en 2026", "https://www.jornada.com.mx/2026/12/31/economia/012n1eco?partner=rss"),
      src("Bloomberg Línea — ¿Cuánto perdió el peso mexicano frente al dólar en 2026?", "https://www.bloomberglinea.com/latinoamerica/mexico/cuanto-perdio-el-peso-mexicano-frente-al-dolar-en-2026-asi-llega-al-cierre-del-ano-el-tipo-de-cambio/"),
      src("Heraldo Binario — Tipo de cambio: así cierra el peso frente al dólar este 2026", "https://www.heraldobinario.com.mx/tendencias/2026/12/31/tipo-de-cambio-asi-cierra-el-peso-frente-al-dolar-este-2026-44843.html"),
      src("Debate — Peso mexicano cierra el año con pérdidas superiores al 10%", "https://www.debate.com.mx/economia/precio-dolar-hoy-31-de-diciembre-en-mexico-peso-mexicano-cierra-el-ano-con-perdidas-superiores-al-10-20261231-0073.html"),
      src("UnoTV — Precio del dólar hoy 31 de diciembre: se ubica en 20.00 pesos", "https://www.unotv.com/dolar-hoy/dolar-cierra-2026-cotizando-en-20-00-pesos-por-unidad/"),
      src("Diario de Yucatán — El peso mexicano cierra el año por encima de las 20 unidades", "https://www.yucatan.com.mx/economia-2/2026/12/31/el-dolar-supera-los-20-pesos-al-concluir-el-ano-2026.html"),
      src("Bloomberg Línea — Pronóstico del dólar en México para 2027", "https://www.bloomberglinea.com/latinoamerica/mexico/pronostico-del-dolar-en-mexico-para-2027-cuanto-preven-los-analistas-y-que-presiona-al-peso/"),
      src("El Financiero — Analistas esperan que tipo de cambio cierre en 18.10 unidades en 2026", "https://www.elfinanciero.com.mx/economia/2026/04/21/peso-fortachon-este-ano-analistas-esperan-que-tipo-de-cambio-cierre-en-1810-unidades-en-2026/"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-31T19:56:00Z", eventDate: "2026-12-30T12:00:00Z", slug: "victimas-violencia-sexual-genero-declarar-sin-contacto-agresor-reforma-codigo-procedimientos-penales-dof", kind: "noticia",
    title: "Víctimas de violencia sexual podrán declarar sin ver a su agresor: qué cambia y desde cuándo",
    subtitle: "La reforma al Código Nacional de Procedimientos Penales se publicó el 30 de diciembre y entra en vigor 90 días después.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["violencia de género", "violencia sexual", "justicia", "CNPP", "Diario Oficial", "víctimas"],
    summary: [
      "La ley reconoce el derecho a declarar sin contacto físico, visual o directo innecesario con el imputado.",
      "Se podrán usar videollamadas y mamparas.",
      "Fiscalías y juzgados tienen hasta marzo para prepararse.",
    ],
    body: `[HECHO] Las víctimas de violencia sexual y de género podrán participar y declarar en un proceso penal sin contacto físico, visual o directo innecesario con la persona acusada, según Infobae, UnoTV y La Silla Rota.

[HECHO] El cambio está en una reforma al Código Nacional de Procedimientos Penales que se publicó en el Diario Oficial de la Federación el miércoles 30 de diciembre.

## Qué cambia

[HECHO] Se agrega ese derecho al artículo 109, que enumera los derechos de las víctimas, según UnoTV y La Silla Rota.

[HECHO] Para cumplirlo se podrán usar herramientas como videollamadas o mamparas que separen a las personas, según Infobae y UnoTV.

[HECHO] La reforma también amplía los casos en que un testimonio se recibe con medidas especiales. Antes incluía a menores y a víctimas de violación o secuestro. Ahora suma el abuso, la violencia sexual y la violencia de género.

[EN DESARROLLO] Los medios no coinciden en el número de artículos modificados: unos dicen siete y otros, ocho.

## Desde cuándo aplica

[HECHO] Entra en vigor 90 días naturales después de su publicación, según La Silla Rota y Maya Comunicación. Eso lleva a finales de marzo de 2027. Mientras tanto, fiscalías y juzgados deben adaptar espacios y capacitar a su personal.

## Qué significa

[ANÁLISIS] Declarar frente al agresor puede intimidar y obligar a revivir lo ocurrido. Algunas víctimas abandonan el proceso por eso. La reforma busca que denunciar no sea otro castigo.

[ANÁLISIS] La persona acusada conserva su derecho a defenderse y a que su abogado haga preguntas. El reto para los jueces será proteger a una parte sin quitarle garantías a la otra.

[ANÁLISIS] El punto débil puede ser el dinero. Hacen falta salas, cámaras, buena conexión y personal capacitado. Un juzgado sin equipo tendrá problemas para cumplir.

## Si necesita ayuda

[ANÁLISIS] No hay que esperar a marzo para denunciar ni para pedir medidas de protección. En una emergencia, llame al 911.

## Qué sigue

[ANÁLISIS] Habrá que ver qué estados llegan preparados a marzo y si los jueces aplican la medida de la misma forma en todo el país.`,
    context: "La Cámara de Diputados aprobó la reforma el 10 de diciembre de 2026, según reportes de ese día.",
    whyItMatters: "El miedo a encontrarse con el agresor es una barrera para denunciar y para sostener un juicio.",
    consequences: "Puede ayudar a que más casos lleguen a sentencia, siempre que los juzgados tengan los medios para aplicarla.",
    mexicoImpact: "Se aplica en todo el país, porque el código rige los procesos penales federales y estatales.",
    sources: [
      src("Infobae México — Gobierno publica nueva regla para que víctimas de violencia sexual declaren contra su presunto agresor", "https://www.infobae.com/mexico/2026/12/30/gobierno-de-mexico-publica-nueva-regla-para-que-victimas-de-violencia-sexual-declaren-contra-su-presunto-agresor/"),
      src("UnoTV — Víctimas de violencia sexual y de género podrán declarar sin contacto con su agresor; reforman CNPP", "https://www.unotv.com/nacional/victimas-violencia-sexual-declarar-sin-tener-contacto-agresor-reforma-cnpp/"),
      src("La Silla Rota — Reforman código para evitar que víctimas de violencia sexual declaren frente a agresores", "https://lasillarota.com/nacion/2026/12/30/reforman-codigo-para-evitar-que-victimas-de-violencia-sexual-declaren-543701.html"),
      src("Debate — Publican decreto que prohíbe el contacto directo entre víctimas de violencia de género e imputados", "https://www.debate.com.mx/mexico/publican-decreto-que-prohibe-el-contacto-directo-entre-victimas-de-violencia-de-genero-e-imputados-20261230-0099.html"),
      src("Maya Comunicación — Víctimas de violencia sexual declararán sin contacto con el imputado desde marzo", "https://mayacomunicacion.com.mx/victimas-de-violencia-sexual-declararan-sin-contacto-con-el-imputado-desde-marzo/"),
      src("Infobae México — Diputados aprueban reforma para que víctimas de abuso sexual declaren sin contacto con sus presuntos agresores", "https://www.infobae.com/mexico/2026/12/10/diputados-aprueban-reforma-para-que-victimas-de-abuso-sexual-declaren-sin-tener-contacto-con-sus-presuntos-agresores/"),
    ],
    authorName: DESK, authorRole: "México",
  },
  {
    at: "2026-12-31T19:56:00Z", eventDate: "2026-12-30T18:00:00Z", slug: "camara-representantes-votara-5-enero-resolucion-frenar-trump-cuba-meeks-jeffries-veto", kind: "noticia",
    title: "La Cámara baja de EE. UU. prevé votar el 5 de enero una resolución para frenar a Trump en Cuba",
    subtitle: "Los demócratas tendrán la mayoría desde el 3 de enero. El propio impulsor de la medida espera un veto.",
    category: "geopolitica", regions: ["estados-unidos-canada", "america-latina"], countries: ["USA", "CUB"], tags: ["Cuba", "Congreso", "Trump", "poderes de guerra", "Gregory Meeks", "Hakeem Jeffries"],
    summary: [
      "La medida prohibiría hostilidades contra Cuba sin permiso del Congreso.",
      "Para superar un veto se necesitan dos tercios en las dos cámaras.",
      "También se prepara una votación sobre Irán.",
    ],
    body: `[HECHO] Los demócratas planean votar el martes 5 de enero una resolución para limitar las acciones militares de Donald Trump contra Cuba, según HNGN, One America News e Il Sole 24 Ore. Será dos días después de que inicie el nuevo Congreso.

[HECHO] La impulsa Gregory Meeks, el demócrata de mayor rango en temas de política exterior en la Cámara de Representantes. Trabaja con el senador Chris Coons, según los reportes difundidos por Yahoo News y Clash Report.

## Qué dice la propuesta

[HECHO] Prohibiría que las fuerzas estadounidenses participen en hostilidades contra Cuba sin una declaración de guerra o una autorización específica del Congreso.

[DECLARACIÓN: Hakeem Jeffries] El líder demócrata confirmó que su bancada impulsará la resolución la próxima semana, según HNGN y Yahoo News.

## ¿Puede detener a Trump?

[ANÁLISIS] Por sí sola, es difícil. Si las dos cámaras la aprueban, el presidente puede vetarla. Meeks ya cuenta con eso, según los reportes.

[HECHO] Anular un veto exige dos tercios de los votos en cada cámara. Los demócratas necesitarían el apoyo de decenas de representantes republicanos y de varios senadores de ese partido.

[EN DESARROLLO] No está claro si el Senado votará el mismo día. En ese recinto los demócratas también han anunciado una propuesta.

## Qué significa

[ANÁLISIS] El valor inmediato es político. Obliga a cada legislador a decir públicamente si apoya el ataque del 28 de diciembre. También permite al Congreso pedir documentos y testimonios.

[ANÁLISIS] El momento favorece a los críticos. Esta semana, Reuters y CNN publicaron reportes que ponen en duda la amenaza que Trump usó para justificar la operación, como informamos hoy.

## Irán, en la misma semana

[HECHO] Los demócratas preparan otra votación sobre los poderes de guerra en Irán, según ABC News 4 y Yahoo News. Trump dijo este jueves que no ha decidido si reanuda los ataques contra ese país.

## Qué sigue

[ANÁLISIS] Hay tres datos que seguir: cuántos republicanos votan a favor, qué hace el Senado y si la Casa Blanca muestra más pruebas antes del martes.`,
    context: "La Constitución de Estados Unidos reserva al Congreso la facultad de declarar la guerra. Los presidentes suelen ordenar operaciones limitadas sin pedir ese permiso.",
    whyItMatters: "Será la primera gran prueba entre Trump y una Cámara baja controlada por los demócratas.",
    consequences: "Aunque sea vetada, puede elevar el costo político de un segundo ataque a la isla.",
    mexicoImpact: "México condenó el uso de la fuerza en Cuba. Un freno en el Congreso reduciría el riesgo de una escalada y de más migración en la región.",
    mapEvent: { lat: 38.8899, lng: -77.0091, kind: "evento", label: "Capitolio, Washington" },
    sources: [
      src("HNGN — Democrats Set Jan. 5 War Powers Vote on Cuba Strikes", "https://www.hngn.com/articles/274282/20261230/democrats-set-jan-5-war-powers-vote-cuba-strikes.htm"),
      src("One America News — House Dems plan vote to curb Trump's Cuba war powers", "https://www.oann.com/newsroom/house-dems-plan-vote-to-curb-trumps-cuba-war-powers/"),
      src("Il Sole 24 Ore — On 5 January, the US House is set to vote on a resolution to curb Trump's war powers regarding Cuba", "https://en.ilsole24ore.com/art/us-cuba-blitz-latest-news-trump-and-rubios-talks-in-havana-are-going-well-but-well-do-whatever-it-takes-AJo2dZ0C"),
      src("Yahoo News — House Dems target Jan. 5 Cuba war powers vote to rebuke Trump strikes", "https://www.yahoo.com/news/politics/articles/house-dems-target-jan-5-183446636.html"),
      src("Yahoo News — House to vote next week on Cuba war powers resolution limiting Trump", "https://www.yahoo.com/news/politics/articles/house-vote-next-week-cuba-193748657.html"),
      src("Clash Report — House Democrats Plan Tuesday Vote on Cuba War Powers Resolution", "https://clashreport.com/world/articles/house-democrats-plan-tuesday-vote-on-cuba-war-powers-resolution-x34vvci42iq"),
      src("ABC News 4 — Trump weighs striking Iran again as showdown over war powers nears", "https://abcnews4.com/news/nation-world/trump-weighs-striking-iran-again-as-showdown-over-war-powers-nears"),
    ],
    developing: true, authorName: DESK, authorRole: "Geopolítica",
  },
  {
    at: "2026-12-31T19:56:00Z", eventDate: "2026-12-30T12:00:00Z", slug: "homan-cubanos-deportacion-terceros-paises-africa-sudamerica-cuba-suspende-vuelos-corte-suprema", kind: "noticia",
    title: "EE. UU. amenaza con deportar cubanos a África o Sudamérica tras el freno de los vuelos a la isla",
    subtitle: "Tom Homan no dijo a qué países ni cuántas personas. La Corte Suprema aún debe resolver sobre esa política.",
    category: "estados-unidos-canada", regions: ["estados-unidos-canada", "america-latina", "mexico"], countries: ["USA", "CUB", "MEX"], tags: ["migración", "deportaciones", "Cuba", "Tom Homan", "ICE", "Corte Suprema"],
    summary: [
      "Cuba dejó de recibir vuelos de deportación el 28 de diciembre.",
      "La medida afectaría a cubanos con una orden de expulsión.",
      "La suspensión de los vuelos no cancela esas órdenes.",
    ],
    body: `[DECLARACIÓN: Tom Homan] El encargado de la frontera de la Casa Blanca advirtió que los cubanos con orden de deportación podrían ser enviados a países de África o Sudamérica, según The Hill, Latin Times e Infobae.

[HECHO] Lo dijo después de que Cuba suspendiera los vuelos de deportación desde Estados Unidos. La isla tomó esa decisión el 28 de diciembre, el mismo día en que rompió relaciones por el ataque estadounidense, como informamos.

## Lo que no se sabe

[EN DESARROLLO] Homan no precisó qué países recibirían a los cubanos, cuántas personas serían ni cuándo comenzarían los nuevos traslados, según The Hill y Latin Times.

[DECLARACIÓN: Tom Homan] Sí aseguró que su gobierno tiene aviones que salen cada semana hacia varios continentes, según Latin Times e Infobae.

## A quién afecta

[HECHO] El riesgo recae sobre quienes ya tienen una orden de expulsión, según NBC News y Latin Times.

[HECHO] La suspensión de los vuelos no anula esas órdenes, según UnoTV e Infobae. Cambia el destino posible, no la situación legal de la persona.

## Qué dicen los tribunales

[HECHO] La Corte Suprema de Estados Unidos revisa un caso sobre las deportaciones a terceros países y todavía no decide, según The Hill e Infobae.

## Qué significa

[ANÁLISIS] Un país no puede deportar a alguien a un lugar que se niega a recibirlo. Por eso Washington busca otros destinos. Para la persona enviada, eso puede significar llegar a un país donde no tiene familia, idioma ni permiso para trabajar.

[ANÁLISIS] El anuncio también es un mensaje para La Habana: cerrar la puerta a los vuelos no detendrá las expulsiones.

## México

[ANÁLISIS] En las declaraciones consultadas, Homan no mencionó a México. Aun así, el país ha recibido antes a cubanos expulsados de Estados Unidos, y un aumento pondría más presión sobre albergues y trámites de asilo.

## Si es su caso

[ANÁLISIS] Una persona cubana con orden de expulsión debería hablar cuanto antes con un abogado de migración o una organización acreditada. No firme documentos que no entienda y desconfíe de quien prometa soluciones rápidas.

## Qué sigue

[ANÁLISIS] Lo decisivo será el fallo de la Corte Suprema y si algún gobierno acepta públicamente recibir a cubanos.`,
    context: "Estados Unidos ya ha enviado migrantes a países distintos del suyo. Cuba aceptaba vuelos de deportación de forma periódica hasta esta semana.",
    whyItMatters: "Deja en la incertidumbre a cubanos que viven en Estados Unidos con una orden de expulsión.",
    consequences: "Puede traer nuevas demandas y negociaciones con terceros países.",
    mexicoImpact: "México podría enfrentar más solicitudes de asilo si aumentan los traslados o si más cubanos evitan entrar a Estados Unidos.",
    sources: [
      src("The Hill — Homan threatens to use third-country deportations for illegal Cuban immigrants after US strikes", "https://thehill.com/homenews/6308504-homan-third-country-cuban-deportations/"),
      src("Latin Times — Homan warns Cubans facing deportation could be sent to Africa or South America", "https://www.latintimes.com/homan-cubans-removal-orders-africa-south-america-603729"),
      src("Infobae — Estados Unidos deportará a cubanos a África o Sudamérica si Cuba no los acepta", "https://www.infobae.com/estados-unidos/2026/12/31/eeuu-mantendra-las-deportaciones-de-cubanos-a-terceros-paises-pese-a-la-suspension-de-los-vuelos-de-repatriacion-a-la-isla/"),
      src("NBC News — Cubans in U.S. fear third-country deportations now that Cuba is not accepting migrant flights", "https://www.nbcnews.com/news/us-news/cubans-us-fear-third-country-deportations-now-cuba-not-accepting-migra-rcna617051"),
      src("UnoTV — Cuba suspende los vuelos de deportación y abre dudas para miles de inmigrantes", "https://www.unotv.com/us/inmigracion-us/cuba-suspende-los-vuelos-de-deportacion-y-abre-dudas-para-miles-de-inmigrantes/"),
      src("El Heraldo USA — US to deport Cuban migrants to third countries after break with Havana", "https://www.heraldousa.com/usnews/2026/12/30/us-to-deport-cuban-migrants-to-third-countries-after-break-with-havana-108599.html"),
    ],
    developing: true, authorName: DESK, authorRole: "Migración",
  },
  {
    at: "2026-12-31T19:56:00Z", slug: "xi-jinping-mensaje-ano-nuevo-2027-taiwan-tono-mas-suave-economia-148-billones-yuanes-congreso", kind: "noticia",
    title: "Xi Jinping modera el tono sobre Taiwán en su mensaje de Año Nuevo, pero mantiene la meta de reunificación",
    subtitle: "El líder chino presume economía e inteligencia artificial, y prepara al país para el congreso del Partido Comunista de 2027.",
    category: "china-asia-pacifico", regions: ["china-asia-pacifico"], countries: ["CHN", "TWN"], tags: ["China", "Xi Jinping", "Taiwán", "PIB", "inteligencia artificial", "Partido Comunista"],
    summary: [
      "El año pasado dijo que la reunificación era imparable; ahora no usó esa palabra.",
      "China calcula un PIB de alrededor de 148 billones de yuanes en 2026.",
      "El 21.º Congreso del partido será en la segunda mitad de 2027.",
    ],
    body: `[HECHO] El presidente de China, Xi Jinping, pidió que más personas de Taiwán participen en el desarrollo pacífico entre los dos lados y en la reunificación. Lo dijo este jueves en su mensaje de Año Nuevo, según South China Morning Post, Anewz y Houston Chronicle.

## Qué cambió en el tono

[HECHO] Hace un año, Xi afirmó que la reunificación era imparable. Esa palabra no aparece en el discurso de hoy, según South China Morning Post y Anewz.

[HECHO] El objetivo de Beijing no cambió. No dio plazos ni detalles, según Houston Chronicle.

[ANÁLISIS] Un tono más suave no equivale a una nueva política. China considera a Taiwán parte de su territorio y no ha renunciado al uso de la fuerza. La isla se gobierna sola, con elecciones propias.

## La economía

[DECLARACIÓN: Xi Jinping] El PIB de China llegará a unos 148 billones de yuanes en 2026, según South China Morning Post y Seoul Economic Daily. Son cerca de 22 billones de dólares, y es una proyección oficial, no un dato final.

[HECHO] También destacó los avances en inteligencia artificial, con centros de cómputo de fabricación china, según SBS y Seoul Economic Daily.

[ANÁLISIS] El énfasis en tecnología propia tiene un motivo: Estados Unidos limita la venta de chips avanzados a China. Xi quiere mostrar que el país puede avanzar sin ellos.

## Un año clave para el partido

[HECHO] El Partido Comunista celebrará su 21.º Congreso Nacional en la segunda mitad de 2027, según South China Morning Post y Houston Chronicle. Ahí se definen las prioridades y los dirigentes de los siguientes años.

[ANÁLISIS] En un año así, el gobierno suele buscar estabilidad. Eso puede explicar parte del tono: menos confrontación afuera y más atención a la economía.

## Qué significa

[ANÁLISIS] Hay que mirar los hechos, no solo las palabras. La señal más clara será si aumentan o disminuyen los ejercicios militares alrededor de la isla.

## Qué sigue

[ANÁLISIS] En las próximas semanas China publicará el dato oficial de crecimiento de 2026. En marzo se reúne su legislatura. También importa cómo responda el gobierno de Taiwán.`,
    context: "El mensaje de fin de año es uno de los discursos más vistos de Xi. Sirve para resumir lo logrado y marcar prioridades.",
    whyItMatters: "Taiwán produce la mayoría de los chips más avanzados del mundo. Un conflicto afectaría a casi todas las industrias.",
    consequences: "Podría abrir un periodo de menor tensión, aunque no resuelve la disputa de fondo.",
    mexicoImpact: "La industria electrónica y automotriz de México depende de componentes asiáticos. La estabilidad en la zona protege su abasto.",
    mapEvent: { lat: 39.9042, lng: 116.4074, kind: "evento", label: "Beijing, China" },
    sources: [
      src("South China Morning Post — In New Year's speech, Xi focuses China on key Communist Party congress", "https://www.scmp.com/news/china/politics/article/3379986/new-years-speech-xi-focuses-china-key-communist-party-congress"),
      src("Anewz — Xi softens tone on Taiwan in 2027 New Year address", "https://anewz.tv/world/world-news/28689/xi-softens-tone-on-taiwan-in-2027-new-year-address/news"),
      src("Houston Chronicle — En mensaje de Año Nuevo, el presidente chino pide a más taiwaneses sumarse a la «reunificación»", "https://www.houstonchronicle.com/news/world/article/en-mensaje-de-a-o-nuevo-el-presidente-chino-22604684.php"),
      src("Seoul Economic Daily — Xi Highlights Economic Resilience, AI in New Year Address", "https://en.sedaily.com/world/2026/12/31/xi-highlights-economic-resilience-ai-in-new-year-address"),
      src("SBS — Xi Jinping Unveils New Year Address, Highlighting Economic Resilience and AI", "https://news.sbs.co.kr/english/article.do?news_id=N1008918938"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2027-01-01T01:55:00Z", eventDate: "2026-12-31T21:00:00Z", slug: "cierre-mercados-31-diciembre-2026-brent-90-sp500-sube-6-por-ciento-oro-pierde-17-plata-bmv-gana-9-72", kind: "noticia", featured: true,
    title: "Así cerró 2026: el petróleo gana 48%, el oro pierde 17% y la Bolsa mexicana supera a Wall Street",
    subtitle: "El Brent saltó 7% en la última sesión y terminó en 90.33 dólares. El S&P 500 ligó cuatro días de bajas.",
    category: "trading", regions: ["mexico", "estados-unidos-canada"], countries: ["MEX", "USA"], tags: ["petróleo", "Brent", "oro", "plata", "S&P 500", "Nasdaq", "BMV", "peso"],
    summary: [
      "El crudo tuvo su mayor alza anual en cinco años.",
      "El oro cerró su peor año desde 2013 y la plata, desde 1981.",
      "La Bolsa Mexicana avanzó 9.72% en pesos.",
    ],
    body: `[HECHO] El Brent cerró el jueves 31 de diciembre en 90.33 dólares por barril, con un alza de 7% en el día, según CNBC y The Circuitry. El WTI, la referencia estadounidense, terminó en 80.87 dólares y subió 5.9%.

[HECHO] El salto llegó tras los reportes de que Donald Trump estudia nuevos ataques contra Irán, según CNBC y UPI.

## Wall Street cierra a la baja

[HECHO] Los tres índices principales cayeron, según AP (vía WTOP) y CNBC:

- S&P 500: 7,265.61 puntos, baja de 0.9%.
- Dow Jones: 49,520.78 puntos, baja de 0.9%.
- Nasdaq: 24,493.17 puntos, baja de 1%.

[HECHO] Fue la cuarta sesión seguida con pérdidas. El S&P 500 también cayó en diciembre y sumó cuatro meses en rojo, según CNBC y StockTitan.

## El balance del año

[HECHO] Aun así, el año terminó con ganancias: 6.1% el S&P 500, 5.4% el Nasdaq y 3% el Dow, según los mismos reportes.

[HECHO] El petróleo fue el gran ganador: el Brent subió alrededor de 48% y el WTI, cerca de 41%, según CNBC y The Circuitry. Es su mayor avance anual desde 2021.

[HECHO] El oro perdió alrededor de 17%, su peor año desde 2013. Los futuros cerraron en 3,596.70 dólares por onza, según El Fondo y Pomegra, que redondea a 3,600.

[HECHO] La plata cayó 39% en los futuros, hasta unos 42.44 dólares por onza, según Bloomingbit y Tilt. Es su mayor baja porcentual desde 1981. Otro reporte calcula 42%, con una medición distinta.

## México

[HECHO] La Bolsa Mexicana ganó 9.72% en 2026, según EFE y Alto Nivel, y superó a Wall Street. Su índice terminó cerca de 70,550 puntos, con variaciones mínimas entre los reportes.

[HECHO] El dólar cerró en torno a 20 pesos, según Milenio y UnoTV.

[ANÁLISIS] Ese 9.72% está medido en pesos. Como el peso perdió valor frente al dólar, para un inversionista extranjero la ganancia prácticamente desaparece.

## Qué significa

[ANÁLISIS] El oro suele subir cuando hay guerra, pero este año cayó. Pesaron más el dólar fuerte y las alzas de tasas de la Reserva Federal: un metal que no paga intereses pierde atractivo cuando los bonos pagan más.

[ANÁLISIS] También influye el punto de partida. El oro y la plata venían de un 2025 extraordinario y tocaron máximos históricos en enero.

## Qué sigue

[ANÁLISIS] Los mercados de Estados Unidos no abren el viernes. Cualquier decisión sobre Irán durante el feriado se reflejará en los precios cuando reanuden operaciones.

${INVEST}`,
    context: "El conflicto entre Estados Unidos e Irán, que empezó a principios de 2026, limitó el paso de petroleros por Ormuz y llevó el crudo por encima de 100 dólares durante varios momentos del año.",
    whyItMatters: "Estos cierres son el punto de partida para los fondos de ahorro, las empresas y los presupuestos de 2027.",
    consequences: "Un petróleo caro complica bajar la inflación y puede mantener altas las tasas de interés.",
    mexicoImpact: "La Bolsa local tuvo un buen año en pesos. El crudo caro eleva el ingreso por exportaciones, pero también el costo de la gasolina importada.",
    heroImage: photo("nyse", "Piso de remates de la Bolsa de Nueva York. Foto de archivo."),
    sources: [
      src("CNBC — Oil prices post biggest annual gain in 5 years as Trump weighs renewed Iran strikes", "https://www.cnbc.com/2026/12/31/oil-price-trump-iran-war-2026.html"),
      src("The Circuitry — Brent settles at $90.33 and WTI at $80.87", "https://thecircuitry.to/article/brent-settles-at-9033-and-wti-at-8087-as-iran-strike-fears-lift-oil-myc2yiuo"),
      src("UPI — Oil prices surge 6% as Trump weighs renewed strikes on Iran", "https://www.upi.com/Top_News/US/2026/12/31/oil-prices-iran-trump/9041798746658"),
      src("AP (vía WTOP) — How major US stock indexes fared Thursday 12/31/2026", "https://wtop.com/national/2026/12/how-major-us-stock-indexes-fared-thursday-12-31-2026/"),
      src("CNBC — Stocks end 2026 on 4-day losing streak, cutting S&P 500's gain for the year to 6%", "https://www.cnbc.com/2026/12/30/stock-market-today-live-updates.html"),
      src("StockTitan — S&P 500 Falls for a Fourth Month in a Row", "https://www.stocktitan.net/articles/stock-market-today-live-december-31-2026"),
      src("El Fondo — Gold closes at $3,596.70 but ends 2026 down 17.14%", "https://www.el-fondo.com/en/news/gold-closes-at-359670-but-ends-2026-down-1714"),
      src("Pomegra — Gold Rebounds to $3,600 but Ends 2026 Down 17%", "https://pomegra.io/news/gold-rebounds-to-3600-but-ends-2026-down-17"),
      src("Bloomingbit — Gold, Silver Hit Record Highs Then Slump 17% and 39%", "https://en.bloomingbit.io/feed/news/127788"),
      src("Tilt — Gold Records Largest Annual Dollar Loss Ever as Silver Ends 2026 Down 39%", "https://tilt.now/news/story/2026-12-31-gold-records-largest-annual-dollar-loss-ever-as-silver-ends-1b87nmzut7e7f8nu8nr6a3vng"),
      src("The Bay Area Brief — Gold Ends 2026 Down 17% and Silver Suffers Worst Annual Drop Since 1981", "https://thebayareabrief.com/articles/gold-ends-2026-down-17-percent-silver-worst-drop-since-1981-dec-31-2026"),
      src("EFE (vía Yahoo Noticias) — La Bolsa mexicana gana el 9,72 % en 2026 y encadena dos años de avances", "https://es-us.noticias.yahoo.com/bolsa-mexicana-gana-9-72-011945052.html"),
      src("Alto Nivel — ¿Por qué la BMV superó a Wall Street en 2026?", "https://www.altonivel.com.mx/bmv-supera-wall-street-2026-razones-alza-ipc/"),
      src("El CEO — Bolsa Mexicana de Valores: las 23 acciones ganadoras del IPC en 2026", "https://elceo.com/mercados/bolsa-mexicana-de-valores-las-23-acciones-ganadoras-del-ipc-en-2026/"),
      src("Milenio — Cierre del dólar y cotización del peso, 31 de diciembre de 2026", "https://www.milenio.com/negocios/cierre-del-dolar-cotizacion-peso-mexicano-hoy-31-diciembre-2026"),
      src("UnoTV — Precio del dólar hoy 31 de diciembre: se ubica en 20.00 pesos", "https://www.unotv.com/dolar-hoy/dolar-cierra-2026-cotizando-en-20-00-pesos-por-unidad/"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2027-01-01T01:55:00Z", eventDate: "2026-12-31T21:00:00Z", updatedAt: "2027-01-02T01:56:00Z", slug: "iran-explosiones-bandar-abbas-qeshm-eu-niega-ataques-araghchi-listos-para-la-guerra-1-enero-2027", kind: "noticia", featured: true,
    title: "Reportan explosiones en el sur de Irán; Estados Unidos niega haber atacado",
    subtitle: "Se escucharon en Bandar Abbás y la isla de Qeshm, junto a Ormuz. El canciller iraní afirma que su país está «listo para la guerra».",
    category: "medio-oriente", regions: ["medio-oriente", "estados-unidos-canada"], countries: ["IRN", "USA"], tags: ["Irán", "Bandar Abbás", "Qeshm", "Ormuz", "CENTCOM", "Araghchi", "Trump"],
    summary: [
      "La causa de las explosiones no se conoce.",
      "Autoridades iraníes también negaron un ataque aéreo.",
      "Cinco cancilleres de la región planean viajar a Teherán el domingo.",
    ],
    body: `[HECHO] Actualización de la noche del 1 de enero: Estados Unidos e Israel lanzaron el viernes una ofensiva a gran escala contra Irán, y Trump la confirmó, según The Washington Post y Proceso. Lo que sigue se escribió antes de los ataques. Publicamos la información nueva en una nota aparte.

[HECHO] Medios iraníes reportaron explosiones en la ciudad de Bandar Abbás y en la isla de Qeshm, en el sur de Irán, entre la noche del jueves 31 de diciembre y la madrugada del viernes, hora local, según The Jerusalem Post e Iran International.

[DECLARACIÓN: funcionarios de Estados Unidos] No hubo ataques estadounidenses en Irán esa noche, dijeron funcionarios del Comando Central a The Jerusalem Post. Otro funcionario hizo la misma negación, según The Times of Israel.

[DECLARACIÓN: gobierno de Hormozgán] La autoridad provincial afirmó que el aeropuerto de Bandar Abbás no fue alcanzado, según los reportes en vivo consultados. Irán negó que se tratara de un ataque, según Israel.com.

## Lo que no se sabe

[EN DESARROLLO] No hay una causa confirmada, ni un balance de daños o víctimas. Algunos medios israelíes lo presentaron como un ataque a lugares ya bombardeados en meses pasados, pero esa versión no tiene confirmación oficial.

[ANÁLISIS] Conviene ser prudente. Que dos gobiernos enfrentados nieguen lo mismo da peso a la negación, pero no explica qué fue lo que se escuchó.

## «Listos para la guerra»

[DECLARACIÓN: Abbas Araghchi] El canciller iraní dijo el jueves que su país está «listo para la guerra» y más preparado que nunca, según Al Jazeera y ABC de Australia. También advirtió que otro ataque pondría en riesgo a toda la región.

[DECLARACIÓN: Donald Trump] El presidente estadounidense dijo a Axios que aún no toma una decisión sobre nuevos ataques. Seoul Economic Daily recogió la misma respuesta.

[DECLARACIÓN: Donald Trump] Actualización del 1 de enero: la noche del jueves dijo que no hay «nada inminente», pero que Irán «se está portando mal», según The Hill y The National.

## Un intento diplomático

[EN DESARROLLO] Los ministros de Exteriores de Catar, Turquía, Arabia Saudita, Egipto y Pakistán planean viajar a Teherán el domingo 3 de enero para destrabar el diálogo, según Axios, que cita a funcionarios árabes. Iran International e Israel.com recogieron el plan. El viaje todavía no ocurre.

## Qué significa

[ANÁLISIS] En un ambiente así, un ruido sin explicación puede mover mercados y tropas. El mayor riesgo inmediato es que alguna de las partes actúe con información equivocada.

[ANÁLISIS] La visita del domingo puede darle a Trump una razón para esperar. Atacar con cinco cancilleres en camino, o dentro de Teherán, tendría un costo político alto con países que Washington necesita.

## Qué sigue

[ANÁLISIS] Hay que vigilar tres cosas: una explicación oficial de las explosiones, la confirmación del viaje y cualquier anuncio de la Casa Blanca.`,
    context: "Bandar Abbás es el principal puerto iraní frente al estrecho de Ormuz. Estados Unidos ha atacado esa zona varias veces en 2026 y mantiene un bloqueo naval.",
    whyItMatters: "Las explosiones se reportaron mientras Trump decide si reanuda los ataques a gran escala.",
    consequences: "Si se confirma un ataque, aumentaría el riesgo de represalias y el petróleo subiría más. Si fue otra cosa, la atención volverá a la visita diplomática.",
    mexicoImpact: "Indirecto: el petróleo ya cerró el año arriba de 90 dólares y otra escalada encarecería los combustibles importados.",
    mapEvent: { lat: 27.1832, lng: 56.2666, kind: "tension", label: "Bandar Abbás, Irán" },
    sources: [
      src("The Washington Post — Live updates: U.S. and Israel hit Iran with fresh strikes", "https://www.washingtonpost.com/national-security/2027/01/01/live-updates-us-israel-hit-iran-with-fresh-strikes/"),
      src("Proceso — Trump confirma nuevos bombardeos de EU e Israel contra Irán", "https://www.proceso.com.mx/internacional/2027/1/1/trump-confirma-nuevos-bombardeos-de-eu-e-israel-contra-iran-386535.html"),
      src("The Hill — Trump warns Iran is misbehaving despite saying nothing imminent planned", "https://thehill.com/homenews/administration/6311298-trump-iran-misbehaving-nothing-imminent/"),
      src("The National — «Nothing imminent»: Trump coy about renewed strikes", "https://www.thenationalnews.com/news/mena/2027/01/01/nothing-imminent-trump-coy-about-renewed-strikes-on-misbehaving-iran/"),
      src("The Jerusalem Post — «No American strikes in Iran tonight,» CENTCOM officials tell Post", "https://www.jpost.com/middle-east/iran-news/article-920017"),
      src("The Times of Israel — US denies carrying out strikes amid reported explosions in southern Iran", "https://www.timesofisrael.com/liveblog-january-1-2027"),
      src("Iran International — Explosions reported in southern Iran, regional ministers plan Tehran talks", "https://www.iranintl.com/en/liveblog/202612267802"),
      src("The Boston Report — Iran Live Updates: U.S. Denies Strikes After Blasts", "https://thebostonreport.com/2026/12/31/iran-explosions-bandar-abbas-qeshm-isfahan"),
      src("Israel.com — Explosions reported on Qeshm Island and in Bandar Abbas as Iran denies attack", "https://www.israel.com/news/explosions-reported-on-qeshm-island-and-in-bandar-abbas-as-iran-denies-attack"),
      src("Al Jazeera — Iranian foreign minister says Tehran «ready for war» as US mulls next steps", "https://www.aljazeera.com/news/2027/1/1/iranian-foreign-minister-says-tehran-ready-for-war-as-us-mulls-next-steps"),
      src("ABC Australia — Abbas Araghchi says Iran «ready for war» as Trump weighs fresh strikes", "https://www.abc.net.au/news/2027-01-01/iran-ready-for-war-trump-strikes/107548990"),
      src("Axios — Trump: «We haven't made a decision» on new Iran strikes", "https://www.axios.com/2026/12/31/trump-iran-war-major-combat-decision"),
      src("Seoul Economic Daily — Trump Says No Decision Yet on Renewed Iran Strikes", "https://en.sedaily.com/world/2027/01/01/trump-says-no-decision-yet-on-renewed-iran-strikes"),
      src("Israel.com — Five regional foreign ministers plan Sunday visit to Tehran for talks", "https://www.israel.com/news/five-regional-foreign-ministers-plan-sunday-visit-to-tehran-for-talks"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2027-01-01T01:55:00Z", eventDate: "2026-12-31T12:00:00Z", slug: "riad-misil-huti-interceptado-torre-al-majdoul-amenaza-evacuar-31-diciembre-2026", kind: "noticia",
    title: "Arabia Saudita intercepta un misil hacia Riad poco después de una amenaza hutí contra un rascacielos",
    subtitle: "El grupo yemení pidió evacuar la torre Al Majdoul, de 54 pisos. No está claro si ese edificio era el objetivo.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["SAU", "YEM"], tags: ["Arabia Saudita", "Riad", "hutíes", "Yemen", "misiles", "Al Majdoul"],
    summary: [
      "La alerta en la capital duró unos 10 minutos.",
      "La coalición saudí no informó de víctimas ni de daños.",
      "El 9 de diciembre, un proyectil hirió a 13 personas en la Kingdom Tower.",
    ],
    body: `[HECHO] La coalición que encabeza Arabia Saudita informó este jueves 31 de diciembre que interceptó un misil balístico lanzado por los hutíes de Yemen hacia la región de Riad, según The Defense Post y Business Recorder.

[HECHO] Poco antes, los hutíes habían pedido evacuar de inmediato la torre Al Majdoul, un edificio comercial de 54 pisos en la capital saudí, según Bangkok Post y GMA News.

## Qué dice cada parte

[DECLARACIÓN: Yahya Saree] El vocero militar hutí llamó al edificio «objetivo legítimo» y lo presentó como respuesta a los ataques saudíes en Yemen, según Bernama y Bangkok Post.

[DECLARACIÓN: coalición saudí] Su vocero, Turki al-Maliki, dijo que las defensas aéreas destruyeron el misil. No dio cifras de víctimas ni de daños, y tampoco precisó a dónde se dirigía, según The Defense Post y GSM Global News.

[EN DESARROLLO] No está confirmado que el misil fuera dirigido a la torre. Las versiones de las dos partes no han podido verificarse de forma independiente.

## Diez minutos de alerta

[HECHO] La Defensa Civil saudí emitió un aviso de peligro en Riad y lo levantó unos 10 minutos después, según Bernama y Yeni Safak. Se escuchó una explosión en la ciudad, según The Times of Israel y 3News.

## No es la primera torre

[HECHO] El 9 de diciembre, un proyectil alcanzó la Kingdom Tower, uno de los edificios más conocidos de Riad, y dejó 13 heridos, según Al Jazeera y los reportes de este jueves.

[HECHO] Los ataques a través de la frontera se reanudaron en julio, cuando se rompió la tregua que las dos partes mantenían desde 2022.

## Qué significa

[ANÁLISIS] Nombrar un edificio antes de disparar tiene un efecto propio. Obliga a desalojar, detiene negocios y siembra miedo, aunque el misil no llegue. Para una ciudad que busca atraer empresas extranjeras, ese daño también cuenta.

[ANÁLISIS] Señalar como blanco un edificio civil pone en riesgo a oficinistas y vecinos. El derecho internacional humanitario protege los bienes civiles mientras no se usen con fines militares.

[ANÁLISIS] También complica la diplomacia con Irán, aliado de los hutíes: Arabia Saudita es uno de los países que planean enviar a su canciller a Teherán el domingo.

## Qué sigue

[ANÁLISIS] Lo inmediato es ver si Riad responde con más bombardeos en Yemen y si la visita diplomática se mantiene.`,
    context: "Esta semana los hutíes también exigieron evacuar siete puertos del mar Rojo y un buque tanque fue alcanzado en la refinería de Jazán.",
    whyItMatters: "Lleva la guerra de Yemen al centro financiero del mayor exportador de petróleo del mundo.",
    consequences: "Puede traer represalias saudíes, más medidas de seguridad en Riad y un petróleo más caro.",
    mexicoImpact: "Indirecto, a través del precio del crudo. No hay reportes de mexicanos afectados en las fuentes consultadas.",
    mapEvent: { lat: 24.7136, lng: 46.6753, kind: "conflicto", label: "Riad, Arabia Saudita" },
    sources: [
      src("The Defense Post — Saudi-Led Coalition Says It Intercepted Houthi Missile Fired at Riyadh", "https://thedefensepost.com/2026/12/31/saudi-houthi-missile-riyadh/"),
      src("Business Recorder — Saudis say intercepted missile after blast heard, Houthi threat", "https://www.brecorder.com/news/40456185/saudis-say-intercepted-missile-after-blast-heard-houthi-threat"),
      src("Bangkok Post — Yemen's Houthis warn Riyadh tower is a target", "https://www.bangkokpost.com/world/3380145/yemens-houthis-urge-evacuation-of-riyadh-commercial-tower-say-it-is-a-target"),
      src("GMA News — Yemen's Houthis urge evacuation of Riyadh commercial tower", "https://www.gmanetwork.com/news/topstories/world/1014187/yemen-s-houthis-urge-evacuation-of-riyadh-commercial-tower-say-it-is-a-target/story/"),
      src("Bernama — Saudi Arabia Briefly Issues Warning For Riyadh Amid Houthi Threat", "https://www.bernama.com/en/world/news.php?id=2653462"),
      src("Yeni Safak — Saudi Arabia briefly warns Riyadh as Houthis threaten commercial tower", "https://en.yenisafak.com/world/saudi-arabia-briefly-warns-riyadh-as-houthis-threaten-commercial-tower-3727358"),
      src("The Times of Israel — Explosion heard in Saudi capital after Houthis threaten to target skyscraper", "https://www.timesofisrael.com/liveblog_entry/explosion-heard-in-saudi-capital-after-aerial-threat-alert/"),
      src("3News — Blast heard in Riyadh after Houthis tell people to leave a 54-storey tower", "https://3news.com/news/world/riyadh-explosion-al-majdoul-tower-houthi-missile"),
      src("GSM Global News — Saudi-Led Coalition Says Air Defences Intercepted Ballistic Missile", "https://gsmglobalnews.com/article/d20261231-majdoul2.html"),
      src("Al Jazeera — Houthi missile attack on Riyadh's Kingdom Tower injures 13", "https://www.aljazeera.com/news/2026/12/9/houthi-strike-on-riyadhs-kingdom-tower-injures-13-damages-site"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2027-01-01T01:55:00Z", eventDate: "2026-12-31T04:00:00Z", slug: "detienen-z-atlacomulco-presunto-autor-material-asesinato-ximena-guzman-jose-munoz-brugada", kind: "noticia", featured: true,
    title: "Detienen en Atlacomulco al presunto tirador que mató a dos colaboradores de Clara Brugada",
    subtitle: "Cristian Zuriel «N», «Z», fue capturado 19 meses después del ataque en Calzada de Tlalpan. El móvil sigue sin conocerse.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Ximena Guzmán", "José Muñoz", "Clara Brugada", "Ciudad de México", "Atlacomulco", "Pablo Vázquez", "SSC"],
    summary: [
      "La captura fue la noche del 30 de diciembre.",
      "Ximena Guzmán y José Muñoz fueron asesinados el 20 de mayo de 2025.",
      "Ya hay entre 19 y 20 detenidos, según la fuente.",
    ],
    body: `[HECHO] Cristian Zuriel «N», alias «Z», fue detenido en Atlacomulco, Estado de México, como presunto autor material del asesinato de Ximena Guzmán y José Muñoz, según UnoTV, Infobae y Expansión Política. Las víctimas eran colaboradores cercanos de la jefa de Gobierno, Clara Brugada.

[HECHO] La captura ocurrió la noche del miércoles 30 de diciembre, según Infobae y UnoTV. Pablo Vázquez Camacho, secretario de Seguridad Ciudadana de la capital, la dio a conocer el jueves.

[HECHO] En el operativo trabajaron la policía y la Fiscalía de la Ciudad de México junto con autoridades federales, según UnoTV y La Razón.

## De qué se le acusa

[DECLARACIÓN: autoridades de la Ciudad de México] Lo señalan como integrante del grupo que planeó y ejecutó el crimen, y como la persona que disparó, según SinEmbargo y Quadratín.

[HECHO] Fue presentado ante el Ministerio Público, que debe definir su situación legal. No ha sido sentenciado y se le presume inocente.

## El caso

[HECHO] Ximena Guzmán y José Muñoz fueron atacados a tiros el 20 de mayo de 2025 en Calzada de Tlalpan, en la alcaldía Benito Juárez, según UnoTV y El Universal.

[EN DESARROLLO] El número de detenidos no coincide: SinEmbargo cuenta 19 con esta captura e Infobae, 20. Son arrestos acumulados, y no todos están acusados de participar directamente en el homicidio.

## Lo que falta

[EN DESARROLLO] Las autoridades no han explicado el motivo ni quién ordenó el crimen.

[DECLARACIÓN: Clara Brugada] La jefa de Gobierno llamó a la detención un paso fundamental hacia la justicia, según Aristegui Noticias.

## Qué significa

[ANÁLISIS] Es la detención más importante del caso hasta ahora, si la acusación se sostiene ante un juez. Quien disparó puede saber quién lo contrató y cómo se pagó.

[ANÁLISIS] Pero atrapar al presunto tirador no equivale a resolver el crimen. Con cerca de veinte detenidos y sin un móvil público, la pregunta principal sigue abierta: quién dio la orden y por qué.

## Qué sigue

[ANÁLISIS] Habrá que seguir la primera audiencia, los delitos que le imputen y si el juez dicta prisión preventiva. También si la Fiscalía presenta pruebas que lleven a los autores intelectuales.`,
    context: "Ximena Guzmán era secretaria particular de Brugada y José Muñoz, su asesor. El ataque ocurrió en hora pico y fue uno de los golpes más graves contra el gobierno de la capital en años.",
    whyItMatters: "Es uno de los casos más delicados para el gobierno de la Ciudad de México y llevaba 19 meses sin el presunto tirador.",
    consequences: "Puede abrir la ruta hacia los autores intelectuales o, si el detenido no colabora, dejar el caso en los autores materiales.",
    mexicoImpact: "Pone a prueba la coordinación entre las fiscalías y policías locales y federales en un crimen contra funcionarios.",
    mapEvent: { lat: 19.7970, lng: -99.8740, kind: "evento", label: "Atlacomulco, Estado de México" },
    sources: [
      src("UnoTV — Capturan en Atlacomulco a presunto responsable de disparar contra Ximena Guzmán y José Muñoz", "https://www.unotv.com/estados/ciudad-de-mexico/detienen-al-z-presunto-implicado-en-el-asesinato-de-colaboradores-de-clara-brugada/"),
      src("Infobae México — Frente a una maderería y por la noche, así detuvieron al «Z»", "https://infobae.com/mexico/2026/12/31/frente-a-una-madereria-y-por-la-noche-asi-detuvieron-al-z-presunto-asesino-de-ximena-guzman-y-pepe-munoz"),
      src("Expansión Política — Autoridades detienen a presunto asesino de colaboradores de Clara Brugada", "https://politica.expansion.mx/mexico/2026/12/31/detienen-autor-material-asesinato-colaboradores-brugada"),
      src("SinEmbargo — Cae el presunto tirador en el homicidio de los dos colaboradores de Clara Brugada", "https://sinembargo.mx/4930272/cae-el-presunto-tirador-en-el-homicidio-de-los-dos-colaboradores-de-clara-brugada"),
      src("Quadratín — Cae en Atlacomulco el Z, presunto tirador de Ximena Guzmán y José Muñoz", "https://mexico.quadratin.com.mx/cae-en-atlacomulco-el-z-presunto-tirador-de-ximena-guzman-y-jose-munoz/"),
      src("La Razón — SSC CDMX y fuerzas federales arrestan a «Z»", "https://www.razon.com.mx/ciudad/2026/12/31/ssc-cdmx-y-fuerzas-federales-arrestan-a-z-asesino-de-ximena-guzman-y-jose-munoz-colaboradores-de-brugada/"),
      src("El Universal — Cronología del asesinato de Ximena y José, cercanos de Brugada", "https://eluniversal.com.mx/metropoli/asesinato-de-ximena-guzman-y-jose-munoz-cercanos-de-brugada-un-caso-que-sacudio-al-gobierno-capitalino-aqui-una-cronologia"),
      src("Infobae México — Suman 20 detenidos por el asesinato de Ximena Guzmán y José Muñoz", "https://www.infobae.com/mexico/2027/01/01/suman-20-detenidos-por-el-asesinato-de-ximena-guzman-y-jose-munoz-captura-del-asesino-material-es-clave-para-resolver-el-caso/"),
      src("Aristegui Noticias — Detención de Cristian Zuriel, paso fundamental hacia la justicia: Brugada", "https://aristeguinoticias.com/3112/mexico/detencion-de-cristian-zuriel-paso-fundamental-hacia-la-justicia-para-ximena-y-jose-brugada"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2027-01-01T01:55:00Z", slug: "jornada-laboral-46-horas-mexico-1-enero-2027-que-cambia-registro-electronico-salario-calendario-2030", kind: "explicador", featured: true,
    title: "La semana laboral baja a 46 horas desde el 1 de enero: qué cambia para usted",
    subtitle: "El sueldo no puede reducirse. El límite bajará dos horas cada año hasta llegar a 40 en 2030.",
    category: "economia", regions: ["mexico"], countries: ["MEX"], tags: ["jornada laboral", "46 horas", "40 horas", "STPS", "reforma laboral", "registro electrónico", "salario"],
    summary: [
      "El máximo semanal pasa de 48 a 46 horas.",
      "La reforma no obliga a dar dos días de descanso.",
      "Las empresas grandes deberán llevar un registro electrónico desde el 1 de mayo.",
    ],
    body: `[HECHO] La jornada laboral máxima en México baja de 48 a 46 horas a la semana desde este viernes 1 de enero de 2027, según El Imparcial, El Universal y El Mañana. Es la primera reducción del límite semanal en más de un siglo.

## El calendario

[HECHO] El cambio será gradual, según El Imparcial e Impuestum:

- 2027: 46 horas.
- 2028: 44 horas.
- 2029: 42 horas.
- 2030: 40 horas.

## ¿Me pueden bajar el sueldo?

[HECHO] No. La reducción no puede usarse para disminuir el salario ni las prestaciones, según El Imparcial y Lo Político.

[ANÁLISIS] En la práctica, la hora de trabajo vale un poco más. Quien gana 3,000 pesos por una semana de 48 horas recibe 62.50 por hora. Con 46 horas y el mismo sueldo, son 65.22.

## ¿Tendré dos días de descanso?

[HECHO] No por ley. La reforma no impone dos días de descanso obligatorios, según El Imparcial. El horario depende de lo que acuerden la empresa y los trabajadores.

[ANÁLISIS] Las dos horas pueden repartirse de varias formas: salir antes un día, o 20 minutos menos en cada uno de los seis días.

## El registro electrónico

[HECHO] Las empresas deberán anotar por medios electrónicos la entrada y la salida de cada persona. La obligación llega por etapas, según People Cloud y Enigma Workforce, dos firmas que analizan las reglas de la Secretaría del Trabajo:

- 251 personas o más: 1 de mayo de 2027.
- De 51 a 250: 1 de enero de 2029.
- De 11 a 50: 1 de enero de 2030.

[HECHO] Hay multas para quien no cumpla con el registro, según El Mañana y Maya Comunicación.

[ANÁLISIS] No confunda las fechas. El registro llega por etapas, pero el límite de 46 horas empieza ahora.

## Qué significa

[ANÁLISIS] El beneficio dependerá de que se respete. Si alguien sigue trabajando 48 horas, esas dos horas ya cuentan como tiempo extra y deben pagarse como tal.

[ANÁLISIS] Para los negocios pequeños, el cambio coincide con el alza del salario mínimo a 348.12 pesos diarios. Los dos ajustes suben el costo de la nómina.

## Qué puede hacer

[ANÁLISIS] Pida su nuevo horario por escrito y anote sus horas de entrada y salida. Si le bajan el sueldo o no le pagan el tiempo extra, la Procuraduría Federal de la Defensa del Trabajo (Profedet) da asesoría gratuita.

## Qué sigue

[ANÁLISIS] La próxima fecha clave es el 1 de mayo, con el registro en las empresas grandes. El siguiente recorte, a 44 horas, será en enero de 2028.`,
    context: "El límite de 48 horas semanales viene de la Constitución de 1917. La reforma para llegar a 40 horas se aprobó en 2026.",
    whyItMatters: "Cambia los horarios y la nómina de millones de trabajadores desde el primer día del año.",
    consequences: "Puede mejorar el descanso, pero obliga a las empresas a reorganizar turnos, contratar más personal o pagar tiempo extra.",
    mexicoImpact: "Afecta directamente a quienes trabajan 48 horas a la semana, algo común en comercio, manufactura, seguridad y servicios.",
    sources: [
      src("El Imparcial — A partir del 1 de enero de 2027 deberá aplicarse el primer recorte de dos horas a la jornada laboral", "https://www.elimparcial.com/dinero/2026/12/30/tras-mas-de-un-siglo-sin-modificaciones-a-partir-del-1-de-enero-de-2027-debera-aplicarse-el-primer-recorte-de-dos-horas-a-la-jornada-laboral-de-40-horas-en-mexico-y-restandole-2-horas-al-inicio-de-cada-ano-manteniendo-intactos-el-sueldo-las-vacaciones-y-las-prestaciones-aunque-no-impone-dos-dias-de-descanso-obligatorios/"),
      src("El Universal — Salario mínimo 2027 y jornada máxima de 46 horas", "https://www.eluniversal.com.mx/consultas/salario-minimo/"),
      src("El Mañana — Reforma laboral 2027: jornada de 46 horas, registro electrónico y multas", "https://elmanana.com.mx/nacional/2026/12/31/jornada-de-46-horas-desde-2027-registro-electronico-y-multas-186998.html"),
      src("Maya Comunicación — Reforma laboral 2027: lo que cambia en enero", "https://mayacomunicacion.com.mx/reforma-laboral-2027-que-cambia-enero/"),
      src("Infobae México — Reducción de la jornada laboral y aumento de salario mínimo: los cambios del 1 de enero", "https://www.infobae.com/mexico/2026/12/01/reduccion-de-la-jornada-laboral-y-aumento-de-salario-minimo-los-cambios-que-llegan-a-mexico-a-partir-del-1-de-enero-de-2027/"),
      src("Lo Político — ¿Qué cambia con la jornada de 46 horas en 2027?", "https://lopolitico.com/contenido/770/jornada-laboral-46-horas-2027"),
      src("Impuestum — Jornada laboral de 46 horas en 2027 y registro electrónico", "https://impuestum.com/noticias/jornada-laboral-de-46-horas-en-2027-y-registro-electronico/"),
      src("People Cloud — Registro electrónico de la jornada laboral: qué exige el DOF", "https://people-cloud.com/registro-electronico-jornada-laboral/"),
      src("Enigma Workforce — Registro electrónico de jornada: disposiciones STPS y fechas", "https://enigmaworkforce.com/workforce/registro-electronico-de-jornada"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2027-01-01T01:55:00Z", eventDate: "2026-12-31T18:00:00Z", slug: "guadalajara-localizan-tres-de-cuatro-adolescentes-albergue-colonia-del-sur-falta-uno-31-diciembre-2026", kind: "noticia",
    title: "Localizan a tres de los cuatro adolescentes que salieron de un albergue en Guadalajara; falta uno",
    subtitle: "Los cuatro fueron vistos por última vez el 23 de diciembre. Tadeo Gabriel Calderón Sánchez, de 15 años, sigue sin aparecer.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Guadalajara", "Jalisco", "desaparecidos", "adolescentes", "Comisión de Búsqueda"],
    summary: [
      "Los tres localizados están con vida.",
      "Estaban en distintos municipios de Jalisco.",
      "Las autoridades no han vinculado el caso con reclutamiento.",
    ],
    body: `[HECHO] Tres de los cuatro adolescentes reportados como desaparecidos en la colonia Del Sur de Guadalajara ya fueron localizados, según Proceso, Informador y UnoTV. Los tres están con vida, según Telediario.

[HECHO] Falta Tadeo Gabriel Calderón Sánchez, de 15 años, que tiene una ficha activa de la Comisión de Búsqueda de Personas de Jalisco, según Proceso y UnoTV.

## Qué pasó

[HECHO] Los cuatro tienen entre 14 y 15 años y fueron vistos por última vez el 23 de diciembre. Salieron de un albergue, aparentemente por su cuenta, según Informador y Mural.

[HECHO] Los tres localizados estaban en distintos municipios de Jalisco, según Proceso. Milenio también reporta la localización de los tres. Por ser menores de edad y estar a salvo, no publicamos sus nombres.

## Lo que no se sabe

[EN DESARROLLO] Las autoridades no han explicado por qué salieron del albergue ni si los cuatro se fueron juntos.

[HECHO] La Fiscalía de Jalisco no ha señalado que fueran víctimas de reclutamiento, según La Opinión. Infobae reportó que tampoco se había confirmado un vínculo entre los casos.

[ANÁLISIS] Es importante decirlo porque las primeras versiones, con cuatro menores desaparecidos el mismo día, hicieron temer lo peor. Con lo que se sabe hoy, no hay base para hablar de un secuestro colectivo.

## El contexto en Jalisco

[HECHO] En diciembre se habían registrado 23 niñas, niños y adolescentes desaparecidos en el estado, y 16 seguían sin ser localizados, según Milenio y El Independiente, que citan el registro estatal. Es un corte anterior a estas localizaciones.

## Qué significa

[ANÁLISIS] Que tres hayan aparecido es una buena noticia, pero el caso deja una pregunta para las autoridades: cómo salieron cuatro menores bajo cuidado institucional y cuánto se tardó en avisar. La alerta se difundió ampliamente una semana después.

[ANÁLISIS] Un adolescente que se va por su cuenta también corre peligro. Lejos de su red de apoyo, es más vulnerable a la explotación y a las falsas ofertas de trabajo.

## Si tiene información

[ANÁLISIS] Comuníquese con la Comisión de Búsqueda de Personas de Jalisco o llame al 911. No difunda rumores ni datos de los menores que ya fueron localizados. Y si busca a alguien, no espere: no hace falta que pasen 24 ni 72 horas para denunciar.

## Qué sigue

[ANÁLISIS] La prioridad es encontrar a Tadeo Gabriel. Después, aclarar qué falló en el albergue y cuál será la situación de los otros tres.`,
    context: "Jalisco es uno de los estados con más personas desaparecidas del país.",
    whyItMatters: "Un menor de 15 años sigue sin ser localizado y cada hora cuenta.",
    consequences: "Puede abrir una revisión de los protocolos de los albergues para menores en Jalisco.",
    mexicoImpact: "Muestra la importancia de activar la búsqueda de inmediato cuando falta un niño o adolescente.",
    mapEvent: { lat: 20.6597, lng: -103.3496, kind: "evento", label: "Guadalajara, Jalisco (ubicación aproximada)" },
    sources: [
      src("Proceso — Localizan a tres de los cuatro adolescentes desaparecidos tras salir de un albergue en Guadalajara", "https://www.proceso.com.mx/nacional/estados/2026/12/31/localizan-a-tres-de-los-cuatro-adolescentes-desaparecidos-tras-salir-de-un-albergue-en-guadalajara-falta-tadeo-gabriel-386466.html"),
      src("UnoTV — Localizan a 3 de 4 adolescentes desaparecidos en Guadalajara", "https://www.unotv.com/estados/jalisco/localizan-a-3-de-4-adolescentes-desaparecidos-en-guadalajara-falta-tadeo/"),
      src("Informador — Localizan a tres de los cuatro adolescentes que se fugaron de un albergue en Guadalajara", "https://www.informador.mx/jalisco/desaparecidos-en-jalisco-localizan-a-tres-de-los-cuatro-adolescentes-que-se-fugaron-de-un-albergue-en-guadalajara-20261231-0099.html"),
      src("Mural — Localizan a tres menores que escaparon de albergue en GDL", "https://www.mural.com.mx/localizan-a-tres-menores-que-escaparon-de-albergue-en-gdl/ar3341374"),
      src("Milenio — Localizan a 3 de 4 adolescentes desaparecidos en Guadalajara", "https://www.milenio.com/policia/localizan-3-4-adolescentes-desaparecidos-guadalajara"),
      src("Telediario — Adolescentes de albergue en Guadalajara: tres localizados con vida", "https://www.telediario.mx/policia/adolescentes-de-albergue-en-guadalajara-tres-localizados-con-vida"),
      src("La Opinión — Desaparecen cuatro adolescentes en Guadalajara, se disparan los casos en Jalisco", "https://laopinion.com/2026/12/31/desaparecen-cuatro-adolescentes-en-guadalajara-se-disparan-los-casos-en-jalisco/"),
      src("Infobae México — Buscan a cuatro adolescentes que desaparecieron el mismo día en Guadalajara", "https://www.infobae.com/mexico/2026/12/31/buscan-a-cuatro-adolescentes-que-desaparecieron-el-mismo-dia-en-guadalajara/"),
      src("El Independiente — Buscan a cuatro adolescentes desaparecidos el mismo día en Guadalajara", "https://elindependiente.mx/estados/2026/12/31/buscan-a-cuatro-adolescentes-desaparecidos-el-mismo-dia-en-guadalajara/"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
];

export default day;
