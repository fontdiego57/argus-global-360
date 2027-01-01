import { DESK, INVEST, src, type NewsSeed } from "../news";

const day: NewsSeed[] = [
  {
    at: "2027-01-01T12:55:00Z", slug: "gasolina-magna-premium-sin-estimulo-ieps-1-al-8-enero-2027-diesel-33-95-por-ciento", kind: "noticia", featured: true,
    title: "Magna y Premium empiezan 2027 sin descuento en el IEPS; el apoyo al diésel baja a 33.95%",
    subtitle: "La medida rige del 1 al 8 de enero. Coincide con las nuevas cuotas del impuesto, que subieron 3.87%.",
    category: "economia", regions: ["mexico"], countries: ["MEX"], tags: ["gasolina", "diésel", "IEPS", "Hacienda", "estímulo fiscal", "cuesta de enero", "inflación"],
    summary: [
      "La Magna paga la cuota completa: 6.9593 pesos por litro.",
      "El diésel paga cerca de 5.05 pesos; en los últimos días de 2026 pagaba 3.89.",
      "La cuota no es el precio final en la bomba.",
    ],
    body: `[HECHO] La Secretaría de Hacienda dejó en cero el estímulo fiscal a las gasolinas Magna y Premium del 1 al 8 de enero de 2027, según El CEO, Expansión y El Imparcial. Quien carga gasolina esta semana paga el impuesto completo.

[HECHO] El diésel conserva un apoyo de 33.95%, menor al 47.12% que tenía al cierre de diciembre, según El Imparcial y Periódico Central.

## Cuánto se paga de impuesto

[HECHO] Estas son las cuotas del IEPS por litro en la primera semana del año, según El CEO, Expansión y El Imparcial:

- Magna: 6.9593 pesos
- Premium: 5.8768 pesos
- Diésel: alrededor de 5.05 pesos, ya con el estímulo

[HECHO] Las cuotas base subieron 3.87% el 1 de enero por el ajuste anual de inflación, como explicamos en nuestra guía del IEPS 2027. Vanguardia y Siempre al Día publicaron el mismo porcentaje.

## El mayor salto está en el diésel

[HECHO] Entre el 26 y el 31 de diciembre, el diésel pagaba 3.8936 pesos por litro. El aumento es de unos 1.16 pesos, según los cálculos de la prensa especializada.

[ANÁLISIS] Hay dos efectos juntos: una cuota más alta y un descuento más pequeño. En un tanque de 400 litros de un camión de carga, la diferencia de impuesto ronda 460 pesos. Es un cálculo propio y supone que todo el cambio llega al consumidor, lo que no está garantizado.

## ¿Subirá el precio en la estación?

[HECHO] No necesariamente en la misma medida. El impuesto es solo una parte del precio, según Criterio Hidalgo y las notas consultadas sobre el ajuste anual.

[ANÁLISIS] También cuentan el petróleo, el dólar, el transporte y el margen de cada gasolinera. El año cerró con el Brent en torno a 90 dólares y el dólar cerca de 20 pesos, dos factores que no ayudan a bajar los precios.

## Qué significa

[ANÁLISIS] Cada estímulo es dinero que Hacienda deja de cobrar. Retirarlo protege los ingresos públicos, que cayeron hasta noviembre, pero reduce el amortiguador para las familias en plena cuesta de enero.

## Qué sigue

[HECHO] El acuerdo solo cubre hasta el 8 de enero. Hacienda debe publicar otro para los días siguientes.

[ANÁLISIS] Si el petróleo sube por la tensión con Irán, el gobierno tendrá que elegir entre recaudar más o volver a contener el precio. Conviene comparar estaciones antes de cargar.

${INVEST}`,
    context: "El IEPS a los combustibles es una cuota fija por litro. Hacienda publica de forma periódica qué parte perdona mediante un estímulo fiscal.",
    whyItMatters: "El diésel mueve los camiones de carga, así que su costo puede trasladarse a los alimentos y otras mercancías.",
    consequences: "Puede presionar los fletes y la inflación de enero si el estímulo no vuelve a subir en la próxima publicación.",
    mexicoImpact: "Directo para automovilistas y transportistas de todo el país durante la primera semana del año.",
    sources: [
      src("El CEO — Gasolina Magna inicia 2027 sin estímulo fiscal; mexicanos pagarán casi 7 pesos de IEPS por litro", "https://elceo.com/tu-cartera/gasolina-arranca-ano-sin-estimulo-fiscal-mexicanos-pagaran-casi-7-pesos-litro-ieps/"),
      src("Expansión — Gasolinas sin subsidios para los IEPS; Hacienda cobrará el 100% de las nuevas cuotas", "https://expansion.mx/economia/2026/12/31/gasolina-subsidios-ieps-impuestos-diesel-enero-2027"),
      src("El Imparcial — Hacienda deja en 0% el estímulo fiscal del IEPS a gasolinas Magna y Premium del 1 al 8 de enero", "https://www.elimparcial.com/mexico/2026/12/31/hacienda-deja-en-0-el-estimulo-fiscal-del-ieps-a-gasolinas-magna-y-premium-del-1-al-8-de-enero-de-2027-el-diesel-baja-su-apoyo-a-3395-y-registra-la-mayor-alza-en-cuota-efectiva-frente-a-los-precios-de-cierre-de-2026-y-la-actualizacion-anual/"),
      src("Periódico Central — Año 2027 arranca con aumentos; sube el IEPS a gasolinas", "https://www.periodicocentral.mx/puebla/ano-2027-arranca-con-aumentos-sube-el-ieps-a-gasolinas-y-puebla-encarece-tramites/542684/"),
      src("Criterio Hidalgo — Gasolina Magna y Premium arrancan 2027 sin descuento", "https://criteriohidalgo.com/noticias/hidalgo/gasolina-magna-y-premium-arrancan-2027-sin-descuento-esto-pagaras-de-ieps-por-litro"),
      src("Noticias Gobierno — Estímulo IEPS gasolina Magna y diésel, diciembre", "https://www.noticiasgobierno.com/estimulo-ieps-gasolina-magna-diesel-diciembre/"),
      src("Vanguardia — Aumentan 3.87% cuotas de IEPS a gasolinas y diésel", "https://vanguardia.com.mx/dinero/aumentan-387-cuotas-de-ieps-a-gasolinas-y-diesel-FG25675264"),
      src("Siempre al Día — Cuotas IEPS 2027: tablas DOF gasolinas, refrescos y cigarros", "https://siemprealdia.co/mexico/fiscal/cuotas-ieps-2027/"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2027-01-01T12:55:00Z", eventDate: "2026-12-31T23:30:00Z", updatedAt: "2027-01-01T19:55:00Z", slug: "trump-nada-inminente-iran-se-porta-mal-buque-tanque-sohar-oman-proyectil-1-enero-2027", kind: "noticia", featured: true,
    title: "Trump dice que no hay «nada inminente» contra Irán, aunque «se está portando mal»; un proyectil golpea un buque tanque frente a Omán",
    subtitle: "El presidente habló antes de su fiesta de Año Nuevo en Mar-a-Lago. Esa misma tarde, hora de Washington, un barco reportó una explosión cerca de Sohar.",
    category: "medio-oriente", regions: ["medio-oriente", "estados-unidos-canada"], countries: ["USA", "IRN", "OMN"], tags: ["Trump", "Irán", "Ormuz", "Sohar", "Omán", "UKMTO", "buque tanque", "petróleo"],
    summary: [
      "Trump no descartó nuevos ataques ni dio fechas.",
      "El buque tanque estaba a unas 9 millas náuticas al norte de Sohar.",
      "Tres tripulantes están desaparecidos, dos de ellos de la India; nadie ha sido señalado oficialmente.",
    ],
    body: `[DECLARACIÓN: Donald Trump] «Nada inminente, pero Irán se está portando mal», respondió el presidente estadounidense cuando le preguntaron si habrá más ataques, según The Hill, The National y Asharq Al-Awsat. Habló con reporteros la noche del 31 de diciembre, antes de su fiesta en Mar-a-Lago, Florida.

[HECHO] Trump agregó que nunca habla por adelantado de ataques, según NewsNation y The Hans India. No fijó plazos.

## Otro barco golpeado

[HECHO] Un buque tanque reportó una explosión causada por un proyectil desconocido unas 9 millas náuticas al norte de Sohar, Omán, según Deccan Herald, The Defense Post y Gulf News. Citan a UKMTO, el centro británico que recibe alertas de la navegación en la zona.

[HECHO] Ocurrió a las 22:56 GMT del 31 de diciembre, es decir, a las 16:56 en el centro de México. La primera alerta no reportaba víctimas, según Gulf News y Geopolitiki.

[HECHO] Actualización de la tarde del 1 de enero: hay tres tripulantes desaparecidos, dos de ellos de la India, según The Week, The Hans India y Oil & Gas Middle East. El barco es el Al Faya, un petrolero de gran tamaño con bandera de Liberia, y sigue la búsqueda. Esta información corrige el reporte inicial sin víctimas.

[EN DESARROLLO] No se conoce al responsable. La alerta no acusa a nadie.

[DECLARACIÓN: Guardia Revolucionaria de Irán] Por separado, aseguró que cuatro petroleros explotaron y se incendiaron en Ormuz y sus alrededores, dos de ellos por minas, según Anadolu y TASS. No identificó los barcos y no hay verificación independiente.

## Qué cambia y qué no

[HECHO] El miércoles, Trump había reunido a su equipo de seguridad en Mar-a-Lago para evaluar nuevos ataques contra Irán, como informamos. El jueves dijo a Axios que no había tomado una decisión.

[HECHO] Esa misma noche se reportaron explosiones en Bandar Abbás y Qeshm. Estados Unidos negó haber atacado y la causa sigue sin aclararse, según The Jerusalem Post y The Times of Israel.

[ANÁLISIS] «Nada inminente» baja la tensión de las próximas horas, pero no cierra la puerta. Trump prefiere que Teherán no sepa qué esperar, y esa misma ambigüedad mantiene nerviosos a navieras y mercados.

## Por qué importa el lugar

[ANÁLISIS] Sohar está fuera del estrecho de Ormuz, sobre el golfo de Omán. Un ataque ahí indica que el riesgo no termina cuando un barco logra cruzar el paso. Eso encarece los seguros y alarga las rutas.

## Qué sigue

[EN DESARROLLO] Cinco cancilleres de la región planean viajar a Teherán el domingo 3 de enero, según Axios e Iran International. El viaje aún no ocurre.

[ANÁLISIS] Con los mercados cerrados por el feriado, la primera reacción amplia del petróleo se verá cuando se normalicen las operaciones.`,
    context: "Estados Unidos mantiene un bloqueo naval contra Irán. En diciembre se multiplicaron los ataques a barcos en Ormuz y sus alrededores.",
    whyItMatters: "Una frase de Trump y un proyectil en el mar pueden mover el precio del petróleo en cuestión de minutos.",
    consequences: "Si siguen los ataques a buques, crecerá la presión sobre Trump para responder y será más difícil la mediación regional.",
    mexicoImpact: "México importa gasolina y diésel. Un petróleo más caro llegaría justo cuando Hacienda retiró el estímulo a las gasolinas.",
    mapEvent: { lat: 24.52, lng: 56.75, kind: "tension", label: "Golfo de Omán, al norte de Sohar (ubicación aproximada)" },
    sources: [
      src("The Hill — Trump warns Iran is misbehaving despite saying nothing imminent planned", "https://thehill.com/homenews/administration/6311298-trump-iran-misbehaving-nothing-imminent/"),
      src("The National — «Nothing imminent»: Trump coy about renewed strikes on «misbehaving» Iran", "https://www.thenationalnews.com/news/mena/2027/01/01/nothing-imminent-trump-coy-about-renewed-strikes-on-misbehaving-iran/"),
      src("Asharq Al-Awsat — Trump Says No Attacks Imminent but Iran Is «Misbehaving»", "https://english.aawsat.com/world/5359105-trump-says-no-attacks-imminent-iran-%E2%80%98misbehaving%E2%80%99"),
      src("NewsNation (vía KRON4) — Trump says Iran is «misbehaving», all options on table with Cuba", "https://www.kron4.com/news/national/trump-to-newsnation-iran-misbehaving-all-options-on-table-with-cuba"),
      src("The Hans India — Trump says Iran misbehaving, no strike imminent", "https://www.thehansindia.com/news/international/trump-says-iran-misbehaving-no-strike-imminent-1158291"),
      src("Deccan Herald — Tanker explosion: Blast reported off Oman port, no casualties", "https://www.deccanherald.com/world/west-asia/tanker-reports-explosion-off-omans-sohar-ukmto-says-4274031"),
      src("The Defense Post — Projectile Causes Explosion on Tanker off Oman's Sohar, UKMTO Says", "https://thedefensepost.com/2027/01/01/projectile-causes-explosion-on-tanker-off-omans-sohar-ukmto-says/"),
      src("Gulf News — Tanker reports explosion off Oman as UK issues maritime warning", "https://gulfnews.com/world/gulf/oman/tanker-reports-explosion-off-oman-as-uk-issues-maritime-warning-near-strait-of-hormuz-1.500802186"),
      src("Geopolitiki — UKMTO: Projectile hits tanker 9 miles north of Sohar, Oman", "https://geopolitiki.com/military/ukmto-projectile-hits-tanker-north-of-sohar-oman-283-26/"),
      src("The Week — Two Indian seafarers missing after projectile strikes oil tanker in Strait of Hormuz", "https://www.theweek.in/news/middle-east/2027/01/01/two-indian-seafarers-missing-after-projectile-strikes-oil-tanker-in-strait-of-hormuz.html"),
      src("The Hans India — Two Indian seafarers missing after attack", "https://thehansindia.com/news/international/two-indian-seafarers-missing-after-attack-1158433"),
      src("Oil & Gas Middle East — Hormuz: 3 missing, blast off Sohar", "https://www.oilandgasmiddleeast.com/news/hormuz-sohar-tanker-explosion"),
      src("Anadolu — Iran's Revolutionary Guards say 4 tankers caught fire in Strait of Hormuz", "https://aa.com.tr/en/middle-east/iran-s-revolutionary-guards-say-4-tankers-caught-fire-in-strait-of-hormuz/4177350"),
      src("TASS — Four oil tankers catch fire after explosions in Strait of Hormuz — IRGC", "https://tass.com/world/2239397"),
      src("The Jerusalem Post — «No American strikes in Iran tonight,» CENTCOM officials tell Post", "https://www.jpost.com/middle-east/iran-news/article-920017"),
      src("The Times of Israel — US denies carrying out strikes amid reported explosions in southern Iran", "https://www.timesofisrael.com/liveblog-january-1-2027"),
      src("Axios — Trump: «We haven't made a decision» on new Iran strikes", "https://www.axios.com/2026/12/31/trump-iran-war-major-combat-decision"),
      src("Iran International — Explosions reported in southern Iran, regional ministers plan Tehran talks", "https://www.iranintl.com/en/liveblog/202612267802"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2027-01-01T12:55:00Z", slug: "cuba-68-anos-revolucion-diaz-canel-propone-dialogo-trump-todas-las-opciones-raul-castro-1-enero-2027", kind: "noticia", featured: true,
    title: "Cuba llega al 68 aniversario de la Revolución con temor a otro ataque; Díaz-Canel ofrece diálogo y Trump deja abiertas «todas las opciones»",
    subtitle: "La Habana recibió 2027 con 21 cañonazos y artillería antiaérea en las calles. Raúl Castro habló por primera vez desde el bombardeo.",
    category: "geopolitica", regions: ["america-latina", "estados-unidos-canada"], countries: ["CUB", "USA"], tags: ["Cuba", "Díaz-Canel", "Raúl Castro", "Trump", "La Habana", "Revolución cubana", "diálogo"],
    summary: [
      "Díaz-Canel pide un diálogo basado en el derecho internacional.",
      "Trump cree que los Castro «se acabarán yendo».",
      "No hay confirmación de una nueva operación militar.",
    ],
    body: `[HECHO] Cuba cumple este viernes 1 de enero 68 años del triunfo de la Revolución, a cuatro días del ataque de Estados Unidos contra instalaciones en La Habana, según MDZ y La Jornada. A medianoche se dispararon 21 cañonazos desde la fortaleza de La Cabaña, según La Nación de Costa Rica y Swissinfo.

[HECHO] La ciudad recibió el año con una presencia militar poco común. Había un vehículo blindado y piezas antiaéreas cerca de la Plaza de la Revolución, según reporteros de AFP citados por La Jornada y Swissinfo.

## La oferta de La Habana

[DECLARACIÓN: Miguel Díaz-Canel] Las diferencias con Washington pueden tratarse con un diálogo «respetuoso, serio y responsable», escribió el presidente cubano, según La Nación y Examedia.

[HECHO] El mensaje no propuso fechas ni interlocutores. El gobierno cubano sostiene que hoy no existe una negociación con Estados Unidos, según Luces del Siglo y Examedia.

[DECLARACIÓN: Raúl Castro] «Saldremos adelante y venceremos todos los obstáculos», dijo el expresidente, de 95 años, en su primer mensaje desde el ataque, según Infobae y CRHoy.

## La respuesta de Trump

[DECLARACIÓN: Donald Trump] «Todas las opciones están abiertas», contestó en Mar-a-Lago cuando le preguntaron si puede «liberar» Cuba sin enviar tropas, según NewsNation y Noticias Argentinas.

[DECLARACIÓN: Donald Trump] Sobre la familia Castro, dijo que cree que «se acabarán yendo», según Perfil y Noticias Argentinas.

## Lo que no se sabe

[EN DESARROLLO] El gobierno cubano advirtió que podría haber otro ataque durante las celebraciones. No hay confirmación de que Estados Unidos tenga uno programado para esta fecha, según El Repuertero.

## Qué significa

[ANÁLISIS] Los dos gobiernos hablan de cosas distintas. La Habana ofrece conversar sin tocar su sistema político; Trump habla de la salida de quienes lo encabezan. Mientras ese punto no cambie, la palabra «diálogo» sirve más para ganar apoyo externo que para abrir una negociación.

[ANÁLISIS] El aniversario eleva el peso simbólico de cualquier acción. Un ataque hoy tendría un costo diplomático mayor en América Latina.

## Qué sigue

[HECHO] La Cámara de Representantes de Estados Unidos prevé votar el 5 de enero una resolución para limitar las acciones militares contra Cuba, como informamos.

[ANÁLISIS] Aunque se apruebe, un veto la frenaría. Será sobre todo una medida de cuántos republicanos se apartan de Trump.`,
    context: "El ataque del 28 de diciembre fue seguido por la ruptura de relaciones diplomáticas. Washington afirma que atacó fábricas de drones y misiles; Cuba lo niega.",
    whyItMatters: "Muestra si la crisis puede pasar de las armas a la mesa de diálogo o si se encamina a otro episodio militar en el Caribe.",
    consequences: "Otro ataque podría aumentar la migración, agravar la escasez en la isla y dividir más a la región.",
    mexicoImpact: "México ha rechazado el uso de la fuerza contra Cuba. Una escalada le complicaría la relación con Washington y podría aumentar la llegada de migrantes cubanos.",
    mapEvent: { lat: 23.1474, lng: -82.3496, kind: "tension", label: "Fortaleza de La Cabaña, La Habana" },
    sources: [
      src("La Jornada — Los cubanos despiden el año con el temor de nuevos ataques de Estados Unidos", "https://www.jornada.com.mx/noticia/2027/01/01/mundo/los-cubanos-despiden-el-ano-con-el-temor-de-nuevos-ataques-de-estados-unidos"),
      src("La Nación (Costa Rica) — Así se prepara Cuba para recibir 2027 entre cañonazos, presencia militar y una propuesta de diálogo a Trump", "https://www.nacion.com/el-mundo/asi-se-prepara-cuba-para-recibir-2027-entre/LVNIZQH7PVHBRI647SCZSWULIA/story/"),
      src("Swissinfo — Los cubanos despiden el año con el temor de nuevos ataques de EEUU", "https://www.swissinfo.ch/spa/los-cubanos-despiden-el-a%c3%b1o-con-el-temor-de-nuevos-ataques-de-eeuu/92604415"),
      src("MDZ — Cuba cumple 68 años de Revolución en medio de una crisis histórica y la presión de Donald Trump", "https://www.mdzol.com/mundo/2027/1/1/cuba-cumple-68-anos-de-revolucion-en-medio-de-una-crisis-historica-y-la-presion-de-donald-trump-2005939.html"),
      src("Examedia — Diálogo sí, negociación no: el mensaje de Díaz-Canel a Trump", "https://www.examedia.com.ar/portada/post/88533561"),
      src("Luces del Siglo — Teme Cuba otro ataque para este uno de enero, aniversario de la Revolución", "https://lucesdelsiglo.com/2027/01/01/teme-cuba-otro-ataque-para-este-uno-de-enero-aniversario-de-la-revolucion-internacional/"),
      src("Infobae — Raúl Castro se pronunció por primera vez tras el ataque de Estados Unidos", "https://www.infobae.com/cuba/2027/01/01/el-exdictador-cubano-raul-castro-se-pronuncio-por-primera-vez-tras-el-ataque-de-estados-unidos-venceremos-todos-los-obstaculos/"),
      src("CRHoy — «Venceremos todos los obstáculos», afirma Raúl Castro en primer mensaje desde ataque de EE. UU.", "https://crhoy.com/mundo/raul-castro-dice-que-cuba-vencera-todos-los-obstaculos-en-su-primer-mensaje-tras-ataque-de-ee-uu/"),
      src("NewsNation (vía KRON4) — Trump says Iran is «misbehaving», all options on table with Cuba", "https://www.kron4.com/news/national/trump-to-newsnation-iran-misbehaving-all-options-on-table-with-cuba"),
      src("Noticias Argentinas — Trump presionó por la salida de los Castro en Cuba", "https://noticiasargentinas.com/internacionales/trump-presiono-por-la-salida-de-los-castro-en-cuba-y-advirtio-que--todas-las-opciones-estan-abiertas-_a6b3787ed4ee6eb55b4cc3d78"),
      src("Perfil — Trump dejó abiertas nuevas acciones militares contra Cuba y dijo que los Castro «se acabarán yendo»", "https://www.perfil.com/internacional/trump-no-descarto-nuevos-ataques-contra-cuba-y-pronostico-el-fin-del-regimen-aHQTG7S3FFPG"),
      src("El Repuertero — Cuba recibe el Año Nuevo bajo tensión", "https://www.elrepuertero.cl/noticia/sociedad/cuba-recibe-el-ano-nuevo-bajo-tension-atacara-trump-en-el-aniversario-68-de-la-revo"),
    ],
    developing: true, authorName: DESK, authorRole: "América Latina",
  },
  {
    at: "2027-01-01T12:55:00Z", updatedAt: "2027-01-01T19:55:00Z", slug: "gaza-13-muertos-ataques-israelies-ano-nuevo-2027-tuffah-deir-al-balah-dos-ninos", kind: "noticia", featured: true,
    title: "Ataques israelíes dejan al menos 20 muertos en Gaza el primer día de 2027, la cifra diaria más alta con Eisenkot",
    subtitle: "Siete eran de una misma familia, entre ellos dos niños, según los rescatistas. El ejército israelí dice que atacó a «terroristas».",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["PSE", "ISR"], tags: ["Gaza", "Israel", "Hamás", "Defensa Civil", "Eisenkot", "Deir al Balah", "alto el fuego"],
    summary: [
      "El ataque más letal destruyó una casa en el barrio de Al-Tuffah.",
      "Israel reconoce dos ataques y no dio más detalles.",
      "El alto el fuego está vigente desde octubre de 2025.",
    ],
    body: `[HECHO] Actualización de la tarde del 1 de enero: al menos 20 palestinos murieron este viernes por ataques israelíes en la Franja de Gaza, según autoridades de salud citadas por CNN, Al-Monitor y The Times of Israel. Es la cifra diaria más alta desde que Gadi Eisenkot asumió como primer ministro, el 10 de diciembre.

[HECHO] Por la mañana, la Defensa Civil contaba 13 muertos, según Haaretz, The New Arab y Público.

[EN DESARROLLO] El número puede cambiar. Otros reportes del mismo día hablan de entre 14 y 18 muertos, según la hora del corte.

## Dónde ocurrió

[HECHO] El ataque más grave fue contra una vivienda en Al-Tuffah, en la Ciudad de Gaza. Murieron siete miembros de una familia, entre ellos dos niños, según Haaretz y Público.

[HECHO] Un dron mató a otras dos personas al oeste de Deir al Balah, en el centro, según Dhaka Tribune y Público.

[HECHO] Las demás muertes se reportaron en otros puntos del centro, por un bombardeo cerca de Nuseirat y por disparos, según Channels Television y Público.

## Qué dicen las partes

[DECLARACIÓN: ejército de Israel] Informó de dos ataques contra «terroristas», uno en Deir al Balah y otro en la Ciudad de Gaza, sin dar más detalles, según Unitel y Dhaka Tribune.

[DECLARACIÓN: Hamás] El grupo acusó al gobierno del primer ministro Gadi Eisenkot de intensificar los ataques, según Infobae y Público.

[ANÁLISIS] Las cifras de víctimas vienen de organismos que operan en un territorio gobernado por Hamás, y la versión militar no explica quiénes eran los objetivos. Hace falta una verificación independiente para saber cuántos de los muertos eran civiles.

## Una tregua con ataques casi diarios

[HECHO] El alto el fuego de octubre de 2025 redujo los combates, pero no los detuvo. Israel sigue atacando casi a diario, según The New Arab y Público.

[ANÁLISIS] Para la población, la diferencia entre «guerra» y «tregua» se vuelve borrosa si una casa puede ser bombardeada cualquier noche. Para los mediadores, cada ataque de este tamaño resta valor a los compromisos firmados.

## Qué significa

[ANÁLISIS] Eisenkot asumió en diciembre, y este es uno de los primeros indicios de cómo manejará Gaza. Por ahora no se ve un giro respecto a la política de ataques selectivos.

## Qué sigue

[ANÁLISIS] Habrá que ver si Hamás responde y si Washington, ocupado con Irán y Cuba, presiona a su aliado. También falta que Israel identifique a las personas que dice haber atacado.`,
    context: "El alto el fuego en Gaza comenzó en octubre de 2025 con mediación de Estados Unidos y países árabes. Las dos partes se acusan de violarlo.",
    whyItMatters: "Pone a prueba una tregua frágil en un momento de máxima tensión regional por Irán.",
    consequences: "Podría provocar represalias y dificultar las siguientes etapas del acuerdo, además de agravar la situación humanitaria.",
    mexicoImpact: "Sin efecto directo. Una escalada regional aumentaría la presión sobre el petróleo y los combustibles que México importa.",
    mapEvent: { lat: 31.5120, lng: 34.4790, kind: "conflicto", label: "Al-Tuffah, Ciudad de Gaza (ubicación aproximada)" },
    sources: [
      src("CNN — Israeli strikes kill at least 20 in Gaza in highest daily toll since Eisenkot took office", "https://www.cnn.com/2027/01/01/middleeast/gaza-eisenkot-new-year-intl"),
      src("Al-Monitor — Israeli strikes in Gaza kill 20 in highest daily toll under Eisenkot", "https://www.al-monitor.com/originals/2027/01/israeli-strikes-gaza-kill-20-highest-daily-toll-under-eisenkot"),
      src("The Times of Israel — Death toll from day's Gaza strikes climbs to 20", "https://www.timesofisrael.com/liveblog_entry/death-toll-from-days-gaza-strikes-climbs-to-20"),
      src("Haaretz — Israeli Strikes Kill 13 in Gaza, Including Seven From One Family, Medics Say", "https://www.haaretz.com/gaza/2027-01-01/ty-article/.premium/israeli-strikes-kill-13-in-gaza-including-seven-from-one-family/000001a2-d068-d607-a7ff-fa7db2510000"),
      src("The New Arab — Israeli attacks kill 13 Palestinians in Gaza on New Year's Day", "https://www.newarab.com/news/israeli-attacks-kill-13-palestinians-gaza-new-years-day"),
      src("Público — Israel mata a 13 palestinos en Gaza en las primeras horas de 2027 pese al alto el fuego", "https://www.publico.es/internacional/israel-mata-13-palestinos-gaza-primeras-horas-2027-pese-alto-fuego.html"),
      src("Yahoo — Israeli strikes kill 13 Palestinians in Gaza, rescuers say", "https://www.yahoo.com/news/world/articles/israeli-strikes-kill-13-palestinians-110334842.html"),
      src("Dhaka Tribune — Israeli strikes in Gaza kill 13 including two children", "https://www.dhakatribune.com/world/middle-east/429251/israeli-strikes-in-gaza-kill-13-including-two"),
      src("Channels Television — Israeli Strikes In Gaza Kill 13, Including Two Children", "https://www.channelstv.com/2027/01/01/israeli-strikes-in-gaza-kill-13-including-two-children/"),
      src("Unitel (AFP) — Bombardeos israelíes dejan 13 muertos en Gaza, entre ellos dos niños, según socorristas", "https://unitel.bo/noticias/agencias/bombardeos-israelies-dejan-13-muertos-en-gaza-entre-ellos-dos-ninos-segun-socorristas-EK25857120"),
      src("Infobae — Hamás acusa al Gobierno de Eisenkot de «intensificar el genocidio en Gaza» tras ataques", "https://www.infobae.com/america/agencias/2027/01/01/hamas-acusa-al-gobierno-de-eisenkot-de-intensificar-el-genocidio-en-gaza-tras-ataques/"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2027-01-01T12:55:00Z", slug: "tregua-ano-nuevo-ucrania-seis-civiles-muertos-5726-violaciones-rusia-acusa-4000-termina-1-enero-2027", kind: "noticia", featured: true,
    title: "La tregua de Año Nuevo llega a sus últimas horas con seis civiles muertos en Ucrania",
    subtitle: "Kiev cuenta 5,726 violaciones y Moscú más de 4,000. Aun así, no se han reportado los grandes ataques con misiles de otros días.",
    category: "rusia-ucrania", regions: ["rusia-ucrania", "europa"], countries: ["UKR", "RUS"], tags: ["tregua de Año Nuevo", "Ucrania", "Rusia", "Estado Mayor", "drones", "Navidad ortodoxa", "Zelenski"],
    summary: [
      "Ucrania reporta también 15 civiles heridos.",
      "La pausa termina hoy a las 15:01, hora del centro de México.",
      "La siguiente tregua será por la Navidad ortodoxa.",
    ],
    body: `[DECLARACIÓN: Estado Mayor de Ucrania] Seis civiles murieron y 15 resultaron heridos por ataques rusos desde que comenzó la tregua de Año Nuevo, según Interfax-Ukraine, CBS News y LBC. El corte llega a las 8:00 de la mañana del viernes, hora local.

## Dos cuentas enfrentadas

[DECLARACIÓN: Estado Mayor de Ucrania] Kiev registra 5,726 violaciones rusas: 4,681 ataques con drones, 990 bombardeos y 55 asaltos, según Interfax-Ukraine y Kyiv Post.

[DECLARACIÓN: Ministerio de Defensa de Rusia] Moscú acusa a Ucrania de haber roto la pausa más de 4,000 veces, según CBS News y Archyde. El jueves hablaba de 420.

[ANÁLISIS] Nadie independiente ha verificado esos números. Cada parte decide qué cuenta como violación, así que comparar los totales no dice quién incumple más.

## Lo que sí cambió

[HECHO] Con todo, la intensidad bajó. CNN describió la tregua como respetada en gran medida, y Kyiv Post reportó que Rusia detuvo los ataques con misiles.

[HECHO] Un día antes de la pausa, Rusia había lanzado 55 misiles y 350 drones, como informamos.

[DECLARACIÓN: Volodímir Zelenski] El presidente pidió a los ucranianos «sentir el silencio» durante la pausa, según CNN y sus medios asociados.

[ANÁLISIS] Las dos cosas pueden ser ciertas. Las ciudades alejadas del frente duermen mejor, mientras la gente que vive cerca de la línea de combate sigue bajo los drones.

## Cuándo termina

[HECHO] La tregua de 48 horas acaba este viernes a las 23:01 de Kiev, según UNN y Liga. Son las 15:01 en el centro de México.

[HECHO] Es la segunda de tres pausas acordadas con mediación de Estados Unidos. La última está prevista para la Navidad ortodoxa, que se celebra el 7 de enero, según TRT World y UNN.

## Qué significa

[ANÁLISIS] El acuerdo demostró que Moscú puede frenar los misiles cuando quiere. También mostró su límite: sin observadores en el terreno, el frente nunca se calló del todo.

## Qué sigue

[ANÁLISIS] La noche del viernes será la prueba. Cuando terminó la tregua de Navidad, los misiles volvieron sobre Kiev en cerca de una hora. Si pasa lo mismo, será difícil presentar estas pausas como un paso hacia un alto el fuego duradero.`,
    context: "La primera tregua fue por Navidad, del 24 al 26 de diciembre. Trump las negoció con Putin y Zelenski aceptó cumplirlas de forma recíproca.",
    whyItMatters: "Es la medida más concreta de si las dos partes pueden cumplir un acuerdo limitado antes de hablar de uno mayor.",
    consequences: "Un regreso inmediato de los ataques complicaría la pausa del 6 al 8 de enero y las conversaciones previstas para este mes.",
    mexicoImpact: "Sin efecto directo. Una reducción real de la guerra aliviaría los precios de energía, granos y fertilizantes que México importa.",
    mapEvent: { lat: 50.4501, lng: 30.5234, kind: "conflicto", label: "Kiev, Ucrania" },
    sources: [
      src("Interfax-Ukraine — Russia violates New Year ceasefire 5,726 times, six civilians killed, 15 more injured", "https://en.interfax.com.ua/news/general/1260735.html"),
      src("CBS News — Ukraine accuses Russia of killing 6 people during New Year truce as both sides claim violations", "https://cbsnews.com/news/ukraine-russia-war-new-year-ceasefire-violations-deaths"),
      src("LBC — Ukraine accuses Russia of violating New Year ceasefire as 6 dead and 15 injured", "https://www.lbc.co.uk/article/ukraine-accuses-russia-violating-new-year-ceasefire-5HjdqBN_2/"),
      src("Kyiv Post — Russia Breaks New Year Truce 5,700 Times, Killing 6 Civilians", "https://www.kyivpost.com/post/94314"),
      src("Kyiv Post — Russia Breaks New Year Truce Nearly 4,000 Times Despite Halting Missile Strikes", "https://www.kyivpost.com/post/94306"),
      src("CNN — «Feel the silence,» Zelensky urges Ukrainians, as ceasefire with Russia largely holds", "https://www.cnn.com/2026/12/30/europe/russia-strikes-ukraine-power-new-year-ceasefire-intl-hnk"),
      src("Archyde — Ukraine Says Russian Ceasefire Violations Kill Six People", "https://www.archyde.com/ukraine-russian-ceasefire-violations-kill-six-people/"),
      src("TRT World — Russia, Ukraine trade accusations of New Year truce violations as ceasefire enters final day", "https://www.trtworld.com/article/084d5369d1ef"),
      src("UNN — A 48-hour New Year's ceasefire has begun between Ukraine and Russia", "https://unn.ua/en/news/a-48-hour-new-years-ceasefire-has-begun-between-ukraine-and-russia"),
      src("Liga — New Year's ceasefire between Ukraine and Russia has begun", "https://news.liga.net/en/war/news/new-years-ceasefire-between-ukraine-and-russia-has-begun"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2027-01-01T12:55:00Z", slug: "kim-jong-un-avance-decisivo-defensa-antimisiles-corea-del-norte-prueba-16-diciembre-fabrica", kind: "noticia",
    title: "Kim Jong-un presume un «avance decisivo» en defensa antimisiles; nadie lo ha verificado",
    subtitle: "Corea del Norte afirma que sus interceptores derribaron varios tipos de misiles balísticos el 16 de diciembre. Seúl dice que siguió la actividad desde el principio.",
    category: "defensa", regions: ["china-asia-pacifico"], countries: ["PRK", "KOR"], tags: ["Corea del Norte", "Kim Jong-un", "misiles", "defensa antiaérea", "KCNA", "Corea del Sur"],
    summary: [
      "Kim visitó una fábrica de municiones el 30 de diciembre.",
      "La agencia estatal lo difundió este 1 de enero.",
      "El líder negó haber recibido ayuda de Rusia.",
    ],
    body: `[HECHO] La agencia estatal norcoreana KCNA informó este viernes 1 de enero que Kim Jong-un visitó el 30 de diciembre una fábrica de municiones donde se producen interceptores, según The Korea Herald, JoongAng Daily y Next Gen Defense. No reveló dónde está la planta.

[DECLARACIÓN: Kim Jong-un] El líder calificó una prueba reciente de «avance decisivo» en la defensa contra misiles, según The Korea Times y JoongAng Daily.

[DECLARACIÓN: gobierno de Corea del Norte] Los interceptores habrían alcanzado varios tipos de misiles balísticos el 16 de diciembre, según The Korea Herald y Kyunghyang Shinmun, que citan a KCNA.

## Qué está confirmado y qué no

[HECHO] El Estado Mayor Conjunto de Corea del Sur dijo que siguió desde el inicio la actividad del 16 de diciembre, según los reportes surcoreanos consultados.

[EN DESARROLLO] Que hubiera actividad no prueba que funcionara. No hay confirmación independiente de las intercepciones, y Corea del Norte suele exagerar sus logros militares.

## ¿Ayudó Rusia?

[DECLARACIÓN: Kim Jong-un] Rechazó esa sospecha y sostuvo que el desarrollo es propio, según los mismos reportes sobre KCNA.

[ANÁLISIS] La negación responde a una duda razonable. Los dos países se han acercado por la guerra en Ucrania y Moscú tiene gran experiencia en defensa aérea. Pero una sospecha no es una prueba.

## Parte de un plan mayor

[HECHO] Días antes, Kim anunció que dos nuevas unidades con misiles intercontinentales móviles entrarán en servicio de combate en enero, según The Defense Post y Matrix News.

[ANÁLISIS] Un país con armas nucleares que además pueda derribar misiles es más difícil de disuadir. Interceptar un misil balístico es muy complejo, porque cae a gran velocidad. Hacerlo en una prueba preparada no equivale a lograrlo en una guerra.

## Por qué ahora

[ANÁLISIS] El mensaje llega pocos días después del ataque de Estados Unidos contra Cuba, y Kyunghyang Shinmun lo leyó en esa clave: Pyongyang quiere dejar claro que su caso es distinto. También le da a Kim una posición más fuerte ante una posible reunión con Trump en 2027.

## Qué sigue

[ANÁLISIS] Hay que vigilar si despliega las unidades anunciadas para enero y si realiza una prueba que otros países puedan medir.`,
    context: "Corea del Norte tiene armas nucleares y misiles intercontinentales. Su defensa aérea se ha considerado, por lo general, menos avanzada.",
    whyItMatters: "Si fuera cierto, cambiaría los cálculos militares de Corea del Sur, Japón y Estados Unidos.",
    consequences: "Puede acelerar la compra de armas en la región y endurecer la postura norcoreana en una negociación.",
    mexicoImpact: "Indirecto: Corea del Sur y Japón son proveedores clave de autopartes y electrónicos para la industria mexicana.",
    mapEvent: { lat: 39.0392, lng: 125.7625, kind: "tension", label: "Pyongyang, Corea del Norte (la ubicación de la fábrica no se conoce)" },
    sources: [
      src("The Korea Herald — N. Korean leader touts «pivotal breakthrough» in anti-air missile interception", "https://www.koreaherald.com/article/10985967"),
      src("Korea JoongAng Daily — Kim Jong-un claims North Korea anti-air missile breakthrough after test", "https://www.koreajoongangdaily.com/korea/kim-touts-pivotal-breakthrough-after-north-korean-antiair-missile-test/13050079"),
      src("The Korea Times — N. Korean leader touts «pivotal breakthrough» in anti-missile defense", "https://www.koreatimes.co.kr/foreignaffairs/northkorea/20270101/n-korean-leader-touts-pivotal-breakthrough-in-anti-air-missile-interception"),
      src("Kyunghyang Shinmun — Kim Jong-un opens the New Year with claim of «successful interception of various ballistic missiles»", "https://www.khan.co.kr/en/article/202701011344107/"),
      src("Next Gen Defense — North Korea Shows Factory Building Missiles Meant to Stop Other Missiles", "https://nextgendefense.com/north-korea-shows-factory-building-missiles-meant-to-stop-other-missiles/"),
      src("The Defense Post — Kim Says New North Korean ICBM Units to Go on Combat Duty in January", "https://thedefensepost.com/2026/12/30/north-korea-icbm-units-combat/"),
      src("Matrix News — Kim says North Korea will add mobile ICBM units in January 2027", "https://web.matrixnews.in/news/j5u2m6wjksisw/kim-says-north-korea-will-add-mobile-icbm-units-in-january-2027"),
    ],
    authorName: DESK, authorRole: "Defensa",
  },
  {
    at: "2027-01-01T19:55:00Z", eventDate: "2027-01-01T16:00:00Z", slug: "contingencia-ambiental-regional-noreste-valle-de-mexico-pm10-pirotecnia-hoy-no-circula-1-enero-2027", kind: "noticia", featured: true,
    title: "Primera contingencia ambiental de 2027: la pirotecnia dispara las partículas en el noreste del Valle de México",
    subtitle: "Aplica en Gustavo A. Madero y 27 municipios mexiquenses. La mayoría de los reportes indica que no hay restricciones extra para autos particulares.",
    category: "mexico", regions: ["mexico"], countries: ["MEX"], tags: ["contingencia ambiental", "CAMe", "PM10", "Hoy No Circula", "Edomex", "CDMX", "pirotecnia", "Año Nuevo"],
    summary: [
      "La estación de Coacalco midió 220.7 microgramos de PM10 por metro cúbico.",
      "Es una contingencia regional, no para toda la zona metropolitana.",
      "La siguiente evaluación oficial estaba anunciada para las 15:00 horas.",
    ],
    body: `[HECHO] La Comisión Ambiental de la Megalópolis (CAMe) activó este viernes 1 de enero la Fase 1 de contingencia ambiental regional por partículas PM10 en el noreste del Valle de México, según La Silla Rota, Infobae y Enfoque Noticias.

[HECHO] Abarca la alcaldía Gustavo A. Madero y 27 municipios del Estado de México, según DigitalMex y El Congresista. Entre ellos están Ecatepec, Coacalco, Nezahualcóyotl, Tecámac y Texcoco.

## Qué la provocó

[HECHO] La estación Villa de las Flores, en Coacalco, registró 220.7 microgramos por metro cúbico, arriba del límite de 214 que activa la medida, de acuerdo con los reportes que citan a la CAMe.

[HECHO] La autoridad lo atribuye a la pirotecnia, las fogatas y las chimeneas de Año Nuevo, además de una atmósfera con poco viento que no dejó salir el humo, según La Silla Rota e Infobae.

## ¿Puedo usar el coche?

[HECHO] La declaratoria no agrega restricciones para vehículos particulares, según Aristegui Noticias y Meganoticias. Tampoco activa el Doble Hoy No Circula.

[EN DESARROLLO] No todos los medios coinciden: Uno TV reportó que sí se aplicaba ese programa y SinEmbargo habló de límites para el sábado 2 de enero. Antes de salir, revise el aviso oficial más reciente.

## Qué sí cambia

[HECHO] Hay medidas para obras de construcción, negocios que queman leña o carbón sin control de emisiones e industrias, según los reportes de Meganoticias y Enfoque Noticias.

[HECHO] La recomendación es evitar actividades al aire libre y mantener cerradas puertas y ventanas, según los mismos medios.

## Por qué preocupan las PM10

[ANÁLISIS] Son partículas más delgadas que un cabello. Se respiran sin notarlo y pueden irritar las vías respiratorias. Niños, personas mayores y quienes tienen asma o enfermedades del corazón son los más vulnerables.

[ANÁLISIS] A diferencia del ozono, que se forma con el sol de primavera, las partículas suben en invierno: el aire frío queda atrapado cerca del suelo como si tuviera una tapa.

## Qué sigue

[HECHO] La CAMe anunció una nueva evaluación a las 15:00 horas de este viernes, o antes si hacía falta, según La Silla Rota e Infobae. Al publicar esta nota aún no se conocía el resultado.

[ANÁLISIS] Si entra viento, la medida podría levantarse pronto. Si la noche del viernes vuelve a ser fría y quieta, el sábado puede empezar con aire malo.`,
    context: "Las contingencias por partículas son frecuentes en Navidad y Año Nuevo, cuando coinciden cohetes, fogatas y frío. El protocolo permite activarlas solo en la zona afectada.",
    whyItMatters: "Millones de personas viven en la zona incluida, y muchas pasarán el feriado en la calle o en convivencias al aire libre.",
    consequences: "Podría extenderse al sábado si no mejora la ventilación. También reabre el debate sobre la venta de pirotecnia.",
    mexicoImpact: "Afecta directamente al norte de la capital y al oriente y norte del Estado de México.",
    mapEvent: { lat: 19.6330, lng: -99.0950, kind: "evento", label: "Coacalco, Estado de México (ubicación aproximada)" },
    sources: [
      src("La Silla Rota — Por pirotecnia, activan contingencia ambiental regional en el noreste del Valle de México", "https://lasillarota.com/metropoli/2027/1/1/por-pirotecnia-activan-contingencia-ambiental-regional-en-el-noreste-del-valle-de-mexico-543843.html"),
      src("Infobae — Primera contingencia ambiental de 2027: activan Fase I en el noreste de la Zona Metropolitana", "https://www.infobae.com/mexico/2027/01/01/primera-contingencia-ambiental-de-2027-activan-fase-i-en-el-noreste-de-la-zona-metropolitana-del-valle-de-mexico/"),
      src("Aristegui Noticias — Primer día del año, primera contingencia ambiental", "https://aristeguinoticias.com/0101/mexico/primer-dia-del-ano-primera-contingencia-ambiental/"),
      src("Meganoticias — CAMe activa Fase I de contingencia ambiental regional", "https://www.meganoticias.mx/cdmx/noticia/came-activa-fase-i-de-contingencia-ambiental-regional/802965"),
      src("Enfoque Noticias — Activan Fase 1 de contingencia ambiental por contaminación de PM10", "https://enfoquenoticias.com.mx/noticias/contingencia-ambiental-hoy-1-enero-2027-fase-1-pm10-valle-de-mexico"),
      src("DigitalMex — Pirotecnia dispara contaminación; contingencia en 27 municipios del Edoméx", "https://www.digitalmex.mx/estado-de-mexico/story/73820/contingencia-ambiental-pirotecnia-27-municipios-edomex-2027"),
      src("El Congresista — Contingencia por PM10 en 27 municipios tras la quema de pirotecnia", "https://elcongresista.mx/politica/edomex/contingencia-ambiental-edomex-27-municipios"),
      src("Uno TV — Noticias de hoy 1 de enero de 2027, hasta las 13:00 horas", "https://www.unotv.com/todo-en-uno-tv/noticias-de-hoy-1-de-enero-de-2027-en-un-minuto-hasta-las-1300-horas/"),
      src("SinEmbargo — Activan contingencia ambiental en el noreste de la ZMVM", "https://www.sinembargo.mx/4930575/activan-fase-i-de-contingencia-ambiental-regional-en-el-noreste-del-valle-de-mexico/"),
    ],
    developing: true, authorName: DESK, authorRole: "México",
  },
  {
    at: "2027-01-01T19:55:00Z", eventDate: "2026-12-31T20:00:00Z", slug: "tecate-padre-dos-hijos-asesinados-maclovio-herrera-31-diciembre-2026-homicidios-aumentan", kind: "noticia",
    title: "Hallan asesinados a un padre y sus dos hijos en Tecate; no hay detenidos",
    subtitle: "Uno de los jóvenes tenía 14 años. La madre los encontró el último día de 2026, en un municipio donde los homicidios se dispararon.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Tecate", "Baja California", "homicidio", "Fiscalía", "seguridad", "violencia"],
    summary: [
      "Las víctimas tenían 70, 20 y 14 años.",
      "No se ha informado de un motivo ni de sospechosos.",
      "El alcalde reconoció que los homicidios se duplicaron en el primer semestre de 2026.",
    ],
    body: `[HECHO] Un hombre de 70 años y sus dos hijos, de 20 y 14, fueron encontrados muertos el 31 de diciembre en una casa de la colonia Maclovio Herrera, en Tecate, Baja California, según Infobae, Radio Fórmula y el semanario ZETA.

[HECHO] La madre de los jóvenes, expareja del hombre, los halló y avisó a las autoridades, según Infobae y En Línea BC.

## Lo que se sabe

[HECHO] Los tres estaban atados y tenían heridas de bala, según Infobae y Radio Fórmula. La Fiscalía General del Estado acudió a recoger indicios.

[HECHO] Hasta los reportes del 1 de enero no había detenidos ni un móvil confirmado, según Infobae y La Región Tula.

[EN DESARROLLO] Los medios no coinciden en el tipo de arma utilizada, y no hay un dato oficial.

## Lo que no está confirmado

[EN DESARROLLO] Algunos medios locales mencionan que la vivienda habría sido ocupada antes por una persona ligada a un grupo criminal. Ninguna autoridad ha relacionado eso con el crimen, por lo que no damos nombres ni lo presentamos como explicación.

[ANÁLISIS] Esa precaución importa. En casos así circulan versiones que terminan culpando a las víctimas antes de que exista una investigación.

## Un año muy violento en Tecate

[HECHO] El alcalde Román Cota reconoció que los homicidios dolosos aumentaron 100% en el primer semestre de 2026 frente al mismo periodo de 2025, según La Jornada Baja California y Uniradio Informa. Eran cifras preliminares.

[ANÁLISIS] Tecate es una ciudad pequeña entre Tijuana y Mexicali, con cruce a Estados Unidos y caminos de sierra. Esa ubicación la vuelve valiosa para el tráfico de drogas y de personas, y unos cuantos ataques cambian mucho su tasa de violencia.

## Qué significa

[ANÁLISIS] Que entre las víctimas haya un menor eleva la presión sobre la Fiscalía estatal. También muestra los límites de medir la seguridad solo con promedios nacionales: un municipio puede empeorar aunque el país mejore.

## Qué sigue

[ANÁLISIS] Falta que la Fiscalía informe la línea de investigación, si hubo testigos o cámaras y si los jóvenes vivían ahí o estaban de visita. Actualizaremos esta nota cuando haya información oficial.

[ANÁLISIS] Quien tenga datos puede llamar de forma anónima al 089.`,
    context: "El crimen ocurrió en la misma semana en que una familia fue asesinada en Mazatlán, caso que llevó al envío de refuerzos federales.",
    whyItMatters: "Es un ataque contra una familia, con un adolescente entre las víctimas, en una ciudad fronteriza con violencia en aumento.",
    consequences: "Podría llevar a pedir más presencia estatal y federal en Tecate.",
    mexicoImpact: "Afecta a Baja California y suma presión al arranque de la estrategia de seguridad de 2027.",
    mapEvent: { lat: 32.5667, lng: -116.6333, kind: "evento", label: "Tecate, Baja California (ubicación aproximada)" },
    sources: [
      src("Infobae — Mujer halló maniatados y asesinados a sus hijos y a su exesposo en pleno Año Nuevo, en Tecate", "https://www.infobae.com/mexico/2027/01/01/mujer-hallo-maniatados-y-asesinados-a-sus-hijos-y-a-su-exesposo-en-pleno-ano-nuevo-en-tecate/"),
      src("Radio Fórmula — Crimen cimbra Tecate: madre halla muertos a sus 2 hijos y a su exesposo", "https://www.radioformula.com.mx/bajacalifornia/crimen-cimbra-tecate-madre-halla-muertos-a-sus-2-hijos-y-a-su-exesposo-previo-a-ano-nuevo-20261231-0079.html"),
      src("Semanario ZETA — Ejecutan a padre y sus dos hijos en Tecate", "https://zetatijuana.com/2026/12/ejecutan-a-padre-y-sus-dos-hijos-en-tecate/"),
      src("En Línea BC — Madre encuentra asesinados a sus dos hijos y a su exesposo; Tecate duplica homicidios en 2026", "https://www.enlineabc.com.mx/tecate/2026/12/31/madre-encuentra-asesinados-a-sus-dos-hijos-y-a-su-exesposo-tecate-duplica-homicidios-en-2026/"),
      src("La Jornada Baja California — Tecate registra aumento del 100% en homicidios, reconoce alcalde", "https://jornadabc.com.mx/bajacalifornia/tecate-registra-aumento-del-100-en-homicidios-reconoce-alcalde/"),
      src("Uniradio Informa — Homicidios en Tecate aumentan 100% durante el primer semestre de 2026", "https://www.uniradioinforma.com/policiaca/homicidios-tecate-aumentan-100-durante-primer-semestre-2026-n893631"),
      src("La Región Tula — Mujer halló asesinados a sus hijos y a su exesposo en Tecate", "https://laregiontula.com.mx/nacional/mujer-hallo-maniatados-y-asesinados-a-sus-hijos-y-a-su-exesposo-en-pleno-ano-nuevo-en-tecate/"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2027-01-01T19:55:00Z", slug: "california-tormenta-ano-nuevo-2027-desfile-rosas-rose-bowl-aplazados-inundaciones-tornado-los-angeles", kind: "noticia", featured: true,
    title: "Una tormenta inunda el sur de California y aplaza por primera vez por clima el Desfile de las Rosas",
    subtitle: "Unos 18,000 hogares y negocios seguían sin luz. El mismo temporal alcanza a Baja California, donde Tijuana esperaba lo más fuerte este viernes.",
    category: "estados-unidos-canada", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "MEX"], tags: ["California", "Los Ángeles", "tormenta", "Rose Parade", "Rose Bowl", "río atmosférico", "Tijuana", "Baja California"],
    summary: [
      "El desfile pasó al sábado 2 de enero; el Rose Bowl también se aplazó.",
      "Hubo inundaciones, deslaves, evacuaciones y al menos un tornado confirmado.",
      "En las fuentes consultadas no hay reportes de muertes.",
    ],
    body: `[HECHO] Una fuerte tormenta golpea el sur de California desde la víspera de Año Nuevo, con inundaciones, caminos cerrados y cortes de luz, según CNN, KTLA y The Washington Times.

[HECHO] El Desfile de las Rosas de Pasadena, que se celebra cada 1 de enero, se aplazó al sábado 2. Es la primera vez que se pospone por el clima, según The Hollywood Reporter y Fox Weather.

[HECHO] También se movió al sábado el Rose Bowl, el partido de futbol americano universitario que acompaña al desfile, según CNN y Time News. Los primeros reportes decían que se jugaría el viernes.

## Los daños hasta ahora

[HECHO] Unos 18,000 hogares y negocios permanecían sin electricidad, según The Washington Times y Local 10, con información de autoridades de Los Ángeles.

[HECHO] Un tornado tocó tierra en Altadena el jueves y después se confirmó otro en la región, según CNN y KTLA.

[HECHO] Hay órdenes y avisos de evacuación, sobre todo en zonas que se quemaron en incendios recientes, según NBC Los Angeles y Yahoo.

[EN DESARROLLO] Los reportes difieren sobre los rescates: CNN habla de personas sacadas del agua, mientras el jefe de bomberos de Los Ángeles dijo que no había rescates confirmados en ríos.

## Por qué es tan peligroso donde hubo fuego

[ANÁLISIS] Sin plantas que sujeten la tierra, el suelo quemado casi no absorbe agua. Una lluvia intensa arrastra lodo, piedras y ramas en minutos. Por eso se evacúa incluso cuando la casa no está junto a un río.

## Del otro lado de la frontera

[HECHO] Baja California también está en alerta. En Tijuana se esperaba el pico entre las 11:00 y las 19:00 de este viernes, según El Imparcial y N+.

[HECHO] El estado habilitó refugios temporales y pidió evitar traslados, según Debate y Radio Fórmula. Al cierre de esta nota no encontramos un balance oficial de daños del día.

## Qué hacer si va a cruzar

[ANÁLISIS] Si piensa viajar entre Tijuana, San Diego y Los Ángeles, conviene esperar. Consulte el estado de carreteras y vuelos antes de salir y no cruce calles inundadas: poca agua en movimiento basta para arrastrar un auto.

## Qué sigue

[HECHO] Para el sábado 2 se pronostica menos lluvia en Tijuana, según N+ y El Imparcial.

[ANÁLISIS] El riesgo de deslaves no termina al parar la lluvia, porque las laderas siguen cargadas de agua. El desfile del sábado dependerá de que las calles estén en condiciones.`,
    context: "Un río atmosférico es una franja de humedad que llega del Pacífico. California y Baja California ya habían tenido tormentas fuertes en diciembre.",
    whyItMatters: "Afecta a una de las regiones más pobladas de Estados Unidos, donde viven millones de personas de origen mexicano.",
    consequences: "Podría haber más deslaves, retrasos en vuelos y carreteras, y costos altos de limpieza.",
    mexicoImpact: "El mismo sistema cae sobre Baja California y complica los cruces fronterizos del regreso de vacaciones.",
    mapEvent: { lat: 34.1478, lng: -118.1445, kind: "evento", label: "Pasadena, California" },
    sources: [
      src("CNN — Live updates: Life-threatening flooding rain spreading across Southern California", "https://www.cnn.com/weather/live-news/california-storms-rain-snow-el-nino"),
      src("KTLA — Live updates: Southern California storm spawns another tornado, leaves thousands without power", "https://ktla.com/news/california/live-updates-new-years-day-storm/"),
      src("The Washington Times — New Year's storm batters California with more drenching rains", "https://www.washingtontimes.com/news/2027/jan/1/new-years-storm-battering-california-drenching-rains-blizzard/"),
      src("Local 10 — New Year's storm batters California with more drenching rains and a blizzard", "https://www.local10.com/news/2027/01/01/new-years-storm-batters-california-with-more-drenching-rains-and-a-blizzard-in-the-mountains/"),
      src("The Hollywood Reporter — 2027 Rose Parade Postponed for First Time Amid Strong Storms", "https://www.hollywoodreporter.com/tv/tv-news/2027-rose-parade-postponed-first-time-storms-california-1236787672/"),
      src("Fox Weather — 2027 Rose Parade postponed due to weather for first time", "https://www.foxweather.com/weather-news/rose-parade-postponed-dangeorus-atmopsheric-river-targets-iconic-college-football-game"),
      src("Time News — California Storm Triggers Rare High-Risk Flood Forecast, Postpones Rose Bowl", "https://time.news/california-storm-triggers-rare-high-risk-flood-forecast-postpones-rose/"),
      src("NBC Los Angeles — Powerful storm brings flood risk to LA on New Year's Eve", "https://www.nbclosangeles.com/weather-news/california-storms-flooding-forecast-new-years-live-updates/3987225/"),
      src("Yahoo — Storm headed to Southern California, evacuation warnings in place", "https://www.yahoo.com/news/articles/storm-headed-southern-california-celebrations-040507518.html"),
      src("El Imparcial — Lluvias, tormentas eléctricas y fuertes vientos marcarán el inicio de año en Tijuana", "https://www.elimparcial.com/tij/tijuana/2027/01/01/lluvias-tormentas-electricas-y-fuertes-vientos-marcaran-el-inicio-de-ano-en-tijuana/"),
      src("N+ — Tormenta invernal en Tijuana: pronóstico del tiempo hoy 1 de enero", "https://www.nmas.com.mx/baja-california/clima/pronostico-del-tiempo/tormenta-invernal-tijuana-pronostico-tiempo-hoy-1-enero-2027-presencia-fenomeno-el-nino/"),
      src("Debate — Baja California pide evitar traslados por Año Nuevo y habilita refugios", "https://www.debate.com.mx/bajacalifornia/baja-california-pide-evitar-traslados-por-ano-nuevo-y-habilita-refugios-ante-intensas-lluvias-20261231-0167.html"),
      src("Radio Fórmula — Baja California, en alerta por lluvias fuertes; Tijuana habilita refugios", "https://www.radioformula.com.mx/bajacalifornia/baja-california-en-alerta-por-lluvias-fuertes-para-ano-nuevo-tijuana-habilita-refugios-20261231-0071.html"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
  {
    at: "2027-01-01T19:55:00Z", slug: "eu-arancel-50-por-ciento-gabinetes-cocina-tocadores-30-muebles-tapizados-1-enero-2027-mexico-t-mec", kind: "noticia", featured: true,
    title: "Estados Unidos sube a 50% el arancel a gabinetes de cocina y a 30% el de muebles tapizados; el T-MEC no exenta a México",
    subtitle: "El aumento estaba programado para el 1 de enero tras un aplazamiento de un año. Los constructores pidieron otra prórroga y no consta que la obtuvieran.",
    category: "comercio", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "MEX"], tags: ["aranceles", "Sección 232", "muebles", "gabinetes de cocina", "T-MEC", "Trump", "exportaciones", "madera"],
    summary: [
      "Gabinetes y tocadores de baño pasan de 25% a 50%.",
      "Los muebles de madera tapizados pasan de 25% a 30%.",
      "Reino Unido, Japón y la Unión Europea pagan menos por sus acuerdos.",
    ],
    body: `[HECHO] El arancel de Estados Unidos a los gabinetes de cocina y tocadores de baño importados sube de 25% a 50% a partir del 1 de enero de 2027. El de ciertos muebles de madera tapizados pasa de 25% a 30%, según Fordaq, ALS International y CargoTrans.

[HECHO] El aumento debía empezar el 1 de enero de 2026, pero Donald Trump lo aplazó un año, según El Imparcial y Barnes Richardson.

## ¿Seguro que ya entró?

[HECHO] Fordaq, publicación especializada en madera, no encontró ningún acto oficial que cambiara la fecha hasta el 31 de diciembre. The Company Chronicle y FourWeekMBA también lo dan por vigente.

[EN DESARROLLO] No encontramos todavía un aviso de la aduana estadounidense fechado en enero. Si la Casa Blanca anuncia una nueva pausa, actualizaremos la nota.

## Qué pasa con México

[HECHO] Cumplir las reglas del T-MEC no evita este cobro: la Sección 232 se aplica a los gabinetes y muebles mexicanos, según los análisis de Cargado y TC Wholesale Cabinetry.

[HECHO] Hay tasas menores para países con acuerdo: 10% para Reino Unido y 15% para Japón y la Unión Europea, según CargoTrans y USA Cabinet Express.

[ANÁLISIS] Ahí está el problema para los fabricantes mexicanos. No solo suben sus costos: compiten contra productos europeos o japoneses que pagan bastante menos, pese a que México tiene un tratado de libre comercio con Estados Unidos.

## Un ejemplo

[ANÁLISIS] Un juego de gabinetes con valor de 1,000 dólares en aduana pagaba 250 de arancel. Ahora paga 500. Alguien absorbe esa diferencia: la fábrica, el importador o la familia que remodela su cocina.

## Quién apoya y quién se opone

[HECHO] La asociación de constructores de vivienda, NAHB, y otras organizaciones pidieron aplazar el alza, mientras fabricantes estadounidenses de gabinetes defendieron el aumento, según Top Agent Magazine y Hawa Expo.

## Qué sigue

[ANÁLISIS] Se suma al arancel de 15% al cobre refinado que entró en vigor el mismo día, como informamos. Las dos medidas usan la misma base legal, la seguridad nacional, que queda fuera de las ventajas del T-MEC. Para México, la salida es negociar un trato específico, como hicieron otros países.`,
    context: "Los aranceles de la Sección 232 a la madera y los muebles comenzaron el 14 de octubre de 2025. La ley permite imponerlos por motivos de seguridad nacional.",
    whyItMatters: "Golpea a una industria que da empleo en varios estados y muestra que el T-MEC ya no protege a todos los productos.",
    consequences: "Podrían caer los pedidos a fábricas mexicanas y subir los precios de remodelar o amueblar una casa en Estados Unidos.",
    mexicoImpact: "Los exportadores mexicanos de gabinetes y muebles tapizados pagan la tasa completa, sin descuento por el tratado.",
    sources: [
      src("Fordaq — US Section 232 tariff on kitchen cabinets and vanities set to double to 50% on 1 January", "https://www.fordaq.com/news/US_Section_232_tariff_on_134415.html"),
      src("ALS International — Section 232 Tariffs on Upholstered Furniture, Kitchen Cabinets, and Vanities Rise", "https://www.als-int.com/insights/posts/section-232-furniture-kitchen-cabinets-vanities-tariff-january-2027/"),
      src("CargoTrans — Kitchen Cabinet Tariffs: 25% Now, 50% From Jan 1, 2027", "https://cargotransinc.com/blog/kitchen-cabinet-vanity-tariffs/"),
      src("Barnes Richardson — Upholstered Wooden Products, Kitchen Cabinets, and Vanities Tariff Hike Delayed", "https://www.barnesrichardson.com/upholstered-wooden-products-kitchen-cabinets-and-vanities-tariff-hike-delayed"),
      src("El Imparcial — Trump retrasa por un año aumentos arancelarios sobre importaciones de muebles", "https://www.elimparcial.com/mundo/2026/01/01/donald-trump-retrasa-por-un-ano-aumentos-arancelarios-drasticos-sobre-importaciones-de-muebles/"),
      src("The Company Chronicle — What the Jan. 1 cabinet tariff hike actually means", "https://thecompanychronicle.com/story/what-january-1-cabinet-tariff-hike-means-for-remodeler-furniture-store-builder"),
      src("FourWeekMBA — Kitchen Cabinet Tariff Hits 50%", "https://fourweekmba.com/kitchen-cabinet-tariff-50-percent-sofa-30-percent-2027/"),
      src("Cargado — Mexico-U.S. tariffs and trade rules for cross-border freight", "https://cargado.com/insights/mexico-us-tariffs-trade-rules"),
      src("TC Wholesale Cabinetry — Cabinet Tariffs 2026–2027", "https://tcwholesalecabinetry.com/blog/cabinet-tariffs-2026-2027"),
      src("USA Cabinet Express — Cabinet Tariffs 2027: 50% Rate, Countries And Timeline", "https://usacabinetexpress.com/cabinet-tariffs/"),
      src("Top Agent Magazine — Cabinet Tariffs Could Rise To 50% January 1 As Builders Seek A Delay", "https://topagentmagazine.com/january-2027-cabinet-tariffs-builder-delay-request/"),
      src("Hawa Expo — Kitchen Cabinet Tariff 2027: 50% Rate Splits US Industry", "https://www.hawaexpo.com/kitchen-cabinet-tariff-2027/"),
    ],
    developing: true, authorName: DESK, authorRole: "Comercio",
  },
  {
    at: "2027-01-01T19:55:00Z", slug: "colorado-leyes-inteligencia-artificial-chatbots-menores-decisiones-automatizadas-1-enero-2027", kind: "explicador",
    title: "Colorado estrena dos leyes de inteligencia artificial: avisos en los chatbots y derecho a pedir revisión humana",
    subtitle: "Una protege a menores que conversan con chatbots. La otra regula los sistemas que influyen en empleos, créditos o vivienda.",
    category: "tecnologia", regions: ["estados-unidos-canada"], countries: ["USA"], tags: ["inteligencia artificial", "Colorado", "chatbots", "regulación", "menores", "xAI", "privacidad"],
    summary: [
      "Las dos normas entraron en vigor el 1 de enero de 2027.",
      "Una empresa deberá explicar un rechazo automatizado en un plazo de 30 días.",
      "xAI y el Departamento de Justicia retiraron sus demandas en diciembre.",
    ],
    body: `[HECHO] Dos leyes sobre inteligencia artificial entraron en vigor en Colorado este 1 de enero: la SB 26-189, sobre decisiones automatizadas, y la HB 26-1263, sobre chatbots, según MLQ.ai, AI Brief y DirectEmployers.

## Si una máquina influye en su vida

[HECHO] La primera abarca los sistemas que influyen de forma importante en decisiones sobre empleo, vivienda, créditos, seguros o salud, según JD Supra y Crowell.

[HECHO] Las empresas deben avisar cuando usan esas herramientas. Si el resultado perjudica a la persona, tienen 30 días para explicarle qué papel tuvo el sistema, según JD Supra y Lathrop GPM.

[HECHO] La persona puede corregir datos equivocados y pedir que un ser humano revise el caso, según las mismas fuentes.

[ANÁLISIS] Por ejemplo, si un programa descarta su solicitud de renta por un adeudo que no es suyo, ahora tendría una vía para enterarse, corregirlo y pedir otra revisión.

## Si conversa con un chatbot

[HECHO] La segunda ley obliga a informar que se habla con una inteligencia artificial, a estimar la edad de los usuarios y a dar protección adicional a los menores, según ComplianceBeacon y Hoog Law.

[HECHO] Los operadores necesitan un protocolo para responder a mensajes sobre suicidio o autolesiones, según Regulations.ai y Hoog Law.

[EN DESARROLLO] Las fuentes no coinciden en el monto de las multas, así que no damos una cifra. La aplicación corresponde a la fiscalía general del estado.

## Una ley más suave que la original

[HECHO] La SB 26-189 reemplaza una ley de 2024 que nunca llegó a aplicarse. La nueva versión elimina la obligación de hacer evaluaciones de impacto cada año, según DWT y Holland & Knight.

[HECHO] La empresa xAI demandó contra la ley anterior y el Departamento de Justicia se sumó. Ambos retiraron sus casos en diciembre, sin que un juez decidiera el fondo, según Karmactive y NRB.

## Qué significa

[ANÁLISIS] Estados Unidos no tiene una ley nacional amplia sobre inteligencia artificial, así que los estados avanzan por su cuenta. Para las compañías suele ser más barato adoptar una sola regla en todas partes, por lo que una norma estatal puede terminar cambiando productos que también se usan en México.

## Qué sigue

[ANÁLISIS] Falta ver cómo verificarán la edad sin pedir demasiados datos personales y qué tan activa será la fiscalía. El Congreso, que inicia sesiones en enero, también podría discutir reglas federales.`,
    context: "Colorado aprobó en 2024 una de las primeras leyes estatales amplias sobre inteligencia artificial. Tras presiones de la industria, la reescribió en 2026.",
    whyItMatters: "Da a las personas herramientas concretas frente a decisiones tomadas con ayuda de un algoritmo.",
    consequences: "Otros estados podrían copiar el modelo, y las empresas tecnológicas tendrían que ajustar sus productos.",
    mexicoImpact: "No aplica en México, pero alcanza a mexicanos que viven en Colorado y puede influir en los chatbots que se usan aquí.",
    sources: [
      src("MLQ.ai — Colorado's rewritten AI law and chatbot rules take effect Jan. 1", "https://mlq.ai/news/colorados-rewritten-ai-law-and-chatbot-rules-take-effect-jan-1/"),
      src("AI Brief — Colorado's Rewritten AI Act and New Chatbot Law Take Effect January 1", "https://dailyaibrief.com/news/colorado-ai-act-rewrite-chatbot-law-take-effect-january-1-Z8kTuPRI"),
      src("DirectEmployers — Colorado's AI Hiring and Chatbot Laws Start January 1, 2027", "https://directemployers.org/2026/12/07/colorado-admt-act-ai-hiring-law-2027/"),
      src("JD Supra — Colorado's SB 26-189: Understanding the New Automated Decision-Making Technology Law", "https://www.jdsupra.com/legalnews/colorado-s-sb-26-189-understanding-the-2967744/"),
      src("Crowell — Colorado Hits Reset on AI Regulation", "https://www.crowell.com/en/insights/client-alerts/colorado-hits-reset-on-ai-regulation-sb-26-189-repeals-and-reenacts-the-colorado-ai-act"),
      src("Lathrop GPM — Colorado Enacts New Law Regulating Automated Decision-Making Technology", "https://www.lathropgpm.com/insights/colorado-enacts-new-law-regulating-automated-decision-making-technology/"),
      src("DWT — Colorado AI Act Repealed and Replaced by Narrower Statute", "https://www.dwt.com/blogs/privacy--security-law-blog/2026/05/colorado-ai-act-repeal-new-transparency-law"),
      src("Holland & Knight — Colorado Governor Signs SB 189", "https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189"),
      src("Hoog Law — Colorado Chatbot Safety Act (HB 26-1263) Explained", "https://hooglaw.com/ai-compliance/colorado-chatbot-safety-act-hb-26-1263.html"),
      src("ComplianceBeacon — Colorado Chatbot Law (HB 26-1263)", "https://compliancebeacon.app/learn/colorado-chatbot-safety-act"),
      src("Regulations.ai — Colorado Chatbot Safety Act", "https://regulations.ai/regulations/RAI-US-CO-HB26126-2026"),
      src("Karmactive — Colorado AI Law Case Ends as DOJ and xAI Drop Challenges", "https://www.karmactive.com/colorado-ai-law-case-ends-doj-xai-drop-challenges/"),
      src("NRB — US and xAI drop Colorado AI lawsuit without court ruling", "https://nrb.bg/en/us-and-xai-drop-colorado-ai-lawsuit-without-court-ruling/"),
    ],
    authorName: DESK, authorRole: "Tecnología",
  },
  {
    at: "2027-01-01T19:55:00Z", eventDate: "2026-12-31T01:30:00Z", slug: "china-pmi-manufacturero-diciembre-2026-49-5-tercer-mes-contraccion-pedidos-exportacion", kind: "noticia",
    title: "La industria china cierra 2026 en contracción por tercer mes: produce más, pero recibe menos pedidos",
    subtitle: "El índice oficial subió una décima, a 49.5. Las fábricas grandes crecen y las pequeñas se hunden hasta 47.",
    category: "economia", regions: ["china-asia-pacifico"], countries: ["CHN"], tags: ["China", "PMI", "manufactura", "exportaciones", "economía global", "pedidos"],
    summary: [
      "El PMI manufacturero pasó de 49.4 en noviembre a 49.5 en diciembre.",
      "Los nuevos pedidos bajaron a 49.3; los de exportación, a 48.5.",
      "El sector no manufacturero salió de la contracción y llegó a 50.",
    ],
    body: `[HECHO] El índice oficial de gerentes de compras (PMI) de la industria china subió a 49.5 puntos en diciembre, desde 49.4 en noviembre. Es su tercer mes seguido por debajo de 50, según Business Standard, StockAnalysis y MLQ.ai, con datos de la Oficina Nacional de Estadística difundidos el 31 de diciembre.

[ANÁLISIS] El PMI es una encuesta a empresas. Arriba de 50, la actividad crece respecto al mes anterior; abajo de 50, se contrae. Un 49.5 no es un desplome, pero tampoco una recuperación.

## Fábricas activas, clientes que faltan

[HECHO] La producción subió a 51.2 puntos, mientras que los nuevos pedidos bajaron de 49.4 a 49.3, según ActionForex y Asia Daily.

[HECHO] Los pedidos de exportación retrocedieron a 48.5, según CEO.com.pl y ActionForex.

[ANÁLISIS] Las dos cifras juntas cuentan la historia: las plantas fabrican más de lo que les encargan. Ese excedente suele terminar en bodegas, en rebajas de precio o en mercados extranjeros.

## Grandes contra pequeñas

[HECHO] Las empresas grandes volvieron a crecer, con 50.8 puntos. Las medianas quedaron en 48.1 y las pequeñas en 47, según China Daily y Asia Daily.

[HECHO] La manufactura de alta tecnología marcó 50.4, según CEO.com.pl y VLSI Korea.

[ANÁLISIS] La brecha importa porque las firmas pequeñas dan mucho empleo. Un país puede avanzar en chips y autos eléctricos y, al mismo tiempo, tener talleres que despiden gente.

## Fuera de las fábricas

[HECHO] El índice no manufacturero, que incluye servicios y construcción, subió de 49.7 a 50, y el índice compuesto llegó a 50.4, según Business Standard y China Daily.

## Qué significa para el mundo

[HECHO] Las exportaciones chinas crecieron 30.2% en noviembre, como informamos.

[ANÁLISIS] Con una demanda interna floja, China depende más de vender afuera. Eso alimenta las quejas de otros gobiernos por productos baratos y explica parte de la nueva ola de aranceles.

## Qué sigue

[HECHO] El siguiente dato oficial está previsto para el 31 de enero, según StockAnalysis.

[ANÁLISIS] Enero será difícil de leer por los preparativos del Año Nuevo lunar, que mueven pedidos y cierres de fábricas. La señal más útil será si los pedidos vuelven a superar los 50 puntos.`,
    context: "China cerró 2026 con una economía dividida: exportaciones y tecnología fuertes, consumo e inversión débiles.",
    whyItMatters: "China es la mayor fábrica del mundo. Cuando le faltan pedidos, cambian los precios de metales, energía y mercancías.",
    consequences: "Podría haber más apoyo del gobierno chino y más productos rebajados en mercados extranjeros, con nuevas disputas comerciales.",
    mexicoImpact: "Una China con excedentes compite más con la industria mexicana, y su demanda influye en el precio del cobre y el petróleo.",
    mapEvent: { lat: 39.9042, lng: 116.4074, kind: "evento", label: "Pekín, China" },
    sources: [
      src("Business Standard — China factory activity contracts for third month in December, PMI shows", "https://www.business-standard.com/amp/world-news/china-factory-activity-contracts-for-third-month-in-december-pmi-shows-126123100128_1.html"),
      src("StockAnalysis — China's official manufacturing PMI rises slightly from 49.4 to 49.5 in December", "https://stockanalysis.com/news/china-official-manufacturing-pmi-december-2026/"),
      src("MLQ.ai — China's factory activity contracts for third straight month", "https://mlq.ai/news/chinas-factory-activity-contracts-for-third-straight-month-as-december-pmi-hits-495/"),
      src("China Daily — China's economic activities on way to stabilization", "https://www.chinadaily.com.cn/a/202701/01/WS6b36ec44e4b03ebf851a5837.html"),
      src("ActionForex — China PMI Manufacturing Edges Up to 49.5, but Weakening Demand Clouds Stabilization", "https://www.actionforex.com/live-comments/665475-china-pmi-manufacturing-edges-up-to-49-5-but-weakening-demand-clouds-stabilization/"),
      src("Asia Daily — China's Manufacturing PMI Edges Up to 49.5, While New Orders and Small Firms Weaken", "https://asiadaily.org/news/24561/"),
      src("CEO.com.pl — China's manufacturing PMI stays below 50 as new orders weaken", "https://ceo.com.pl/en/china-manufacturing-pmi-december-2026-new-orders-10068/"),
      src("VLSI Korea — China High-Tech PMI 50.4, Factory PMI 49.5", "https://www.vlsi.kr/en/china-pmi-dec26-mb-en/"),
    ],
    authorName: DESK, authorRole: "Economía",
  },
  {
    at: "2027-01-01T19:55:00Z", eventDate: "2027-01-01T16:30:00Z", slug: "explosion-camion-manhattan-east-village-ano-nuevo-2027-heridos-estufa-investigacion-accidente", kind: "breve",
    title: "Explota un camión de carga en Manhattan y deja varios heridos; la policía lo investiga como accidente",
    subtitle: "Ocurrió en el East Village la mañana de Año Nuevo. La hipótesis inicial apunta a una estufa portátil dentro del vehículo.",
    category: "estados-unidos-canada", regions: ["estados-unidos-canada"], countries: ["USA"], tags: ["Nueva York", "Manhattan", "East Village", "explosión", "NYPD", "FDNY"],
    summary: [
      "Dos de los heridos están graves.",
      "El número total varía entre cinco y ocho, según el medio.",
      "La causa no está confirmada.",
    ],
    body: `[HECHO] Un camión de carga estacionado explotó poco después de las 11:30 de la mañana de este viernes 1 de enero en la calle 10 Este, en el East Village de Manhattan, Nueva York, según ABC News y ABC7.

[HECHO] Dos de los heridos están en condición grave, según ABC News, ABC7 y Yahoo.

[EN DESARROLLO] El total no coincide: ABC News, que cita a la policía, habla de cinco lesionados; Yahoo, de siete, y ABC7, de ocho. Los primeros reportes mencionaban a tres personas hospitalizadas.

## Qué pudo pasar

[HECHO] La policía investiga el caso como un accidente, según ABC News y El Diario NY.

[EN DESARROLLO] La primera hipótesis es que alguien cocinaba dentro del camión con una estufa portátil, según ABC7 y NBC News. Se analiza si el dueño vivía en el vehículo. Las autoridades no lo han confirmado de manera definitiva.

## Los daños

[HECHO] La explosión destruyó el camión, lanzó restos por la calle y rompió ventanas de edificios cercanos, según Fox Baltimore y Yahoo. Inspectores revisan si las construcciones son seguras.

## Qué significa

[ANÁLISIS] Un estallido en Manhattan en pleno feriado despierta de inmediato el temor a un ataque. Con lo que se sabe hasta ahora, nada apunta a eso. Conviene desconfiar de versiones en redes que lo afirmen sin pruebas.

[ANÁLISIS] También recuerda un riesgo cotidiano: el gas se acumula rápido en un espacio cerrado. Nunca use estufas ni calentadores de gas dentro de un vehículo, una casa de campaña o un cuarto sin ventilación.

## Qué sigue

[ANÁLISIS] Falta el dictamen de los bomberos sobre la causa y un número definitivo de heridos.`,
    context: "El East Village es un barrio residencial denso del sur de Manhattan. En 2015 sufrió una explosión de gas que derrumbó edificios.",
    whyItMatters: "Ocurrió en una calle habitada y en un día con fuerte vigilancia en la ciudad.",
    consequences: "Podría haber desalojos temporales si los edificios cercanos resultaron dañados.",
    mexicoImpact: "Sin efecto directo. Las fuentes consultadas no reportan mexicanos entre los heridos.",
    mapEvent: { lat: 40.7290, lng: -73.9850, kind: "evento", label: "East Village, Manhattan (ubicación aproximada)" },
    sources: [
      src("ABC News — 5 injured after box truck explodes in New York City's East Village: Police", "https://abcnews.com/US/5-injured-after-box-truck-explodes-new-york/story?id=139299385"),
      src("ABC7 New York — East Village box truck explosion injures 8 on East 10th Street", "https://abc7ny.com/post/east-village-box-truck-explosion-injures-4-10th-street/20218496/"),
      src("NBC News — Three hospitalized after truck explodes in New York City, sources say", "https://www.nbcnews.com/news/us-news/three-hospitalized-truck-explodes-new-york-city-rcna617370"),
      src("Yahoo — NYC Truck Explosion Leaves 7 Injured, 2 Seriously", "https://www.yahoo.com/news/us/articles/nyc-truck-explosion-leaves-7-183331154.html"),
      src("Fox Baltimore — 7 injured after box truck explodes in Manhattan", "https://foxbaltimore.com/news/local/box-truck-explosion-debris-new-york-manhattan-cooking"),
      src("El Diario NY — Explosión de camión en Manhattan deja varios heridos durante el Año Nuevo", "https://eldiariony.com/2027/01/01/explosion-de-camion-en-manhattan-deja-varios-heridos-durante-el-ano-nuevo/"),
    ],
    developing: true, authorName: DESK, authorRole: "Internacional",
  },
];

export default day;
