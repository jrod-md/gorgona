import sys, numpy as np; sys.path.insert(0,'.')
from PIL import Image
from scipy import ndimage
from gtrace import trace, group
S=3
n=np.array(Image.open('wm_navy.png'))>0; r=np.array(Image.open('wm_red.png'))>0
def clean(m,minarea):
    lab,k=ndimage.label(m); a=ndimage.sum(m,lab,range(1,k+1))
    keep=np.zeros(k+1,bool); keep[1:]=a>=minarea; return keep[lab]
n0=n.copy(); n=clean(n,300); r=clean(r|n0,300)
def fillholes(m,maxarea):
    h=~m; lab,k=ndimage.label(h); a=ndimage.sum(h,lab,range(1,k+1)); small=np.zeros(k+1,bool); small[1:]=a<maxarea; return m|small[lab]
r=fillholes(r,400)
# ornament: mirror left half onto right about the axis
cx=688.17*S; y0,y1=int(436*S),int(472*S)
band=n[y0:y1].copy(); W=n.shape[1]
xs=np.arange(W); left=xs<cx
newband=band&left[None,:]
mir=np.zeros_like(band)
src=np.where(left)[0]; dst=np.round(2*cx-src).astype(int); ok=(dst>=0)&(dst<W)
mir[:,dst[ok]]=band[:,src[ok]]&True
n[y0:y1]=newband|(mir&~left[None,:])
# remove AI star from red, will be redrawn
r[int(436*S):int(470*S), int(670*S):int(706*S)]=False
Image.fromarray((n*255).astype(np.uint8)).save('wm_navy_c.png')
Image.fromarray(((n|r)*255).astype(np.uint8)).save('wm_rednavy_c.png')
import math
R=15.1; scx=688.17; scy=440+R
pts=[]
for i in range(10):
    ang=-math.pi/2+i*math.pi/5; rr=R if i%2==0 else R*0.382
    pts.append(f'{scx+rr*math.cos(ang):.2f},{scy+rr*math.sin(ang):.2f}')
star=f'<polygon points="{" ".join(pts)}" fill="#A33B3B" stroke="#A33B3B" stroke-width="1.2" stroke-linejoin="round"/>'
red=group(trace('wm_rednavy_c.png',S),'#A33B3B',S); navy=group(trace('wm_navy_c.png',S),'#1F2C52',S)
vb=(307.3,191.3,770.0,389.7); vbs=' '.join(map(str,vb))
for name,bg in [('gorgona_wordmark.svg',f'<rect x="{vb[0]}" y="{vb[1]}" width="{vb[2]}" height="{vb[3]}" fill="#F2E8D5"/>'),('gorgona_wordmark_transparente.svg','')]:
    open(name,'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vbs}" width="{vb[2]:.0f}" height="{vb[3]:.0f}">\n<title>Gorgona Panamá</title>\n{bg}\n{red}\n{navy}\n{star}\n</svg>\n')
