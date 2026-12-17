# Cambios

## 2026-12-17
- Fase 1: auditoría del sitio en vivo, investigación de fuentes y costos de Netlify por créditos.
- Fase 2: módulo Argus Radar (interfaz, API con caché, ingesta programada, 5 fuentes, geocodificación y clasificación locales). Probado con datos de ejemplo y el feed real de Argus; compila con Next.js 15.
- Integración en el sitio (rama `radar-v1`): ruta /radar, API /api/radar/data, función programada `radar-ingest`, enlace ARGUS RADAR en el menú (escritorio y móvil) y acceso en la portada. Notas de Argus leídas directo de la base. Pruebas: 39/39 y build correcto.

## 2026-12-17 — Radar v1.1: capas tipo "radar de conflictos"
- Capa de 20 zonas de conflicto activas con ficha (partes, desde cuándo, situación, noticias de la zona). Archivo editable: `src/lib/radar/layers/conflicts.ts` (revisar cada mes).
- Bases militares (27), estrechos y canales (12) y puertos principales (37, con 7 de México) con ficha: `src/lib/radar/layers/strategic.ts`.
- 13 tramos de rutas marítimas de contenedores y petróleo (trazado aproximado): `src/lib/radar/layers/routes.ts`.
- Ficha por país al tocar el mapa: capital, población y PIB (Natural Earth), actividad en el Radar y últimos acontecimientos. Polígonos en `public/radar/countries.geojson` (~58 KB comprimido, se carga solo en /radar).
- Nuevas fuentes gratuitas en español (titular + resumen breve + enlace): Noticias ONU — Paz y seguridad (RSS) y France 24 en español (RSS, solo conflictos, geopolítica, defensa y marítimo). Dos consultas nuevas de conflictos en la rotación de GDELT.
- Costo: $0. Sin claves nuevas.

## v1.2 — 17 dic 2026 (rama radar-v1)
- Fuentes nuevas: InSight Crime (RSS en español, crimen organizado en América Latina; solo notas, no perfiles) e Infobae México (RSS; solo sucesos de seguridad).
- Tipo de suceso por palabras clave (drones, misiles, bombardeo, atentado, ataque a buque, enfrentamiento, ataque, homicidio, secuestro/desaparición, captura, decomiso, investigación, alto el fuego, protesta, ciberataque), con filtro.
- Barra de "Última hora" (sucesos críticos o importantes de las últimas 24 h), resumen de 24 h por tipo, país y categoría, y actividad de 24 h / 7 días en la ficha de cada zona de conflicto.
