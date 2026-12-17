import { redirect } from "next/navigation";
import CategoriesEditor from "@/components/admin/CategoriesEditor";
import { repo } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { can } from "@/lib/workflow";

export default async function Categories() {
  const user = (await getSessionUser())!;
  if (!can.manageCategories(user.role)) redirect("/admin");
  return (
    <div>
      <h1 className="headline mb-6 text-3xl">Categorías</h1>
      <CategoriesEditor initial={await repo().listCategories()} />
    </div>
  );
}
