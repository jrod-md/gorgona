# Parámetros de las ocho estampillas

Desde el 8 de diciembre de 2026 la escena va como imagen dentro de la plantilla vectorial (`herramientas/vectorizar/estampilla_raster.py`). Ya no se vectoriza: el paso a planos de color perdía el cielo degradado, los grises medios y la forma de los objetos.

| N.º | Lugar | Fuente | Recorte (TOP) | Tinta de línea | Opciones |
|---|---|---|---|---|---|
| 01 | Gorgona | `01_gorgona.webp` | 60 | `#1D5FA6` | — |
| 02 | Isla Barro Colorado | `02_barro_colorado.webp` | 136 | `#1D5FA6` | — |
| 03 | Puente de Gamboa | `03_gamboa.webp` | 100 | `#1D5FA6` | — |
| 04 | Esclusas de Miraflores | `04_miraflores.webp` | 60 | `#1D5FA6` | — |
| 05 | Plaza de la Independencia | `05_plaza_independencia.webp` | 60 | `#B8352B` | `--margen 24` (la fuente trae borde de papel) |
| 06 | Arco Chato | `06_arco_chato_v2.webp` | 40 | `#B8352B` | — |
| 07 | Las Bóvedas y Plaza de Francia | `07_bovedas.webp` | 40 | `#B8352B` | — |
| 08 | Panamá Viejo | `08_panama_viejo.webp` | 100 | `#B8352B` | — |

Cada estampilla tiene tres archivos: el SVG maestro (plantilla vectorial con la escena incrustada en WebP), un PNG a color de 600 px renderizado desde ese SVG, y un PNG `_linea` de 420 × 462 con la escena en una sola tinta y transparencia (es la versión "por conseguir" del pasaporte).

Ejemplo:

```
python herramientas/vectorizar/estampilla_raster.py assets/fuentes-ia/estampillas/03_gamboa.webp assets/estampillas/03_gamboa 100 "Puente de Gamboa" --tinta #1D5FA6
```
