# Guía editorial de Argus Global 360

Manual para quienes escriben, editan y publican. No necesita saber programar.

---

## 1. Entrar al panel

1. Abra `https://sudominio.mx/admin`.
2. Escriba su correo y contraseña. Si los olvidó, pida a un administrador que la restablezca en **Usuarios**.
3. La sesión dura 12 horas. Use **Salir** al terminar si está en una computadora compartida.

### Roles

| Rol | Qué puede hacer |
|---|---|
| **Colaborador** | Proponer notas y avanzarlas hasta «Investigación» |
| **Reportero** | Redactar, subir fotos, agregar fuentes, avanzar su nota una etapa a la vez hasta «Pendiente de aprobación» |
| **Editor** | Todo lo anterior + verificar fuentes, aprobar contenido de IA, aprobar, programar, publicar, corregir, marcar última hora/destacadas, gestionar categorías |
| **Administrador** | Todo lo anterior + usuarios, configuración del medio e integraciones |

---

## 2. Crear una nota

**Panel → Nueva nota.** El editor tiene cinco pestañas:

1. **Texto** — titular, subtítulo, resumen ejecutivo (un punto por línea), cuerpo, contexto, «¿Por qué importa?», consecuencias e impacto para México.
2. **Fuentes** — cada fuente con nombre, enlace y tipo. Solo un editor puede marcarla como **verificada**.
3. **Multimedia** — foto principal, galería y videos.
4. **Clasificación** — categoría, regiones, países, etiquetas, punto en el mapa, última hora, destacada, «en desarrollo».
5. **SEO** — título y descripción para buscadores (si los deja vacíos se usan el titular y el subtítulo).

Use **Guardar** con frecuencia. Cada guardado queda en el **historial** (columna derecha) con quién cambió qué.
**Vista previa** muestra la nota tal como se verá publicada.

### 2.1 Cómo escribir el cuerpo (Formato Argus)

Escriba párrafos normales separados por una línea en blanco. Para que el lector distinga **hechos**, **declaraciones**, **hechos en desarrollo** y **análisis**, empiece el párrafo con una etiqueta:

```
[HECHO] La Cámara de Diputados aprobó la reforma con 320 votos a favor.

[DECLARACIÓN: María Pérez, secretaria de Economía] «Esto dará certidumbre a la inversión».

[EN DESARROLLO] Las autoridades aún no confirman el número de detenidos.

[ANÁLISIS] La votación muestra que la coalición conserva mayoría calificada…
```

| Escriba | Resultado |
|---|---|
| `## Subtítulo` | Subtítulo dentro de la nota |
| `> Texto de la cita — Autor` | Cita destacada |
| `**negritas**`, `*cursivas*` | Formato |
| `[texto](https://enlace)` | Enlace |
| `[IMAGEN: url | pie de foto | crédito | licencia]` | Foto dentro del texto |
| `[VIDEO: url | título]` | Video de YouTube, Vimeo o MP4 |
| `[GRÁFICA: Título | Ene=10, Feb=12.5 | Fuente | %]` | Gráfica de barras |
| `[MAPA: 19.43, -99.13 | Ciudad de México]` | Mapa con un punto |

**Las gráficas solo deben usar cifras tomadas de una fuente citada.** Escriba siempre la fuente en el tercer campo.

---

## 3. Fuentes y verificación

- Toda nota necesita **al menos una fuente** para pasar de «Verificación de fuentes».
- Ninguna nota avanza más allá de esa etapa si tiene fuentes **sin verificar**.
- Verificar significa: abrir el enlace, confirmar que dice lo que la nota afirma y que el documento es auténtico. El sistema guarda quién verificó y cuándo.
- Prefiera fuentes primarias (comunicados oficiales, documentos, datos) sobre otros medios.
- Si una fuente desaparece o cambia, quítele la verificación y revise la nota.

---

## 4. El flujo de trabajo (9 etapas)

| # | Etapa | Qué significa |
|---|---|---|
| 1 | Noticia detectada | Alguien vio el tema |
| 2 | Investigación | Se reúnen datos y fuentes |
| 3 | Redacción | Se escribe |
| 4 | Verificación de fuentes | Un editor revisa cada fuente |
| 5 | Producción multimedia | Fotos, video, gráficas, mapa |
| 6 | Pendiente de aprobación | Lista para revisión final |
| 7 | Aprobada | Lista para salir |
| 8 | Programada | Saldrá sola en la fecha indicada |
| 9 | Publicada | Visible para el público |

