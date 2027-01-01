import bpy, numpy as np, math
from skimage.measure import marching_cubes
V=lambda *a: np.array(a,dtype=np.float32)
def ln(p): return np.sqrt((p*p).sum(-1))
# ---- formas (SDF)
def sph(p,c,r): return ln(p-V(*c))-r
def rotm(rx=0,ry=0,rz=0):
    rx,ry,rz=[math.radians(a) for a in(rx,ry,rz)]
    X=np.array([[1,0,0],[0,math.cos(rx),-math.sin(rx)],[0,math.sin(rx),math.cos(rx)]]);Y=np.array([[math.cos(ry),0,math.sin(ry)],[0,1,0],[-math.sin(ry),0,math.cos(ry)]]);Z=np.array([[math.cos(rz),-math.sin(rz),0],[math.sin(rz),math.cos(rz),0],[0,0,1]])
    return (Z@Y@X).astype(np.float32)
def ell(p,c,r,rot=None):
    q=p-V(*c)
    if rot is not None: q=q@rotm(*rot)
    r=V(*r); k0=ln(q/r); k1=ln(q/(r*r)); return k0*(k0-1)/np.maximum(k1,1e-6)
def cap(p,a,b,ra,rb=None):
    rb=ra if rb is None else rb; a=V(*a);b=V(*b);ba=b-a; h=np.clip(((p-a)@ba)/(ba@ba),0,1); return ln(p-a-h[...,None]*ba)-(ra+(rb-ra)*h)
def box(p,c,s,r=.02,rot=None):
    q=p-V(*c)
    if rot is not None: q=q@rotm(*rot)
    q=np.abs(q)-V(*s)+r; return ln(np.maximum(q,0))+np.minimum(q.max(-1),0)-r
def chain(p,pts,rs,k=.01):
    d=None
    for i in range(len(pts)-1):
        e=cap(p,pts[i],pts[i+1],rs[i],rs[i+1]); d=e if d is None else su(d,e,k)
    return d
def su(a,b,k=.05): h=np.maximum(k-np.abs(a-b),0)/k; return np.minimum(a,b)-h*h*k*.25
def ss(a,b,k=.05): return -su(-a,b,k)     # a menos b
def si(a,b,k=.02): return -su(-a,-b,k)
def malha(nome,f,lo,hi,h,mat=None,cor=None,liso=True):
    lo=np.array(lo,float);hi=np.array(hi,float);n=np.ceil((hi-lo)/h).astype(int)+1
    ax=[(lo[i]+np.arange(n[i])*h).astype(np.float32) for i in range(3)]
    D=np.empty(n,np.float32)
    for i in range(0,n[0],24):
        g=np.stack(np.meshgrid(ax[0][i:i+24],ax[1],ax[2],indexing='ij'),-1); D[i:i+24]=f(g)
    v,t,_,_=marching_cubes(D,0,spacing=(h,)*3); v=(v+lo).astype(np.float32); t=t[:,::-1]
    return obj(nome,v,t,mat,cor(v) if cor else None,liso)
def obj(nome,v,f,mat=None,cor=None,liso=True,uv=None):
    me=bpy.data.meshes.new(nome); f=np.asarray(f); k=f.shape[1]
    me.vertices.add(len(v)); me.vertices.foreach_set('co',np.asarray(v,np.float32).ravel()); me.loops.add(f.size); me.loops.foreach_set('vertex_index',f.ravel().astype(np.int32)); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start',np.arange(0,f.size,k,dtype=np.int32)); me.update(calc_edges=True)
    if uv is not None: u=me.uv_layers.new(name='UV'); u.data.foreach_set('uv',np.asarray(uv,np.float32)[f.ravel()].ravel())
    if cor is not None: a=me.attributes.new('Cor','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.c_[cor,np.ones(len(v))].astype(np.float32).ravel())
    me.validate()
    if liso: me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool))
    o=bpy.data.objects.new(nome,me); bpy.context.collection.objects.link(o)
    if mat: me.materials.append(mat)
    return o
