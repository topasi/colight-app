import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from kit import *
out,scale,states=sys.argv[-3],float(sys.argv[-2]),sys.argv[-1].split(',')
reset(int(660*scale),int(660*scale),int(256*scale)+32)
shell=mat('shell','#15171c',0,.42,.15,bump=.25,bscale=40); dark=mat('dark','#08090b',0,.25,.5); fin=mat('fin','#1a1c21',.3,.42,bump=.2,bscale=40)
chrome=mat('chrome','#e8ebf0',1,.09); steel=mat('steel','#c4c8cf',1,.25); glass=mat('glass','#ffffff',0,0,trans=1,ior=1.45)
led=mat('led','#e8c64a',0,.35,.6,emit='#ffe9a0',power=0); bowl=mat('bowl','#e8ebf0',1,.09,emit='#f4f7ff'); ring=mat('ring','#dfe3ea',0,.22,.6,trans=.35,emit='#ffffff',power=0)
# housing ring, open in front
lathe((0,0,0),[(3.72,.55),(3.86,-.1),(3.98,-.2),(4.38,-.2),(4.55,-.05),(4.6,.12),(4.6,.75),(4.5,.82),(4.5,.98),(4.6,1.05),(4.6,1.55),(4.4,1.8),(2.4,1.8)],shell,n=160,bevel=.04)
# halo diffuser with fine teeth
n=300;v=[];f=[];P=[(3.24,.62),(3.27,.36),(3.38,.26),(3.6,.26),(3.7,.36),(3.72,.62)]
for i in range(n):
    a=2*math.pi*i/n; k=.05 if i%2 else 0
    for r,y in P: v.append((r*math.cos(a),y+(k if y<.5 else 0),r*math.sin(a)))
N=len(P)
for i in range(n):
    for j in range(N-1): f.append((i*N+j,i*N+j+1,((i+1)%n)*N+j+1,((i+1)%n)*N+j))
mesh('halo',v,f,ring,angle=25)
R=[(-1.07,1.88),(1.07,1.88),(0,0),(-1.07,-1.88),(1.07,-1.88)]; J=[(-2.14,0),(2.14,0)]
plate(arc(3.25,0,356,89),.5,.62,dark,holes=[(x,z,.9) for x,z in R]+[(x,z,1.0) for x,z in J],bevel=.02)
lathe((0,1.7,0),[(3.6,0),(.001,0)],dark)
for x,z in R:
    lathe((x,.0,z),[(.97,.5),(.95,.42),(.9,.42),(.88,.5)],chrome,n=64)
    prof=[(.89*math.sqrt(t)+.0,1.45-.95*t) for t in (.08,.16,.28,.42,.58,.78,1)]
    lathe((x,0,z),prof,bowl,n=28,smooth=False)
    cyl((x,1.45,z),(x,1.3,z),.27,bowl); box((x,1.28,z),(.3,.06,.3),led,bevel=.02)
for x,z in J:
    lathe((x,0,z),[(1.08,.5),(1.05,.32),(.98,.3),(.94,.5),(.94,.7)],chrome,n=64)
    # convex projector lens
    h=[(.95*math.sin(math.radians(t)),.62-.62*math.cos(math.radians(t))) for t in range(0,91,6)]
    lathe((x,0,z),[(max(r,.0005),y) for r,y in h]+[(.0005,.63)],glass,n=64,angle=60)
    lathe((x,0,z),[(.94,.7),(.7,1.2),(.3,1.5),(.001,1.5)],bowl,n=48)
    plate(arc(.93,0,180,24,(x,z+.03)),.95,1.0,dark,bevel=.005); box((x,1.2,z-.3),(.9,.05,.3),led)
