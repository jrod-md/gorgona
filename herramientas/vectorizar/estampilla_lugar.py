"""Limpia una ilustración de estampilla generada por IA y la arma como SVG.

Separa la imagen en dos capas, como una impresión de dos pasadas:
  1. la línea de grabado en azul marino (#1F2C52), vectorizada;
  2. debajo, planos de color planos de una paleta cerrada, también vectorizados,
     desplazados un poco para el registro de imprenta.
Luego la monta en la estampilla: papel blanco con dentado y marco rojo fino.

Uso: python estampilla_lugar.py fuente.png salida.svg TOP [título] [--agua 0.7-1] [--debug carpeta]
  TOP   fila desde donde se recorta la imagen (el recorte toma el ancho completo
        y el alto que pide la proporción de la estampilla)
  título  texto del <title> del SVG
  --agua   franjas (fracción del alto del recorte) donde el azul es agua y no cielo
  --mar    igual que --agua, y además el blanco de esa franja pasa a agua
  --cielo  franjas donde el blanco pasa a cielo
  --borrar rectángulos x0,y0,x1,y1;... en píxeles de la fuente que se borran
Requisitos: pip install vtracer numpy pillow opencv-python-headless
"""
import sys, re, os, tempfile
import numpy as np, cv2, vtracer
from PIL import Image

NAVY = '#1F2C52'
# Planos de color: (nombre, hex). El orden es el orden de apilado, de abajo arriba.
PLANES = [
    ('cielo', '#BCD6EF'),
    ('agua', '#6E9FD6'),
    ('agua_honda', '#1D5FA6'),
    ('hoja_clara', '#B5E07F'),
    ('hoja', '#7DAE4C'),
    ('teja_clara', '#E6A596'),
    ('teja', '#B8352B'),
]
ART_W, ART_H = 564.6, 620.6           # área de la ilustración dentro del marco
ART_X, ART_Y = 229.7, 201.7
SCALE = 3                              # resolución de trabajo para la línea
REG = (2.5, 1.8)                       # desplazamiento de registro del color


def soft(m, valid, sigma):
    """Promedio local de una máscara contando solo píxeles válidos."""
    num = cv2.GaussianBlur((m & valid).astype(np.float32), (0, 0), sigma)
    den = cv2.GaussianBlur(valid.astype(np.float32), (0, 0), sigma) + 1e-6
    return num / den


def planes(rgb, line_small, sigma, agua=(), cielo=(), mar=()):
    """Planos de color limpios.

    Se mira el color solo donde no hay línea (la tinta azul marino engaña al
    tono), se decide la familia de cada zona (papel, azul, verde, teja) por
    mayoría local, y dentro de cada familia el tono claro u oscuro se decide
    con la luminosidad muy suavizada, para que salgan zonas grandes y no un
    mosaico.
    """
    hsv = cv2.cvtColor(cv2.medianBlur(rgb, 5), cv2.COLOR_RGB2HSV_FULL).astype(np.float32)
    H, S, V = hsv[..., 0] * 360 / 255, hsv[..., 1] / 255, hsv[..., 2] / 255
    valid = ~cv2.dilate(line_small.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool) & (V > 0.4)
    fam = {
        'papel': (S < 0.14) & (V > 0.78),
        'azul': (H > 180) & (H < 255) & (S >= 0.14),
        'verde': (H > 50) & (H < 175) & (S >= 0.16),
        'teja': ((H < 32) | (H > 335)) & (S >= 0.16),
    }
    names = list(fam)
    score = np.stack([soft(fam[n], valid, sigma) for n in names])
    win = np.argmax(score, 0)
    Vs = cv2.GaussianBlur((V * valid).astype(np.float32), (0, 0), sigma * 4) / (
        cv2.GaussianBlur(valid.astype(np.float32), (0, 0), sigma * 4) + 1e-6)
    def band(rs):
        b = np.zeros(H.shape, bool)
        for a0, a1 in rs: b[int(a0 * H.shape[0]):int(a1 * H.shape[0])] = True
        return b
    azul = names.index('azul'); papel = names.index('papel')
    win[(win == papel) & band(cielo)] = azul      # cielo pálido que salió como papel
    win[(win == papel) & band(mar)] = azul        # reflejos blancos dentro del agua
    agua = list(agua) + list(mar)
    lab = np.full(H.shape, -1, int)
    for fi, n in enumerate(names):
        m = win == fi
        if n == 'papel' or not m.any(): continue
        thr = np.median(Vs[m])
        dark, light = Vs < thr - 0.03, Vs >= thr - 0.03
        if n == 'azul':
            rows = np.zeros(H.shape, bool)
            for a0, a1 in agua:
                rows[int(a0 * H.shape[0]):int(a1 * H.shape[0])] = True
            lab[m & ~rows] = 0; lab[m & rows] = 1
            lab[m & rows & (Vs < 0.5)] = 2
        elif n == 'verde':
            lab[m & light] = 3; lab[m & dark] = 4
        else:
            lab[m & light] = 5; lab[m & dark] = 6
    return lab


