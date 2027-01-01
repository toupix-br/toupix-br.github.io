# junta os quadros numa folha 4x3 cortada no tamanho do bicho. folha.py <pasta dos quadros> <saída>
import sys,json,re,os; sys.path.insert(0,'/tmp/w/m3'); from PIL import Image; from brilho import halo
src,out=sys.argv[1:3]; ficha={}
P={'zeus':((.05,2.03),5.05,1.14,[(-.105,-.30,3.08),(.105,-.30,3.08)],5),'medusa':((0,1.98),4.35,1.1,[(-.117,-.33,2.734),(.117,-.33,2.734)],6)}
for q,(c,alt,asp,ol,r) in P.items():
    F=[Image.open(f'{src}/{q}-loop-{i:02d}.png').convert('RGBA') if os.path.exists(f'{src}/{q}-loop-{i:02d}.png') else None for i in range(12)]; u=[f for f in F if f]; F=[f or u[i%len(u)] for i,f in enumerate(F)]
    if q=='zeus': F=[halo(f) for f in F]
    if q=='zeus':
        import numpy as np; G=[]
        for f in F: a=np.asarray(f).copy(); n=a.shape[0]; k=np.clip((n-np.arange(n))/(n*.13),0,1); k=k*k*(3-2*k); a[...,3]=(a[...,3]*k[:,None]).astype('uint8'); G.append(Image.fromarray(a))
        F=G
    bs=[f.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox() for f in F]; b=(min(x[0] for x in bs),min(x[1] for x in bs),max(x[2] for x in bs),max(x[3] for x in bs)); w,h=b[2]-b[0],b[3]-b[1]
    S=Image.new('RGBA',(w*4,h*3)); [S.paste(f.crop(b),((i%4)*w,(i//4)*h)) for i,f in enumerate(F)]; S.save(f'{out}/{q}.webp',quality=82,alpha_quality=85,method=6); W,H=F[0].size
    def pr(x,y,z): k=14/(14+y); return ((W*(.5+(x-c[0])*k/(alt*asp))-b[0])/w,(H*(.5-(z-c[1])*k/alt-.0)-b[1])/h)
    ficha[q]={'olhos':[[round(v,4) for v in pr(*o)]+[r] for o in ol],**({'porte':1.3} if q=='medusa' else {})}; print(q,S.size,os.path.getsize(f'{out}/{q}.webp')//1024,'KB')
f='/home/user/toupix-br.github.io/masmorra-3d.js'; t=open(f).read(); t=re.sub(r'/\*FICHA\*/.*?/\*FIM\*/',lambda m:'/*FICHA*/'+json.dumps(ficha)+'/*FIM*/',t); open(f,'w').write(t)
