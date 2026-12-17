import { z } from "zod";
import { handle, ok } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { repo } from "@/lib/db";
import { can } from "@/lib/workflow";

export const PATCH = handle(async (req: Request, { params }: { params: Promise<{ id: string }> }) => {
  const me = await requireUser(can.manageUsers);
  const id = (await params).id;
  const p = z.object({ role: z.enum(["admin", "editor", "reportero", "colaborador"]).optional(), active: z.boolean().optional(), name: z.string().max(120).optional() }).parse(await req.json());
  const users = await repo().listUsers();
  const u = users.find((x) => x.id === id);
  if (!u) return ok({ error: "No encontrado" }, 404);
  if (u.id === me.id && (p.active === false || (p.role && p.role !== "admin"))) throw new Error("No puedes desactivarte ni quitarte el rol de administrador a ti mismo.");
  await repo().saveUser({ ...u, ...p });
  return ok({ ok: true });
});
