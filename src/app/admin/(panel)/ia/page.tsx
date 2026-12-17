import DraftQueue from "@/components/admin/DraftQueue";
import { repo } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { aiProvider, DRAFT_KIND_LABEL } from "@/lib/ai";
import { can } from "@/lib/workflow";

export default async function AIQueue() {
  const user = (await getSessionUser())!;
  const r = repo();
  const [drafts, { items }] = await Promise.all([r.listDrafts(), r.listArticles({ sort: "updated", limit: 100 })]);
  const sorted = [...drafts.filter((d) => d.status === "pendiente"), ...drafts.filter((d) => d.status !== "pendiente")];
  return (
    <div>
      <h1 className="headline text-3xl">Cola de contenido generado con IA</h1>
      <p className="meta mb-6 mt-1">Borradores recibidos de n8n/Make (/api/v1/ingest) o generados aquí. Los artículos completos se crean como notas en «Redacción» con fuentes sin verificar y requieren aprobación humana explícita.</p>
      <DraftQueue drafts={sorted} labels={DRAFT_KIND_LABEL} canApprove={can.approveAI(user.role)} articles={items.map((a) => ({ id: a.id, title: a.title || "(sin titular)" }))} aiReady={!!aiProvider()} />
    </div>
  );
}
