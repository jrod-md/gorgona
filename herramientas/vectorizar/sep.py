import sys, numpy as np
from PIL import Image, ImageFilter
src, out, scale = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = Image.open(src).convert('RGB')
im = im.resize((im.width*scale, im.height*scale), Image.LANCZOS).filter(ImageFilter.GaussianBlur(scale*0.35))
a = np.array(im).astype(float); R,G,B=a[...,0],a[...,1],a[...,2]
lum=0.299*R+0.587*G+0.114*B
red=((R-B)>55)&(R>115)&(G<150)
navy=(lum<128)&~red
cream=~navy&~red
for n,m in [('navy',navy),('red',red),('cream',cream)]:
    Image.fromarray((m*255).astype(np.uint8)).save(f'{out}_{n}.png')
