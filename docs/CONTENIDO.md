# Contenido como datos

Los lugares y las series de Gorgona no viven dentro del código: viven en dos archivos JSON en `contenido/`, y un validador revisa que cada dato cumpla el modelo antes de que la app lo use. Así se puede ver qué dice cada parada, de dónde salió cada dato y qué falta por confirmar, sin leer JavaScript.

```
contenido/series.json     las series, con su criterio de selección y sus paradas en orden
contenido/paradas.json    cada parada con sus fuentes, su estado y su arte
scripts/validar-contenido.mjs        el validador (Node, sin dependencias)
scripts/validar-contenido.test.mjs   sus pruebas
```

## El modelo

### Parada

| Campo | Qué es |
|---|---|
| `id` | Identificador único, en minúsculas con guiones. No se cambia una vez publicado, porque el progreso del pasaporte se guarda con él. |
| `serie` | `id` de la serie a la que pertenece. |
| `nombre` | `{ "es": ..., "en": ... }` |
| `descripcion` | `{ "es": ..., "en": ... }`. Redactada con palabras propias a partir de las fuentes, nunca copiada. |
| `coordenadas` | `{ "lat": ..., "lon": ... }` en grados decimales, dentro de Panamá. `null` si no se conocen, y entonces las notas deben decir que están pendientes. |
| `radio_m` | Radio de la geocerca en metros (entero entre 10 y 5000). Es la distancia a la que el GPS da el sello. |
| `designacion_oficial` | `{ "tipo", "codigo", "nombre": {es, en}, "url" }` o `null`. Por ejemplo, el número de componente de la UNESCO. |
| `fuentes` | Lista de `{ "titulo", "url", "consultado" }`, con la fecha de consulta en formato AAAA-MM-DD. Si una fuente no es oficial (prensa, por ejemplo), el título lo dice. |
| `estado` | `abierto`, `en restauración`, `cerrado` o `desconocido`. Mientras no haya una fuente oficial vigente que lo confirme, es `desconocido`. |
| `ultima_verificacion` | Fecha AAAA-MM-DD de la última revisión de las fuentes, o `null` si nunca se verificó. |
| `verificado_por` | Quién revisó y cómo (por ejemplo, "investigación de escritorio, sin visita de campo"). Vacío si nadie lo verificó. |
| `notas` | Lo que falta por confirmar y cualquier advertencia sobre los datos. Puede ser texto vacío. |
| `transporte_publico` | Opcional. Cómo llegar en Metro o MetroBus: `{ "opciones", "fuentes", "ultima_verificacion", "notas" }`. Cada opción es `{ "modo", "ruta", "nombre_oficial", "subir_en", "bajar_en", "indicacion" }`, con `modo` igual a `metro` o `metrobus` y al menos `subir_en` o `bajar_en`. Si el campo no está, todavía no se investigó; si `opciones` está vacía, se investigó y no hay Metro ni MetroBus cerca. Las rutas cambian, así que siempre lleva fuente y fecha. La fuente de registro es el operador (Metro de Panamá, MiBus); un mapa comercial como Google Maps sirve para contrastar y se menciona en `notas`, pero sus datos no se copian. |
| `arte` | `{ "archivo", "tipo", "credito" }`. El tipo es `provisional-ia` o `artista`. Si la parada todavía no tiene ilustración, los tres campos van vacíos. |
| `presentacion` | Datos solo de interfaz: código y título de la estampilla, texto del matasellos, sector, etiqueta corta, cómo llegar, posición en el mapa esquemático, código QR y si aparece obtenida en la demo. El validador no los revisa. |

### Serie

| Campo | Qué es |
|---|---|
| `id` | Identificador único. |
| `nombre` | `{ "es", "en" }` |
| `descripcion` | `{ "es", "en" }` |
| `criterio` | Por qué estas paradas y no otras. Debe apoyarse en algo externo. |
| `fuente_criterio` | Opcional: la fuente que respalda el criterio, con el mismo formato que una fuente de parada. |
| `paradas` | Lista ordenada de `id` de paradas. Cada parada pertenece a una sola serie. |
| `presentacion` | Código, subtítulo y color de la serie en la interfaz. |

## Política de curaduría

Una serie existe porque una fuente o una designación externa la respalda, no porque un lugar nos guste. La Ruta Colonial Transístmica, por ejemplo, tiene exactamente los seis componentes que la UNESCO inscribió en 2025, ni uno más. Si mañana la autoridad cambia la lista, la serie cambia con ella.

Lo que no se puede confirmar queda vacío y se marca como pendiente en `notas`. No se redondea ni se completa con lo que "seguramente" es cierto. El estado de visita no se da por abierto sin una fuente oficial vigente.

Las rutas de esta demostración son ejemplos. La curaduría final de una ruta real corresponde a la autoridad del sitio o al municipio, y la app lo dice en el pie de cada pantalla.

La serie "Ejemplo" reúne los ocho lugares de la primera versión de la demo. No tiene un criterio externo, sus paradas están en estado `desconocido` y sus notas dicen que faltan fuentes. Está para probar la app, no como ruta.

Las ilustraciones actuales son provisionales y están marcadas como tales. El arte final de cada estampilla se encargará a artistas panameños, y entonces el tipo de arte pasará a `artista` con su crédito.

## Agregar o cambiar una parada

1. Busca al menos una fuente oficial: la página de la designación, de la autoridad del sitio o del municipio. Anota la fecha en que la consultaste.
2. Agrega la parada a `contenido/paradas.json` con todos los campos del modelo. Escribe la descripción con tus palabras, en español y en inglés.
3. Agrega su `id` a la lista `paradas` de su serie en `contenido/series.json`, en el orden de la ruta.
4. Si algún dato no se pudo confirmar, déjalo vacío o en `null` y explica en `notas` qué falta.
5. Corre el validador y las pruebas (abajo). Si el validador falla, el contenido no se publica.

Para cambiar un dato existente, actualiza también la fuente, `ultima_verificacion` y `verificado_por`.

Para sugerir un lugar sin editar archivos, abre un issue con la plantilla "Sugerir un lugar" del repositorio: pide el nombre, la ubicación, por qué debería estar y una fuente.

## Correr el validador

Hace falta Node 18 o superior; no hay dependencias que instalar.

```
node scripts/validar-contenido.mjs
node --test scripts/validar-contenido.test.mjs
```

El validador revisa los campos obligatorios, que las coordenadas caigan dentro de Panamá, que los `id` no se repitan, que cada fuente tenga URL y fecha de consulta, que el arte esté marcado, que cada serie apunte a paradas que existen y que cada parada esté en su serie. Si algo falla, imprime la lista de errores y termina con código 1. Se le puede pasar otra carpeta como argumento: `node scripts/validar-contenido.mjs ruta/a/otra/carpeta`.