def grade(P,mat=None,fecha_u=False,fecha_v=False,uv=None,nome='g',cor=None,esp=0):  # P: [U,V,3]
    U,W=P.shape[:2]; i=np.arange(U*W).reshape(U,W); A=np.vstack([i,i[:1]]) if fecha_u else i; A=np.hstack([A,A[:,:1]]) if fecha_v else A
    f=np.stack([A[:-1,:-1],A[1:,:-1],A[1:,1:],A[:-1,1:]],-1).reshape(-1,4)
    o=obj(nome,P.reshape(-1,3),f,mat,None if cor is None else cor.reshape(-1,3),True,uv if uv is None else uv.reshape(-1,2))
    if esp: m=o.modifiers.new('e','SOLIDIFY'); m.thickness=esp; m.offset=0
    return o
def catmull(P,n):
    P=np.asarray(P,float); P=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]); t=np.linspace(0,len(P)-3-1e-6,n); i=t.astype(int); u=(t-i)[:,None]; a,b,c,d=P[i],P[i+1],P[i+2],P[i+3]
    return .5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u**3)
def quadros(C,up=(0,0,1)):
    T=np.gradient(C,axis=0); T/=np.linalg.norm(T,axis=1)[:,None]; N=np.zeros_like(C); n=np.cross(np.cross(T[0],up),T[0]); 
    if np.linalg.norm(n)<1e-3: n=np.cross(T[0],[1,0,.1])
    for i in range(len(C)): n=n-T[i]*(n@T[i]); n/=np.linalg.norm(n); N[i]=n
    return T,N,np.cross(T,N)
def tubo(C,r,mat=None,seg=28,up=(0,0,1),esc=1.,achata=1.,nome='tubo',cor=None):
    C=np.asarray(C,float); T,N,B=quadros(C,up); r=np.broadcast_to(r,len(C)); a=np.linspace(0,2*np.pi,seg+1); L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(C,axis=0),axis=1))]
    P=C[:,None]+r[:,None,None]*(np.cos(a)[None,:,None]*N[:,None]*achata+np.sin(a)[None,:,None]*B[:,None]); uv=np.stack(np.broadcast_arrays(a[None]/(2*np.pi),(L*esc)[:,None]),-1)
    c=cor(a,L/L[-1]) if cor else None
    return grade(P,mat,uv=uv,nome=nome,cor=c)
# ---- materiais
def hexa(h): h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in(0,2,4)]; return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)
def mat(nome,cor='#888888',rug=.5,metal=0,sss=0,emi=0,atr=False,pele=None,brilho=None,ruido=None,escama=None,capa=0,sheen=0,raio=(.1,.04,.02)):
    m=bpy.data.materials.new(nome); m.use_nodes=True; nt=m.node_tree; b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'); L=nt.links.new; c=hexa(cor)
    b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=rug; b.inputs['Metallic'].default_value=metal
    if sss: b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Radius'].default_value=raio; b.inputs['Subsurface Scale'].default_value=1
    if emi: b.inputs['Emission Color'].default_value=(*c,1); b.inputs['Emission Strength'].default_value=emi
    if capa: b.inputs['Coat Weight'].default_value=capa; b.inputs['Coat Roughness'].default_value=.15
    if sheen: b.inputs['Sheen Weight'].default_value=sheen
    col=None
    if atr: a=nt.nodes.new('ShaderNodeAttribute'); a.attribute_name='Cor'; col=a.outputs['Color']
    if ruido:   # (escala, força do relevo, variação da cor)
        n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=ruido[0]; n.inputs['Detail'].default_value=6; tc=nt.nodes.new('ShaderNodeTexCoord'); L(tc.outputs['Object'],n.inputs['Vector'])
        bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=ruido[1]; bp.inputs['Distance'].default_value=.02; L(n.outputs['Fac'] if 'Fac' in n.outputs else n.outputs[0],bp.inputs['Height']); L(bp.outputs['Normal'],b.inputs['Normal'])
        if len(ruido)>2:
            hs=nt.nodes.new('ShaderNodeHueSaturation'); mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=1-ruido[2]; mr.inputs['To Max'].default_value=1+ruido[2]; mr.inputs['From Min'].default_value=.3; mr.inputs['From Max'].default_value=.7; L(n.outputs[0],mr.inputs['Value']); L(mr.outputs[0],hs.inputs['Value'])
            if col: L(col,hs.inputs['Color'])
            else: hs.inputs['Color'].default_value=(*c,1)
            col=hs.outputs['Color']
    if escama:  # (em volta, ao longo, força): losangos a partir do UV do tubo
        uv=nt.nodes.new('ShaderNodeUVMap'); sx=nt.nodes.new('ShaderNodeSeparateXYZ'); L(uv.outputs[0],sx.inputs[0])
        def M(op,a,bb=None):
            k=nt.nodes.new('ShaderNodeMath'); k.operation=op
            for i,z in enumerate((a,bb)):
                if z is None: continue
                if isinstance(z,(int,float)): k.inputs[i].default_value=z
                else: L(z,k.inputs[i])
            return k.outputs[0]
        U=M('MULTIPLY',sx.outputs[0],escama[0]); W=M('MULTIPLY',sx.outputs[1],escama[1]); p=M('ADD',U,W); q=M('SUBTRACT',U,W)
        f=lambda z: M('ABSOLUTE',M('SUBTRACT',M('FRACT',z),.5)); h=M('MAXIMUM',f(p),f(q)); h2=M('SUBTRACT',1,M('POWER',M('MULTIPLY',h,2),3.))
        bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=escama[2]; bp.inputs['Distance'].default_value=.02; L(h2,bp.inputs['Height']); L(bp.outputs['Normal'],b.inputs['Normal'])
        mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; g=M('ADD',M('MULTIPLY',h2,.62),.38); cc=nt.nodes.new('ShaderNodeCombineColor'); [L(g,cc.inputs[i]) for i in range(3)]
        ins=[i for i in mx.inputs if i.type=='RGBA']; 
        if col: L(col,ins[0])
        else: ins[0].default_value=(*c,1)
        L(cc.outputs[0],ins[1]); col=[o for o in mx.outputs if o.type=='RGBA'][0]
    if col: L(col,b.inputs['Base Color'])
    return m