def clean_labels(lab, n, min_area, k):
    """Bordes suaves y sin islas: cada isla pequeña pasa al plano vecino."""
    ker = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k))
    masks = []
    for i in range(-1, n):
        m = (lab == i).astype(np.uint8)
        m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, ker)
        m = cv2.morphologyEx(m, cv2.MORPH_OPEN, ker)
        masks.append(cv2.GaussianBlur(m.astype(np.float32), (0, 0), k / 2))
    lab2 = np.argmax(np.stack(masks), 0) - 1
    for _ in range(2):
        for i in range(-1, n):
            m = (lab2 == i).astype(np.uint8)
            cnt, cc, stats, _ = cv2.connectedComponentsWithStats(m, 8)
            for c in range(1, cnt):
                if stats[c, cv2.CC_STAT_AREA] < min_area:
                    region = (cc == c)
                    ring = cv2.dilate(region.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool) & ~region
                    vals = lab2[ring]
                    if vals.size:
                        lab2[region] = np.bincount(vals + 1).argmax() - 1
    return lab2


def trace(mask, speckle):
    """Vectoriza una máscara binaria (True = tinta). Devuelve lista de paths."""
    fd, tmp = tempfile.mkstemp(suffix='.png'); os.close(fd)
    out = tmp.replace('.png', '.svg')
    Image.fromarray(np.where(mask, 0, 255).astype(np.uint8)).save(tmp)
    c = vtracer.Config.bw(); c.filter_speckle = speckle; c.corner_threshold = 60
    c.length_threshold = 4.0; c.splice_threshold = 45; c.path_precision = 1
    vtracer.convert_file(tmp, out, c)
    s = open(out).read(); os.remove(tmp); os.remove(out)
    res = []
    for p in re.findall(r'<path[^>]*/>', s):
        d = re.search(r'd="([^"]+)"', p).group(1)
        t = re.search(r'translate\(([-\d.]+),\s*([-\d.]+)\)', p)
        res.append((d, t.group(1) if t else '0', t.group(2) if t else '0'))
    return res


def group(paths, fill, k, extra=''):
    g = [f'<g fill="{fill}" fill-rule="evenodd" transform="{extra}scale({k:.6f})">']
    g += [f'<path transform="translate({tx},{ty})" d="{d}"/>' for d, tx, ty in paths]
    return '\n'.join(g + ['</g>'])


def perforation():
    """Mismo papel dentado que la estampilla de Gorgona (paso 47.2, radio 14.6)."""
    x0, y0, x1, y1, r, step = 181.6, 158.0, 842.4, 866.0, 14.6, 47.2
    nx, ny = round((x1 - x0) / step), round((y1 - y0) / step)
    px, py = (x1 - x0) / nx, (y1 - y0) / ny
    d = [f'M{x0:.2f},{y0:.2f}']
    for i in range(nx):
        c = x0 + px * (i + .5); d.append(f'L{c-r:.2f},{y0:.2f} A{r},{r} 0 0 0 {c+r:.2f},{y0:.2f}')
    d.append(f'L{x1:.2f},{y0:.2f}')
    for i in range(ny):
        c = y0 + py * (i + .5); d.append(f'L{x1:.2f},{c-r:.2f} A{r},{r} 0 0 0 {x1:.2f},{c+r:.2f}')
    d.append(f'L{x1:.2f},{y1:.2f}')
    for i in range(nx):
        c = x1 - px * (i + .5); d.append(f'L{c+r:.2f},{y1:.2f} A{r},{r} 0 0 0 {c-r:.2f},{y1:.2f}')
    d.append(f'L{x0:.2f},{y1:.2f}')
    for i in range(ny):
        c = y1 - py * (i + .5); d.append(f'L{x0:.2f},{c+r:.2f} A{r},{r} 0 0 0 {x0:.2f},{c-r:.2f}')
    return ' '.join(d) + ' Z'


