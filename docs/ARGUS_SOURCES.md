# Registro de fuentes

Estado en vivo: panel izquierdo de /radar → "Ver estado de fuentes" (último éxito, registros y último error por fuente).

| Fuente | URL | País | Categoría | Acceso | Condiciones | Costo | Frecuencia | Estado |
|---|---|---|---|---|---|---|---|---|
| USGS Earthquake Hazards | earthquake.usgs.gov/earthquakes/feed/ | EE. UU. | Desastres | GeoJSON público | Dominio público; citar USGS | $0 | 30 min | Conectada (v1) |
| GDACS | gdacs.org/xml/rss.xml | UE/ONU | Desastres | RSS público | Uso libre con aviso de responsabilidad de la CE; citar GDACS | $0 | 30 min | Conectada (v1) |
| NASA EONET v3 | eonet.gsfc.nasa.gov | EE. UU. | Desastres | API pública sin clave | Datos abiertos NASA; citar | $0 | 60 min | Conectada (v1) |
| GDELT DOC 2.0 | api.gdeltproject.org | EE. UU. | Todas | API sin clave | Abierto con atribución; solo titular y enlace | $0 | 30 min, 5 consultas en rotación | Conectada (v1) |
| Argus Global 360 | Base de notas del sitio | México | Todas | Directo (publicQuery) | Propio | $0 | En cada lectura (caché 5 min) | Conectada (v1) |
| OpenFreeMap | tiles.openfreemap.org | — | Mapa base | Sin clave | Atribución OpenFreeMap/OpenMapTiles/OSM | $0 | Por visita (no usa Netlify) | Conectada (v1) |
| Natural Earth | naturalearthdata.com | — | Geografía | Descarga | Dominio público | $0 | Incluido en el código | Conectada (v1) |
| ReliefWeb API v2 | api.reliefweb.int | ONU | Humanitaria | Requiere `appname` aprobado desde nov 2025 | Gratis | $0 | — | Pendiente: solicitar appname |
| ACLED | acleddata.com | EE. UU. | Conflictos | Cuenta myACLED | Uso gratuito no comercial; redistribución/comercial requiere licencia; datos con retraso | $0 / licencia | — | No integrar sin licencia; revisión manual |
| UCDP | ucdp.uu.se | Suecia | Conflictos | API con token gratuito | CC BY 4.0 | $0 | Mensual | Fase 3 |
| NASA FIRMS | firms.modaps.eosdis.nasa.gov | EE. UU. | Incendios | MAP_KEY gratuito | Datos abiertos | $0 | — | Fase 3 (requiere MAP_KEY de Diego) |
| SSN (UNAM) | ssn.unam.mx | México | Sismos | Feed público | Citar SSN | $0 | — | Fase 3: verificar feed |
| Banxico SIE | banxico.org.mx/SieAPIRest | México | Economía | Token gratuito | Citar Banxico | $0 | — | Fase 6 (token de Diego) |
| FRED | fred.stlouisfed.org | EE. UU. | Economía | API key gratuita | Citar | $0 | — | Fase 6 |
| Medios (BBC, DW, France 24, Al Jazeera, El País, etc.) | RSS oficiales | Varios | Todas | RSS | Solo titular + enlace; sin texto completo | $0 | — | Fase 3: verificar cada RSS y sus términos |
| Reuters, AP, Bloomberg, FT | — | — | — | Licencia comercial | Sin RSS abierto utilizable | Pago | — | Descartadas por costo; solo vía GDELT (titular+enlace) y revisión manual |
| Conflict Radar 360 | conflictradar360.com | — | Conflictos | Sin API, RSS ni términos públicos localizables | — | — | — | No integrable; acceso directo manual + propuesta de colaboración |

Nota: el contenedor de desarrollo no puede consultar estas fuentes directamente (red restringida); los conectores se probaron con datos de ejemplo con la estructura documentada y se validarán en la versión de prueba de Netlify.

## Agregadas en v1.1
| Fuente | Acceso | Uso | Frecuencia |
|---|---|---|---|
| Noticias ONU — Paz y seguridad | RSS público https://news.un.org/feed/subscribe/es/news/topic/peace-and-security/feed/rss.xml | Titular, resumen breve del feed y enlace | 60 min |
| France 24 en español | RSS público https://www.france24.com/es/rss | Solo titulares de conflictos/geopolítica/defensa/marítimo con enlace | 30 min |
| Natural Earth (admin 0, 1:110m) | Dominio público | Polígonos de países, población y PIB estimados | Estático |
| Capas editoriales (zonas, bases, puertos, rutas) | Elaboración propia con fuentes abiertas (CFR Global Conflict Tracker, Crisis Group, Noticias ONU) | Contexto; ubicaciones aproximadas | Revisión mensual |

## Agregadas en v1.2
| Fuente | URL | Uso | Notas |
|---|---|---|---|
| InSight Crime (es) | https://insightcrime.org/es/feed/ | Titular, resumen breve del feed y enlace | Cada 2 h; se omiten perfiles. |
| Infobae México | https://www.infobae.com/arc/outboundfeeds/rss/category/mexico/ | Titular, resumen breve del feed y enlace | Cada 30 min; solo notas con tipo de suceso de seguridad. Nunca se guarda el texto completo. |