Los botones de la columna derecha muestran solo los pasos permitidos para su rol. Si falta algo (fuentes, foto sin crédito, aprobación de IA), el sistema lo dice y no deja avanzar. Siempre se puede **regresar** a una etapa anterior.

**Para publicar** se necesita: titular, resumen, cuerpo, categoría, fuentes verificadas y, si hay foto principal, su crédito y licencia.

**Para programar**: con la nota aprobada, en la columna derecha (*Publicación → Programar para*) elija fecha y hora (hora de su navegador), guarde y avance a «Programada». La nota aparece sola a esa hora.

---

## 5. Contenido generado con IA

La IA **solo prepara borradores**. Nada generado automáticamente se publica sin autorización humana.

- **Panel → Cola de IA**: aquí llegan borradores (artículos, resúmenes del día, titulares, guiones de reel, historias, carruseles, newsletters). También puede pedir uno nuevo: elija el tipo, pegue su investigación o elija una nota, y pulse **Generar**.
- Las notas creadas por IA llevan la marca **«Generada con IA»** y sus fuentes llegan **sin verificar**.
- Antes de aprobar una nota de IA, un editor debe leerla completa y pulsar **«He revisado el contenido de IA: aprobar»** (queda registrado su nombre). Sin eso, la nota no puede pasar a «Aprobada».
- Si ve `[FALTA DATO: …]` en un borrador, significa que el modelo no tenía la información. Complete con datos verificados o elimine la frase. **Nunca** acepte cifras, citas o fuentes que no pueda comprobar.
- Las imágenes generadas con IA solo pueden usarse como ilustración y deben marcarse como tales en la biblioteca de medios. **Nunca** como fotografía de un acontecimiento real.

---

## 6. Fotos y videos

**Panel → Fotos y videos → Subir.** Para cada archivo es obligatorio indicar:

- **Texto alternativo** (describe la imagen para personas ciegas y para Google)
- **Crédito** (autor o agencia)
- **Fuente** y, si aplica, enlace de origen
- **Licencia** (p. ej. «Propia», «Cortesía Presidencia, uso editorial», «CC BY 4.0»)
- Si fue generada con IA

Use solo material propio, con permiso o con licencia compatible. Si no tiene foto, la nota muestra una ilustración neutra marcada «Ilustración · sin fotografía».

---

## 7. Instagram y redes

**Panel → Instagram y redes**, elija una nota **publicada**:

- **Historia** 1080×1920, **Publicación** 1080×1350 y **Carrusel** (varias diapositivas). Cambie el tema (marca, oscuro, claro) y descargue cada imagen.
- **Texto del post**, **hashtags** y **guion de reel** (30–60 s) listos para copiar.
- Los diseños usan el logo, colores y nombre definidos en **Configuración**.
- **Publicar directo en Instagram** solo aparece cuando el administrador conecta la cuenta (Meta Graph API). Mientras tanto, descargue y publique desde la app.

Las notas de demostración no se pueden publicar en Instagram.

---

## 8. Corregir una nota publicada

1. Abra la nota en **Notas**, haga el cambio.
2. Si el error afectaba la información (cifra, nombre, hecho), escriba en **Corrección pública** qué se corrigió. Aparecerá al final de la nota con fecha, como exige nuestra Política de correcciones.
3. Si fue una errata menor (ortografía), deje la corrección pública vacía y escriba una **nota interna**.
4. **Guardar.** El historial conserva la versión anterior.

---

## 9. Portada: última hora y destacadas

En *Clasificación*:
- **Última hora**: la nota aparece en la barra roja superior. Quítela cuando deje de ser urgente.
- **Destacada**: candidata a la nota principal de la portada.
- **En desarrollo**: muestra la marca «En desarrollo» mientras la historia sigue cambiando.

---

## 10. Antes del lanzamiento (administrador)

1. **Configuración** → desmarque **Mostrar contenido de demostración**. (Con Supabase, las notas de demostración no existen.)
2. Ajuste nombre, lema, logo, colores, redes sociales y correo de contacto.
3. Revise los textos de las páginas institucionales (Quiénes somos, Política editorial, Aviso de privacidad, etc.) con su asesor legal.
4. **Integraciones**: confirme qué está activo.
5. **Usuarios**: cree las cuentas del equipo con el rol mínimo necesario.

---

## 11. Estadísticas y suscriptores

- **Estadísticas** muestra lecturas reales contadas por el propio sitio (sin cookies). «Más leídas» aparece en la portada cuando hay suficientes lecturas reales (≥ 20 en 7 días); antes de eso no se muestra para no inventar un ranking.
- **Configuración → Suscriptores del newsletter → Descargar CSV** para importar la lista en su proveedor de correo.
