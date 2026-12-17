# Automatizaciones

| Tarea | Mecanismo | Frecuencia | Estado |
|---|---|---|---|
| Ingesta del Radar (todas las fuentes que tocan) | Función programada de Netlify `radar-ingest` (cron `*/30 * * * *`, UTC) | 30 min | Lista; corre solo en producción |
| Actualización bajo demanda | `/api/radar/data` refresca si la foto tiene más de 30 min (candado + 5 min entre intentos) | Al visitar | Lista; es lo que actualiza las versiones de prueba |
| Sismos y alertas (USGS, GDACS) | Dentro de la ingesta | 30 min (objetivo del prompt: 15 min; se ajustó para cuidar créditos) | |
| NASA EONET | Dentro de la ingesta | 60 min | |
| GDELT | 1 consulta por ejecución, 5 temas en rotación | Cada tema ~2.5 h | |
| Informe diario 7:30 CDMX | — | — | Fase 5 (cron `30 13 * * *` UTC) |
| Mantenimiento (retención 30 días, tope 4,000 registros) | Dentro de cada ingesta | 30 min | Listo |

Protecciones: candado contra ejecuciones simultáneas, tiempo límite por fuente (6–8 s), tamaño máximo de respuesta (3 MB), conservación de la última foto correcta, estado y último error por fuente, indicador de antigüedad en la interfaz ("datos con retraso" si pasan 90 min).
