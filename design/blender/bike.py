import sys,os,random; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from kit import *
out,scale,views=sys.argv[-3],float(sys.argv[-2]),sys.argv[-1].split(',')
reset(100,100,int(192*scale)+32); random.seed(1)
paint=mat('paint','#ff5c00',0,.3,.55); paint2=mat('paint2','#e04a00',0,.38,.8); black=mat('black','#101216',0,.45,.2,bump=.15,bscale=30); gloss=mat('gloss','#08090c',0,.15,1)
rubber=mat('rubber','#17181b',0,.72,bump=.35,bscale=14); seat=mat('seat','#17191e',0,.55,bump=.5,bscale=45); alu=mat('alu','#aeb4bd',1,.32); chrome=mat('chrome','#e6e9ee',1,.12); gold=mat('gold','#c08a34',1,.24); dalu=mat('dalu','#3a3e46',.9,.38)
lens=mat('lens','#f4f8ff',0,.1,1,emit='#dfe9ff',power=1.2); red=mat('red','#c00010',0,.2,1,emit='#ff1020',power=.6); screen=mat('screen','#0a1226',0,.08,1)
F=(9.65,1.75); R=(2.5,1.68); U=Vector((-.454,0,.891)); N=Vector((.891,0,.454)); FR=Matrix((( .891,0,-.454),(0,1,0),(.454,0,.891)))
def at(l,o=0,y=0): p=Vector((F[0],y,F[1]))+U*l+N*o; return (p.x,p.y,p.z)
def loft(secs,m,mats=None,closed=True,**k):
    n=len(secs[0]); ring=[]
    for s in secs: ring.append([tuple(p) for p in s]+[(p[0],-p[1],p[2]) for p in s[-2:0:-1]])
    L=len(ring[0]); v=[p for r in ring for p in r]; f=[];idx=[]
    for i in range(len(secs)-1):
        for j in range(L): 
            f.append((i*L+j,i*L+(j+1)%L,(i+1)*L+(j+1)%L,(i+1)*L+j)); jj=j if j<n-1 else L-1-j; idx.append((mats or {}).get((i,jj),0))
    f+= [tuple(range(L)),tuple(range((len(secs)-1)*L,len(secs)*L))]; idx+=[1,1]
    o=mesh('loft',v,f,m,**k)
    if mats:
        o.data.materials.append(black)
        for p,q in zip(o.data.polygons,idx): p.material_index=q
    return o
