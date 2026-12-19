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
  // ───────────── RUSIA-UCRANIA ─────────────
  {
    at: "2026-12-18T19:55:00Z", slug: "ucrania-ataca-puente-kerch-crimea-antes-treguas-navidenas", kind: "noticia",
    title: "Ucrania vuelve a atacar el puente de Crimea a una semana de las treguas navideñas",
    subtitle: "El tránsito por el puente de Kerch se suspendió; Moscú no detalló los daños y los reportes sobre el estado de la estructura no coinciden.",
    category: "rusia-ucrania", regions: ["rusia-ucrania", "europa"], countries: ["UKR", "RUS", "USA"], tags: ["Ucrania", "Rusia", "Crimea", "puente de Kerch", "tregua", "Zelensky"],
    summary: [
      "Ucrania atacó el viernes el puente que une a Rusia con la península de Crimea, según el gobernador instalado por Moscú, Serguéi Aksiónov.",
      "El tránsito se suspendió; más tarde el Ministerio de Transporte ruso informó que se reanudó el paso de trenes.",
      "El ataque ocurre días antes de tres treguas de 48 horas pactadas entre el 24 de diciembre y el 8 de enero, a instancias de Donald Trump.",
    ],
    body: `[HECHO] Ucrania atacó la madrugada de este viernes 18 de diciembre el puente de Kerch, que conecta el territorio ruso con la península de Crimea, según informó en Telegram el gobernador de Crimea instalado por Moscú, Serguéi Aksiónov, de acuerdo con Reuters, AP y UPI. Aksiónov dijo que el tránsito vehicular se suspendió mientras los servicios de emergencia trabajaban en el lugar, sin dar detalles de daños.

[HECHO] Más tarde, el Ministerio de Transporte de Rusia informó que se reanudó el tráfico ferroviario en el puente, según Kyiv Post y ABC News.

[EN DESARROLLO] Los reportes no coinciden sobre el estado de la estructura: algunos medios citan imágenes en las que el arco principal sigue en pie y otros hablan de un tramo carretero dañado. Kyiv Post atribuyó el ataque a misiles Neptune con base en canales de monitoreo locales, versión que no ha sido confirmada. Argus Global 360 no da un saldo de daños hasta que haya confirmación independiente. Las autoridades ucranianas no habían comentado el ataque al momento de los reportes.

## No es la primera vez

[HECHO] El mes pasado, Ucrania destruyó parte del tramo carretero central del puente, y el presidente ruso Vladimir Putin prometió responder con dureza, según Reuters y Türkiye Today. El puente, inaugurado en 2018, es la principal vía terrestre de abastecimiento entre Rusia y Crimea, península que Moscú se anexó en 2014.

## Las treguas que vienen

[HECHO] A instancias del presidente estadounidense Donald Trump, Rusia y Ucrania acordaron tres treguas separadas de 48 horas entre el 24 de diciembre y el 8 de enero, que coinciden con la Navidad occidental, el Año Nuevo y la Navidad ortodoxa, según Reuters, NBC News y Ynet. Rusia dijo que las treguas se extenderían al mar Negro siempre que Ucrania no ataque ahí.

[DECLARACIÓN: Volodímir Zelensky, presidente de Ucrania] Zelensky dijo que propuso a Trump intentar extender el cese al fuego más allá del 8 de enero «si es factible», y añadió: «Lo discutimos; ya veremos», según Reuters y NBC News.

[HECHO] Ninguna de las partes dijo si el ataque al puente afectará las treguas previstas, de acuerdo con Reuters.

## Qué sigue

[ANÁLISIS] El ataque muestra que, a días de las pausas navideñas, ambos bandos siguen buscando ventajas militares. El primer periodo de 48 horas, a partir del 24 de diciembre, será la prueba de si las treguas negociadas por Washington se sostienen o si un incidente como este sirve de pretexto para romperlas.`,
    context: "El puente de Kerch ha sido blanco de Ucrania en 2022, 2023 y noviembre de 2026; es la principal ruta logística de Rusia hacia Crimea.",
    whyItMatters: "Las treguas navideñas son el primer cese al fuego pactado en meses; cualquier escalada puede descarrilarlas.",
    consequences: "Si las pausas se cumplen, podrían abrir la puerta a una extensión después del 8 de enero, como pidió Zelensky.",
    mexicoImpact: "Un alivio en la guerra moderaría la presión sobre los precios de granos, fertilizantes y energía que México importa; una escalada tendría el efecto contrario.",
    mapEvent: { lat: 45.3075, lng: 36.5106, kind: "conflicto", label: "Puente de Kerch (Crimea)" },
    sources: [
      src("Reuters vía WTVB — Ukraine attacks Crimean Bridge, Moscow-installed official says", "https://wtvbam.com/2026/12/18/ukraine-attacks-crimean-bridge-moscow-installed-official-says/"),
      src("AP vía Local10 — Ukraine strikes the Kerch Bridge in Crimea again, a Russia-appointed official says", "https://www.local10.com/news/world/2026/12/18/ukraine-strikes-the-kerch-bridge-in-crimea-again-a-russia-appointed-official-says/"),
      src("UPI — Ukrainian forces attack Crimean Bridge, traffic suspended", "https://www.upi.com/Top_News/World-News/2026/12/18/Ukraine-targets-Crimea-Bridge-again/5161797593448/"),
      src("Kyiv Post — Kerch Bridge Reportedly Struck by Ukraine's Neptune Missiles Overnight", "https://www.kyivpost.com/post/93304"),
      src("ABC News — Crimean Bridge shut down following reported overnight attack", "https://abcnews.com/International/crimean-bridge-shut-reported-overnight-attack/story?id=139031078"),
      src("NBC News — Ukraine attacks Putin's prized Crimean Bridge ahead of holiday ceasefires", "https://www.nbcnews.com/world/russia/russia-ukraine-war-putin-crimea-kerch-bridge-attack-ceasefires-rcna615307"),
      src("Ynet — Ukraine strikes Putin's key Crimea bridge as Zelensky seeks extended ceasefire", "https://www.ynetnews.com/article/rjzej1mwmx"),
      src("Türkiye Today — Crimean Bridge hit again weeks after road span destroyed", "https://www.turkiyetoday.com/world/crimean-bridge-hit-again-weeks-after-road-span-destroyed-3234770"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  // ───────────── COMERCIO ─────────────
  {
    at: "2026-12-18T19:56:00Z", eventDate: "2026-12-17T08:00:00Z", slug: "china-confirma-extension-tregua-comercial-eu-10-enero", kind: "noticia",
    title: "China confirma que extenderá con EE. UU. la tregua comercial que vence el 10 de enero",
    subtitle: "El Ministerio de Comercio no dio una nueva fecha de vencimiento ni detalles de los términos; las disputas por chips y tierras raras siguen abiertas.",
    category: "comercio", regions: ["china-asia-pacifico", "estados-unidos-canada", "mexico"], countries: ["CHN", "USA", "MEX"], tags: ["China", "Estados Unidos", "aranceles", "tregua comercial", "tierras raras", "Kuala Lumpur"],
    summary: [
      "El Ministerio de Comercio de China dijo que los equipos negociadores de ambos países ejecutarán una nueva extensión de los acuerdos de Kuala Lumpur.",
      "La tregua vigente vence el 10 de enero de 2027; Pekín no anunció la nueva fecha ni los términos.",
      "El arreglo limita los aranceles de EE. UU. a productos chinos e incluye exenciones chinas a controles de exportación de minerales críticos.",
    ],
    body: `[HECHO] El Ministerio de Comercio de China confirmó el jueves 17 de diciembre que trabaja con Estados Unidos para extender la tregua comercial entre ambos países, que vence el 10 de enero de 2027, según AP (vía Fortune), el South China Morning Post y China Daily.

[DECLARACIÓN: Huang Ling, portavoz del Ministerio de Comercio de China] En su conferencia regular, Huang dijo que los equipos negociadores de los dos países llevarán a cabo una nueva extensión de los arreglos alcanzados en las consultas económicas y comerciales de Kuala Lumpur, y que ambas partes mantendrán la comunicación, de acuerdo con el South China Morning Post y China Daily.

[HECHO] El ministerio no dio una nueva fecha de vencimiento ni detalló los términos de la extensión, según AP e IBTimes.

## Qué cubre la tregua

[HECHO] Los arreglos de Kuala Lumpur, de octubre de 2025, impiden que los aranceles estadounidenses a bienes chinos suban por encima de una tasa acordada de 20% e incluyen exenciones de Pekín a sus controles de exportación de minerales críticos, entre ellos algunas tierras raras, según AP y el South China Morning Post.

[HECHO] El anuncio se produjo tras un encuentro entre los presidentes Donald Trump y Xi Jinping en la cumbre del G20 en Miami, según el South China Morning Post y China Daily.

## Las fricciones que quedan

[HECHO] Las disputas sobre chips y minerales siguen sin resolverse. Legisladores estadounidenses investigan el papel del gobierno de Trump en cómo llegaron a China chips de Nvidia, lo que hace poco probable que se levanten restricciones tecnológicas, según AP y el South China Morning Post. Argus Global 360 reportó el 17 de diciembre la audiencia del secretario de Comercio, Howard Lutnick, en el Senado sobre ese tema.

## Qué sigue

[ANÁLISIS] Una extensión de corto plazo evita, por ahora, un regreso a la escalada arancelaria de 2025, pero no resuelve el fondo: tecnología, tierras raras y exceso de capacidad industrial. El mercado esperará la fecha y la letra fina antes del 10 de enero.`,
    context: "La guerra arancelaria de 2025 llevó los gravámenes entre EE. UU. y China a niveles récord antes de la tregua de Kuala Lumpur, en octubre de ese año.",
    whyItMatters: "EE. UU. y China son las dos mayores economías; una tregua estable reduce la incertidumbre para las cadenas de suministro globales.",
    consequences: "Sin extensión, los aranceles podrían volver a subir en enero y Pekín podría reactivar controles sobre tierras raras.",
    mexicoImpact: "México compite con China por el mercado estadounidense; una tregua prolongada reduce la ventaja arancelaria relativa de los productos mexicanos, aunque da estabilidad a las cadenas que usan insumos chinos.",
    mapEvent: { lat: 39.9042, lng: 116.4074, kind: "diplomacia", label: "Ministerio de Comercio de China, Pekín" },
    sources: [
      src("AP vía Fortune — China confirms it's working with the U.S. to extend fragile trade truce ahead of Jan. 10 deadline", "https://fortune.com/2026/12/18/china-confirms-its-working-with-the-u-s-to-extend-fragile-trade-truce-ahead-of-jan-10-deadline"),
      src("South China Morning Post — Beijing says US, China to extend trade truce as chip, rare earth disputes linger", "https://www.scmp.com/economy/global-economy/article/3378449/beijing-confirms-further-extension-us-china-trade-truce"),
      src("China Daily — Beijing, Washington work to further extend tariff truce", "https://www.chinadaily.com.cn/a/202612/18/WS6b247589e4b03ebf851a2f8c.html"),
      src("IBTimes — China Confirms Plans to Extend US Trade Truce as January Deadline Approaches", "https://cn.ibtimes.com/china-us-trade-truce-extension-talks-1812991"),
    ],
    authorName: DESK, authorRole: "Comercio",
  },
  // ───────────── ECONOMÍA MÉXICO ─────────────
  {
    at: "2026-12-18T19:57:00Z", eventDate: "2026-12-18T12:00:00Z", slug: "inegi-ioae-economia-habria-crecido-2-8-noviembre", kind: "noticia",
    title: "La economía mexicana habría crecido 2.8% anual en noviembre, estima el INEGI",
    subtitle: "El Indicador Oportuno anticipa, sin embargo, una ligera baja de 0.1% frente a octubre.",
    category: "economia", regions: ["mexico"], countries: ["MEX"], tags: ["INEGI", "IOAE", "IGAE", "crecimiento", "economía mexicana"],
    summary: [
      "El Indicador Oportuno de la Actividad Económica (IOAE) anticipa un crecimiento anual de 2.8% en noviembre de 2026.",
      "A tasa mensual, la actividad habría retrocedido 0.1% frente a octubre.",
      "Es una estimación adelantada; el dato definitivo del IGAE se publicará en enero.",
    ],
    body: `[HECHO] La actividad económica de México habría crecido 2.8% anual en noviembre de 2026, según el Indicador Oportuno de la Actividad Económica (IOAE) que publicó este viernes 18 de diciembre el INEGI, de acuerdo con el boletín del instituto, T21 y El Diario del Noroeste.

[HECHO] Frente a octubre, el indicador anticipa un retroceso de 0.1% en el Indicador Global de la Actividad Económica (IGAE), según el INEGI y T21.

[HECHO] Para octubre, el IOAE había estimado un crecimiento anual de 2.3%, según el boletín previo del INEGI y la revista Siempre!. El IOAE es una estimación estadística adelantada que no sustituye al cálculo tradicional del IGAE, advierte el propio instituto.

## Cómo leer el dato

[ANÁLISIS] Un crecimiento anual cercano a 3% con una pausa mensual sugiere que la economía mantiene un ritmo moderado hacia el cierre del año, apoyada en una base de comparación baja de 2025. La caída mensual, aunque pequeña, coincide con un entorno de tasas altas: Banxico mantuvo su tasa en 6.25% el 17 de diciembre, y los bancos centrales de EE. UU., Europa y Japón han endurecido su política en las últimas semanas.

[ANÁLISIS] El dato llega un día después de que la CEPAL elevara su pronóstico de crecimiento para México a 1.9% en 2026, como informó Argus Global 360. Si se confirma, noviembre reforzaría la idea de un cierre de año mejor que el previsto a mediados de 2026.

## Qué sigue

[HECHO] El INEGI publicará el IGAE observado de noviembre en enero de 2027, según su calendario de difusión. Ese dato confirmará o corregirá la estimación.`,
    context: "El IOAE combina indicadores adelantados y técnicas estadísticas para anticipar el IGAE, la medición mensual más amplia de la economía mexicana.",
    whyItMatters: "Es la primera lectura sobre el desempeño económico de noviembre y la usan Banxico y los analistas para ajustar sus pronósticos.",
    consequences: "Un crecimiento sostenido da margen a Banxico para mantener su postura; una caída mensual repetida en diciembre encendería alertas.",
    mexicoImpact: "El ritmo de la actividad incide en empleo, recaudación y en las decisiones de inversión de empresas mexicanas.",
    mapEvent: { lat: 21.8566, lng: -102.2849, kind: "economia", label: "INEGI, Aguascalientes" },
    sources: [
      src("INEGI — Indicador Oportuno de la Actividad Económica (IOAE), noviembre de 2026", "https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2026/ioae/ioae2026_11.pdf", "oficial"),
      src("T21 — Perfilan avance anual de economía mexicana en noviembre", "https://t21.com.mx/perfilan-avance-anual-de-economia-mexicana-en-noviembre/"),
      src("El Diario del Noroeste — Crece 2.8% actividad económica de México en noviembre", "https://eldiariodelnoroeste.mx/noticias/2026/dec/18/crece-28-actividad-economica-de-mexico-en-noviembre-866816.html"),
      src("INEGI — Boletín IOAE de octubre de 2026", "https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2026/ioae/ioae2026_10.pdf", "oficial"),
      src("Siempre! — INEGI anticipa alza anual de 2.3% en octubre", "https://www.siempre.mx/2026/11/inegi-anticipa-alza-anual-de-2-3-en-octubre/"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
  // ───────────── POLÍTICA MEXICANA ─────────────
  {
    at: "2026-12-18T19:58:00Z", eventDate: "2026-12-18T13:30:00Z", slug: "sheinbaum-suspende-mananera-24-25-diciembre-tigres-del-norte", kind: "breve",
    title: "Sheinbaum no dará mañanera el 24 ni el 25 de diciembre; dedica la del viernes a Los Tigres del Norte",
    subtitle: "Por el Día Internacional del Migrante, la presidenta homenajeó al grupo por sus 50 años y suprimió la ronda de preguntas.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["Claudia Sheinbaum", "mañanera", "Los Tigres del Norte", "migrantes", "Navidad"],
    summary: [
      "La presidenta anunció que no habrá conferencia matutina el jueves 24 ni el viernes 25 de diciembre por Nochebuena y Navidad.",
      "La mañanera del 18 de diciembre se dedicó al Día Internacional del Migrante, con Los Tigres del Norte como invitados.",
      "No hubo sesión de preguntas de la prensa; fue una de las conferencias más cortas del sexenio.",
    ],
    body: `[HECHO] La presidenta Claudia Sheinbaum anunció este viernes 18 de diciembre que no habrá conferencia matutina el jueves 24 ni el viernes 25 de diciembre, con motivo de la Nochebuena y la Navidad, según La Jornada e Infobae. Como lo hizo el año pasado, suspenderá la mañanera en esas fechas.

[HECHO] La conferencia de este viernes se dedicó al Día Internacional del Migrante, que se conmemora cada 18 de diciembre, y contó con la presencia de Los Tigres del Norte, a quienes la presidenta rindió homenaje por sus 50 años de trayectoria, según Proceso, El Financiero e Infobae.

[HECHO] Para dar espacio al homenaje, Sheinbaum canceló la sesión de preguntas y respuestas con la prensa, informaron Proceso y El Independiente. La conferencia duró menos de media hora; medios como Zócalo la describieron como la más corta del sexenio.

[EN DESARROLLO] Los reportes no coinciden en el calendario de conferencias del resto de las fiestas, en particular el 31 de diciembre y el 1 de enero, que no fueron confirmados formalmente. Argus Global 360 actualizará cuando Presidencia lo precise.

[ANÁLISIS] Dedicar la conferencia a una de las agrupaciones más asociadas con la migración mexicana a Estados Unidos es un mensaje político en un momento de deportaciones y endurecimiento migratorio en ese país. Las remesas siguen siendo una de las principales fuentes de divisas de México.`,
    context: "La mañanera es el principal espacio de comunicación del gobierno federal; se realiza de lunes a viernes en Palacio Nacional.",
    whyItMatters: "La suspensión de la ronda de preguntas y las pausas navideñas reducen los espacios de interlocución directa entre la prensa y la presidenta.",
    consequences: "La agenda informativa del gobierno se concentrará en giras y comunicados durante los días festivos.",
    mexicoImpact: "Millones de familias mexicanas dependen de migrantes en EE. UU.; el mensaje busca reconocer a esa comunidad en plena temporada de envíos y visitas decembrinas.",
    heroImage: photo("zocalo", "Zócalo de la Ciudad de México y Palacio Nacional, sede de las conferencias matutinas. Foto de archivo, no de la conferencia del 18 de diciembre."),
    sources: [
      src("La Jornada — Sheinbaum anuncia que por festejos navideños no habrá mañanera el 24 ni el 25 de diciembre", "https://www.jornada.com.mx/noticia/2026/12/18/politica/sheinbaum-anuncia-que-por-festejos-navidenos-no-habra-mananera-el-24-ni-el-25-de-diciembre-les-dare-vacaciones"),
      src("Infobae — Sheinbaum suspenderá 'La Mañanera' para celebrar Navidad", "https://www.infobae.com/mexico/2026/12/18/sheinbaum-suspendera-la-mananera-par-celebrar-navidad-visitara-estados-en-temporada-vacacional/"),
      src("Proceso — Sheinbaum dedica la mañanera a Los Tigres del Norte; cancela sesión de preguntas", "https://www.proceso.com.mx/nacional/2026/12/18/sheinbaum-dedica-la-mananera-a-los-tigres-del-norte-cancela-sesion-de-preguntas-385693.html"),
      src("El Financiero — 'La jefa de jefas, señores': Los Tigres del Norte en la mañanera por Día del Migrante", "https://www.elfinanciero.com.mx/nacional/2026/12/18/claudia-sheinbaum-mananera-temas-hoy-18-de-diciembre-de-2026-en-vivo/"),
      src("El Independiente — Sheinbaum cancela preguntas de la mañanera para homenajear a Los Tigres del Norte", "https://elindependiente.mx/nacional/2026/12/18/sheinbaum-cancela-preguntas-de-la-mananera-para-homenajear-a-los-tigres-del-norte/"),
      src("Zócalo — Sheinbaum encabeza la mañanera más corta de su sexenio y homenajea a Los Tigres del Norte", "https://www.zocalo.com.mx/con-27-minutos-sheinbaum-encabeza-la-mananera-mas-corta-de-su-sexenio-y-homenajea-a-los-tigres-del-norte"),
    ],
    authorName: DESK, authorRole: "Política",
  },
  // ───────────── MERCADOS (noche) ─────────────
  {
    at: "2026-12-19T01:54:00Z", eventDate: "2026-12-18T21:00:00Z", slug: "wall-street-sp500-cierra-7301-tercera-alza-semana-3-3-por-ciento", kind: "noticia",
    title: "Wall Street cierra la semana en alza: el S&P 500 sube 1.5% y termina en 7,301 puntos",
    subtitle: "Tercera sesión consecutiva de ganancias; el S&P avanza 3.3% en la semana y el Nasdaq, cerca de 5.5%. Micron cae más de 6% pese a ventas récord.",
    category: "trading", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "MEX"], tags: ["Wall Street", "S&P 500", "Nasdaq", "Dow Jones", "Micron", "vencimiento de opciones"],
    summary: [
      "El S&P 500 subió 1.5% a 7,301.33 puntos; el Dow Jones, 1.2% a 49,574.63, y el Nasdaq, 1.9% a 24,888.18.",
      "En la semana el S&P 500 ganó 3.3%, con lo que borró las pérdidas de inicios de semana.",
      "Micron cayó cerca de 6.2% pese a reportar ingresos récord, por su pronóstico y costos.",
    ],
    body: `[HECHO] Los tres principales índices de Wall Street cerraron al alza este viernes 18 de diciembre por tercera sesión consecutiva, según el resumen de cierre de AP (vía The Seattle Times), Yahoo Finanzas y The Company Chronicle. El S&P 500 subió 104.73 puntos, o 1.5%, a 7,301.33; el Dow Jones Industrial ganó 600.84 puntos, o 1.2%, a 49,574.63, y el Nasdaq Compuesto avanzó 468 puntos, o 1.9%, a 24,888.18. El Russell 2000, de empresas pequeñas, sumó 0.7%, a 2,687.17.

[HECHO] En el balance semanal, el S&P 500 ganó 3.3%, según AP y The Company Chronicle, y en lo que va de 2026 acumula un alza de 6.7%, de acuerdo con AP. Seeking Alpha y Yahoo Finanzas reportaron que el Nasdaq sumó alrededor de 5.5% en la semana, después del tropiezo del lunes y el martes por las dudas sobre las ganancias ligadas a la inteligencia artificial.

[HECHO] Micron Technology cayó alrededor de 6.2% en la sesión, según Swingfolio y The Company Chronicle, pese a haber reportado ingresos trimestrales récord. Los inversionistas reaccionaron a su pronóstico y al alza de costos, como explicó Argus Global 360 en su nota del jueves.

[HECHO] La sesión coincidió con el vencimiento trimestral de opciones y futuros, que suele elevar el volumen de operaciones al cierre, según Yahoo Finanzas y Particle.

## Qué sigue

[ANÁLISIS] La semana cerró con un mercado que digirió en pocos días las alzas de tasas del BCE y del Banco de Japón, sin que eso frenara el apetito por tecnología. Con el S&P 500 en la zona de 7,300 y la temporada navideña de bajo volumen por delante, cualquier dato de inflación o de energía puede mover los precios con más fuerza de lo habitual.

${INVEST}`,
    context: "Wall Street venía de un inicio de semana a la baja, con el S&P 500 cayendo 1.3% el martes 15, antes de rebotar con fuerza desde el miércoles.",
    whyItMatters: "El ánimo de Wall Street marca el tono para los mercados emergentes y para el flujo de inversión hacia activos mexicanos.",
    consequences: "Un cierre de año con apetito por riesgo suele favorecer a las monedas emergentes; un revés en tecnología lo revertiría rápido.",
    mexicoImpact: "La Bolsa Mexicana y el peso suelen moverse en la misma dirección que el apetito por riesgo en EE. UU.; las afores y fondos con exposición a acciones estadounidenses también lo resienten.",
    heroImage: photo("nyse", "Piso de remates de la Bolsa de Nueva York. Foto de archivo, no de la sesión del 18 de diciembre."),
    sources: [
      src("AP vía The Seattle Times — How major US stock indexes fared Friday 12/18/2026", "https://www.seattletimes.com/business/how-major-us-stock-indexes-fared-friday-12-18-2026/"),
      src("Yahoo Finance — Stock market today: Dow, S&P 500, Nasdaq extend gains for third day", "https://finance.yahoo.com/markets/live/stock-market-today-friday-december-18-dow-sp-500-nasdaq-micron-141321197.html"),
      src("The Company Chronicle — Stocks close higher a third day: Nasdaq up 1.9%, S&P 500 gains 3.3% on the week", "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026"),
      src("Seeking Alpha — Nasdaq adds 5.5% this week as Wall Street ends in the green", "https://seekingalpha.com/news/4684772-nasdaq-adds-55-this-week-as-wall-street-ends-in-the-green"),
      src("Swingfolio — US Close 18 Dec 2026", "https://swingfolio.com/daily/us/2026-12-18/afternoon"),
      src("Particle — Wall Street rally lifts Nasdaq out of correction", "https://particle.news/story/wall-street-rally-lifts-nasdaq-out-of-correction-as-tech-and-cybersecurity-lead"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  // ───────────── ESTADOS UNIDOS ─────────────
  {
    at: "2026-12-19T01:55:00Z", eventDate: "2026-12-17T20:00:00Z", slug: "congreso-anula-veto-trump-ley-archivos-epstein-415-5-98-1", kind: "noticia",
    title: "El Congreso de EE. UU. anula el veto de Trump y convierte en ley la segunda norma sobre los archivos Epstein",
    subtitle: "La Cámara de Representantes votó 415-5 y el Senado 98-1. Es la primera vez en su segundo mandato que el Congreso revierte un veto de Trump.",
    category: "geopolitica", regions: ["estados-unidos-canada"], countries: ["USA"], tags: ["Donald Trump", "Jeffrey Epstein", "Congreso de EE. UU.", "veto", "Departamento de Justicia"],
    summary: [
      "Trump vetó la ley la noche del miércoles 16, menos de una hora antes de que entrara en vigor sin su firma.",
      "El jueves 17, la Cámara anuló el veto por 415 votos contra 5 y el Senado por 98 contra 1.",
      "La ley permite a víctimas, fiscales estatales y legisladores demandar al Departamento de Justicia si retiene documentos del caso.",
    ],
    body: `[HECHO] El Congreso de Estados Unidos anuló el jueves 17 de diciembre el veto del presidente Donald Trump a la llamada Ley de Transparencia de los Archivos Epstein II, que con ello se convirtió en ley, según NBC News, NPR, CBS News y The Washington Post. La Cámara de Representantes votó 415 a 5 y, horas después, el Senado votó 98 a 1; ambas cifras superan la mayoría de dos tercios que exige la Constitución.

[HECHO] Trump había vetado la iniciativa la noche del miércoles 16, menos de una hora antes de que se convirtiera en ley de forma automática, según NPR y NBC News. Es la primera vez que el Congreso revierte un veto de Trump en su segundo mandato y la primera anulación de un veto presidencial desde enero de 2021, de acuerdo con Axios y The Hill.

[HECHO] El único voto en contra en el Senado fue el del republicano Tommy Tuberville, de Alabama, según Axios y Forbes. En la Cámara votaron en contra cinco republicanos, entre ellos Clay Higgins, Tom McClintock y John Rutherford, de acuerdo con Axios.

## Qué cambia

[HECHO] La nueva ley refuerza la de noviembre de 2025, que obligó al Departamento de Justicia a publicar los registros no clasificados de la investigación contra el delincuente sexual Jeffrey Epstein. Ahora, víctimas, fiscales generales estatales y miembros del Congreso podrán demandar al Departamento si retiene documentos, según NBC News, CBS News y The Hill. La iniciativa había sido aprobada en la Cámara el 1 de diciembre por 419 votos contra 4 y en el Senado por consentimiento unánime.

[DECLARACIÓN: Donald Trump] El presidente calificó la ley de una posible «pesadilla» de cumplir y escribió que la vetará «una y otra vez» si se vuelve a presentar, según Axios y The Hill.

[ANÁLISIS] Que incluso el presidente de la Cámara, Mike Johnson, votara por anular el veto muestra los límites del control de Trump sobre su bancada en un tema con amplio respaldo ciudadano. El golpe llega a menos de un año de las elecciones intermedias de noviembre de 2027.`,
    context: "La primera ley sobre los archivos Epstein se firmó en noviembre de 2025; el Departamento de Justicia dice haber publicado cerca de la mitad de los documentos en su poder.",
    whyItMatters: "Una anulación de veto con votaciones casi unánimes es poco común y refleja tensiones entre la Casa Blanca y el Congreso controlado por su propio partido.",
    consequences: "El Departamento de Justicia enfrentará la posibilidad de demandas si no completa la publicación de los registros.",
    mexicoImpact: "La pérdida de fuerza de Trump ante el Congreso puede influir en otras negociaciones que pasan por el Capitolio, como la revisión del T-MEC y las leyes arancelarias.",
    mapEvent: { lat: 38.8899, lng: -77.0091, kind: "evento", label: "Capitolio de EE. UU." },
    sources: [
      src("NBC News — Congress overrides Trump's veto of the Epstein files enforcement bill", "https://www.nbcnews.com/politics/congress/house-votes-override-trumps-veto-epstein-files-enforcement-bill-rcna615136"),
      src("NPR — Congress overwhelmingly overrides Trump veto and passes second Epstein bill into law", "https://www.npr.org/2026/12/17/nx-s1-6083878/donald-trump-jeffrey-epstein-transparency"),
      src("CBS News — House and Senate override Trump's veto of bill to release more Epstein files", "https://www.cbsnews.com/news/epstein-bill-house-overrides-trump-veto/"),
      src("The Washington Post — Senate joins House in voting to override Trump's veto of Epstein bill", "https://www.washingtonpost.com/politics/2026/12/17/house-votes-override-trumps-veto-epstein-bill-stunning-rebuke/"),
      src("Axios — Congress overrides Trump's Epstein veto", "https://www.axios.com/2026/12/17/trump-veto-override-epstein-house-congress"),
      src("The Hill — Republicans dumbstruck by Trump decision to veto Epstein bill", "https://thehill.com/homenews/house/6289349-trump-veto-epstein-files-overridden/"),
      src("Forbes — Epstein Files Bill Will Become Law As Senate Overrides Trump's Veto In 98-1 Vote", "https://www.forbes.com/sites/alisondurkee/2026/12/17/epstein-files-bill-will-become-law-as-senate-overrides-trumps-veto/"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  // ───────────── ASIA-PACÍFICO ─────────────
  {
    at: "2026-12-19T01:56:00Z", eventDate: "2026-12-17T08:00:00Z", slug: "senado-filipinas-condena-sara-duterte-destituida-inhabilitada", kind: "noticia",
    title: "El Senado de Filipinas condena a la vicepresidenta Sara Duterte: queda destituida e inhabilitada de por vida",
    subtitle: "El tribunal de juicio político la halló culpable por enriquecimiento inexplicable con 15 votos a favor, 4 en contra y una abstención. Su defensa impugna el resultado.",
    category: "geopolitica", regions: ["china-asia-pacifico"], countries: ["PHL"], tags: ["Filipinas", "Sara Duterte", "juicio político", "Ferdinand Marcos Jr.", "elecciones 2028"],
    summary: [
      "El Senado, constituido en tribunal de juicio político, condenó a Sara Duterte el 17 de diciembre por 15 votos contra 4 y una abstención.",
      "La sentencia la destituye y le prohíbe ocupar cargos públicos, lo que le cierra el paso a la elección presidencial de 2028.",
      "El cargo se basó en un presunto patrimonio inexplicable de unos 817 millones de pesos filipinos.",
    ],
    body: `[HECHO] El Senado de Filipinas, constituido en tribunal de juicio político, declaró culpable el jueves 17 de diciembre a la vicepresidenta Sara Duterte por el cargo de enriquecimiento inexplicable, según AP (vía PBS), Philippine Daily Inquirer, ABC News de Australia y la agencia estatal PNA. La votación fue de 15 a favor de la condena, 4 en contra y una abstención.

[HECHO] La sentencia la destituye del cargo y la inhabilita para ocupar puestos públicos, lo que le impide competir en la elección presidencial de 2028, para la que ya era considerada aspirante, según AP, The Diplomat y Arab News. Es la primera vicepresidenta del país condenada en un juicio político y la segunda funcionaria removida por esa vía, después del presidente de la Suprema Corte Renato Corona en 2012, de acuerdo con Inquirer y Philstar.

[HECHO] La acusación se centró en un patrimonio no explicado de alrededor de 817 millones de pesos filipinos entre 2022 y 2025, según el testimonio de un perito forense citado por Daily Tribune y Vera Files. Los fiscales habían retirado otros tres cargos en octubre, informaron Philstar y Arab News.

[DECLARACIÓN: Sheila Sison, abogada principal de la defensa] La defensa sostuvo que la fiscalía no presentó pruebas claras, según Arab News y ABC News. Duterte, que niega cualquier irregularidad, no comentó de inmediato.

[EN DESARROLLO] Los abogados de Duterte cuestionan el umbral de votos aplicado por el Senado y esperaban la sentencia escrita para impugnarla; no se ha confirmado si presentarán un recurso ante la Suprema Corte.

[ANÁLISIS] La condena profundiza la ruptura entre los clanes Marcos y Duterte, aliados en 2022. Sin Sara Duterte en la boleta, la sucesión de 2028 queda abierta, en un país clave en la disputa entre Estados Unidos y China por el mar de China Meridional.`,
    context: "Sara Duterte es hija del expresidente Rodrigo Duterte. Un primer juicio político en su contra fue frenado por la Suprema Corte en julio de 2025; este es el segundo proceso.",
    whyItMatters: "Es la destitución de mayor rango en la historia de Filipinas y reconfigura la carrera presidencial de 2028.",
    consequences: "Se abre una disputa legal sobre la validez del fallo y una recomposición de las alianzas políticas rumbo a 2028.",
    mexicoImpact: "Impacto directo limitado; Filipinas es socio de México en foros del Pacífico y su estabilidad pesa en las rutas comerciales de Asia.",
    mapEvent: { lat: 14.5351, lng: 120.9850, kind: "evento", label: "Senado de Filipinas, Pasay" },
    sources: [
      src("AP vía PBS NewsHour — Philippine senators remove Vice President Sara Duterte from office over unexplained wealth", "https://www.pbs.org/newshour/world/philippine-senators-remove-vice-president-sara-duterte-from-office-over-unexplained-wealth"),
      src("Philippine Daily Inquirer — Sara Duterte found guilty by the Senate impeachment court", "https://newsinfo.inquirer.net/2358384/sara-duterte-ousted-disqualified-from-running-in-2028"),
      src("Philstar — Sara Duterte convicted, barred from office in historic impeachment vote", "https://www.philstar.com/headlines/2026/12/17/2577479/sara-duterte-convicted-barred-office-historic-impeachment-vote"),
      src("ABC News (Australia) — Philippines Senate convicts Vice-President Sara Duterte over unexplained wealth", "https://www.abc.net.au/news/2026-12-17/philippines-vice-president-sara-duterte-impeachment-vote/107509604"),
      src("Philippine News Agency — Senate court convicts VP Sara, bars her from public office", "https://www.pna.gov.ph/article/senate-court-convicts-vp-sara-bars-her-from-public-office"),
      src("Arab News — Philippines impeaches VP Sara Duterte, bars her from public office for life", "https://www.arabnews.com/world/philippines-impeaches-vp-sara-duterte-bars-her-from-public-office-for-life-3016834"),
      src("The Diplomat — Sara Duterte Impeached, Barred From Running in the Philippines' 2028 Election", "https://thediplomat.com/2026/12/sara-duterte-impeached-barred-from-running-in-the-philippines-2028-election/"),
      src("Daily Tribune — Sara's unexplained wealth: P817M", "https://tribune.net.ph/2026/10/09/saras-unexplained-wealth-p817m"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  // ───────────── TECNOLOGÍA ─────────────
  {
    at: "2026-12-19T01:57:00Z", eventDate: "2026-12-17T11:00:00Z", slug: "ue-multa-tiktok-1910-millones-euros-diseno-adictivo-dsa", kind: "noticia",
    title: "La UE multa a TikTok con 1,910 millones de euros por su diseño adictivo, la mayor sanción de la Ley de Servicios Digitales",
    subtitle: "Bruselas concluyó que el desplazamiento infinito, la reproducción automática y el feed personalizado dañan a menores. TikTok apelará.",
    category: "tecnologia", regions: ["europa", "mexico"], countries: ["BEL", "CHN", "MEX"], tags: ["TikTok", "Unión Europea", "Ley de Servicios Digitales", "redes sociales", "menores"],
    summary: [
      "La Comisión Europea impuso a TikTok una multa de 1,910 millones de euros, unos 2,000 millones de dólares.",
      "Concluyó que la plataforma no atendió el daño de su diseño al bienestar físico y mental de los usuarios, en especial menores.",
      "TikTok tiene hasta finales de mayo de 2027 para presentar un plan de cambios; la empresa anunció que apelará.",
    ],
    body: `[HECHO] La Comisión Europea multó el jueves 17 de diciembre a TikTok con 1,910 millones de euros por violar la Ley de Servicios Digitales (DSA) con un diseño que fomenta el uso compulsivo, según el comunicado oficial de la Comisión, The Hill, Brussels Times y BleepingComputer. Es la sanción más alta impuesta hasta ahora bajo esa ley. Al tipo de cambio, equivale a entre 2,000 y 2,040 millones de dólares, según el medio.

[HECHO] La Comisión concluyó que TikTok no atendió los daños que su diseño causa al bienestar físico y mental de los usuarios, en particular de menores y adultos vulnerables. Señaló como problemáticos el desplazamiento infinito, la reproducción automática, los videos cortos y el feed altamente personalizado, de acuerdo con la Comisión y Brussels Times.

[HECHO] Además de la multa, TikTok deberá modificar el diseño de su servicio en Europa y tiene hasta finales de mayo de 2027 para presentar un plan de acción, según la Comisión y BleepingComputer. La resolución llega tras las conclusiones preliminares que Bruselas dio a conocer en febrero de 2026, informaron Al Jazeera y Euronews en su momento.

[DECLARACIÓN: TikTok] Un portavoz de la empresa dijo que TikTok está «en total desacuerdo» con la decisión y que la apelará ante los tribunales de la UE, según The Hill y BleepingComputer.

## Qué sigue

[ANÁLISIS] La decisión convierte el «diseño adictivo» en una falta sancionable y no solo en un debate de salud pública. Otras plataformas con feeds similares, como Instagram y YouTube, quedan bajo la misma lupa, mientras el Parlamento Europeo discute leyes específicas sobre el tema. La sanción también se suma a las fricciones con Washington, que considera estas reglas una carga para las tecnológicas.`,
    context: "La DSA, vigente desde 2024, permite multas de hasta 6% de la facturación mundial anual de las grandes plataformas.",
    whyItMatters: "Es la primera vez que un regulador de peso castiga el diseño de una red social, y no un contenido específico, por su efecto en menores.",
    consequences: "TikTok podría tener que desactivar o limitar funciones clave en Europa; otras plataformas podrían adelantarse con cambios propios.",
    mexicoImpact: "México es uno de los mercados más grandes de TikTok en América Latina; en el Congreso mexicano hay iniciativas sobre redes y menores que suelen tomar como referencia la regulación europea.",
    mapEvent: { lat: 50.8436, lng: 4.3826, kind: "evento", label: "Comisión Europea, Bruselas" },
    sources: [
      src("Comisión Europea — Commission fines TikTok €1.91 billion for breaching the Digital Services Act", "https://digital-strategy.ec.europa.eu/en/news/commission-fines-tiktok-eur191-billion-breaching-digital-services-act", "oficial"),
      src("The Hill — EU fines TikTok $2 billion for addictive features", "https://thehill.com/policy/technology/6288573-eu-fines-tiktok-billions-addictive/"),
      src("The Brussels Times — EU fines TikTok €1.91b, citing addictive design harms for minors", "https://www.brusselstimes.com/eu-affairs/2455289/eu-fines-tiktok-e1-91b-citing-addictive-design-harms-for-minors"),
      src("BleepingComputer — EU fines TikTok record $2 billion over addictive design", "https://www.bleepingcomputer.com/news/security/eu-fines-tiktok-record-2-billion-over-addictive-design/"),
      src("Al Jazeera — European Union says video app TikTok must change 'addictive' design", "https://www.aljazeera.com/news/2026/2/7/european-union-says-video-app-tiktok-must-change-addictive-design"),
    ],
    authorName: DESK, authorRole: "Tecnología",
  },
  // ───────────── SEGURIDAD ─────────────
  {
    at: "2026-12-19T01:58:00Z", eventDate: "2026-12-18T18:00:00Z", slug: "fgr-detiene-tres-servidores-publicos-desaparicion-mexiquenses-mazatlan", kind: "noticia",
    title: "FGR detiene a un agente del MP, un marino y un elemento de Protección Federal por la desaparición de cuatro mexiquenses en Mazatlán",
    subtitle: "Se les acusa de delincuencia organizada para cometer delitos contra la salud y secuestro. Los cuatro hombres siguen sin ser localizados desde febrero.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["FGR", "Mazatlán", "Sinaloa", "desaparecidos", "Estado de México", "Secretaría de Marina"],
    summary: [
      "La FGR detuvo a tres servidores públicos: un agente del Ministerio Público, un integrante de la Secretaría de Marina y un elemento del Servicio de Protección Federal.",
      "Se les investiga por delincuencia organizada con fines de delitos contra la salud y secuestro.",
      "Los hermanos Omar Alexis, Javier y Gregorio Ramírez Sabino y su cuñado Óscar desaparecieron en Mazatlán el 3 de febrero de 2026.",
    ],
    body: `[HECHO] La Fiscalía General de la República (FGR) detuvo a tres servidores públicos por su presunta participación en la desaparición de cuatro hombres originarios del Estado de México en Mazatlán, Sinaloa, según Infobae, La Razón, Noroeste y MVS Noticias. Los detenidos son un agente del Ministerio Público, un integrante de la Secretaría de Marina y un elemento del Servicio de Protección Federal.

[HECHO] Un juez libró las órdenes de aprehensión por delincuencia organizada con la finalidad de cometer delitos contra la salud y secuestro, de acuerdo con la FGR, citada por Infobae y La Razón. La Fiscalía informó que realiza otras diligencias contra posibles integrantes de la delincuencia organizada que ya están presos en penales federales por otras causas.

## El caso

[HECHO] Los hermanos Omar Alexis, Javier y Gregorio Ramírez Sabino y su cuñado Óscar García, originarios de Santa Ana Ixtlahuaca, Estado de México, desaparecieron la noche del 3 de febrero de 2026, cuando vacacionaban en Mazatlán, según Crónica, Uno TV y El Imparcial. Habían viajado para celebrar el cumpleaños de su madre, Verónica Sabino.

[HECHO] En mayo, el Gabinete de Seguridad informó de 22 detenidos durante la búsqueda, nueve de ellos señalados por participar directamente en los hechos, según La Razón y Uno TV. El 2 de diciembre, la FGR ofreció una recompensa de hasta 4 millones de pesos por información para localizarlos, informaron Crónica y Uno TV.

[EN DESARROLLO] Las identidades completas de los funcionarios detenidos y su papel específico en los hechos no han sido detalladas oficialmente; los medios difieren en las iniciales que publican. Los cuatro hombres siguen sin ser localizados.

[ANÁLISIS] La detención de funcionarios de tres instituciones federales distintas, entre ellas la Marina, apunta a una red de protección institucional al crimen organizado en Mazatlán, uno de los destinos turísticos más importantes del Pacífico, en medio de la guerra interna del Cártel de Sinaloa.`,
    context: "Sinaloa vive desde septiembre de 2024 una ola de violencia por la disputa entre facciones del Cártel de Sinaloa, que ha golpeado también al turismo en Mazatlán.",
    whyItMatters: "Que servidores públicos federales estén implicados en una desaparición muestra la colusión de autoridades con el crimen organizado.",
    consequences: "El caso pone presión sobre la FGR para localizar a las víctimas y sobre la Marina para depurar a sus elementos.",
    mexicoImpact: "Las desapariciones de turistas afectan la imagen de Mazatlán y del país como destino; las familias de víctimas exigen resultados al gobierno federal.",
    mapEvent: { lat: 23.2494, lng: -106.4111, kind: "evento", label: "Mazatlán, Sinaloa" },
    sources: [
      src("Infobae — FGR detiene a tres servidores públicos por la desaparición de la familia originaria del Edomex en Mazatlán", "https://www.infobae.com/mexico/2026/12/18/fgr-detiene-a-tres-servidores-publicos-por-la-desaparicion-de-la-familia-originaria-del-edomex-en-mazatlan/"),
      src("La Razón — FGR detiene a 3 servidores públicos por desaparición de una familia en Mazatlán", "https://www.razon.com.mx/mexico/2026/12/18/fgr-detiene-a-3-servidores-publicos-por-desaparicion-de-una-familia-en-mazatlan/"),
      src("Noroeste — FGR detiene a tres funcionarios por la desaparición de turistas del Estado de México en Mazatlán", "https://www.noroeste.com.mx/seguridad/fgr-detiene-a-tres-funcionarios-por-la-desaparicion-de-turistas-del-estado-de-mexico-en-mazatlan-PP1272393"),
      src("MVS Noticias — Detienen a 3 servidores públicos por desaparición de turistas en Mazatlán", "https://mvsnoticias.com/nacional/policiaca/2026/12/18/detienen-a-3-servidores-publicos-por-desaparicion-de-turistas-en-mazatlan-757413.html"),
      src("Crónica — Caso Mazatlán: FGR ofrece recompensa de 4 millones de pesos por cuatro desaparecidos", "https://www.cronica.com.mx/nacional/2026/12/02/caso-mazatlan-fgr-ofrece-recompensa-de-4-millones-de-pesos-por-cuatro-desaparecidos-quienes-son-esta-es-la-historia/"),
      src("Uno TV — FGR: recompensa de hasta 4 millones por cuatro turistas desaparecidos en Mazatlán", "https://www.unotv.com/nacional/fgr-recompensa-de-hasta-4-millones-por-cuatro-turistas-desaparecidos-en-mazatlan/"),
      src("La Razón — Suman 22 detenidos por desaparición de cuatro turistas del Edomex en Sinaloa", "https://www.razon.com.mx/mexico/2026/05/18/suman-22-detenidos-por-desaparicion-de-cuatro-turistas-del-edomex-en-sinaloa/"),
      src("El Imparcial — Los cuatro hombres desaparecidos visitaban Mazatlán para celebrar el cumpleaños de su madre", "https://www.elimparcial.com/mexico/2026/02/10/los-cuatro-hombres-desaparecidos-originarios-del-estado-de-mexico-visitaban-mazatlan-para-celebrar-el-cumpleanos-de-su-madre-familiares-denuncian-levantamiento-por-grupo-armado-y-exigen-a-las-autoridades-su-localizacion-con-vida/"),
    ],
    authorName: DESK, authorRole: "Seguridad",
  },
  // ───────────── MEDIO ORIENTE ─────────────
  {
    at: "2026-12-19T01:59:00Z", eventDate: "2026-12-18T12:00:00Z", slug: "iran-ataca-ocho-buques-tanque-24-horas-record-bloqueo-eu-ormuz", kind: "noticia",
    title: "Irán ataca ocho buques tanque en 24 horas, un récord desde el inicio de la guerra, y desafía el bloqueo naval de EE. UU.",
    subtitle: "La Guardia Revolucionaria habla de una «nueva fase» en Ormuz y amenaza a los buques estadounidenses que hacen cumplir el bloqueo.",
    category: "medio-oriente", regions: ["medio-oriente", "estados-unidos-canada", "mexico"], countries: ["IRN", "USA", "OMN", "MEX"], tags: ["Irán", "Ormuz", "bloqueo naval", "buques tanque", "Guardia Revolucionaria", "petróleo"],
    summary: [
      "Al menos ocho buques tanque fueron alcanzados en 24 horas, la mayor cifra en un solo día desde que empezó la guerra en febrero.",
      "La Guardia Revolucionaria anunció una «nueva fase» en el manejo del estrecho y reclamó el derecho a operaciones preventivas contra buques de EE. UU.",
      "El ejército estadounidense ha desmentido varias afirmaciones iraníes sobre buques hundidos o incendiados.",
    ],
    body: `[HECHO] Irán atacó al menos ocho buques tanque en el estrecho de Ormuz y sus alrededores en un lapso de 24 horas, la cifra más alta en un solo día desde que comenzó la guerra en febrero, según Democracy Now, Al Jazeera y The New Arab. De acuerdo con fuentes de seguridad marítima citadas por Reuters, seis de los ocho buques transportaban crudo.

[HECHO] Los ataques se concentran cada vez más en embarcaciones que llevan petróleo de los países del Golfo por el lado omaní del estrecho, y se han extendido a remolcadores, cargueros y buques que transfieren crudo en altamar, según Al Jazeera y The New Arab.

[DECLARACIÓN: Guardia Revolucionaria de Irán] La Guardia Revolucionaria calificó la escalada como una «nueva fase» en la gestión del estrecho y reclamó el derecho a realizar operaciones preventivas contra los buques estadounidenses que hacen cumplir el bloqueo naval de los puertos iraníes, según Al Jazeera y The New Arab. Teherán ha advertido que atacará a los buques de guerra de EE. UU. que se acerquen demasiado.

[DECLARACIÓN: canciller de Irán] El ministro de Exteriores iraní dijo que los ataques seguirán hasta que Washington acepte un acuerdo «digno» que proteja los intereses de Irán, según Democracy Now y Al Jazeera.

[EN DESARROLLO] El ejército estadounidense ha desmentido varias afirmaciones iraníes sobre buques hundidos o incendiados tras chocar con minas, y las fuentes no coinciden en el día exacto ni en el total de buques alcanzados en la semana. Al Jazeera contabiliza al menos 15 entre el 13 y el 17 de diciembre. Argus Global 360 no da una cifra única.

[ANÁLISIS] Estados Unidos mantiene el bloqueo sobre los puertos iraníes y escolta a buques por el estrecho. La estrategia de Teherán busca elevar el costo del bloqueo atacando el crudo de sus vecinos. Aun así, según un analista citado por Al Jazeera, unos 10 millones de barriles diarios siguen saliendo por Ormuz, lo que explica por qué el precio sube por riesgo y no por escasez.`,
    context: "La guerra entre Irán y Estados Unidos comenzó en febrero de 2026; Washington impuso un bloqueo naval a los puertos iraníes que ha sido levantado y restablecido.",
    whyItMatters: "Por Ormuz pasa cerca de una quinta parte del petróleo que se consume en el mundo; cualquier escalada se refleja en los precios de la energía.",
    consequences: "Un choque directo entre la Guardia Revolucionaria y la Marina de EE. UU. elevaría de golpe el riesgo para el transporte marítimo y los seguros.",
    mexicoImpact: "Un petróleo más caro presiona la inflación y el costo de las gasolinas importadas en México, aunque mejora los ingresos por exportación de crudo.",
    heroImage: photo("ormuz", "Mapa del estrecho de Ormuz. Imagen de referencia, no de los ataques."),
    mapEvent: { lat: 26.5667, lng: 56.25, kind: "conflicto", label: "Estrecho de Ormuz" },
    sources: [
      src("Democracy Now — Iran Strikes Eight Vessels in Strait of Hormuz", "https://democracynow.org/2026/12/18/headlines/iran_strikes_eight_vessels_in_strait_of_hormuz"),
      src("Al Jazeera — How long can US hold out in Hormuz as Iran pushes back against blockade?", "https://www.aljazeera.com/news/2026/12/18/how-long-can-us-hold-out-in-hormuz-as-iran-pushes-back-against-blockade"),
      src("The New Arab — 8 oil tankers hit in Hormuz, fighting centres on Yemen's Taiz", "https://www.newarab.com/news/8-oil-tankers-hit-hormuz-fighting-centres-yemens-taiz"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
];

export default day;
