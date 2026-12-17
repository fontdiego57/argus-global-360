import { z } from "zod";
import { repo } from "@/lib/db";
import { handle, ok } from "@/lib/api";
import { uid } from "@/lib/text";

const schema = z.object({ email: z.string().trim().email().max(200), consent: z.literal(true), website: z.string().optional() });

export const POST = handle(async (req: Request) => {
  const body = await req.json().catch(() => ({}));
  if (body.website) return ok({ status: "created" }); // trampa anti-spam
  const parsed = schema.safeParse(body);
  if (!parsed.success) return ok({ error: "Correo inválido o falta el consentimiento." }, 422);
  const status = await repo().addSubscriber({ id: uid("sub"), email: parsed.data.email.toLowerCase(), consent: true, source: "web", createdAt: new Date().toISOString() });
  return ok({ status });
});
