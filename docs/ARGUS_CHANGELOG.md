# Cambios

## 2026-12-17
- Fase 1: auditoría del sitio en vivo, investigación de fuentes y costos de Netlify por créditos.
- Fase 2: módulo Argus Radar (interfaz, API con caché, ingesta programada, 5 fuentes, geocodificación y clasificación locales). Probado con datos de ejemplo y el feed real de Argus; compila con Next.js 15.
- Integración en el sitio (rama `radar-v1`): ruta /radar, API /api/radar/data, función programada `radar-ingest`, enlace ARGUS RADAR en el menú (escritorio y móvil) y acceso en la portada. Notas de Argus leídas directo de la base. Pruebas: 39/39 y build correcto.
