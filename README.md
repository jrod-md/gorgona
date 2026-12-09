<p align="center">
  <img src="assets/logo/gorgona_wordmark_transparente.png" width="520" alt="Gorgona, Panamá">
</p>

<p align="center">
  <strong>Panamá se colecciona.</strong><br>
  Una app de turismo en la que cada lugar del país tiene su estampilla, y solo se consigue yendo.
</p>

<p align="center">
  <img src="assets/readme/estampillas_pliego01.png" alt="Las ocho estampillas del Pliego 01: Gorgona, Barro Colorado, Puente de Gamboa, Esclusas de Miraflores, Plaza de la Independencia, Arco Chato, Las Bóvedas y Panamá Viejo">
</p>

---

## Qué es

Gorgona es una app de turismo para Panamá. El viajero llega a un lugar, la app confirma por GPS que está ahí y le entrega la estampilla de ese sitio. Si no hay señal, escanea el código QR del letrero y el sello vale igual. Las estampillas se pegan en un pasaporte personal con la fecha, un matasellos violeta y una nota escrita por el propio viajero.

Las guías de turismo te dicen adónde ir. Gorgona te deja algo de haber ido.

La idea de coleccionar sellos por lugar viene de EKITAG, la app de JR East que da sellos digitales en estaciones de tren de Japón. Gorgona la lleva al turismo de Panamá y le suma una condición propia: en cada pliego, los lugares que todos conocen van junto a otros que la gente pasa de largo.

## Pantallas

<table>
  <tr>
    <td width="33%" valign="top"><img src="assets/readme/portada_telefono.png" alt="Portada en teléfono: 'Panamá se colecciona' con las ocho estampillas del pliego, una sellada y siete por conseguir"></td>
    <td width="33%" valign="top"><img src="assets/readme/pasaporte.png" alt="Pasaporte: la serie 01 como página azul, con la estampilla de Gorgona sellada y tres en línea por conseguir"></td>
    <td width="33%" valign="top"><img src="assets/readme/lugar_gamboa.png" alt="Página de lugar del Puente de Gamboa con la estampilla, la nota a mano y el texto verificado con sus fuentes"></td>
  </tr>
  <tr>
    <td valign="top"><b>Portada.</b> Ocho estampillas, una sellada. Las que faltan se ven en línea, como invitación.</td>
    <td valign="top"><b>Pasaporte.</b> Cada serie es una página entera en un color de Panamá.</td>
    <td valign="top"><b>Lugar.</b> Por qué ir, cómo se sella y qué está verificado, con sus fuentes.</td>
  </tr>
</table>

Son prototipos de diseño con datos de ejemplo, a 390 px de ancho. La app todavía no existe como código.

## Cómo funciona

1. **Llegas.** La estampilla se desbloquea cuando el GPS confirma que estás en el lugar. Si no hay señal (lugares techados, monte), el letrero del sitio tiene un código QR.
2. **La sellas.** Mantienes presionado y cae el matasellos violeta con el lugar y la fecha.
3. **Es tuya.** Queda en el pasaporte con tu nota a mano, y la puedes poner sobre tu foto del lugar para compartirla.
4. **Vas por la siguiente.** Lo que falta se ve como una estampilla en blanco con su grabado en línea.

La colección vive en el teléfono, sin cuenta ni nube, con un respaldo que se descarga y se restaura.

## Pliegos

Panamá no cabe en una lista, y una lista de cien lugares no invita a empezar. Por eso la colección crece en pliegos: de seis a ocho lugares con un tema y una zona, que se recorren en uno o dos fines de semana. Los lugares sin pliego entran como sellos sueltos.

| Pliego | Tema | Estado |
|---|---|---|
| **01** | El Canal y la ciudad vieja: Gorgona, Barro Colorado, Puente de Gamboa, Esclusas de Miraflores, Plaza de la Independencia, Arco Chato, Las Bóvedas y Panamá Viejo | Ocho estampillas terminadas en vector |
| **02** | Coclé, la tierra del pinta'o: El Valle, Penonomé, La Pintada, El Caño, Natá y Aguadulce | Paradas propuestas, en verificación |
| **03** | Portobelo y San Lorenzo: las esclusas de Agua Clara, los fuertes del Caribe y Nombre de Dios | Paradas propuestas, en verificación |

## Datos verificados

Una app que te manda a un lugar no puede inventarse el lugar. Cada dato que la app muestra se busca y se cita, y lo que no se pudo confirmar se marca como pendiente en vez de redondearse. La página de lugar enseña esa diferencia: el Puente de Gamboa tiene confirmados qué es y dónde está, y marcados como pendientes cómo llegar, si se cruza a pie, el horario y el costo.

