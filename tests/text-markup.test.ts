import { describe, expect, it } from "vitest";
import { slugify, readingTime, excerpt } from "@/lib/text";
import { parseMarkup, inlineHtml } from "@/lib/markup";

describe("texto", () => {
  it("genera URLs amigables en español", () => {
    expect(slugify("¿Qué pasará con el T-MEC en 2026? Análisis")).toBe("que-pasara-con-el-t-mec-en-2026-analisis");
    expect(slugify("Niñez y señales")).toBe("ninez-y-senales");
  });
  it("calcula tiempo de lectura", () => {
    expect(readingTime("palabra ".repeat(440))).toBe(2);
    expect(readingTime("")).toBe(1);
  });
  it("recorta extractos sin cortar palabras", () => {
    expect(excerpt("uno dos tres cuatro cinco", 12)).toBe("uno dos…");
  });
});

describe("Formato Argus", () => {
  it("distingue hechos, declaraciones, desarrollo y análisis", () => {
    const b = parseMarkup("[HECHO] A\n\n[DECLARACIÓN: Ana, vocera] B\n\n[EN DESARROLLO] C\n\n[ANÁLISIS] D\n\n## Título\n\nTexto normal");
    expect(b.map((x) => x.type)).toEqual(["fact", "statement", "developing", "analysis", "h", "p"]);
    expect(b[1]).toMatchObject({ who: "Ana, vocera", text: "B" });
  });
  it("interpreta gráficas", () => {
    const [c] = parseMarkup("[GRÁFICA: Comercio | A=10, B=20.5 | INEGI | %]");
    expect(c).toMatchObject({ type: "chart", title: "Comercio", source: "INEGI", unit: "%", data: [{ label: "A", value: 10 }, { label: "B", value: 20.5 }] });
  });
  it("escapa HTML y solo permite enlaces http(s)", () => {
    const h = inlineHtml('<script>x</script> [ok](https://a.org) [mal](javascript:alert(1)) **b**');
    expect(h).not.toContain("<script>");
    expect(h).toContain('href="https://a.org"');
    expect(h).not.toContain('href="javascript');
    expect(h).toContain("<strong>b</strong>");
  });
});
