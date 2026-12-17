/**
 * «Formato Argus»: formato de texto sencillo para el cuerpo de las notas.
 * Los párrafos se separan con una línea en blanco. Prefijos disponibles:
 *
 *   ## Subtítulo
 *   [HECHO] Texto de un hecho confirmado.
 *   [DECLARACIÓN: Nombre, cargo] Lo que dijo la persona.
 *   [EN DESARROLLO] Información aún no confirmada / en evolución.
 *   [ANÁLISIS] Interpretación editorial.
 *   > Cita textual — Autor
 *   [IMAGEN: url | pie de foto | crédito | licencia]
 *   [VIDEO: url | título]
 *   [GRÁFICA: Título | Etiqueta 1=10, Etiqueta 2=20 | Fuente | unidad]
 *   [MAPA: lat, lng | etiqueta]
 *
 * Dentro del texto: **negritas**, *cursivas* y [texto](https://enlace).
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "fact"; text: string }
  | { type: "statement"; who: string; text: string }
  | { type: "developing"; text: string }
  | { type: "analysis"; text: string }
  | { type: "quote"; text: string; who?: string }
  | { type: "image"; url: string; caption: string; credit: string; license: string }
  | { type: "video"; url: string; title: string }
  | { type: "chart"; title: string; data: { label: string; value: number }[]; source: string; unit: string }
  | { type: "map"; lat: number; lng: number; label: string };

const strip = (s: string) => s.trim();

export function parseMarkup(src: string): Block[] {
  const chunks = (src || "").replace(/\r\n/g, "\n").split(/\n\s*\n/).map(strip).filter(Boolean);
  const blocks: Block[] = [];
  for (const c of chunks) {
    const one = c.replace(/\n/g, " ");
    let m: RegExpMatchArray | null;
    if ((m = c.match(/^##\s+(.+)$/s))) blocks.push({ type: "h", text: m[1].trim() });
    else if ((m = one.match(/^\[HECHO\]\s*(.+)$/i))) blocks.push({ type: "fact", text: m[1] });
    else if ((m = one.match(/^\[DECLARACI[OÓ]N:\s*([^\]]+)\]\s*(.+)$/i))) blocks.push({ type: "statement", who: m[1].trim(), text: m[2] });
    else if ((m = one.match(/^\[EN DESARROLLO\]\s*(.+)$/i))) blocks.push({ type: "developing", text: m[1] });
    else if ((m = one.match(/^\[AN[AÁ]LISIS\]\s*(.+)$/i))) blocks.push({ type: "analysis", text: m[1] });
    else if ((m = one.match(/^\[IMAGEN:\s*([^\]]+)\]$/i))) {
      const [url = "", caption = "", credit = "", license = ""] = m[1].split("|").map(strip);
      blocks.push({ type: "image", url, caption, credit, license });
    } else if ((m = one.match(/^\[VIDEO:\s*([^\]]+)\]$/i))) {
      const [url = "", title = ""] = m[1].split("|").map(strip);
      blocks.push({ type: "video", url, title });
    } else if ((m = one.match(/^\[GR[AÁ]FICA:\s*([^\]]+)\]$/i))) {
      const [title = "", raw = "", source = "", unit = ""] = m[1].split("|").map(strip);
      const data = raw
        .split(",")
        .map((p) => p.split("=").map(strip))
        .filter((p) => p.length === 2 && !Number.isNaN(Number(p[1])))
        .map(([label, value]) => ({ label, value: Number(value) }));
      blocks.push({ type: "chart", title, data, source, unit });
    } else if ((m = one.match(/^\[MAPA:\s*([-\d.]+)\s*,\s*([-\d.]+)\s*(?:\|\s*([^\]]*))?\]$/i))) {
      blocks.push({ type: "map", lat: Number(m[1]), lng: Number(m[2]), label: (m[3] || "").trim() });
    } else if (c.startsWith(">")) {
      const text = c.split("\n").map((l) => l.replace(/^>\s?/, "")).join(" ");
      const [q, who] = text.split(/\s+[—–]\s+(?=[^—–]+$)/);
      blocks.push({ type: "quote", text: q.trim(), who: who?.trim() });
    } else blocks.push({ type: "p", text: one });
  }
  return blocks;
}

/** Convierte formato en línea a HTML seguro (escapa todo antes). */
export function inlineHtml(text: string): string {
  const esc = text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
  return esc
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
}

export function markupToPlain(src: string): string {
  return parseMarkup(src)
    .map((b) => ("text" in b ? b.text : "title" in b ? b.title : ""))
    .join("\n\n")
    .replace(/\*\*?|\[([^\]]+)\]\([^)]+\)/g, (_, t) => t ?? "");
}
