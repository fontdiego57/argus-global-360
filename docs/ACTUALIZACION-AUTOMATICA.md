# Actualización automática de noticias — Argus Global 360

Guía que sigue la tarea programada en cada corrida. Diego autorizó publicar sin aprobación previa
(17 dic 2026). Si quiere que se haga énfasis en un tema, lo anota en `docs/ENFASIS.md`.

Sitio: https://argus-global-360.netlify.app · Netlify site id: `35c17955-d926-481d-93d0-da7d34cbc263`
Repositorio: `fontdiego57/argus-global-360` (rama `main`, fuente oficial del código).

## Reglas editoriales (no negociables)

1. **Nada inventado.** Ni hechos, ni cifras, ni citas, ni fuentes, ni fotos.
2. **Cada dato en 2 o más fuentes independientes.** Republicaciones de una misma agencia (AP, Reuters, EFE)
   cuentan como **una**. Lo que solo aparezca en una fuente se omite. Si las fuentes no coinciden, se dice
   que no coinciden y no se da una cifra única.
3. Cada nota lleva sus fuentes en `sources` con la **URL exacta del artículo** (no portadas ni buscadores).
4. Bloques: `[HECHO]` para lo confirmado; `[DECLARACIÓN: quién]` para citas (también con 2 fuentes);
   `[EN DESARROLLO]` para lo no confirmado; `[ANÁLISIS]` para la interpretación propia, separada de los hechos.
5. Notas de mercados (`trading`, `metales-preciosos`, `energia` con precios) terminan con `${INVEST}`.
6. Fotos: **cada nota lleva su PROPIA foto**, relacionada con lo que dice (lugar, institución, persona o tema),
   y **ninguna foto se repite** entre notas (pedido de Diego). Solo de Wikimedia Commons con licencia libre
   (CC0, dominio público, CC BY o CC BY-SA), con autor y licencia en el crédito. Búsquela con
   `node scripts/buscar-foto.mjs "lugar o tema"`: ya filtra licencias libres y descarta las usadas. Pie honesto:
   "Foto de archivo" (no es del suceso). Nunca imágenes generadas por IA ni de medios con derechos.
   Solo si de verdad no hay ninguna libre y adecuada, se omite `heroImage` y el `mapEvent` genera un mapa.
7. Redacción propia en español de México, con perspectiva mexicana (`mexicoImpact`). Sin copiar párrafos.
8. Fecha: `at` = momento real de publicación (UTC, ahora). `eventDate` = fecha del hecho si es anterior. No antedatar.

## Pasos de cada corrida

1. **Preparar.** `add_repo` de `fontdiego57/argus-global-360` (acceso push) y clonar; `npm ci`.
2. **Leer `docs/ENFASIS.md`.** Los temas activos tienen prioridad: cobertura más amplia y, si procede, `featured: true`.
3. **Ver qué ya existe** para no duplicar: `grep -rho 'slug: "[^"]*"' src/data | sort` y
   `grep -ho '"slug": "[^"]*"' content/noticias/*.json | sort`.
4. **Actualizar lo que esté "en desarrollo".** Busque `"developing": true` y bloques `[EN DESARROLLO]` en
   `content/noticias/*.json` (y `developing: true` en `src/data`). Si ya hay confirmación en 2 fuentes, edite esa
   nota: sustituya el bloque, agregue `[HECHO]`, ponga `developing` en `false`, agregue las fuentes nuevas y
   `updatedAt` con la hora actual. No cambie su `slug` ni su orden.
5. **Investigar** con WebSearch (modo "standard"; "extended" solo si hace falta) las noticias de las últimas
   ~12 horas. Objetivo por corrida: **4 a 8 notas nuevas** que cubran, según lo que haya: México (política,
   economía, seguridad), EE. UU.–México y comercio, geopolítica (Medio Oriente, Rusia–Ucrania, China),
   economía global y bancos centrales, oro/plata/petróleo/mercados, tecnología. Mejor menos notas que una nota floja.
