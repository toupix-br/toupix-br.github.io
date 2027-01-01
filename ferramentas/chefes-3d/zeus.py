import sys; sys.path.insert(0,'/tmp/w/m3')
from kit import *
import mathutils
HC=V(0,-.10,3.06)
OE,CE,PE_=(-.60,.02,2.60),(-1.10,-.06,2.42),(-1.14,-.30,2.92)      # braço erguido (lado esquerdo de quem olha)
OD,CD,PD=(.60,.02,2.60),(1.00,.05,2.10),(1.08,-.26,1.70)
QE,JE,TE=(-.21,.02,1.52),(-.46,-.36,1.06),(-.44,-.14,.46); QD,JD,TD=(.21,.04,1.52),(.44,-.10,.92),(.62,.10,.26)
def L(a,b,t): return tuple(np.array(a)+(np.array(b)-np.array(a))*t)
def tronco(p):
    x=p.copy(); x[...,0]=np.abs(x[...,0])
    d=ell(x,(0,.06,2.36),(.50,.27,.40)); d=su(d,ell(x,(0,.04,1.86),(.33,.21,.40)),.14); d=su(d,ell(x,(0,.04,1.56),(.33,.22,.20)),.10)
    d=su(d,ell(x,(.22,-.135,2.42),(.26,.115,.175),(0,-10,0)),.05)                      # peito
    d=su(d,ell(x,(.37,.10,2.20),(.14,.17,.34),(0,14,0)),.07)                             # dorsais
    for z,w in((2.16,.085),(1.995,.085),(1.83,.08)): d=su(d,ell(x,(.084,-.165,z),(w,.062,.076)),.014)   # gomos
    d=su(d,ell(x,(.25,-.10,1.88),(.085,.10,.20),(0,12,0)),.05); d=ss(d,cap(x,(0,-.235,1.72),(0,-.275,2.5),.016),.035)
    d=su(d,cap(x,(0,.08,2.70),(.50,.05,2.66),.14,.10),.10); d=su(d,cap(x,(0,.06,2.6),(0,-.02,2.98),.17,.155),.10)
    d=su(d,cap(x,(.03,-.16,2.655),(.46,-.03,2.70),.03,.028),.05)
    return d
def braco(x,o,c,w,s):
    d=ell(x,(o[0]*1.02,o[1],o[2]+.01),(.205,.20,.215)); d=su(d,chain(x,[o,L(o,c,.5),c],[.15,.145,.105]),.07)
    m=np.array(L(o,c,.52)); up=np.array([0,-.06,.06 if s<0 else 0]); d=su(d,ell(x,m+up,(.135,.13,.12)),.05); d=su(d,ell(x,m-up*1.1,(.13,.13,.12)),.05)
    d=su(d,chain(x,[c,L(c,w,.32),w],[.105,.128,.072]),.06); return d
def perna(x,q,j,t):
    d=chain(x,[q,L(q,j,.45),j],[.215,.205,.135],.03); d=su(d,ell(x,np.array(L(q,j,.55))+[0,-.08,0],(.14,.12,.25)),.07); d=su(d,ell(x,np.array(L(q,j,.78))+[-.07,-.05,0],(.075,.08,.12)),.05); d=su(d,ell(x,np.array(L(q,j,.78))+[.07,-.05,0],(.075,.08,.12)),.05)
    d=su(d,sph(x,np.array(j)+[0,-.06,0],.095),.05); d=su(d,chain(x,[j,L(j,t,.35),t],[.13,.145,.078]),.05); d=su(d,ell(x,np.array(L(j,t,.33))+[0,.07,0],(.115,.12,.19)),.06)
    f=np.array(t); d=su(d,cap(x,f+[0,.04,-.10],f+[0,-.20,-.155],.085,.07),.06)
    for i in range(5): u=(i-2)*.042; d=su(d,cap(x,f+[u*1.0,-.22,-.165],f+[u*1.15,-.31+abs(i-2)*.012,-.185],.029 if i else .03,.024),.016)
    return d
