#!/usr/bin/env node
/**
 * Busca en Wikimedia Commons fotos con LICENCIA LIBRE para una nota y descarta las ya usadas.
 *   node scripts/buscar-foto.mjs "Palacio Nacional Ciudad de México"
 * Imprime candidatas con el bloque `heroImage` listo; solo falta escribir `alt` y `pie` propios.
 * Gratis: usa la API pública de Commons (sin llave).
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const q = process.argv.slice(2).join(" ").trim();
if (!q) {
  console.error('Uso: node scripts/buscar-foto.mjs "tema o lugar"');
  process.exit(1);
}
const FREE = /^(CC0( 1\.0)?|Public domain|Dominio público|PD[- ][A-Za-z0-9 .-]+|CC BY(-SA)? [1-4]\.0( [A-Za-z]{2,3})?)$/i;
const clean = (s = "") => s.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();

// Fotos ya usadas (no se repiten).
const used = new Set();
const dir = "content/noticias";
for (const f of readdirSync(dir)) if (f.endsWith(".json")) for (const m of readFileSync(join(dir, f), "utf8").matchAll(/"url":\s*"(https:\/\/upload\.wikimedia\.org[^"]+)"/g)) used.add(m[1]);
for (const m of readFileSync("src/data/fotos-notas.ts", "utf8").matchAll(/url:\s*"(https:\/\/upload\.wikimedia\.org[^"]+)"/g)) used.add(m[1]);

const params = new URLSearchParams({
  action: "query", format: "json", generator: "search", gsrnamespace: "6", gsrsearch: `${q} filetype:bitmap`, gsrlimit: "20",
  prop: "imageinfo", iiprop: "url|extmetadata|size|mime", iiurlwidth: "1280",
});
let data;
for (let i = 0; i < 5; i++) {
  const r = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { headers: { "User-Agent": "ArgusNoticias/1.0 (busqueda de fotos libres)" } });
  data = await r.json().catch(() => ({}));
  if (!data.error && r.ok) break;
  await new Promise((res) => setTimeout(res, 4000 * (i + 1))); // Commons a veces responde "too busy"
}
const pages = Object.values(data?.query?.pages ?? {}).sort((a, b) => a.index - b.index);
let n = 0;
for (const p of pages) {
  const ii = p.imageinfo?.[0];
  if (!ii || ii.mime !== "image/jpeg" || ii.width < 1000 || ii.width < ii.height) continue;
  const m = ii.extmetadata ?? {};
  const licencia = clean(m.LicenseShortName?.value);
  // Commons a veces da la miniatura en thumb.wikimedia.org con parámetros: se usa la ruta estable de upload.
  const url = String(ii.thumburl || "").replace("https://thumb.wikimedia.org/", "https://upload.wikimedia.org/").split("?")[0];
  if (!FREE.test(licencia) || used.has(url)) continue;
  const autor = clean(m.Artist?.value).slice(0, 120) || "Autor en Wikimedia Commons";
  console.log(`\n# ${++n}. ${clean(m.ImageDescription?.value).slice(0, 160)}`);
  console.log(JSON.stringify({ archivo: p.title.replace(/^File:/, ""), url, autor, licencia, alt: "…", pie: "… Foto de archivo." }));
  if (n >= 6) break;
}
if (!n) console.log("Sin candidatas libres y nuevas. Pruebe otra búsqueda (lugar, institución o tema).");