def main():
    args = [a for a in sys.argv[1:]]
    dbg = None
    agua, cielo, mar, borrar = [], [], [], []
    def bands(flag):
        if flag not in args: return []
        i = args.index(flag); v = args[i + 1]; del args[i:i + 2]
        return [tuple(float(x) for x in r.split('-')) for r in v.split(',')]
    cielo, mar = bands('--cielo'), bands('--mar')
    if '--borrar' in args:
        i = args.index('--borrar')
        borrar = [tuple(int(x) for x in r.split(',')) for r in args[i + 1].split(';')]
        del args[i:i + 2]
    if '--agua' in args:
        i = args.index('--agua')
        agua = [tuple(float(v) for v in r.split('-')) for r in args[i + 1].split(',')]
        del args[i:i + 2]
    if '--debug' in args:
        i = args.index('--debug'); dbg = args[i + 1]; del args[i:i + 2]; os.makedirs(dbg, exist_ok=True)
    src, dst, top = args[0], args[1], int(args[2])
    title = args[3] if len(args) > 3 else 'Estampilla'
    im = Image.open(src).convert('RGB')
    if borrar:
        # Quita elementos que no van (p. ej. palmas de postal) antes de todo.
        a = np.array(im); m = np.zeros(a.shape[:2], np.uint8)
        for x0, y0, x1, y1 in borrar: m[y0:y1, x0:x1] = 1
        im = Image.fromarray(cv2.inpaint(a, m, 9, cv2.INPAINT_TELEA))
    W = im.width; Hc = round(W * ART_H / ART_W)
    im = im.crop((0, top, W, top + Hc))
    rgb = np.array(im)

    # 1. Línea: píxeles oscuros y fríos, a 3x para que el trazo salga suave.
    big = np.array(im.resize((W * SCALE, Hc * SCALE), Image.LANCZOS)).astype(float)
    big = cv2.GaussianBlur(big, (0, 0), SCALE * 0.4)
    R, G, B = big[..., 0], big[..., 1], big[..., 2]
    lum = 0.299 * R + 0.587 * G + 0.114 * B
    warm = (R - B) > 40
    line = (lum < 118) & ~(warm & (lum > 70))

    # 2. Color debajo: se borra la línea, se suaviza y se reduce a la paleta.
    small_line = cv2.resize(line.astype(np.uint8), (W, Hc), interpolation=cv2.INTER_AREA) > 0
    lab = clean_labels(planes(rgb, small_line, sigma=W / 90, agua=agua, cielo=cielo, mar=mar), len(PLANES), min_area=int(W * Hc * 0.002), k=11)
    labx = cv2.resize(lab.astype(np.int16), (W * 2, Hc * 2), interpolation=cv2.INTER_NEAREST)

    if dbg:
        Image.fromarray((~line * 255).astype(np.uint8)).save(f'{dbg}/linea.png')
        pal = np.array([[255, 255, 255]] + [[int(h[i:i + 2], 16) for i in (1, 3, 5)] for _, h in PLANES], np.uint8)
        Image.fromarray(pal[lab + 1]).save(f'{dbg}/planos.png')

    k_line = ART_W / (W * SCALE)
    k_col = ART_W / (W * 2)
    color_groups = []
    for i, (name, hexc) in enumerate(PLANES):
        m = labx == i
        if m.sum() < 50: continue
        m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 2.0) > 0.5
        color_groups.append(group(trace(m, 30), hexc, k_col))
    line_paths = trace(line, 10)

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="169.60 146.00 684.80 732.00" width="685" height="732">
<title>{title}</title>
<defs><clipPath id="arte"><rect x="{ART_X}" y="{ART_Y}" width="{ART_W}" height="{ART_H}"/></clipPath></defs>
<path d="{perforation()}" fill="#FFFFFF"/>
<g clip-path="url(#arte)">
<g transform="translate({ART_X + REG[0]},{ART_Y + REG[1]})">
{chr(10).join(color_groups)}
</g>
<g transform="translate({ART_X},{ART_Y})">
{group(line_paths, NAVY, k_line)}
</g>
</g>
<rect x="225.80" y="197.80" width="572.40" height="628.40" fill="none" stroke="#A33B3B" stroke-width="7.8"/>
</svg>'''
    open(dst, 'w', encoding='utf-8').write(svg)
    print(dst, f'{len(svg)/1024:.0f} KB', 'paths línea', len(line_paths))


if __name__ == '__main__':
    main()
