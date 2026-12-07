# Gorgona

**Panamá se colecciona.**

Gorgona es una app de turismo para Panamá en la que cada lugar del país tiene su propia estampilla. El viajero la consigue cuando llega: la app confirma por GPS que está ahí, o, si no hay señal, escanea el código QR del letrero del sitio. Las estampillas se van pegando en un pasaporte personal, ordenado por series, y cada una lleva la fecha, el matasellos y una nota que escribe el propio viajero.

Las guías de turismo te dicen adónde ir. Gorgona te deja algo de haber ido.

![Gorgona](assets/logo/gorgona_wordmark_transparente.png)

## De dónde viene el nombre

Gorgona fue un pueblo de la ruta transístmica que quedó bajo las aguas del lago Gatún cuando se construyó el Canal. La marca parte de esa idea: los lugares que el mapa olvidó, esperando a que alguien vuelva a buscarlos.

## Cómo funciona

1. **Llegas al lugar.** La app verifica tu ubicación por GPS. Si el GPS no te encuentra (lugares techados, poca señal), cada sitio tiene un letrero con su código QR, y el sello vale igual.
2. **Lo sellas.** Mantienes presionado el botón y cae el matasellos violeta con el lugar y la fecha.
3. **Es tuyo.** La estampilla queda en tu pasaporte con tu nota escrita a mano, y puedes ponerla sobre una foto tuya del lugar para compartirla.
4. **Vas por la siguiente.** Los lugares que te faltan se ven como estampillas en blanco con su silueta. Ese vacío es la invitación.

La colección vive en el teléfono, sin cuenta ni nube, con un respaldo que puedes descargar y restaurar.

## Dirección visual: Álbum Panamá

Cada serie es una página entera en un color de Panamá: azul agua para el Canal, rojo teja para el Casco Antiguo y verde hoja como acento. Las estampillas son pequeñas impresiones a color sobre papel blanco, con el grabado en línea encima y la perforación de una estampilla real. Lo que escribe el viajero aparece en letra a mano, y lo conseguido brilla con un foil que se mueve cuando inclinas el teléfono.

La referencia es la imprenta postal panameña de 1903 a 1953 y los matasellos violeta de los sobres de primer día, fotografiados en el Museo del Canal Interoceánico. La idea de coleccionar sellos por lugar viene de EKITAG, la app de JR East que da sellos digitales en estaciones de tren de Japón.

| Ícono | Paleta |
|---|---|
| <img src="assets/logo/gorgona_icono_1024.png" width="160" alt="Ícono de Gorgona: estampilla con una iglesia colonial semi inundada entre un árbol Panamá y un cuipo"> | `#1D5FA6` Canal · `#B8352B` Casco · `#3F6E1F` hoja · `#5B3F8C` matasellos · `#111111` tinta |

## Estado

- **Identidad:** terminada. Wordmark e ícono en vector, en `assets/logo/`.
- **Diseño de la interfaz:** nueve pantallas prototipadas en formato teléfono (bienvenida, pasaporte, lugar por descubrir, sellar, estampilla, mapa, sello por código, recuerdos y perfil), con los gestos de sellar e inclinar.
- **Siguiente:** el concept web mobile-first, que se vea y se navegue como la app, con datos de ejemplo. Después, una versión de escritorio y las estampillas definitivas de las primeras dos series.

## Proceso y fuentes

- [01 · Concepto](docs/01-concepto.md): la idea, la referencia de EKITAG y cómo se obtiene un sello.
- [02 · Identidad de marca](docs/02-identidad-de-marca.md): nombre, wordmark, ícono y paleta.
- [03 · Investigación y fuentes](docs/03-investigacion-y-fuentes.md): los hechos que usa el proyecto, cada uno con su fuente y su nivel de certeza.
- [04 · Decisiones y descartes](docs/04-decisiones-y-descartes.md): qué se probó, qué se descartó y por qué.
- [`herramientas/vectorizar/`](herramientas/vectorizar/): los scripts que separan las tintas y convierten las imágenes del logo en SVG.

## Sobre el proyecto

Proyecto semestral de José para el curso DS8 de la Universidad Tecnológica de Panamá. Es un proyecto independiente: no está afiliado a ninguna entidad de turismo ni del gobierno de Panamá.
