# Presupuesto y límites gratuitos

Costo adicional mensual objetivo y estimado: **$0 MXN**. Ningún servicio usado pide tarjeta.

## Netlify Free (plan por créditos, verificado 17 dic 2026)
300 créditos/mes, límite duro: al agotarse, Netlify **pausa el sitio** hasta el siguiente ciclo (no cobra). Fuente: docs.netlify.com, "How credits work".

| Concepto | Tarifa | Radar v1 (estimado) |
|---|---|---|
| Deploy a producción | 15 créditos | 1 a 4 por mes = 15–60 |
| Branch deploy / vista previa | 0 | 0 |
| Cómputo de funciones | 10 / GB-hora | Ingesta cada 30 min: 1,488 ejecuciones × 3–6 s × 1 GB ≈ 1.2–2.5 GB-h = 12–25. Lecturas de API (cache 5 min): 2–20 |
| Ancho de banda | 20 / GB | Primera visita a /radar ≈ 0.45 MB (MapLibre 273 KB gz + datos). 5,000 visitas ≈ 2.2 GB = 45 |
| Solicitudes web | 2 / 10,000 | 5,000 visitas × ~10 = 50k = 10 |
| Netlify Blobs | sin tarifa publicada en Free | < 5 MB guardados |

Radar con 5,000 visitas/mes: **~85–160 créditos** según deploys. **Riesgo:** no conozco el consumo actual del sitio (la portada pesa 318 KB comprimida y hubo varios deploys a producción hoy). Hay que revisarlo en Netlify antes de publicar.

## Medidas preventivas
- Datos compartidos con caché CDN de 5 min; intervalo de ingesta 30 min; reintentos con pausa mínima de 5 min.
- Modo "Ahorro" en el cliente (sin globo, refresco cada 15 min).
- Agrupar cambios para hacer pocos deploys a producción; usar branch deploys (0 créditos) para revisión.
- Umbrales del prompt (50/70/80/90/95 %): requieren leer el consumo real desde la API de Netlify con un token personal (pendiente). Mientras tanto, revisión manual semanal en Team → Usage.
- Alternativas si el consumo sube: cargar MapLibre desde jsDelivr (gratis) para no gastar ancho de banda de Netlify; mover la ingesta a GitHub Actions.

## Otros proveedores (todos sin costo ni clave)
| Proveedor | Límite | Uso |
|---|---|---|
| OpenFreeMap (teselas) | Sin límite publicado, sin clave, uso comercial permitido, atribución obligatoria | Mapa base |
| USGS | Feeds públicos | 1 consulta / 30 min |
| GDACS | RSS público | 1 / 30 min |
| NASA EONET | API pública | 1 / 60 min |
| GDELT DOC 2.0 | ~1 solicitud cada 5 s | 1 consulta / 30 min en rotación |