def corpo(x):
    d=tronco(x); d=su(d,braco(x,OE,CE,PE_,-1),.06); d=su(d,braco(x,OD,CD,PD,1),.06); d=su(d,perna(x,QE,JE,TE),.06); return su(d,perna(x,QD,JD,TD),.06)
def punho(c,eixo,frente,lado):
    e=np.array(eixo,float); e/=np.linalg.norm(e); f=np.array(frente,float); f-=e*(f@e); f/=np.linalg.norm(f); s=np.cross(e,f); R=np.stack([s,f,e],1).astype(np.float32)
    def g(p):
        x=(p-V(*c))@R; x=x.copy(); x[...,0]*=lado
        d=box(x,(0,.045,0),(.07,.055,.095),.045)
        for i in range(4):
            z=.078-.052*i; d=su(d,chain(x,[(.075,.04,z),(.088,-.045,z),(.02,-.088,z),(-.045,-.06,z)],[.031,.034,.032,.027],.008),.012)
        return su(d,chain(x,[(-.07,.06,.05),(-.09,-.02,.075),(-.02,-.10,.085),(.03,-.115,.06)],[.035,.034,.031,.026],.01),.015)
    return g
def rosto(p):
    x=p-HC; x=x.copy(); x[...,0]=np.abs(x[...,0])
    d=ell(x,(0,.05,.10),(.27,.31,.30)); d=su(d,ell(x,(0,-.08,-.12),(.225,.23,.27)),.10); d=su(d,ell(x,(.15,-.215,-.06),(.07,.07,.05),(0,25,0)),.07)
    d=su(d,cap(x,(.03,-.315,.085),(.19,-.235,.125),.040,.030),.05); d=ss(d,ell(x,(.105,-.335,.022),(.075,.06,.040)),.045)
    d=su(d,chain(x,[(0,-.31,.08),(0,-.365,-.03),(0,-.405,-.085)],[.033,.034,.044]),.035); d=su(d,sph(x,(.042,-.355,-.095),.029),.022)
    d=su(d,ell(x,(0,-.27,-.20),(.10,.07,.08)),.05); d=ss(d,cap(x,(0,-.35,-.215),(.06,-.335,-.212),.012,.006),.015)
    d=su(d,ell(x,(.27,.04,0),(.03,.06,.085)),.03); d=su(d,cap(x,(.025,-.325,.15),(.022,-.325,.10),.010),.02); d=su(d,cap(x,(0,-.31,.20),(.12,-.28,.215),.012,.006),.03)
    e=sph(x,(.105,-.225,.020),.072); pz=x[...,2]-.02; px=x[...,0]-.105; ab=np.maximum(pz-(.016+px*.25),-(pz+.022)); d=su(d,np.maximum(e,-np.maximum(ab,x[...,1]+.2)),.016)
    return np.maximum(d,-np.maximum(ab,np.maximum(np.abs(px)-.062,x[...,1]+.235)))
def corpele(v):
    c=np.tile(np.array(hexa('#d9925c')),(len(v),1)); x=v-HC; f=(1-np.hypot(np.hypot((np.abs(x[:,0])-.0)/.07,(x[:,2]+.07)/.07),(x[:,1]+.38)/.08)).clip(0,1)*.5; g=(1-np.hypot((np.abs(x[:,0])-.11)/.1,(x[:,2]-.03)/.06)).clip(0,1)*(x[:,1]<-.15)*.55
    c=c*(1-f[:,None])+np.array(hexa('#c05a3a'))*f[:,None]; return c*(1-g[:,None])+np.array(hexa('#7a3c28'))*g[:,None]
