import { handle } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { repo } from "@/lib/db";
import { can } from "@/lib/workflow";

const cell = (v: string) => `"${v.replace(/"/g, '""').replace(/^[=+\-@]/, "'$&")}"`;

/** Exporta los suscriptores en CSV (solo administradores). */
export const GET = handle(async () => {
  await requireUser(can.manageSettings);
  const rows = await repo().listSubscribers();
  const csv = ["email,consentimiento,origen,fecha", ...rows.map((s) => [s.email, s.consent ? "si" : "no", s.source, s.createdAt].map((v) => cell(String(v))).join(","))].join("\n");
  return new Response(csv, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="suscriptores-${new Date().toISOString().slice(0, 10)}.csv"`, "Cache-Control": "no-store" },
  });
});