def wheel(c,r,w,disc,n):
    cx,cz=c; C=(cx,0,cz)
    lathe(C,[(r-.30+.24*math.cos(t*math.pi/12),w*1.0*math.sin(t*math.pi/12)) for t in range(24)],rubber,n=120,closed=True,angle=60)
    vs=[];fs=[]
    def knob(a,y,sx,sy,h,tilt,rad):
        rt=Matrix.Rotation(-a,3,'Y')@Matrix.Rotation(tilt,3,'Z'); b=len(vs)
        for z0,t in((-.1,1),(h,.84)):
            for px,py in((-1,-1),(1,-1),(1,1),(-1,1)): vs.append(tuple(Vector(C)+Matrix.Rotation(-a,3,'Y')@Vector((rad,y,0))+rt@Vector((z0,py*sy/2*t,px*sx/2*t))))
        fs.extend([tuple(b+q for q in t) for t in((0,1,2,3),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7))])
    for i in range(n):
        a=2*math.pi*i/n; p=2*math.pi*r/n
        if i%2: knob(a,0,p*.55,w*.7,.09,0,r-.09)
        else:
            for s in(-1,1): knob(a,s*w*.42,p*.55,w*.5,.09,0,r-.10)
        for s in(-1,1): knob(a+.4*p/r,s*w*.82,p*.58,w*.42,.11,s*math.radians(42),r-.17)
    mesh('knobs',vs,fs,rubber,bevel=.012,seg=2)
    ri=r-.5; lathe(C,[(ri+.05,-.17),(ri+.02,-.2),(ri-.06,-.18),(ri-.1,-.08),(ri-.1,.08),(ri-.06,.18),(ri+.02,.2),(ri+.05,.17)],gloss,n=120,closed=True,bevel=.01)
    for i in range(36):
        a=2*math.pi*i/36; s=1 if i%2 else -1; b=a+(1 if i%4<2 else -1)*.95
        cyl((cx+.17*math.cos(b),s*.2,cz+.17*math.sin(b)),(cx+(ri-.08)*math.cos(a),s*.05,cz+(ri-.08)*math.sin(a)),.0135,chrome,n=8)
        cyl((cx+(ri-.2)*math.cos(a),s*.063,cz+(ri-.2)*math.sin(a)),(cx+(ri-.08)*math.cos(a),s*.05,cz+(ri-.08)*math.sin(a)),.022,alu,n=8)
    lathe(C,[(.001,-.3),(.13,-.3),(.14,-.26),(.22,-.24),(.22,-.17),(.11,-.12),(.11,.12),(.22,.17),(.22,.24),(.14,.26),(.13,.3),(.001,.3)],dalu,n=48,bevel=.01)
    o=[((disc+.025*math.cos(10*t*math.pi/60)),t*math.pi/60) for t in range(120)]
    hs=[(cx+(disc-(.07 if i%2 else .14))*math.cos(i*math.pi/15),cz+(disc-(.07 if i%2 else .14))*math.sin(i*math.pi/15),.022) for i in range(30)]
    plate([(cx+q*math.cos(t),cz+q*math.sin(t)) for q,t in o],-.31,-.28,alu,holes=hs+[(cx,cz,disc-.21)],bevel=.004)
    for i in range(6):
        t=i*math.pi/3; cyl((cx+.15*math.cos(t),-.295,cz+.15*math.sin(t)),(cx+(disc-.18)*math.cos(t+.35),-.295,cz+(disc-.18)*math.sin(t+.35)),.035,dalu,n=10)
wheel(R,1.68,.29,.5,38); wheel(F,1.75,.24,.62,42)
# fork, both legs
for s in(-1,1):
    y=s*.36
    cyl(at(-.1,0,y),at(2.3,0,y),.085,chrome); cyl(at(1.75,0,y),at(3.0,0,y),.15,gold,n=48); cyl(at(3.0,0,y),at(4.35,0,y),.165,gold,n=48,bevel=.01); cyl(at(1.72,0,y),at(1.85,0,y),.165,black,n=48,bevel=.02); cyl(at(4.35,0,y),at(4.42,0,y),.12,chrome)
    cyl(at(-.18,0,y),at(.25,0,y),.15,dalu,bevel=.03); cyl((F[0],y-.17,F[1]),(F[0],y+.17,F[1]),.1,alu,bevel=.02)
    g=[(-.22,-.13),(.1,-.24),(1.75,-.19),(1.95,-.1),(1.95,.13),(1.7,.2),(.3,.2),(-.22,.13)]
    # wrapped guard
    secs=[]
    for l,wd in((-.2,.1),(.1,.2),(.9,.19),(1.7,.18),(1.95,.1)):
        secs.append([at(l,wd*math.cos(math.radians(a))*1.15,y+s*(.02+.17*math.sin(math.radians(a)))) for a in range(0,181,20)])
    v=[p for q in secs for p in q]; K=len(secs[0]); mesh('guard',v,[(i*K+j,i*K+j+1,(i+1)*K+j+1,(i+1)*K+j) for i in range(4) for j in range(K-1)],paint,angle=60,sub=1).modifiers.new('t','SOLIDIFY').thickness=.03
