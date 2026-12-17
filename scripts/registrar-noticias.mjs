// Genera src/data/daily/bundled.ts con todos los días de content/noticias/*.json.
// Corre antes de cada build (prebuild): así el sitio publicado lleva una copia de respaldo
// de las noticias, aunque la página las lea de GitHub al momento.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dir = path.join(root, "content", "noticias");
const days = fs.readdirSync(dir).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort();
const lines = [
  "// ARCHIVO GENERADO por scripts/registrar-noticias.mjs (npm run registrar-noticias). No editar a mano.",
  "// Copia de respaldo de content/noticias/*.json incluida en el build.",
  ...days.map((f) => `import d${f.slice(0, 10).replace(/-/g, "")} from "../../../content/noticias/${f}";`),
  "",
  "export const BUNDLED_DAYS: [string, unknown][] = [",
  ...days.map((f) => `  ["${f.slice(0, 10)}", d${f.slice(0, 10).replace(/-/g, "")}],`),
  "];",
  "",
];
fs.writeFileSync(path.join(root, "src", "data", "daily", "bundled.ts"), lines.join("\n"));
console.log(`noticias: ${days.length} día(s) registrados`);
