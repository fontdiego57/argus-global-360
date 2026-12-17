import { beforeEach, describe, expect, it } from "vitest";
import { resetLocalDb, localRepo } from "@/lib/db/local";
import { createArticle, transitionArticle, updateArticle, approveAI, mostRead, publicQuery } from "@/lib/articles";
import { ingest } from "@/lib/ingest";
import type { SessionUser } from "@/lib/types";

const editor: SessionUser = { id: "e1", email: "e@x.mx", name: "Editora", role: "editor" };
const reporter: SessionUser = { id: "r1", email: "r@x.mx", name: "Reportero", role: "reportero" };

describe("servicio editorial (almacén local)", () => {
  beforeEach(() => resetLocalDb(false));

  it("crea, verifica fuentes y publica registrando historial", async () => {
    const a = await createArticle({ title: "Nota de prueba", summary: ["x"], body: "[HECHO] y", category: "economia" }, reporter);
    expect(a.slug).toBe("nota-de-prueba");
    const src = { id: "s1", name: "Banxico", url: "https://www.banxico.org.mx", type: "oficial" as const, verified: true };
    const r1 = await updateArticle(a.id, { sources: [src] }, reporter);
    expect(r1.sources[0].verified).toBe(false); // un reportero no puede verificar
    const r2 = await updateArticle(a.id, { sources: [src] }, editor);
    expect(r2.sources[0].verifiedBy).toBe("Editora");
    const res = await transitionArticle(a.id, "publicada", editor);
    expect(res.ok).toBe(true);
    const revs = await localRepo.listRevisions(a.id);
    expect(revs.length).toBeGreaterThanOrEqual(3);
    expect((await publicQuery({})).items.map((x) => x.id)).toContain(a.id);
  });

  it("las correcciones públicas quedan en la nota", async () => {
    const a = await createArticle({ title: "Con error", body: "b" }, editor);
    const r = await updateArticle(a.id, {}, editor, { publicCorrection: "Se corrigió una cifra." });
    expect(r.corrections).toHaveLength(1);
  });

  it("la ingesta de IA crea borrador que no puede publicarse sin aprobación", async () => {
    const r = await ingest({ kind: "articulo", title: "Borrador IA", content: "[HECHO] z", summary: ["s"], origin: "n8n", externalId: "ext-1", sources: [{ name: "F", url: "https://f.org", type: "oficial" }] });
    expect(r.duplicate).toBe(false);
    const art = (await localRepo.getArticle(r.draft.articleId!))!;
    expect(art.aiGenerated).toBe(true);
    expect(art.status).toBe("redaccion");
    expect(art.sources[0].verified).toBe(false);
    await updateArticle(art.id, { sources: art.sources.map((s) => ({ ...s, verified: true })) }, editor);
    const blocked = await transitionArticle(art.id, "publicada", editor);
    expect(blocked.ok).toBe(false);
    await approveAI(art.id, editor);
    expect((await transitionArticle(art.id, "publicada", editor)).ok).toBe(true);
    // idempotencia
    expect((await ingest({ kind: "articulo", title: "Borrador IA", content: "x", origin: "n8n", externalId: "ext-1", sources: [{ name: "F", url: "https://f.org", type: "oficial" }] })).duplicate).toBe(true);
  });

  it("«más leídas» no inventa datos cuando no hay lecturas suficientes", async () => {
    const r = await mostRead();
    expect(r.real).toBe(false);
    expect(r.items).toHaveLength(0);
  });
});
