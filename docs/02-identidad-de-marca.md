# 02 · Identidad de marca

## El nombre

**Gorgona** era un pueblo de la ruta transístmica. La creencia popular es que todos los pueblos de la Zona del Canal quedaron bajo el lago Gatún. En realidad, la mayoría fueron despoblados y desmantelados por una decisión política, y algunos nunca se inundaron (Emperador, Nuevo Gatún). Gorgona sí quedó bajo el agua del lago. Por eso la marca habla de "lugares que el mapa olvidó". Ver fuentes en `03-investigacion-y-fuentes.md`.

## Wordmark (`assets/logo/gorgona_wordmark*.svg`)

"GORGONA" en mayúsculas condensadas y pesadas, en azul, con una sombra roja desplazada abajo a la derecha. Debajo, un filete ornamental simétrico con una estrella roja de cinco puntas en el centro y "PANAMÁ" en versalitas serif muy espaciadas. **Se usa tal cual; no se modifica.**

Retoques aplicados al vectorizarlo:

- Se quitaron manchas azules que la IA dejó dentro de la sombra roja.
- El filete no era simétrico: la mitad derecha ahora es el reflejo exacto de la izquierda.
- La estrella estaba torcida. Se reemplazó por una regular, como las de la bandera, con esquinas apenas suavizadas para igualar la tinta de las letras.
- La irregularidad de las letras se conservó a propósito, porque da el aire de imprenta.

Versiones: con fondo crema (`gorgona_wordmark.svg`) y transparente (`gorgona_wordmark_transparente.svg`).

## Ícono (`assets/logo/gorgona_icono.svg`)

**Versión actual (8 de diciembre de 2026).** El ícono pasó a ser la estampilla 01 del pliego, Gorgona a color (`assets/estampillas/01_gorgona.svg`), centrada sobre el mismo fondo azul marino `#1F2C52`. El papel es blanco, con cielo y agua en azules, copas en verde hoja y el grabado en azul marino. Mantiene la perforación (paso de 47.2 px y radio de 14.6 px), el marco rojo y el tamaño de la versión anterior, unos 65% de ancho por 69% de alto del lienzo de 1024. Así el dentado queda dentro de la zona segura. El cambio lo decidió José para que el ícono coincida con la interfaz "Álbum Panamá", que no usa crema.

Prueba de escala: a 60 px se lee como estampilla con agua y dos árboles; la iglesia se pierde. A 29 px queda solo la estampilla.

### Versión anterior (7 de diciembre de 2026)

Una estampilla cuadrada con perforación, en crema, sobre fondo azul liso de lado a lado. Tiene un marco rojo fino y, adentro, un grabado azul: una iglesia colonial con su campanario, semi inundada (el agua corta las puertas y hay un reflejo partido), con un árbol Panamá a la izquierda y un cuipo a la derecha, ambos con la base bajo el agua, y monte de fondo.

Retoques aplicados:

- La perforación de la IA tenía distinto paso en los lados horizontales y verticales. Se regeneró regular (paso de 47.2 px y radio de 14.6 px sobre un lienzo de 1024), porque las estampillas reales se perforan a máquina.
- El marco rojo, que variaba de grosor, quedó recto.
- Las copas que se salían del marco se recortaron en línea recta contra él.
- La línea del grabado se conservó tal cual.

**Por qué la estampilla no toca el borde:** el sistema le aplica una máscara al ícono. En Android, cada fabricante define la forma (círculo o squircle), y solo una zona segura de 66×66 dentro de 108×108 nunca se recorta. En iOS se entrega un PNG de 1024×1024 sin esquinas redondeadas. Si el dentado tocara el borde, el sistema lo cortaría.

Prueba de escala: a 60 px se sigue leyendo como estampilla con torre de iglesia; los árboles y el agua se vuelven textura.

Limitaciones conocidas:

- El cuipo todavía tiene algo de baobab. Viene del dibujo original; si se quiere corregir, hay que redibujarlo.
- Esa iglesia no es la de Gorgona; es una iglesia colonial genérica inventada por el generador. Para ser fiel, habría que buscar fotos de archivo del pueblo.

`gorgona_estampilla.svg` es esa estampilla crema sin fondo. Queda como archivo de la identidad original; dentro de la app se usa la estampilla 01 a color.

## Paleta

| Nombre | Hex | Uso |
|---|---|---|
| Azul tinta | `#1F2C52` | línea de grabado, texto, fondos oscuros |
| Rojo bandera | `#A33B3B` | sombra del wordmark, marcos, una nota de acento |
| Crema papel | `#F2E8D5` | solo en `gorgona_wordmark.svg` y en la versión anterior del ícono; la interfaz no lo usa (ver "Álbum Panamá") |
| Violeta matasellos | `#5B3F8C` | solo para el matasellos (propuesta) |
| Tintes acuarela (propuesta) | salvia, azul agua deslavado, ocre claro | solo dentro de las ilustraciones de estampillas |

Los colores se tomaron de las fotos del museo. Ojo: azul, rojo, crema y una estrella pueden leerse como "Americana" (camiseta de béisbol, diner gringo). Lo que inclina la lectura hacia Panamá son el contenido y las ilustraciones.

## Tipografía (propuesta, por decidir)

Viene de la jerarquía de la imprenta del museo: el Acta de Independencia de 1903 (Star and Herald) y las postales de I.L. Maduro Jr.

- **Títulos:** palo seco condensado en mayúsculas, que dialogue con el wordmark (por ejemplo Oswald o Bebas Neue, de Google Fonts).
- **Texto:** una serif de lectura (por ejemplo Libre Caslon Text o IBM Plex Serif).
- **Datos** (fechas, coordenadas, números de sello): IBM Plex Mono, la misma de la serie de propuestas.
- Un script ocasional solo para detalles, nunca para la interfaz.

## Dirección de arte (de las fotos del museo)

Lo que José describió como "vintage tropical hecho a tinta a mano" se compone de cuatro capas:

1. **Grabado de línea:** rayado paralelo y cruzado, sin rellenos (Harper's Weekly 1871, Illustrated London News 1888, el techo de grabados).
2. **Color aplicado a mano encima:** acuarela transparente que no tapa la línea (el techo de luz, el mapa en relieve).
3. **Imprenta postal:** sobres de primer día de 1953 a dos tintas, estampillas dentadas y matasellos circulares violeta; postales de Maduro con bandera, laurel y estampillas superpuestas.
4. **Tipografía de imprenta:** palo seco condensado con sombra, marcos ornamentales victorianos y pies de texto en serif pequeña.

## Reglas de casa

1. La interfaz es limpia y moderna. **La textura vive solo en los coleccionables** (estampillas, matasellos, pasaporte). Si todo tiene textura, nada destaca.
2. La textura está en la línea, no en la suciedad: nada de manchas, papel roto ni filtro sepia.
3. Se toma la técnica, no la mirada: mucho material del museo es de la Zona del Canal o de ilustradores extranjeros que veían Panamá como exótico. Hay que anclarse en lo republicano (Maduro, Star and Herald, sobres de 1953).
4. Nada de marcas ajenas (Coca-Cola, Judge) ni del cartel de cigarrillos "Panama", que es de una tabacalera de Bombay, no panameña.
5. Usar árboles nativos (árbol Panamá, cuipo), no palmas de postal.
6. Una sola nota roja por pieza.
