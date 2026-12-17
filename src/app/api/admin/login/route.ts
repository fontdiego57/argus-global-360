import { z } from "zod";
import { login } from "@/lib/auth";
import { handle, ok } from "@/lib/api";

const attempts = new Map<string, { n: number; t: number }>();

export const POST = handle(async (req: Request) => {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const a = attempts.get(ip);
  if (a && a.n >= 8 && Date.now() - a.t < 15 * 60_000) return ok({ error: "Demasiados intentos. Espera 15 minutos." }, 429);
  const { email, password } = z.object({ email: z.string().email(), password: z.string().min(1).max(200) }).parse(await req.json());
  const r = await login(email, password);
  if (!r.ok) {
    attempts.set(ip, { n: (a && Date.now() - a.t < 15 * 60_000 ? a.n : 0) + 1, t: Date.now() });
    return ok({ error: r.error }, 401);
  }
  attempts.delete(ip);
  return ok({ ok: true });
});