box(at(.62,-.42,-.33),(.26,.16,.42),dalu,bevel=.05,rot=FR); box(at(.62,-.42,-.42),(.16,.04,.26),alu,bevel=.02,rot=FR)
box(at(3.3),(.34,1.08,.2),dalu,bevel=.06,rot=FR); box(at(4.1),(.34,1.08,.16),dalu,bevel=.05,rot=FR); cyl(at(3.3,-.14),at(4.1,-.14),.15,black)
# bars
h=[(7.42,-2.0,5.98),(7.56,-1.35,6.06),(7.72,-.75,6.1),(7.86,-.4,5.72),(7.86,0,5.62)]; tube(h[:-1]+[(x,-y,z) for x,y,z in h[-2::-1]],.062,dalu)
for s in(-1,1):
    cyl((7.42,s*1.98,5.98),(7.56,s*1.34,6.065),.115,rubber,bevel=.03); cyl((7.40,s*2.05,5.975),(7.42,s*1.97,5.98),.13,black,bevel=.02)
    for i in range(9): q=i/9; cyl((7.44+.12*q,s*(1.92-.56*q),5.985+.07*q),(7.444+.12*q,s*(1.90-.56*q),5.987+.07*q),.128,rubber)
    box((7.62,s*1.16,6.08),(.24,.26,.24),black,bevel=.05); cyl((7.78,s*1.1,6.2),(7.7,s*1.1,6.12),.12,dalu,bevel=.03)
    tube([(7.72,s*1.18,6.06),(7.86,s*1.35,6.03),(7.82,s*1.65,5.97),(7.72,s*2.02,5.93)],.034,alu); cyl((7.86,s*.2,5.5),(7.86,s*.2,5.7),.09,dalu)
    tube([(7.75,s*1.1,6.05),(8.15,s*.7,5.95),(8.2,s*.4,5.3),(8.25,s*.36,4.6)],.028,black)
box((8.05,0,5.98),(.12,.74,.46),black,bevel=.05,rot=Matrix.Rotation(math.radians(-52),3,'Y')); box((7.99,0,6.03),(.03,.6,.34),screen,bevel=.01,rot=Matrix.Rotation(math.radians(-52),3,'Y'))
# bodywork
B=[(4.65,4.5,.2,4.47,.34,4.3,.38,4.05,.34,3.82),(5.2,4.78,.24,4.74,.44,4.5,.52,4.1,.44,3.66),(5.9,5.06,.24,5.0,.54,4.68,.68,4.2,.56,3.36),(6.6,5.26,.22,5.2,.58,4.84,.8,4.3,.62,3.08),(7.3,5.2,.2,5.12,.6,4.82,.88,4.36,.68,3.4),(7.95,5.02,.24,4.95,.62,4.72,.84,4.42,.72,4.05)]
def sec(q): x=q[0]; return [(x,0,q[1])]+[(x,-q[i],q[i+1]) for i in range(2,10,2)]+[(x,0,q[9])]
loft([sec(q) for q in B],paint,mats={(4,3):1},bevel=.045,angle=28)
for s in(-1,1): # raised shroud wing
    w=[(5.75,.70,4.32),(7.25,.95,4.42),(8.12,.93,4.5),(7.9,.90,4.15),(7.05,.84,3.62),(6.4,.76,3.72)]
    v=[(x,s*y,z) for x,y,z in w]+[(x,s*(y-.1),z) for x,y,z in w]; n=len(w)
    mesh('wing',v,[tuple(range(n)),tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],paint2,bevel=.03)
    for i in range(3): cyl((6.75+i*.12,s*(.90+i*.012),4.22-i*.14),(7.5+i*.06,s*(.965+i*0),4.28-i*.12),.028,black)
