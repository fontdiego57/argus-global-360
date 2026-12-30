import { DESK, INVEST, photo, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  {
    at: "2026-12-30T12:58:00Z", slug: "rusia-55-misiles-350-drones-ucrania-krivi-rig-223-mineros-apagones-antes-tregua-30-diciembre", kind: "noticia", featured: true,
    title: "Rusia lanza 55 misiles y 350 drones contra Ucrania horas antes de la tregua; 223 mineros quedaron bajo tierra",
    subtitle: "El ataque dejó sin luz a Krivói Rog y a Járkov. Hay al menos un muerto en Brovary y los balances nacionales aún no coinciden.",
    category: "rusia-ucrania", regions: ["rusia-ucrania", "europa"], countries: ["UKR", "RUS"], tags: ["Ucrania", "Rusia", "Krivói Rog", "mineros", "misiles", "apagones", "tregua de Año Nuevo"],
    summary: [
      "Ucrania dice haber neutralizado dos de 15 misiles balísticos y 38 de 40 de crucero.",
      "La red eléctrica, la calefacción y el agua fueron los blancos principales.",
      "La tregua de 48 horas empieza hoy a las 15:01, hora del centro de México.",
    ],
    body: `[HECHO] Rusia lanzó unos 55 misiles y 350 drones contra Ucrania durante la noche del martes al miércoles 30 de diciembre, según la fuerza aérea ucraniana, citada por Ukrainska Pravda y Censor.net.

[HECHO] El ataque dejó sin electricidad a Krivói Rog, la ciudad natal de Volodímir Zelenski, y atrapó a 223 mineros bajo tierra, según Al Jazeera, Ukrainska Pravda y Meduza.

## Los mineros

[HECHO] La operación para subirlos empezó tras el corte de luz, según Al Jazeera y The New Voice of Ukraine. En un balance intermedio, 77 habían salido y 146 seguían en las minas, según el segundo medio.

[EN DESARROLLO] Reportes posteriores de JBizNews y USA Herald dicen que todos fueron rescatados. Ambos se apoyan en las autoridades locales, así que esperamos otra confirmación.

## Víctimas

[HECHO] Una persona murió en Brovary, al este de Kiev, donde también se incendió un almacén, según The Kyiv Independent y Anewz. En la capital hubo al menos cuatro heridos, según Censor.net y Meduza.

[EN DESARROLLO] No hay un total único. The Kyiv Independent cuenta ocho muertos y 56 heridos en todo el país, pero suma lo ocurrido en el último día y no solo este bombardeo. Otros medios dan cifras menores.

## Qué buscaba el ataque

[DECLARACIÓN: Volodímir Zelenski] El presidente afirmó que los blancos principales fueron la energía, la calefacción y el agua, según ABC News y The Kyiv Independent.

[DECLARACIÓN: Ministerio de Defensa de Rusia] Moscú sostiene que golpeó objetivos militares y energéticos, según ABC News y NBC News.

## Qué significa

[ANÁLISIS] Los números muestran dónde está la debilidad ucraniana. Casi todos los misiles de crucero fueron neutralizados, pero solo dos de los 15 balísticos. Esos proyectiles son más rápidos y muy pocos sistemas pueden detenerlos.

[ANÁLISIS] Atacar la red justo antes de la pausa prolonga el daño: la tregua detiene los misiles, pero no devuelve de inmediato la calefacción en pleno invierno.

## Qué sigue

[HECHO] La tregua comienza a las 23:01 en Kiev y dura 48 horas, según Kyiv Post y Al Jazeera. También está previsto el canje de 1,400 prisioneros entre hoy y mañana.

[ANÁLISIS] Falta confirmar la salida de todos los mineros, el balance de víctimas y si el alto el fuego se respeta mejor que el de Navidad.`,
    context: "Zelenski había advertido desde el lunes de un ataque grande antes de la pausa. Es la segunda de tres treguas de 48 horas acordadas con mediación de Estados Unidos.",
    whyItMatters: "Es el ataque anunciado por la inteligencia ucraniana y golpea servicios básicos de millones de personas en invierno.",
    consequences: "Los apagones pueden continuar durante la tregua y Kiev insistirá en pedir más defensas contra misiles balísticos.",
    mexicoImpact: "Sin efecto directo. Una escalada en la guerra puede presionar los precios internacionales de energía, granos y fertilizantes.",
    mapEvent: { lat: 47.9105, lng: 33.3918, kind: "conflicto", label: "Krivói Rog (Kryvyi Rih), Ucrania" },
    sources: [
      src("Al Jazeera — Russian attacks on Ukraine kill at least one, trap miners underground", "https://www.aljazeera.com/news/2026/12/30/russian-attacks-on-ukraine-kill-at-least-one-trap-miners-underground"),
      src("Ukrainska Pravda — Russia launched up to 55 missiles and around 350 drones on Ukraine", "https://www.pravda.com.ua/eng/news/2026/12/30/8070054/"),
      src("Ukrainska Pravda — Kryvyi Rih without power and 223 miners trapped underground", "https://www.pravda.com.ua/eng/news/2026/12/30/8070007/"),
      src("Censor.net — Massive shelling on 30 December: how did the air defence systems perform?", "https://censor.net/en/news/4041324/air-defence-forces-have-neutralised-2-ballistic-missiles-38-cruise-missiles-and-310-uavs"),
      src("The Kyiv Independent — Russian attacks cut power, heating and water hours before New Year's ceasefire", "https://kyivindependent.com/russian-attacks-cut-power-heating-and-water-hours-before-new-years-ceasefire-as-8-killed-56-injured-across-ukraine/"),
      src("Meduza — Russian strikes leave Kryvyi Rih and Kharkiv without power, trapping 223 miners", "https://meduza.io/en/news/2026/12/30/russian-strikes-leave-ukraine-s-kryvyi-rih-and-kharkiv-without-power-trapping-223-miners-underground-four-injured-in-kyiv"),
      src("The New Voice of Ukraine — Blackout hits Kryvyi Rih as rescue of trapped miners continues", "https://english.nv.ua/nation/blackout-hits-kryvyi-rih-as-rescue-of-trapped-miners-continues-50671960.html"),
      src("ABC News — Russia bombards Kyiv with missiles hours before 2nd holiday ceasefire", "https://abcnews.com/International/russia-bombards-kyiv-missiles-hours-2nd-holiday-ceasefire/story?id=139255932"),
      src("NBC News — Massive prisoner swap begins as Russia batters Ukraine ahead of holiday truce", "https://nbcnews.com/world/ukraine/ukraine-russia-war-miners-trapped-us-christmas-ceasefire-prisoner-swap-rcna617019"),
      src("Anewz — Six reported killed in Russia and Ukraine, 223 miners trapped ahead of New Year ceasefire", "https://anewz.tv/world/world-news/28637/six-reported-killed-in-russia-and-ukraine-before-ceasefire/news"),
      src("Kyiv Post — New Year Ceasefire Between Ukraine and Russia Set to Begin Dec. 30", "https://www.kyivpost.com/post/94109"),
      src("JBizNews — Trapped Miners All Brought Up After Russian Strikes Black Out Kryvyi Rih", "https://jbiznews.com/kryvyi-rih-miners-rescued-russian-strikes-blackout/"),
      src("USA Herald — 223 Miners Trapped in the Dark", "https://usaherald.com/223-miners-trapped-rescued-russia-strikes-ukraine-power-grid-new-year-truce/"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-30T12:58:00Z", eventDate: "2026-12-29T12:00:00Z", slug: "mazatlan-refuerzo-tres-mil-ejercito-guardia-nacional-murcielagos-familia-santa-fe-asesinada", kind: "noticia", featured: true,
    title: "Envían unos 3,000 militares y guardias nacionales a Mazatlán tras el asesinato de una familia",
    subtitle: "Dos menores están entre las cuatro víctimas del ataque en el fraccionamiento Santa Fe. Los recuentos suman 25 homicidios en el puerto en dos días.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Mazatlán", "Sinaloa", "Guardia Nacional", "Ejército", "Murciélagos", "homicidios"],
    summary: [
      "El refuerzo incluye 2,300 guardias nacionales, 600 soldados y fuerzas especiales.",
      "Hombres armados entraron a una vivienda y mataron a una pareja y a sus dos hijas.",
      "Al cierre de los reportes consultados no había detenidos por ese crimen.",
    ],
    body: `[HECHO] El gobierno federal reforzó Mazatlán con unos 3,000 elementos del Ejército y la Guardia Nacional a partir del martes 29 de diciembre, según Infobae, La Jornada y NTV.

[HECHO] Son 2,300 integrantes de la Guardia Nacional y 600 del Ejército, según Infobae y La Jornada. A ellos se suman 100 miembros del Cuerpo de Fuerzas Especiales, conocidos como «Murciélagos».

[EN DESARROLLO] El total cambia un poco entre medios, de 2,900 a 3,100, según se incluya o no a las fuerzas especiales y a los paracaidistas que llegaron antes.

## El crimen que precedió al anuncio

[HECHO] El martes, hombres armados entraron a una vivienda del fraccionamiento Santa Fe, al sur de la ciudad, y mataron a cuatro integrantes de una familia, según El Universal, La Jornada y El Debate. Eran una pareja y sus dos hijas.

[EN DESARROLLO] Las edades publicadas de las niñas no coinciden. La Fiscalía de Sinaloa investiga y no se habían reportado detenciones.

## Dos días de violencia

[HECHO] El martes hubo 13 homicidios en Mazatlán, según La Jornada y El Debate. El lunes se habían contado 12, de acuerdo con La Jornada y con los recuentos de Reforma y Revista Espejo que ya habíamos publicado. En total son 25.

## Qué significa

[ANÁLISIS] Un despliegue de este tamaño puede bajar la violencia visible en unos días. Mantener la mejora es más difícil: los grupos suelen esperar o moverse a municipios vecinos, y las tropas no sustituyen la investigación de cada homicidio.

[ANÁLISIS] El momento es delicado. Mazatlán recibe a miles de visitantes en Año Nuevo y un ataque dentro de una casa cambia la percepción de riesgo de quienes viven ahí.

Si está en el puerto, siga los avisos oficiales, evite traslados nocturnos innecesarios y llame al 911 en una emergencia. Las denuncias anónimas se reciben en el 089.

## Qué sigue

[ANÁLISIS] Falta conocer cuánto tiempo se quedará el refuerzo, qué zonas cubrirá y si hay detenidos por el asesinato de la familia.`,
    context: "El lunes informamos de una ola de asesinatos en Mazatlán y Escuinapa, con conteos distintos según el medio.",
    whyItMatters: "La violencia alcanzó a menores dentro de su casa, en uno de los principales destinos turísticos del Pacífico mexicano.",
    consequences: "Habrá más patrullajes y retenes en el puerto durante las fiestas; el riesgo es que la violencia se desplace a otros municipios.",
    mexicoImpact: "Directo para habitantes y turistas en el sur de Sinaloa, y una prueba para la estrategia federal de seguridad.",
    mapEvent: { lat: 23.2494, lng: -106.4111, kind: "conflicto", label: "Mazatlán, Sinaloa" },
    sources: [
      src("Infobae México — Suman tres mil efectivos más del Ejército y la Guardia Nacional a las operaciones en Mazatlán", "https://www.infobae.com/mexico/2026/12/30/suman-tres-mil-efectivos-mas-del-ejercito-y-la-guardia-nacional-a-las-operaciones-en-mazatlan/"),
      src("La Jornada — Envía Ejército miles de elementos y cien «Murciélagos» a Mazatlán", "https://www.jornada.com.mx/noticia/2026/12/29/politica/envia-ejercito-a-cien-murcielagos-a-mazatlan-ante-disputa-entre-los-chapitos-y-la-mayiza"),
      src("La Jornada — Asesinan a cuatro integrantes de una familia en Santa Fe, Mazatlán", "https://www.jornada.com.mx/noticia/2026/12/29/estados/asesinan-a-cuatro-integrantes-de-una-familia-en-santa-fe-mazatlan-hay-dos-ninas-entre-las-victimas"),
      src("NTV — Refuerzan seguridad en Mazatlán con 3 mil elementos", "https://ntv.com.mx/2026/12/29/refuerzan-seguridad-en-mazatlan-con-3-mil-elementos-del-ejercito-y-guardia-nacional/"),
      src("El Universal — Asesinan a familia de cuatro integrantes en Mazatlán", "https://www.eluniversal.com.mx/estados/asesinan-a-familia-de-cuatro-integrantes-en-mazatlan-reportan-que-hay-dos-menores-entre-las-victimas/"),
      src("El Debate — Asesinan a cuatro integrantes de una familia en Santa Fe, Mazatlán", "https://www.debate.com.mx/sinaloa/policiaca/asesinan-a-cuatro-integrantes-de-una-familia-en-santa-fe-mazatlan-hay-dos-ninas-entre-las-victimas-20261229-0068.html"),
      src("El Debate — De 13 asesinatos y aún las diez de la noche en Mazatlán (columna)", "https://www.debate.com.mx/opinion/de-13-asesinatos-y-aun-las-diez-de-la-noche-en-mazatlan-20261230-0024.html"),
      src("Noroeste — Arriban 100 elementos de Fuerzas Especiales del Ejército a Mazatlán", "https://www.noroeste.com.mx/mazatlan/arriban-100-elementos-de-fuerzas-especiales-del-ejercito-para-reforzar-la-seguridad-ante-la-racha-violenta-que-vive-mazatlan-UO1273409"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2026-12-30T12:58:00Z", eventDate: "2026-12-30T02:00:00Z", slug: "escudo-de-las-americas-declaracion-conjunta-cuba-trump-milei-bukele-mar-a-lago-paciencia", kind: "noticia", featured: true,
    title: "Trump y sus aliados latinoamericanos firman una declaración sobre Cuba; México queda en el bloque contrario",
    subtitle: "El texto reconoce las «preocupaciones de seguridad» de Washington y pide a La Habana no escalar la violencia. No se ha publicado la lista completa de firmantes.",
    category: "diplomacia", regions: ["america-latina", "estados-unidos-canada", "mexico"], countries: ["USA", "CUB", "ARG", "SLV", "COL", "MEX", "BRA", "CAN"], tags: ["Escudo de las Américas", "Cuba", "Trump", "Milei", "Bukele", "Mar-a-Lago", "declaración conjunta"],
    summary: [
      "La firma fue la noche del martes en Mar-a-Lago, un día después del ataque a La Habana.",
      "Trump dijo que la paciencia de Estados Unidos con Cuba «no es ilimitada».",
      "México, Brasil y Canadá habían pedido el lunes evitar nuevas acciones militares.",
    ],
    body: `[HECHO] Donald Trump y gobiernos aliados del Escudo de las Américas firmaron la noche del martes 29 de diciembre una declaración conjunta sobre Cuba en Mar-a-Lago, Florida, según El Tiempo, Infobae y JNS.

[HECHO] El texto reconoce las preocupaciones de seguridad de Estados Unidos por el presunto desarrollo de drones y misiles en la isla. También pide a La Habana no intensificar la violencia contra su población ni contra los países del grupo, según JNS y Benzinga.

[DECLARACIÓN: firmantes] «Estamos del lado del pueblo cubano en sus aspiraciones de libertad», dice el documento, según El Tiempo y El Nacional.

## Quiénes estuvieron

[HECHO] Javier Milei, de Argentina, y Nayib Bukele, de El Salvador, aparecen con Trump en la firma, según Infobae y Asianet Newsable. Colombia envió a su vicepresidente, José Manuel Restrepo, según El Tiempo e Infobae.

[EN DESARROLLO] No hemos encontrado una lista oficial completa de firmantes. Asistir a la reunión no equivale necesariamente a firmar.

## El tono de Trump

[DECLARACIÓN: Donald Trump] El presidente advirtió que la paciencia de Estados Unidos con la «dictadura cubana» no es ilimitada, según CNBC e Infobae.

## La otra mitad del continente

[HECHO] El lunes, México, Brasil y Canadá emitieron un comunicado común. Pidieron respetar la soberanía cubana y evitar nuevas acciones militares para dar espacio a la diplomacia, según Agência Brasil y SDP Noticias.

## Qué significa

[ANÁLISIS] Washington no logró medidas ni respaldo colectivo en el Consejo de Seguridad, pero sí consiguió un apoyo político regional. La declaración no autoriza el uso de la fuerza ni crea obligaciones jurídicas conocidas. Sirve para mostrar que Estados Unidos no actúa solo.

[ANÁLISIS] También deja visible una división: de un lado, los gobiernos cercanos a Trump; del otro, las dos mayores economías latinoamericanas junto con Canadá, socio del T-MEC.

## Qué sigue

[ANÁLISIS] Hay que ver si se publica la lista de firmantes, cómo responde La Habana y si el contacto entre Marco Rubio y funcionarios cubanos produce algún resultado.`,
    context: "Estados Unidos atacó instalaciones en el puerto de La Habana el lunes 28 de diciembre. Cuba niega tener armas ofensivas y rompió relaciones con Washington.",
    whyItMatters: "Da a Trump un respaldo regional formal después de un ataque que el secretario general de la ONU consideró contrario al derecho internacional.",
    consequences: "Puede dificultar una posición común de América Latina sobre Cuba y aumentar la presión sobre los países que se oponen al ataque.",
    mexicoImpact: "México no forma parte del grupo y defiende la salida diplomática, mientras mantiene conversaciones con Washington sobre seguridad y comercio.",
    mapEvent: { lat: 26.6770, lng: -80.0370, kind: "diplomacia", label: "Mar-a-Lago, Palm Beach (Florida)" },
    sources: [
      src("El Tiempo — Trump y países aliados del Escudo de las Américas, incluida Colombia, firmaron declaración tras ataque a Cuba", "https://www.eltiempo.com/mundo/eeuu-y-canada/donald-trump-y-aliados-del-escudo-de-las-americas-firmaron-una-declaracion-conjunta-tras-el-ataque-a-la-habana-estamos-del-lado-del-pueblo-cubano-3612678"),
      src("Infobae — Trump y los países del Escudo de las Américas instaron al régimen cubano a no «escalar la violencia»", "https://www.infobae.com/estados-unidos/2026/12/30/trump-y-los-paises-del-escudo-de-las-americas-instaron-al-regimen-cubano-a-no-escalar-la-violencia-contra-su-propio-pueblo/"),
      src("JNS — Trump, regional leaders sign joint declaration on Cuba following US strikes", "https://www.jns.org/news/world/trump-regional-leaders-sign-joint-declaration-on-cuba-following-us-strikes"),
      src("Benzinga — Trump, Milei and Bukele Rally Latin American Allies Behind Warning to Cuba", "https://www.benzinga.com/news/politics/26/12/64496862/trump-javier-milei-and-nayib-bukele-rally-latin-american-allies-behind-warning-to-cuba-after-us-strikes-on-havana-refrain-from-escalating-violence"),
      src("CNBC — Trump says patience with «Cuban dictatorship is not unlimited»", "https://www.cnbc.com/2026/12/30/us-cuba-attack-trump-un.html"),
      src("El Nacional — Trump y las naciones del Escudo de las Américas firman declaración sobre Cuba", "https://www.elnacional.com/2026/12/trump-y-las-naciones-del-escudo-de-las-americas-firman-declaracion-sobre-cuba-estamos-del-lado-del-pueblo-cubano-en-sus-aspiraciones-de-libertad/"),
      src("Asianet Newsable — Trump and Shield of the Americas Nations Sign Joint Declaration on Cuba", "https://newsable.asianetnews.com/world/trump-and-shield-of-the-americas-nations-sign-joint-declaration-on-cuba-articleshow-gdmvlg6"),
      src("Agência Brasil — Brasil, Canadá y México defienden soberanía de Cuba", "https://agenciabrasil.ebc.com.br/es/internacional/noticia/2026-12/brasil-canada-y-mexico-defienden-soberania-de-cuba"),
      src("SDP Noticias — México, Brasil y Canadá emiten comunicado conjunto sobre la situación en Cuba", "https://www.sdpnoticias.com/internacional/mexico-brasil-y-canada-emiten-comunicado-conjunto-sobre-la-situacion-en-cuba/"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-30T12:58:00Z", eventDate: "2026-12-29T12:00:00Z", slug: "corea-del-sur-amplia-mision-naval-cheonghae-ormuz-iran-advierte-petroleros-minas-30-diciembre", kind: "noticia",
    title: "Corea del Sur acerca su misión naval a Ormuz e Irán advierte que la hará responsable",
    subtitle: "El Parlamento aprobó la ampliación por 215 votos a 14. Teherán, además, dice que más petroleros chocaron con minas, sin que nadie lo haya verificado.",
    category: "medio-oriente", regions: ["medio-oriente", "china-asia-pacifico"], countries: ["KOR", "IRN", "OMN", "USA"], tags: ["Ormuz", "Corea del Sur", "Cheonghae", "Irán", "minas", "petroleros"],
    summary: [
      "La unidad Cheonghae podrá operar al sur de Omán, no dentro del estrecho.",
      "Podría retirar minas solo con permiso del país anfitrión y condiciones adecuadas.",
      "Irán calificó la decisión de «corta de miras».",
    ],
    body: `[HECHO] El Parlamento de Corea del Sur aprobó el martes 29 de diciembre ampliar la zona de operación de su unidad naval Cheonghae hacia aguas al sur de Omán, más cerca del estrecho de Ormuz, según Baird Maritime y The Defense Post.

[DECLARACIÓN: Esmaeil Baghaei] El portavoz de la cancillería iraní dijo que Seúl será responsable de las consecuencias de esta decisión «corta de miras», según The Defense Post y The Tribune.

## Qué aprobó Seúl

[HECHO] La votación fue de 215 a favor, 14 en contra y cinco abstenciones, según Baird Maritime y The Defense Post. El mandato se extiende hasta finales de 2027.

[HECHO] La unidad solo retiraría minas si el país anfitrión lo autoriza y las condiciones lo permiten, según los mismos medios. El gobierno surcoreano sostiene que no se suma a la guerra contra Irán.

## Nuevos reclamos de Irán sobre minas

[DECLARACIÓN: fuerzas navales de Irán] El Ejército iraní afirmó que cuatro petroleros chocaron con minas durante la noche al este de Ormuz, según TASS y Mehr. La Guardia Revolucionaria habló por su parte de dos buques incendiados, según The Express Tribune y Mehr.

[EN DESARROLLO] No hay verificación independiente. Irán no dio los nombres de los barcos ni el estado de las tripulaciones, y los dos conteos podrían incluir los mismos casos. El centro de información marítima que publica a través de la agencia británica UKMTO ya había dicho en días previos que reclamos similares no estaban confirmados, según Iran International.

## Qué significa

[ANÁLISIS] Seúl busca un punto medio. Responde a la presión de Washington para ayudar en la región y a la vez se mantiene lejos del estrecho para no ser parte del conflicto. La advertencia iraní muestra que Teherán no acepta esa distinción.

[ANÁLISIS] Para Corea del Sur es también un asunto de abasto, porque depende en gran medida del petróleo que sale del Golfo.

[ANÁLISIS] Los comunicados iraníes sobre minas deben leerse con cautela: además de informar, buscan disuadir a las navieras que usan rutas no autorizadas por Teherán.

## Qué sigue

[ANÁLISIS] Falta saber cuándo se moverá la unidad, si otros países asiáticos siguen el ejemplo y si algún organismo marítimo confirma los incidentes.`,
    context: "La unidad Cheonghae trabaja contra la piratería en el golfo de Adén desde 2009. Estados Unidos mantiene un bloqueo naval a Irán, que a su vez restringe el paso por Ormuz.",
    whyItMatters: "Suma a otro país con fuerzas navales a una de las rutas petroleras más importantes del mundo.",
    consequences: "Podría haber represalias iraníes contra barcos surcoreanos o, por el contrario, más países dispuestos a proteger el comercio.",
    mexicoImpact: "Indirecto: la tensión en Ormuz influye en el precio internacional del crudo y de los combustibles que México importa.",
    heroImage: photo("ormuz", "Mapa del estrecho de Ormuz. Imagen de referencia."),
    sources: [
      src("Baird Maritime — Iran warns South Korea over expansion of Cheonghae naval mission towards Strait of Hormuz", "https://www.bairdmaritime.com/security/naval/cheonghae-naval-expansion-iran-warning"),
      src("The Defense Post — South Korea Approves Expanded Naval Mission Near Strait of Hormuz", "https://thedefensepost.com/2026/12/29/south-korea-naval-mission-hormuz/"),
      src("The Defense Post — Iran Warns South Korea Over Expanded Naval Mission Near Strait of Hormuz", "https://thedefensepost.com/2026/12/30/iran-warns-south-korea-over-expanded-naval-mission-near-strait-of-hormuz/"),
      src("The Tribune — «Shortsighted decision»: Iran warns Seoul over Cheonghae Unit expansion", "https://www.tribuneindia.com/news/world/shortsighted-decision-iran-warns-seoul-over-cheonghae-unit-expansion-near-strait-of-hormuz"),
      src("TASS — Four tankers hit mines in Strait of Hormuz overnight — Iranian army", "https://tass.com/world/2243409"),
      src("Mehr — 3 more violating oil tankers catch fire in east Hormuz", "https://en.mehrnews.com/news/250473/3-more-violating-oil-tankers-catch-fire-in-east-Hormuz"),
      src("The Express Tribune — Iran's Revolutionary Guard Navy says 2 tankers caught fire in Strait of Hormuz", "https://tribune.com.pk/story/2648098/irans-revolutionary-guard-navy-says-2-tankers-caught-fire-in-strait-of-hormuz"),
      src("Iran International — Iran's claims of mine strikes in Hormuz remain unconfirmed, maritime center says", "https://www.iranintl.com/en/202612277379"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-30T12:58:00Z", slug: "mercados-30-diciembre-2026-minutas-fed-brent-88-oro-3550-peso-1994-nikkei-kospi-cierre-anual", kind: "noticia",
    title: "El petróleo baja a 88 dólares y el peso abre en 19.94, a la espera de las minutas de la Fed",
    subtitle: "Las reservas de crudo de Estados Unidos habrían subido 8.5 millones de barriles. Tokio y Seúl cerraron el año con ganancias de más de 20%.",
    category: "trading", regions: ["estados-unidos-canada", "mexico", "china-asia-pacifico"], countries: ["USA", "MEX", "JPN", "KOR"], tags: ["Fed", "minutas", "Brent", "oro", "plata", "peso", "Nikkei", "Kospi"],
    summary: [
      "La Fed publica hoy sus minutas a las 13:00, hora del centro de México.",
      "El mercado calcula alrededor de 85% de probabilidad de otra alza en enero.",
      "El oro sigue cerca de su mínimo de un mes, en torno a 3,550 dólares.",
    ],
    body: `[HECHO] El petróleo cae y el peso pierde un poco de terreno este miércoles 30 de diciembre, mientras los inversionistas esperan las minutas de la Reserva Federal. Son precios de la mañana y pueden cambiar.

## Petróleo

[HECHO] El Brent cotizaba entre 88.12 y 88.62 dólares por barril, según Invezz y PiQ Markets. Baja tras un reporte del Instituto Americano del Petróleo que estima un aumento de 8.5 millones de barriles en las reservas de Estados Unidos, según Invezz y Economy Middle East.

[HECHO] El dato oficial de la agencia de energía estadounidense se publica hoy.

## Oro y plata

[HECHO] El oro al contado rondaba los 3,545 a 3,553 dólares por onza, según Yahoo Finance y Trading Economics. La plata estaba cerca de 41 dólares, según FXStreet y FinScans. Pesan sobre ellos un dólar firme y los rendimientos altos de los bonos.

## Peso

[HECHO] El dólar abrió entre 19.93 y 19.94 pesos en el mercado interbancario, según Milenio e Infobae, frente a 19.89 del cierre anterior.

## Bolsas

[HECHO] El Nikkei de Tokio subió 0.5% en su última sesión del año, a 61,060 puntos, y acumuló una ganancia anual cercana a 21%, según MLQ y HolaNews. El Kospi de Seúl cayó 1.16%, a 5,177.80, pero avanzó 22.9% en 2026, según MLQ y Global View.

[HECHO] Los futuros de Wall Street se movían con ligeras alzas tras dos días de pérdidas, según Investing.com y PrimeXBT.

## Qué mirar en las minutas

[HECHO] La Fed subió su tasa en diciembre a un rango de 4.00% a 4.25%. Los futuros reflejan alrededor de 85% de probabilidad de otra alza en enero, según Trading Economics y FinancialMarkets.com.

[ANÁLISIS] La próxima alza está casi descontada. Lo que puede mover los precios es el tamaño y el ritmo: si varios funcionarios pidieron subir más rápido, el dólar podría fortalecerse y el oro y el peso, debilitarse. Un texto más prudente tendría el efecto contrario.

[ANÁLISIS] Hay poca gente operando entre Navidad y Año Nuevo, así que los movimientos pueden verse exagerados. Conviene no sacar conclusiones de una sola jornada.

${INVEST}`,
    context: "El martes el oro cayó a un mínimo de un mes, el Brent cerró debajo de 90 dólares y Wall Street bajó por segundo día.",
    whyItMatters: "Las minutas son la última señal importante de la Fed en 2026 y pueden fijar el tono de los mercados en enero.",
    consequences: "Tasas más altas en Estados Unidos encarecen el crédito y suelen presionar a las monedas emergentes y a los metales.",
    mexicoImpact: "Influyen en el tipo de cambio, en el margen de Banxico y en el costo de importar combustibles.",
    heroImage: photo("fed", "Edificio Eccles, sede de la Junta de la Reserva Federal. Foto de archivo."),
    sources: [
      src("Invezz — Brent and WTI fall after large US crude stock build", "https://invezz.com/news/2026/12/30/oil-price-today-brent-wti-fall-api-crude-stock-build/"),
      src("PiQ Markets — Brent crude falls 0.84% to $88.62 after API reports US crude build", "https://piqmarkets.com/story/brent-crude-falls-0-84-to-88-62-after-api-reports-us-crude-build"),
      src("Economy Middle East — Oil prices fall 1.1 percent as U.S. crude inventories rise by 8.5 million barrels", "https://economymiddleeast.com/news/oil-prices-fall-1-1-percent-as-u-s-crude-inventories-rise-by-8-5-million-barrels/"),
      src("Yahoo Finance — Gold Price Today on December 30, 2026", "https://finance.yahoo.com/markets/commodities/articles/gold-price-today-december-30-110857560.html"),
      src("Trading Economics — Gold", "https://tradingeconomics.com/commodity/gold"),
      src("FXStreet — Silver price today: rises on December 30", "https://fxstreet.com/news/silver-price-today-silver-rises-according-to-fxstreet-data-202612300931"),
      src("FinScans — Silver Price Slips to $41.20 as Hawkish Fed Bets Strengthen", "https://finscans.com/news/2026/12/30/silver-price-slips-to-4120-as-hawkish-fed-bets-strengthen"),
      src("Infobae México — Dólar hoy en México: cotización de apertura del 30 de diciembre", "https://www.infobae.com/mexico/2026/12/30/dolar-hoy-en-mexico-cotizacion-de-apertura-del-30-de-diciembre/"),
      src("Milenio — Precio del dólar hoy 30 de diciembre", "https://www.milenio.com/negocios/precio-del-dolar-hoy-30-diciembre-2026-a-cuanto-cotiza-en-vivo-atm"),
      src("MLQ — Kospi ends 2026 up 22.9% after final-day drop; Nikkei gains 21%", "https://mlq.ai/news/kospi-ends-2026-up-229-after-final-day-drop-nikkei-gains-21/"),
      src("HolaNews — El Nikkei japonés cierra 2026 con un alza del 21.3%", "https://holanews.com/el-nikkei-japones-cierra-2026-con-un-alza-del-213-y-enlaza-cuatro-anos-de-subidas/"),
      src("Global View — Kospi Slips in Final Session as Nikkei Ends 2026 Up 21%", "https://global-view.com/market-desk/overnight-kospi-final-session/"),
      src("Investing.com — U.S. stock futures tick higher ahead of Fed minutes", "https://in.investing.com/news/stock-market-news/us-stock-futures-muted-after-wall-st-ends-lower-fed-mins-awaited-5775592"),
      src("PrimeXBT — S&P 500 futures edge higher as traders await Fed minutes", "https://primexbt.com/news/sp-500-futures-edge-higher-as-traders-await-fed-minutes-after-two-days-of-losses/"),
      src("FinancialMarkets.com — The Fed's Minutes Arrive With Markets Already Sure of a January Hike", "https://www.financialmarkets.com/article/the-feds-minutes-arrive-with-markets-already-sure-of-a-january-hike-the-open-que"),
    ],
    developing: true, authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-30T12:58:00Z", eventDate: "2026-12-29T12:00:00Z", slug: "tsmc-subiria-precios-chips-avanzados-hasta-10-por-ciento-2027-reportes-sin-confirmar", kind: "breve",
    title: "TSMC subiría hasta 10% el precio de sus chips más avanzados en 2027, según reportes",
    subtitle: "La empresa taiwanesa no ha confirmado el aumento. La demanda de inteligencia artificial mantiene sus fábricas casi al límite.",
    category: "tecnologia", regions: ["china-asia-pacifico"], countries: ["TWN"], tags: ["TSMC", "chips", "semiconductores", "inteligencia artificial", "precios"],
    summary: [
      "Los reportes hablan de alzas de entre 5% y 10%.",
      "El primer trimestre de 2027 es la fecha más citada.",
      "Un chip más caro no eleva en la misma proporción el precio de un teléfono.",
    ],
    body: `[EN DESARROLLO] TSMC, el mayor fabricante de chips por encargo del mundo, prepara aumentos de hasta 10% para 2027, según Nikkei Asia y Analytics India Magazine. La compañía no los ha confirmado.

## Qué se ha publicado

[EN DESARROLLO] ShiftDelete y The Outpost, que recogen reportes de la industria, hablan de un alza de entre 5% y 10% para los procesos avanzados. La fecha más mencionada es el primer trimestre de 2027.

[EN DESARROLLO] Los reportes no coinciden en el alcance. Nikkei Asia incluye también la producción de chips maduros, mientras que los demás se concentran en los avanzados.

## Por qué subirían

[ANÁLISIS] Los reportes apuntan a la demanda de inteligencia artificial, que mantiene las fábricas casi llenas. Cuando hay más pedidos que capacidad, el fabricante puede cobrar más, sobre todo si sus clientes tienen pocas alternativas.

## Qué significa para usted

[ANÁLISIS] Un alza de 10% en la fabricación del chip no equivale a un teléfono o una computadora 10% más caros. El procesador es solo una parte del costo, y cada marca decide cuánto absorbe y cuánto traslada al cliente.

[ANÁLISIS] El efecto sería más claro en los equipos con chips grandes y costosos, como tarjetas gráficas y servidores para inteligencia artificial.

## Qué sigue

[ANÁLISIS] TSMC suele dar detalles a los inversionistas al presentar resultados trimestrales. Hasta entonces, las cifras deben tratarse como reportes y no como un anuncio.`,
    context: "TSMC fabrica los procesadores que diseñan empresas como Apple y Nvidia, que no tienen fábricas propias para esos chips.",
    whyItMatters: "Casi toda la electrónica avanzada depende de sus fábricas, así que un cambio de precios alcanza a muchas industrias.",
    consequences: "Podría reducir los márgenes de los diseñadores de chips o encarecer equipos a lo largo de 2027.",
    mexicoImpact: "Puede influir en el precio de equipos electrónicos y en los costos de las plantas que ensamblan servidores en el país.",
    mapEvent: { lat: 24.7740, lng: 121.0130, kind: "evento", label: "Hsinchu, Taiwán (sede de TSMC)" },
    sources: [
      src("Nikkei Asia — TSMC to raise chipmaking prices by up to 10% from 2027", "https://asia.nikkei.com/business/technology/exclusive-tsmc-to-raise-chipmaking-prices-by-up-to-10-from-2027"),
      src("Analytics India Magazine — TSMC's Advanced Chip Prices Could Rise By 10% in 2027: Reports", "https://analyticsindiamag.com/ai-news/tsmcs-advanced-chip-prices-could-rise-by-up-to-10-in-2027-reports"),
      src("ShiftDelete — TSMC reportedly plans 5% to 10% advanced chip price hike in 2027", "https://shiftdelete.net/en/tsmc-2027-price-increase-advanced-nodes-report"),
      src("The Outpost — TSMC may raise advanced chip prices 5-10% in 2027", "https://theoutpost.ai/news-story/tsmc-could-raise-advanced-chip-prices-5-10-in-2027-as-its-fabs-run-near-full-38368/"),
    ],
    developing: true, authorName: DESK, authorRole: "Tecnología",
  },
];

export default day;