def junta_pos(o,pos,rot=None,esc=1): o.location=pos; o.scale=(esc,)*3 if np.isscalar(esc) else esc; 
def bola(c,r,mat,esc=(1,1,1),rot=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=20,radius=r,location=c,rotation=[math.radians(x) for x in rot]); o=bpy.context.object; o.scale=esc; o.data.materials.append(mat); bpy.ops.object.shade_smooth(); return o
def toro(c,R,r,mat,rot=(0,0,0),esc=(1,1,1)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=64,minor_segments=16,location=c,rotation=[math.radians(x) for x in rot]); o=bpy.context.object; o.scale=esc; o.data.materials.append(mat); bpy.ops.object.shade_smooth(); return o
def limpa(): bpy.ops.wm.read_factory_settings(use_empty=True)
def cena(alvo,alt,larg=1,px=640,amostras=48,dist=14,sobe=.6,az=0,contra='#7fb4ff',quente='#ffe2b8',fundo=.35):
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=amostras; s.cycles.use_denoising=True; s.cycles.use_adaptive_sampling=True; s.cycles.max_bounces=5; s.render.film_transparent=True; s.render.threads_mode='AUTO'; s.render.use_persistent_data=True
    s.render.resolution_x=int(px*larg); s.render.resolution_y=px; s.view_settings.view_transform='AgX'
    try: s.view_settings.look='AgX - High Contrast'
    except Exception as e: print(e)
    s.view_settings.exposure=0
    c=bpy.data.cameras.new('c'); c.type='PERSP'; c.sensor_fit='VERTICAL'; c.angle=2*math.atan(alt/2/dist); o=bpy.data.objects.new('c',c); s.collection.objects.link(o); s.camera=o
    a=math.radians(az); o.location=(alvo[0]+dist*math.sin(a),alvo[1]-dist*math.cos(a),alvo[2]+sobe)
    import mathutils; olha=lambda ob,t: setattr(ob,'rotation_euler',(mathutils.Vector(t)-ob.location).to_track_quat('-Z','Y').to_euler()); olha(o,alvo)
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; bg=next(n for n in w.node_tree.nodes if n.type=='BACKGROUND'); bg.inputs[0].default_value=(.55,.62,.85,1); bg.inputs[1].default_value=fundo
    for pos,e,t,cor in [((-4,-6,7),760,2.2,quente),((5,-5,2.5),110,4,'#8fb0ff'),((4.5,5,5.5),1100,2,contra),((-5,4.5,4),650,2,contra)]:
        l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=t; l.color=hexa(cor); q=bpy.data.objects.new('l',l); q.location=V(*pos)+V(*alvo)*V(1,1,.6); s.collection.objects.link(q); bpy.context.view_layer.update(); olha(q,alvo)
def foto(arq): bpy.context.scene.render.filepath=arq; bpy.ops.render.render(write_still=True)
