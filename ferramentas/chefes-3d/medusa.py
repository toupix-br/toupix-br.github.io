import sys; sys.path.insert(0,'/tmp/w/m3')
from kit import *
import mathutils
HZ=2.72
def rosto(p):
    q=p.copy(); q[...,0]=np.abs(q[...,0]); q[...,2]-=HZ; x=q
    d=ell(x,(0,.03,.12),(.30,.34,.33)); d=su(d,ell(x,(0,-.10,-.10),(.235,.24,.30)),.10)      # crânio e rosto
    d=su(d,ell(x,(0,-.255,-.335),(.075,.07,.06)),.10)                                          # queixo
    d=su(d,ell(x,(.165,-.215,-.075),(.075,.07,.05),(0,20,0)),.09)                              # maçã do rosto
    d=su(d,cap(x,(.05,-.325,.085),(.20,-.25,.135),.028,.02),.06)                               # sobrancelha (osso)
    d=ss(d,ell(x,(.122,-.345,.015),(.092,.05,.058),(0,-10,0)),.05)                             # órbita
    d=su(d,chain(x,[(0,-.325,.07),(0,-.375,-.06),(0,-.405,-.095)],[.024,.026,.032]),.035)     # nariz
    d=su(d,sph(x,(.032,-.365,-.105),.021),.022); d=ss(d,sph(x,(.018,-.395,-.13),.009),.01)
    d=su(d,ell(x,(0,-.315,-.20),(.085,.045,.05)),.05)
    d=su(d,chain(x,[(0,-.366,-.183),(.03,-.366,-.176),(.085,-.322,-.196)],[.0135,.0165,.005]),.014)   # lábio de cima
    d=su(d,chain(x,[(0,-.362,-.222),(.04,-.354,-.217),(.085,-.322,-.198)],[.021,.018,.005]),.014)      # lábio de baixo
    d=ss(d,chain(x,[(0,-.386,-.199),(.045,-.374,-.196),(.088,-.332,-.196)],[.006,.006,.003]),.006)
    # pálpebras: casca em volta do olho, aberta no meio
    e=sph(x,(.122,-.245,.012),.083); pz=x[...,2]-.012; px=x[...,0]-.122
    abre=np.maximum(pz-(.026+px*.22),-(pz+.021-px*.06)); e=ss(e,abre-0.0,.006) if False else np.maximum(e,-np.maximum(np.maximum(pz-(.038+px*.28),-(pz+.030-px*.08)),x[...,1]+.2)); d=su(d,e,.018)
    d=np.maximum(d,-(np.maximum(np.maximum(pz-(.038+px*.28),-(pz+.030-px*.08)),np.maximum(np.abs(px)-.078,x[...,1]+.255))))
    d=su(d,cap(x,(0,.04,-.25),(0,.06,-.75),.115,.125),.10)                                       # pescoço
    d=su(d,cap(x,(.10,.02,-.22),(.03,-.07,-.62),.03,.03),.05)
    return d
def corrosto(v):
    x=np.abs(v[:,0]); z=v[:,2]-HZ; y=v[:,1]; c=np.tile(np.array(hexa('#86c47c')),(len(v),1))
    def m(w,h): 
        nonlocal c; w=np.clip(w,0,1)[:,None]; c=c*(1-w)+np.array(hexa(h))*w
    m((.13-np.hypot((x-.20)/1.3,z+.09))/.1*.35,'#3f8a5a')
    m((1-np.hypot((x-.12)/.10,(z-.02)/.065))*1.6,'#2c5a4a')                                     # sombra verde-escura nos olhos
    lab=np.hypot(x/.088,(z+.20)/(.036))<1; m(np.clip((1-np.hypot(x/.094,(z+.2)/.042))*6,0,1)*(y<-.30),'#8e1f3c')
    m((-z-.35)/.5*.4,'#4f9a68')
    return c
