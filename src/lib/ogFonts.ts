import "server-only";
import fs from "node:fs/promises";
import path from "node:path";

const dir = (pkg: string) => path.join(process.cwd(), "node_modules", "@fontsource", pkg, "files");
let cache: { name: string; data: ArrayBuffer; weight: 400 | 600 | 700; style: "normal" }[] | null = null;

/** Fuentes (WOFF) para renderizar imágenes con next/og. */
export async function ogFonts() {
  if (cache) return cache;
  const load = async (pkg: string, file: string) => {
    const b = await fs.readFile(path.join(dir(pkg), file));
    return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
  };
  cache = [
    { name: "Serif", data: await load("source-serif-4", "source-serif-4-latin-600-normal.woff"), weight: 600, style: "normal" },
    { name: "Serif", data: await load("source-serif-4", "source-serif-4-latin-700-normal.woff"), weight: 700, style: "normal" },
    { name: "Sans", data: await load("ibm-plex-sans", "ibm-plex-sans-latin-400-normal.woff"), weight: 400, style: "normal" },
    { name: "Sans", data: await load("ibm-plex-sans", "ibm-plex-sans-latin-600-normal.woff"), weight: 600, style: "normal" },
    { name: "Sans", data: await load("ibm-plex-sans", "ibm-plex-sans-latin-700-normal.woff"), weight: 700, style: "normal" },
  ];
  return cache;
}
