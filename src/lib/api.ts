import "server-only";
import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { AuthError } from "./auth";

/** Envuelve un handler y traduce errores a respuestas JSON coherentes. */
export function handle<A extends unknown[]>(fn: (...args: A) => Promise<Response>) {
  return async (...args: A): Promise<Response> => {
    try {
      return await fn(...args);
    } catch (e) {
      if (e instanceof AuthError) return NextResponse.json({ error: e.message }, { status: e.status });
      if (e instanceof ZodError) return NextResponse.json({ error: "Datos inválidos", issues: e.issues }, { status: 422 });
      const msg = e instanceof Error ? e.message : "Error inesperado";
      console.error("[api]", msg);
      return NextResponse.json({ error: msg }, { status: 400 });
    }
  };
}

export const ok = (data: unknown, status = 200) => NextResponse.json(data, { status });

/** Verifica la clave Bearer de la API de automatización. */
export function requireAutomationKey(req: Request) {
  const key = process.env.AUTOMATION_API_KEY;
  if (!key) throw new AuthError(401, "La API de automatización no está habilitada (defina AUTOMATION_API_KEY).");
  const got = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!got || got.length !== key.length || !timingSafe(got, key)) throw new AuthError(401, "Clave de API inválida.");
}

function timingSafe(a: string, b: string) {
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
