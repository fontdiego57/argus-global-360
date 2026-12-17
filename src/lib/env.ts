/**
 * Detección de configuración y estado REAL de integraciones. Nada se marca
 * como activo si no existen las credenciales correspondientes.
 * Este módulo solo debe importarse en el servidor.
 */
import "server-only";

const has = (k: string) => !!process.env[k] && process.env[k]!.trim().length > 0;

export const isNetlifyBlobs = () => has("NETLIFY_BLOBS_CONTEXT") || process.env.NETLIFY === "true";

export const isSupabase = () => has("NEXT_PUBLIC_SUPABASE_URL") && has("NEXT_PUBLIC_SUPABASE_ANON_KEY") && has("SUPABASE_SERVICE_ROLE_KEY");

export type IntegrationState = "activa" | "requiere_credenciales" | "pendiente" | "sin_verificar";

export interface IntegrationStatus {
  key: string;
  name: string;
  state: IntegrationState;
  detail: string;
  env: string[];
}

export function integrationStatus(): IntegrationStatus[] {
  const st = (ok: boolean): IntegrationState => (ok ? "activa" : "requiere_credenciales");
  return [
    {
      key: "db", name: "Base de datos (Supabase o Netlify Blobs)", state: st(isSupabase() || isNetlifyBlobs()),
      detail: isSupabase() ? "Conectada a Supabase." : isNetlifyBlobs() ? "Netlify Blobs: lo creado o editado en el panel se guarda de forma permanente." : "Usando almacén local (.data/db.json); solo para desarrollo.",
      env: ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY", "SUPABASE_SERVICE_ROLE_KEY"],
    },
    {
      key: "auth", name: "Autenticación", state: "activa",
      detail: isSupabase() ? "Supabase Auth." : "Autenticación local (contraseñas con scrypt, sesión firmada). Defina SESSION_SECRET y ADMIN_PASSWORD.",
      env: ["SESSION_SECRET", "ADMIN_EMAIL", "ADMIN_PASSWORD"],
    },
    {
      key: "storage", name: "Almacenamiento de medios", state: isSupabase() || isNetlifyBlobs() ? "activa" : "sin_verificar",
      detail: isSupabase() ? "Supabase Storage (bucket «media»)." : isNetlifyBlobs() ? "Netlify Blobs (almacén «argus-media», servido en /media/…). Máximo 4 MB por archivo." : "Carpeta public/uploads (solo desarrollo local).",
      env: ["SUPABASE_SERVICE_ROLE_KEY"],
    },
    {
      key: "news", name: "Noticias diarias desde GitHub", state: "activa",
      detail: has("ARGUS_GITHUB_TOKEN")
        ? "Las notas de content/noticias/*.json se leen de GitHub al momento (con llave de solo lectura): aparecen sin volver a publicar el sitio."
        : "Las notas de content/noticias/*.json se leen de GitHub al momento (repositorio público): aparecen sin volver a publicar el sitio. Si el repositorio vuelve a ser privado, agregue ARGUS_GITHUB_TOKEN (llave de solo lectura) o las notas nuevas solo saldrán al publicar.",
      env: ["ARGUS_GITHUB_TOKEN", "ARGUS_NEWS_REPO (opcional)", "ARGUS_NEWS_BRANCH (opcional)"],
    },
    {
      key: "fx", name: "Tipos de cambio (Banxico FIX · respaldo BCE)", state: has("BANXICO_TOKEN") ? "sin_verificar" : "requiere_credenciales",
      detail: "USD/MXN: FIX oficial de Banxico (token gratuito del SIE en banxico.org.mx). Sin token, se usa la referencia diaria del BCE (vía Frankfurter, cruce vía EUR), rotulada como tal. EUR/USD: BCE.", env: ["BANXICO_TOKEN"],
    },
    {
      key: "crypto", name: "Bitcoin (CoinGecko)", state: "sin_verificar",
      detail: "API pública sin clave con límites de uso. Si falla, se indica «No disponible».", env: ["COINGECKO_API_KEY (opcional)"],
    },
    {
      key: "markets", name: "Materias primas e índices (FMP / Alpha Vantage)", state: st(has("FMP_API_KEY") || has("ALPHAVANTAGE_API_KEY")),
      detail: "Oro, plata, WTI, Brent, S&P 500 y Nasdaq requieren una clave de proveedor.", env: ["FMP_API_KEY", "ALPHAVANTAGE_API_KEY"],
    },
    {
      key: "ai", name: "Modelos de IA (Claude / OpenAI)", state: st(has("ANTHROPIC_API_KEY") || has("OPENAI_API_KEY")),
      detail: "Generación de borradores derivados. Todo queda pendiente de aprobación editorial.", env: ["ANTHROPIC_API_KEY", "OPENAI_API_KEY", "AI_MODEL"],
    },
    {
      key: "automation", name: "API de automatización (n8n / Make)", state: st(has("AUTOMATION_API_KEY")),
      detail: "Endpoints /api/v1/* protegidos con clave Bearer y firma HMAC opcional.", env: ["AUTOMATION_API_KEY", "WEBHOOK_SIGNING_SECRET"],
    },
    {
      key: "outgoing", name: "Webhooks salientes (al publicar)", state: has("OUTGOING_WEBHOOK_URL") ? "activa" : "pendiente",
      detail: "Notifica a n8n/Make cuando una nota se publica o se corrige.", env: ["OUTGOING_WEBHOOK_URL", "WEBHOOK_SIGNING_SECRET"],
    },
    {
      key: "instagram", name: "Instagram (Meta Graph API)", state: has("META_ACCESS_TOKEN") && has("META_IG_USER_ID") ? "sin_verificar" : "requiere_credenciales",
      detail: "Requiere cuenta profesional de Instagram vinculada a una página de Facebook y una app de Meta aprobada.", env: ["META_ACCESS_TOKEN", "META_IG_USER_ID"],
    },
    {
      key: "newsletter", name: "Envío de newsletter", state: "pendiente",
      detail: "Las suscripciones (con consentimiento) ya se guardan en la base de datos y se exportan desde Configuración. El envío automático aún no está programado: exporte la lista a su proveedor (Resend, Brevo, Mailchimp) o conecte un flujo n8n.", env: [],
    },
    {
      key: "analytics", name: "Analítica", state: "activa",
      detail: has("NEXT_PUBLIC_PLAUSIBLE_DOMAIN")
        ? "Contador propio de lecturas + Plausible."
        : "Contador propio de lecturas por artículo (sin cookies). Plausible/GA4 opcionales.",
      env: ["NEXT_PUBLIC_PLAUSIBLE_DOMAIN"],
    },
  ];
}
