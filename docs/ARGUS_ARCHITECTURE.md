# Arquitectura de Argus Radar (v1)

Última revisión: 17 dic 2026.

## Sitio existente (auditoría externa)
- Next.js (App Router, grupos `(site)` y `admin`) desplegado en Netlify con `@netlify/plugin-nextjs` 5.16 (1 función de servidor + 1 edge function).
- Artículos: capa `src/lib/db` con almacenamiento local y Supabase (opcional); el panel `/admin` ya existe.
- Rutas públicas relevantes: `/mapa` (mapa por país de notas publicadas), `/mercados`, `/feed.xml` (RSS, ~43 notas), `/sitemap.xml`.
- Código en GitHub `fontdiego57/argus-global-360` (rama `main`). El Radar se desarrolla en la rama `radar-v1`.
- Observación de rendimiento: la portada pesa ~1.25 MB de HTML (318 KB comprimida). Es la principal fuente de consumo de ancho de banda y conviene reducirla (Fase 7).

## Diseño de Radar
```
 Fuentes públicas (USGS, GDACS, NASA EONET, GDELT)
        │  cada 30 min (función programada de Netlify, solo producción)
        │  o al leer datos vencidos (>30 min, con candado y 5 min entre intentos)
        ▼
 src/lib/radar/ingest.ts ── normaliza, georreferencia (Natural Earth local), clasifica (diccionarios),
        │                    deduplica y agrupa (Jaccard), puntúa (reglas), retiene 30 días
        ▼
 Netlify Blobs, store "argus-radar": raw, snapshot, state   (en local: .data/radar/*.json)
        ▼
 GET /api/radar/data?range=24h|7d|30d  + notas publicadas de Argus (publicQuery, con mapEvent/países)
        → CDN de Netlify 5 min (misma respuesta para todos)
        ▼
 /radar (cliente): MapLibre GL + teselas OpenFreeMap (gratis, sin clave), filtros, lista, ficha, línea temporal
```
- Ningún visitante provoca consultas a terceros: todos leen la misma "foto" cacheada.
- Si todas las fuentes fallan, se conserva la última foto correcta y se marca el estado de cada fuente.
- El contenido externo se convierte a texto plano, las URL se validan (solo http/https) y nunca se inserta HTML de terceros.

## Archivos del módulo
| Ruta | Función |
|---|---|
| `src/app/radar/page.tsx`, `RadarApp.tsx`, `radar.module.css` | Interfaz pública /radar |
| `src/app/api/radar/data/route.ts` | API pública de datos con caché CDN |
| `netlify/functions/radar-ingest.mts` | Actualización programada cada 30 min |
| `src/lib/radar/ingest.ts` | Orquestación, deduplicación, retención |
| `src/lib/radar/sources/*` | Conectores de fuentes |
| `src/lib/radar/geo/*` | Geocodificación local (Natural Earth, dominio público) |
| `src/lib/radar/classify.ts`, `score.ts` | Clasificación y relevancia por reglas |
| `src/lib/radar/argusEvents.ts` | Notas de Argus como acontecimientos (ubicación de `mapEvent`, país o texto) |
| `src/lib/radar/store.ts` | Netlify Blobs (cliente propio `src/lib/db/blobs-client.ts`) / archivos locales |

## Dependencias nuevas (gratuitas, código abierto)
- `maplibre-gl` ^5 (BSD-3). Para Blobs se reutiliza el cliente propio del sitio (la librería oficial se bloqueaba dentro del adaptador de Next.js).

## Decisiones
- Netlify Blobs en lugar de Supabase para el Radar: no requiere cuenta adicional ni credenciales.
- Sin polígonos de países en v1 (peso). Fichas por país y divisiones estatales dibujadas quedan para Fase 6.
- Fase 3 propuesta: mover la ingesta a GitHub Actions (0 cómputo de Netlify) cuando exista repositorio.
