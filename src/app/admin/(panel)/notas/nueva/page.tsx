import ArticleEditor from "@/components/admin/ArticleEditor";
import { getSessionUser } from "@/lib/auth";
import { blankArticle } from "@/lib/articles";
import { repo } from "@/lib/db";

export default async function NewNote() {
  const user = (await getSessionUser())!;
  const cats = await repo().listCategories();
  return <ArticleEditor initial={blankArticle(user)} role={user.role} categories={cats} revisions={[]} isNew />;
}
