/**
 * ARCHIVO DE DICIEMBRE 2026 — hechos del 1 al 16 de diciembre.
 *
 * Estas notas se incorporaron al sitio el 17 de diciembre de 2026: `publishedAt`
 * es la fecha real de publicación en Argus Global 360 y `eventDate` la fecha
 * del hecho. No se antedatan.
 *
 * Mismas reglas que news.ts: redacción propia; cada dato con al menos dos
 * fuentes independientes; lo que solo aparecía en una fuente se omitió.
 */
import type { Article } from "@/lib/types";
import { buildFrom, DESK, INVEST, photo, src, type NewsSeed } from "./news";

const PUB = "2026-12-17T08:00:00Z";
const ev = (d: string) => `2026-12-${d}T18:00:00Z`;

const dic: NewsSeed[] = [
  // ───────────── ECONOMÍA DE MÉXICO ─────────────
  {
    at: PUB, eventDate: ev("01"), slug: "remesas-octubre-2026-superan-6-mil-millones", kind: "noticia",
    title: "Las remesas de octubre suman 6,069 millones de dólares, 6.3% más que hace un año",
    subtitle: "Banco de México reportó además un acumulado de 53,255 millones de dólares entre enero y octubre, con un alza de 2.6%.",
    category: "economia", regions: ["mexico", "estados-unidos-canada"], countries: ["MEX", "USA"], tags: ["remesas", "Banxico", "migración"],
    summary: [
      "En octubre llegaron 6,069 millones de dólares en remesas, 6.3% más que en octubre de 2025.",
      "De enero a octubre el total fue de 53,255 millones de dólares, 2.6% más que en el mismo periodo del año previo.",
    ],
    body: `[HECHO] México recibió 6,069 millones de dólares por remesas en octubre de 2026, un aumento anual de 6.3%, según el reporte que publicó el Banco de México el 1 de diciembre.

[HECHO] En los primeros diez meses del año, los ingresos por remesas sumaron 53,255 millones de dólares, 2.6% más que en el mismo periodo de 2025. Las cifras fueron recogidas por Publimetro, Crónica y Grupo Animal a partir del comunicado del banco central.

## Una recuperación tras un 2025 débil

[ANÁLISIS] El crecimiento acumulado es moderado, pero contrasta con la caída que las remesas registraron el año pasado. El dato de octubre, por encima de los 6 mil millones, confirma que los envíos siguen siendo una de las principales fuentes de divisas del país.

[ANÁLISIS] Las remesas dependen del empleo de los trabajadores mexicanos en Estados Unidos y del tipo de cambio: un peso fuerte reduce el poder de compra de cada dólar enviado.`,
    whyItMatters: "Las remesas sostienen el consumo de millones de hogares, sobre todo en estados como Michoacán, Jalisco, Guanajuato, Oaxaca y Guerrero.",
    mexicoImpact: "Son una fuente de divisas comparable con la exportación de grandes sectores y un soporte para el consumo regional.",
    heroImage: photo("banxico", "Fachada del Banco de México. Foto de archivo."),
    sources: [
      src("Banco de México — Ingresos por remesas, octubre 2026 (comunicado)", "https://www.banxico.org.mx/publicaciones-y-prensa/remesas/%7BFF43A2D7-52B6-3024-8A37-2649704DE7C0%7D.pdf", "oficial"),
      src("Publimetro — Remesas de octubre superan 6 mil millones de dólares", "https://www.publimetro.com.mx/noticias/2026/12/01/remesas-mexico-octubre-2026-superan-6-mil-millones-de-dolares/"),
      src("Grupo Animal — Remesas a México suben en octubre", "https://grupoanimal.mx/explicaciones/remesas-mexico-suben-octubre-2026"),
      src("Crónica — Remesas crecen 2.6% en los primeros 10 meses", "https://www.cronica.com.mx/negocios/2026/12/01/remesas-a-mexico-crecen-un-26-en-los-primeros-10-meses-de-2026/"),
    ],
    authorRole: "Economía",
  },
  {
    at: PUB, eventDate: ev("08"), slug: "imss-empleo-formal-record-noviembre-2026", kind: "noticia",
    title: "El empleo formal llega a un récord de 23.2 millones de puestos en noviembre",
    subtitle: "El IMSS sumó 158,564 empleos en el mes y 729,841 en lo que va del año.",
    category: "economia", regions: ["mexico"], countries: ["MEX"], tags: ["empleo", "IMSS", "mercado laboral"],
    summary: [
      "El IMSS reportó 23,246,917 puestos de trabajo registrados al cierre de noviembre, máximo histórico.",
      "En noviembre se crearon 158,564 puestos y de enero a noviembre, 729,841.",
    ],
    body: `[HECHO] Al 30 de noviembre de 2026 había 23,246,917 puestos de trabajo registrados ante el Instituto Mexicano del Seguro Social, la cifra más alta de su historia, informó el instituto el 8 de diciembre.

[HECHO] Solo en noviembre se agregaron 158,564 puestos; en los primeros once meses del año, 729,841. Excélsior, Expansión y N+ difundieron las cifras del comunicado oficial.

[HECHO] N+ destacó que la afiliación de noviembre más que triplicó la del mismo mes de 2025.

[ANÁLISIS] Noviembre suele ser un mes fuerte por las contrataciones de temporada (comercio, logística y El Buen Fin), mientras que diciembre normalmente registra bajas. El balance anual se conocerá en enero.`,
    whyItMatters: "El empleo formal da acceso a seguridad social y es un termómetro de la actividad económica.",
    consequences: "Un mercado laboral firme sostiene el consumo, aunque también puede presionar la inflación de servicios.",
    heroImage: null,
    sources: [
      src("IMSS — Comunicado de puestos de trabajo, noviembre 2026", "https://www.imss.gob.mx/node/113030", "oficial"),
      src("Excélsior — IMSS registra récord de 23.2 millones de puestos", "https://www.excelsior.com.mx/finanzas/imss-registra-record-historico-23-2-millones-puestos-trabajo-noviembre"),
      src("Expansión — Creación de empleo formal en el IMSS", "https://expansion.mx/economia/2026/12/08/creacion-empleo-formal-imss-22-banamex-preve-expansion-2027"),
      src("N+ — IMSS alcanza récord de puestos de trabajo", "https://www.nmas.com.mx/sociedad/imss-alcanza-record-de-puestos-de-trabajo-y-en-noviembre-se-afilio-mas-del-triple-que-en-2025/"),
    ],
    authorRole: "Economía",
  },
  {
    at: PUB, eventDate: ev("09"), slug: "inflacion-noviembre-2026-388-cuarto-mes-al-alza", kind: "noticia",
    title: "La inflación sube a 3.88% en noviembre y acumula cuatro meses al alza",
    subtitle: "El INEGI reportó una inflación subyacente de 3.65% anual y un avance mensual de 0.78% en los precios.",
    category: "economia", regions: ["mexico"], countries: ["MEX"], tags: ["inflación", "INEGI", "Banxico", "precios"],
    summary: [
      "La inflación general anual fue de 3.88% en noviembre, su cuarto mes consecutivo al alza.",
      "La subyacente, que excluye los precios más volátiles, quedó en 3.65%.",
      "En el mes los precios subieron 0.78%.",
    ],
    body: `[HECHO] El Índice Nacional de Precios al Consumidor aumentó 3.88% anual en noviembre de 2026, de acuerdo con el reporte del INEGI publicado el 9 de diciembre. Es el cuarto mes seguido en que la inflación general se acelera, como subrayó México ¿Cómo Vamos?.

[HECHO] La inflación subyacente se ubicó en 3.65% anual. En el mes, el índice general avanzó 0.78%, según El Contribuyente, Periódico Correo y Bloomberg Línea.

## El dato antes de Banxico

[HECHO] Fue la última lectura de inflación antes de la decisión de política monetaria del Banco de México del 17 de diciembre, la última del año.

[ANÁLISIS] El nivel sigue dentro del intervalo de variabilidad de Banxico (3% ± 1 punto), pero la tendencia ascendente complica cualquier recorte de tasas en el corto plazo.`,
    whyItMatters: "La inflación determina el poder de compra de los salarios y guía las decisiones de tasas de Banxico.",
    mexicoImpact: "Una inflación al alza encarece la canasta básica y puede mantener caros los créditos.",
    heroImage: photo("banxico", "Fachada del Banco de México. Foto de archivo."),
    sources: [
      src("México ¿Cómo Vamos? — La inflación en noviembre acumula 4 meses al alza", "https://mexicocomovamos.mx/publicaciones/2026/12/la-inflacion-en-noviembre-acumula-4-meses-al-alza-alcanza-3-88-anual/", "academica"),
      src("El Contribuyente — INPC noviembre 2026", "https://www.elcontribuyente.mx/2026/12/inpc-noviembre-2026-inflacion-anual-sube-a-3-88/"),
      src("Periódico Correo — Inflación llega a 3.88% en noviembre", "https://periodicocorreo.com.mx/nacional/2026/dec/09/inflacion-llega-a-388-en-noviembre-de-2026-estos-son-los-productos-que-mas-subieron-de-precio-173510.html"),
      src("Bloomberg Línea — Inflación en México se acelera en noviembre", "https://www.bloomberglinea.com/latinoamerica/mexico/inflacion-en-mexico-se-acelera-en-noviembre-previo-a-la-ultima-decision-de-banxico-del-ano/"),
    ],
    authorRole: "Economía",
  },
  // ───────────── POLÍTICA MEXICANA ─────────────
  {
    at: PUB, eventDate: ev("08"), slug: "congreso-aprueba-ley-imss-bienestar", kind: "noticia",
    title: "El Congreso aprueba la Ley del IMSS-Bienestar: atención gratuita y aportaciones obligatorias de los estados",
    subtitle: "Diputados la avaló el 2 de diciembre y el Senado el 8, con 76 votos a favor.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["salud", "IMSS-Bienestar", "Congreso", "Senado"],
    summary: [
      "La ley regula los servicios gratuitos de salud para personas sin seguridad social.",
      "Obliga a los estados adheridos al IMSS-Bienestar a realizar aportaciones.",
      "La Cámara de Diputados la aprobó el 2 de diciembre y el Senado el 8, con 76 votos a favor.",
    ],
    body: `[HECHO] La Cámara de Diputados aprobó el 2 de diciembre la nueva Ley del IMSS-Bienestar, que regula la prestación gratuita de servicios de salud a la población sin seguridad social, según N+, Crónica y Excélsior.

[HECHO] El 8 de diciembre el Senado aprobó la ley con 76 votos a favor, informó UnoTV; la discusión giró en torno al presupuesto y al abasto de medicamentos.

[HECHO] El texto obliga a las entidades federativas que se adhirieron al modelo IMSS-Bienestar a cubrir aportaciones para su operación, detalló El Imparcial.

[ANÁLISIS] El punto crítico será la ejecución: la ley establece la obligación, pero el abasto de medicinas y la plantilla médica dependerán de que los recursos federales y estatales lleguen a tiempo.`,
    whyItMatters: "El IMSS-Bienestar atiende a la población sin seguridad social en la mayoría de los estados.",
    mexicoImpact: "Los gobiernos estatales tendrán que reservar recursos en sus presupuestos 2027.",
    heroImage: photo("zocalo", "Zócalo de la Ciudad de México y Palacio Nacional. Foto de archivo."),
    sources: [
      src("N+ — Diputados aprueban la Ley del IMSS-Bienestar", "https://www.nmas.com.mx/politica/diputados-aprueban-la-ley-del-imss-bienestar-para-garantizar-gratuidad-de-servicios-de-salud/"),
      src("Crónica — Diputados aprueban ley del IMSS-Bienestar", "https://www.cronica.com.mx/nacional/2026/12/02/diputados-aprueban-ley-para-regular-servicios-gratuitos-del-imss-bienestar/"),
      src("Excélsior — Diputados aprueban Ley IMSS-Bienestar", "https://www.excelsior.com.mx/nacional/diputados-aprueban-ley-imss-bienestar"),
      src("UnoTV — Senado aprueba nueva Ley del IMSS-Bienestar", "https://www.unotv.com/nacional/senado-aprueba-nueva-ley-del-imss-bienestar-por-presupuesto-y-abasto-de-medicamentos/"),
      src("El Imparcial — La ley obligará a los estados a pagar aportaciones", "https://www.elimparcial.com/mexico/2026/12/02/nueva-ley-de-imss-bienestar-obligara-a-los-estados-afiliados-pagar-aportaciones/"),
    ],
    authorRole: "Política mexicana",
  },
  {
    at: PUB, eventDate: ev("10"), slug: "reforma-seguros-gastos-medicos-aprobada-congreso", kind: "noticia",
    title: "La reforma a los seguros de gastos médicos pasa el Congreso tras una pausa pedida por Sheinbaum",
    subtitle: "El Senado la frenó el 2 de diciembre para escuchar a las aseguradoras, la aprobó el 9 y Diputados avaló los cambios el 10, por 314 votos contra 104.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["seguros", "salud", "Senado", "Sheinbaum"],
    summary: [
      "El 2 de diciembre el Senado pospuso la discusión a petición de la presidenta para escuchar a las aseguradoras.",
      "El Senado la aprobó el 9 de diciembre con ajustes y la Cámara de Diputados los aceptó el 10, por 314 votos a favor y 104 en contra.",
      "La presidenta anunció que firmará la reforma.",
    ],
    body: `[HECHO] El Senado de la República suspendió el 2 de diciembre la discusión de la reforma a los seguros de gastos médicos después de que la presidenta Claudia Sheinbaum pidió escuchar antes a las compañías aseguradoras, según La Razón y Dossier Político.

[HECHO] Tras esa pausa, el pleno del Senado aprobó la reforma en lo general el 9 de diciembre, con modificaciones respecto de la minuta original, informó Línea Directa.

[HECHO] El 10 de diciembre la Cámara de Diputados aceptó los cambios del Senado por 314 votos a favor y 104 en contra, y Sheinbaum dijo que firmará la reforma, según Tribuna.

[ANÁLISIS] La pausa mostró un método que el gobierno ha usado en otros temas: frenar en el Senado para abrir un diálogo con el sector afectado y aprobar después con ajustes. Para conocer el impacto en primas y coberturas habrá que esperar a la publicación en el Diario Oficial.`,
    whyItMatters: "Los seguros de gastos médicos mayores cubren a millones de personas y empresas que los contratan como prestación.",
    consequences: "Las aseguradoras tendrán que adaptar sus productos a las nuevas reglas una vez publicadas.",
    heroImage: null,
    sources: [
      src("La Razón — Senado frena reforma a seguros médicos tras petición de Sheinbaum", "https://www.razon.com.mx/mexico/2026/12/02/senado-frena-reforma-a-seguros-medicos-tras-peticion-de-sheinbaum-de-escuchar-a-aseguradoras/"),
      src("Dossier Político — El Senado frena reforma de seguros de gastos médicos", "https://dossierpolitico.com/2026/12/02/el-senado-frena-reforma-que-regula-los-seguros-de-gastos-medicos-a-peticion-de-sheinbaum/"),
      src("Línea Directa — Senado aprueba en lo general reforma a seguros de gastos médicos", "https://lineadirectaportal.com/mexico/senado-aprueba-en-lo-general-reforma-a-seguros-de-gastos-medicos-2026-12-09__1750210"),
      src("Tribuna — Sheinbaum firmará reforma a seguros médicos con ajustes del Senado", "https://www.tribuna.com.mx/mexico/2026/12/11/sheinbaum-firmara-reforma-a-seguros-medicos-con-ajustes-del-senado_735881/"),
    ],
    authorRole: "Política mexicana",
  },
  {
    at: PUB, eventDate: ev("16"), slug: "cdmx-paquete-fiscal-2027-ley-rentas-justas", kind: "noticia",
    title: "El Congreso capitalino aprueba un presupuesto de 325,920 millones de pesos y la Ley de Rentas Justas",
    subtitle: "La ley limita los aumentos de renta a la inflación; la oposición sostiene que se votó cuando el periodo de sesiones ya había concluido.",
    category: "politica-mexicana", regions: ["mexico"], countries: ["MEX"], tags: ["Ciudad de México", "vivienda", "rentas", "presupuesto"],
    summary: [
      "El paquete fiscal 2027 de la Ciudad de México asciende a 325,920 millones de pesos.",
      "La Ley de Rentas Justas, aprobada en la madrugada del 16 de diciembre, topa los aumentos de renta a la inflación.",
      "La oposición y el PVEM no la respaldaron.",
    ],
    body: `[HECHO] El Congreso de la Ciudad de México aprobó el paquete fiscal 2027 con un presupuesto de egresos de 325,920 millones de pesos para el gobierno de Clara Brugada, según Infobae y ContraRéplica. El Código Fiscal se aprobó sin aceptar las reservas de la oposición, reportó El Heraldo de México.

[HECHO] En la madrugada del 16 de diciembre, la mayoría de Morena aprobó la Ley de Rentas Justas, que establece que los aumentos a la renta de vivienda no podrán superar la inflación, de acuerdo con Proceso y La Hoguera.

[DECLARACIÓN: legisladores de oposición] Sostienen que la votación se realizó cuando el periodo de sesiones ya había concluido, por lo que cuestionan su validez.

[HECHO] Proceso señaló que la ley se aprobó sin el respaldo del PVEM, aliado de Morena.

[ANÁLISIS] Los topes a la renta protegen a inquilinos actuales, pero la experiencia internacional muestra que también pueden reducir la oferta de vivienda en alquiler si no se acompañan de incentivos para construir.`,
    whyItMatters: "Cerca de un tercio de los hogares capitalinos renta su vivienda; el costo del alquiler es uno de los principales problemas de la ciudad.",
    mexicoImpact: "La ley podría servir de modelo, o de advertencia, para otras ciudades con presión inmobiliaria.",
    heroImage: photo("zocalo", "Zócalo de la Ciudad de México. Foto de archivo."),
    sources: [
      src("Infobae — Congreso de CDMX aprueba paquete fiscal 2027", "https://www.infobae.com/mexico/2026/12/16/congreso-de-cdmx-aprueba-paquete-fiscal-2027-gobierno-de-brugada-tendra-mas-de-325-mil-mdp/"),
      src("El Heraldo de México — Congreso de la CDMX aprueba Código Fiscal 2027", "https://heraldodemexico.com.mx/nacional/2026/12/15/congreso-de-la-cdmx-aprueba-codigo-fiscal-2027-sin-aceptar-reservas-de-la-oposicion-2932943.html"),
      src("ContraRéplica — Presupuesto de 325 mil 920 millones para 2027", "https://www.contrareplica.mx/nota-Congreso-de-CDMX-aprueba-presupuesto-de-325-mil-920-millones-de-pesos-para-2027--202617121"),
      src("Proceso — Sin respaldo del PVEM, Morena aprueba Ley de Rentas", "https://www.proceso.com.mx/nacional/cdmx/2026/12/16/condicionada-y-sin-respaldo-del-pvem-morena-aprueba-ley-de-rentas-385584.html"),
      src("La Hoguera — Aprueba Congreso de CDMX Ley de Rentas Justas", "https://lahoguera.mx/aprueba-congreso-de-cdmx-ley-de-rentas-justas/"),
    ],
    authorRole: "Política mexicana",
  },
  // ───────────── SEGURIDAD ─────────────
  {
    at: PUB, eventDate: ev("15"), slug: "detienen-la-paloma-lider-cartel-colima-mezcales", kind: "noticia",
    title: "Detienen a “La Paloma”, señalada como líder del Cártel de Colima-Los Mezcales",
    subtitle: "La captura ocurrió en Almoloya de Juárez, Estado de México, junto con la de dos presuntas operadoras.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["seguridad", "crimen organizado", "Colima"],
    summary: [
      "Autoridades federales detuvieron a una mujer identificada como “La Paloma”, presunta líder de Los Mezcales.",
      "La detención se realizó en Almoloya de Juárez, Estado de México.",
    ],
    body: `[HECHO] Fuerzas federales detuvieron en Almoloya de Juárez, Estado de México, a una mujer apodada “La Paloma”, señalada como líder del grupo criminal conocido como Cártel de Colima o Los Mezcales, informaron El Heraldo de México, El Debate y Central Municipal.

[HECHO] En el mismo operativo fueron detenidas dos presuntas operadoras de la organización.

[ANÁLISIS] Los Mezcales surgieron como escisión regional en Colima, uno de los estados con mayor tasa de homicidios del país en los últimos años. Las detenciones de liderazgos suelen provocar disputas internas, por lo que las próximas semanas serán clave para medir su efecto.

[EN DESARROLLO] La presunción de inocencia aplica a todas las personas detenidas mientras no exista sentencia.`,
    whyItMatters: "Colima ha registrado durante años algunas de las tasas de homicidio más altas de México.",
    mapEvent: { lat: 19.2, lng: -99.75, kind: "evento", label: "Detención en Almoloya de Juárez" },
    heroImage: null,
    sources: [
      src("El Heraldo de México — Detienen a presunta líder del cártel Los Mezcales", "https://heraldodemexico.com.mx/nacional/2026/12/15/detienen-a-presunta-lider-y-dos-operadoras-del-cartel-los-mezcales-2932603.html"),
      src("El Debate — Detienen a presunta líder y operadoras del Cártel de Colima", "https://www.debate.com.mx/estados/detienen-a-presunta-lider-y-operadoras-del-cartel-de-colima-en-operativo-conjunto-20261216-0053.html"),
      src("Central Municipal — Detienen a presunta líder y dos operadoras de Los Mezcales", "https://centralmunicipal.mx/seguridad/2026/12/16/detienen-a-presunta-lider-y-dos-operadoras-del-cartel-los-mezcales/"),
    ],
    authorRole: "Seguridad",
  },
  {
    at: PUB, eventDate: ev("16"), slug: "detienen-el-guacho-cartel-del-golfo-veracruz", kind: "noticia",
    title: "Semar detiene en Veracruz a “El Guacho”, operador del Cártel del Golfo",
    subtitle: "La Marina y la Secretaría de Seguridad estatal lo vinculan con la facción de Los Rojos.",
    category: "seguridad", regions: ["mexico"], countries: ["MEX"], tags: ["seguridad", "Veracruz", "Cártel del Golfo", "Semar"],
    summary: [
      "Elementos de la Secretaría de Marina y de la SSP de Veracruz detuvieron a “El Guacho” el 16 de diciembre.",
      "Lo señalan como operador del Cártel del Golfo, en la facción de Los Rojos.",
    ],
    body: `[HECHO] La Secretaría de Marina y la Secretaría de Seguridad Pública de Veracruz detuvieron el 16 de diciembre a un hombre identificado como “El Guacho”, señalado como operador del Cártel del Golfo en su facción de Los Rojos, según Zolo Noticias, Ruta 135 y El Popular.

[ANÁLISIS] El norte de Veracruz, colindante con Tamaulipas, es una zona de disputa histórica entre facciones derivadas del Cártel del Golfo y de Los Zetas.

[EN DESARROLLO] Las autoridades no han detallado los cargos. La persona detenida goza de la presunción de inocencia.`,
    whyItMatters: "Muestra la continuidad de operativos conjuntos federales y estatales en el corredor del Golfo.",
    mapEvent: { lat: 19.18, lng: -96.14, kind: "evento", label: "Detención en Veracruz" },
    heroImage: null,
    sources: [
      src("Zolo Noticias — Detienen a “El Guacho”, presunto líder del Cártel del Golfo en Veracruz", "https://www.zolonoticias.com/2026/12/16/detienen-al-guacho-presunto-lider-del-cartel-del-golfo-en-veracruz/"),
      src("Ruta 135 — Detienen en Veracruz a “Guacho”, operador del Cártel del Golfo", "https://ruta135.com/c-5/detienen-en-veracruz-a-guacho-operador-del-cartel-del-golfo/"),
      src("El Popular — Detienen a presunto coordinador operativo del Cártel del Golfo", "https://elpopular.mx/secciones/seguridad/2026/12/16/detienen-a-presunto-coordinador-operativo-del-cartel-del-golfo-en-veracruz"),
    ],
    authorRole: "Seguridad",
  },
  // ───────────── ESTADOS UNIDOS ─────────────
  {
    at: PUB, eventDate: ev("09"), slug: "fed-sube-tasas-9-diciembre-segunda-alza-warsh", kind: "noticia",
    title: "La Fed sube su tasa a 4.00%–4.25%, segunda alza bajo la presidencia de Kevin Warsh",
    subtitle: "La decisión del 9 de diciembre fue unánime; el presidente Trump la criticó.",
    category: "economia", regions: ["estados-unidos-canada"], countries: ["USA", "MEX"], tags: ["Reserva Federal", "tasas de interés", "Warsh", "inflación"],
    summary: [
      "El Comité Federal de Mercado Abierto elevó la tasa de fondos federales 25 puntos base, al rango de 4.00% a 4.25%.",
      "Fue la segunda alza desde que Kevin Warsh preside la Fed y se aprobó por unanimidad.",
      "Donald Trump criticó la decisión.",
    ],
    body: `[HECHO] La Reserva Federal de Estados Unidos subió el 9 de diciembre su tasa de referencia en 25 puntos base, al rango de 4.00% a 4.25%, con el voto unánime de los integrantes del comité, según la conferencia de prensa publicada por la propia Fed y los reportes de KBTX y Central Banking.

[HECHO] Es la segunda alza desde que Kevin Warsh asumió la presidencia del banco central en mayo; la primera fue en septiembre.

[HECHO] El presidente Donald Trump criticó la decisión, en línea con la presión que la Casa Blanca ha ejercido para que bajen las tasas.

[ANÁLISIS] La Fed apostó por priorizar el control de la inflación sobre la presión política. Los datos de precios al productor publicados la semana siguiente reforzaron la expectativa de que el ciclo de alzas no ha terminado.

${INVEST}`,
    whyItMatters: "La tasa de la Fed influye en el dólar, en los flujos de capital hacia emergentes y en las decisiones de Banxico.",
    mexicoImpact: "Tasas más altas en EE. UU. reducen el margen de Banxico para recortar sin presionar al peso.",
    heroImage: photo("fed", "Edificio Marriner S. Eccles, sede de la Fed. Foto de archivo."),
    sources: [
      src("Federal Reserve — Conferencia de prensa del FOMC, 9 dic 2026 (transcripción)", "https://www.federalreserve.gov/mediacenter/files/FOMCpresconf20261209.pdf", "oficial"),
      src("KBTX — Fed raises interest rates despite White House pressure", "https://www.kbtx.com/2026/12/10/fed-raises-interest-rates-despite-white-house-pressure/"),
      src("Central Banking — Fed raises rates", "https://www.centralbanking.com/node/7978186"),
    ],
    authorRole: "Mercados",
  },
  {
    at: PUB, eventDate: ev("08"), slug: "schumer-se-retira-ocasio-cortez-senado-2028", kind: "noticia",
    title: "Schumer anuncia su retiro y Ocasio-Cortez lanza su candidatura al Senado para 2028",
    subtitle: "El líder demócrata dejará el cargo al terminar su periodo, en enero de 2029; la congresista descarta, por ahora, buscar la presidencia.",
    category: "estados-unidos-canada", regions: ["estados-unidos-canada"], countries: ["USA"], tags: ["Estados Unidos", "Partido Demócrata", "Senado", "elecciones 2028"],
    summary: [
      "Chuck Schumer anunció el 6 de diciembre que no buscará la reelección en 2028.",
      "Alexandria Ocasio-Cortez anunció el 8 de diciembre, en un video, que competirá por ese escaño de Nueva York.",
      "Con ello deja de lado una posible candidatura presidencial.",
    ],
    body: `[HECHO] El senador Chuck Schumer, líder de los demócratas en el Senado de Estados Unidos, anunció el 6 de diciembre que se retirará al concluir su mandato, en enero de 2029, según OPB y ABC7.

[HECHO] Dos días después, la representante Alexandria Ocasio-Cortez anunció en un video que buscará el escaño de Nueva York en la elección de 2028, informaron KPBS, Al Jazeera y PBS NewsHour.

[HECHO] Con esa decisión, Ocasio-Cortez descartó competir por la candidatura presidencial demócrata de 2028.

[ANÁLISIS] El relevo llega semanas después de que los demócratas recuperaran el control de ambas cámaras en las elecciones intermedias de noviembre, y marca un cambio generacional en el partido.`,
    whyItMatters: "El liderazgo demócrata en el Senado influye en comercio, migración y en la relación con México.",
    heroImage: null,
    sources: [
      src("OPB — Democratic leader Chuck Schumer to retire at the end of 2028", "https://www.opb.org/article/2026/12/06/democratic-leader-chuck-schumer-to-retire-at-the-end-of-2028/"),
      src("ABC7 — Sen. Chuck Schumer won't stand for reelection in 2028", "https://abc7news.com/story/sen-chuck-schumer-stand-reelection-2028-office-says/20125102/"),
      src("KPBS — Ocasio-Cortez says she will run for U.S. Senate", "https://www.kpbs.org/news/politics/2026/12/08/alexandria-ocasio-cortez-says-she-will-run-for-u-s-senate"),
      src("Al Jazeera — AOC announces 2028 Senate bid", "https://www.aljazeera.com/news/2026/12/8/aoc-announces-2028-senate-bid-following-schumer-retirement-news"),
      src("PBS NewsHour — Ocasio-Cortez announces 2028 Senate campaign", "https://www.pbs.org/newshour/politics/ocasio-cortez-announces-2028-senate-campaign-to-replace-schumer"),
    ],
    authorRole: "Internacional",
  },
  {
    at: PUB, eventDate: ev("14"), slug: "trump-amenaza-vetar-ndaa-limites-iran", kind: "noticia",
    title: "Trump amenaza con vetar la ley de defensa por los límites a operaciones contra Irán",
    subtitle: "La Ley de Autorización de Defensa Nacional contempla 1.15 billones de dólares.",
    category: "defensa", regions: ["estados-unidos-canada", "medio-oriente"], countries: ["USA", "IRN"], tags: ["NDAA", "Irán", "Congreso", "defensa"],
    summary: [
      "El presidente Trump señaló el 14 de diciembre que podría vetar la NDAA.",
      "Objeta las restricciones que el Congreso incluyó sobre operaciones militares contra Irán.",
      "La ley autoriza un gasto de defensa de 1.15 billones de dólares.",
    ],
    body: `[HECHO] Donald Trump advirtió el 14 de diciembre que podría vetar la Ley de Autorización de Defensa Nacional (NDAA) por las restricciones que el Congreso incluyó a las operaciones militares contra Irán, según The Defense Post, bdnews24 y Bloomberg Government.

[HECHO] El proyecto autoriza un gasto de alrededor de 1.15 billones de dólares (1.15 trillion, en la escala estadounidense).

[HECHO] La amenaza coincidió con un ataque con drones reivindicado por Irán contra una base aérea en Kuwait utilizada por fuerzas estadounidenses, reportado por Stars and Stripes.

[ANÁLISIS] El choque refleja la nueva correlación de fuerzas: tras las elecciones intermedias, el Congreso busca acotar los poderes de guerra del Ejecutivo. Un veto obligaría a reunir dos tercios en ambas cámaras para superarlo.`,
    whyItMatters: "La NDAA fija las prioridades del gasto militar estadounidense y, este año, los límites a la guerra con Irán.",
    heroImage: null,
    sources: [
      src("The Defense Post — Trump signals veto of defense bill", "https://thedefensepost.com/2026/12/14/trump-signals-veto-defense-bill/"),
      src("bdnews24 — Trump signals possible veto", "https://bdnews24.com/world/americas/6gr6u8wl1z"),
      src("Bloomberg Government — Trump signals possible veto of key defense bill over Iran limits", "https://news.bgov.com/bloomberg-government-news/trump-signals-possible-veto-of-key-defense-bill-over-iran-limits"),
      src("Stars and Stripes — Iran, Trump veto threat and Kuwait drone attack", "https://www.stripes.com/theaters/middle_east/2026-12-14/iran-trump-veto-ndaa-drone-attack-kuwait-23755321.html"),
    ],
    authorRole: "Internacional",
  },
  // ───────────── MUNDO ─────────────
  {
    at: PUB, eventDate: ev("14"), slug: "iran-ataque-drones-base-ali-al-salem-kuwait", kind: "noticia",
    title: "Irán reivindica un ataque con drones contra la base aérea Ali Al Salem, en Kuwait",
    subtitle: "Kuwait informó que interceptó drones; el Comando Central de EE. UU. no había comentado.",
    category: "geopolitica", regions: ["medio-oriente"], countries: ["KWT", "IRN", "USA"], tags: ["Irán", "Kuwait", "drones", "Golfo Pérsico"],
    summary: [
      "La Guardia Revolucionaria iraní se atribuyó un ataque con drones contra la base Ali Al Salem el 14 de diciembre.",
      "La base es utilizada por fuerzas de Estados Unidos.",
      "Kuwait dijo haber interceptado drones; no se informó de víctimas confirmadas por dos fuentes.",
    ],
    body: `[HECHO] El Cuerpo de la Guardia Revolucionaria Islámica de Irán reivindicó el 14 de diciembre un ataque con drones contra la base aérea Ali Al Salem, en Kuwait, que utilizan fuerzas estadounidenses, según Al Jazeera, Scripps News y Stars and Stripes.

[HECHO] Las autoridades kuwaitíes informaron que interceptaron drones. Al momento de los reportes, el Comando Central de EE. UU. (CENTCOM) no había comentado.

[HECHO] Al Jazeera señaló que no es la primera vez que esa base es blanco de ataques iraníes.

[ANÁLISIS] El ataque ocurre mientras en Washington se discute cuánto margen dar al Ejecutivo para operar contra Irán, y en un mercado petrolero sensible a cualquier incidente en el Golfo.`,
    whyItMatters: "Cualquier escalada en el Golfo Pérsico afecta el precio del petróleo y las rutas de navegación.",
    mexicoImpact: "Los vaivenes del crudo impactan los ingresos petroleros y el precio de los combustibles en México.",
    mapEvent: { lat: 29.35, lng: 47.52, kind: "conflicto", label: "Base aérea Ali Al Salem" },
    heroImage: null,
    sources: [
      src("Al Jazeera — Why has Iran struck Kuwait's airbase again?", "https://www.aljazeera.com/news/2026/12/14/why-has-iran-struck-kuwaits-airbase-again"),
      src("Scripps News — Iran claims a drone attack on a Kuwaiti air base used by the US", "https://www.scrippsnews.com/us-news/iran-war/iran-claims-a-drone-attack-on-a-kuwaiti-air-base-used-by-the-us-military"),
      src("Stars and Stripes — Drone attack on Kuwait", "https://www.stripes.com/theaters/middle_east/2026-12-14/iran-trump-veto-ndaa-drone-attack-kuwait-23755321.html"),
    ],
    authorRole: "Internacional",
  },
  {
    at: PUB, eventDate: ev("02"), slug: "ataque-drones-kiev-embajada-alemana-opera-nacional", kind: "noticia",
    title: "Un ataque ruso con drones daña la embajada de Alemania y la Ópera Nacional en Kiev",
    subtitle: "Al menos 10 personas murieron en la capital ucraniana; Berlín convocó al embajador ruso.",
    category: "geopolitica", regions: ["rusia-ucrania", "europa"], countries: ["UKR", "RUS", "DEU"], tags: ["Ucrania", "Rusia", "Alemania", "drones"],
    summary: [
      "El ataque del 2 de diciembre dejó al menos 10 muertos en Kiev.",
      "Un dron cayó cerca de la embajada de Alemania, que resultó dañada; la Ópera Nacional sufrió daños graves.",
      "Alemania convocó al embajador de Rusia.",
    ],
    body: `[HECHO] Un ataque ruso con drones contra Kiev el 2 de diciembre dejó al menos 10 personas muertas, según Euronews, Irish Examiner y Saudi Gazette.

[HECHO] Uno de los drones se estrelló cerca de la embajada de Alemania, que sufrió daños, y el edificio de la Ópera Nacional de Ucrania resultó gravemente dañado.

[HECHO] El gobierno alemán convocó al embajador de Rusia en Berlín, informó LBC.

[ANÁLISIS] El daño a una sede diplomática de un país de la OTAN eleva el costo político de los ataques sobre la capital, en un momento en que se discuten treguas navideñas.`,
    whyItMatters: "Los ataques contra infraestructura civil y diplomática marcan el tono de cualquier negociación de paz.",
    mapEvent: { lat: 50.45, lng: 30.52, kind: "conflicto", label: "Kiev" },
    heroImage: null,
    sources: [
      src("Euronews — Russian drone crashes near German embassy in Kyiv", "https://www.euronews.com/2026/12/02/russian-drone-crashes-near-german-embassy-in-kyiv-damaging-nearby-opera-house"),
      src("Irish Examiner — Kyiv attack", "https://www.irishexaminer.com/world/arid-41945697.html"),
      src("Saudi Gazette — Kyiv drone attack", "https://saudigazette.com.sa/article/666710"),
      src("LBC — Germany summons Russian ambassador", "https://www.lbc.co.uk/article/germany-summons-russian-ambassador-kyiv-5HjdnyG_2/"),
    ],
    authorRole: "Internacional",
  },
  {
    at: PUB, eventDate: ev("08"), slug: "china-superavit-comercial-record-noviembre-2026", kind: "noticia",
    title: "China dispara sus exportaciones 30.2% en noviembre y va a un superávit comercial récord",
    subtitle: "El superávit del mes fue de 117,500 millones de dólares; de enero a noviembre suma 1.16 billones.",
    category: "comercio", regions: ["china-asia-pacifico"], countries: ["CHN", "USA", "MEX"], tags: ["China", "comercio", "exportaciones"],
    summary: [
      "Las exportaciones chinas crecieron 30.2% anual en noviembre y las importaciones 41.8%.",
      "El superávit de noviembre fue de 117,500 millones de dólares.",
      "En once meses, el superávit acumulado llega a 1.16 billones de dólares.",
    ],
    body: `[HECHO] Las exportaciones de China aumentaron 30.2% anual en noviembre y las importaciones 41.8%, según los datos de aduanas difundidos el 8 de diciembre y recogidos por AP (vía AJC), South China Morning Post y Business Today.

[HECHO] El superávit comercial de noviembre fue de 117,500 millones de dólares y el acumulado de enero a noviembre alcanzó 1.16 billones de dólares (1.16 trillion), encaminado a un récord anual.

[ANÁLISIS] El superávit chino es el telón de fondo de las tensiones comerciales globales: Estados Unidos lo cita para justificar aranceles y presiona a socios como México para frenar la entrada de productos chinos.`,
    whyItMatters: "El excedente chino alimenta disputas comerciales que alcanzan a México dentro del T-MEC.",
    mexicoImpact: "Washington vigila la capacidad manufacturera y las importaciones de origen chino en México.",
    heroImage: null,
    sources: [
      src("AP vía AJC — China's trade surplus on track for a record year", "https://www.ajc.com/news/2026/12/chinas-trade-surplus-is-on-track-for-a-record-year-as-november-exports-soar/", "agencia"),
      src("South China Morning Post — China trade data, noviembre", "https://scmp.com/economy/china-economy/article/3377216/china-exports-jump-302-imports-surge-418-november-trade-surplus-nears-record"),
      src("Business Today — China's trade surplus soars to record high", "https://www.businesstoday.com.my/2026/12/08/chinas-trade-surplus-soars-to-record-high-as-exports-remain-resilient/"),
    ],
    authorRole: "Economía",
  },
  {
    at: PUB, eventDate: ev("08"), slug: "oms-ebola-rdc-podria-empeorar-diciembre", kind: "noticia",
    title: "La OMS advierte que el brote de ébola en el Congo podría empeorar",
    subtitle: "El brote suma alrededor de 12,500 casos y 6,200 muertes; es emergencia sanitaria internacional desde mayo.",
    category: "geopolitica", regions: ["africa"], countries: ["COD"], tags: ["ébola", "OMS", "salud global", "República Democrática del Congo"],
    summary: [
      "La OMS alertó el 8 de diciembre que el brote en la República Democrática del Congo podría agravarse por los combates en la zona.",
      "Hasta el 2 de diciembre se contaban cerca de 12,500 casos y 6,200 muertes.",
      "La OMS lo declaró emergencia de salud pública de importancia internacional el 17 de mayo.",
    ],
    body: `[HECHO] La Organización Mundial de la Salud advirtió el 8 de diciembre que el brote de ébola en la República Democrática del Congo podría empeorar debido a los enfrentamientos armados que dificultan la respuesta sanitaria, según Al Jazeera.

[HECHO] Con datos al 2 de diciembre, el brote acumulaba alrededor de 12,500 casos y 6,200 muertes, de acuerdo con el Centro Europeo para la Prevención y el Control de Enfermedades (ECDC) y la OMS.

[HECHO] La OMS lo declaró emergencia de salud pública de importancia internacional el 17 de mayo de 2026.

[ANÁLISIS] El conflicto en el este del país impide rastrear contactos y vacunar, dos herramientas que en brotes anteriores lograron contener el virus.`,
    whyItMatters: "Es una de las peores epidemias de ébola registradas y una emergencia sanitaria internacional.",
    mexicoImpact: "El riesgo para México es bajo, pero los protocolos de vigilancia en aeropuertos siguen activos.",
    mapEvent: { lat: 0.5, lng: 29.2, kind: "tension", label: "Brote de ébola, RDC" },
    heroImage: null,
    sources: [
      src("Al Jazeera — Ebola outbreak set to worsen in DRC amid ongoing clashes, WHO warns", "https://www.aljazeera.com/news/2026/12/8/ebola-outbreak-set-to-worsen-in-drc-amid-ongoing-clashes-who-warns"),
      src("ECDC — Ebola, República Democrática del Congo, 10 dic 2026", "https://www.ecdc.europa.eu/en/public-health-events/2026-eip-00026/2026-12-10", "oficial"),
      src("OMS — Ebola outbreak, DRC 2026", "https://www.who.int/emergencies/situations/ebola-outbreak---drc-2026", "oficial"),
    ],
    authorRole: "Internacional",
  },
];

export function buildDecemberArticles(): Article[] {
  return buildFrom(dic, "n-202612-arch").map((a) => ({ ...a, authorName: DESK }));
}
