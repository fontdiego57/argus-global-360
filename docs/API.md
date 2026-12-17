# API y automatizaciones

Base: `https://sudominio.mx` (en local, `http://localhost:3000`).

Todas las respuestas son JSON. Los errores tienen la forma `{ "error": "mensaje" }`; los errores de validación devuelven `422` con `issues` (detalle por campo).

> **Regla editorial integrada en la API:** nada de lo que entra por la API se publica. Todo contenido externo o generado por IA llega como **borrador pendiente de revisión**, con sus fuentes marcadas «sin verificar». Para publicarlo, una persona con rol editor o administrador debe verificar las fuentes, aprobar el contenido de IA y avanzar la nota por el flujo. No existe ningún endpoint que se salte este control.

---

## 1. Autenticación

| Tipo | Cómo |
|---|---|
| API pública (lectura) | Sin autenticación |
| API de automatización | `Authorization: Bearer <AUTOMATION_API_KEY>` |
| Firma opcional (recomendada) | Si `WEBHOOK_SIGNING_SECRET` está definida, también se exige `X-Argus-Signature` |
| Cron | `Authorization: Bearer <CRON_SECRET>` |
| API interna del panel (`/api/admin/*`) | Cookie de sesión; no está pensada para integraciones |

### Firma HMAC

```
X-Argus-Signature: t=<unix_segundos>,v1=<hex>
v1 = HMAC_SHA256(WEBHOOK_SIGNING_SECRET, "<t>.<cuerpo_crudo>")
```

Se rechazan firmas con más de 5 minutos de diferencia (protección contra repetición). Se usa el mismo esquema para los webhooks **salientes**, así que su receptor puede verificar que el mensaje viene de Argus Global 360.

Ejemplo en Node.js:

```js
import { createHmac } from "node:crypto";
const body = JSON.stringify(payload);
const t = Math.floor(Date.now() / 1000);
const sig = `t=${t},v1=${createHmac("sha256", process.env.WEBHOOK_SIGNING_SECRET).update(`${t}.${body}`).digest("hex")}`;
```

---

## 2. API pública (solo lectura)

### `GET /api/v1/articles`

Notas publicadas (las de demostración solo aparecen en modo local).

| Parámetro | Ejemplo | Descripción |
|---|---|---|
| `category` | `geopolitica` | Slug de categoría |
| `country` | `MEX` | Código ISO-3 |
| `q` | `petróleo` | Búsqueda de texto |
| `from` | `2026-12-01` | Fecha mínima de publicación |
| `limit` | `20` | Máximo 100 |
| `offset` | `0` | Paginación |

```json
{ "total": 42, "items": [ { "id": "art_…", "slug": "…", "url": "https://…/noticia/…", "title": "…", "subtitle": "…",
  "summary": ["…"], "category": "geopolitica", "countries": ["MEX"], "breaking": false, "developing": false,
  "kind": "noticia", "author": "…", "publishedAt": "…", "updatedAt": "…",
  "heroImage": { "url": "…", "alt": "…", "credit": "…", "license": "…" },
  "sources": [ { "name": "…", "url": "…", "type": "oficial" } ], "isDemo": false } ] }
```

### `GET /api/v1/articles/{slug}`

Igual que arriba más `body`, `context`, `whyItMatters`, `consequences`, `mexicoImpact` y `corrections`.

### `GET /api/v1/status`

Estado de cada integración (`activa`, `requiere_credenciales`, `pendiente`, `sin_verificar`). Nunca expone valores de claves.

### `GET /api/markets`

Indicadores económicos. Cada uno trae `status: "live" | "unavailable"`, `source` y `asOf`. Si no hay dato, el valor es `null`: **no se rellenan cifras**.

### Otros recursos públicos

- `/feed.xml` — RSS 2.0
- `/sitemap.xml` y `/news-sitemap.xml` — sitemaps (Google News)
- `/api/social/{id}/{story|post|slide}` — imagen PNG de la plantilla de Instagram (solo notas publicadas; `?theme=brand|dark|light`, `?slide=N`, `?download=1`)

---

## 3. API de automatización

### `POST /api/v1/ingest` — enviar contenido para revisión

Para que n8n, Make o un script entreguen investigación o textos ya redactados (por una IA o por una persona).

```http
POST /api/v1/ingest
Authorization: Bearer <AUTOMATION_API_KEY>
X-Argus-Signature: t=…,v1=…        (si configuró WEBHOOK_SIGNING_SECRET)
Content-Type: application/json
```

