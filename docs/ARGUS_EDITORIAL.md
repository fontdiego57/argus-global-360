# Metodología editorial del Radar

## Separación de conceptos
- **Gravedad** (crítico, importante, alerta, estabilización, informativo): qué tan grave es el hecho. Colores: rojo, naranja, amarillo, verde; los informativos usan el color de su categoría (morado tecnología, dorado energía y metales).
- **Relevancia editorial** (0–100): qué tanto le importa a Argus. Orientativa, no científica.
- **Verificación**: cuánta confianza hay en la información.

## Verificación automática (v1)
| Origen | Estado inicial |
|---|---|
| USGS revisado, GDACS, NASA EONET, notas de Argus | Confirmado |
| USGS automático | En desarrollo |
| Titular de un solo medio (GDELT) | Pendiente |
| Mismo hecho en 2 o más dominios distintos | En desarrollo |
Disputado, Desmentido y Actualizado se asignan manualmente desde el panel (Fase 4).
Limitación conocida: varios medios que republican el mismo despacho de agencia cuentan hoy como dominios distintos. La detección de despachos de agencia (AP, Reuters, AFP, EFE) está en Fase 3.

## Índice de relevancia
Ponderación: impacto internacional 25 %, económico 20 %, humanitario 20 %, México 15 %, escalamiento 10 %, urgencia 10 %. Cada factor se calcula con diccionarios de palabras, la categoría, la gravedad, el número de fuentes independientes y la antigüedad. Clasificación: 90–100 crítico, 75–89 muy alto, 50–74 alto, 25–49 moderado, 0–24 bajo. Código: `src/lib/radar/score.ts`.

## Ubicación
- Geocodificación local con Natural Earth: ciudad > entidad federativa > país. Todo lo que no sea coordenada exacta se marca "aproximada" (borde claro en el mapa y aviso en la ficha). Las ubicaciones aproximadas se desplazan ligeramente para no encimarse.
- No se publican ubicaciones tácticas ni datos personales de víctimas.
- Fronteras y nombres provienen de OpenStreetMap; no implican posición de Argus sobre territorios en disputa.

## Derechos
Solo titular, enlace y metadatos de terceros; nunca el texto completo. Resúmenes solo de fuentes oficiales o de notas propias.
