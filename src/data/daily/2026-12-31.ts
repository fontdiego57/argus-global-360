import { DESK, INVEST, photo, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  {
    at: "2026-12-31T12:56:00Z", eventDate: "2026-12-30T22:00:00Z", slug: "trump-arancel-15-por-ciento-cobre-refinado-1-enero-2027-mexico-sin-exencion-30-en-2028", kind: "noticia", featured: true,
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
    at: "2026-12-31T12:56:00Z", slug: "petroleo-sube-mas-de-5-por-ciento-trump-iran-brent-89-oro-3570-dolar-20-pesos-31-diciembre-2026", kind: "noticia", featured: true,
    title: "El petróleo salta más de 5% ante un posible ataque a Irán; el dólar abre en torno a 20 pesos",
    subtitle: "El Brent recupera lo perdido el miércoles y ronda 89 dólares. El oro avanza, aunque cierra su peor año desde 2013.",
    category: "trading", regions: ["mexico", "estados-unidos-canada", "medio-oriente"], countries: ["MEX", "USA", "IRN"], tags: ["petróleo", "Brent", "oro", "peso", "dólar", "Irán", "Wall Street"],
    summary: [
      "El alza llegó tras los reportes de que Trump estudia nuevos ataques contra Irán.",
      "El peso arranca la última jornada del año casi sin cambios.",
      "Los futuros de Wall Street apuntan a otra baja.",
    ],
    body: `[HECHO] El petróleo subió más de 5% la mañana de este jueves 31 de diciembre, después de que se publicara que Donald Trump evalúa nuevos ataques contra Irán, según Oilprice, Quartz y Euronews.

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

[ANÁLISIS] Si Trump toma una decisión sobre Irán durante el feriado, el efecto en los precios se verá cuando reabran las operaciones. Actualizaremos con los cierres de hoy.

${INVEST}`,
    context: "El miércoles el dólar cerró por encima de 20 pesos y el Dow Jones perdió la marca de 50,000 puntos tras las minutas de la Fed.",
    whyItMatters: "El precio del crudo influye en la gasolina, el transporte y la inflación al arrancar 2027.",
    consequences: "Un ataque a Irán podría llevar el crudo más arriba; una señal de diálogo borraría buena parte del avance.",
    mexicoImpact: "Mejora el ingreso por exportación de crudo, pero encarece la gasolina y el diésel importados.",
    heroImage: photo("nyse", "Piso de remates de la Bolsa de Nueva York. Foto de archivo."),
    sources: [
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
    developing: true, authorName: DESK, authorRole: "Mercados",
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
    at: "2026-12-31T12:56:00Z", eventDate: "2026-12-30T10:00:00Z", slug: "cachemira-avalancha-sepulta-aldea-gurez-tulail-28-muertos-decenas-desaparecidos-india", kind: "noticia",
    title: "Una avalancha sepulta una aldea en la Cachemira india; temen decenas de muertos",
    subtitle: "Los balances oficiales van de 28 a más de 65 fallecidos. El mal tiempo y el riesgo de nuevos aludes frenan el rescate.",
    category: "china-asia-pacifico", regions: ["china-asia-pacifico"], countries: ["IND"], tags: ["India", "Cachemira", "Gurez", "avalancha", "Omar Abdullah", "rescate", "clima"],
    summary: [
      "El alud cayó sobre una comunidad del valle de Gurez, aislada por la nieve.",
      "Un viceministro local habla de 28 muertos y 60 desaparecidos.",
      "Es una de las peores nevadas en décadas en la región.",
    ],
    body: `[HECHO] Una avalancha sepultó casas en una aldea del valle de Gurez, en la Cachemira administrada por la India, según CNN, Al Jazeera y ANI. La comunidad está cerca de la línea que divide el territorio controlado por la India y el de Pakistán.

## Un balance que no está cerrado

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
];

export default day;
