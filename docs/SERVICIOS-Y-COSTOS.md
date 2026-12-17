# Servicios externos y costo estimado de operación

> Precios aproximados en dólares estadounidenses, consultados a la fecha de entrega. Los proveedores los cambian con frecuencia: **verifique en la página de precios de cada uno antes de contratar.**

## 1. Servicios

| Servicio | Para qué | ¿Obligatorio? | Plan inicial sugerido |
|---|---|---|---|
| **Vercel** (o Netlify) | Alojamiento del sitio, CDN, optimización de imágenes, cron | Sí | Hobby (gratis) para arrancar; **Pro** cuando sea un proyecto comercial (los términos del plan Hobby lo limitan a uso no comercial) |
| **Supabase** | Base de datos PostgreSQL, usuarios, almacenamiento de fotos | Sí (producción) | Free: 500 MB de BD, 1 GB de archivos. Pausa proyectos inactivos 7 días: pase a Pro al tener tráfico diario |
| **Dominio** `.mx` o `.com` | Dirección del sitio | Sí | Cualquier registrador |
| **Anthropic (Claude)** u **OpenAI** | Borradores, resúmenes, guiones | No | Pago por uso, con límite de gasto mensual configurable en su consola |
| **Frankfurter** | USD/MXN, EUR/USD (datos del BCE) | No | Gratis, sin clave |
| **CoinGecko** | Bitcoin | No | Gratis (con límites de consultas) |
| **Financial Modeling Prep** o **Alpha Vantage** | Oro, plata, WTI, Brent, S&P 500, Nasdaq | No | Planes gratuitos con pocas consultas diarias; el sitio guarda en caché 5 minutos |
| **Meta for Developers** | Publicación directa en Instagram | No | Gratis; requiere cuenta profesional y revisión de la app |
| **n8n** o **Make** | Automatizaciones | No | n8n autoalojado (gratis) o n8n Cloud / Make con plan gratuito limitado |
| **Plausible** / **Google Analytics 4** | Analítica avanzada | No | El sitio ya cuenta lecturas sin servicios externos; GA4 es gratis, Plausible de pago |
| **Proveedor de correo** (Resend, Brevo, Mailchimp) | Enviar el newsletter | No (aún no integrado) | Planes gratuitos de ~3 000 a 9 000 correos/mes según el proveedor |
| **Teselas de mapa** (MapTiler, Stadia) | Fondo geográfico detallado | No | El mapa funciona sin ellas (usa Natural Earth, dominio público) |
| **Fotografía** (agencias) | Fotos de actualidad | No | Licencias de agencia: costo variable; alternativa: fotos propias, oficiales con permiso de uso editorial o con licencia Creative Commons |

## 2. Costo mensual estimado

### Etapa 1 — Lanzamiento (≈ hasta 50 000 visitas/mes)

| Concepto | Costo/mes |
|---|---|
| Vercel Hobby* | $0 |
| Supabase Free | $0 |
| Dominio (≈ $15–40/año) | ≈ $2–3 |
| IA: ~60 borradores al mes | ≈ $3–10 |
| Mercados, mapa, analítica propia | $0 |
| **Total** | **≈ $5–15 USD/mes** |

\* Para uso comercial (publicidad, patrocinios), use Vercel Pro desde el inicio: ≈ $20/mes por miembro.

### Etapa 2 — Crecimiento (≈ 100 000–500 000 visitas/mes)

| Concepto | Costo/mes |
|---|---|
| Vercel Pro | ≈ $20 |
| Supabase Pro | ≈ $25 |
| Dominio | ≈ $2–3 |
| IA: ~300 borradores y piezas de redes | ≈ $15–45 |
| Datos de mercado (plan básico de pago, opcional) | ≈ $0–30 |
| Correo del newsletter (opcional) | ≈ $0–20 |
| **Total** | **≈ $60–145 USD/mes** |

### Cómo se calculó el costo de IA

Por defecto se usa `claude-opus-5-5` (≈ $4 por millón de tokens de entrada y $20 por millón de salida). Un borrador típico consume ≈ 4 000–8 000 tokens de entrada (investigación + instrucciones) y 1 500–3 000 de salida: **≈ $0.05–0.10 por borrador**. Con `AI_MODEL=claude-sonnet-5-5` (≈ $2 / $10) cuesta aproximadamente la mitad. Configure un límite de gasto mensual en la consola del proveedor.

## 3. Cómo mantener el costo bajo

- Las páginas se sirven con caché (ISR) y las imágenes se optimizan automáticamente.
- Las cotizaciones se piden como máximo cada 5 minutos, no por visitante.
- La IA solo se ejecuta cuando alguien la pide (panel o API); no hay procesos automáticos que generen gasto sin control.
- Las imágenes de Instagram se generan al vuelo, sin almacenarse.
- El contador de lecturas propio evita pagar por analítica al inicio.