def mecha(C,r,M,ach=.55,up=(0,-1,0),n=34,seg=24,sulco=.16):
    C=catmull(C,n); T,N,B=quadros(C,up); a=np.linspace(0,2*np.pi,seg+1); u=np.linspace(0,1,n); R=r*np.sin(np.pi*np.clip(u*.80+.20,0,1))**.75*(1+sulco*0); R[-1]=.001
    k=1+sulco*np.cos(a*7); P=C[:,None]+(R[:,None]*k)[...,None]*(np.cos(a)[None,:,None]*N[:,None]*ach+np.sin(a)[None,:,None]*B[:,None]); return grade(P,M)
def raio(pts,w,MI,ME,prof=.03):
    P=np.array(pts,float); n=len(P); W=w*np.sin(np.linspace(.12,math.pi-.12,n))**.6; T=np.gradient(P,axis=0); T/=np.linalg.norm(T,axis=1)[:,None]; S=np.cross(T,[0,1,0]); S/=np.linalg.norm(S,axis=1)[:,None]
    for k,M,dy in((1,ME,0),(.52,MI,-prof*.55)):
        a=P+S*(W*k)[:,None]; b=P-S*(W*k)[:,None]; c=P+[0,-prof*k+dy,0]; d=P+[0,prof*k+dy,0]; grade(np.stack([a,c,b,d],1),M,fecha_v=True,nome='raio').data.polygons.foreach_set('use_smooth',np.zeros((n-1)*4,bool))
def zig(a,b,n,am,seed,t=0):
    g=np.random.default_rng(seed); a=np.array(a,float);b=np.array(b,float); u=np.linspace(0,1,n); d=b-a; s=np.cross(d,[0,1,0]); s/=np.linalg.norm(s); j=np.array([(1 if i%2 else -1)*am*(.6+.6*g.random()) for i in range(n)]); j[0]=j[-1]=0; return a+d*u[:,None]+s*(j*(1+.25*np.sin(t+np.arange(n)*2)))[:,None]