def corpo(p,ab=0):
    x=p.copy(); x[...,0]=np.abs(x[...,0])
    d=ell(x,(0,.04,1.84),(.25,.15,.28)); d=su(d,ell(x,(0,.03,1.50),(.20,.14,.28)),.12); d=su(d,ell(x,(0,.03,1.18),(.25,.17,.2)),.14)
    d=su(d,cap(x,(0,.04,2.02),(.33,.05,2.06),.11,.10),.10); d=su(d,cap(x,(0,.05,2.0),(0,.05,2.35),.12,.115),.08); d=su(d,cap(x,(.03,-.10,2.07),(.27,-.06,2.12),.022,.02),.05)
    d=su(d,sph(x,(.40,.05,2.04),.115),.08)
    # braço levantado: ombro, cotovelo, pulso
    d=su(d,cap(x,(.42,.05,2.02),(.74,-.03,1.72),.10,.078),.07); d=su(d,chain(x,[(.74,-.03,1.72),(.86,-.13,1.92),(.96,-.24,2.20)],[.076,.078,.045]),.05)
    return d
DED=[((-.075,0,.15),(-.135,-.01,.28),(-.165,-.05,.38)),((-.028,0,.17),(-.045,-.01,.33),(-.05,-.06,.45)),((.022,0,.165),(.04,-.01,.32),(.055,-.06,.43)),((.065,0,.145),(.11,-.01,.265),(.14,-.05,.35)),((-.07,-.02,.05),(-.155,-.05,.10),(-.20,-.08,.19))]
MB=np.array([.965,-.245,2.20]); MR=rotm(0,16,0)
def mao(p):
    x=p.copy(); x[...,0]=np.abs(x[...,0]); x=(x-MB.astype(np.float32))@MR
    d=cap(x,(0,0,-.06),(0,0,.03),.046,.046); d=su(d,ell(x,(0,0,.10),(.088,.036,.095)),.05)
    for a,b,c in DED: d=su(d,chain(x,[(a[0]*.5,0,.07),a,b,c],[.03,.0255,.022,.015],.008),.018)
    return d
def grupo_m(f): 
    return f