Todo eso vive en [docs/03 · Investigación y fuentes](docs/03-investigacion-y-fuentes.md), con la fecha de consulta de cada fuente y las coordenadas de cada parada tomadas de OpenStreetMap.

Los lugares y las series también son datos, no código. Viven en `contenido/` como JSON, con sus fuentes, su designación oficial, su estado de visita y la fecha de su última verificación, y un validador sin dependencias revisa que cumplan el modelo (`node scripts/validar-contenido.mjs`). La primera serie con criterio externo es la Ruta Colonial Transístmica: los seis componentes que la UNESCO inscribió como Patrimonio Mundial en 2025. Los ocho lugares anteriores quedaron en una serie de ejemplo, marcados como pendientes de fuentes. El modelo, la política de curaduría y cómo agregar una parada están en [CONTENIDO](docs/CONTENIDO.md).

## Identidad

<table>
  <tr>
    <td width="200" valign="top"><img src="assets/readme/icono.png" width="180" alt="Ícono de Gorgona: la estampilla de Gorgona a color, una iglesia semi inundada entre dos árboles, sobre fondo azul marino"></td>
    <td valign="top">
      <b>El nombre.</b> Gorgona fue un pueblo de la ruta transístmica que quedó bajo el lago Gatún cuando se construyó el Canal. La marca parte de ahí: los lugares que el mapa olvidó, esperando a que alguien vuelva a buscarlos.<br><br>
      <b>El ícono</b> es la estampilla 01 del pliego, la iglesia semi inundada de Gorgona, centrada sobre azul marino para que la máscara de iOS o Android no corte el dentado.<br><br>
      <b>La referencia</b> es la imprenta postal panameña de 1903 a 1953 y los matasellos violeta de los sobres de primer día, fotografiados en el Museo del Canal Interoceánico.
    </td>
  </tr>
</table>

La interfaz se llama **Álbum Panamá**. Cada serie es una página a sangre en un color del país, las estampillas van a color sobre papel blanco y lo que escribe el viajero aparece en letra a mano. Los títulos van en Bricolage Grotesque y las notas en Caveat.

| Tinta | Hex | Uso |
|---|---|---|
| Canal | `#1D5FA6` | serie del Canal, wordmark dentro de la app |
| Casco | `#B8352B` | serie del Casco Antiguo, sombra del wordmark en la app |
| Hoja | `#3F6E1F` | acento, estado verificado |
| Matasellos | `#5B3F8C` | solo el sello |
| Tinta | `#111111` | texto |
| Marino de marca | `#1F2C52` | wordmark completo y fondo del ícono |

## Estado

- **Hecho:** identidad (wordmark e ícono en vector), las ocho estampillas del Pliego 01 en vector, con versión a color y versión en línea, y el diseño de la interfaz en teléfono y escritorio: portada, pasaporte, página de lugar, sellar, estampilla, mapa, código QR, recuerdos y perfil.
- **En curso:** verificar las paradas de los Pliegos 02 y 03 antes de ilustrarlas.
- **Siguiente:** el concept web mobile-first, un sitio que se vea y se navegue como la app con datos de ejemplo. Una app nativa vendría después.

## Repositorio

```
assets/logo/              wordmark e ícono finales, en SVG y PNG
assets/estampillas/       las estampillas del Pliego 01 (SVG maestro, PNG a color y PNG en línea)
assets/readme/            imágenes de este README
docs/                     concepto, identidad, investigación y decisiones
contenido/               series y paradas en JSON, con fuentes y estado
herramientas/vectorizar/  scripts del logo (separación de tintas) y de montaje de estampillas
scripts/                  validador del contenido y sus pruebas
```

## Documentación

- [01 · Concepto](docs/01-concepto.md): la idea, la referencia de EKITAG y cómo se obtiene un sello.
- [02 · Identidad de marca](docs/02-identidad-de-marca.md): nombre, wordmark, ícono y paleta, con los retoques y sus razones.
- [03 · Investigación y fuentes](docs/03-investigacion-y-fuentes.md): cada dato con su fuente y su nivel de certeza, y los candidatos de pliego.
- [04 · Decisiones y descartes](docs/04-decisiones-y-descartes.md): qué se probó, qué se descartó y por qué.
- [Contenido como datos](docs/CONTENIDO.md): el modelo de series y paradas, la política de curaduría y el validador.

## Sobre el proyecto

Proyecto semestral de José para el curso DS8 de la Universidad Tecnológica de Panamá. Es independiente: no está afiliado a ninguna entidad de turismo ni al gobierno de Panamá.
