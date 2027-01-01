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
    at: "2027-01-01T12:55:00Z", eventDate: "2026-12-31T23:30:00Z", slug: "trump-nada-inminente-iran-se-porta-mal-buque-tanque-sohar-oman-proyectil-1-enero-2027", kind: "noticia", featured: true,
    title: "Trump dice que no hay «nada inminente» contra Irán, aunque «se está portando mal»; un proyectil golpea un buque tanque frente a Omán",
    subtitle: "El presidente habló antes de su fiesta de Año Nuevo en Mar-a-Lago. Esa misma tarde, hora de Washington, un barco reportó una explosión cerca de Sohar.",
    category: "medio-oriente", regions: ["medio-oriente", "estados-unidos-canada"], countries: ["USA", "IRN", "OMN"], tags: ["Trump", "Irán", "Ormuz", "Sohar", "Omán", "UKMTO", "buque tanque", "petróleo"],
    summary: [
      "Trump no descartó nuevos ataques ni dio fechas.",
      "El buque tanque estaba a unas 9 millas náuticas al norte de Sohar.",
      "No se reportaron víctimas y nadie ha sido señalado oficialmente.",
    ],
    body: `[DECLARACIÓN: Donald Trump] «Nada inminente, pero Irán se está portando mal», respondió el presidente estadounidense cuando le preguntaron si habrá más ataques, según The Hill, The National y Asharq Al-Awsat. Habló con reporteros la noche del 31 de diciembre, antes de su fiesta en Mar-a-Lago, Florida.

[HECHO] Trump agregó que nunca habla por adelantado de ataques, según NewsNation y The Hans India. No fijó plazos.

## Otro barco golpeado

[HECHO] Un buque tanque reportó una explosión causada por un proyectil desconocido unas 9 millas náuticas al norte de Sohar, Omán, según Deccan Herald, The Defense Post y Gulf News. Citan a UKMTO, el centro británico que recibe alertas de la navegación en la zona.

[HECHO] Ocurrió a las 22:56 GMT del 31 de diciembre, es decir, a las 16:56 en el centro de México. No hubo reporte de víctimas, según Gulf News y Geopolitiki.

[EN DESARROLLO] No se conocen el nombre del barco, el tamaño del daño ni el responsable. La alerta no acusa a nadie.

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
    at: "2027-01-01T12:55:00Z", slug: "gaza-13-muertos-ataques-israelies-ano-nuevo-2027-tuffah-deir-al-balah-dos-ninos", kind: "noticia", featured: true,
    title: "Ataques israelíes dejan al menos 13 muertos en Gaza en las primeras horas de 2027",
    subtitle: "Siete eran de una misma familia, entre ellos dos niños, según los rescatistas. El ejército israelí dice que atacó a «terroristas».",
    category: "medio-oriente", regions: ["medio-oriente"], countries: ["PSE", "ISR"], tags: ["Gaza", "Israel", "Hamás", "Defensa Civil", "Eisenkot", "Deir al Balah", "alto el fuego"],
    summary: [
      "El ataque más letal destruyó una casa en el barrio de Al-Tuffah.",
      "Israel reconoce dos ataques y no dio más detalles.",
      "El alto el fuego está vigente desde octubre de 2025.",
    ],
    body: `[HECHO] Al menos 13 palestinos murieron este viernes 1 de enero por bombardeos y disparos israelíes en la Franja de Gaza, según la Defensa Civil del territorio. Lo publicaron Haaretz, The New Arab y Público.

[EN DESARROLLO] El número puede cambiar. Un reporte difundido por Yahoo habla de al menos 14 muertos.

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
];

export default day;
