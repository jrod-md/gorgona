import sys, re, vtracer, numpy as np
from PIL import Image, ImageOps
def trace(mask_png, scale):
    m=Image.open(mask_png).convert('L')
    inv=ImageOps.invert(m)  # ink -> black
    tmp=mask_png.replace('.png','_inv.png'); inv.save(tmp)
    out=mask_png.replace('.png','.svg')
    c=vtracer.Config.bw(); c.filter_speckle=6; c.path_precision=2
    vtracer.convert_file(tmp,out,c)
    s=open(out).read()
    paths=re.findall(r'<path[^>]*/>',s)
    res=[]
    for p in paths:
        d=re.search(r'd="([^"]+)"',p).group(1)
        t=re.search(r'transform="translate\(([-\d.]+),\s*([-\d.]+)\)"',p)
        tx,ty=(float(t.group(1)),float(t.group(2))) if t else (0,0)
        res.append((d,tx,ty))
    return res
def group(paths,fill,scale):
    g=[f'<g fill="{fill}" fill-rule="evenodd" transform="scale({1/scale})">']
    for d,tx,ty in paths:
        g.append(f'<path transform="translate({tx},{ty})" d="{d}"/>')
    g.append('</g>'); return '\n'.join(g)