# clear cover: only reflections, no refraction
m=bpy.data.materials.new('cover'); m.use_nodes=True; T=m.node_tree; o=T.nodes['Material Output']; mx=T.nodes.new('ShaderNodeMixShader'); fr=T.nodes.new('ShaderNodeFresnel'); fr.inputs[0].default_value=1.4
tr=T.nodes.new('ShaderNodeBsdfTransparent'); gl=T.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value=.02
T.links.new(fr.outputs[0],mx.inputs[0]);T.links.new(tr.outputs[0],mx.inputs[1]);T.links.new(gl.outputs[0],mx.inputs[2]);T.links.new(mx.outputs[0],o.inputs[0])
lathe((0,0,0),[(3.84,.02),(2.6,-.06),(1.3,-.1),(.001,-.11)],m,n=128,angle=60)
# bezel clamps
for a in (45,135,225,315):
    plate(arc(4.8,a-15,a+15)+arc(3.72,a+15,a-15),-.38,1.0,shell,bevel=.09)
    plate(arc(4.42,a-8,a+8)+arc(4.22,a+8,a-8),-.42,-.3,dark,bevel=.02)
    c,s=math.cos(math.radians(a)),math.sin(math.radians(a)); cyl((4.62*c,1.0,4.62*s),(4.62*c,2.4,4.62*s),.17,steel); 
# cooling fins
cyl((0,1.8,0),(0,6.0,0),2.7,fin,n=64,bevel=.1)
z=-3.72
while z<3.8:
    w=math.sqrt(max(4.25**2-z*z,.5)); d=7.0-max(0,abs(z)-1.4)*1.15
    c=.9; box_v=[(-w,1.8),(w,1.8),(w,d-c),(w-c,d),(-w+c,d),(-w,d-c)]
    vs=[(x,y,z+t) for t in(-.1,.1) for x,y in box_v]; mesh('fin',vs,[tuple(range(6)),tuple(range(6,12))]+[(i,(i+1)%6,6+(i+1)%6,6+i) for i in range(6)],fin,bevel=.05); z+=.62
# bracket
O=[(-5.15,1.1),(-5.15,-2.7),(-3.45,-5.75),(3.45,-5.75),(5.15,-2.7),(5.15,1.1)]; t=.28
I=[(4.87,1.1),(4.87,-2.62),(3.3,-5.47),(-3.3,-5.47),(-4.87,-2.62),(-4.87,1.1)]
plate(O+I,1.9,5.0,shell,bevel=.06)
for sx in(-1,1):
    for y in(2.8,4.1):
        cyl((sx*3.6,y,.3),(sx*4.95,y,.3),.42,shell); cyl((sx*5.1,y,.3),(sx*5.32,y,.3),.5,steel,bevel=.05); cyl((sx*5.3,y,.3),(sx*5.5,y,.3),.3,steel,bevel=.04); cyl((sx*5.49,y,.3),(sx*5.51,y,.3),.17,dark,n=6)
A,E=math.radians(27),math.radians(7); D=46; tg=(.6,1.9,-.55)
camera((tg[0]+D*math.sin(A)*math.cos(E),tg[1]-D*math.cos(A)*math.cos(E),tg[2]+D*math.sin(E)),tg,lens=124)
light((-9,-14,13),(0,0,0),9,2300); light((15,1,8),(0,3,0),5,2600,'#dfe8ff',12); light((-13,5,3),(0,2,0),3,2200,'#dfe8ff',12); light((6,-17,-3),(0,0,0),5,420); light((3,12,12),(0,4,0),7,1800)
S=lambda m,c,p:(setattr(m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'],'default_value',p),setattr(m.node_tree.nodes['Principled BSDF'].inputs['Emission Color'],'default_value',hexc(c)))
r=bpy.context.scene.render; r.use_border=r.use_crop_to_border=True; r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=.08,.925,.085,.905
for st in states:
    S(ring,'#ffffff',0);S(led,'#ffe9a0',0);S(bowl,'#f4f7ff',0)
    if st=='white':S(ring,'#eaf2ff',2.2)
    if st=='amber':S(ring,'#ff8c12',1.25)
    if st=='beam':S(led,'#f4f7ff',60),S(bowl,'#e6eeff',.85)
    render(f'{out}/lamp-{st}.webp')