```json
{
  "kind": "articulo",
  "externalId": "n8n-run-8841",
  "origin": "n8n",
  "model": "claude-opus-5-5",
  "title": "Banxico mantiene la tasa de interés",
  "subtitle": "…",
  "summary": ["Punto 1", "Punto 2"],
  "content": "[HECHO] La Junta de Gobierno…\n\n[ANÁLISIS] …",
  "whyItMatters": "…",
  "mexicoImpact": "…",
  "category": "economia",
  "countries": ["MEX"],
  "tags": ["Banxico", "tasas"],
  "sources": [
    { "name": "Banco de México — comunicado", "url": "https://www.banxico.org.mx/…", "type": "oficial" }
  ]
}
```

| Campo | Obligatorio | Notas |
|---|---|---|
| `kind` | sí | `articulo`, `breve`, `analisis`, `resumen_diario`, `titulares`, `guion_reel`, `historia_ig`, `carrusel`, `caption_ig`, `newsletter` |
| `title`, `content` | sí | `content` acepta el formato *Formato Argus* (ver Guía editorial) |
| `sources` | sí, ≥ 1 | `name`, `url` (válida), `type`: `oficial`, `primaria`, `agencia`, `medio`, `academica`, `datos` |
| `externalId` | recomendado | Evita duplicados: el mismo `externalId` devuelve el borrador existente |
| `articleId` | no | Asocia el contenido (p. ej. un guion de reel) a una nota existente |

Respuesta `201`:

```json
{ "status": "recibido", "draftId": "drf_…", "articleId": "art_…", "reviewRequired": true }
```

Qué pasa después:
- `articulo`, `breve` y `analisis` crean una nota en la etapa **Redacción**, marcada «Generada con IA», con fuentes **sin verificar**.
- Los demás tipos quedan en **Panel → Cola de IA** para aprobar o rechazar.
- Se emite el webhook `draft.created`.

### `POST /api/v1/ai/generate` — pedir un borrador al modelo configurado

```json
{ "kind": "guion_reel", "articleId": "art_…" }
```
o, a partir de investigación propia:
```json
{ "kind": "articulo", "research": "Texto de la investigación, notas, citas con sus enlaces…" }
```

Respuesta `201`: `{ "draftId": "drf_…", "status": "pendiente", "reviewRequired": true }`.

El modelo recibe instrucciones de no inventar fuentes, declaraciones, cifras ni hechos; cuando falta un dato escribe `[FALTA DATO: …]`. Requiere `ANTHROPIC_API_KEY` u `OPENAI_API_KEY`.

### `GET /api/cron/publish`

Cambia a «Publicada» las notas programadas cuya hora ya llegó y emite `article.published`. Requiere `Authorization: Bearer <CRON_SECRET>`.

---

## 4. Webhooks salientes

Defina `OUTGOING_WEBHOOK_URL` (por ejemplo, un nodo *Webhook* de n8n). Argus Global 360 envía `POST` con:

```json
{ "event": "article.published", "sentAt": "2026-12-17T15:04:05.000Z", "data": { …misma forma que /api/v1/articles… } }
```

| Evento | Cuándo |
|---|---|
| `article.published` | Una nota pasa a «Publicada» (manual o por programación) |
| `article.updated` | Se edita una nota ya pública |
| `article.corrected` | Se publica una corrección (fe de erratas) |
| `draft.created` | Llega contenido por `/api/v1/ingest` |

El envío es de mejor esfuerzo (sin reintentos). Si su flujo es crítico, consulte periódicamente `/api/v1/articles?from=…` como respaldo.

---

## 5. Recetas

### n8n: investigación → borrador

1. **Schedule Trigger** o **RSS Read** (fuentes oficiales: Banxico, SRE, DOF, ONU, etc.).
2. **HTTP Request** a su modelo de IA o a `/api/v1/ai/generate` con `research`.
3. **Code** (opcional) para calcular la firma HMAC con el bloque de Node.js de arriba.
4. **HTTP Request** → `POST /api/v1/ingest` con encabezados `Authorization` y `X-Argus-Signature`, cuerpo JSON con `externalId = {{$execution.id}}`.
5. El equipo revisa en **Panel → Notas** / **Cola de IA**.

### n8n / Make: al publicar → redes y newsletter

1. **Webhook** (n8n) o **Custom webhook** (Make) como `OUTGOING_WEBHOOK_URL`.
2. **IF** `event == "article.published"` y `data.isDemo == false`.
3. Descargue la imagen `{{SITE}}/api/social/{{data.id}}/post` y publíquela, o envíe `data.url` a su canal de Telegram/WhatsApp/X.
4. Agregue la nota a la lista del newsletter del día.

### cURL de prueba

```bash
curl -X POST https://sudominio.mx/api/v1/ingest \
  -H "Authorization: Bearer $AUTOMATION_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"kind":"breve","title":"Prueba","content":"[HECHO] Texto de prueba.","sources":[{"name":"Fuente","url":"https://example.org","type":"oficial"}]}'
```
(Si definió `WEBHOOK_SIGNING_SECRET`, agregue la firma o la petición será rechazada.)
