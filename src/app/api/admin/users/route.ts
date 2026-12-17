import { z } from "zod";
import { handle, ok } from "@/lib/api";
import { createUser, requireUser } from "@/lib/auth";
import { repo } from "@/lib/db";
import { can } from "@/lib/workflow";

export const GET = handle(async () => {
  await requireUser(can.manageUsers);
  return ok((await repo().listUsers()).map(({ passwordHash: _p, ...u }) => u));
});

export const POST = handle(async (req: Request) => {
  await requireUser(can.manageUsers);
  const p = z.object({ email: z.string().email(), name: z.string().min(1).max(120), role: z.enum(["admin", "editor", "reportero", "colaborador"]), password: z.string().min(10).max(200) }).parse(await req.json());
  const { passwordHash: _p, ...u } = await createUser(p);
  return ok(u, 201);
});
