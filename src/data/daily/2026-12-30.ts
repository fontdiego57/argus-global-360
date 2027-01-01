import { DESK, INVEST, photo, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  {
    at: "2026-12-30T12:58:00Z", updatedAt: "2026-12-31T01:57:00Z", slug: "rusia-55-misiles-350-drones-ucrania-krivi-rig-223-mineros-apagones-antes-tregua-30-diciembre", kind: "noticia", featured: true,
    title: "Rusia lanza 55 misiles y 350 drones contra Ucrania horas antes de la tregua; rescatan a los mineros atrapados",
    subtitle: "El ataque dejó sin luz a Krivói Rog y a Járkov. Hay al menos un muerto en Brovary y los balances nacionales aún no coinciden.",
    category: "rusia-ucrania", regions: ["rusia-ucrania", "europa"], countries: ["UKR", "RUS"], tags: ["Ucrania", "Rusia", "Krivói Rog", "mineros", "misiles", "apagones", "tregua de Año Nuevo"],
    summary: [
      "Ucrania dice haber neutralizado dos de 15 misiles balísticos y 38 de 40 de crucero.",
      "La red eléctrica, la calefacción y el agua fueron los blancos principales.",
      "La tregua de 48 horas empezó el miércoles a las 15:01, hora del centro de México.",
    ],
    body: `[HECHO] Rusia lanzó unos 55 misiles y 350 drones contra Ucrania durante la noche del martes al miércoles 30 de diciembre, según la fuerza aérea ucraniana, citada por Ukrainska Pravda y Censor.net.

[HECHO] El ataque dejó sin electricidad a Krivói Rog, la ciudad natal de Volodímir Zelenski, y atrapó a 223 mineros bajo tierra, según Al Jazeera, Ukrainska Pravda y Meduza.

## Los mineros

[HECHO] La operación para subirlos empezó tras el corte de luz, según Al Jazeera y The New Voice of Ukraine. En un balance intermedio, 77 habían salido y 146 seguían en las minas, según el segundo medio.

[HECHO] Actualización de la tarde: todos los mineros ya están en la superficie, según las autoridades de la ciudad citadas por Kyiv Post y Nacionale.

[EN DESARROLLO] El número total no coincide. Kyiv Post cuenta 332 rescatados en todas las minas afectadas y explica que 223 corresponden a una de ellas. La mayoría de los medios mantiene 223 como total.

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

[HECHO] Actualización de la noche: la tregua de 48 horas ya entró en vigor, a las 23:01 en Kiev, según CNN y RT. También está previsto completar el canje de 1,400 prisioneros el jueves.

[HECHO] La primera parte del canje ya se hizo: 350 prisioneros regresaron a cada país este miércoles, según Meduza y Arab News.

[ANÁLISIS] Falta confirmar el balance de víctimas y si el alto el fuego se respeta mejor que el de Navidad.`,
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
      src("Kyiv Post — 332 Miners Rescued After Russian Strikes Trigger Blackouts in Ukraine", "https://www.kyivpost.com/post/94252"),
      src("Nacionale — Officials say all 223 were brought up after the blackout", "https://www.nacionale.com/en/articles/kryvyi-rih-blackout-trapped-miners-are-they-out-223-rescued"),
      src("Meduza — Russia and Ukraine swap 350 prisoners each at the Belarusian border", "https://meduza.io/en/news/2026/12/30/russia-and-ukraine-swap-350-prisoners-each-at-the-belarusian-border-continuing-the-war-s-largest-exchange"),
      src("Arab News — Russia, Ukraine swap 350 POWs each in US-brokered exchange", "https://www.arabnews.com/world/russia-ukraine-swap-350-pows-each-in-us-brokered-exchange-moscow-3018307"),
      src("JBizNews — Trapped Miners All Brought Up After Russian Strikes Black Out Kryvyi Rih", "https://jbiznews.com/kryvyi-rih-miners-rescued-russian-strikes-blackout/"),
      src("CNN — New Year ceasefire takes effect hours after deadly Russia-Ukraine strikes", "https://www.cnn.com/2026/12/30/europe/russia-strikes-ukraine-power-new-year-ceasefire-intl-hnk"),
      src("RT — Russia-Ukraine New Year truce comes into effect", "https://rt-english.com/russia/650853-russia-ukraine-new-year-truce/"),
      src("USA Herald — 223 Miners Trapped in the Dark", "https://usaherald.com/223-miners-trapped-rescued-russia-strikes-ukraine-power-grid-new-year-truce/"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-30T12:58:00Z", updatedAt: "2026-12-31T01:57:00Z", eventDate: "2026-12-29T12:00:00Z", slug: "mazatlan-refuerzo-tres-mil-ejercito-guardia-nacional-murcielagos-familia-santa-fe-asesinada", kind: "noticia", featured: true,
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

[DECLARACIÓN: Graciela Domínguez] Actualización de la noche: la gobernadora de Sinaloa pidió este miércoles a las familias no perder la esperanza, según Infobae y Luces del Siglo.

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
      src("Infobae México — Gobernadora de Sinaloa pide a las familias mantener la «esperanza» ante ola de violencia", "https://www.infobae.com/mexico/2026/12/30/gobernadora-de-sinaloa-pide-a-las-familias-mantener-la-esperanza-ante-ola-de-violencia/"),
      src("Luces del Siglo — Gobernadora de Sinaloa pide «esperanza» ante ola violenta", "https://lucesdelsiglo.com/2026/12/30/gobernadora-de-sinaloa-pide-esperanza-ante-ola-violenta-nacional/"),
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
  {
    at: "2026-12-30T19:55:00Z", slug: "servicio-universal-de-salud-arranca-1-enero-2027-24-estados-1315-consultorios-que-incluye", kind: "noticia", featured: true,
    title: "El Servicio Universal de Salud arranca el viernes en 24 estados: qué incluye y qué tendrá que esperar",
    subtitle: "Las urgencias se atenderán sin importar la afiliación. Los primeros 1,315 consultorios abrirían el lunes 4 de enero y el resto, por etapas.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["Servicio Universal de Salud", "IMSS-Bienestar", "Sheinbaum", "Eduardo Clark", "consultorios", "urgencias"],
    summary: [
      "La primera etapa empieza el 1 de enero en las 24 entidades donde opera IMSS-Bienestar.",
      "La meta es llegar a unos 6,300 consultorios en enero y a 12 mil entre febrero y marzo.",
      "Laboratorio, imagen y radioterapia se sumarán en la segunda mitad de 2027.",
    ],
    body: `[HECHO] El Servicio Universal de Salud entra en vigor el viernes 1 de enero de 2027 en los 24 estados donde opera IMSS-Bienestar, según Sin Embargo, SDP Noticias y El Universal. El gobierno lo presentó este miércoles, en la última conferencia matutina del año.

## Qué incluye desde enero

[HECHO] La primera etapa contempla urgencias sin importar a qué institución esté afiliada la persona, vacunación y continuidad de tratamientos, según La Razón e Infobae.

[HECHO] También abarca embarazos de alto riesgo y atención de infartos, según El Universal e Infobae.

## Los consultorios abrirán poco a poco

[HECHO] Los primeros 1,315 consultorios empezarían a funcionar el lunes 4 de enero, según Polemón y Maya Comunicación.

[HECHO] El plan es cerrar enero con alrededor de 6,300 y llegar a unos 12 mil después, según Maya Comunicación y La Razón. No todos abrirán a la vez, porque algunos espacios siguen en acondicionamiento, según El Universal.

[ANÁLISIS] La cifra ha bajado un poco. En noviembre, el propio gobierno hablaba de 6,710 consultorios listos para enero. La diferencia es pequeña, pero indica que conviene revisar las aperturas reales y no solo las metas.

## Lo que todavía no llega

[HECHO] Los estudios de laboratorio e imagen y la radioterapia entre instituciones quedaron para la segunda mitad de 2027, según Infobae y El Universal.

[ANÁLISIS] Eso marca el límite práctico del arranque. Una persona sin afiliación podrá ser atendida en una urgencia, pero no debe suponer que ya tiene acceso a cualquier estudio o especialista en cualquier hospital público.

## Qué hacer si necesita atención

[EN DESARROLLO] Los reportes no coinciden en cómo se pedirá la credencial. Unos la presentan como requisito y otros dicen que habrá atención sin ella. Si puede, tramítela, pero en una urgencia acuda al hospital más cercano.

[ANÁLISIS] Antes de ir a un consultorio nuevo, confirme que ya esté abierto. Para lo que no sea urgente, su clínica habitual sigue siendo la opción más segura durante estas semanas.

## Qué sigue

[ANÁLISIS] La prueba será la operación diaria: personal completo, medicinas en existencia y hospitales que no rechacen a pacientes de otra institución. El primer corte útil llegará al terminar enero.`,
    context: "Los servicios públicos de salud en México están divididos por afiliación, principalmente entre IMSS, ISSSTE e IMSS-Bienestar. El nuevo esquema busca que compartan atención.",
    whyItMatters: "Cambia quién puede ser atendido y dónde, sobre todo para las personas sin seguridad social.",
    consequences: "Puede aliviar los centros de salud, pero también cargar más las urgencias si la demanda crece antes que el personal.",
    mexicoImpact: "Directo: aplica primero en 24 entidades y se ampliará por etapas durante 2027 y 2028.",
    mapEvent: { lat: 19.4326, lng: -99.1332, kind: "evento", label: "Ciudad de México (anuncio en Palacio Nacional)" },
    sources: [
      src("Sin Embargo — Servicio Universal de Salud entrará en vigor el 1 de enero de 2027; ¿cómo funcionará?", "https://www.sinembargo.mx/4929454/servicio-universal-de-salud-entrara-en-vigor-el-1-de-enero-de-2027-como-funcionara/"),
      src("SDP Noticias — Eduardo Clark anuncia entrada en vigor del Servicio Universal de Salud en México", "https://www.sdpnoticias.com/mexico/eduardo-clark-anuncia-entrada-en-vigor-del-servicio-universal-de-salud-en-mexico/"),
      src("El Universal — Primera etapa del Servicio Universal de Salud arranca el 1 de enero en 24 estados", "https://www.eluniversal.com.mx/nacion/primera-etapa-del-servicio-universal-de-salud-arranca-este-viernes-en-24-estados-operara-en-casi-mil-hospitales/"),
      src("El Universal — Apertura de consultorios del Sistema Universal de Salud será gradual, afirma Sheinbaum", "https://www.eluniversal.com.mx/nacion/apertura-de-consultorios-del-sistema-universal-de-salud-sera-gradual-afirma-sheinbaum-preve-abrir-12-mil-unidades/"),
      src("La Razón — El 1 de enero inicia el Servicio Universal de Salud con urgencias, vacunación, continuidad de tratamientos", "https://www.razon.com.mx/mexico/2026/12/30/csp-el-1-de-enero-inicia-el-servicio-universal-de-salud-con-urgencias-vacunacion-continuidad-de-tratamientos/"),
      src("La Razón — Sheinbaum anuncia apertura gradual de 6 mil consultorios", "https://www.razon.com.mx/mexico/2026/12/30/sheinbaum-anuncia-apertura-gradual-de-6-mil-consultorios-del-servicio-universal-de-salud/"),
      src("Infobae México — Servicio Universal de Salud arranca el 1 de enero de 2027 en 24 estados", "https://www.infobae.com/mexico/2026/12/30/servicio-universal-de-salud-arranca-el-1-de-enero-de-2027-en-24-estados-consultorios-atenderan-urgencias/"),
      src("Infobae México — El Servicio Universal de Salud entra en vigor en enero del 2027: qué servicios brindará", "https://www.infobae.com/mexico/2026/12/23/el-servicio-universal-de-salud-entra-en-vigor-en-enero-del-2027/"),
      src("Polemón — Sheinbaum anuncia arranque del Servicio Universal de Salud en 2027 con más de mil 300 consultorios", "https://polemon.mx/sheinbaum-anuncia-arranque-del-servicio-universal-de-salud-en-2027-con-mas-de-mil-300-consultorios"),
      src("Maya Comunicación — Mañanera 30 de diciembre: así arranca la salud universal", "https://mayacomunicacion.com.mx/mananera-30-diciembre-servicio-universal-salud-enero-2027/"),
      src("Presidencia de México — En enero de 2027 estarán listos los primeros 6 mil 710 consultorios", "https://www.gob.mx/presidencia/prensa/en-enero-de-2027-estaran-listos-los-primeros-6-mil-710-consultorios-del-servicio-universal-de-salud-presidenta-claudia-sheinbaum"),
    ],
    developing: true, authorName: DESK, authorRole: "Política",
  },
  {
    at: "2026-12-30T19:55:00Z", slug: "sheinbaum-mexico-no-necesita-escudo-de-las-americas-descarta-bloque-latinoamericano-cuba-onu", kind: "noticia", featured: true,
    title: "Sheinbaum: México no necesita el Escudo de las Américas y tampoco creará un bloque para contrarrestarlo",
    subtitle: "La presidenta dice que la relación con Washington se atiende de forma directa. También pide que la ONU no permita usar a Cuba como argumento para más ataques.",
    category: "diplomacia", regions: ["mexico", "america-latina", "estados-unidos-canada"], countries: ["MEX", "USA", "CUB"], tags: ["Sheinbaum", "Escudo de las Américas", "Trump", "Cuba", "CELAC", "ONU"],
    summary: [
      "Es su respuesta a la declaración firmada el martes en Mar-a-Lago.",
      "Considera que la iniciativa es de Trump y está fuera del marco de la ONU.",
      "Sostiene que Cuba no representaba un riesgo para Estados Unidos.",
    ],
    body: `[DECLARACIÓN: Claudia Sheinbaum] «No necesitamos del Escudo de las Américas», respondió la presidenta este miércoles 30 de diciembre, según El Universal y Latinus. Descartó así que México se sume al grupo que encabeza Donald Trump.

[HECHO] También descartó impulsar un bloque latinoamericano alternativo, según El Universal y Latinus.

## Sus argumentos

[DECLARACIÓN: Claudia Sheinbaum] México ya tiene comunicación directa con el gobierno estadounidense sobre seguridad y comercio, por lo que no requiere otro mecanismo, según El Heraldo de México y Latinus.

[DECLARACIÓN: Claudia Sheinbaum] La presidenta describió al Escudo como una convocatoria de Trump que no surge de la ONU, y defendió una relación entre Estados iguales, según El Imparcial y El Universal.

## Cuba, el tema de fondo

[HECHO] La respuesta llega un día después de que Trump y gobiernos aliados firmaran en Florida una declaración sobre Cuba, como publicamos esta mañana.

[DECLARACIÓN: Claudia Sheinbaum] La mandataria sostuvo que Cuba no era un riesgo para Estados Unidos antes del ataque del lunes. Pidió que la ONU evite que ese argumento justifique nuevas ofensivas, según La Silla Rota e Informador.

[HECHO] Washington afirma que el blanco fue un programa de drones y misiles. La Habana lo niega.

## Qué significa

[ANÁLISIS] Sheinbaum rechaza el grupo sin convertirlo en una pelea. Dice que no a la invitación política, pero mantiene abierto el canal bilateral, que es donde se decide lo que más pesa para México: seguridad, migración y T-MEC.

[ANÁLISIS] Descartar un bloque contrario apunta en la misma dirección. Un frente regional tendría costo ante Washington y poca fuerza real, porque América Latina está dividida sobre Cuba.

[ANÁLISIS] El riesgo está en la presión de Trump, que esta semana volvió a hablar de los cárteles. Quedarse fuera del Escudo puede ser usado como argumento contra México en las próximas negociaciones.

## Qué sigue

[HECHO] Fue la última conferencia del año. La presidenta las retomará el lunes 4 de enero, según El Imparcial y XEU.

[ANÁLISIS] Hay que observar si Washington responde a la negativa y si México, Brasil y Canadá vuelven a pronunciarse juntos sobre Cuba.`,
    context: "Estados Unidos atacó instalaciones en el puerto de La Habana el 28 de diciembre. México, Brasil y Canadá pidieron ese día evitar nuevas acciones militares.",
    whyItMatters: "Fija la posición de México ante un grupo regional que ya respalda políticamente a Washington sobre Cuba.",
    consequences: "Mantiene a México fuera de las decisiones del grupo y puede añadir fricción a la relación con Trump.",
    mexicoImpact: "Directo: toca la política exterior, la cooperación en seguridad y el ambiente para las conversaciones comerciales.",
    heroImage: photo("zocalo", "Zócalo de la Ciudad de México y Palacio Nacional. Foto de archivo."),
    sources: [
      src("El Universal — No necesitamos del Escudo de las Américas, dice Sheinbaum; descarta impulsar un bloque latinoamericano", "https://www.eluniversal.com.mx/nacion/no-necesitamos-del-escudo-de-las-americas-dice-sheinbaum-descarta-impulsar-un-bloque-latinoamericano/"),
      src("Latinus — «No necesitamos del Escudo de las Américas», afirma Sheinbaum", "https://latinus.us/mexico/2026/12/30/no-necesitamos-del-escudo-de-las-americas-afirma-sheinbaum-en-medio-de-tensiones-con-eu-por-ataque-a-cuba-186692.html"),
      src("El Heraldo de México — Asegura Sheinbaum que México no necesita del Escudo de las Américas", "https://heraldodemexico.com.mx/nacional/2026/12/30/asegura-sheinbaum-que-mexico-no-necesita-del-escudo-de-las-americas-2940911.html"),
      src("El Imparcial — «No necesitamos el Escudo de las Américas»: Sheinbaum responde a Trump", "https://www.elimparcial.com/mexico/2026/12/30/no-necesitamos-el-escudo-de-las-americas-sheinbaum-responde-a-trump-y-defiende-igualdad-de-los-estados/"),
      src("La Silla Rota — Sheinbaum: Cuba no era un riesgo para EU antes del ataque", "https://lasillarota.com/nacion/2026/12/30/sheinbaum-cuba-no-era-un-riesgo-para-eu-antes-del-ataque-543620.html"),
      src("Informador — «No había riesgo»: Sheinbaum reacciona al argumento de Estados Unidos para atacar Cuba", "https://www.informador.mx/mexico/no-habia-riesgo-sheinbaum-reacciona-al-argumento-de-estados-unidos-para-atacar-cuba-20261230-0036.html"),
      src("El Imparcial — Sheinbaum confirma que la última mañanera de 2026 será este miércoles", "https://www.elimparcial.com/mexico/2026/12/29/claudia-sheinbaum-confirma-que-la-ultima-conferencia-mananera-de-2026-sera-este-miercoles-30-de-diciembre-y-anuncia-que-retomara-sus-encuentros-con-la-prensa-hasta-el-lunes-4-de-enero-despues-de-una-pausa-por-las-celebraciones-de-ano-nuevo/"),
      src("XEU — Esta será la última mañanera de Sheinbaum de 2026", "https://xeu.mx/nacional/1445299/esta-sera-la-ultima-mananera-de-sheinbaum-de-2026"),
    ],
    authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-30T19:55:00Z", slug: "sheinbaum-anuncia-plan-contra-extorsion-2027-sur-estado-de-mexico-miedo-a-denunciar", kind: "noticia",
    title: "Sheinbaum anuncia otro plan contra la extorsión para 2027 y admite que el problema sigue en el sur del Edomex",
    subtitle: "El miedo a denunciar y la dificultad para probar el delito son los principales obstáculos. El gobierno aún no ha presentado acciones ni metas.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["extorsión", "cobro de piso", "Estado de México", "Sheinbaum", "FGR", "Guardia Nacional"],
    summary: [
      "El plan se dará a conocer en 2027; no hay fecha exacta.",
      "Busca que más investigaciones lleguen ante un juez.",
      "El anuncio reconoce que los operativos no han eliminado el cobro de piso.",
    ],
    body: `[HECHO] El gobierno federal presentará en 2027 un nuevo plan contra la extorsión, anunció la presidenta Claudia Sheinbaum este miércoles 30 de diciembre, según El Universal, Informador y Por Esto.

[HECHO] El sur del Estado de México tendrá atención especial. La presidenta reconoció que ahí el delito persiste, según El Universal y Por Esto.

## Por qué cuesta tanto castigarlo

[DECLARACIÓN: Claudia Sheinbaum] La presidenta señaló que muchas víctimas no denuncian por temor a represalias y que es difícil probar este delito, según Informador y Uniradio Informa.

[ANÁLISIS] Las dos cosas van juntas. Sin denuncia no suele haber testigo ni rastro del pago, y sin eso el caso se debilita ante un juez. Detener a alguien no garantiza una sentencia.

## Qué se sabe del plan

[HECHO] La idea es reforzar el trabajo conjunto de la Guardia Nacional, la Fiscalía General de la República y la Secretaría de Seguridad federal con las autoridades de los estados, según Informador y Amexi.

[EN DESARROLLO] No se han publicado las acciones concretas, el presupuesto ni las metas.

## Qué significa

[ANÁLISIS] Que haga falta otro plan, cuando ya existe una estrategia nacional desde julio de 2025, es una admisión de que los operativos solos no bastan. Sacan de circulación a algunos responsables, pero el negocio sigue si otro grupo ocupa su lugar.

[ANÁLISIS] Tres datos permitirían medir si funciona: cuántas denuncias se convierten en sentencias, cuánto tardan y cuántas víctimas reciben protección. El número de detenidos, por sí mismo, dice poco.

## Si le ocurre a usted

[ANÁLISIS] No entregue datos personales ni haga depósitos por una llamada. Guarde números, mensajes y comprobantes. La denuncia anónima se recibe en el 089 y las emergencias en el 911.

## Qué sigue

[ANÁLISIS] Falta conocer la fecha de presentación y si el plan incluye medidas para proteger a quien denuncia, que es el punto débil señalado por la propia presidenta.`,
    context: "En días recientes hubo detenciones por extorsión a comercios en Metepec y Toluca, en el Estado de México.",
    whyItMatters: "La extorsión encarece productos, cierra negocios y suele quedar fuera de las estadísticas porque no se denuncia.",
    consequences: "Podría haber más operativos y cambios en la manera de integrar las investigaciones durante 2027.",
    mexicoImpact: "Directo para comerciantes, transportistas y productores, sobre todo en el sur mexiquense.",
    mapEvent: { lat: 18.9617, lng: -99.9, kind: "evento", label: "Sur del Estado de México (zona de referencia)" },
    sources: [
      src("El Universal — Sheinbaum alista plan contra la extorsión; reconoce que persiste el problema en el sur del Edomex", "https://www.eluniversal.com.mx/nacion/sheinbaum-alista-plan-contra-la-extorsion-reconoce-que-persiste-el-problema-en-el-sur-del-edomex/"),
      src("Informador — Sheinbaum prepara nuevo plan contra la extorsión; así buscará combatir este delito en 2027", "https://www.informador.mx/mexico/sheinbaum-prepara-nuevo-plan-contra-la-extorsion-asi-buscara-combatir-este-delito-en-2027-20261230-0059.html"),
      src("Por Esto — Gobierno federal anuncia plan contra la extorsión en 2027; reforzará estrategia en el sur del Edomex", "https://www.poresto.com/mexico/2026/12/30/gobierno-federal-anuncia-plan-extorsion-reforzara-estrategia-sur-edomex.html"),
      src("Uniradio Informa — Sheinbaum busca frenar la extorsión; reconoce dificultades para acreditar el delito", "https://www.uniradioinforma.com/gobierno/sheinbaum-busca-frenar-extorsion-reconoce-dificultades-acreditar-delito-n921993"),
      src("Amexi — Sheinbaum anuncia plan nacional contra la extorsión en 2027", "https://amexi.com.mx/nacional/sheinbaum-anuncia-plan-nacional-contra-extorsion-2027/"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2026-12-30T19:55:00Z", updatedAt: "2026-12-31T01:57:00Z", slug: "minutas-fed-diciembre-2026-casi-todos-ven-mas-alzas-inflacion-estancada-petroleo-cae-2-por-ciento", kind: "noticia", featured: true,
    title: "Minutas de la Fed: casi todos los funcionarios ven más alzas de tasas y algunos plantearon medio punto",
    subtitle: "La mayoría cree que el avance contra la inflación se estancó. Wall Street cerró con su tercera baja seguida y el petróleo perdió más de 2%.",
    category: "economia", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "MEX"], tags: ["Fed", "minutas", "tasas de interés", "inflación", "Wall Street", "petróleo", "Banxico"],
    summary: [
      "El alza de diciembre, a un rango de 4.00%–4.25%, fue unánime.",
      "El mercado calcula cerca de 85% de probabilidad de otra subida en enero.",
      "El S&P 500 cerró con una baja de 0.8%.",
    ],
    body: `[HECHO] Casi todos los funcionarios de la Reserva Federal consideran que probablemente habrá que seguir subiendo las tasas de interés, según las minutas de su reunión de diciembre publicadas este miércoles 30 y citadas por CNBC, Quartz y The Korea Times.

[HECHO] La mayoría opinó que el avance de la inflación hacia la meta de 2% se ha estancado, según Trend and Ticker y The Korea Times.

## Hubo quien pensó en un alza mayor

[HECHO] «Un par» de participantes vio argumentos para subir medio punto, aunque aceptó el cuarto de punto, según CNBC y Quartz.

[HECHO] La decisión, tomada el 9 de diciembre, dejó la tasa entre 4.00% y 4.25% por 12 votos a cero, según Quartz y Stock Analysis.

[ANÁLISIS] Lo relevante es el tono. La discusión ya no es si habrá más alzas, sino cuántas y a qué ritmo. El medio punto no es el escenario principal, pero ya está sobre la mesa.

## Cómo reaccionó el mercado

[HECHO] Actualización de la noche: el S&P 500 cerró con una baja de 0.8% y el Dow perdió cerca de 1%, según AP y Stock Titan. Los detalles están en nuestra nota de cierre.

[HECHO] Las acciones ya bajaban tras la publicación, según Bloomberg y Yahoo Finance. El rendimiento del bono del Tesoro a 10 años seguía cerca de 5.06%, según Bloomberg y AP.

[HECHO] El petróleo caía más de 2%, según RTÉ y EnergyNow. Las reservas de crudo de Estados Unidos aumentaron cerca de 5 millones de barriles, de acuerdo con el dato oficial citado por FXStreet y FinScans. Es menos que los 8.5 millones que había estimado la industria.

[ANÁLISIS] La reacción fue moderada porque el alza de enero ya estaba casi descontada, con una probabilidad de alrededor de 85%.

## Qué significa para México

[ANÁLISIS] Una Fed que sigue subiendo reduce la ventaja de los rendimientos en pesos y limita el margen de Banxico. Para los hogares, el efecto llega por dos vías: un dólar con más fuerza y créditos que tardan más en abaratarse.

[ANÁLISIS] El petróleo compensa una parte. Si la baja se mantiene, quita presión al costo de los combustibles importados, aunque también reduce los ingresos por exportación de crudo.

## Qué sigue

[HECHO] La próxima decisión de la Fed será el 27 de enero. Los mercados estadounidenses abren el jueves y cierran el viernes por Año Nuevo.

[ANÁLISIS] Los datos de empleo e inflación de enero serán la última revisión antes de esa reunión.

${INVEST}`,
    context: "La Fed ha subido su tasa varias veces en 2026 para contener una inflación que no regresa a la meta de 2%.",
    whyItMatters: "Las tasas de Estados Unidos influyen en el dólar, los créditos y los flujos de dinero hacia países como México.",
    consequences: "Más alzas pueden fortalecer al dólar, presionar a los metales y encarecer el financiamiento mundial.",
    mexicoImpact: "Afecta el tipo de cambio y el margen de Banxico para mover su propia tasa en 2027.",
    heroImage: photo("fed", "Edificio Eccles, sede de la Junta de la Reserva Federal. Foto de archivo."),
    sources: [
      src("CNBC — Fed officials see more rate hikes ahead, with some open to bigger moves, minutes show", "https://www.cnbc.com/2026/12/30/fed-officials-see-more-rate-hikes-ahead-with-some-open-to-bigger-moves-minutes-show.html"),
      src("Quartz — Fed minutes show nearly all officials see more rate hikes ahead", "https://qz.com/fed-minutes-december-quarter-point-hike-half-point-123026"),
      src("The Korea Times — Fed minutes signal more rate hikes, heightened inflation concerns", "https://www.koreatimes.co.kr/world/20261231/fed-minutes-signal-more-rate-hikes-heightened-inflation-concerns"),
      src("Trend and Ticker — Fed minutes show every official backed the December hike", "https://trendandticker.com/news/markets/capital-markets/2026-12-30/fed-minutes-december-every-participant-backed-hike-inflation-stalled"),
      src("Stock Analysis — Fed minutes show almost all officials saw more rate hikes ahead", "https://stockanalysis.com/news/fed-minutes-december-2026/"),
      src("Bloomberg — Stock Market Today: Dow, S&P Live Updates for Dec. 30", "https://bloomberg.com/news/articles/2026-12-29/stock-market-today-dow-s-p-live-updates"),
      src("Yahoo Finance — Stock market today: Dow, S&P 500, Nasdaq fall with Fed minutes in focus", "https://finance.yahoo.com/markets/live/stock-market-today-wednesday-december-30-dow-sp-500-nasdaq-123530806.html"),
      src("AP / KSTP — US stocks slide for third straight day ahead of the release of Fed minutes", "https://kstp.com/kstp-news/business-news/us-stocks-slide-for-third-straight-day-ahead-of-the-release-of-fed-minutes/"),
      src("AP / U.S. News — How Major US Stock Indexes Fared Wednesday 12/30/2026", "https://www.usnews.com/news/business/articles/2026-12-30/how-major-us-stock-indexes-fared-wednesday-12-30-2026"),
      src("Stock Titan — S&P 500 Falls for a Third Day", "https://stocktitan.net/articles/stock-market-today-live-december-30-2026"),
      src("RTÉ — Oil prices fall more than 2% on rising US inventories", "https://www.rte.ie/news/business/2026/1230/1604310-world-oil-prices/"),
      src("EnergyNow — Oil Prices Fall More Than 2% as Surging U.S. Crude Inventories Outweigh Supply Risks", "https://energynow.com/2026/12/oil-prices-fall-more-than-2-as-surging-u-s-crude-inventories-outweigh-middle-eastern-supply-risks/"),
      src("FXStreet — WTI falls for fifth straight day as US crude stockpiles surge", "https://fxstreet.com/news/wti-falls-for-fifth-straight-day-as-us-crude-stockpiles-surge-202612301815"),
      src("FinScans — WTI and Brent Slip as US Crude Inventories Climb by 5 Million Barrels", "https://finscans.com/news/2026/12/30/wti-and-brent-slip-as-us-crude-inventories-climb-by-5"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2026-12-30T19:55:00Z", slug: "buque-tanque-alcanzado-refineria-jazan-aramco-huties-siete-puertos-mar-rojo-evacuar-30-diciembre", kind: "noticia",
    title: "Alcanzan un buque tanque en la refinería saudí de Jazán; los hutíes exigen evacuar siete puertos del mar Rojo",
    subtitle: "La tripulación está a salvo. El grupo yemení reivindicó ataques contra instalaciones de energía y un aeropuerto, que Riad no ha confirmado.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["SAU", "YEM"], tags: ["Jazán", "Aramco", "hutíes", "mar Rojo", "Yeda", "Yanbu", "petróleo"],
    summary: [
      "El impacto fue antes del amanecer del miércoles, según la agencia británica UKMTO.",
      "La advertencia incluye a Yeda, Yanbu, Jazán y NEOM.",
      "No hay reportes de que los puertos hayan parado.",
    ],
    body: `[HECHO] Un buque tanque fue alcanzado antes del amanecer de este miércoles 30 de diciembre en la refinería de Aramco en Jazán, al suroeste de Arabia Saudita, según The National y Gulf News.

[HECHO] La tripulación está a salvo y no hay daño ambiental reportado, según los avisos marítimos citados por esos medios.

[EN DESARROLLO] No está claro qué lo golpeó. The National, que cita a la agencia británica UKMTO, habla de un proyectil no identificado; Gulf News menciona dos drones. Tampoco se ha establecido quién fue el responsable.

## Lo que reivindican los hutíes

[DECLARACIÓN: Yahya Saree] El portavoz militar hutí se atribuyó ataques contra depósitos de energía en Najrán y Jazán, una estación de bombeo de Aramco al este de Yanbu y el aeropuerto de Abha, según Al Jazeera y The Defense Post.

[EN DESARROLLO] Las autoridades saudíes no han confirmado esos ataques, según The Defense Post y Türkiye Today.

## La amenaza a los puertos

[HECHO] Los hutíes pidieron evacuar siete puertos saudíes del mar Rojo, entre ellos Yeda, Yanbu, Jazán y NEOM, según The Defense Post y Arab Times. Advirtieron a las navieras que los barcos que no obedezcan pueden ser atacados.

[DECLARACIÓN: hutíes] El grupo presenta la medida como respuesta a ataques contra puertos yemeníes, según The Defense Post y Al Jazeera.

[EN DESARROLLO] Hasta la mañana del miércoles no había reportes de que las operaciones se detuvieran en Yeda, Yanbu o Jazán.

## Qué significa

[ANÁLISIS] Yanbu es la pieza sensible. Con el paso por Ormuz restringido, el mar Rojo es la principal salida alterna del crudo saudí. Amenazar ambas rutas reduce las opciones de Riad y encarece los seguros, aunque los barcos sigan navegando.

[ANÁLISIS] El mercado, por ahora, no reacciona con alarma: el petróleo bajó este miércoles porque pesaron más las reservas de Estados Unidos. Eso cambiaría si un puerto grande dejara de operar.

## Qué sigue

[ANÁLISIS] Las señales a vigilar son tres: si las navieras cancelan escalas, si la coalición saudí responde en Yemen y si UKMTO confirma el tipo de arma.`,
    context: "La refinería de Jazán ha sido atacada varias veces desde julio. Los hutíes, aliados de Irán, y la coalición que dirige Arabia Saudita han intensificado sus ataques en diciembre.",
    whyItMatters: "El mar Rojo es una ruta clave para el petróleo y el comercio entre Asia y Europa, y la alternativa saudí a Ormuz.",
    consequences: "Pueden subir los seguros y los fletes, y crece el riesgo de una respuesta militar saudí en Yemen.",
    mexicoImpact: "Indirecto: una interrupción en los puertos saudíes elevaría el precio del crudo, de los combustibles y de los fletes.",
    mapEvent: { lat: 16.8892, lng: 42.5511, kind: "conflicto", label: "Jazán, Arabia Saudita" },
    sources: [
      src("The National — Tanker at Aramco refinery struck by projectile, UKMTO says", "https://www.thenationalnews.com/news/mena/2026/12/30/tanker-at-aramco-refinery-struck-by-projectile-ukmto-says/"),
      src("Gulf News — Saudi Refinery Tanker Hit by Drones Amid Rising Houthi Attacks", "https://gulfnews.com/world/gulf/saudi/tanker-at-saudi-refinery-hit-by-drones-maritime-agencies-1.500800153"),
      src("Al Jazeera — Yemen's Houthis claim attacks on Saudi energy sites, warn Red Sea ports", "https://www.aljazeera.com/news/2026/12/30/yemens-houthis-claim-attacks-on-saudi-energy-sites-warn-red-sea-ports"),
      src("The Defense Post — Houthis Claim Strikes on Saudi Energy Sites, Call for Red Sea Port Evacuations", "https://thedefensepost.com/2026/12/30/houthis-saudi-energy-sites-ports/"),
      src("Türkiye Today — Houthis claim attacks on Saudi energy sites, airport as tanker hit off Jazan", "https://www.turkiyetoday.com/region/houthis-claim-attacks-on-saudi-energy-sites-airport-as-tanker-hit-off-jazan-3235531"),
      src("Arab Times — Iran-Backed Houthis Demand Evacuation of All Saudi Red Sea Ports", "https://www.arabtimesonline.com/news/iran-backed-houthis-demand-evacuation-of-all-saudi-red-sea-ports/"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-30T19:55:00Z", eventDate: "2026-12-29T12:00:00Z", slug: "oracle-prestamo-15700-millones-broadcom-chips-jalapeno-openai-financiamiento-circular", kind: "noticia",
    title: "Broadcom prestaría 15,700 millones de dólares a Oracle para comprar los chips de OpenAI",
    subtitle: "Los informes financieros de ambas empresas muestran un crédito del mismo tamaño, pero no nombran a la otra parte. El vínculo con OpenAI viene de un reporte de prensa.",
    category: "tecnologia", regions: ["estados-unidos-canada"], countries: ["USA"], tags: ["Oracle", "Broadcom", "OpenAI", "Jalapeño", "chips", "inteligencia artificial", "deuda"],
    summary: [
      "El crédito tiene una tasa fija de 5.5% y no se había usado al 30 de noviembre.",
      "Jalapeño es el primer chip propio de OpenAI, diseñado con Broadcom.",
      "El que vende el equipo también financia la compra.",
    ],
    body: `[EN DESARROLLO] Broadcom aceptó prestar a Oracle hasta 15,700 millones de dólares para comprar Jalapeño, el chip de inteligencia artificial de OpenAI, según un reporte de The Information publicado el martes y retomado por Yahoo Finance y Quartz. Las empresas no han confirmado públicamente todos los detalles.

## Qué consta en documentos

[HECHO] Oracle informó en su reporte trimestral de un crédito de hasta 15,700 millones con un proveedor, al que no identifica, según Quartz y MLQ. La tasa es fija, de 5.5%, y no había dinero dispuesto al 30 de noviembre.

[HECHO] Broadcom, por su parte, reportó un crédito por el mismo monto para que un cliente, también sin nombre, compre equipos de inteligencia artificial, según MLQ y Stock Analysis.

[EN DESARROLLO] Ningún documento menciona a OpenAI ni a Jalapeño. Esa conexión depende de The Information.

## Cómo funcionaría

[EN DESARROLLO] Oracle compraría los chips y los rentaría a OpenAI. Los equipos servirían de garantía: si Oracle no paga, Broadcom podría reclamarlos, según el reporte.

## Qué significa

[ANÁLISIS] El proveedor le presta al cliente para que le compre. No es ilegal ni raro en industrias con equipo costoso, pero hace más difícil saber cuánta demanda es real y cuánta depende del crédito.

[ANÁLISIS] También une los riesgos. Si OpenAI usa menos capacidad de la prevista, el golpe pasa a Oracle, que debe el dinero, y luego a Broadcom, que lo prestó. Por eso los inversionistas siguen con atención la deuda ligada a la inteligencia artificial.

[ANÁLISIS] Para OpenAI, el atractivo es claro: obtiene chips propios y depende menos de Nvidia sin pagar todo por adelantado.

## Qué sigue

[ANÁLISIS] Los próximos informes trimestrales mostrarán si Oracle empieza a usar el crédito. Ese dato pesará más que el monto máximo, que es un límite y no una compra hecha.

${INVEST}`,
    context: "OpenAI presentó Jalapeño en junio. Oracle construye centros de datos para la empresa y ha aumentado su deuda para financiarlos.",
    whyItMatters: "Muestra cómo se está pagando la expansión de la inteligencia artificial: con deuda entre las mismas empresas que se compran y venden.",
    consequences: "Puede acelerar el uso de chips distintos a los de Nvidia y aumentar la vigilancia sobre la deuda del sector.",
    mexicoImpact: "Indirecto: la demanda de servidores de inteligencia artificial mueve a plantas de ensamble instaladas en México.",
    sources: [
      src("Quartz — Oracle arranges up to $15.7 billion Broadcom loan for chips", "https://qz.com/oracle-broadcom-openai-chips-loan-financing-123026"),
      src("The Information — Oracle Borrowing Up To $16 Billion to Buy OpenAI's Jalapeño Chips", "https://www.theinformation.com/articles/oracle-borrowing-16-billion-buy-openais-jalapeno-chips"),
      src("Yahoo Finance — Broadcom, not Nvidia, is financing Oracle's $15.7 billion AI chip deal: Report", "https://finance.yahoo.com/technology/article/broadcom-not-nvidia-is-financing-oracles-157-billion-ai-chip-deal-report-125958447.html"),
      src("MLQ — Oracle arranges $15.7B Broadcom supplier loan, filings and reports show", "https://mlq.ai/news/oracle-arranges-157b-broadcom-supplier-loan-for-openai-jalapeno-ai-chips-filings-and-reports-show/"),
      src("Stock Analysis — Oracle's $15.7B mystery lender is Broadcom, not Nvidia, new report suggests", "https://stockanalysis.com/news/oracle-broadcom-loan-openai-jalapeno-chips/"),
    ],
    developing: true, authorName: DESK, authorRole: "Tecnología",
  },
  {
    at: "2026-12-31T01:57:00Z", eventDate: "2026-12-30T21:01:00Z", updatedAt: "2026-12-31T19:56:00Z", slug: "tregua-ano-nuevo-ucrania-rusia-entra-en-vigor-ushakov-abu-dabi-enero-llamada-trump-putin", kind: "noticia", featured: true,
    title: "Entra en vigor la tregua de Año Nuevo en Ucrania y el Kremlin habla de negociar en Abu Dabi en enero",
    subtitle: "Trump y Putin conversaron unos 40 minutos horas antes de la pausa. En las primeras horas la pausa parecía sostenerse, aunque Moscú denuncia violaciones.",
    category: "rusia-ucrania", regions: ["rusia-ucrania", "europa", "estados-unidos-canada"], countries: ["UKR", "RUS", "USA", "ARE"], tags: ["tregua de Año Nuevo", "Ucrania", "Rusia", "Putin", "Trump", "Ushakov", "Abu Dabi"],
    summary: [
      "La pausa de 48 horas comenzó el miércoles a las 15:01, hora del centro de México.",
      "El asesor ruso Yuri Ushakov dice que Estados Unidos quiere otra ronda de diálogo en enero.",
      "La fecha exacta de esas conversaciones no se ha anunciado.",
    ],
    body: `[HECHO] La tregua de Año Nuevo entre Rusia y Ucrania entró en vigor este miércoles 30 de diciembre, a las 15:01 del centro de México, según CNN, RT y Otago Daily Times. Debe durar 48 horas.

[HECHO] Empezó pocas horas después de un ataque ruso con unos 55 misiles y 350 drones, y de la entrega de 350 prisioneros por cada lado, como publicamos hoy.

## La llamada entre Trump y Putin

[HECHO] Donald Trump y Vladímir Putin hablaron por teléfono el miércoles durante unos 40 minutos, según Ukrainska Pravda y The Kyunghyang Shinmun.

[DECLARACIÓN: Yuri Ushakov] El asesor de Putin afirmó que los enviados estadounidenses Steve Witkoff y Jared Kushner buscan organizar otra ronda de conversaciones en Abu Dabi en enero, según Bloomberg y Ukrainska Pravda.

[EN DESARROLLO] No hay fecha confirmada. Los reportes consultados se apoyan en la versión del Kremlin, y no encontramos una respuesta de Volodímir Zelenski a ese anuncio.

## ¿Se está respetando?

[HECHO] Actualización del 31 de diciembre: la tregua parecía sostenerse en sus primeras horas, según RTÉ y UPI.

[DECLARACIÓN: Ministerio de Defensa de Rusia] Moscú acusa a Ucrania de más de 420 violaciones y asegura que sus tropas respetan la pausa, según France 24. RTÉ también recoge que Rusia denuncia violaciones, sin que se haya verificado de forma independiente.

[DECLARACIÓN: Ejército de Ucrania] Actualización de la tarde del 31 de diciembre: Kiev contabiliza 674 violaciones rusas, según CNN y Pollar. Ninguno de los dos conteos tiene verificación independiente.

[HECHO] Un dron mató a un menor en un auto en Járkov el jueves, según The Kyiv Independent y Kyiv Post. El alcalde acusa a Rusia. CNN reportaba que, en general, la pausa se mantenía.

[HECHO] El antecedente invita a la cautela. En el primer día de la tregua de Navidad, Rusia acusó a Ucrania de 346 violaciones y Kiev reportó más de 100 rusas, según The Standard y The Express Tribune.

## Qué significa

[ANÁLISIS] Lo nuevo no es la pausa, sino lo que podría venir después. Con el canje de prisioneros a punto de terminar, las partes se quedan sin un acuerdo que cumplir juntas. Una ronda en enero llenaría ese vacío.

[ANÁLISIS] Hay que separar el anuncio del compromiso. Que Moscú hable de negociar no significa que haya cambiado sus condiciones: el lunes, su canciller descartó un alto el fuego permanente.

[ANÁLISIS] Para los civiles, el momento de mayor riesgo puede ser el final de la pausa. Tras la tregua de Navidad, Kiev volvió a ser atacada con misiles en cuestión de horas.

## Qué sigue

[HECHO] La tregua termina a las 00:01 del 2 de enero en Moscú, según RT. Son las 15:01 del viernes 1 de enero en el centro de México. Habrá otra pausa del 6 al 8 de enero por la Navidad ortodoxa.

[HECHO] La segunda entrega de prisioneros se completó el jueves, con 350 personas por lado, según Interfax y Liga.net.

[ANÁLISIS] Falta ver si Kiev y Washington confirman las conversaciones de Abu Dabi.`,
    context: "Es la segunda de tres treguas de 48 horas acordadas con mediación de Estados Unidos para las fiestas de fin de año.",
    whyItMatters: "Abre una posible ruta de negociación para enero, después de semanas en que el único resultado concreto fueron los canjes de prisioneros.",
    consequences: "Si la pausa se respeta, habrá más argumentos para sentarse a negociar; si fracasa, la ronda de enero empezará con más desconfianza.",
    mexicoImpact: "Sin efecto inmediato. Un avance real aliviaría los precios de la energía, los granos y los fertilizantes que México importa.",
    heroImage: photo("kremlin", "Kremlin de Moscú. Foto de archivo."),
    sources: [
      src("The Kyiv Independent — Child killed, 2 other people injured in Kharkiv", "https://kyivindependent.com/child-killed-2-other-people-injured-in-kharkiv-as-russia-violates-new-years-ceasefire/"),
      src("Kyiv Post — Child Killed as Russia Violates New Year Truce in Kharkiv", "https://www.kyivpost.com/post/94297"),
      src("Pollar — Ukraine reports 674 Russian violations of New Year truce", "https://pollar.news/en/event/ukraine-reports-674-truce-violations"),
      src("RTÉ — Russia-Ukraine New Year's truce appears to hold", "https://www.rte.ie/news/ukraine/2026/1231/1604397-russia-ukraine-ceasefire/"),
      src("France 24 — Russia accuses Ukraine of more than 420 truce violations as both countries swap POWs", "https://www.france24.com/en/europe/20261231-live-new-year-s-ceasefire-between-ukraine-and-russia-begins-as-us-monitors"),
      src("UPI (vía Yahoo) — New Year's Cease-fire: No reports of violations in Ukraine", "https://www.yahoo.com/news/world/articles/years-cease-fire-no-reports-121158045.html"),
      src("Interfax — Россия и Украина провели обмен пленными по формуле 350 на 350", "https://www.interfax.ru/russia/1139953"),
      src("Liga.net — Четвертый этап большого обмена: из плена вернулись еще 350 защитников", "https://news.liga.net/war/news/chetvertyi-etap-bolshoho-obmena-yz-plena-vernulys-eshche-350-zashchytnykov"),
      src("CNN — New Year ceasefire takes effect hours after deadly Russia-Ukraine strikes", "https://www.cnn.com/2026/12/30/europe/russia-strikes-ukraine-power-new-year-ceasefire-intl-hnk"),
      src("RT — Russia-Ukraine New Year truce comes into effect", "https://rt-english.com/russia/650853-russia-ukraine-new-year-truce/"),
      src("Otago Daily Times — New Year truce in effect after Kyiv, Moscow swap prisoners", "https://www.odt.co.nz/news/world/new-year-truce-in-effect-after-kyiv-moscow-swap-prisoners-cwlau2f0"),
      src("Bloomberg — Russia, Ukraine May Hold Peace Talks in Abu Dhabi After Trump–Putin Call", "https://www.bloomberg.com/news/articles/2026-12-30/russia-touts-new-round-of-peace-talks-with-kyiv-after-trump-call"),
      src("Ukrainska Pravda — Putin's aide says Trump and Putin agreed new Abu Dhabi talks in January", "https://www.pravda.com.ua/eng/news/2026/12/30/8070125/"),
      src("The Kyunghyang Shinmun — Trump and Putin speak for 40 minutes", "https://www.khan.co.kr/en/article/202612310801007/"),
      src("The Standard — Ukraine and Russia trade blame over violations as Christmas truce begins", "https://www.thestandard.com.hk/world/article/352299/Ukraine-and-Russia-trade-blame-over-violations-as-Christmas-truce-begins"),
      src("The Express Tribune — Ukraine and Russia trade blame over violations as Christmas truce begins", "https://tribune.com.pk/story/2647264/ukraine-and-russia-trade-blame-over-violations-as-christmas-truce-begins"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2026-12-31T01:57:00Z", eventDate: "2026-12-30T18:00:00Z", updatedAt: "2027-01-01T01:55:00Z", slug: "trump-reunion-seguridad-nacional-mar-a-lago-evalua-reanudar-ataques-iran-axios-sin-decision", kind: "noticia", featured: true,
    title: "Trump evalúa reanudar los ataques a gran escala contra Irán y convoca a su equipo de seguridad",
    subtitle: "La reunión del miércoles en Mar-a-Lago terminó sin una decisión, según CNN e Israel National News. Irán amenaza con una guerra regional «dolorosa».",
    category: "medio-oriente", regions: ["medio-oriente", "estados-unidos-canada"], countries: ["USA", "IRN"], tags: ["Trump", "Irán", "Mar-a-Lago", "Ormuz", "Marco Rubio", "Pete Hegseth"],
    summary: [
      "Axios publicó que el presidente sopesa nuevos ataques en los próximos días.",
      "En noviembre, Trump había dicho que hablaría del tema después del 1 de enero.",
      "Irán afirma que más petroleros chocaron con minas; nadie lo ha verificado.",
    ],
    body: `[EN DESARROLLO] Donald Trump evalúa si reanuda las operaciones militares de gran escala contra Irán en los próximos días, según Axios y Futunn, que cita a Reuters. Ambos reportes se basan en funcionarios o fuentes que no son identificados.

[EN DESARROLLO] El presidente citó a su equipo de seguridad nacional en Mar-a-Lago, Florida, el miércoles 30 de diciembre, según los mismos medios. Actualización del 31 de diciembre: el encuentro se realizó y terminó sin una decisión, según CNN e Israel National News.

[DECLARACIÓN: Donald Trump] Actualización de la tarde del 31 de diciembre: «Todavía no hay decisiones», dijo el presidente a Axios en una llamada este jueves. La respuesta fue recogida por The Times of Israel y JNS.

[EN DESARROLLO] Actualización de la noche del 31 de diciembre: se reportaron explosiones en Bandar Abbás y Qeshm, en el sur de Irán. Funcionarios de Estados Unidos negaron haber atacado, según The Jerusalem Post y The Times of Israel. Lo explicamos en una nota aparte.

[HECHO] El gabinete de seguridad de Israel se reunió el jueves para hablar de Irán, entre otros temas, según The Times of Israel y JFeed.

[EN DESARROLLO] Una opción en estudio es atacar la montaña Pickaxe, un presunto sitio nuclear subterráneo, según Ynet y JFeed.

[DECLARACIÓN: fuente de seguridad iraní] Una fuente no identificada dijo a CNN que Irán respondería a otro ataque con una guerra más amplia y «dolorosa» en Medio Oriente.

## Quiénes participarían

[EN DESARROLLO] Axios esperaba la asistencia del vicepresidente JD Vance, el secretario de Estado, Marco Rubio, el secretario de Guerra, Pete Hegseth, el general Dan Caine y el director de la CIA, John Ratcliffe. The Express Gazette publicó una lista parecida.

## Los plazos

[EN DESARROLLO] No se ha informado de objetivos ni de fechas concretas.

[HECHO] En noviembre, Trump dijo que no tenía prisa y que hablaría del asunto después de iniciado el año, según Quartz y Asharq Al-Awsat. La reunión indica que ese plazo está por cumplirse.

## Más incidentes en Ormuz

[DECLARACIÓN: fuerzas navales de Irán] Teherán sostiene que otros petroleros se incendiaron tras chocar con minas en el estrecho de Ormuz, según Al Jazeera y RT.

[EN DESARROLLO] No hay verificación independiente y el número cambia de un reporte a otro. Por eso no damos una cifra única.

## Qué significa

[ANÁLISIS] Filtrar que se discute un ataque también es una forma de presión. Puede anticipar una operación o buscar que Irán ceda antes de que ocurra. Desde fuera no es posible distinguir una cosa de la otra.

[ANÁLISIS] El momento es incómodo para Washington. Esta semana atacó Cuba, enfrenta críticas en el Congreso y mantiene un bloqueo naval a Irán. Abrir otra fase de combate ampliaría sus frentes.

[HECHO] El mercado reaccionó el jueves: el petróleo subió más de 5%, según Quartz y Euronews, después de haber caído más de 2% el miércoles.

## Qué sigue

[ANÁLISIS] Hay que vigilar un anuncio de la Casa Blanca, avisos a estadounidenses en la región y movimientos de las navieras. Un ataque cambiaría rápido el precio del petróleo.`,
    context: "Estados Unidos e Irán están en conflicto desde principios de 2026. Washington mantiene un bloqueo naval y Teherán restringe el paso por Ormuz.",
    whyItMatters: "Una nueva ofensiva pondría en riesgo una de las principales rutas de petróleo y gas del mundo.",
    consequences: "Podría provocar represalias iraníes contra bases, barcos y países del Golfo, además de un alza del crudo.",
    mexicoImpact: "Indirecto: un repunte del petróleo elevaría el costo de los combustibles importados, aunque también los ingresos por exportación de crudo.",
    mapEvent: { lat: 26.6770, lng: -80.0370, kind: "evento", label: "Mar-a-Lago, Palm Beach (Florida)" },
    sources: [
      src("The Jerusalem Post — «No American strikes in Iran tonight,» CENTCOM officials tell Post", "https://www.jpost.com/middle-east/iran-news/article-920017"),
      src("The Times of Israel — US denies carrying out strikes amid reported explosions in southern Iran", "https://www.timesofisrael.com/liveblog-january-1-2027"),
      src("Axios — Trump: «We haven't made a decision» on new Iran strikes", "https://www.axios.com/2026/12/31/trump-iran-war-major-combat-decision"),
      src("The Times of Israel — Trump reportedly says «no decisions yet» on striking Iran as Israeli security cabinet meets", "https://www.timesofisrael.com/liveblog_entry/trump-reportedly-says-no-decisions-yet-on-striking-iran-as-israeli-security-cabinet-meets"),
      src("JNS — Trump: «No decisions yet» on renewed Iran strikes", "https://www.jns.org/news/u-s-news/trump-no-decisions-yet-on-renewed-iran-strikes"),
      src("JFeed — Security Cabinet Meets as Trump Weighs Strikes on Iran", "https://www.jfeed.com/middleeast/security-cabinet-trump-iran-strikes"),
      src("CNN — Iran threatens 'painful' Middle East war if US renews attacks, as Trump mulls new strikes", "https://www.cnn.com/2026/12/30/politics/iran-strikes-meeting-trump"),
      src("Israel National News — Top US officials meet with Trump on Iran strikes", "https://www.israelnationalnews.com/news/440057"),
      src("Ynet — Trump weighs strikes on Iran's Pickaxe Mountain nuclear site as advisers divided", "https://www.ynetnews.com/article/b15ixdmg7l"),
      src("JFeed — Trump Weighs Strike on Iran's Pickaxe Mountain Nuclear Site", "https://www.jfeed.com/news/trump-pickaxe-mountain-strike-considered"),
      src("Quartz — Oil prices jump more than 5% on report Trump weighs Iran strikes", "https://qz.com/oil-prices-jump-trump-weighs-iran-strikes-123126"),
      src("Euronews — Oil prices jump more than 5%", "https://www.euronews.com/2026/12/31/oil-prices-jump-more-than-5-as-crude-heads-for-biggest-annual-gain-in-five-years"),
      src("Axios — Trump convenes Iran meeting as he considers fresh strikes", "https://www.axios.com/2026/12/30/trump-iran-meeting-national-security-team"),
      src("Futunn — Trump considers resuming large-scale strikes against Iran; consultations held at Mar-a-Lago", "https://news.futunn.com/en/post/1008623878/trump-considers-resuming-large-scale-strikes-against-iran-emergency-consultations"),
      src("The Express Gazette — Trump summons Vance, Rubio and Hegseth to Mar-a-Lago", "https://www.express-gazette.com/us-politics/trump-summons-vance-rubio-and-hegseth-to-mar-a-lago-as-he-weighs-new-strikes-on-iran-344721"),
      src("Quartz — Trump says no rush on Iran decision, eyes timeline after Jan. 1", "https://qz.com/trump-no-rush-iran-decision-after-january-112026"),
      src("Asharq Al-Awsat — Trump Says No Rush on Iran Decision, Looks to Next Year", "https://english.aawsat.com/world/5343531-trump-says-no-rush-iran-decision-looks-next-year"),
      src("Al Jazeera — Iran war live: More tankers catch fire after hitting Strait of Hormuz mines", "https://www.aljazeera.com/news/liveblog/2026/12/31/iran-war-live-more-tankers-catch-fire-after-hitting-strait-of-hormuz-mines"),
      src("RT — Iran reports fresh tanker explosions in Strait of Hormuz", "https://rt-english.com/news/649653-iran-hormuz-tanker-mines-trump-peace-deal/"),
      src("The Nation (Tailandia) — Oil falls 3% on Dec 30 as US crude stocks rise unexpectedly", "https://www.nationthailand.com/news/world/40075254"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2026-12-31T01:57:00Z", eventDate: "2026-12-30T16:00:00Z", slug: "diaz-canel-drones-comerciales-no-amenaza-cuba-niega-negociacion-estadounidenses-varados-vuelos-copa", kind: "noticia",
    title: "Díaz-Canel dice que los drones mostrados por Trump eran comerciales; Cuba niega que haya negociación",
    subtitle: "La Habana reconoce que hay comunicación con Washington, pero no un diálogo formal. Miles de estadounidenses buscan cómo salir de la isla.",
    category: "america-latina", regions: ["america-latina", "estados-unidos-canada", "mexico"], countries: ["CUB", "USA", "MEX"], tags: ["Cuba", "Díaz-Canel", "Trump", "drones", "Fernández de Cossío", "Copa Airlines", "vuelos"],
    summary: [
      "El presidente cubano rechazó el argumento central del ataque del lunes.",
      "Trump asegura que Marco Rubio mantiene «muy buenas» conversaciones con la isla.",
      "Entre 5,000 y 12,000 estadounidenses podrían estar varados, según un grupo de rescate.",
    ],
    body: `[DECLARACIÓN: Miguel Díaz-Canel] Muchos de los drones que Washington mostró en fotografías eran comerciales y no podían amenazar a Estados Unidos, afirmó el presidente cubano este miércoles 30 de diciembre, según Expansión, El Comercio y CiberCuba.

[DECLARACIÓN: Miguel Díaz-Canel] También dijo que Cuba no se rendirá ni se arrodillará, según El Imparcial y FM105.

[HECHO] Estados Unidos sostiene lo contrario: que en el puerto de La Habana se desarrollaban drones y misiles de ataque. Ninguna de las dos versiones tiene verificación independiente en los reportes consultados.

## ¿Hay negociación o no?

[DECLARACIÓN: Carlos Fernández de Cossío] El viceministro de Exteriores reconoció que existe comunicación con Washington, pero negó que haya una negociación o un diálogo estructurado, según Antigua News y GSM Global News.

[DECLARACIÓN: Donald Trump] El presidente estadounidense asegura que Rubio tiene muy buenas conversaciones con funcionarios cubanos y que ya entregó las condiciones de Washington, según CBS News y ABC News.

[EN DESARROLLO] No se conocen esas condiciones ni con quién habla Rubio.

[ANÁLISIS] Las dos versiones pueden ser ciertas en parte. Un intercambio de mensajes es un contacto para La Habana y un avance para Trump. La palabra que cada uno usa responde también a su público interno.

## Viajeros varados

[EN DESARROLLO] El grupo de rescate Project Dynamo calcula que entre 5,000 y 12,000 estadounidenses podrían estar atrapados en la isla, según CNN y VOCO FM. Es una estimación privada, no un dato oficial.

[HECHO] La panameña Copa Airlines retomó el miércoles sus vuelos a Cuba, solo de día, según Demócrata y Nonrev Travel News. Las aerolíneas de Estados Unidos prevén regresar el 2 de enero, según Demócrata y Cuba Headlines.

[ANÁLISIS] Si tiene un viaje o un familiar en la isla, confirme el vuelo con la aerolínea antes de ir al aeropuerto. Los horarios siguen cambiando.

## Qué significa

[ANÁLISIS] La justificación del ataque se volvió parte de la disputa. Si Washington no presenta más pruebas, tendrá más difícil defender la operación ante el Congreso. Si las presenta, La Habana perderá su mejor argumento.

## Qué sigue

[ANÁLISIS] Las señales por observar son tres: si se publican las condiciones de Estados Unidos, si los vuelos se normalizan el 2 de enero y qué hace el nuevo Congreso, que inicia funciones el día 3.`,
    context: "Estados Unidos atacó instalaciones en el puerto de La Habana el 28 de diciembre. Cuba rompió relaciones diplomáticas ese mismo día.",
    whyItMatters: "El peligro atribuido a los drones es la razón principal que Washington dio para atacar.",
    consequences: "Sin un diálogo reconocido por ambas partes, crece el riesgo de otro ataque o de más aislamiento para la isla.",
    mexicoImpact: "México ofreció servir de puente de diálogo. Los cambios en los vuelos también afectan a mexicanos con viajes o familiares en Cuba.",
    mapEvent: { lat: 23.1330, lng: -82.3400, kind: "diplomacia", label: "La Habana, Cuba" },
    sources: [
      src("Expansión — «Esos drones eran comerciales», Díaz-Canel confronta a Trump", "https://expansion.mx/mundo/2026/12/30/diaz-canel-rechaza-amenaza-de-drones-alegada-por-trump"),
      src("El Comercio — Díaz-Canel dice que drones mostrados en fotos por Estados Unidos en ningún momento representan una amenaza", "https://elcomercio.pe/mundo/centroamerica/cuba-miguel-diaz-canel-dice-que-drones-mostrados-en-fotos-por-estados-unidos-en-ningun-momento-representan-una-amenaza-noticia/"),
      src("CiberCuba — Díaz-Canel dice que muchos de los drones mostrados por Trump son comerciales", "https://www.cibercuba.com/noticias/2026-12-30-u1-e129488-s27061-nid349663-diaz-canel-dice-muchos-drones-mostrados-trump-son"),
      src("El Imparcial — Díaz-Canel descartó que Cuba se rinda o arrodille", "https://www.elimparcial.com/mundo/2026/12/30/miguel-diaz-canel-descarto-que-cuba-se-rinda-o-arrodille-ante-el-imperio-de-eeuu/"),
      src("FM105 — Díaz-Canel descarta arrodillarse ante Estados Unidos y rechaza amenaza de drones", "https://fm105.com.mx/diaz-canel-descarta-arrodillarse-ante-estados-unidos-y-rechaza-amenaza-de-drones/"),
      src("Antigua News — Cuba acknowledges contact with US but says no negotiations are under way", "https://antigua.news/2026/12/30/cuba-us-contact-no-negotiations-fernandez-de-cossio"),
      src("GSM Global News — Cuba's Deputy Foreign Minister Says There Is Communication With the U.S. but No Negotiation", "https://gsmglobalnews.com/article/d20261230-cubacomm1.html"),
      src("CBS News — Trump says U.S. is having «extremely good talks» with Cuba after airstrikes", "https://www.cbsnews.com/live-updates/cuba-us-strikes-trump-un-world-response/"),
      src("ABC News — Trump says Rubio has delivered the US «terms» to Cuba", "https://abcnews.com/International/live-updates/cuba-strike-live-updates-trump-us-targeted-cuban/?id=139205514"),
      src("CNN — Live updates: US-Cuba strikes fallout", "https://www.cnn.com/2026/12/30/politics/live-news/us-cuba-strikes-fallout"),
      src("VOCO FM — U.S. Rescue Groups Prepare to Evacuate Americans Stranded in Cuba, Estimate 5,000 to 12,000 Affected", "https://news.vocofm.com/en/%E5%9C%8B%E9%9A%9B%E6%96%B0%E8%81%9E/236820/"),
      src("Demócrata — Copa Airlines returns to Cuba; the United States expects to do so in January", "https://www.democrata.es/en/economy/copa-airlines-resumes-flights-to-cuba-and-us-companies-expect-to-return-on-january-2/"),
      src("Nonrev Travel News — Copa Airlines Resumes Havana Flights After Two-Day Cuba Suspension", "https://nonrevtravelnews.com/2026/12/30/copa-airlines-resumes-havana-flights-after-two-day-cuba-suspension/"),
      src("Cuba Headlines — Flight Operations to Cuba After U.S. Military Actions", "https://www.cubaheadlines.com/articles/349623"),
    ],
    developing: true, authorName: DESK, authorRole: "América Latina",
  },
  {
    at: "2026-12-31T01:57:00Z", eventDate: "2026-12-30T21:00:00Z", slug: "cierre-mercados-30-diciembre-2026-peso-supera-20-por-dolar-dow-debajo-50-mil-brent-87-oro-3522", kind: "noticia", featured: true,
    title: "El dólar cierra arriba de 20 pesos y el Dow cae por debajo de 50,000 puntos tras las minutas de la Fed",
    subtitle: "Wall Street sumó tres días de pérdidas. El Brent terminó cerca de 87 dólares y el oro, alrededor de 3,520 por onza.",
    category: "trading", regions: ["mexico", "estados-unidos-canada"], countries: ["MEX", "USA"], tags: ["peso", "dólar", "Dow Jones", "S&P 500", "Brent", "oro", "plata", "BMV", "Fed"],
    summary: [
      "El peso perdió entre 0.7% y 0.8% en la penúltima jornada del año.",
      "El petróleo bajó más de 2.5% por el aumento de reservas en Estados Unidos.",
      "Los medios no coinciden en el cierre de la Bolsa Mexicana.",
    ],
    body: `[HECHO] El dólar terminó el miércoles 30 de diciembre por encima de 20 pesos. Milenio reporta 20.02, La Jornada 20.03 e Infobae 20.04. El peso perdió entre 0.7% y 0.8% en el día.

[HECHO] La presión vino de las minutas de la Reserva Federal, que muestran a casi todos sus funcionarios a favor de seguir subiendo las tasas, según El CEO y La Jornada.

## Wall Street

[HECHO] El S&P 500 bajó 0.8%, a 7,331.44 puntos, según AP y Stock Titan. El Dow Jones perdió cerca de 1% y cerró en 49,962.51, debajo de la marca de 50,000, según AP y JKN. Fue el tercer día seguido de caídas.

[ANÁLISIS] El nivel de 50,000 puntos no tiene un efecto económico propio. Importa porque es visible y puede influir en el ánimo de los inversionistas al cerrar el año.

## Petróleo

[HECHO] El Brent cayó 2.6%, a 87.03 dólares por barril, según Kitco y The Nation. El WTI cerró en torno a 76.36, según The Nation y FXBrokerTrust. Otros reportes dan niveles distintos porque usan otro contrato u horario.

[HECHO] Pesó más el aumento inesperado de las reservas de Estados Unidos que las amenazas a instalaciones saudíes, según The Nation y Eastern Herald.

## Oro y plata

[HECHO] El oro al contado rondaba 3,522 dólares por onza, según Kitco, y el futuro de febrero cerró en 3,533.60, según The Edge. La plata terminó entre 40.3 y 40.6 dólares, según los mismos medios.

## Bolsa Mexicana

[EN DESARROLLO] Los cierres publicados no coinciden. Informador da 70,631 puntos, con una baja de 0.24%; El CEO, 70,707, con una baja de 0.13%, y The Rio Times habla de un alza de 0.23%. Preferimos no dar una cifra única.

## Qué significa

[ANÁLISIS] Un dólar de 20 pesos encarece las importaciones, los viajes y las compras en línea del extranjero. Favorece a quien recibe remesas y a parte de los exportadores. El efecto en los precios de la tienda tarda más y depende de cuánto dure.

[ANÁLISIS] Conviene no exagerar la señal. En la última semana del año se opera poco y los movimientos son más bruscos. Enero dirá si el nivel se sostiene.

## Qué sigue

[HECHO] Los mercados de Estados Unidos operan el jueves y cierran el viernes por Año Nuevo.

[ANÁLISIS] Después, la atención estará en los datos de empleo e inflación previos a la reunión de la Fed del 27 de enero.

${INVEST}`,
    context: "El peso abrió la jornada en alrededor de 19.94 por dólar. La Fed subió su tasa en diciembre a un rango de 4.00% a 4.25%.",
    whyItMatters: "El tipo de cambio cruza un nivel que muchas familias y empresas usan como referencia, justo al cerrar el año.",
    consequences: "Si el dólar se queda arriba de 20 pesos, Banxico tendrá menos espacio para mover su tasa en 2027.",
    mexicoImpact: "Directo: importaciones y deudas en dólares más caras, y remesas que rinden más en pesos.",
    heroImage: photo("nyse", "Piso de remates de la Bolsa de Nueva York. Foto de archivo."),
    sources: [
      src("Milenio — Cierre del dólar: cotización del peso mexicano hoy 30 de diciembre", "https://www.milenio.com/negocios/cierre-del-dolar-cotizacion-peso-mexicano-hoy-30-diciembre-2026"),
      src("La Jornada — Cierra peso por encima de 20 unidades por dólar en la penúltima jornada del año", "https://www.jornada.com.mx/noticia/2026/12/30/economia/tipo-de-cambio-regresa-a-los-20-pesos-mexicanos-por-dolar-previo-a-cerrar-el-ano"),
      src("Infobae México — Precio del dólar hoy: cotización de cierre del 30 de diciembre", "https://www.infobae.com/mexico/2026/12/30/precio-del-dolar-hoy-en-mexico-cotizacion-de-cierre-del-30-de-diciembre/"),
      src("El CEO — El peso mexicano pierde tras las minutas de la Fed", "https://elceo.com/mercados/tipo-de-cambio-peso-dolar-hoy-30-de-diciembre-de-2026/"),
      src("AP / U.S. News — How Major US Stock Indexes Fared Wednesday 12/30/2026", "https://www.usnews.com/news/business/articles/2026-12-30/how-major-us-stock-indexes-fared-wednesday-12-30-2026"),
      src("Stock Titan — Stock Market Today, December 30, 2026: S&P 500 Falls for a Third Day", "https://stocktitan.net/articles/stock-market-today-live-december-30-2026"),
      src("JKN — Dow drops below 50,000 mark", "https://news.jkn.co.kr/editions/english/post/1214072"),
      src("Kitco — Gold and silver extend losses as hawkish Fed minutes sink Wall Street, crude oil tumbles", "http://www.kitco.com/news/article/2026-12-30/gold-and-silver-extend-losses-hawkish-fed-minutes-sink-wall-street-crude"),
      src("The Nation (Tailandia) — Oil falls 3% on Dec 30 as US crude stocks rise unexpectedly", "https://www.nationthailand.com/news/world/40075254"),
      src("FXBrokerTrust — Oil Falls 3% as Brent Nears $87, US Crude Stocks Rise", "https://www.fxbrokertrust.com/insights/oil-falls-3-as-brent-nears-87-us-crude-stocks-rise"),
      src("Eastern Herald — Brent Crude Oil Price, December 30, 2026", "https://easternherald.com/market/brent-crude-oil-price-december-30-2026-us-crude-build-houthi-saudi/"),
      src("The Edge — Commodities Wrap 30 December", "https://edgeconsultancykw.com/commodities-wrap-30-december-2026/"),
      src("Informador — La BMV pierde 0.24 %, su segunda caída al hilo", "https://www.informador.mx/economia/la-bmv-pierde-024-su-segunda-caida-al-hilo-y-se-ubica-en-70-mil-63105-puntos-20261230-0110.html"),
      src("El CEO — BMV y Wall Street hoy: así cierran las bolsas este 30 de diciembre", "https://elceo.com/mercados/bmv-ipc-wall-street-hoy-30-de-diciembre-de-2026-cierre/"),
      src("The Rio Times — Mexico Stocks Rise 0.23% as Peso Weakens", "https://www.riotimesonline.com/mexico-markets-ipc-peso-wednesday-december-30-2026"),
    ],
    authorName: DESK, authorRole: "Mercados",
  },
  {
    at: "2026-12-31T01:57:00Z", eventDate: "2026-12-29T14:00:00Z", slug: "segob-plan-proteccion-precandidatos-candidatos-elecciones-2027-analisis-riesgo-ine", kind: "noticia",
    title: "El gobierno prepara protección para precandidatos y candidatos de 2027, pero no será automática",
    subtitle: "Cada caso pasará por un análisis de riesgo. Aún no se conocen el presupuesto, el número de escoltas ni la fecha de presentación.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["elecciones 2027", "Segob", "INE", "Rosa Icela Rodríguez", "Sheinbaum", "violencia política"],
    summary: [
      "Gobernación ya presentó la propuesta al Gabinete de Seguridad.",
      "La novedad es que cubriría también a quienes apenas buscan una candidatura.",
      "El plan toma como base los tres niveles de riesgo usados en 2024.",
    ],
    body: `[HECHO] La Secretaría de Gobernación tiene lista una propuesta para proteger a precandidatos y candidatos en las elecciones de 2027, informó la presidenta Claudia Sheinbaum el martes 29 de diciembre, según Excélsior, La Jornada y Reforma.

[HECHO] El apoyo no se dará a todos de forma automática. Dependerá de un análisis de riesgo de cada persona, según La Jornada y Tiempo.

## Qué cambia frente a 2024

[HECHO] La propuesta incluye a precandidatos, según Reforma y Punto de Vista. En la elección anterior la protección se concentró en quienes ya tenían una candidatura.

[HECHO] El modelo de partida es el de 2024, que clasificaba los casos en riesgo alto, medio y bajo para asignar escoltas y vehículos, según Excélsior y Reforma.

## El papel del INE y de los partidos

[HECHO] El planteamiento surgió del Instituto Nacional Electoral, que pidió medidas desde las precampañas, según Punto de Vista y Reforma.

[HECHO] Por separado, los partidos podrán pedir al INE que revise posibles vínculos de sus aspirantes con el crimen organizado, según El Imparcial y Noroeste. Es voluntario, y cada partido decide si mantiene la candidatura.

[ANÁLISIS] Son dos problemas distintos. Un mecanismo cuida a los aspirantes de la violencia; el otro intenta evitar que el crimen tenga candidatos propios. En un municipio disputado, ambos riesgos pueden presentarse a la vez.

## Lo que falta

[EN DESARROLLO] No se han publicado los recursos, el número de personas que podrían recibir protección ni la fecha en que se formalizará el plan.

## Qué significa

[ANÁLISIS] El punto débil suele estar en lo local. Quienes buscan una alcaldía o una regiduría son más, tienen menos recursos y están más expuestos que un aspirante a gobernador. Este mes fue atacado a balazos en Salamanca un aspirante a alcalde, como publicamos.

[ANÁLISIS] También importa la rapidez. Un estudio de riesgo que tarda semanas sirve de poco si la amenaza ya existe. El plan tendrá que decir quién responde y en cuánto tiempo.

## Qué sigue

[HECHO] La elección será el 6 de junio de 2027.

[ANÁLISIS] El primer indicador será si las medidas están funcionando cuando empiecen las precampañas, y no solo cuando los nombres aparezcan en la boleta.`,
    context: "En 2027 se renuevan la Cámara de Diputados, gubernaturas y miles de cargos locales. La violencia contra aspirantes ha marcado los procesos electorales recientes.",
    whyItMatters: "La violencia puede decidir quién compite y quién se retira antes de que la ciudadanía vote.",
    consequences: "Habrá que repartir escoltas y vehículos en un momento de alta demanda para las fuerzas de seguridad.",
    mexicoImpact: "Directo para aspirantes, partidos y votantes, sobre todo en municipios con presencia del crimen organizado.",
    heroImage: photo("zocalo", "Zócalo de la Ciudad de México y Palacio Nacional. Foto de archivo."),
    sources: [
      src("Excélsior — Segob tiene listo plan para proteger a candidatos en 2027", "https://www.excelsior.com.mx/nacional/segob-tiene-listo-plan-proteger-candidatos-2027"),
      src("La Jornada — Protección de aspirantes en 2027 se dará tras análisis de riesgo individual: Sheinbaum", "https://www.jornada.com.mx/noticia/2026/12/29/politica/gobierno-federal-brindaria-proteccion-a-precandidatos-y-candidates-a-partir-de-un-analisis-de-riesgo-individual"),
      src("Reforma — Tiene Segob listo plan para proteger a candidatos en 2027", "https://www.reforma.com/tiene-segob-listo-plan-para-proteger-a-candidatos-en-2027/ar3340155?v=2"),
      src("Tiempo — Analizarán caso por caso protección a precandidatos: Sheinbaum", "https://www.tiempo.com.mx/local/analizaran-caso-por-caso-proteccion-a-precandidatos-sheinbaum/"),
      src("Punto de Vista — Segob plantea proteger a precandidatos en 2027", "https://revistapuntodevista.com.mx/seccion/mexico/segob-plantea-proteger-a-precandidatos-en-2027/917863/"),
      src("El Imparcial — Todos los partidos podrán solicitar al INE investigar a sus candidatos", "https://www.elimparcial.com/mexico/2026/12/21/sheinbaum-afirma-que-todos-los-partidos-podran-solicitar-al-ine-investigar-a-sus-candidatos-por-posibles-nexos-con-el-narcotrafico-rumbo-a-2027-pero-sera-decision-de-cada-fuerza-politica-retirarlos-o-mantenerlos/"),
      src("Noroeste — Partidos podrán pedir al INE investigar nexos criminales de candidatos rumbo al 2027", "https://www.noroeste.com.mx/nacional/partidos-podran-pedir-al-ine-investigar-nexos-criminales-de-candidatos-rumbo-al-2027-sheinbaum-BF1272681"),
    ],
    developing: true, authorName: DESK, authorRole: "Política",
  },
  {
    at: "2026-12-31T01:57:00Z", slug: "reforma-fiscal-2027-mexico-resico-5-millones-iva-7-por-ciento-que-cambia-1-enero", kind: "explicador",
    title: "Qué cambia en sus impuestos desde el 1 de enero: RESICO hasta 5 millones y opción de IVA de 7%",
    subtitle: "No sube la tasa general del IVA ni la del ISR empresarial. Las compañías con ingresos mayores a 50 millones tendrán límites más estrictos.",
    category: "economia", regions: ["mexico"], countries: ["MEX"], tags: ["reforma fiscal 2027", "RESICO", "IVA", "ISR", "SAT", "pymes"],
    summary: [
      "Más personas físicas podrán entrar al Régimen Simplificado de Confianza.",
      "La opción de IVA de 7% implica renunciar a acreditar el IVA de los gastos.",
      "La retención sobre los intereses del ahorro baja de 0.90% a 0.68%.",
    ],
    body: `[HECHO] La reforma fiscal de 2027 entra en vigor el viernes 1 de enero. Se publicó en el Diario Oficial de la Federación el 13 de noviembre, según IDC Online y ContadorMx.

## Más espacio en el RESICO

[HECHO] Las personas físicas podrán tributar en el Régimen Simplificado de Confianza con ingresos de hasta 5 millones de pesos al año. El límite era de 3.5 millones, según Bloomberg Línea y Taxmor.

[HECHO] Para las empresas, el tope pasa de 35 a 50 millones y el régimen deja de ser obligatorio, según Bloomberg Línea y Contadores XXI.

## La opción de pagar 7% de IVA

[HECHO] Quienes estén en RESICO podrán calcular su pago mensual de IVA con una tasa de 7% sobre lo cobrado, según Bloomberg Línea y El Cronista.

[HECHO] A cambio, no se acredita el IVA de las compras y gastos. Las facturas a los clientes siguen llevando 16%, según Mi Auditor y Calcu.

[ANÁLISIS] Un ejemplo sencillo: si cobra 100,000 pesos más IVA en un mes, con la opción pagaría 7,000. Con el método normal pagaría 16,000 menos el IVA de sus gastos. Si ese IVA acreditable supera los 9,000 pesos, el esquema de 7% no le conviene.

[ANÁLISIS] Suele favorecer a quien vende servicios y gasta poco, como un consultor. Puede perjudicar a quien compra mucha mercancía o materiales.

[EN DESARROLLO] Las guías consultadas no coinciden sobre los detalles del aviso al SAT. Antes de elegir, revise las reglas vigentes en el portal oficial o pregunte a su contador.

## Empresas grandes

[HECHO] Las compañías con ingresos superiores a 50 millones tendrán más límites para deducir gastos y usar pérdidas de años anteriores, según Facture y Taxmor.

## Su ahorro

[HECHO] La tasa de retención sobre los intereses baja de 0.90% a 0.68% anual, según ARG Contadores y Maya Comunicación.

[ANÁLISIS] Se aplica sobre el capital invertido. Por cada 100,000 pesos durante un año, el banco retendría unos 680 pesos en vez de 900. Es un anticipo del impuesto y no siempre el pago definitivo.

## Qué significa

[ANÁLISIS] La reforma facilita las cosas a los negocios pequeños y busca recaudar más de los grandes sin crear impuestos nuevos. El riesgo es que alguien elija la opción de 7% por parecer más barata y termine pagando más.

## Qué hacer ahora

[ANÁLISIS] Sume lo que cobró en 2026, compare el IVA de sus ventas con el de sus gastos y haga la cuenta con ambos métodos antes de su primera declaración del año.

Esta nota es informativa y no sustituye la asesoría de un contador.`,
    context: "El RESICO existe desde 2022 y ofrece tasas bajas de ISR a contribuyentes pequeños. La reforma forma parte del paquete económico de 2027.",
    whyItMatters: "Afecta a profesionistas, arrendadores, pequeños negocios y ahorradores desde el primer día del año.",
    consequences: "Habrá más contribuyentes en el régimen simplificado y mayor carga administrativa para las empresas grandes.",
    mexicoImpact: "Directo para quienes facturan por su cuenta, tienen una pyme o reciben intereses de ahorro e inversión.",
    mapEvent: { lat: 19.4326, lng: -99.1332, kind: "evento", label: "Ciudad de México" },
    sources: [
      src("Bloomberg Línea — Reforma fiscal 2027 en México: qué cambia en RESICO para personas y empresas", "https://www.bloomberglinea.com/latinoamerica/mexico/reforma-fiscal-2027-en-mexico-que-cambia-en-resico-para-personas-y-empresas/"),
      src("IDC Online — Reforma LISR 2027 en el DOF: impacto y entrada en vigor", "https://idconline.mx/fiscal-contable/2026/11/13/reforma-lisr-2027-en-el-dof-impacto-y-entrada-en-vigor"),
      src("ContadorMx — Ley del ISR 2027: cambios publicados en el DOF y cómo te afectan", "https://contadormx.com/ley-del-isr-2027/"),
      src("Taxmor — Reforma fiscal 2027 ya es oficial: lo que cambia para RESICO y para las empresas", "https://taxmor.com/reforma-fiscal-2027-resico-5-millones-deducciones/"),
      src("Contadores XXI — Reforma fiscal 2027 en México: cambios en RESICO, IVA e ISR", "https://www.contadoresxxi.com/post/cambios-fiscales-2027-resico-iva-7-por-ciento"),
      src("El Cronista — El SAT permitirá a estos contribuyentes pagar solo 7% de IVA desde enero", "https://www.cronista.com/mexico/actualidad-mx/por-disposicion-del-articulo-25-de-la-ley-de-ingresos-2027-el-sat-permitira-a-estos-contribuyentes-pagar-solo-7-de-iva-desde-enero/"),
      src("Mi Auditor — IVA al 7 % para RESICO: cómo funciona y a quién le conviene", "https://miauditor.mx/novedades/reforma-fiscal-2027/iva-7-resico/"),
      src("Calcu — IVA al 7% en RESICO 2027: calcula si te conviene", "https://calcu.mx/resico/iva-7-por-ciento"),
      src("Facture — Reforma al ISR 2027: qué cambia en RESICO y deducciones", "https://facture.com.mx/reforma-isr-2027-que-cambia-para-tu-negocio/"),
      src("ARG Contadores — Reforma fiscal 2027: qué cambia en RESICO, IVA e intereses", "https://argcontadores.com/blog/reforma-fiscal-2027"),
      src("Maya Comunicación — Cambios en 2027: calendario de medidas fiscales, laborales y trámites", "https://mayacomunicacion.com.mx/cambios-2027-calendario-medidas-fiscales-laborales-tramites-1-enero/"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
];

export default day;
