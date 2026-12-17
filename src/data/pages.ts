/**
 * Textos de las páginas institucionales. Son plantillas iniciales: revíselos
 * con asesoría legal antes del lanzamiento (especialmente privacidad y términos).
 * «{SITE}» se reemplaza por el nombre configurado del medio.
 */
export interface InstitutionalPage {
  slug: string;
  title: string;
  intro: string;
  sections: { h: string; p: string[] }[];
}

export const PAGES: InstitutionalPage[] = [
  {
    slug: "quienes-somos",
    title: "Quiénes somos",
    intro: "{SITE} es un medio digital independiente especializado en geopolítica, actualidad internacional, política mexicana, economía, seguridad y tecnología, con una perspectiva mexicana y alcance internacional.",
    sections: [
      { h: "Nuestra misión", p: ["Explicar lo que ocurre en el mundo y por qué importa para México, con rigor, contexto y fuentes verificables."] },
      { h: "Independencia", p: ["Nuestras decisiones editoriales no dependen de anunciantes, patrocinadores, partidos ni gobiernos. Cualquier contenido patrocinado se identificará de forma explícita y separada del contenido periodístico."] },
      { h: "Equipo", p: ["El equipo editorial se presentará aquí con nombres, cargos y medios de contacto. (Complete esta sección antes del lanzamiento.)"] },
    ],
  },
  {
    slug: "politica-editorial",
    title: "Política editorial",
    intro: "Estos principios guían todo lo que publicamos.",
    sections: [
      { h: "Exactitud", p: ["Publicamos solo información que podemos respaldar con fuentes identificables. Cuando un dato no está confirmado, lo señalamos como «en desarrollo»."] },
      { h: "Separación entre hechos y opinión", p: ["Distinguimos visualmente los hechos confirmados, las declaraciones de las partes, la información en desarrollo y el análisis editorial."] },
      { h: "Equidad", p: ["Buscamos la versión de las partes involucradas cuando una nota las afecta, y la incluimos de forma fiel."] },
      { h: "Transparencia de fuentes", p: ["Cada nota enlaza a sus fuentes originales cuando es posible. El anonimato de una fuente se concede solo cuando existe riesgo y la información es de interés público, y siempre lo justifica un editor."] },
      { h: "Imágenes", p: ["Usamos únicamente fotografías y videos propios, autorizados o con licencias compatibles, y registramos autoría, procedencia y licencia. Nunca presentamos imágenes generadas por IA como fotografías reales de acontecimientos."] },
    ],
  },
  {
    slug: "metodologia",
    title: "Metodología de verificación",
    intro: "Ninguna nota se publica sin pasar por nuestro flujo editorial de nueve etapas.",
    sections: [
      { h: "Flujo editorial", p: ["1. Noticia detectada · 2. Investigación · 3. Redacción · 4. Verificación de fuentes · 5. Producción multimedia · 6. Pendiente de aprobación · 7. Aprobada · 8. Programada · 9. Publicada."] },
      { h: "Verificación de fuentes", p: ["Cada fuente se registra con su enlace, tipo (oficial, documento primario, agencia, medio, académica o datos) y estado de verificación. El sistema impide avanzar una nota más allá de la etapa de verificación mientras exista alguna fuente sin verificar.", "Priorizamos documentos primarios y fuentes oficiales; contrastamos con al menos una fuente independiente cuando el tema lo permite."] },
      { h: "Datos y gráficas", p: ["Las gráficas indican su fuente y unidad. Los indicadores económicos provienen de proveedores externos identificados; si no hay datos disponibles, lo indicamos en lugar de estimarlos."] },
    ],
  },
  {
    slug: "correcciones",
    title: "Política de correcciones",
    intro: "Cuando nos equivocamos, lo corregimos de forma visible.",
    sections: [
      { h: "Cómo corregimos", p: ["Las correcciones sustanciales se publican al final de la nota con fecha y hora, y se registran en el historial interno de cambios. La fecha de «Actualizado» refleja la última modificación.", "Los cambios menores de estilo u ortografía no generan una nota de corrección."] },
      { h: "Solicitar una corrección", p: ["Escríbenos al correo de contacto con el enlace de la nota, el dato que consideras erróneo y, si es posible, la fuente que lo respalda. Respondemos en un plazo máximo de 72 horas hábiles."] },
    ],
  },
  {
    slug: "uso-de-ia",
    title: "Uso de inteligencia artificial",
    intro: "Usamos herramientas de IA como apoyo, nunca como sustituto del criterio periodístico.",
    sections: [
      { h: "Para qué la usamos", p: ["Para proponer borradores, resúmenes, titulares alternativos, guiones de video y textos para redes sociales a partir de investigaciones y fuentes ya reunidas por la redacción."] },
      { h: "Supervisión humana obligatoria", p: ["Ningún contenido generado con IA se publica de forma automática. Todo borrador entra en una cola de revisión y requiere la aprobación explícita de un editor, que queda registrada.", "Las notas elaboradas con apoyo de IA lo indican al lector."] },
      { h: "Límites", p: ["No usamos IA para inventar fuentes, declaraciones, cifras o acontecimientos. No publicamos imágenes generadas por IA como si fueran fotografías documentales; cuando usamos una ilustración generada, se etiqueta claramente."] },
    ],
  },
  {
    slug: "privacidad",
    title: "Aviso de privacidad",
    intro: "Plantilla inicial conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (México). Debe revisarla un profesional antes de su publicación definitiva.",
    sections: [
      { h: "Responsable", p: ["{SITE}, con domicilio y datos de contacto que se indicarán en esta sección, es responsable del tratamiento de sus datos personales."] },
      { h: "Datos que recabamos", p: ["Correo electrónico (si se suscribe al boletín) y mensajes que nos envíe. Para estadísticas de lectura contamos visitas por nota sin cookies de rastreo ni identificadores personales."] },
      { h: "Finalidades", p: ["Enviar el boletín solicitado y atender solicitudes de contacto o corrección. No vendemos ni compartimos sus datos con terceros para fines publicitarios."] },
      { h: "Derechos ARCO", p: ["Puede ejercer sus derechos de acceso, rectificación, cancelación y oposición escribiendo al correo de contacto. Puede darse de baja del boletín en cualquier momento."] },
    ],
  },
  {
    slug: "terminos",
    title: "Términos y condiciones",
    intro: "Plantilla inicial. Revísela con asesoría legal antes del lanzamiento.",
    sections: [
      { h: "Uso del contenido", p: ["Los contenidos de {SITE} están protegidos por derechos de autor. Se permite citar fragmentos con atribución y enlace a la nota original. La reproducción total requiere autorización por escrito."] },
      { h: "Información financiera", p: ["Los indicadores económicos son informativos y pueden tener retraso; no constituyen asesoría ni recomendación de inversión."] },
      { h: "Enlaces externos", p: ["Enlazamos a fuentes externas para su verificación; no somos responsables de su contenido."] },
    ],
  },
  {
    slug: "contacto",
    title: "Contacto",
    intro: "Escríbenos para enviar información, solicitar una corrección o proponer una colaboración.",
    sections: [
      { h: "Redacción", p: ["Correo: {EMAIL}"] },
      { h: "Correcciones", p: ["Incluye el enlace de la nota y la fuente que respalda la corrección. Consulta nuestra política de correcciones."] },
      { h: "Información sensible", p: ["Si deseas compartir información de forma confidencial, indícalo en tu primer mensaje y te propondremos un canal seguro."] },
    ],
  },
];
