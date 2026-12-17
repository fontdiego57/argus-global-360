// Cliente HTTP con tiempo límite y tamaño máximo. El contenido externo se trata como no confiable.
const UA = "ArgusRadar/1.0 (+https://argus-global-360.netlify.app/radar)";

export async function fetchText(url: string, { timeoutMs = 6000, maxBytes = 3_000_000 } = {}): Promise<string> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { "user-agent": UA, accept: "*/*" }, cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const len = Number(res.headers.get("content-length") || 0);
    if (len > maxBytes) throw new Error(`Respuesta demasiado grande (${len} bytes)`);
    const text = await res.text();
    if (text.length > maxBytes) throw new Error("Respuesta demasiado grande");
    return text;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchJson<T = unknown>(url: string, opts?: { timeoutMs?: number; maxBytes?: number }): Promise<T> {
  const text = await fetchText(url, opts);
  return JSON.parse(text) as T;
}

/** Extrae el contenido de una etiqueta XML simple (con o sin prefijo de espacio de nombres). */
export function xmlTag(block: string, tag: string): string | undefined {
  const re = new RegExp(`<${tag.replace(":", "\\:")}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag.replace(":", "\\:")}>`, "i");
  const m = re.exec(block);
  return m ? m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").trim() : undefined;
}

export function xmlItems(xml: string): string[] {
  return xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? [];
}