T=[(1.4,5.32,.06,5.31,.1,5.29,.1,5.27,.06,5.25),(2.1,5.22,.16,5.2,.26,5.14,.28,5.06,.2,4.98),(3.0,5.04,.2,5.02,.34,4.92,.36,4.76,.28,4.62),(3.9,4.82,.2,4.8,.38,4.66,.42,4.42,.34,4.16),(4.95,4.6,.2,4.56,.4,4.4,.46,4.05,.4,3.7)]
loft([sec(q) for q in T],paint,bevel=.03,angle=28); box((1.78,0,5.19),(.3,.3,.05),red,bevel=.015,rot=Matrix.Rotation(math.radians(8),3,'Y')); box((1.62,0,5.22),(.05,.24,.07),red,bevel=.015)
S=[(2.75,5.17,.12,5.15,.2,5.12,.22,5.08,.18,5.0),(2.95,5.24,.2,5.21,.29,5.13,.31,5.02,.24,4.92),(3.8,5.13,.22,5.1,.33,5.0,.36,4.84,.28,4.7),(4.7,4.98,.22,4.95,.36,4.82,.4,4.64,.3,4.46),(5.5,5.12,.2,5.09,.34,4.96,.4,4.76,.3,4.6),(6.2,5.33,.17,5.3,.28,5.18,.34,5.04,.24,4.9),(6.75,5.38,.12,5.35,.2,5.27,.22,5.2,.16,5.1)]
loft([sec(q) for q in S],seat,sub=2)
G=[(7.2,3.2,.1),(7.55,3.75,.2),(8.0,4.2,.24),(8.6,4.42,.24),(9.3,4.42,.36),(10.0,4.24,.33),(10.6,4.03,.2),(11.0,3.88,.06)]
loft([[(x,0,z+.05),(x,-w*.45,z+.02),(x,-w,z-.1),(x,-w*.97,z-.16),(x,-w*.5,z-.06),(x,0,z-.03)] for x,z,w in G],paint,sub=2,angle=60)
# headlight mask
M=[(5.72,8.22,.12,8.0),(5.62,8.42,.24,8.02),(5.2,8.66,.36,8.12),(4.75,8.86,.34,8.25),(4.52,8.9,.2,8.4)]
loft([[(f,0,z),(f-.05,-w*.7,z),(f-.22,-w,z),(b,-w*.95,z),(b,0,z)] for z,f,w,b in M],paint,bevel=.03,angle=30)
rr=Matrix.Rotation(math.radians(-25),3,'Y'); box((8.69,0,5.14),(.1,.52,.6),gloss,bevel=.04,rot=rr); box((8.745,0,5.17),(.03,.42,.16),lens,bevel=.012,rot=rr); box((8.83,0,4.98),(.03,.36,.12),lens,bevel=.012,rot=rr)
# frame, battery, motor
for s in(-1,1):
    a,b=(s*.40,s*.28); plate([(7.78,5.0),(8.05,4.55),(7.85,3.9),(7.2,2.4),(6.85,1.6),(6.5,1.6),(6.95,2.5),(7.45,3.9)],a,b,dalu,bevel=.04)
    tube([(3.2,s*.26,4.72),(5.1,s*.3,3.45)],.06,dalu,smooth=False); tube([(4.2,s*.26,4.4),(5.1,s*.3,3.8)],.05,dalu,smooth=False)
    plate([(4.95,2.5),(5.45,3.2),(5.7,2.6),(5.6,1.7),(5.2,1.55)],s*.48,s*.36,dalu,bevel=.04)
    plate([(5.4,2.36),(5.55,1.9),(4.7,1.72),(2.75,1.5),(2.3,1.5),(2.2,1.7),(2.4,1.88),(4.4,2.25)],s*.48,s*.34,alu,holes=[[(4.9,2.1),(4.9,1.92),(4.3,1.8),(3.6,1.76),(4.3,2.02)]],bevel=.035)
    cyl((R[0],s*.34,R[1]),(R[0],s*.56,R[1]),.12,chrome,bevel=.02,n=6); cyl((5.35,s*.4,2.15),(5.35,s*.54,2.15),.1,chrome,bevel=.02)
    box((5.1,s*.78,1.62),(.3,.5,.08),alu,bevel=.02); tube([(5.35,s*.5,1.9),(5.15,s*.6,1.65)],.06,dalu,smooth=False)