6. **Escribir** las notas como DATOS en `content/noticias/AAAA-MM-DD.json` (día del centro de México).
   Es un arreglo JSON; cada nota:
   ```json
   { "at": "2026-12-18T13:05:00Z", "slug": "…", "kind": "noticia", "title": "…", "subtitle": "…",
     "category": "economia", "regions": ["mexico"], "countries": ["MEX"], "tags": ["…"],
     "summary": ["…", "…"], "body": "[HECHO] … según X y Y.\n\n[ANÁLISIS] …",
     "context": "…", "whyItMatters": "…", "consequences": "…", "mexicoImpact": "…",
     "mapEvent": { "lat": 19.43, "lng": -99.13, "kind": "evento", "label": "…" },
     "heroImage": { "archivo": "Nombre en Commons.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/…/1280px-….jpg",
                    "autor": "…", "licencia": "CC BY-SA 4.0", "alt": "Qué se ve en la foto", "pie": "… Foto de archivo." },
     "sources": [{ "name": "Medio — Título", "url": "https://…" }, { "name": "Medio 2 — Título", "url": "https://…", "type": "oficial" }],
     "authorName": "Redacción Argus Global 360", "authorRole": "Economía" }
   ```
   - Si el archivo del día ya existe, **agregue al final** del arreglo (el id depende de la posición). Si no existe,
     créelo; **no hay que registrarlo** en ningún otro archivo.
   - Saltos de línea del cuerpo como `\n` dentro de la cadena JSON. Notas de mercados: el cuerpo termina con
     `Este contenido es informativo y no constituye asesoría de inversión.`
   - `heroImage`: copie el bloque que imprime `scripts/buscar-foto.mjs` y escriba `alt` y `pie` propios. `mapEvent.kind`: conflicto | tension |
     diplomacia | evento | economia. `type` de fuente (opcional): oficial | primaria | agencia | medio | academica | datos.
   - Extensión: 250–450 palabras por nota, con contexto, cifras, cronología y qué sigue.
     Categorías válidas: ver `src/config/categories.ts`. `kind`: noticia | analisis | breve | explicador.
   - **No modifique código** (`src/`, `package.json`, etc.): esta tarea solo escribe en `content/noticias/`.
7. **Verificar:** `npx vitest run tests/noticias-datos.test.ts tests/seed.test.ts` (exigen JSON válido, 2+ fuentes
   distintas por nota, slugs únicos y `eventDate` ≤ publicación). Si algo falla, corríjalo o quite la nota.
   No hace falta `npm run build`.
8. **Guardar en GitHub:** commit en `main` que solo toque `content/noticias/`, con un mensaje que liste las notas, y
   `git -c push.negotiate=true push origin main` (reintentar hasta 4 veces con espera creciente si es error de red).
9. **NO publicar el sitio.** No use `deploy-site` ni ningún otro despliegue: cada publicación a producción cuesta
   15 créditos de Netlify (plan gratuito, 300 al mes; al agotarse, el sitio se pausa). La página lee
   `content/noticias/` de GitHub al momento; las notas aparecen solas en unos minutos.
10. **Comprobar en vivo** unos 5–10 minutos después del push: cada `/noticia/<slug>` nuevo responde 200
    (puede tardar un poco por la caché). Si después de 15 minutos no aparece, dígalo en el informe; no despliegue.
11. **Reporte final** (último mensaje de la sesión), breve y en español: notas publicadas (título + enlace),
    notas actualizadas, y lo que se descartó por no tener 2 fuentes.

## Lo que la tarea NO hace

- No cambia diseño, marca, código, configuración de Netlify ni variables de entorno.
- No despliega el sitio (ni con `deploy-site` ni de ninguna otra forma).
- No borra notas publicadas. Una corrección se hace editando la nota y explicándolo en el cuerpo.
- No publica en Instagram ni redes.