def cena_medusa(t=0,az=0,px=640,am=48,soh=None):
    limpa(); ph=2*math.pi*t; s1=math.sin
    PELE=mat('pele',rug=.42,sss=.3,atr=True,ruido=(26,.10,.10),raio=(.05,.09,.04),capa=.15); OURO=mat('ouro','#f0a92a',.22,1,ruido=(14,.12)); GEMA=mat('gema','#e0174f',.06,0,capa=1,emi=.5); AZ=mat('az','#37d6e0',.08,capa=1,emi=.4)
    PANO=mat('pano','#cdbfe4',.75,sheen=.5,ruido=(60,.06)); FAIXA=mat('faixa','#0f7f92',.55,sheen=.4,ruido=(70,.08)); UNHA=mat('unha','#c98a1c',.25,.7); PRETO=mat('preto','#0a1410',.5); DENTE=mat('dente','#fff8e6',.2)
    COBRA=mat('cobra',atr=True,rug=.34,capa=.35,escama=(14,42,.75)); CORPO=mat('corpo',atr=True,rug=.36,capa=.35,escama=(30,11,.8)); CAB=mat('cab',atr=True,rug=.33,capa=.4,ruido=(38,.25)); LING=mat('ling','#d01030',.4); OA=mat('oa','#ffc61a',.1,capa=1,emi=1.6)
    resp=.012*s1(ph)
    gr=[]; antes=set()
    h1=malha('rosto',rosto,(-.36,-.46,1.98),(.36,.42,3.2),.0065,PELE,corrosto)
    cc=lambda v: np.tile(np.array(hexa('#86c47c')),(len(v),1))*(1-.25*np.clip((np.abs(v[:,0:1])-.5)/.5,0,1))
    malha('tronco',corpo,(-1.1,-.42,.9),(1.1,.32,2.4),.013,PELE,cc)
    m=malha('maos',mao,(-1.35,-.42,2.1),(1.35,-.1,2.72),.0065,PELE,lambda v: cc(v)*.96)
    for l in(-1,1):
        for a,b,c in DED:   # garras
            A=MB+MR@np.array(c); d=MR@(np.array(c)-np.array(b)); d/=np.linalg.norm(d); C=np.array([A-d*.012,A+d*.03,A+d*.062+np.array([0,-.012,0]),A+d*.09+np.array([0,-.035,0])]); C[:,0]*=l; tubo(catmull(C,10),np.linspace(.0155,.001,10),UNHA,12)
        # olhos
        bola((l*.122,-.245,HZ+.012),.0765,mat('olhob','#f2f4dc',.12,capa=1)); dx=np.array([l*.0,-1,-.02]); IR=mat('iris','#ffb300',.15,emi=1.3,capa=1)
        bola((l*.117,-.245-.046,HZ+.014),.0385,IR); toro((l*.117,-.3145,HZ+.014),.0305,.0045,mat('aroiris','#8a3200',.3),(90,0,0)); bola((l*.117,-.245-.0825,HZ+.014),.026,PRETO,(.27,.16,1.1)); bola((l*.117+.014,-.3335,HZ+.03),.0065,mat('bri','#ffffff',.1,emi=4))
        C=catmull([(l*.032,-.342,HZ+.072),(l*.09,-.350,HZ+.108),(l*.16,-.318,HZ+.152),(l*.235,-.225,HZ+.148)],24); tubo(C,.018*np.sin(np.linspace(.5,3.0,24))+.002,PRETO,12)   # sobrancelha
        C=catmull([(l*.050,-.302,HZ+.020),(l*.095,-.332,HZ+.046),(l*.15,-.326,HZ+.062),(l*.225,-.255,HZ+.090)],20); tubo(C,.0095*np.sin(np.linspace(.4,2.9,20))+.001,PRETO,10)     # delineado
        tubo(catmull([(l*.042,-.362,HZ-.198),(l*.042,-.368,HZ-.22),(l*.04,-.366,HZ-.245)],8),np.linspace(.0085,.001,8),DENTE,10)   # presas
        toro((l*.60,.015,1.85),.099,.02,OURO,(0,l*47+90 if 0 else 0,0),(1,1,1)).rotation_euler=mathutils.Vector((l*.32,-.08,-.30)).to_track_quat('Z','Y').to_euler()
        for k in(-.035,.0,.035): pass
        for u in(.25,.36,.47): P=np.array([l*(.74+.22*(u+.1)),-.03-.21*(u+.1),1.72+.48*(u+.1)]); toro(P,.083-u*.03,.014,OURO).rotation_euler=mathutils.Vector((l*.22,-.21,.48)).to_track_quat('Z','Y').to_euler()
        # brinco
        bola((l*.255,-.12,HZ-.27),.03,AZ,(.8,.8,1.5))
    # colar largo de placas
    a=np.linspace(0,2*np.pi,97)[:-1]
    for k,(R,z,M) in enumerate([(.155,2.21,OURO),(.215,2.165,OURO),(.275,2.125,OURO)]):
        n=[20,26,32][k]
        for i in range(n):
            t0=2*np.pi*i/n; x,y=R*1.18*math.sin(t0),.03-R*.86*math.cos(t0); zz=z-.055*max(0,math.cos(t0))*(1+k*.55); b=bola((x,y,zz),.026+.003*k,M if (i+k)%4 else AZ,(1,.7,1.25))
    bola((0,-.235,1.985),.045,GEMA,(.9,.6,1.25)); toro((0,-.225,1.985),.047,.012,OURO,(90,0,0),(.95,1.3,1))
    # vestido: corpete e saia com pregas
    def sec(z,rx,ry,pregas,am_,cy=.03,n=240,fase=0):
        a=np.linspace(0,2*np.pi,n,endpoint=False); k=1+am_*(np.abs(np.sin(a*pregas/2+fase))**.7*2-1); return np.stack([rx*k*np.sin(a),cy-ry*k*np.cos(a),np.full(n,z)],-1)
    Z=np.linspace(1.33,2.0,26); xs=np.interp(Z,[1.33,1.5,1.7,1.86,2.0],[.27,.24,.285,.33,.30]); ys=np.interp(Z,[1.33,1.5,1.7,1.86,2.0],[.205,.185,.245,.285,.20]); P=np.stack([sec(z,a_,b_,44,.022,.02) for z,a_,b_ in zip(Z,xs,ys)]); P[-1:,:,2]+=.03*np.cos(np.linspace(0,4*np.pi,240)); grade(P,PANO,fecha_v=True,esp=.012)
    Z=np.linspace(0,1,40); S=[]
    for u in Z:
        r=.27+.42*u**1.15; S.append(sec(1.36-.86*u+.0,r,r*.86,30,.015+.085*u,.02,360,.25*s1(ph+u*3)*u))
    S=np.stack(S); an=np.linspace(0,2*np.pi,360,endpoint=False); S[:,:,2]+=(Z[:,None]**4)*.05*np.sin(an*5+1+ph); grade(S,PANO,fecha_v=True,esp=.014)
    a=np.linspace(0,2*np.pi,360,endpoint=False); tubo(np.r_[S[-1],S[-1][:1]],.014,OURO,8)        # barra dourada
    # cinto
    B=np.stack([sec(z,rx,rx*.79,0,0,.02) for z,rx in [(1.30,.285),(1.31,.297),(1.40,.285),(1.41,.272)]]); grade(B,OURO,fecha_v=True,esp=.012)
    for z in(1.298,1.412): tubo(np.r_[sec(z,.29,.23,0,0,.02),sec(z,.29,.23,0,0,.02)[:1]],.013,OURO,10)
    for i in range(18): t0=2*np.pi*i/18; bola((.295*math.sin(t0),.02-.234*math.cos(t0),1.355),.02,AZ,(1,.6,1))
    bola((0,-.235,1.355),.062,GEMA,(1,.55,1.1)); toro((0,-.222,1.355),.066,.016,OURO,(90,0,0))
    # faixa azul do ombro até a saia
    C=catmull([(-.30,.06,2.16),(-.27,-.13,2.09),(-.16,-.275,1.93),(.02,-.29,1.72),(.17,-.225,1.52),(.27,-.17,1.36),(.36,-.27,1.10),(.47,-.34,.80),(.55+.03*s1(ph),-.42,.52)],70); w=np.interp(np.linspace(0,1,70),[0,.3,.6,.66,1],[.07,.085,.075,.06,.13]); T=np.gradient(C,axis=0); T/=np.linalg.norm(T,axis=1)[:,None]; out=C-np.array([0,.1,0]); out[:,2]=0; out/=np.linalg.norm(out,axis=1)[:,None]; lado=np.cross(T,out); v=np.linspace(-1,1,25); F=C[:,None]+lado[:,None]*(w[:,None]*v)[...,None]+out[:,None]*(.018*np.cos(v*np.pi*3.5)+.012-.05*v*v)[None,:,None]; grade(F,FAIXA,esp=.012)
    for sg in(0,-1): tubo(F[:,sg],.008,OURO,8)
    # tiara
    a=np.linspace(-1.55,1.55,60); th=.035+.15*np.exp(-(a/.28)**2)+.05*np.exp(-((np.abs(a)-.75)/.2)**2); base=np.stack([.318*np.sin(a),.02-.352*np.cos(a),np.full(60,HZ+.205)],-1); topo=base*1; topo[:,2]+=th; topo[:,0]*=.98; topo[:,1]+=.02; P=np.stack([base+(topo-base)*u for u in np.linspace(0,1,6)]); grade(P,OURO,esp=.022); tubo(base,.016,OURO,10); tubo(topo,.009,OURO,10)
    bola((0,-.352,HZ+.285),.04,GEMA,(.85,.5,1.35)); [bola((l*.245,-.235,HZ+.245),.02,AZ) for l in(-1,1)]
    # corpo de serpente: enrola em volta e a ponta sobe
    n=420; u=np.linspace(0,1,n); ang=np.radians(-80+u*(360*1.62)); R=np.interp(u,[0,.08,.3,.62,.85,1],[0,.35,.80,1.18,1.55,1.50]); z=np.interp(u,[0,.1,.25,.5,.8,1],[1.05,.66,.40,.30,.27,.27])
    C=np.stack([R*np.cos(ang)*1.05,.15+R*np.sin(ang)*.78,z],-1); C=C[:int(n*.93)]
    e=C[-1]; d=C[-1]-C[-6]; d/=np.linalg.norm(d); cauda=[e+d*.3+np.array([0,0,.05]),e+d*.5+np.array([.18,.05,.35]),e+d*.45+np.array([.26,.05,.78]),e+d*.2+np.array([.12+.05*s1(ph),.0,1.10]),e+d*.1+np.array([-.10+.08*s1(ph),-.03,1.18]),e+d*.1+np.array([-.18+.1*s1(ph),-.05,1.05])]
    C=catmull(np.vstack([C[::14],cauda]),460); k=np.ones(460)/15; 
    for i in range(3): C[:,i]=np.convolve(np.pad(C[:,i],7,'edge'),np.ones(15)/15,'valid')
    u=np.linspace(0,1,460); r=np.interp(u,[0,.1,.35,.6,.8,.93,1],[.24,.285,.295,.255,.17,.08,.012])
    def corS(a,L):
        A,Lg=np.meshgrid(a,L); vde=np.array(hexa('#3f9a34')); esc=np.array(hexa('#14502a')); bar=np.array(hexa('#d8c869')); dorso=np.cos(A); man=np.clip(np.sin(Lg*75+2.2*np.cos(A*2))*3-.9,0,1)*np.clip(dorso*3+.9,0,1); c=vde*(1-man[...,None])+esc*man[...,None]; b=np.clip((-dorso-.42)*6,0,1)[...,None]; return c*(1-b)+bar*b
    tubo(C,r,CORPO,48,esc=1.,cor=corS)
    # cabelo de cobras
    def cabcobra(p):
        x=p.copy(); x[...,1]=np.abs(x[...,1]); d=ell(x,(.02,.028,.004),(.075,.046,.040)); d=su(d,ell(x,(.10,0,-.004),(.062,.040,.028)),.03); d=su(d,cap(x,(.01,.035,.032),(.085,.030,.026),.012,.008),.012); d=su(d,cap(x,(-.09,0,0),(0,0,0),.036,.036),.03); d=ss(d,cap(x,(.07,.05,-.012),(.17,.0,-.014),.0035,.0035),.004); return d
    def corcab(v): w=np.clip(-v[:,2]*40-.2,0,1)[:,None]; return np.array(hexa('#55b83a'))*(1-w)+np.array(hexa('#dfe08a'))*w
    base=malha('cabc',cabcobra,(-.14,-.09,-.06),(.18,.09,.07),.0045,CAB,corcab); olh=[bola((.075,s*.038,.018),.0125,OA) for s in(-1,1)]+[bola((.083,s*.0465,.019),.0075,PRETO,(.35,.5,1)) for s in(-1,1)]; L_=tubo(catmull([(.155,0,-.012),(.20,0,-.012),(.235,0,-.004)],8),.0045,LING,8); L2=[tubo(catmull([(.235,0,-.004),(.26,s*.012,.004),(.28,s*.026,.016)],8),np.linspace(.004,.001,8),LING,8) for s in(-1,1)]
    pecas=[base]+olh+[L_]+L2; bpy.context.view_layer.update(); loc=[(o,o.matrix_world.copy()) for o in pecas]
    def corC(a,L): A,Lg=np.meshgrid(a,L); man=np.clip(np.sin(Lg*34)*3-1,0,1)*np.clip(np.cos(A)*3+.6,0,1); c=np.array(hexa('#45a834'))*(1-man[...,None])+np.array(hexa('#176030'))*man[...,None]; b=np.clip((-np.cos(A)-.5)*6,0,1)[...,None]; return c*(1-b)+np.array(hexa('#cfd77a'))*b
    K=[]   # (ângulo na frente, altura, comprimento, pra frente, fase)
    for i,(g,cm,fr) in enumerate([(-112,.62,.10),(-86,.80,.16),(-63,.86,.10),(-40,.86,.14),(-17,.80,.12),(8,.90,.10),(30,.82,.15),(54,.88,.10),(78,.82,.15),(104,.66,.10)]): K.append((g,cm,fr,i,0))
    for i,(g,cm,fr) in enumerate([(-100,.72,-.30),(-72,.66,-.35),(-48,.64,-.3),(-24,.62,-.35),(0,.66,-.3),(22,.6,-.35),(46,.66,-.3),(74,.68,-.35),(98,.74,-.3)]): K.append((g,cm,fr,i+20,1))
    for i,(g,cm,fr) in enumerate([(-142,.60,.28),(142,.62,.28)]): K.append((g,cm,fr,i+40,2))
    for i,(g,cm,fr) in enumerate([(-34,.50,.26),(-12,.56,.22),(13,.52,.27),(36,.48,.24),(-60,.52,.24),(62,.54,.24)]): K.append((g,cm,fr,i+60,3))
    for g,cm,fr,i,tp in K:
        a=math.radians(g); dr=np.array([math.sin(a),0,math.cos(a)]); pe=np.array([math.cos(a),0,-math.sin(a)]); o0=np.array([0,{0:.06,1:.16,2:.06,3:-.12}[tp],HZ+(.15 if tp==3 else .12)])+dr*np.array([.22,0,.22]); f=ph+i*1.9
        w=.062*(1 if i%2 else -1); q=[o0-dr*.06,o0+dr*.14+np.array([0,-.03-fr*.3,0])]
        for j,uu in enumerate((.42,.66,.86)): q.append(o0+dr*cm*uu+pe*(w*(1,-1,.4)[j]*(1+.25*uu)+.045*uu*s1(f+j*1.1))+np.array([0,-fr*(uu+.3)*.9,.02*s1(f*1+j)]))
        fim=o0+dr*cm*1.0+pe*(w*1.3+.06*s1(f+3))+np.array([0,-fr*1.25-.10,(-.05 if abs(g)<60 else .03)]); q.append(fim)
        C=catmull(q,70); r=np.interp(np.linspace(0,1,70),[0,.2,.8,1],[.066,.062,.046,.036]); tubo(C,r,COBRA,20,esc=1.,cor=corC,up=(0,-1,.3))
        X=(C[-1]-C[-5]); X/=np.linalg.norm(X); X=X+np.array([0,-.55,-.05]); X/=np.linalg.norm(X); Zv=np.array([0,-.25,1])-X*(X@np.array([0,-.25,1])); Zv/=np.linalg.norm(Zv); Yv=np.cross(Zv,X); M=mathutils.Matrix(np.c_[np.stack([X,Yv,Zv],1)*1.18,C[-1]+X*.07].tolist()+[[0,0,0,1]])
        for o,mw in loc: k=o.copy(); bpy.context.collection.objects.link(k); k.matrix_world=M@mw
    for o,_ in loc: bpy.data.objects.remove(o)
    cena((0,0,1.98),4.35,1.1,px,am,az=az)