plate([(4.98,3.74),(6.6,3.12),(7.24,3.42),(6.96,2.4),(6.5,2.1),(5.25,2.3),(4.85,2.9)],-.5,.5,black,bevel=.07)
for i in range(12):
    x=5.28+i*.135; zt=3.52-(x-5.1)*.32; zb=2.42 if x<6.5 else 2.42+(x-6.5)*.5
    for s in(-1,1): box((x,s*.52,(zt+zb)/2),(.06,.14,zt-zb),dalu,bevel=.018)
plate([(4.75,1.85),(5.2,1.32),(6.5,1.3),(7.0,1.95),(6.9,2.4),(5.0,2.4)],-.4,.4,black,bevel=.08)
c=(5.72,0,1.98)
for s in(-1,1): 
    lathe(c,[(.001,s*.66),(.13,s*.66),(.15,s*.62),(.4,s*.6),(.46,s*.56),(.5,s*.56),(.58,s*.6),(.62,s*.58),(.64,s*.5),(.64,s*.3)],dalu,n=72,bevel=.012); lathe(c,[(.001,s*.68),(.1,s*.68),(.12,s*.655)],paint,n=40)
    for i in range(10):
        t=i*math.pi/5; cyl((c[0]+.18*math.cos(t),s*.612,c[2]+.18*math.sin(t)),(c[0]+.4*math.cos(t),s*.6,c[2]+.4*math.sin(t)),.028,alu,n=10); cyl((c[0]+.54*math.cos(t+.3),s*.56,c[2]+.54*math.sin(t+.3)),(c[0]+.54*math.cos(t+.3),s*.63,c[2]+.54*math.sin(t+.3)),.028,chrome,n=6)
box((5.95,0,1.33),(1.6,.86,.1),alu,bevel=.03)
p0,p1=Vector((4.42,0,4.15)),Vector((4.9,0,2.3)); cyl(p0,p1,.07,chrome); cyl(p0,p0.lerp(p1,.35),.13,black); sp=[]
q=(p1-p0).to_track_quat('Z','Y'); 
for i in range(8*24+1): t=i/(8*24); sp.append(tuple(p0.lerp(p1,.08+.72*t)+q@Vector((.2*math.cos(16*math.pi*t),.2*math.sin(16*math.pi*t),0))))
tube(sp,.038,paint,smooth=False)
# chain on the far side
plate([(R[0]+(.5 if i%2 else .46)*math.cos(i*math.pi/48),R[1]+(.5 if i%2 else .46)*math.sin(i*math.pi/48)) for i in range(96)],.3,.33,alu,holes=[(R[0],R[1],.2)]+[(R[0]+.33*math.cos(i*math.pi/3),R[1]+.33*math.sin(i*math.pi/3),.08) for i in range(6)],bevel=.004)
tube([(2.5,.315,2.17),(5.6,.315,2.15)],.035,black,smooth=False); tube([(2.5,.315,1.19),(5.6,.315,1.75)],.035,black,smooth=False)
sc=bpy.context.scene; r=sc.render
light((6,-13,13),(6,0,3),12,1500); light((-7,-6,7),(4,0,3),5,900,'#dfe8ff',9); light((17,-6,6),(8,0,3),5,900,'#dfe8ff',9); light((6,10,9),(6,0,4),12,1300); light((6,-12,.6),(6,0,2),9,260,size_y=1.5)
for v in views:
    if v=='side':
        r.resolution_x=int(1200*scale); r.resolution_y=int(720*scale); a,e,D=math.radians(13),math.radians(4),44; t=(6.05,0,3.05)
        camera((t[0]+D*math.sin(a)*math.cos(e),t[1]-D*math.cos(a)*math.cos(e),t[2]+D*math.sin(e)),t,lens=130)
    else:
        r.resolution_x=int(520*scale); r.resolution_y=int(1200*scale)
        c=camera((6.05,0,40),(6.05,0,0),ortho=11.0); c.rotation_euler=(0,0,-math.pi/2); light((6,-6,20),(6,0,3),6,700)
    render(f'{out}/bike-{v}.webp')