def cena_zeus(t=0,az=0,px=640,am=48):
    limpa(); ph=2*math.pi*t; sn=math.sin; rng=np.random.default_rng(4)
    PELE=mat('pele',rug=.45,sss=.25,atr=True,raio=(.10,.04,.02),ruido=(30,.07,.06)); OURO=mat('ouro','#f2ab2c',.2,1,ruido=(14,.10)); CAB=mat('cab','#b4c0dc',.45,sheen=.15); PANO=mat('pano','#c3c9e4',.75,sheen=.2,ruido=(55,.05)); AZ=mat('az','#1660ff',.06,capa=1,emi=.5); AZE=mat('aze','#14265c',.3,capa=.6)
    MI=mat('mi','#a8ecff',.3,emi=1.7); ME=mat('me','#0040ff',.3,emi=1.5); OLH=mat('olh','#5cc8ff',.2,emi=1.7); PEDRA=mat('pedra','#39415f',.8,ruido=(9,.45,.35)); PENA=mat('pena',atr=True,rug=.6); BRA=mat('bra','#f4f4f8',.55,sheen=.3); BICO=mat('bico','#f6b21e',.25,capa=.6); PRE=mat('pre','#0a0a10',.2,capa=1)
    malha('corpo',corpo,(-1.45,-.72,.0),(1.3,.42,3.0),.0155,PELE,corpele); malha('rosto',rosto,(-.34,-.56,2.66),(.34,.32,3.5),.0075,PELE,corpele)
    eixo=np.array([.42,-.02,1.]); eixo/=np.linalg.norm(eixo); FE=np.array(PE_)+[.01,-.05,.14]; FD=np.array(PD)+[.01,-.05,-.13]
    f1=punho(FE,eixo,(0.1,1,0),-1); f2=punho(FD,(.1,-1,-.15),(0,-.15,1),1)
    malha('mE',lambda p: su(f1(p),cap(p,PE_,FE+[0,.05,-.03],.07,.06),.05),FE-.27,FE+.27,.0075,PELE,corpele); malha('mD',lambda p: su(f2(p),cap(p,PD,FD+[0,.0,.05],.07,.06),.05),FD-.27,FD+.27,.0075,PELE,corpele)
    # ---- roupa: o próprio corpo um pouco maior, só do lado do ombro direito, com dobras
    def toga(p):
        n=p[...,0]*.80-(p[...,2]-2.02)*.60    # >0 = lado coberto
        fx=p[...,0]*.62+(p[...,2])*.78; dobra=np.abs(np.sin(fx*25+np.sin(p[...,0]*5+p[...,2]*3)*.9))**.8*.034; d=tronco(p)-.026-dobra
        d=su(d,ell(p,(.58,.04,2.66),(.23,.22,.17))-dobra*.8,.05)
        return np.maximum(np.maximum(d,-n-.10),np.maximum(1.50-p[...,2],p[...,2]-2.90+np.abs(p[...,0]-.5)*.2))
    malha('toga',toga,(-.62,-.45,1.45),(.95,.45,3.0),.0125,PANO)
    def borda(p): n=p[...,0]*.80-(p[...,2]-2.02)*.60; return np.maximum(np.maximum(tronco(p)-.072,np.abs(n+.10)-.022),np.maximum(1.62-p[...,2],p[...,2]-2.84))
    malha('borda',borda,(-.62,-.45,1.55),(.95,.45,3.0),.0105,OURO)
    bola((.47,-.235,2.69),.085,OURO,(1,.5,1)); bola((.47,-.275,2.69),.05,AZ,(1,.5,1))
    na=420; a=np.linspace(0,2*np.pi,na,endpoint=False); U=np.linspace(0,1,44); S=[]
    for u in U:
        rx=.355+.27*u**.8; k=1+(.02+.075*u)*(np.abs(np.sin(a*13+.5*np.sin(a*3)))**.65*2-1); S.append(np.stack([rx*k*np.sin(a)+.05*u*np.sin(a),.03-rx*.78*k*np.cos(a)-.05*u,np.full(na,1.66-.0)],-1))
    S=np.stack(S); bar=.60+.11*np.sin(a*2+1.1)+.05*np.sin(a*7)+.17*np.exp(-((a-.5)/.35)**2)+.02*np.sin(ph+a*3); S[:,:,2]-=U[:,None]*bar; S[:,:,0]+=.02*np.sin(ph+a*2)*U[:,None]**2; 
    for _ in range(4):
        q=S.reshape(-1,3).astype(np.float32); dd=np.minimum(perna(q,QE,JE,TE),perna(q,QD,JD,TD)).reshape(S.shape[:2]); f=np.clip(.05-dd,0,.3); n_=S-np.array([0,.03,0]); n_[:,:,2]=0; n_/=np.linalg.norm(n_,axis=-1)[...,None]; f=(f+np.roll(f,2,1)+np.roll(f,-2,1)+np.roll(f,5,1)+np.roll(f,-5,1))/4.; S=S+n_*f[...,None]
    grade(S,PANO,fecha_v=True,esp=.016); tubo(np.r_[S[-1],S[-1][:1]],.016,OURO,10)
    CX=lambda z,r: np.stack([r*np.sin(a),.03-r*.77*np.cos(a),np.full(na,z)],-1)
    grade(np.stack([CX(1.60,.375),CX(1.615,.392),CX(1.735,.385),CX(1.75,.365)]),OURO,fecha_v=True,esp=.012); [tubo(np.r_[CX(z,.39),CX(z,.39)[:1]],.016,OURO,10) for z in(1.60,1.75)]
    for i in range(22): 
        t0=2*np.pi*(i+.5)/22; 
        if abs(math.sin(t0/2))>.2: bola((.392*sn(t0),.03-.302*math.cos(t0),1.675),.03,AZE,(1,.4,1),(0,0,math.degrees(t0)))
    bola((0,-.285,1.675),.125,OURO,(1,.32,1)); bola((0,-.305,1.675),.102,AZE,(1,.32,1)); toro((0,-.315,1.675),.112,.014,OURO,(90,0,0)); raio([(.035,-.35,1.755),(-.03,-.352,1.685),(.022,-.352,1.675),(-.035,-.35,1.595)],.03,MI,ME,.01)
    # ---- braceletes e caneleiras: pedaço do braço/perna engrossado
    def casca(f,A,B,t0,t1,g,lo,hi,frisos,h=.0105):
        A=np.array(A);B=np.array(B);dd=B-A; L2=dd@dd
        def q(p): u=((p-A.astype(np.float32))@(dd/L2).astype(np.float32)); k=g+.012*np.maximum(0,1-np.abs(u-t0-.03)/.05)+.012*np.maximum(0,1-np.abs(u-t1+.03)/.05); [k:=k+.008*(np.abs(u-z)<.02) for z in frisos]; ax=ln((p-A.astype(np.float32))-u[...,None]*dd.astype(np.float32))-.215; return si(np.maximum(f(p)-k,ax),(np.maximum(t0-u,u-t1))*math.sqrt(L2),.02)
        return malha('casca',q,lo,hi,h,OURO)
    casca(lambda p: braco(p,OE,CE,PE_,-1),CE,PE_,.34,1.0,.022,(-1.4,-.55,2.3),(-.85,.25,3.05),(.5,.84)); casca(lambda p: braco(p,OD,CD,PD,1),CD,PD,.34,1.0,.022,(.75,-.5,1.55),(1.35,.3,2.2),(.5,.84))
    for (q,j,tt) in((QE,JE,TE),(QD,JD,TD)):
        c=np.array(j); casca(lambda p: perna(p,q,j,tt),j,tt,.10,.94,.022,np.minimum(c,tt)-[.24,.24,.10],np.maximum(c,tt)+[.24,.32,.16],(.22,.82)); k=np.array(j)+[0,-.165,.0]; bola(k,.085,OURO,(1,.5,1.1)); bola(k+[0,-.036,0],.047,AZ,(1,.5,1)); m=np.array(L(j,tt,.5))+[0,-.172,0]; dz=np.array(tt)-np.array(j); dz=dz/np.linalg.norm(dz)
        raio([m-dz*.17+[.02,0,0],m-dz*.02+[-.045,-.008,0],m+dz*.0+[.045,-.008,0],m+dz*.19+[-.01,.03,0]],.032,MI,ME,.012)
    for A,B in((CE,PE_),(CD,PD)): m=np.array(L(A,B,.62)); n=np.array([0,-1,.15]); bola(m+n*.118,.045,AZ,(1,.55,1)); toro(m+n*.112,.05,.012,OURO,(82,0,0))
    # ---- rosto: olhos, sobrancelhas, cabelo, barba
    h=np.array(HC,float)
    for l in(-1,1):
        bola(h+[l*.105,-.225,.020],.067,OLH); bola(h+[l*.100,-.286,.020],.016,mat('pu','#06206a',.2),(1,.5,1))
        for k in range(4): mecha([h+[l*(.02+.045*k),-.352+.022*k,.100+.010*k],h+[l*(.07+.045*k),-.362+.03*k,.135+.010*k],h+[l*(.125+.045*k),-.325+.045*k,.150+.004*k]],.026,CAB,.7)
        for k,(x1,z1,r) in enumerate([(.17,-.235,.052),(.23,-.285,.045),(.15,-.30,.042),(.25,-.21,.035)]): mecha([h+[l*.008,-.378,-.135-.012*k],h+[l*x1*.5,-.408,-.155-.018*k],h+[l*x1,-.345,z1-.01],h+[l*(x1+.05),-.315,z1+.02-.05*k*(k<3)]],r,CAB,.7)   # bigode
    for cam,(nl,y0,co,rr) in enumerate([(15,-.17,.62,.062),(13,-.235,.80,.064),(10,-.285,.93,.064),(6,-.30,.72,.058)]):   # barba em camadas
        for i in range(nl):
            u=(i+.5)/nl*2-1; u+=rng.normal()*.03; an=u*(1.25-.2*cam); c=co*(1-.42*abs(u)**1.4)*(.92+.16*rng.random()); p0=h+[.225*sn(an)*(1.05-.1*cam),.02+y0*math.cos(an)*1.0-.02,-.16-.04*cam+.10*abs(u)]; w=.035*sn(i*2.1+cam); q=.02*sn(ph+i*.8+cam)
            mecha([p0,p0+[.05*u+w,-.075,-c*.33],p0+[.03*u-w+q*.5,-.06,-c*.68],p0+[-.10*u+w*1.3+q,-.03,-c]],rr,CAB,.62)
    for cam,(nl,el,co,rr) in enumerate([(26,-.28,.74,.066),(22,.08,.50,.064),(18,.40,.52,.064),(14,.78,.46,.064),(9,1.15,.38,.06)]):   # juba pra trás e pra cima
        for i in range(nl):
            an=(i/(nl-1)*2-1)*(2.5 if cam<4 else 2.2); e=el+rng.normal()*.05; dr=np.array([sn(an)*math.cos(e),-math.cos(an)*math.cos(e),sn(e)]); 
            if dr[1]<-.62+.0*e and e<.62: continue
            p0=h+[0,.05,.08]+dr*np.array([.25,.285,.28]); c=co*(.85+.3*rng.random()); s=np.array([np.sign(dr[0]+1e-6)*.5*abs(dr[0])**.5,.42,.15+.55*max(0,sn(e))]); q=.035*sn(ph+i*.9+cam*2)
            cai=e<-.1; dr=dr*(.50 if cai else 1); fim=p0+dr*c*.62+s*c*.55+np.array([q,0,q*.5])+[0,0,-.22*c*(e<.25)-.80*c*cai]; mecha([p0-dr*.03,p0+dr*c*.34+s*c*.08*(not cai)+[0,0,.04-.20*c*cai],p0+dr*c*.58+s*c*.32*(.5 if cai else 1)+[q*.5,0,.02-.52*c*cai],fim],rr,CAB,.6)
    # coroa de louros
    aro=np.stack([.292*np.sin(a),.045-.335*np.cos(a),.215+.03*np.cos(a)*-1],-1)+h; tubo(np.r_[aro,aro[:1]],.017,OURO,10)
    for l in(-1,1):
        for i in range(11):
            an=l*(.16+i*.19); b0=h+[.30*sn(an),.045-.345*math.cos(an),.222-.03*math.cos(an)]; tg=np.array([l*math.cos(an),sn(abs(an)),0])*-1
            for s_ in(-1,1): d=tg*.10*-1*-1+np.array([.03*sn(an),-.03*math.cos(an),s_*.055]); mecha([b0,b0+d*.5+[0,0,s_*.012],b0+d*1.15],.030,OURO,.3,(sn(an),-math.cos(an),0),12,14,.0)
    bola(h+[0,-.315,.235],.046,AZ,(1,.6,1.1)); toro(h+[0,-.31,.235],.05,.013,OURO,(90,0,0),(1,1.1,1))
    # ---- faixas de pano voando atrás
    for k,(P,w0) in enumerate([([(.35,.20,2.62),(.85,.42,2.45),(1.30,.5,2.52),(1.72,.45,2.28),(2.05,.4,2.36)],.20),([(.30,.22,1.9),(.75,.45,1.78),(1.15,.5,1.52),(1.52,.45,1.50),(1.85,.4,1.22)],.17),([(-.25,.24,1.75),(-.72,.45,1.86),(-1.15,.5,1.62),(-1.55,.45,1.68),(-1.95,.4,1.42)],.18),([(-.25,.22,1.6),(-.65,.4,1.45),(-1.0,.45,1.16),(-1.35,.4,1.14),(-1.65,.36,.90)],.14)]):
        P=np.array(P); P[:,2]+=.05*np.arange(5)/4*np.sin(ph+np.arange(5)*1.2+k); C=catmull(P,80); u=np.linspace(0,1,80); w=w0*(np.sin(np.pi*np.clip(.18+.82*u,0,1))**.6)*(1-.15*u); w[-1]=.004; v=np.linspace(-1,1,33); T=np.gradient(C,axis=0); T/=np.linalg.norm(T,axis=1)[:,None]; S=np.cross(T,[0,1,0]); S/=np.linalg.norm(S,axis=1)[:,None]
        F=C[:,None]+S[:,None]*(w[:,None]*v)[...,None]; F[:,:,1]+=.045*np.sin(v[None]*7+u[:,None]*6+k+sn(ph)*.3); F[:,:,2]+=.03*np.sin(u[:,None]*9+ph+k)*v[None]; grade(F,PANO,esp=.012); [tubo(F[:,s_],.009,OURO,8) for s_ in(0,-1)]
    # ---- águia no ombro
    og=np.array([.92,.26,3.06]); bt=.10*sn(ph)
    def pena(b0,d,c,w,nrm,cA,cB):
        d=np.array(d,float); d/=np.linalg.norm(d); s=np.cross(d,nrm); s/=np.linalg.norm(s); nn=np.cross(s,d); u=np.linspace(0,1,16); v=np.linspace(-1,1,9); W=w*np.sin(np.pi*np.clip(.14+.80*u,0,1))**.55; P=b0+d*(c*u)[:,None,None]+s*(W[:,None]*v)[...,None]+nn*((.10*c*u*u)[:,None]*-1-(np.abs(v)[None]*W[:,None]*.35))[...,None]
        k=np.broadcast_to(u[:,None]**1.5,(16,9)); cor=np.array(hexa(cA))*(1-k[...,None])+np.array(hexa(cB))*k[...,None]; cor=cor*(1-.4*(np.abs(v)<.15))[None,:,None]*(.85+.3*rng.random()); grade(P,PENA,cor=cor,esp=.006)
    for l in(-1,1):
        if l>0: osso=[og+[.10,.08,.05],og+[.48,.14,.34+bt],og+[.92,.14,.58+bt*2],og+[1.20,.10,.72+bt*2.6]]
        else: osso=[og+[-.10,.10,.05],og+[-.80,.30,.42+bt],og+[-1.45,.34,.62+bt*2],og+[-1.85,.30,.78+bt*2.6]]
        O=catmull(osso,60); esc=1 if l>0 else 1.18; tubo(O,np.linspace(.085,.03,60),PENA,14,cor=lambda a_,L_: np.tile(np.array(hexa('#6b4020')),(len(L_),len(a_),1)))
        for i in range(17):   # penas grandes
            u=i/16; b=O[int(u*59)]; an=math.radians(-88+u**1.5*128); pena(b,[l*math.cos(an),.06,sn(an)],(.50+.42*u)*esc,.064*esc,np.array([0,-1,0]),'#5a3418','#2c170b')
        for cam,(n,cc,ww,cA,cB) in enumerate([(17,.34,.056,'#8a5528','#5a3418'),(18,.20,.048,'#b07a3c','#8a5528'),(18,.11,.038,'#c8924e','#a06a34')]):
            for i in range(n): u=i/(n-1); b=O[int(u*57)]+[0,-.05-.028*cam,.02]; an=math.radians(-82+u**1.5*110); pena(b,[l*math.cos(an),-.04,sn(an)],cc*esc*(1+.35*u),ww*esc,np.array([0,-1,0]),cA,cB)
    malha('agc',lambda p: su(ell(p,og+[0,0,-.04],(.17,.17,.29)),cap(p,og+[-.01,-.03,.14],og+[-.05,-.12,.34],.12,.085),.08),og-[.3,.35,.4],og+[.3,.3,.55],.014,PENA,lambda v: np.tile(np.array(hexa('#6b4020')),(len(v),1)))
    for j in range(9):
        for i in range(9): an=(i+.5*(j%2)-4)*.33; z=.16-.055*j; r=.175*math.sqrt(max(.1,1-(z+.04)**2/.095)); pena(og+[r*sn(an),-r*math.cos(an)-.0,z],[.25*sn(an),-.28,-1],.125,.045,np.array([sn(an),-math.cos(an),.2]),'#8a5528','#4a2a12')
    hd=og+[-.06,-.14,.37]; malha('agh',lambda p: su(ell(p,hd,(.098,.12,.098)),ell(p,hd+[-.02,-.05,.035],(.08,.08,.035)),.03),hd-.2,hd+.2,.009,BRA)
    for j in range(5):
        for i in range(11): an=(i+.5*(j%2)-5)*.5; r=.095+.014*j; pena(hd+[r*sn(an),-r*math.cos(an)+.03,-.02-.052*j],[.5*sn(an),-.5*math.cos(an)*.6,-1],.125,.034,np.array([sn(an),-math.cos(an),.3]),'#ffffff','#dfe4f0')
    C=catmull([hd+[-.03,-.10,.01],hd+[-.05,-.19,.02],hd+[-.065,-.235,-.02],hd+[-.065,-.235,-.085]],20); tubo(C,np.interp(np.linspace(0,1,20),[0,.5,1],[.05,.04,.003]),BICO,16)
    for l in(-1,1): bola(hd+[l*.068-.02,-.088,.022],.018,BICO); bola(hd+[l*.071-.022,-.101,.022],.010,PRE); mecha([hd+[l*.03-.03,-.13,.045],hd+[l*.07-.02,-.10,.055],hd+[l*.095,-.03,.05]],.018,BRA,.7)
    # ---- raio
    A0=FE-eixo*1.15; B0=FE+eixo*1.20; G1=zig(FE-eixo*.10,A0,7,.075,3,ph); G2=zig(FE-eixo*.05,B0,7,.085,5,ph+1); raio(np.vstack([G1[::-1][:-1],G2[1:]]),.085,MI,ME,.05)
    for k in range(6): b=(G1 if k%2 else G2)[2+k//2+(k%3==0)]; s_=1 if k%3 else -1; raio(zig(b,b+np.array([s_*(.34+.08*k/3),-.05,(.22 if k%2==0 else -.20)]),5,.04,20+k+int(t*8),ph*2+k),.022,MI,ME,.014)
    # ---- rochedo
    nu,nv=150,64; an=np.linspace(0,2*np.pi,nu,endpoint=False); rr=np.linspace(0,1,nv); pc=rng.uniform(-1.6,1.6,(90,2)); X=np.sin(an)[None]*rr[:,None]*2.0; Y=-np.cos(an)[None]*rr[:,None]*1.0
    D=np.sqrt((X[...,None]-pc[:,0])**2+((Y[...,None]-pc[:,1])*1.3)**2); I=np.sort(D,-1); ci=D.argmin(-1); hh=rng.random(90)
    base=np.interp(X,[-2.0,-1.0,-.60,-.25,.1,.5,.9,2.0],[-.40,.05,.27,.24,.06,.05,.02,-.40]); Z=base-.55*np.clip(rr[:,None]-.55,0,1)**1.3*1.5+(hh[ci]-.5)*.34*np.clip(rr[:,None]*2.2-.5,0,1)-.07*np.exp(-(I[...,1]-I[...,0])/.035)
    P=np.stack([X,Y+.02,Z],-1); K=P[-1:].copy(); K[:,:,2]=-1.3; P=np.vstack([P,K]); g=grade(P,PEDRA,fecha_v=True); g.data.polygons.foreach_set('use_smooth',np.zeros(len(g.data.polygons),bool))
    cena((.05,0,2.03),5.05,1.14,px,am,az=az,fundo=.3)
    l=bpy.data.lights.new('r','POINT'); l.energy=26; l.color=(.25,.6,1); l.shadow_soft_size=.3; o=bpy.data.objects.new('r',l); o.location=FE+np.array([.45,-.75,-.1]); bpy.context.collection.objects.link(o)
