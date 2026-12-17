import { notFound } from "next/navigation";
import ArticleEditor from "@/components/admin/ArticleEditor";
import { getSessionUser } from "@/lib/auth";
import { repo } from "@/lib/db";

export default async function EditNote({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = (await getSessionUser())!;
  const r = repo();
  const [a, cats, revs] = await Promise.all([r.getArticle(id), r.listCategories(), r.listRevisions(id)]);
  if (!a) notFound();
  return <ArticleEditor key={a.id} initial={a} role={user.role} categories={cats} revisions={revs} isNew={false} />;
}
