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
6. Fotos: solo las de `PHOTOS` en `src/data/news.ts` (licencia ya verificada) y **solo si corresponden** al tema,
   con pie que diga que es foto de archivo/referencia. Nunca imágenes generadas por IA. Si no hay foto adecuada,
   no se pone `heroImage`; un `mapEvent` con lat/lng genera un mapa de ubicación de dominio público.
7. Redacción propia en español de México, con perspectiva mexicana (`mexicoImpact`). Sin copiar párrafos.
8. Fecha: `at` = momento real de publicación (UTC, ahora). `eventDate` = fecha del hecho si es anterior. No antedatar.

## Pasos de cada corrida

1. **Preparar.** `add_repo` de `fontdiego57/argus-global-360` (acceso push) y clonar; `npm ci`.
2. **Leer `docs/ENFASIS.md`.** Los temas activos tienen prioridad: cobertura más amplia y, si procede, `featured: true`.
3. **Ver qué ya existe** para no duplicar: `grep -rho 'slug: "[^"]*"' src/data | sort`.
4. **Actualizar lo que esté "en desarrollo".** Busque `developing: true` y bloques `[EN DESARROLLO]`. Si ya hay
   confirmación en 2 fuentes, edite esa nota en su archivo: sustituya el bloque, agregue `[HECHO]`, ponga
   `developing: false`, agregue las fuentes nuevas y `updatedAt` con la hora actual. No cambie su `slug` ni su orden.
5. **Investigar** con WebSearch (modo "standard"; "extended" solo si hace falta) las noticias de las últimas
   ~12 horas. Objetivo por corrida: **4 a 8 notas nuevas** que cubran, según lo que haya: México (política,
   economía, seguridad), EE. UU.–México y comercio, geopolítica (Medio Oriente, Rusia–Ucrania, China),
   economía global y bancos centrales, oro/plata/petróleo/mercados, tecnología. Mejor menos notas que una nota floja.
6. **Escribir** las notas en `src/data/daily/AAAA-MM-DD.ts` (día del centro de México):
   ```ts
   import { DESK, INVEST, photo, src, type NewsSeed } from "../news";
   const day: NewsSeed[] = [
     { at: "2026-12-18T13:05:00Z", slug: "…", kind: "noticia", title: "…", subtitle: "…",
       category: "economia", regions: ["mexico"], countries: ["MEX"], tags: ["…"],
       summary: ["…", "…"], body: `[HECHO] … según X y Y.\n\n[ANÁLISIS] …`,
       context: "…", whyItMatters: "…", consequences: "…", mexicoImpact: "…",
       sources: [src("Medio — Título", "https://…"), src("Medio 2 — Título", "https://…")],
       authorName: DESK, authorRole: "Economía" },
   ];
   export default day;
   ```
   Si el archivo del día ya existe, **agregue al final** del arreglo (el id depende de la posición).
   Si es nuevo, regístrelo en `src/data/daily/index.ts`: `import d20261218 from "./2026-12-18";` y
   `["2026-12-18", d20261218],` al final de `DAYS`. Extensión: 250–450 palabras por nota, con contexto,
   cifras, cronología y qué sigue, igual que las notas ampliadas existentes.
   Categorías válidas: ver `src/config/categories.ts`. `kind`: noticia | analisis | breve | explicador.
7. **Verificar:** `npx tsc --noEmit -p .`, `npx vitest run` (las pruebas exigen 2+ fuentes distintas por nota,
   slugs únicos y `eventDate` ≤ publicación) y `npm run build`. Si algo falla, corríjalo o quite la nota.
8. **Guardar en GitHub:** commit en `main` con un mensaje que liste las notas, y
   `git -c push.negotiate=true push origin main` (reintentar hasta 4 veces con espera creciente si es error de red).
9. **Publicar:** Netlify debe desplegar solo con cada push a `main` (repositorio vinculado). Espera 5 minutos y verifica en vivo que las notas nuevas respondan 200. Si no aparecen y tienes la herramienta `deploy-site` del conector Netlify, úsala con el site id de arriba. Si no aparecen y no tienes esa herramienta, dilo claramente en el informe: el sitio en vivo no se actualizó.
   Copie el código a una carpeta temporal excluyendo `node_modules`, `.next`, `.data`, `*.tsbuildinfo`, y ejecute ahí
   el comando `npx` que devuelve la herramienta, anteponiendo
   `NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt`.
10. **Comprobar en vivo:** portada y cada `/noticia/<slug>` nuevo responden 200.
11. **Reporte final** (último mensaje de la sesión), breve y en español: notas publicadas (título + enlace),
    notas actualizadas, y lo que se descartó por no tener 2 fuentes.

## Lo que la tarea NO hace

- No cambia diseño, marca, configuración de Netlify ni variables de entorno.
- No borra notas publicadas. Una corrección se hace editando la nota y explicándolo en el cuerpo.
- No publica en Instagram ni redes.
