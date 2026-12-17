import fs from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { buildSeedArticles } from "@/data/seed";
import { commonsPhoto, FREE_LICENSE } from "@/data/news";
import { FOTO_POR_NOTA } from "@/data/fotos-notas";
import { FOTOS_LOCALES } from "@/data/fotos-locales";
import { seedsFromJson } from "@/data/daily/json";

const ok = {
  archivo: "Mexico City Zocalo.jpg",
  url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Mexico_City_Zocalo.jpg/1280px-Mexico_City_Zocalo.jpg",
  autor: "SElefant",
  licencia: "CC BY-SA 3.0",
  alt: "Zócalo",
  pie: "Zócalo. Foto de archivo.",
};

describe("fotos de las notas", () => {
  test("ninguna foto se repite entre notas", () => {
    const urls = buildSeedArticles().map((a) => a.heroImage?.url).filter(Boolean) as string[];
    const dup = urls.filter((u, i) => urls.indexOf(u) !== i);
    expect(dup).toEqual([]);
  });

  test("cada foto asignada es válida (Commons, licencia libre, autor)", () => {
    for (const [slug, f] of Object.entries(FOTO_POR_NOTA)) {
      expect(commonsPhoto(f), slug).not.toBeNull();
    }
  });

  test("las fotos marcadas como locales existen en public/fotos/notas", () => {
    for (const slug of FOTOS_LOCALES) {
      const f = path.join(process.cwd(), "public/fotos/notas", `${slug}.jpg`);
      expect(fs.existsSync(f) && fs.statSync(f).size > 10_000, slug).toBe(true);
    }
  });

  test("toda nota con foto acredita autor y licencia libre", () => {
    for (const a of buildSeedArticles()) {
      if (!a.heroImage) continue;
      expect(a.heroImage.credit, a.slug).toBeTruthy();
      expect(FREE_LICENSE.test(a.heroImage.license), `${a.slug}: ${a.heroImage.license}`).toBe(true);
    }
  });

  test("rechaza fotos fuera de Commons o sin licencia libre", () => {
    expect(commonsPhoto(ok)).not.toBeNull();
    expect(commonsPhoto({ ...ok, url: "https://example.com/x.jpg" })).toBeNull();
    expect(commonsPhoto({ ...ok, licencia: "All rights reserved" })).toBeNull();
    expect(commonsPhoto({ ...ok, licencia: "CC BY-NC 4.0" })).toBeNull();
    expect(commonsPhoto({ ...ok, autor: "" })).toBeNull();
    expect(commonsPhoto({ ...ok, url: ok.url + '" onerror="x' })).toBeNull();
  });

  test("las notas en JSON aceptan su propia foto de Commons", () => {
    const base = {
      at: "2026-12-18T10:00:00Z", slug: "nota-prueba-foto", title: "T", subtitle: "S", body: "[HECHO] x", category: "economia",
      sources: [{ name: "A", url: "https://a.com/1" }, { name: "B", url: "https://b.com/2" }],
    };
    const [s] = seedsFromJson([{ ...base, heroImage: ok }], "2026-12-18");
    expect(s?.heroImage?.url).toBe(ok.url);
    expect(s?.heroImage?.license).toBe("CC BY-SA 3.0");
    const [bad] = seedsFromJson([{ ...base, heroImage: { ...ok, licencia: "Copyrighted" } }], "2026-12-18");
    expect(bad?.heroImage ?? null).toBeNull();
  });
});
