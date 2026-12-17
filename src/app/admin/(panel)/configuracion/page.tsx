import { redirect } from "next/navigation";
import SettingsForm from "@/components/admin/SettingsForm";
import { getSessionUser } from "@/lib/auth";
import { repo } from "@/lib/db";
import { can } from "@/lib/workflow";

export default async function SettingsPage() {
  const user = (await getSessionUser())!;
  if (!can.manageSettings(user.role)) redirect("/admin");
  return (
    <div>
      <h1 className="headline mb-6 text-3xl">Configuración del medio</h1>
      <SettingsForm initial={await repo().getSettings()} />
      <section className="mt-10 border-t border-line pt-6">
        <h2 className="mb-2 font-sans text-sm font-bold uppercase tracking-wider">Suscriptores del newsletter</h2>
        <p className="mb-3 max-w-2xl font-sans text-sm text-muted">
          {await repo().countSubscribers()} suscriptores con consentimiento. El envío automático aún no está conectado: descargue la lista para importarla en su proveedor de correo.
        </p>
        <a href="/api/admin/subscribers" className="inline-block border border-ink px-4 py-2 font-sans text-sm font-semibold hover:bg-ink hover:text-paper">Descargar CSV</a>
      </section>
    </div>
  );
}
