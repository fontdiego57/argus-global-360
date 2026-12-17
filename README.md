# Argus Global 360

Plataforma de noticias digitales en español especializada en geopolítica, actualidad internacional, política mexicana, economía, seguridad y tecnología, con perspectiva mexicana.

Incluye sitio público, panel editorial privado con flujo de 9 etapas, módulo de IA bajo supervisión humana, estudio de Instagram, mapa interactivo, indicadores económicos y API para automatizaciones (n8n / Make).

> **Modo demostración.** Sin base de datos configurada, el sitio arranca con 14 notas **ficticias** marcadas como «Demostración» (banner, sello en cada nota, `noindex`, excluidas de sitemaps, feed RSS e Instagram). Con Supabase configurado, la base empieza vacía y no se carga ninguna nota de ejemplo.

---

## Índice

1. [Requisitos](#requisitos)
2. [Instalación local (5 minutos)](#instalación-local)
3. [Despliegue en producción (Vercel + Supabase)](#despliegue-en-producción)
4. [Estado de las integraciones](#estado-de-las-integraciones)
5. [Estructura del proyecto](#estructura-del-proyecto)
6. [Seguridad](#seguridad)
7. [Pruebas](#pruebas)
8. [Documentación adicional](#documentación-adicional)

---

## Requisitos

- Node.js 20 o 22
- npm 10+
- (Producción) cuenta gratuita de [Supabase](https://supabase.com) y de [Vercel](https://vercel.com) o Netlify

## Instalación local

```bash
npm install
cp .env.example .env.local     # puede dejarlo vacío para el modo demostración
npm run dev
```

- Sitio: http://localhost:3000
- Panel: http://localhost:3000/admin
- Acceso de desarrollo (solo cuando `NODE_ENV` no es `production` y no definió `ADMIN_EMAIL`/`ADMIN_PASSWORD`):
  `admin@argus360.local` / `argus-demo-2026`

Los datos del modo local se guardan en `.data/db.json`. Para reiniciarlos, borre esa carpeta.

Comandos:

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de producción |
| `npm start` | Sirve la compilación |
| `npm test` | Pruebas automatizadas (Vitest) |
| `npm run typecheck` | Verificación de tipos |

## Despliegue en producción

### 1. Supabase (base de datos, usuarios y fotos)

1. Cree un proyecto en Supabase (plan gratuito). Región sugerida: la más cercana a su público (p. ej. `us-east-1`).
2. En **SQL Editor**, pegue y ejecute todo el contenido de `supabase/migrations/0001_init.sql`. Crea tablas, políticas de seguridad (RLS), búsqueda en español, el bucket `media` y las categorías iniciales.
   (Con la CLI: `supabase link` y `supabase db push`.)
3. En **Authentication → Users → Add user**, cree su usuario con correo y contraseña (marque *Auto confirm*).
4. Conviértalo en administrador desde el SQL Editor:
   ```sql
   update public.profiles set role = 'admin', name = 'Su nombre' where email = 'su@correo.mx';
   ```
5. En **Authentication → Providers → Email**, desactive *Allow new users to sign up* para que nadie pueda registrarse solo. Los demás usuarios se crean desde el panel (**Usuarios**).
6. Copie de **Project Settings → API**: `Project URL`, `anon public` y `service_role`.

### 2. Vercel

1. Suba el proyecto a un repositorio de GitHub (privado) e impórtelo en Vercel.
2. En **Settings → Environment Variables**, cargue como mínimo:
   - `NEXT_PUBLIC_SITE_URL` = `https://sudominio.mx`
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
   - `CRON_SECRET` (genere con `openssl rand -hex 32`)
   - Las demás de `.env.example` según las integraciones que active.
3. Despliegue. Conecte su dominio en **Settings → Domains**.
4. Revise **Panel → Integraciones**: muestra qué está activo y qué falta.

**Notas programadas.** Una nota «Programada» se vuelve pública automáticamente al llegar su hora (el sitio la filtra por fecha en cada consulta). El cron `/api/cron/publish` solo actualiza su estado a «Publicada» y dispara el webhook. En el plan gratuito de Vercel el cron corre una vez al día (`vercel.json`); si necesita que el webhook salga al minuto, llame ese endpoint cada 5 minutos desde n8n o [cron-job.org](https://cron-job.org) con el encabezado `Authorization: Bearer <CRON_SECRET>`.

**Netlify.** Funciona con el adaptador oficial de Next.js de Netlify. Configure las mismas variables y programe el cron con una *Scheduled Function* o un servicio externo.

> **Importante:** el almacén local (`.data/db.json`) no persiste en Vercel/Netlify (el disco es efímero). En producción use Supabase.

## Estado de las integraciones

Visible en tiempo real en **Panel → Integraciones** y en `GET /api/v1/status`.

| Integración | Estado | Qué falta |
|---|---|---|
| Sitio público, SEO, sitemap, RSS, datos estructurados | **Activa** | — |
| Panel editorial, flujo de 9 etapas, historial y correcciones | **Activa** | — |
| Autenticación local (JWT + scrypt) | **Activa** | `SESSION_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` en producción |
| Supabase (BD, Auth, Storage) | **Requiere credenciales** | Proyecto + 3 variables |
| Plantillas de Instagram (imágenes descargables) | **Activa** | — |
| Publicación directa en Instagram (Graph API) | **Requiere credenciales** · no verificada | App de Meta aprobada, `META_ACCESS_TOKEN`, `META_IG_USER_ID` |
| IA: Claude / OpenAI | **Requiere credenciales** | `ANTHROPIC_API_KEY` u `OPENAI_API_KEY` |
| API de automatización (ingesta, generación) | **Requiere credenciales** | `AUTOMATION_API_KEY` |
| Webhooks salientes | **Pendiente** de configurar | `OUTGOING_WEBHOOK_URL` |
| USD/MXN oficial (FIX de Banxico) | **Requiere credenciales** | `BANXICO_TOKEN` (gratuito). Sin él se muestra la referencia diaria del BCE, rotulada |
| EUR/USD (BCE vía Frankfurter) | Sin clave · activa en producción | — |
| Bitcoin (CoinGecko) | Sin clave · **no verificada** | — |
| Oro, plata, WTI, Brent, S&P 500, Nasdaq | **Requiere credenciales** | `FMP_API_KEY` o `ALPHAVANTAGE_API_KEY` |
| Contador propio de lecturas y «Más leídas» | **Activa** | Se muestra al acumular ≥20 lecturas reales en 7 días |
| Newsletter: alta de suscriptores + exportación CSV | **Activa** | — |
| Newsletter: envío automático | **Pendiente** | Proveedor de correo (no implementado) |
| Notificaciones push, suscripciones de pago, app móvil, otros idiomas | **Pendiente** | Arquitectura preparada; no implementado |

Si una cotización no está disponible, el sitio lo dice («Sin conexión» / «Requiere clave»). **Nunca** muestra un valor inventado.

## Estructura del proyecto

```
src/
  app/
    (site)/            Sitio público: portada, secciones, notas, búsqueda, mapa, mercados, videos, páginas institucionales
    admin/             Panel privado (login + (panel)/…)
    api/
      admin/…          API interna del panel (requiere sesión y rol)
      v1/…             API pública y de automatización
      social/…         Generador de imágenes para Instagram (next/og)
      cron/publish     Publicación de notas programadas
    sitemap.ts, news-sitemap.xml, feed.xml, robots.ts
  components/site      Componentes del sitio
  components/admin     Componentes del panel
  config/              Identidad por defecto y categorías
  data/                Notas de demostración (ficticias), países, textos institucionales
  lib/
    db/                Repositorio: local (JSON) o Supabase
    auth/              Sesiones, contraseñas, roles
    workflow.ts        Reglas del flujo editorial y permisos
    articles.ts        Servicio editorial (crear, transicionar, corregir, publicar)
    ai.ts              Generación de borradores (Claude / OpenAI)
    ingest.ts          Recepción de contenido externo
    markets.ts         Indicadores económicos
    social.ts, instagram.ts
    markup.ts          Formato «Formato Argus» del cuerpo de las notas
supabase/migrations    Esquema SQL con RLS
tests/                 Pruebas automatizadas
docs/                  Guías
```

## Seguridad

- Ninguna clave privada se envía al navegador: solo las variables `NEXT_PUBLIC_*` son públicas y ninguna es secreta.
- Doble verificación de acceso: el middleware protege `/admin` y `/api/admin`, y cada endpoint vuelve a comprobar el rol.
- Supabase con Row Level Security en todas las tablas; el sitio público solo puede leer notas publicadas.
- Contraseñas con scrypt; sesiones JWT firmadas (HS256) en cookie `httpOnly`, `secure`, `sameSite=lax`.
- Límite de intentos de inicio de sesión; claves de API comparadas en tiempo constante; webhooks firmados con HMAC-SHA256 y protección contra repetición (5 min).
- Encabezados de seguridad (`X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`); el panel lleva `noindex`.
- Todo el texto de las notas se escapa antes de renderizarse; solo se permiten enlaces `http(s)`.

## Pruebas

```bash
npm test
```

Cubren: reglas del flujo editorial (fuentes verificadas, aprobación humana de contenido de IA, roles, programación), formato de las notas y escape de HTML, URLs amigables, contraseñas, sesiones, firmas de webhooks, validación de la ingesta, saneamiento de la configuración y el ciclo completo crear → verificar → publicar → corregir.

## Documentación adicional

- [`docs/GUIA-EDITORIAL.md`](docs/GUIA-EDITORIAL.md) — manual para el equipo editorial (sin programación)
- [`docs/API.md`](docs/API.md) — API, webhooks y ejemplos para n8n / Make
- [`docs/SERVICIOS-Y-COSTOS.md`](docs/SERVICIOS-Y-COSTOS.md) — servicios externos y costo estimado de operación
