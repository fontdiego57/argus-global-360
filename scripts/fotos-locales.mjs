// Genera src/data/fotos-locales.ts con las fotos de notas ya guardadas en public/fotos/notas.
import { readdirSync, writeFileSync, statSync } from "node:fs";
const dir = "public/fotos/notas";
const slugs = readdirSync(dir).filter((f) => f.endsWith(".jpg") && statSync(`${dir}/${f}`).size > 10_000).map((f) => f.slice(0, -4)).sort();
writeFileSync("src/data/fotos-locales.ts", `// Generado por scripts/fotos-locales.mjs: fotos de notas guardadas en public/fotos/notas.\nexport const FOTOS_LOCALES = new Set<string>(${JSON.stringify(slugs, null, 2)});\n`);
console.log(`${slugs.length} fotos locales`);
