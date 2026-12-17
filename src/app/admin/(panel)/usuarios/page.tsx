import { redirect } from "next/navigation";
import UsersManager from "@/components/admin/UsersManager";
import { repo } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { can } from "@/lib/workflow";

export default async function Users() {
  const user = (await getSessionUser())!;
  if (!can.manageUsers(user.role)) redirect("/admin");
  const users = (await repo().listUsers()).map(({ passwordHash: _p, ...u }) => u);
  return (
    <div>
      <h1 className="headline mb-6 text-3xl">Usuarios y permisos</h1>
      <UsersManager users={users} me={user.id} />
    </div>
  );
}
