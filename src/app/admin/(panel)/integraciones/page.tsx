import { integrationStatus, type IntegrationState } from "@/lib/env";
import { SITE_URL } from "@/config/site";

const STATE: Record<IntegrationState, { label: string; cls: string }> = {
  activa: { label: "Activa", cls: "bg-ok/15 text-ok" },
  sin_verificar: { label: "Configurada · sin verificar", cls: "bg-gold/15 text-gold" },
  requiere_credenciales: { label: "Requiere credenciales", cls: "bg-alert/10 text-alert" },
  pendiente: { label: "Pendiente", cls: "bg-muted/15 text-muted" },
};

export default function Integrations() {
  const list = integrationStatus();
  return (
    <div className="space-y-6">
      <h1 className="headline text-3xl">Integraciones</h1>
      <p className="meta -mt-4">Estado real según las variables de entorno del servidor. Las claves nunca se muestran ni se envían al navegador. Documentación completa en <code>docs/API.md</code>.</p>
      <div className="overflow-x-auto bg-surface ring-1 ring-line">
        <table className="w-full min-w-[720px] font-sans text-sm">
          <thead className="border-b border-line text-left text-xs uppercase tracking-wider text-muted"><tr><th className="p-3">Servicio</th><th className="p-3">Estado</th><th className="p-3">Detalle</th><th className="p-3">Variables</th></tr></thead>
          <tbody className="divide-y divide-line">
            {list.map((i) => (
              <tr key={i.key} className="align-top">
                <td className="p-3 font-medium">{i.name}</td>
                <td className="p-3"><span className={`whitespace-nowrap rounded-sm px-1.5 py-0.5 text-[11px] font-semibold ${STATE[i.state].cls}`}>{STATE[i.state].label}</span></td>
                <td className="p-3 text-muted">{i.detail}</td>
                <td className="p-3 font-mono text-[11px] text-muted">{i.env.join(", ") || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section className="bg-surface p-4 font-sans text-sm ring-1 ring-line">
        <p className="label">Endpoints para n8n / Make</p>
        <ul className="space-y-1.5 font-mono text-xs">
          <li>POST {SITE_URL}/api/v1/ingest <span className="text-muted">— recibe investigaciones y borradores (Bearer AUTOMATION_API_KEY)</span></li>
          <li>POST {SITE_URL}/api/v1/ai/generate <span className="text-muted">— genera un borrador con IA (queda pendiente)</span></li>
          <li>GET {SITE_URL}/api/v1/articles <span className="text-muted">— notas publicadas (público)</span></li>
          <li>GET {SITE_URL}/api/v1/status <span className="text-muted">— estado de integraciones</span></li>
          <li>Webhook saliente → OUTGOING_WEBHOOK_URL <span className="text-muted">— eventos article.published, article.updated, article.corrected, draft.created</span></li>
          <li>GET {SITE_URL}/api/cron/publish <span className="text-muted">— publica notas programadas (Bearer CRON_SECRET)</span></li>
        </ul>
      </section>
    </div>
  );
}
