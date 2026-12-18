/**
 * Notas del 18 de diciembre de 2026 (centro de México).
 * Agregadas por la actualización automática. Cada dato con 2+ fuentes independientes.
 */
import { DESK, INVEST, photo, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  // ───────────── ECONOMÍA ─────────────
  {
    at: "2026-12-18T12:55:00Z", eventDate: "2026-12-18T03:00:00Z", slug: "banco-de-japon-sube-tasa-1-5-tercera-alza-2026-dos-votos-en-contra", kind: "noticia", featured: true,
    title: "El Banco de Japón sube su tasa a 1.5%, su nivel más alto desde 1995, con dos votos en contra",
    subtitle: "Es la tercera alza del año, algo que no ocurría desde 1989. Ueda dijo que el ritmo de los próximos aumentos no está decidido de antemano.",
    category: "economia", regions: ["china-asia-pacifico", "mexico"], countries: ["JPN", "MEX"], tags: ["Banco de Japón", "tasas de interés", "yen", "Kazuo Ueda", "bancos centrales"],
    summary: [
      "El Banco de Japón elevó su tasa de referencia de 1.25% a 1.5%, el nivel más alto desde 1995.",
      "La decisión fue por siete votos contra dos: Toichiro Asada y Ayano Sato pidieron mantenerla sin cambios.",
      "Es la tercera alza de 2026, tras las de junio y septiembre; la nueva tasa rige desde el lunes 21 de diciembre.",
    ],
    body: `[HECHO] El Banco de Japón (BoJ) subió este viernes 18 de diciembre su tasa de interés de corto plazo en 25 puntos base, de 1.25% a 1.5%, según Bloomberg, la agencia japonesa Jiji Press (vía Nippon.com) y FXStreet. Es el nivel más alto desde 1995.

[HECHO] La decisión se tomó por siete votos contra dos. Los consejeros Toichiro Asada y Ayano Sato votaron por mantener la tasa, igual que lo hicieron en septiembre, de acuerdo con Bloomberg y The Korea Times. La nueva tasa entra en vigor el lunes 21 de diciembre.

[HECHO] Es la tercera alza del año, después de las de junio y septiembre. Es la primera vez desde 1989 que el banco central japonés sube su tasa tres veces en un mismo año, según Bloomberg y Jiji Press.

[HECHO] El movimiento estaba ampliamente anticipado por el mercado, según FXStreet y Bloomberg.

## Qué dijo Ueda

[DECLARACIÓN: Kazuo Ueda, gobernador del Banco de Japón] En conferencia de prensa, Ueda afirmó que el momento y el ritmo de las próximas alzas no están predeterminados y que el consejo evaluará las condiciones en cada reunión, incluida la de enero, según Bloomberg y The Korea Times. El banco señaló que seguirá subiendo tasas si la economía y los precios evolucionan como prevé.

## El yen, sin alivio

[HECHO] El yen se fortaleció brevemente tras el anuncio, pero devolvió parte de la ganancia y se mantuvo en la zona de 161 por dólar, según Bloomberg y Longbridge. Los mercados leyeron los dos votos disidentes como señal de un consejo menos unido para acelerar el ritmo de alzas.

## Qué sigue

[ANÁLISIS] Con la Fed (9 de diciembre), el BCE (17 de diciembre) y ahora el Banco de Japón endureciendo su política en la misma semana, el ciclo global de alzas impulsado por la energía se consolida. Japón ha sido durante años una fuente de financiamiento barato para inversiones en monedas de mayor rendimiento, entre ellas el peso mexicano; cada alza en Tokio encarece esa estrategia, aunque con la tasa todavía en 1.5% el diferencial con México sigue siendo amplio.

${INVEST}`,
    context: "El Banco de Japón salió de las tasas negativas en 2024 y desde entonces sube de forma gradual; la debilidad del yen y el encarecimiento de la energía aceleraron el ritmo en 2026.",
    whyItMatters: "Japón es la cuarta economía del mundo y uno de los mayores acreedores globales; sus tasas influyen en los flujos de capital hacia mercados emergentes.",
    consequences: "Un yen que sigue débil pese a las alzas podría obligar a nuevos aumentos en 2027 o a intervenciones cambiarias.",
    mexicoImpact: "Tasas más altas en Japón reducen el atractivo de pedir prestado en yenes para invertir en pesos (carry trade), lo que puede sumar volatilidad al tipo de cambio.",
    mapEvent: { lat: 35.6866, lng: 139.7714, kind: "economia", label: "Decisión del Banco de Japón" },
    heroImage: photo("boj", "Edificio del Banco de Japón en Tokio. Foto de archivo, no de la reunión de política monetaria."),
    sources: [
      src("Bloomberg — BOJ Live News: Japan Raises Rates, Most Hikes Since 1989", "https://www.bloomberg.com/news/live-blog/2026-12-18/bank-of-japan-monetary-policy-decision"),
      src("Bloomberg — Yen pares gains after BOJ raises rates with two dissents", "https://www.bloomberg.com/news/articles/2026-12-18/yen-pares-gains-after-boj-raises-rates-with-two-dissents"),
      src("Jiji Press vía Nippon.com — BOJ Decides to Raise Rates to 1.5 Pct in 3rd Hike This Year", "https://nippon.com/en/articles/-/59208"),
      src("FXStreet — BoJ raises rate by 25 bps to 1.50%, as expected", "https://www.fxstreet.com/news/bank-of-japan-set-to-raise-interest-rates-to-a-31-year-high-as-focus-shifts-to-2027-202612172200"),
      src("The Korea Times — Bank of Japan raises rates to 31-year high, signals more hikes", "https://www.koreatimes.co.kr/world/20261218/bank-of-japan-raises-rates-to-31-year-high-signals-more-hikes"),
      src("Longbridge — After BOJ Raises Rates to 31-Year High, Ueda Warns of Exchange Rate Risks", "https://longbridge.com/en/news/309160932"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
  // ───────────── ENERGÍA ─────────────
  {
    at: "2026-12-18T12:56:00Z", slug: "petroleo-ganancia-semanal-5-por-ciento-ataques-buques-fujairah-basora", kind: "noticia",
    title: "El petróleo va por una ganancia semanal de más de 5% por la ola de ataques a buques tanque",
    subtitle: "El Brent cotiza cerca de 89 dólares; los ataques ya no se limitan a Ormuz y alcanzan la zona de Fujairah y el puerto iraquí de Basora.",
    category: "energia", regions: ["medio-oriente", "mexico"], countries: ["IRN", "IRQ", "ARE", "MEX"], tags: ["petróleo", "Brent", "WTI", "Ormuz", "Fujairah", "buques tanque"],
    summary: [
      "El Brent bajaba ligeramente el viernes, entre 88.8 y 89.5 dólares por barril según la hora, pero acumula un alza semanal superior a 5%.",
      "Los ataques contra buques tanque se extendieron a la zona de transbordo de Fujairah, en el golfo de Omán, y a las inmediaciones de Basora.",
      "Analistas consideran que los ataques elevan la prima de riesgo más que interrumpir de forma material el flujo de crudo.",
    ],
    body: `[HECHO] Los precios del petróleo se encaminan a cerrar la semana con una ganancia superior a 5%, según Reuters (vía Yahoo Finanzas), The National y CNBC. El viernes 18 de diciembre los futuros retrocedían ligeramente: el Brent se ubicaba entre 88.80 y 89.53 dólares por barril y el WTI estadounidense entre 80.56 y 81.28 dólares, según la hora de cada reporte.

[HECHO] El repunte de la semana se explica por una nueva ola de ataques contra buques tanque en Medio Oriente, que ya no se limita al estrecho de Ormuz: hubo embarcaciones dañadas en la zona de transbordo de crudo frente a Fujairah, en el golfo de Omán, y un ataque con drones contra dos petroleros cerca del puerto iraquí de Basora, según CNBC, The New Arab e IranWire.

[DECLARACIÓN: Armada de la Guardia Revolucionaria de Irán] La fuerza naval iraní afirmó que varios buques explotaron en Ormuz mientras navegaban por rutas que considera «no autorizadas», y atribuyó parte de los daños a minas, de acuerdo con The New Arab e IranWire. Esa versión no ha sido verificada de forma independiente.

[EN DESARROLLO] Las cifras de buques alcanzados difieren según la fuente y el periodo contado, porque varios barcos apagan sus transpondedores y las afirmaciones iraníes no siempre coinciden con los datos verificados. Argus Global 360 no da una cifra única.

## Prima de riesgo, no escasez

[HECHO] Analistas citados por Reuters y The National coinciden en que los ataques agregan una prima de riesgo geopolítico al precio, pero hasta ahora no han provocado una interrupción material del flujo de crudo por Ormuz. Parte del alza también se atribuye a un rebote técnico.

[ANÁLISIS] El mercado sigue atrapado entre la expectativa de sobreoferta para 2027 y el riesgo físico en el Golfo. Mientras los ataques se extiendan a puntos como Fujairah —la ruta alterna que usan los productores del Golfo para esquivar Ormuz—, la prima de riesgo difícilmente desaparecerá.

${INVEST}`,
    context: "Desde la guerra de 2026 en torno a Irán, el tránsito por Ormuz está bajo amenaza; Fujairah se convirtió en un punto clave de transbordo para sacar crudo de la región.",
    whyItMatters: "Por Ormuz pasa cerca de una quinta parte del petróleo que se consume en el mundo; cualquier escalada se traslada rápido a los precios.",
    consequences: "Seguros marítimos más caros, fletes al alza y mayor volatilidad del crudo durante las fiestas de fin de año, con menor liquidez en los mercados.",
    mexicoImpact: "Un crudo más caro mejora los ingresos por exportación de la mezcla mexicana, pero encarece las gasolinas importadas y el costo fiscal de contener sus precios.",
    mapEvent: { lat: 25.1288, lng: 56.3265, kind: "tension", label: "Ataques a buques tanque frente a Fujairah" },
    heroImage: photo("ormuz", "Mapa del estrecho de Ormuz. Imagen de referencia, no de los incidentes."),
    sources: [
      src("CNBC — Brent oil holds near $90 as Iranian tanker attacks spread beyond Strait of Hormuz", "https://www.cnbc.com/2026/12/18/oil-prices-brent-wti-crude-iran-war.html"),
      src("The National — Oil prices on pace for 5 per cent weekly gain as Iran escalates Hormuz attacks", "https://www.thenationalnews.com/business/energy/2026/12/18/oil-prices-on-pace-for-5-per-cent-weekly-gain-as-iran-escalates-hormuz-attacks/"),
      src("Reuters vía Yahoo Finance — Oil heads for 5% weekly gain as Middle East tanker attacks reboot risk premium", "https://finance.yahoo.com/energy/articles/oil-heads-5-weekly-gain-043244612.html"),
      src("The New Arab — Iran hits at least eight oil tankers in single day", "https://www.newarab.com/news/iran-hits-least-eight-oil-tankers-single-day"),
      src("IranWire — Eight Tankers Attacked in a Single Day Across the Middle East", "https://iranwire.com/en/news/161750-eight-tankers-attacked-in-a-single-day-across-the-middle-east"),
    ],
    authorName: DESK, authorRole: "Energía",
  },
  // ───────────── ORO ─────────────
  {
    at: "2026-12-18T12:57:00Z", slug: "oro-cae-alza-banco-de-japon-segunda-perdida-semanal", kind: "noticia",
    title: "El oro cae tras el alza del Banco de Japón y se encamina a su segunda pérdida semanal",
    subtitle: "El metal cotiza en la zona de 3,650 a 3,670 dólares por onza; pesan las expectativas de más alzas de la Fed y un dólar firme.",
    category: "metales-preciosos", regions: ["china-asia-pacifico", "estados-unidos-canada", "mexico"], countries: ["JPN", "USA", "MEX"], tags: ["oro", "Banco de Japón", "Reserva Federal", "dólar"],
    summary: [
      "El oro spot retrocedía el viernes y se ubicaba en la franja de 3,650 a 3,672 dólares por onza, según la plaza y la hora.",
      "Va por su segunda semana consecutiva de pérdidas.",
      "El factor principal son las apuestas de nuevas alzas de la Reserva Federal; el Banco de Japón sumó presión al subir su tasa a 1.5%.",
    ],
    body: `[HECHO] El precio del oro bajaba este viernes 18 de diciembre después de que el Banco de Japón elevó su tasa de interés a 1.5%. Bloomberg Línea reportó el oro al contado en 3,671.96 dólares por onza, con una baja de 0.6%, a media tarde en Singapur, mientras que Gulf News lo situó más tarde en 3,651.32 dólares en Dubái, con una caída de 1.65%.

[EN DESARROLLO] Las cifras difieren por la hora y la plaza de cada reporte, por lo que Argus Global 360 no da una cotización única. Consulte el panel de precios de esta página para el dato más reciente.

[HECHO] El metal se encamina a su segunda pérdida semanal consecutiva, según FXStreet, Investing.com y Bloomberg Línea.

## Qué lo presiona

[HECHO] Los reportes coinciden en que el principal lastre son las señales de funcionarios de la Reserva Federal a favor de nuevas alzas de tasas, ante una inflación persistente en EE. UU., según Investing.com y FXStreet. La Fed subió su tasa el 9 de diciembre al rango de 4.00% a 4.25%.

[HECHO] El Banco de Japón realizó este viernes su tercera alza del año, y el BCE subió sus tasas el jueves. Gulf News atribuyó parte de la baja del oro a ese endurecimiento global de la política monetaria.

[ANÁLISIS] El oro no paga intereses, así que cada alza de tasas eleva el costo de oportunidad de mantenerlo. La semana combinó tres bancos centrales endureciendo su política y un dólar fuerte: un entorno adverso para el metal, pese a que las tensiones en el Golfo suelen favorecerlo como refugio.

${INVEST}`,
    context: "El oro alcanzó máximos históricos a inicios de 2026 y desde entonces oscila con las expectativas sobre la Fed y con las tensiones en Medio Oriente.",
    whyItMatters: "El oro es referencia de refugio para inversionistas y reservas de bancos centrales; su precio refleja el apetito por riesgo y la expectativa de tasas.",
    consequences: "Si la Fed confirma más alzas en 2027, el metal podría seguir bajo presión; un recrudecimiento en el Golfo podría compensarlo parcialmente.",
    mexicoImpact: "México es un productor relevante de metales preciosos; el precio del oro influye en la actividad minera y en el valor en pesos de las monedas y lingotes que compran los ahorradores.",
    heroImage: photo("orobdf", "Lingote y barra de oro en el Banco de Francia. Foto de archivo."),
    sources: [
      src("Bloomberg Línea — El oro cae tras nueva subida de tasas del Banco de Japón y se encamina a segunda pérdida semanal", "https://www.bloomberglinea.com/mercados/el-oro-cae-tras-nueva-subida-de-tasas-del-banco-de-japon-y-se-encamina-a-segunda-perdida-semanal/"),
      src("Gulf News — Gold slips as Japan's rate hike fuels global tightening", "https://gulfnews.com/business/retail/gold-slips-as-japans-rate-hike-fuels-global-tightening-1.500788628"),
      src("FXStreet — Gold heads for second straight weekly loss amid hawkish Fed outlook", "https://www.fxstreet.com/news/gold-heads-for-second-straight-weekly-loss-amid-hawkish-fed-outlook-202612181107"),
      src("Investing.com — Gold heads for second weekly loss as Fed rate hike bets weigh on bullion", "https://ph.investing.com/news/commodities-news/gold-heads-for-second-weekly-loss-as-fed-rate-hike-bets-weigh-on-bullion-2760012"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  // ───────────── MÉXICO ─────────────
  {
    at: "2026-12-18T12:58:00Z", eventDate: "2026-12-17T18:00:00Z", slug: "samuel-garcia-niega-viaje-texas-uif-lista-personas-bloqueadas", kind: "noticia",
    title: "Samuel García niega haberse ido a Texas: «Ando jalando en Nuevo León»",
    subtitle: "El gobernador respondió a los rumores tras no acudir a la ASF y en medio del bloqueo de cuentas de 16 personas y empresas ordenado por la UIF.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX", "USA"], tags: ["Samuel García", "Nuevo León", "UIF", "ASF", "Movimiento Ciudadano"],
    summary: [
      "El gobernador de Nuevo León negó en redes sociales haber salido del país y dijo que sigue trabajando en el estado.",
      "Los rumores surgieron después de que no acudió a la ASF, que le iba a notificar un procedimiento de responsabilidad administrativa.",
      "Hacienda informó que la UIF agregó a 16 personas y empresas a la Lista de Personas Bloqueadas a petición de la ASF; no publicó sus nombres.",
    ],
    body: `[HECHO] El gobernador de Nuevo León, Samuel García, negó el jueves 17 de diciembre haber viajado a Texas. En un mensaje en redes sociales respondió a quienes aseguraban que había salido del país con la frase «Yo ando jalando en Nuevo León», según El Financiero, Proceso y Debate.

[HECHO] Los rumores surgieron después de que el mandatario no se presentó el miércoles en las oficinas de la Auditoría Superior de la Federación (ASF), donde se le iba a notificar un procedimiento de responsabilidad administrativa, de acuerdo con Proceso y La Razón.

[DECLARACIÓN: Samuel García, gobernador de Nuevo León] García sostuvo que las investigaciones en su contra tienen fines electorales, acusó al Gobierno federal y a Morena de usarlas políticamente y anunció que recurrirá a los medios de defensa legales, según El Financiero y Debate.

## El bloqueo de cuentas

[HECHO] La Secretaría de Hacienda informó que la Unidad de Inteligencia Financiera (UIF) incorporó a 16 personas físicas y morales a la Lista de Personas Bloqueadas, de las cuales siete ya figuraban en ella, a solicitud de la ASF, que envió seis oficios el 11 de diciembre, según UnoTV y SDP Noticias. Hacienda describió el bloqueo como una medida preventiva.

[EN DESARROLLO] Varios medios, entre ellos Debate y Contralínea, reportan que el nombre del gobernador está entre los bloqueados, pero Hacienda no publicó la lista de nombres y García ha negado que sus cuentas estén congeladas. Las versiones no coinciden, por lo que Argus Global 360 no da el dato por confirmado.

[HECHO] En la conferencia del 16 de diciembre, la presidenta Claudia Sheinbaum dijo que la inmovilización fue solicitada por la ASF y que corresponde al propio García decidir si se separa del cargo, según Eje Central y Zócalo.

[ANÁLISIS] El caso se ha convertido en un pulso entre la Federación y el principal gobernador de Movimiento Ciudadano rumbo a las elecciones intermedias de 2027. El siguiente punto a vigilar es si la ASF logra notificar formalmente el procedimiento y si la UIF o Hacienda precisan a quiénes alcanza el bloqueo.`,
    context: "La ASF pidió a mediados de diciembre a la UIF bloquear cuentas de dos gobernadores, uno en funciones y otro con licencia, por observaciones en el uso de recursos públicos.",
    whyItMatters: "Involucra a órganos de fiscalización federales y al gobernador de uno de los estados más importantes para la economía del país.",
    consequences: "Un procedimiento formal podría derivar en sanciones administrativas; la disputa política puede escalar en el arranque del año electoral.",
    mexicoImpact: "La tensión entre la Federación y Nuevo León puede afectar la coordinación en temas de inversión, seguridad y agua en el estado.",
    mapEvent: { lat: 25.6866, lng: -100.3161, kind: "evento", label: "Caso Samuel García" },
    heroImage: photo("monterrey", "Palacio de Gobierno de Nuevo León, en Monterrey. Foto de archivo."),
    sources: [
      src("El Financiero — 'Ando jalando en Nuevo León': Samuel García niega viaje a Texas luego de que UIF congelara sus cuentas", "https://www.elfinanciero.com.mx/estados/2026/12/17/samuel-garcia-niega-viaje-a-texas-luego-de-que-uif-congelara-sus-cuentas-ando-jalando-en-nuevo-leon/"),
      src("Proceso — Samuel García niega haberse ido a Texas: 'Quién sabe qué habrán visto'", "https://www.proceso.com.mx/nacional/politica/2026/12/17/samuel-garcia-niega-haberse-ido-a-texas-quien-sabe-que-habran-visto-385672.html"),
      src("Debate — Samuel García niega viaje a Texas tras bloqueo de cuentas y responde a polémica con la ASF", "https://www.debate.com.mx/monterrey/samuel-garcia-niega-viaje-a-texas-tras-bloqueo-de-cuentas-y-responde-a-polemica-con-la-asf-20261217-0193.html"),
      src("La Razón — Samuel García desmiente presunta salida del país tras acciones de la ASF y la UIF", "https://www.razon.com.mx/mexico/2026/12/17/ando-jalando-en-nuevo-leon-samuel-garcia-desmiente-presunta-salida-del-pais-tras-acciones-de-la-asf-y-la-uif/"),
      src("UnoTV — Caso Samuel García: UIF confirma bloqueo de cuentas de cinco personas en Nuevo León", "https://www.unotv.com/nacional/caso-samuel-garcia-uif-confirma-bloqueo-de-cuentas-de-cinco-personas-en-nuevo-leon/"),
      src("SDP Noticias — UIF incorpora a 16 personas y empresas a la Lista de Personas Bloqueadas", "https://www.sdpnoticias.com/mexico/uif-incorpora-a-16-personas-y-empresas-a-la-lista-de-personas-bloqueadas/"),
      src("Debate — UIF confirma bloqueo de cuentas de Samuel García, Rubén Rocha y Guadalupe Taddei", "https://www.debate.com.mx/politica/uif-confirma-bloqueo-de-cuentas-de-samuel-garcia-ruben-rocha-y-guadalupe-taddei-20261215-0037.html"),
      src("Eje Central — ¿Qué anunció Sheinbaum hoy? Ley de rentas, fracking y el caso contra Samuel García", "https://www.ejecentral.com.mx/nuestro-eje/que-anuncio-sheinbaum-hoy-respalda-la-ley-de-rentas-el-fracking-y-hablo-del-caso-contra-samuel-garcia"),
      src("Zócalo — Deja Sheinbaum en Samuel García decisión de separarse del cargo por investigaciones", "https://www.zocalo.com.mx/deja-sheinbaum-en-samuel-garcia-decision-de-separarse-del-cargo-por-investigaciones"),
    ],
    authorName: DESK, authorRole: "Política mexicana",
  },
  // ───────────── COMERCIO ─────────────
  {
    at: "2026-12-18T12:59:00Z", eventDate: "2026-12-16T20:00:00Z", slug: "ebrard-negocia-eu-reducir-aranceles-autos-acero-tmec-no-en-riesgo", kind: "noticia",
    title: "Ebrard negocia con EE. UU. bajar aranceles a autos y acero; asegura que el T-MEC no está en riesgo",
    subtitle: "México busca que el arancel a sus vehículos baje de 25% a 15%, como el que pagan la Unión Europea, Japón y Corea del Sur.",
    category: "comercio", regions: ["mexico", "estados-unidos-canada"], countries: ["MEX", "USA"], tags: ["Marcelo Ebrard", "aranceles", "T-MEC", "acero", "automotriz", "Sección 232"],
    summary: [
      "El secretario de Economía dijo que la negociación se centra en los aranceles de las secciones 232 y 301, que considera «excepciones» al tratado.",
      "México pide reducir de 25% a 15% el arancel a sus vehículos y cuestiona el de 50% al acero y al aluminio.",
      "Ebrard descartó riesgos para la continuidad del T-MEC.",
    ],
    body: `[HECHO] El secretario de Economía, Marcelo Ebrard, informó que México mantiene negociaciones permanentes con Estados Unidos para reducir los aranceles que Washington aplica a productos mexicanos fuera de las reglas del T-MEC, según El Financiero, El Imparcial y El Tiempo.

[HECHO] La conversación se concentra en los aranceles impuestos bajo las secciones 232 y 301 de la legislación comercial estadounidense. México busca que el arancel a sus vehículos baje de 25% a 15%, para igualarlo con el que pagan la Unión Europea, Japón y Corea del Sur, y cuestiona el arancel de 50% al acero y al aluminio, de acuerdo con El Financiero y El Tiempo.

[DECLARACIÓN: Marcelo Ebrard, secretario de Economía] El funcionario descartó riesgos para la continuidad del T-MEC y explicó que lo que se negocia es reducir las «excepciones» que representan esos aranceles, según El Financiero y El Tiempo.

## Una semana de presión

[HECHO] Las declaraciones llegan días después de que la Oficina del Representante Comercial de EE. UU. (USTR) abriera la puerta a una acción bajo la Sección 301 contra México por presunta sobrecapacidad manufacturera, tema que Argus Global 360 cubrió esta semana, y de que el secretario de Economía anunciara un nuevo viaje a Washington, según El Diario de Chihuahua y El Financiero.

[ANÁLISIS] La estrategia mexicana es separar el tratado —que considera asegurado— de los aranceles sectoriales que Washington impuso por fuera de él. El riesgo es que la nueva investigación por sobrecapacidad se convierta en una tercera vía de aranceles antes de que se resuelvan las dos primeras. La industria automotriz y la siderúrgica, ambas con fuerte presencia en el norte y el Bajío, son las más expuestas.`,
    context: "Washington aplica aranceles sectoriales a autos, acero y aluminio bajo la Sección 232, al margen de las preferencias del T-MEC.",
    whyItMatters: "Estados Unidos es el principal destino de las exportaciones mexicanas, y los autos y el acero están entre los sectores industriales más expuestos a sus aranceles.",
    consequences: "Un acuerdo para bajar los aranceles daría certidumbre a la inversión en 2027; un nuevo arancel por la Sección 301 tendría el efecto contrario.",
    mexicoImpact: "Afecta directamente a las armadoras, a sus proveedores y a las siderúrgicas en Coahuila, Nuevo León, Guanajuato, Puebla y el Estado de México.",
    mapEvent: { lat: 38.8936, lng: -77.0283, kind: "economia", label: "Negociación arancelaria México–EE. UU." },
    heroImage: photo("ustr", "Edificio Winder, sede de la USTR en Washington. Foto de archivo."),
    sources: [
      src("El Financiero — México y EU mantienen negociaciones por aranceles: Ebrard busca reducir 'excepciones' del T-MEC", "https://www.elfinanciero.com.mx/economia/2026/12/17/mexico-y-eu-mantienen-negociaciones-por-aranceles-ebrard-busca-reducir-excepciones-del-t-mec/"),
      src("El Imparcial — México está negociando con Estados Unidos la reducción de aranceles, esto explicó Marcelo Ebrard", "https://www.elimparcial.com/dinero/2026/12/16/mexico-esta-negociando-con-estados-unidos-la-reduccion-de-aranceles-esto-explico-marcelo-ebrard/"),
      src("El Tiempo — Ebrard descarta riesgos para el T-MEC; México busca reducir aranceles de EU a autos y acero", "https://eltiempomx.com/noticia/2026/ebrard-descarta-riesgos-para-el-t-mec-mexico-busca-reducir-aranceles-de-eu-a-autos-y-acero.html"),
      src("El Diario de Chihuahua — Vuelve Ebrard a Washington ante amago de nuevos aranceles", "https://www.eldiariodechihuahua.mx/nacional/2026/dec/17/vuelve-ebrard-a-washington-ante-amago-de-nuevos-aranceles-866619.html"),
      src("El Financiero — Ebrard pide a EU respuesta sobre aranceles antes de que Sheinbaum se suba al avión para el G20", "https://www.elfinanciero.com.mx/economia/2026/12/10/ebrard-pide-a-eu-respuesta-sobre-aranceles-antes-de-que-sheinbaum-se-suba-al-avion-para-el-g20/"),
    ],
    authorName: DESK, authorRole: "Comercio",
  },
];

export default day;
