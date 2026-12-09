"""Monta una ilustración de estampilla como imagen dentro de la plantilla vectorial.

Reemplaza a estampilla_lugar.py para el arte: la escena ya no se vectoriza ni se
reduce a planos de color, porque eso perdía el cielo degradado, los grises
medios y la forma de los objetos. La plantilla (papel blanco con dentado y marco
rojo fino) sigue siendo vector y es la misma para todas.

A la escena se le aplica el mismo ajuste en todas las estampillas:
  - el papel casi blanco pasa a blanco puro;
  - los tonos más oscuros se acercan a la tinta azul marino #1F2C52.

Salidas, con la misma base de nombre:
  base.svg        estampilla completa, con la escena incrustada en WebP
  base_arte.png   la escena ajustada, para renderizar la versión PNG
  base_linea.png  420 x 462, la escena en una sola tinta con transparencia
                  (versión "por conseguir" del pasaporte)

Uso: python estampilla_raster.py fuente salida_base TOP "título" --tinta #1D5FA6 [--margen N]
  TOP       fila de la fuente donde empieza el recorte
  --tinta   color de la serie para la versión de línea
  --margen  píxeles de borde de papel que trae la fuente y se descartan
"""
import sys, re, io, base64, os
import numpy as np
from PIL import Image

AW, AH = 564.6, 620.6
NAVY = np.array([0x1F, 0x2C, 0x52], float)
PLANTILLA = os.path.join(os.path.dirname(__file__), 'plantilla_estampilla.svg')


def arg(flag, default=None):
    return sys.argv[sys.argv.index(flag) + 1] if flag in sys.argv else default


def main():
    src, base, top, title = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4]
    tinta = arg('--tinta', '#1F2C52')
    m = int(arg('--margen', 0))

    im = Image.open(src).convert('RGB')
    im = im.crop((m, m, im.width - m, im.height - m))
    W = im.width
    Hc = round(W * AH / AW)
    top = max(0, top - m)
    if top + Hc > im.height:
        sys.exit(f'el recorte se sale de la imagen: TOP {top} + {Hc} > {im.height}')
    im = im.crop((0, top, W, top + Hc))

    a = np.asarray(im).astype(float)
    a = np.clip(a * 255 / 235, 0, 255)                     # papel a blanco
    L = a.mean(2, keepdims=True) / 255
    w = np.clip((0.45 - L) / 0.45, 0, 1) ** 0.8             # oscuros hacia la tinta
    a = a * (1 - w) + NAVY * w
    arte = Image.fromarray(a.round().astype('uint8'))
    arte.save(base + '_arte.png')

    buf = io.BytesIO()
    arte.save(buf, 'WEBP', quality=90)
    uri = 'data:image/webp;base64,' + base64.b64encode(buf.getvalue()).decode()
    tpl = open(PLANTILLA, encoding='utf8').read()
    svg = tpl.replace('{{TITULO}}', title).replace('{{ARTE}}', uri)
    open(base + '.svg', 'w', encoding='utf8').write(svg)

    # versión de línea: oscuridad -> opacidad, en la tinta de la serie
    g = np.asarray(Image.open(src).convert('L').crop((m, m + top, m + W, m + top + Hc))).astype(float)
    alpha = np.clip((190 - g) / 150, 0, 1) ** 0.8 * 255  # el cielo claro queda transparente
    rgb = [int(tinta[i:i + 2], 16) for i in (1, 3, 5)]
    lin = np.zeros((Hc, W, 4), np.uint8)
    lin[..., :3] = rgb
    lin[..., 3] = alpha.round().astype(np.uint8)
    Image.fromarray(lin, 'RGBA').resize((420, 462), Image.LANCZOS).save(base + '_linea.png')
    print(base, f'{len(svg) // 1024} KB')


if __name__ == '__main__':
    main()
