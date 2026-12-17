import { integrationStatus } from "@/lib/env";

/** Estado de integraciones (sin exponer valores de credenciales). */
export async function GET() {
  return Response.json({ ok: true, integrations: integrationStatus().map(({ key, name, state }) => ({ key, name, state })) });
}
