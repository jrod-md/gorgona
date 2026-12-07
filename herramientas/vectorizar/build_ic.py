import sys, numpy as np, math; sys.path.insert(0,'.')
from PIL import Image
from scipy import ndimage
from gtrace import trace, group
S=3
nav=np.array(Image.open('ic_navy.png'))>0
# inner art area (inside red frame), source coords
ix0,ix1,iy0,iy1=229.7,794.3,201.7,822.3
m=np.zeros_like(nav); m[int(iy0*S)-6:int(iy1*S)+6, int(ix0*S)-6:int(ix1*S)+6]=True
art=nav&m
lab,k=ndimage.label(art); a=ndimage.sum(art,lab,range(1,k+1)); keep=np.zeros(k+1,bool); keep[1:]=a>=40; art=keep[lab]
Image.fromarray((art*255).astype(np.uint8)).save('ic_art.png')
artg=group(trace('ic_art.png',S),'#1F2C52',S)
# perforated stamp outline
p=47.2; r=14.6; nx,ny=14,15
W,H=nx*p,ny*p; x0,y0=512-W/2,512-H/2; x1,y1=x0+W,y0+H
d=[f'M{x0:.2f},{y0:.2f}']
for i in range(nx):
    c=x0+p*(i+.5); d.append(f'L{c-r:.2f},{y0:.2f} A{r},{r} 0 0 0 {c+r:.2f},{y0:.2f}')
d.append(f'L{x1:.2f},{y0:.2f}')
for i in range(ny):
    c=y0+p*(i+.5); d.append(f'L{x1:.2f},{c-r:.2f} A{r},{r} 0 0 0 {x1:.2f},{c+r:.2f}')
d.append(f'L{x1:.2f},{y1:.2f}')
for i in range(nx):
    c=x1-p*(i+.5); d.append(f'L{c+r:.2f},{y1:.2f} A{r},{r} 0 0 0 {c-r:.2f},{y1:.2f}')
d.append(f'L{x0:.2f},{y1:.2f}')
for i in range(ny):
    c=y1-p*(i+.5); d.append(f'L{x0:.2f},{c+r:.2f} A{r},{r} 0 0 0 {x0:.2f},{c-r:.2f}')
d.append('Z'); stamp=' '.join(d)
fx0,fx1,fy0,fy1=221.9,802.1,193.9,830.1; t=7.8
frame=f'<rect x="{fx0+t/2:.2f}" y="{fy0+t/2:.2f}" width="{fx1-fx0-t:.2f}" height="{fy1-fy0-t:.2f}" fill="none" stroke="#A33B3B" stroke-width="{t}"/>'
clip=f'<clipPath id="arte"><rect x="{ix0}" y="{iy0}" width="{ix1-ix0:.2f}" height="{iy1-iy0:.2f}"/></clipPath>'
body=f'<path d="{stamp}" fill="#F2E8D5"/>\n<g clip-path="url(#arte)">\n{artg}\n</g>\n{frame}'
open('gorgona_icono.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">\n<title>Gorgona, ícono</title>\n<defs>{clip}</defs>\n<rect width="1024" height="1024" fill="#1F2C52"/>\n{body}\n</svg>\n')
pad=12
open('gorgona_estampilla.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0-pad:.2f} {y0-pad:.2f} {W+2*pad:.2f} {H+2*pad:.2f}" width="{W+2*pad:.0f}" height="{H+2*pad:.0f}">\n<title>Gorgona, estampilla</title>\n<defs>{clip}</defs>\n{body}\n</svg>\n')
