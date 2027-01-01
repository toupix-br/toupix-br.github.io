import sys,numpy as np
from PIL import Image,ImageFilter
# halo azul em volta do que é muito azul e claro (o raio)
def halo(im,f=1.):
    a=np.asarray(im.convert('RGBA')).astype(float)/255; r,g,b,al=[a[...,i] for i in range(4)]; m=np.clip((b-.72)*4,0,1)*np.clip((b-r-.22)*5,0,1)*al; s=im.height/640; M=Image.fromarray((m*255).astype('uint8')); H=sum(np.asarray(M.filter(ImageFilter.GaussianBlur(q*s))).astype(float)/255*w for q,w in((2,.45),(7,.9),(18,1.0))); H=np.clip(H*f,0,.85)
    cor=np.array([.25,.62,1.]); na=al+(1-al)*H; c=(a[...,:3]*al[...,None]+cor*((1-al)*H)[...,None])/np.maximum(na,1e-4)[...,None]; c=1-(1-c)*(1-cor*(H*al*.45)[...,None]); return Image.fromarray((np.dstack([np.clip(c,0,1),na])*255).astype('uint8'))
if __name__=='__main__': halo(Image.open(sys.argv[1])).save(sys.argv[2])
