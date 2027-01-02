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
    at: "2027-01-01T12:55:00Z", eventDate: "2026-12-31T23:30:00Z", updatedAt: "2027-01-02T01:56:00Z", slug: "trump-nada-inminente-iran-se-porta-mal-buque-tanque-sohar-oman-proyectil-1-enero-2027", kind: "noticia", featured: true,
    title: "Trump dice que no hay «nada inminente» contra Irán, aunque «se está portando mal»; un proyectil golpea un buque tanque frente a Omán",
    subtitle: "El presidente habló antes de su fiesta de Año Nuevo en Mar-a-Lago. Esa misma tarde, hora de Washington, un barco reportó una explosión cerca de Sohar.",
    category: "medio-oriente", regions: ["medio-oriente", "estados-unidos-canada"], countries: ["USA", "IRN", "OMN"], tags: ["Trump", "Irán", "Ormuz", "Sohar", "Omán", "UKMTO", "buque tanque", "petróleo"],
    summary: [
      "Trump no descartó nuevos ataques ni dio fechas.",
      "El buque tanque estaba a unas 9 millas náuticas al norte de Sohar.",
      "Tres tripulantes están desaparecidos, dos de ellos de la India; nadie ha sido señalado oficialmente.",
    ],
    body: `[HECHO] Actualización de la noche del 1 de enero: Estados Unidos e Israel lanzaron el viernes una ofensiva a gran escala contra Irán, y Trump la confirmó, según The Washington Post y Proceso. Lo que sigue se escribió antes de los ataques. Publicamos la información nueva en una nota aparte.

[DECLARACIÓN: Donald Trump] «Nada inminente, pero Irán se está portando mal», respondió el presidente estadounidense cuando le preguntaron si habrá más ataques, según The Hill, The National y Asharq Al-Awsat. Habló con reporteros la noche del 31 de diciembre, antes de su fiesta en Mar-a-Lago, Florida.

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

[EN DESARROLLO] Cinco cancilleres de la región planean viajar a Teherán el domingo 3 de enero, según Axios e Iran International. El viaje aún no ocurre y la ofensiva lo deja en duda.

[ANÁLISIS] Con los mercados cerrados por el feriado, la primera reacción amplia del petróleo se verá cuando se normalicen las operaciones.`,
    context: "Estados Unidos mantiene un bloqueo naval contra Irán. En diciembre se multiplicaron los ataques a barcos en Ormuz y sus alrededores.",
    whyItMatters: "Una frase de Trump y un proyectil en el mar pueden mover el precio del petróleo en cuestión de minutos.",
    consequences: "Si siguen los ataques a buques, crecerá la presión sobre Trump para responder y será más difícil la mediación regional.",
    mexicoImpact: "México importa gasolina y diésel. Un petróleo más caro llegaría justo cuando Hacienda retiró el estímulo a las gasolinas.",
    mapEvent: { lat: 24.52, lng: 56.75, kind: "tension", label: "Golfo de Omán, al norte de Sohar (ubicación aproximada)" },
    sources: [
      src("The Washington Post — Live updates: U.S. and Israel hit Iran with fresh strikes", "https://www.washingtonpost.com/national-security/2027/01/01/live-updates-us-israel-hit-iran-with-fresh-strikes/"),
      src("Proceso — Trump confirma nuevos bombardeos de EU e Israel contra Irán", "https://www.proceso.com.mx/internacional/2027/1/1/trump-confirma-nuevos-bombardeos-de-eu-e-israel-contra-iran-386535.html"),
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
    at: "2027-01-01T12:55:00Z", updatedAt: "2027-01-02T12:56:00Z", slug: "tregua-ano-nuevo-ucrania-seis-civiles-muertos-5726-violaciones-rusia-acusa-4000-termina-1-enero-2027", kind: "noticia", featured: true,
    title: "Termina la tregua de Año Nuevo con 16 civiles muertos, según Ucrania, y acusaciones cruzadas",
    subtitle: "Kiev cuenta 5,726 violaciones y Moscú más de 4,000. Aun así, no se han reportado los grandes ataques con misiles de otros días.",
    category: "rusia-ucrania", regions: ["rusia-ucrania", "europa"], countries: ["UKR", "RUS"], tags: ["tregua de Año Nuevo", "Ucrania", "Rusia", "Estado Mayor", "drones", "Navidad ortodoxa", "Zelenski"],
    summary: [
      "El balance de Ucrania subió de seis a 16 civiles muertos.",
      "La pausa terminó el viernes a las 15:01, hora del centro de México.",
      "La siguiente tregua será por la Navidad ortodoxa.",
    ],
    body: `[DECLARACIÓN: gobierno de Ucrania] Actualización del 2 de enero: el balance final de Kiev es de 16 civiles muertos y 9,775 violaciones rusas, según The Journal y News.az. Las cifras de abajo son del corte del viernes por la mañana.

[HECHO] Actualización de la noche del 1 de enero: la tregua terminó el viernes, con miles de violaciones denunciadas por cada lado, según Infobae, RT y El Colombiano, que publica a AFP. Rusia fijó su cuenta en 4,007.

[DECLARACIÓN: Estado Mayor de Ucrania] Seis civiles murieron y 15 resultaron heridos por ataques rusos desde que comenzó la tregua de Año Nuevo, según Interfax-Ukraine, CBS News y LBC. El corte llega a las 8:00 de la mañana del viernes, hora local.

## Dos cuentas enfrentadas

[DECLARACIÓN: Estado Mayor de Ucrania] Kiev registra 5,726 violaciones rusas: 4,681 ataques con drones, 990 bombardeos y 55 asaltos, según Interfax-Ukraine y Kyiv Post.

[DECLARACIÓN: Ministerio de Defensa de Rusia] Moscú acusa a Ucrania de haber roto la pausa más de 4,000 veces, según CBS News y Archyde. El jueves hablaba de 420.

[ANÁLISIS] Nadie independiente ha verificado esos números. Cada parte decide qué cuenta como violación, así que comparar los totales no dice quién incumple más.

## Lo que sí cambió

[HECHO] Con todo, la intensidad bajó. CNN describió la tregua como respetada en gran medida, y Kyiv Post reportó que Rusia detuvo los ataques con misiles.

[HECHO] Un día antes de la pausa, Rusia había lanzado 55 misiles y 350 drones, como informamos.

[DECLARACIÓN: Volodímir Zelenski] El presidente pidió a los ucranianos «sentir el silencio» durante la pausa, según CNN y sus medios asociados.

[ANÁLISIS] Las dos cosas pueden ser ciertas. Las ciudades alejadas del frente duermen mejor, mientras la gente que vive cerca de la línea de combate sigue bajo los drones.

## Cuándo terminó

[HECHO] La tregua de 48 horas acabó el viernes a las 23:01 de Kiev, según UNN y RT. Eran las 15:01 en el centro de México.

[HECHO] Es la segunda de tres pausas acordadas con mediación de Estados Unidos. La última está prevista para la Navidad ortodoxa, que se celebra el 7 de enero, según TRT World y UNN.

## Qué significa

[ANÁLISIS] El acuerdo demostró que Moscú puede frenar los misiles cuando quiere. También mostró su límite: sin observadores en el terreno, el frente nunca se calló del todo.

## Qué sigue

[HECHO] Rusia reanudó los ataques la misma noche, con 107 drones y misiles aire-superficie, según Ukrainska Pravda y LB.ua.

[ANÁLISIS] Ese regreso inmediato hace difícil presentar estas pausas como un paso hacia un alto el fuego duradero.`,
    context: "La primera tregua fue por Navidad, del 24 al 26 de diciembre. Trump las negoció con Putin y Zelenski aceptó cumplirlas de forma recíproca.",
    whyItMatters: "Es la medida más concreta de si las dos partes pueden cumplir un acuerdo limitado antes de hablar de uno mayor.",
    consequences: "Un regreso inmediato de los ataques complicaría la pausa del 6 al 8 de enero y las conversaciones previstas para este mes.",
    mexicoImpact: "Sin efecto directo. Una reducción real de la guerra aliviaría los precios de energía, granos y fertilizantes que México importa.",
    mapEvent: { lat: 50.4501, lng: 30.5234, kind: "conflicto", label: "Kiev, Ucrania" },
    sources: [
      src("The Journal — Fragile New Year truce between Ukraine and Russia comes to an end", "https://thejournal.ie/new-year-truce-ukraine-russia-ends-strikes-kyiv-7272626-Jan2027"),
      src("News.az — Ukraine says it neutralized 92 Russian drones in overnight attack", "https://news.az/news/ukraine-says-it-neutralized-92-russian-drones-in-overnight-attack"),
      src("Ukrainska Pravda — Ukraine's air defences intercept 92 Russian drones in overnight attack", "https://www.pravda.com.ua/eng/news/2027/01/02/8070418/"),
      src("LB.ua — Russia Attacks Ukraine Overnight With 107 Drones and Kh-59/69 Missiles", "https://en.lb.ua/news/2027/01/02/57232_russia_attacks_ukraine_overnight.html"),
      src("Infobae — Terminó la tregua de Año Nuevo entre Rusia y Ucrania entre denuncias cruzadas de miles de violaciones", "https://www.infobae.com/america/mundo/2027/01/01/termino-la-tregua-de-ano-nuevo-entre-rusia-y-ucrania-entre-denuncias-cruzadas-de-miles-de-violaciones/"),
      src("AFP (vía El Colombiano) — Termina la frágil tregua de Año Nuevo entre Rusia y Ucrania", "https://www.elcolombiano.com/internacional/tregua-rusia-ucrania-final-2026-MF45402394"),
      src("RT (medio estatal ruso) — Concluye la tregua por el Año Nuevo entre Rusia y Ucrania", "https://actualidad-rt.com/actualidad/645796-terminar-tregua-rusia-ucrania-ano-nuevo"),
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
    developing: false, authorName: DESK, authorRole: "Internacional",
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
    at: "2027-01-01T19:55:00Z", eventDate: "2027-01-01T16:00:00Z", updatedAt: "2027-01-02T12:56:00Z", slug: "contingencia-ambiental-regional-noreste-valle-de-mexico-pm10-pirotecnia-hoy-no-circula-1-enero-2027", kind: "noticia", featured: true,
    title: "Primera contingencia ambiental de 2027: la pirotecnia dispara las partículas en el noreste del Valle de México",
    subtitle: "Abarcó Gustavo A. Madero y 27 municipios mexiquenses. Se levantó el viernes a las 20:00 y el sábado aplica el Hoy No Circula normal.",
    category: "mexico", regions: ["mexico"], countries: ["MEX"], tags: ["contingencia ambiental", "CAMe", "PM10", "Hoy No Circula", "Edomex", "CDMX", "pirotecnia", "Año Nuevo"],
    summary: [
      "La estación de Coacalco midió 220.7 microgramos de PM10 por metro cúbico.",
      "Es una contingencia regional, no para toda la zona metropolitana.",
      "La contingencia se levantó el viernes a las 20:00 horas.",
    ],
    body: `[HECHO] Actualización del 2 de enero: la CAMe levantó la contingencia el viernes a las 20:00 horas, al bajar los niveles de partículas, según El Universal, Expansión Política y Publimetro. Este sábado aplica el Hoy No Circula normal, no el doble.

[HECHO] La Comisión Ambiental de la Megalópolis (CAMe) activó este viernes 1 de enero la Fase 1 de contingencia ambiental regional por partículas PM10 en el noreste del Valle de México, según La Silla Rota, Infobae y Enfoque Noticias.

[HECHO] Abarca la alcaldía Gustavo A. Madero y 27 municipios del Estado de México, según DigitalMex y El Congresista. Entre ellos están Ecatepec, Coacalco, Nezahualcóyotl, Tecámac y Texcoco.

## Qué la provocó

[HECHO] La estación Villa de las Flores, en Coacalco, registró 220.7 microgramos por metro cúbico, arriba del límite de 214 que activa la medida, de acuerdo con los reportes que citan a la CAMe.

[HECHO] La autoridad lo atribuye a la pirotecnia, las fogatas y las chimeneas de Año Nuevo, además de una atmósfera con poco viento que no dejó salir el humo, según La Silla Rota e Infobae.

## ¿Puedo usar el coche?

[HECHO] La declaratoria no agrega restricciones para vehículos particulares, según Aristegui Noticias y Meganoticias. Tampoco activa el Doble Hoy No Circula.

[HECHO] El viernes, algunos medios anunciaron un doble Hoy No Circula para el sábado. Quedó sin efecto al levantarse la contingencia. Los vehículos sujetos al programa sabatino sí deben respetar las restricciones habituales de su holograma.

## Qué sí cambia

[HECHO] Hay medidas para obras de construcción, negocios que queman leña o carbón sin control de emisiones e industrias, según los reportes de Meganoticias y Enfoque Noticias.

[HECHO] La recomendación es evitar actividades al aire libre y mantener cerradas puertas y ventanas, según los mismos medios.

## Por qué preocupan las PM10

[ANÁLISIS] Son partículas más delgadas que un cabello. Se respiran sin notarlo y pueden irritar las vías respiratorias. Niños, personas mayores y quienes tienen asma o enfermedades del corazón son los más vulnerables.

[ANÁLISIS] A diferencia del ozono, que se forma con el sol de primavera, las partículas suben en invierno: el aire frío queda atrapado cerca del suelo como si tuviera una tapa.

## Qué sigue

[HECHO] La CAMe anunció una nueva evaluación a las 15:00 horas de este viernes, o antes si hacía falta, según La Silla Rota e Infobae. La suspensión llegó a las 20:00.

[ANÁLISIS] El riesgo no desaparece: con frío y poco viento, las partículas pueden volver a acumularse en enero.`,
    context: "Las contingencias por partículas son frecuentes en Navidad y Año Nuevo, cuando coinciden cohetes, fogatas y frío. El protocolo permite activarlas solo en la zona afectada.",
    whyItMatters: "Millones de personas viven en la zona incluida, y muchas pasarán el feriado en la calle o en convivencias al aire libre.",
    consequences: "La contingencia duró menos de un día, pero reabre el debate sobre la venta de pirotecnia.",
    mexicoImpact: "Afecta directamente al norte de la capital y al oriente y norte del Estado de México.",
    mapEvent: { lat: 19.6330, lng: -99.0950, kind: "evento", label: "Coacalco, Estado de México (ubicación aproximada)" },
    sources: [
      src("El Universal — Suspenden contingencia ambiental en el Valle de México; Hoy No Circula opera de manera normal", "https://www.eluniversal.com.mx/metropoli/suspenden-contingencia-ambiental-en-el-valle-de-mexico-hoy-no-circula-opera-de-manera-normal/"),
      src("Expansión Política — CAMe suspende contingencia ambiental en CDMX y Edomex", "https://politica.expansion.mx/cdmx/2027/01/01/%20suspenden-contingencia-ambiental-hoy-no-circula-2-enero-2027"),
      src("Publimetro — Suspenden la contingencia ambiental en CDMX y Edomex", "https://www.publimetro.com.mx/noticias/2027/01/02/que-pasa-con-el-hoy-no-circula-suspenden-la-contingencia-ambiental-en-cdmx-y-edomex/"),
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
    developing: false, authorName: DESK, authorRole: "México",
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
  {
    at: "2027-01-02T01:56:00Z", eventDate: "2027-01-01T22:45:00Z", updatedAt: "2027-01-02T12:56:00Z", slug: "eu-israel-reanudan-guerra-iran-trump-operacion-true-alliance-jamenei-mashhad-1-enero-2027", kind: "noticia", featured: true,
    title: "Estados Unidos e Israel reanudan la guerra contra Irán con una ofensiva a gran escala",
    subtitle: "Trump confirmó los ataques un día después de decir que no había «nada inminente». Israel habría intentado matar al líder supremo, Mojtaba Jamenei; se desconoce su estado.",
    category: "medio-oriente", regions: ["medio-oriente", "estados-unidos-canada"], countries: ["USA", "IRN", "ISR"], tags: ["Irán", "Trump", "Israel", "CENTCOM", "Mojtaba Jamenei", "Guardia Revolucionaria", "Teherán", "Mashhad"],
    summary: [
      "El Comando Central habla de «operaciones de combate mayores» que siguen en curso.",
      "Se reportan explosiones en Teherán, Mashhad, Isfahán y otras ciudades.",
      "Irán reporta 97 muertos y 389 heridos; no hay un balance independiente.",
    ],
    body: `[HECHO] Estados Unidos e Israel lanzaron el viernes 1 de enero una nueva ofensiva conjunta contra Irán, según The Washington Post, CNN y Proceso. Ya era la madrugada del sábado en Teherán. Los ataques terminan con una pausa de meses en la guerra que empezó en febrero de 2026.

[DECLARACIÓN: Donald Trump] El presidente escribió en su red social que Estados Unidos atacó a Irán con misiles, aviones y drones. Llamó a la Guardia Revolucionaria un «cáncer» que debe ser erradicado, según Jewish Insider y ANI.

[DECLARACIÓN: Comando Central de EE. UU.] El mando militar anunció el inicio de «operaciones de combate mayores» contra la Guardia Revolucionaria y dijo que continúan, según Middle East Eye y ABC News.

## Qué atacaron

[DECLARACIÓN: ejército de Israel] La primera oleada apuntó a mandos militares, sitios de lanzamiento de misiles y defensas aéreas en el centro y el oeste del país, según The Washington Post y The Defense Post. Israel llama a la campaña «True Alliance» (Alianza Verdadera).

[HECHO] Funcionarios estadounidenses agregaron a la lista instalaciones nucleares, depósitos de drones y misiles, y sitios donde sospechan que se desarrollan armas químicas, según CNN y The Washington Post. Son afirmaciones de una de las partes y no han sido verificadas.

[HECHO] Hubo explosiones en Teherán, Mashhad e Isfahán, entre otras ciudades, según CNN Chile, que cita a la televisión estatal iraní, y Proceso.

## El líder supremo

[EN DESARROLLO] Israel intentó matar a Mojtaba Jamenei en Mashhad, según Axios y la agencia AP, que citan a personas con conocimiento de la operación. Medios israelíes lo dan por muerto, con fuentes anónimas, e Irán asegura que está vivo, según The Times of Israel y Haaretz. No hay confirmación oficial.

[HECHO] Jamenei asumió el cargo después de que su padre, Alí Jamenei, murió en un bombardeo el primer día de la guerra, hace diez meses.

## Las víctimas

[DECLARACIÓN: Ministerio de Salud de Irán] Actualización del 2 de enero: hay al menos 97 muertos y 389 heridos en el país, según CNN Chile y The New Arab. El primer reporte, de la agencia Fars, hablaba de dos muertos en Mashhad. La cifra no ha sido verificada de forma independiente.

## De «nada inminente» al ataque

[HECHO] La noche del 31 de diciembre, Trump dijo a la prensa que no había «nada inminente», como informamos. Axios reportó después que ese mismo jueves tomó la decisión de atacar; Fox News y CiberCuba recogieron la versión.

[ANÁLISIS] La frase funcionó como distracción, fuera o no esa la intención. El costo es que la palabra de Washington pesará menos la próxima vez que pida una tregua o una negociación.

[ANÁLISIS] También queda en duda la visita de cinco cancilleres de la región a Teherán, planeada para el domingo.

## Qué sigue

[HECHO] Trump anunció una conferencia de prensa para la mañana del sábado en Mar-a-Lago, según ABC News y The Hill. ABC la ubica a las 9:00 de Washington, las 8:00 en el centro de México.

[EN DESARROLLO] La operación duraría varios días más, según fuentes de CNN. Un funcionario israelí habló de «un periodo largo».`,
    context: "La guerra empezó el 28 de febrero de 2026. Después hubo una tregua frágil, un bloqueo naval estadounidense y ataques repetidos a barcos en el estrecho de Ormuz.",
    whyItMatters: "Es el mayor salto de la guerra en meses y pone en riesgo el paso de petróleo por el golfo Pérsico.",
    consequences: "Irán ya respondió con misiles. El conflicto puede alcanzar a los países árabes del Golfo y empujar el precio de la energía cuando abran los mercados.",
    mexicoImpact: "México importa combustibles, y las gasolinas empezaron el año sin estímulo fiscal.",
    mapEvent: { lat: 35.6892, lng: 51.389, kind: "conflicto", label: "Teherán, Irán" },
    sources: [
      src("The New Arab — Renewed US-Israeli attacks on Iran kill 97, wound over 380", "https://www.newarab.com/news/renewed-us-israeli-attacks-iran-kill-97-wound-over-380"),
      src("CNN Chile — Irán cifra en al menos 97 los muertos tras ofensiva de Estados Unidos e Israel", "https://www.cnnchile.com/mundo/iran-97-muertos-389-heridos-ataques-estados-unidos-israel/"),
      src("The Times of Israel — Khamenei, IRGC chief killed in overnight airstrike, Israeli sources say; Iran said to deny", "https://www.timesofisrael.com/liveblog_entry/khamenei-irgc-chief-killed-in-overnight-airstrike-israeli-sources-say-iran-said-to-deny/"),
      src("Haaretz — Iran Reportedly Says Mojtaba Khamenei Is Alive", "https://www.haaretz.com/israel-news/israel-security/2027-01-02/ty-article/israel-assesses-irans-supreme-leader-mojtaba-khamenei-was-killed-in-strike/000001a2-d5d6-d607-a7ff-ffdfb3940000"),
      src("The Washington Post — Live updates: U.S. and Israel hit Iran with fresh strikes", "https://www.washingtonpost.com/national-security/2027/01/01/live-updates-us-israel-hit-iran-with-fresh-strikes/"),
      src("CNN — US and Israel launch renewed airstrikes against Iran: Live updates", "https://www.cnn.com/2027/01/01/world/live-news/us-iran-strikes"),
      src("Proceso — Trump confirma nuevos bombardeos de EU e Israel contra Irán", "https://www.proceso.com.mx/internacional/2027/1/1/trump-confirma-nuevos-bombardeos-de-eu-e-israel-contra-iran-386535.html"),
      src("Jewish Insider — Trump calls for eradication of IRGC as U.S., Israel launch renewed strikes across Iran", "https://jewishinsider.com/2027/01/trump-calls-for-eradication-of-irgc-as-u-s-israel-launch-renewed-strikes-across-iran/"),
      src("ANI — Trump calls Iran's IRGC «cancer» that must be «eradicated»", "https://www.aninews.in/news/world/us/trump-calls-irans-irgc-cancer-that-must-be-eradicated-as-us-israel-launch-fresh-strikes-in-iran20270102052426/"),
      src("Middle East Eye — Centcom says «major combat operations» against IRGC underway", "https://www.middleeasteye.net/live-blog/live-blog-update/centcom-says-major-combat-operations-against-irgc-underway"),
      src("ABC News — Iran live updates: US strikes Iran in launch of «major combat operations»", "https://abcnews.com/International/live-updates/iran-live-updates-bulk-carrier-hit-projectile-strait/?id=139085063"),
      src("The Defense Post — US, Israel Resume Major Strikes on Iran in Joint Operation «True Alliance»", "https://thedefensepost.com/2027/01/01/us-israel-resume-major-strikes-on-iran-in-joint-operation-true-alliance/"),
      src("AP (vía KOB 4) — US and Israel launch joint campaign against Iran as unpopular war intensifies anew", "https://www.kob.com/news/top-news/israel-targeted-supreme-leader-ayatollah-mojtaba-khamenei-and-other-senior-leaders-in-new-iran-strikes-ap-sources-say/"),
      src("Axios — U.S. and Israel launch major strikes against Iran", "https://axios.com/2027/01/01/us-strikes-iran-major-combat"),
      src("The Jerusalem Post — Joint US-Israel strikes on Iran's Mashhad target Supreme Leader Mojtaba Khamenei", "https://www.jpost.com/middle-east/iran-news/article-920072"),
      src("CNN Chile — Reportan explosiones en al menos 12 ciudades de Irán y dos muertos en Mashhad", "https://www.cnnchile.com/mundo/iran-explosiones-teheran-mashhad-muertos-corte-internet/"),
      src("La Tercera (vía Kiosk News) — Medios iraníes informan de al menos dos muertos y 20 heridos en ataques contra Mashhad", "https://kiosknews.app/article/1feb831676397f59"),
      src("Fox News — US launches new strikes against Iran, escalating pressure on Tehran", "https://foxnews.com/live-news/us-launches-new-strikes-against-iran-escalating-pressure-on-tehran"),
      src("CiberCuba — EE. UU. e Israel reanudan los ataques contra Irán", "https://www.cibercuba.com/noticias/2027-01-02-u1-e199291-s27061-nid349947-eeuu-israel-reanudan-ataques-contra-iran-teheran"),
      src("The Hill — Trump will address US strikes against Iran in morning press conference", "https://thehill.com/homenews/administration/6311263-live-updates-donald-trump-iran-cuba-dc-projects/"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2027-01-02T01:56:00Z", eventDate: "2027-01-02T00:30:00Z", updatedAt: "2027-01-02T12:56:00Z", slug: "iran-responde-misiles-israel-emiratos-explosiones-dubai-ben-gurion-cerrado-espacio-aereo-2-enero-2027", kind: "noticia", featured: true,
    title: "Irán responde con misiles contra Israel; suenan las defensas en Dubái y cierran espacios aéreos",
    subtitle: "Israel suspendió los vuelos de pasajeros y cerró el aeropuerto Ben Gurión. Emiratos Árabes Unidos dice que interceptó amenazas contra su territorio.",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["IRN", "ISR", "ARE"], tags: ["Irán", "Israel", "Dubái", "Emiratos Árabes Unidos", "misiles", "Ben Gurión", "espacio aéreo", "vuelos"],
    summary: [
      "Los primeros reportes en Israel hablan de heridos leves, lastimados al correr a los refugios.",
      "Irán también cerró su espacio aéreo.",
      "La situación del aeropuerto de Dubái no está confirmada.",
    ],
    body: `[HECHO] Actualización de la mañana del 2 de enero: la represalia se extendió al Golfo. Murieron 12 personas en Riad, según Gulf News y Saudi Gazette, y tres en Kuwait, según Xinhua y Times Kuwait.

[HECHO] Irán lanzó misiles balísticos contra Israel horas después del inicio de la ofensiva de Estados Unidos e Israel, según The Times of Israel, JNS y Univision. Se escucharon explosiones en Tel Aviv.

[DECLARACIÓN: Guardia Revolucionaria de Irán] El cuerpo militar afirmó que responde con misiles y drones contra objetivos de los dos países, según The Washington Post y BD24Live.

## Heridos en Israel

[HECHO] Decenas de personas sufrieron lesiones leves al correr hacia los refugios, según The Times of Israel y BD24Live, que citan al servicio de emergencias Magen David Adom.

[EN DESARROLLO] El número cambia según la hora del reporte, así que no damos una cifra única. En los primeros balances no aparecían heridos por impacto directo.

## Alarma en Dubái

[DECLARACIÓN: Ministerio de Defensa de Emiratos Árabes Unidos] El gobierno informó que detectó una amenaza contra el país y que los estruendos se debían a sus defensas aéreas, según The Washington Post y Clash Report. El Folio y La Nación también reportaron la alerta.

[ANÁLISIS] Una interceptación no significa que un misil haya caído en la ciudad. Hasta ahora no encontramos confirmación de daños ni de víctimas en Dubái.

## Los vuelos

[HECHO] Israel cerró el aeropuerto Ben Gurión hasta nuevo aviso y suspendió los vuelos de pasajeros, según Ynet, Univision y Nacionale.

[HECHO] Irán también cerró su espacio aéreo, según The Contrail y Deep Arrival.

[EN DESARROLLO] Sobre Dubái hay versiones opuestas. Un sitio especializado reportó desvíos y cierre del espacio aéreo emiratí; Clash Report no halló ningún aviso oficial del aeropuerto ni de la aerolínea Emirates.

[ANÁLISIS] Si tiene un viaje con escala en Dubái, Abu Dabi o Doha, confirme con su aerolínea antes de salir. Una escala en el Golfo puede retrasarse aunque el aeropuerto siga abierto, porque los aviones deben rodear Irán.

## Qué significa

[ANÁLISIS] Irán ya atacó a países del Golfo durante los primeros meses de la guerra. Volver a hacerlo presiona a gobiernos que no lanzaron esta ofensiva y que pedían negociar. También acerca el conflicto a instalaciones de petróleo y gas.

[DECLARACIÓN: Donald Trump] El presidente advirtió que un ataque iraní contra la energía de la región tendría como respuesta golpes contra la energía y la economía de Irán, según Jewish Insider y ANI.

## Qué sigue

[ANÁLISIS] Las próximas horas dirán si Irán mantiene las oleadas y si apunta a bases estadounidenses o a refinerías. Ese sería el paso que más afectaría a los consumidores fuera de la región.`,
    context: "Entre marzo y abril de 2026, Irán lanzó misiles y drones contra Emiratos Árabes Unidos y otros países del Golfo, en respuesta a la primera campaña de Estados Unidos e Israel.",
    whyItMatters: "Dubái es uno de los grandes centros de conexión aérea del mundo, y el Golfo concentra parte de la producción mundial de petróleo.",
    consequences: "Puede haber cancelaciones en cadena, seguros más caros para barcos y aviones, y nuevas represalias.",
    mexicoImpact: "Los mexicanos con viajes o familiares en la región deben seguir los avisos de la Cancillería y de las embajadas. Un petróleo más caro también encarecería los combustibles importados.",
    mapEvent: { lat: 32.0853, lng: 34.7818, kind: "conflicto", label: "Tel Aviv, Israel" },
    sources: [
      src("Gulf News — Saudi Arabia: 12 killed, 13 injured by Iranian missile debris in Riyadh", "https://gulfnews.com/world/gulf/saudi/saudi-arabia-12-killed-13-injured-by-falling-missile-debris-in-riyadh-1.500803526"),
      src("Saudi Gazette — 12 killed, 13 injured by debris from intercepted Iranian missiles in Riyadh", "https://saudigazette.com.sa/article/667401/saudi-arabia/12-killed-13-injured-by-debris-from-intercepted-iranian-missiles-in-riyadh"),
      src("Xinhua — 3 Egyptians killed, 3 wounded in Iranian attacks on Kuwait: military", "https://english.news.cn/africa/20270102/bd0d4b969a0d4456a64cf6afabd63629/c.html"),
      src("Times Kuwait — Three Egyptian nationals killed, three injured in Iranian attacks on Kuwait", "https://timeskuwait.com/three-egyptian-nationals-killed-three-injured-in-iranian-attacks-on-kuwait/"),
      src("The Times of Israel — US and Israel launch major airstrikes at Iranian leaders; Iran fires ballistic missile salvos at Israel", "https://www.timesofisrael.com/liveblog-january-2-2027/"),
      src("The Times of Israel — Dozens treated for minor injuries amid attacks", "https://www.timesofisrael.com/liveblog_entry/home-front-command-issues-all-clear-after-iranian-missile-volleys-dozens-treated-for-minor-injuries-amid-attacks/"),
      src("JNS — U.S., Israel launch joint offensive; Iran fires missile salvos in retaliation", "https://www.jns.org/u-s-israel-launch-joint-offensive-against-islamic-republic-iran-fires-missile-salvos-in-retaliation"),
      src("Univision — Trump confirma nuevos ataques contra Irán; Israel cierra su espacio aéreo y suspende vuelos", "https://www.univision.com/shows/noticiero-univision/trump-confirma-ataques-de-eeuu-e-israel-contra-iran-y-reaviva-conflicto-en-medio-oriente-video"),
      src("BD24Live — Over 40 injured in Israel while rushing to shelters", "https://www.bd24live.com/over-40-injured-in-israel-while-rushing-to-shelters-amid-fears-of-iranian-attack/"),
      src("The Washington Post — Live updates: U.S. and Israel hit Iran with fresh strikes", "https://www.washingtonpost.com/national-security/2027/01/01/live-updates-us-israel-hit-iran-with-fresh-strikes/"),
      src("Clash Report — Dubai Explosions: UAE Detects Missile Threat, Cites Air Defenses", "https://clashreport.com/world/articles/explosions-heard-in-dubai-as-air-raid-sirens-sound-across-the-city-n758ec0ba29"),
      src("El Folio — Explosiones en Dubái tras el ataque a Irán: alerta aérea", "https://elfolio.es/explosiones-en-dubai-tras-el-ataque-a-iran/"),
      src("La Nación — Ataque de Estados Unidos e Israel a Irán, en vivo", "https://www.lanacion.com.ar/el-mundo/ataque-de-estados-unidos-e-israel-a-iran-en-vivo-reporte-de-explosiones-en-plena-tension-y-las-nid01012027/"),
      src("Ynet — Israel closes airspace and shuts down Ben Gurion Airport following strikes on Iran", "https://www.ynetnews.com/article/s1aeynsfmg"),
      src("Nacionale — Are flights to Israel cancelled after the Iran strikes?", "https://www.nacionale.com/en/articles/are-flights-to-israel-cancelled-iran-strikes-ben-gurion-closed-airspace-dubai-doha"),
      src("The Contrail — Israel, Iran and Iraq Airspace: Flights Suspended Jan. 1", "https://www.thecontrail.org/israel-iran-iraq-airspace-passenger-flights-suspended-jan-2027/"),
      src("Deep Arrival — Iran Airspace Closed January 2: What Dubai and Doha Flyers Need", "https://deeparrival.com/news/iran-airspace-closed-january-2-2027-dubai-doha-flights/"),
      src("The Aviation Hub — Dubai Flights Divert as Crews Told UAE Airspace Is Closed", "https://theaviationhub.co.uk/dubai-abu-dhabi-flights-divert-uae-airspace-closed/"),
      src("Jewish Insider — Trump calls for eradication of IRGC", "https://jewishinsider.com/2027/01/trump-calls-for-eradication-of-irgc-as-u-s-israel-launch-renewed-strikes-across-iran/"),
      src("ANI — Trump calls Iran's IRGC «cancer» that must be «eradicated»", "https://www.aninews.in/news/world/us/trump-calls-irans-irgc-cancer-that-must-be-eradicated-as-us-israel-launch-fresh-strikes-in-iran20270102052426/"),
    ],
    developing: true, authorName: DESK, authorRole: "Medio Oriente",
  },
  {
    at: "2027-01-02T01:56:00Z", slug: "democratas-schumer-jeffries-votacion-poderes-de-guerra-iran-nuevo-congreso-3-enero-thune-respalda", kind: "noticia",
    title: "Los demócratas prometen votar contra la guerra en Irán en cuanto asuman el control del Congreso",
    subtitle: "Schumer y Jeffries toman el mando el domingo. El líder republicano del Senado, John Thune, respalda los ataques.",
    category: "geopolitica", regions: ["estados-unidos-canada", "medio-oriente"], countries: ["USA", "IRN"], tags: ["Congreso de EE. UU.", "poderes de guerra", "Schumer", "Jeffries", "Thune", "Irán", "Cuba"],
    summary: [
      "La Cámara baja prevé votar a principios de la próxima semana.",
      "Habrá dos resoluciones: una sobre Irán y otra sobre Cuba.",
      "Un intento vinculante fracasó en el Senado en julio.",
    ],
    body: `[HECHO] Los líderes demócratas Chuck Schumer y Hakeem Jeffries prometieron actuar para terminar la guerra con Irán, horas después de que Estados Unidos e Israel reanudaron los bombardeos, según The Hill y Axios.

[DECLARACIÓN: Hakeem Jeffries] Calificó la guerra de «imprudente y costosa», según The Hill y The Post Millennial. Dijo que la Cámara de Representantes votará una resolución de poderes de guerra a inicios de la próxima semana.

[DECLARACIÓN: Chuck Schumer] Afirmó que la nueva mayoría del Senado usará las herramientas que le da la Constitución para frenar al presidente, según The Hill y KCRA.

## Qué cambia el domingo

[HECHO] El nuevo Congreso se instala el 3 de enero con mayoría demócrata en las dos cámaras. Jeffries será presidente de la Cámara baja y Schumer, líder de la mayoría en el Senado.

[HECHO] La agenda de la primera semana incluye dos votaciones de este tipo, una sobre Irán y otra sobre Cuba. La de Cuba se prevé para el 5 de enero, como informamos.

## La otra postura

[HECHO] John Thune, líder republicano en el Senado, apoyó la decisión de Trump, según KCRA y The World Signal.

## Por qué no será fácil

[HECHO] El año pasado, las dos cámaras aprobaron en junio una resolución sobre todo simbólica para detener las operaciones en Irán. En julio, el Senado bloqueó una versión vinculante.

[ANÁLISIS] Tener mayoría permite poner el tema a votación, pero no garantiza el resultado final. Trump puede vetar la medida, y superar un veto exige dos tercios de cada cámara. Sin votos republicanos, no alcanza.

[ANÁLISIS] El dinero es la otra vía. El Congreso puede limitar fondos para la guerra, aunque eso abre un debate delicado: pocos legisladores quieren parecer que abandonan a los soldados en plena operación.

## Qué significa

[ANÁLISIS] Trump lanzó la ofensiva dos días antes de perder el control del Capitolio. Con las operaciones en marcha, los demócratas ya no discutirán si se debe empezar, sino cómo parar, y eso es más difícil.

## Qué sigue

[EN DESARROLLO] Los líderes no han precisado si además usarán la ley de gasto. Tampoco hay fecha confirmada para una votación en el Senado.`,
    context: "La Resolución de Poderes de Guerra de 1973 obliga al presidente a informar al Congreso sobre el uso de la fuerza y da a los legisladores un mecanismo para exigir la retirada.",
    whyItMatters: "Será la primera prueba de fuerza entre Trump y el nuevo Congreso, con dos conflictos abiertos a la vez.",
    consequences: "Una votación con apoyo de algunos republicanos aumentaría el costo político de prolongar la guerra, aunque haya veto.",
    mexicoImpact: "Indirecto. La resolución sobre Cuba interesa a México, que pidió evitar nuevas acciones militares en la isla.",
    mapEvent: { lat: 38.8899, lng: -77.0091, kind: "diplomacia", label: "Capitolio, Washington D. C." },
    sources: [
      src("The Hill — Jeffries, Schumer vow to end «reckless» war after renewed Iran strikes", "https://thehill.com/the-120/6312272-schumer-jeffries-slam-iran-strikes/"),
      src("Axios — Democrats, poised for new power, slam fresh Iran strikes", "https://www.axios.com/2027/01/01/trump-iran-strikes-congress-reaction-war-powers"),
      src("KCRA — Incoming congressional leaders respond as U.S. and Israel launch major strikes against Iran", "https://www.kcra.com/article/iran-isreal-congress-responds/74828407"),
      src("The Post Millennial — Jeffries, Schumer vow to end Iran war «early next week»", "https://thepostmillennial.com/news/jeffries-schumer-vow-to-end-iran-war-early-next-week"),
      src("The World Signal — Democrats Pledge to Halt Iran Strikes as New Congress Opens", "https://theworldsignal.com/article/democrats-pledge-to-halt-iran-strikes-as-new-congress-opens"),
      src("CBS News — Democrats want to force Trump to end the Iran war when they take Congress. Can they?", "https://www.cbsnews.com/news/iran-war-democrats-congress-trump/"),
    ],
    developing: true, authorName: DESK, authorRole: "Geopolítica",
  },
  {
    at: "2027-01-02T01:56:00Z", eventDate: "2026-12-31T23:30:00Z", slug: "trump-arancel-35-por-ciento-autos-autopartes-canada-carney-t-mec-mexico-sin-cambio", kind: "noticia", featured: true,
    title: "Trump sube a 35% el arancel a autos y autopartes de Canadá; Carney lo acusa de violar el T-MEC",
    subtitle: "La medida no cambia las tasas para México, pero golpea una industria que cruza las tres fronteras. Aún no tiene fecha exacta de inicio.",
    category: "comercio", regions: ["estados-unidos-canada", "mexico"], countries: ["USA", "CAN", "MEX"], tags: ["aranceles", "Canadá", "Carney", "T-MEC", "autopartes", "industria automotriz", "Trump"],
    summary: [
      "La tasa pasa de 25% a 35%.",
      "Los autos que cumplen el T-MEC pagan solo por el contenido que no es estadounidense.",
      "Canadá advierte que responderá.",
    ],
    body: `[HECHO] Donald Trump firmó el 31 de diciembre una proclamación que eleva de 25% a 35% el arancel a los autos de pasajeros y las autopartes de Canadá, según NPR, CBS News y Yahoo Finanzas.

[HECHO] Hay un alivio para los productos que cumplen las reglas del T-MEC: el cobro se aplica solo sobre el valor del contenido que no es estadounidense, según los mismos reportes.

## Cuándo empieza

[HECHO] La proclamación no da una fecha. El aumento entrará en vigor dentro de la semana siguiente a que el Departamento de Comercio publique el aviso en el Registro Federal, según Fox Business y Empresa Exterior. Hasta la noche del jueves no se había publicado.

## Por qué Canadá

[DECLARACIÓN: gobierno de Estados Unidos] La Casa Blanca presenta el alza como respuesta a los gravámenes canadienses contra la industria automotriz estadounidense, según Fox Business y NBC News.

[HECHO] Trump había amenazado antes con llegar a 50%, así que el aumento final quedó por debajo.

## La respuesta de Ottawa

[DECLARACIÓN: Mark Carney] El primer ministro canadiense dijo que la medida es injustificada y viola las obligaciones de Estados Unidos en el T-MEC, según Diario de Yucatán y Misión Política. Aseguró que no dudará en tomar medidas para proteger a los trabajadores.

## Qué pasa con México

[HECHO] La proclamación se dirige a productos canadienses y no fija tasas nuevas para los vehículos o las piezas hechos en México.

[ANÁLISIS] Eso no lo deja a salvo. Una pieza puede pasar por los tres países antes de llegar a un auto terminado. Si una planta de Ontario reduce turnos, sus proveedores en Coahuila, Guanajuato o Nuevo León pueden perder pedidos.

[ANÁLISIS] También puede haber un beneficio limitado: algunas empresas podrían mover producción a México para evitar la tasa más alta. Esos cambios tardan años, y pocas invertirán mientras no sepan qué tratado tendrán.

## Qué significa

[ANÁLISIS] En una misma semana, Washington anunció o aplicó alzas al cobre refinado, los muebles, los gabinetes y los autos canadienses. El mensaje para México es claro: cumplir el T-MEC reduce el golpe, pero ya no asegura la exención.

## Qué sigue

[ANÁLISIS] Hay que vigilar el aviso en el Registro Federal, la represalia que elija Canadá y la postura del gobierno mexicano. No encontramos todavía un pronunciamiento de la Secretaría de Economía.`,
    context: "Estados Unidos cobra aranceles a los autos importados desde 2025 por motivos de seguridad nacional. Canadá respondió entonces con gravámenes a vehículos estadounidenses.",
    whyItMatters: "El sector automotriz es el más integrado de Norteamérica y uno de los principales empleadores industriales de México.",
    consequences: "Puede encarecer autos en Estados Unidos, provocar represalias de Canadá y complicar la negociación del tratado.",
    mexicoImpact: "Sin cambio directo de tasas. El riesgo está en los pedidos de autopartes y en la confianza en las reglas del T-MEC.",
    mapEvent: { lat: 42.3149, lng: -83.0364, kind: "tension", label: "Windsor, Ontario, polo automotriz canadiense (ubicación de referencia)" },
    sources: [
      src("NPR — The U.S. now has 35% tariffs on Canadian vehicles and auto parts", "https://www.npr.org/2026/12/31/nx-s1-6069851/us-canada-auto-tariffs-35-percent"),
      src("CBS News — Trump raises U.S. tariffs on Canadian cars and auto parts to 35%", "https://www.cbsnews.com/news/trump-canada-auto-steel-tariffs-jan-1/"),
      src("Fox Business — Trump hikes tariffs on Canadian cars and auto parts to 35%", "https://www.foxbusiness.com/economy/trump-hikes-tariffs-canadian-cars-auto-parts-35-retaliation-against-ottawa"),
      src("NBC News — Trump to slap 35% tariff on Canadian cars and auto parts", "https://www.nbcnews.com/business/economy/trump-hit-canadian-cars-auto-parts-35-tariff-rcna617286"),
      src("Yahoo Finanzas — Trump sube a 35% el arancel a los autos y autopartes importados de Canadá", "https://es-us.finanzas.yahoo.com/noticias/trump-sube-35-arancel-autos-010800156.html"),
      src("Empresa Exterior — Estados Unidos eleva al 35% los aranceles a vehículos y autopartes de Canadá", "https://empresaexterior.com/estados-unidos-eleva-al-35-los-aranceles-a-los-vehiculos-y-autopartes-de-canada-y-grava-el-cobre-refinado/"),
      src("Diario de Yucatán — Primer ministro de Canadá acusa a EE. UU. de violar el T-MEC", "https://www.yucatan.com.mx/mundo/2026/12/31/primer-ministro-de-canada-acusa-a-ee-uu-de-violar-el-t-mec-por-aranceles-a-automoviles.html"),
      src("Misión Política — Carney acusa a EU de violar el T-MEC con arancel de 35%", "https://misionpolitica.com/2026/12/31/carney-acusa-a-eu-de-violar-el-t-mec-con-arancel-de-35-a-autos-canadienses-y-advierte-que-canada-respondera/"),
    ],
    developing: true, authorName: DESK, authorRole: "Comercio",
  },
  {
    at: "2027-01-02T01:56:00Z", slug: "homicidios-dolosos-mexico-2026-cierre-16625-victimas-preliminar-45-5-diarios-por-que-no-coinciden-cifras", kind: "noticia", featured: true,
    title: "México cierra 2026 con 16,625 víctimas de homicidio doloso, según el conteo preliminar",
    subtitle: "Son 45.5 al día en promedio. Otro cálculo, con los reportes diarios del gobierno, da 15,047: explicamos la diferencia.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["homicidios dolosos", "Secretariado Ejecutivo", "SSPC", "Gabinete de Seguridad", "violencia", "Guanajuato", "Sinaloa"],
    summary: [
      "Diciembre sumó 1,152 víctimas, unas 37 por día.",
      "Entre enero y noviembre, unas tres de cada cuatro murieron por arma de fuego.",
      "El dato definitivo puede cambiar.",
    ],
    body: `[HECHO] México registró 16,625 víctimas de homicidio doloso en 2026, según el conteo preliminar que publicaron Periódico AM, Debate y El Sur de Acapulco. El promedio fue de 45.5 al día.

## Cómo se llega a esa cifra

[HECHO] El total suma dos fuentes oficiales: 15,473 víctimas de enero a noviembre, según el Secretariado Ejecutivo del Sistema Nacional de Seguridad Pública, y 1,152 de diciembre, según el Gabinete de Seguridad.

[HECHO] Expansión Política publicó otro número: 15,047 víctimas en todo el año. Lo obtuvo con los reportes diarios de la Secretaría de Seguridad. Coincide en las 1,152 de diciembre.

[ANÁLISIS] La diferencia, de 1,578 víctimas, no significa que alguien mienta. El reporte diario es un primer corte. Después, las fiscalías agregan casos, por ejemplo cuando un herido muere en el hospital o una investigación cambia de delito. Por eso el conteo mensual suele ser mayor.

## Diciembre, por debajo del promedio

[HECHO] El último mes promedió unas 37 víctimas al día, menos que las 45.5 del año.

[ANÁLISIS] Hay que leerlo con cuidado: diciembre todavía se mide con el reporte diario, que tiende a quedarse corto. Parte de la baja puede desaparecer cuando se publique el dato consolidado.

## Dónde ocurre

[HECHO] Guanajuato y Sinaloa están entre los estados con más víctimas de enero a noviembre, junto con Baja California, Chihuahua y el Estado de México, según El Diario de Chihuahua e Infobae México.

[EN DESARROLLO] El orden cambia según la base de datos, así que no damos una lista única.

[HECHO] Sinaloa repuntó en el último trimestre, según El Diario de Chihuahua, La Nigua y Debate. Los últimos días de diciembre fueron especialmente violentos en Mazatlán, como informamos.

## Lo que dice el gobierno

[DECLARACIÓN: gobierno federal] En su informe del 9 de diciembre, aseguró que el promedio diario de homicidios bajó 51% entre septiembre de 2024 y noviembre de 2026, según Diario Puntual y Plaza de Armas.

[ANÁLISIS] Esa baja compara un mes con otro. No dice cuánto cambió el año completo, ni incluye desapariciones, que se registran aparte. Para medir la violencia hacen falta los dos datos.

## Qué sigue

[HECHO] Las cifras son preliminares y pueden modificarse, advierte Debate.

[ANÁLISIS] Cuando el Secretariado publique diciembre en sus propias tablas se podrá comparar 2026 con 2025 usando el mismo método.`,
    context: "En México hay dos conteos oficiales: el reporte diario, que reúne información rápida de fiscalías y autoridades federales, y el mensual del Secretariado Ejecutivo, basado en carpetas de investigación.",
    whyItMatters: "Es la medida más citada para evaluar la estrategia de seguridad del gobierno.",
    consequences: "El balance alimentará el debate político de 2027, año de elecciones intermedias.",
    mexicoImpact: "Directo. Aun con la tendencia a la baja que reporta el gobierno, murieron asesinadas más de 45 personas al día.",
    mapEvent: { lat: 19.4326, lng: -99.1332, kind: "evento", label: "México (dato nacional)" },
    sources: [
      src("Periódico AM — Homicidio doloso en México 2026: 16 mil 625 víctimas preliminares", "https://www.am.com.mx/nacional/2027/01/01/homicidio-doloso-en-mexico-cierra-2026-con-16-mil-625-victimas-1883177.html"),
      src("Debate — México cierra 2026 con más de 16 mil homicidios: promedio de 45.5 diarios", "https://www.debate.com.mx/estados/mexico-cierra-2026-con-mas-de-16-mil-homicidios-promedio-d-45.5-diarios-20270101-0111.html"),
      src("El Sur de Acapulco — Cierra México 2026 con 16 mil 625 homicidios dolosos", "https://suracapulco.mx/cierra-mexico-2026-con-16-mil-625-homicidios-dolosos/"),
      src("Expansión Política — México registra 15,047 homicidios dolosos en 2026; diciembre cerró con 1,152 víctimas", "https://politica.expansion.mx/mexico/2027/01/01/mexico-homicidios-dolosos-2026-balance-anual"),
      src("El Diario de Chihuahua — Cierra México 2026 con más de 16 mil homicidios", "https://www.eldiariodechihuahua.mx/nacional/2027/jan/01/cierra-mexico-2026-con-mas-de-16-mil-homicidios-870200.html"),
      src("Infobae México — México cierra 2026 con 47 homicidios dolosos en el último día del año", "https://www.infobae.com/mexico/2027/01/02/mexico-cierra-2026-con-47-homicidios-dolosos-en-el-ultimo-dia-del-ano-el-total-anual-llega-a-mas-de-16-mil-victimas/"),
      src("Plaza de Armas — Cierra México 2026 con más de 16 mil homicidios", "https://plazadearmas.com.mx/cierra-mexico-2026-con-mas-de-16-mil-homicidios/"),
      src("La Nigua — México cerró 2026 con 16 mil 625 víctimas; Sinaloa repuntó al final del año", "https://lanigua.com.mx/mexico-cerro-2026-con-16-mil-625-victimas-sinaloa-repunto-al-final-del-ano/"),
      src("Debate — Sinaloa 2026: segundo lugar en homicidios y repunte en octubre", "https://www.debate.com.mx/estados/sinaloa-2026-segundo-lugar-en-homicidios-y-repunte-en-octubre-20261231-0190.html"),
      src("Diario Puntual — Sheinbaum destaca disminución de 51% en homicidios dolosos", "https://diariopuntual.com/nacional/2026/12/09/14016/sheinbaum-destaca-disminucion-de-51-en-homicidios-dolosos"),
    ],
    authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2027-01-02T01:56:00Z", eventDate: "2026-12-31T16:00:00Z", slug: "mazatlan-marina-detiene-el-circo-presunto-jefe-regional-los-chapos-sur-sinaloa-homicidios", kind: "noticia",
    title: "Detienen en Mazatlán a «El Circo», presunto jefe regional de Los Chapos",
    subtitle: "La Marina lo vincula con la planeación de ataques recientes en el puerto. Está a disposición de la FGR y se presume inocente.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["Mazatlán", "Sinaloa", "El Circo", "Los Chapos", "La Mayiza", "Marina", "FGR"],
    summary: [
      "Se trata de Pedro Arturo «N».",
      "Se aseguraron armas y dosis de presunta droga.",
      "La captura llega tras varios días de asesinatos en el puerto.",
    ],
    body: `[HECHO] La Secretaría de Marina detuvo en Mazatlán, Sinaloa, a Pedro Arturo «N», alias «El Circo», según La Jornada, Proceso y El Financiero. En el operativo participaron la Secretaría de Seguridad y la Fiscalía General de la República.

[DECLARACIÓN: Secretaría de Marina] Las autoridades lo identifican como presunto jefe operativo regional de Los Chapos, también llamados Los Chapitos, en el sur de Sinaloa. Es una facción del Cártel de Sinaloa.

[HECHO] El gobierno anunció la captura el 31 de diciembre. Los medios no coinciden en si ocurrió ese día o el 30.

## Qué se investiga

[HECHO] Se busca determinar si participó en la planeación de homicidios y ataques armados recientes en el puerto, según El Financiero y El Imparcial.

[HECHO] Durante la detención se aseguraron armas y dosis de presuntos narcóticos, según Excélsior y Enfoque Noticias.

[EN DESARROLLO] Una línea de investigación apunta a una venganza. El 29 de diciembre resultó herida una mujer identificada como su presunta pareja, y hubo tres detenidos por ese ataque, según Excélsior y El Universal. Las autoridades no han probado que eso explique los asesinatos.

## El contexto

[HECHO] El gobierno envió unos 3,000 elementos a Mazatlán el 29 de diciembre, después de dos días con más de una decena de homicidios cada uno, como informamos. Entre las víctimas hubo una familia con dos menores.

[HECHO] Los Chapos y La Mayiza, las dos facciones del Cártel de Sinaloa, pelean por el control del estado desde septiembre de 2024.

## Qué significa

[ANÁLISIS] La detención permite al gobierno mostrar un resultado rápido tras una semana crítica. Pero sacar de la calle a un mando regional no siempre reduce la violencia. A veces abre una disputa por ocupar su lugar o provoca represalias.

[ANÁLISIS] Además, casi todo lo publicado parte de un mismo comunicado oficial. Falta conocer las pruebas que presente la Fiscalía y la versión de la defensa.

## Qué sigue

[HECHO] La Fiscalía General de la República debe definir su situación jurídica. No encontramos reportes de una audiencia ante un juez.

[ANÁLISIS] Los datos de las próximas semanas en Mazatlán, que se acerca a su temporada de Carnaval, mostrarán si el refuerzo y la captura cambian algo para quienes viven ahí.`,
    context: "La disputa interna del Cártel de Sinaloa comenzó tras la captura en Estados Unidos de Ismael «El Mayo» Zambada, en julio de 2024.",
    whyItMatters: "Mazatlán es el principal destino turístico de Sinaloa y fue el centro de la violencia del estado al cierre del año.",
    consequences: "Puede debilitar por un tiempo a una de las facciones o desatar una pelea por el mando local.",
    mexicoImpact: "Directo para los habitantes y visitantes del sur de Sinaloa.",
    mapEvent: { lat: 23.2494, lng: -106.4111, kind: "evento", label: "Mazatlán, Sinaloa" },
    sources: [
      src("La Jornada — Detienen a «El Circo», jefe regional de «Los Chapos» en Mazatlán", "https://jornada.com.mx/noticia/2026/12/31/politica/el-circo-jefe-regional-de-los-chapos-fue-detenido-en-mazatlan-sinaloa"),
      src("Proceso — ¿Quién es «El Circo»? Esto se sabe sobre el jefe regional de Los Chapos", "https://proceso.com.mx/nacional/2026/12/31/quien-es-el-circo-esto-se-sabe-sobre-el-jefe-regional-de-los-chapos-detenido-en-mazatlan-386462.html"),
      src("El Financiero — Detienen a «El Circo»; planeaba y coordinaba homicidios en Mazatlán", "https://www.elfinanciero.com.mx/nacional/2026/12/31/detienen-a-el-circo-jefe-regional-de-los-chapos-planeaba-y-coordinaba-homicidios-en-mazatlan/"),
      src("El Imparcial — Detienen a «El Circo», presunto jefe regional de Los Chapos en el sur de Sinaloa", "https://www.elimparcial.com/mexico/2026/12/31/detienen-a-el-circo-presunto-jefe-regional-de-los-chapos-en-mazatlan-por-su-posible-relacion-con-la-coordinacion-de-ataques-vinculados-con-homicidios-recientes/"),
      src("Excélsior — Marina detiene en Mazatlán a «El Circo», operador de Los Chapos", "https://www.excelsior.com.mx/nacional/detienen-mazatlan-circo-operador-chapos-sinaloa"),
      src("El Universal — «El Circo» habría lanzado ofensiva a «La Mayiza» en venganza por su novia", "https://www.eluniversal.com.mx/nacion/el-circo-senalado-por-ola-de-violencia-en-mazatlan-habria-lanzado-ofensiva-a-la-mayiza-en-venganza-por-su-novia/"),
      src("Enfoque Noticias — Detienen en Mazatlán a «El Circo», presunto jefe operativo de Los Chapos", "https://enfoquenoticias.com.mx/noticias/detienen-en-mazatlan-a-el-circo-presunto-jefe-operativo-de-los-chapos"),
    ],
    developing: true, authorName: DESK, authorRole: "Seguridad",
  },
  {
    at: "2027-01-02T01:56:00Z", eventDate: "2026-12-31T22:00:00Z", slug: "trump-revive-ley-control-comunista-1954-aliados-cuba-estados-unidos-dsa-codepink-libertad-expresion", kind: "noticia",
    title: "Trump revive una ley anticomunista de 1954 contra supuestos aliados de Cuba dentro de Estados Unidos",
    subtitle: "El memorando pide al Departamento de Justicia evaluar acciones legales. No nombra a nadie, pero ya recibe críticas por sus efectos en la libertad de expresión.",
    category: "geopolitica", regions: ["estados-unidos-canada", "america-latina"], countries: ["USA", "CUB"], tags: ["Trump", "Cuba", "Ley de Control Comunista", "DSA", "CodePink", "Departamento de Justicia", "libertad de expresión"],
    summary: [
      "La orden es del 31 de diciembre, tres días después del ataque a La Habana.",
      "Pide dar prioridad a una ley de la Guerra Fría.",
      "No ordena arrestos ni declara comunista a ningún grupo.",
    ],
    body: `[HECHO] Donald Trump firmó el 31 de diciembre un memorando que pide al Departamento de Justicia dar prioridad a la Ley de Control Comunista de 1954 contra personas y organizaciones con supuestos vínculos con el gobierno de Cuba, según Fox News, Axios y Latin Times.

[HECHO] El documento no menciona a ninguna persona ni agrupación, ni explica qué cuenta como vínculo, según los reportes consultados. El fiscal general, Todd Blanche, debe revisar si hay base legal para actuar.

[DECLARACIÓN: Donald Trump] En su red social dijo que busca impedir que organizaciones «extremistas o sediciosas» conspiren con el régimen comunista de Cuba, según los medios que reprodujeron el mensaje.

## Quién está en la mira

[HECHO] La prensa estadounidense menciona a los Socialistas Democráticos de América (DSA). Politico informó primero que el gobierno estudiaba usar la ley contra ellos, según Axios; The Intercept también los señala como posible objetivo.

[HECHO] Un informe del Departamento de Estado de julio ya había vinculado a DSA y a la organización pacifista CodePink con la influencia cubana. CodePink rechazó la acusación.

## Las críticas

[HECHO] Defensores de las libertades civiles cuestionan la orden por sus implicaciones para la Primera Enmienda, según The Intercept y Latin Times.

[ANÁLISIS] La Primera Enmienda protege las ideas políticas, incluso las impopulares. Para castigar a alguien, el gobierno tendría que probar conductas concretas, no simpatías. Ese es un obstáculo alto en los tribunales.

## Lo que la orden no hace

[HECHO] No ordena detenciones, no declara comunista a ninguna agrupación ni presenta pruebas contra ellas.

[ANÁLISIS] Aun así puede tener efecto. Una investigación federal cuesta dinero y asusta a donantes, universidades y voluntarios. El memorando puede enfriar la protesta contra la guerra sin llegar a un juicio.

## Qué significa

[ANÁLISIS] El conflicto con Cuba ya no es solo militar y diplomático. También se convierte en un asunto de política interna, justo cuando los demócratas asumen el control del Congreso y preparan una votación para frenar a Trump en la isla.

## Qué sigue

[ANÁLISIS] Lo importante será ver si el Departamento de Justicia abre casos concretos. Si lo hace, es probable que las organizaciones acudan de inmediato a los tribunales.`,
    context: "La Ley de Control Comunista se aprobó en 1954, en los años del macartismo, para ilegalizar al Partido Comunista de Estados Unidos. Casi no se ha aplicado.",
    whyItMatters: "Pone a prueba los límites de la libertad de expresión en Estados Unidos en medio de dos conflictos armados.",
    consequences: "Puede derivar en investigaciones a grupos de izquierda y en una batalla judicial sobre una ley de hace más de 70 años.",
    mexicoImpact: "Indirecto. Organizaciones mexicanas y de migrantes que trabajan con Cuba desde Estados Unidos deberían seguir de cerca cómo se aplica.",
    mapEvent: { lat: 38.8977, lng: -77.0365, kind: "evento", label: "Casa Blanca, Washington (ubicación de referencia)" },
    sources: [
      src("Fox News — Trump directs DOJ to probe Cuba allies under Communist Control Act of 1954", "https://www.foxnews.com/politics/trump-turns-sights-cuba-communist-allies-america-invoking-decades-old-cold-war-law"),
      src("Axios — Trump revives a Red Scare law that sought to outlaw an American political party", "https://www.axios.com/2026/12/31/trump-cuba-communist-control-act-red-scare"),
      src("The Intercept — Trump Aims McCarthy-Era Law at America's Political Left", "https://theintercept.com/2027/01/01/trump-communist-control-act-left-dsa-nspm7/"),
      src("Latin Times — Trump's Cuba Confrontation Moves to the Justice Department", "https://www.latintimes.com/trump-revives-communist-control-act-after-cuba-strikes-603794"),
      src("Seoul Economic Daily — Trump Revives 1954 Anti-Communist Law to Target Cuba Sympathizers", "https://en.sedaily.com/world/2027/01/01/trump-revives-1954-anti-communist-law-to-target-cuba"),
      src("Voz — Trump Orders an Investigation and the Enforcement of the Communist Control Act", "https://voz.us/en/politics/270101/1001701/trump-orders-an-investigation-and-the-enforcement-of-the-communist-control-act-against-ind.html"),
    ],
    developing: true, authorName: DESK, authorRole: "Geopolítica",
  },
  {
    at: "2027-01-02T01:56:00Z", slug: "bitcoin-cae-47-mil-dolares-ataques-iran-mercados-cerrados-petroleo-que-vigilar-lunes-4-enero-2027", kind: "noticia",
    title: "Bitcoin cae hacia 47,000 dólares tras los ataques a Irán; el petróleo tendrá su prueba al reabrir los mercados",
    subtitle: "Las criptomonedas operan todos los días y fueron las primeras en reaccionar. Las bolsas estadounidenses estaban cerradas por el feriado.",
    category: "trading", regions: ["estados-unidos-canada", "medio-oriente", "mexico"], countries: ["USA", "IRN", "MEX"], tags: ["bitcoin", "criptomonedas", "petróleo", "Brent", "Irán", "Ormuz", "peso mexicano"],
    summary: [
      "Bitcoin perdió cerca de 4% en el día.",
      "Los datos de petróleo en plataformas de cripto son poco confiables.",
      "El Brent había cerrado 2026 en 90.33 dólares.",
    ],
    body: `[HECHO] Bitcoin cayó alrededor de 4% el viernes 1 de enero, hasta la zona de 47,000 dólares, mientras se conocían los nuevos ataques de Estados Unidos e Israel contra Irán, según BeInCrypto, Bloomingbit y CryptoTicker.

[HECHO] La caída borró el avance de Año Nuevo, según BeInCrypto y Bloomingbit.

[EN DESARROLLO] El punto más bajo cambia según la plataforma y la hora. Algunos reportes hablan de unos 47,021 dólares y otros de menos de 47,000.

## Por qué cripto se movió primero

[HECHO] Los mercados tradicionales de Estados Unidos estaban cerrados por Año Nuevo. Las criptomonedas operan a toda hora, todos los días.

[ANÁLISIS] Por eso suelen servir de primer termómetro cuando ocurre algo grave en fin de semana o día festivo. Es un termómetro imperfecto: con pocos participantes, los movimientos se exageran.

[ANÁLISIS] La reacción también recuerda que Bitcoin no se comportó esta vez como refugio. En el primer golpe, muchos inversionistas vendieron lo que podían vender.

## Y el petróleo

[HECHO] Hubo alzas del crudo en plataformas de criptoderivados fuera de Estados Unidos, según los reportes especializados consultados.

[ANÁLISIS] No damos un precio, porque esos contratos tienen poco volumen y las cifras publicadas son contradictorias. El dato útil llegará con la reapertura de los futuros.

[HECHO] La última referencia firme es el cierre del 31 de diciembre: el Brent terminó en 90.33 dólares después de saltar 7% ese día, como informamos.

## Qué puede pasar

[ANÁLISIS] Hay dos escenarios. Si los ataques se limitan a objetivos militares y los barcos siguen cruzando Ormuz, el alza puede durar poco. Si hay daños a refinerías, puertos o barcos, el petróleo puede subir con fuerza y arrastrar a las bolsas.

[ANÁLISIS] Un petróleo caro también complica a la Reserva Federal. Con más inflación es más difícil bajar tasas, y eso suele fortalecer al dólar.

## Qué vigilar

- La reapertura de los futuros de petróleo y de las bolsas.
- El peso, que terminó 2026 en torno a 20 por dólar.
- El oro, que perdió 17% en 2026 pese a las guerras.
- Cualquier ataque a instalaciones de energía en el Golfo.

${INVEST}`,
    context: "El estrecho de Ormuz es el paso marítimo clave para el petróleo del golfo Pérsico. La guerra lo ha interrumpido varias veces desde febrero de 2026.",
    whyItMatters: "Anticipa una apertura nerviosa en los mercados en la primera semana del año.",
    consequences: "Posibles alzas en energía, presión sobre las bolsas y mayor demanda de dólares.",
    mexicoImpact: "Un petróleo más caro eleva los ingresos por exportación de crudo, pero encarece los combustibles importados. El peso puede sentir la búsqueda de dólares.",
    mapEvent: { lat: 26.5667, lng: 56.25, kind: "tension", label: "Estrecho de Ormuz" },
    sources: [
      src("BeInCrypto — US-Israel Strikes on Iran Wipe Out Bitcoin's New Year Recovery", "https://beincrypto.com/bitcoin-price-crash-us-israel-iran-strikes-2027/"),
      src("Bloomingbit — Bitcoin Slides After US Strikes on Iran, Putting $47,000 Level at Risk", "https://en.bloomingbit.io/feed/news/127854"),
      src("CryptoTicker — Crypto news: Bitcoin falls below $47,000", "https://cryptoticker.io/en/us-israel-strike-iran-crypto-news-bitcoin-47000/"),
      src("CoinGape — Bitcoin Falls as U.S.-Iran War Resumes With Fresh U.S.-Israeli Strikes", "https://coingape.com/bitcoin-falls-as-u-s-iran-war-resumes-with-fresh-u-s-israeli-strikes/"),
      src("GlobeVerge — Oil prices climb, bitcoin slides as U.S. and Israel launch new strikes on Iran", "https://globeverge.com/business/oil-prices-climb-bitcoin-slides-as-u-s-and-israel-launch-new-strikes-o-fuaoj9"),
    ],
    developing: true, authorName: DESK, authorRole: "Mercados",
  },
];

export default day;
