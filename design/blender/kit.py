import bpy, math, sys
from mathutils import Vector, Matrix
def reset(w,h,samples):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'
    p=bpy.context.preferences.addons['cycles'].preferences
    for t in ('OPTIX','CUDA'):
        try:
            p.compute_device_type=t; p.get_devices()
            if any(d.type==t for d in p.devices):
                for d in p.devices: d.use=d.type==t
                s.cycles.device='GPU'; print('device',t); break
        except Exception as e: print(e)
    s.cycles.samples=samples; s.cycles.use_denoising=True; s.cycles.max_bounces=12; s.cycles.transparent_max_bounces=16
    s.render.film_transparent=True; s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100
    s.view_settings.view_transform='Standard'
    s.render.image_settings.file_format='WEBP'; s.render.image_settings.quality=88; s.render.image_settings.color_mode='RGBA'
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; n=w.node_tree.nodes; l=w.node_tree.links
    tc=n.new('ShaderNodeTexCoord'); sep=n.new('ShaderNodeSeparateXYZ'); r=n.new('ShaderNodeValToRGB')
    l.new(tc.outputs['Generated'],sep.inputs[0]); m=n.new('ShaderNodeMapRange'); m.inputs[1].default_value=-1
    l.new(sep.outputs[2],m.inputs[0]); l.new(m.outputs[0],r.inputs[0]); l.new(r.outputs[0],n['Background'].inputs[0])
    e=r.color_ramp.elements; e[0].color=(.02,.022,.03,1); e[1].color=(.55,.6,.7,1); e.new(.48).color=(.05,.055,.07,1); e.new(.55).color=(.3,.33,.4,1)
    n['Background'].inputs[1].default_value=.6
def hexc(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]; return tuple(((x+.055)/1.055)**2.4 if x>.04 else x/12.92 for x in c)+(1,)
def mat(name,color='#111318',metal=0,rough=.4,coat=0,trans=0,ior=1.5,emit=None,power=0,bump=0,bscale=60):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; I=b.inputs
    I['Base Color'].default_value=hexc(color); I['Metallic'].default_value=metal; I['Roughness'].default_value=rough
    I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=.04; I['Transmission Weight'].default_value=trans; I['IOR'].default_value=ior
    if emit: I['Emission Color'].default_value=hexc(emit); I['Emission Strength'].default_value=power
    if bump:
        N=m.node_tree.nodes; L=m.node_tree.links; t=N.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=bscale; c=N.new('ShaderNodeTexCoord')
        u=N.new('ShaderNodeBump'); u.inputs['Strength'].default_value=bump; u.inputs['Distance'].default_value=.02
        L.new(c.outputs['Object'],t.inputs['Vector']); L.new(t.outputs['Fac'],u.inputs['Height']); L.new(u.outputs[0],I['Normal'])
    return m
def finish(o,m,smooth=True,bevel=0,seg=3,sub=0,angle=35):
    if m: o.data.materials.append(m)
    bpy.context.collection.objects.link(o) if o.name not in bpy.context.collection.objects else None
    if o.type=='MESH':
        if smooth: 
            for p in o.data.polygons: p.use_smooth=True
            o.data.use_auto_smooth=True; o.data.auto_smooth_angle=math.radians(angle)
        if bevel:
            b=o.modifiers.new('b','BEVEL'); b.width=bevel; b.segments=seg; b.limit_method='ANGLE'; b.angle_limit=math.radians(20); b.harden_normals=smooth
        if sub: s=o.modifiers.new('s','SUBSURF'); s.levels=sub; s.render_levels=sub
    return o
def mesh(name,v,f,m,**k):
    d=bpy.data.meshes.new(name); d.from_pydata(v,[],f); d.update()
    import bmesh; b=bmesh.new(); b.from_mesh(d); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(d); b.free()
    return finish(bpy.data.objects.new(name,d),m,**k)
def lathe(c,prof,m,n=96,closed=False,axis='Y',**k):
    """prof: (radius, along-axis)"""
    v=[];f=[];N=len(prof)
    for i in range(n):
        a=2*math.pi*i/n
        for r,y in prof:
            p=(r*math.cos(a),y,r*math.sin(a))
            if axis=='X': p=(y,r*math.cos(a),r*math.sin(a))
            if axis=='Z': p=(r*math.cos(a),r*math.sin(a),y)
            v.append((p[0]+c[0],p[1]+c[1],p[2]+c[2]))
    for i in range(n):
        for j in range(N if closed else N-1):
            f.append((i*N+j,i*N+(j+1)%N,((i+1)%n)*N+(j+1)%N,((i+1)%n)*N+j))
    return mesh('lathe',v,f,m,**k)
def cyl(a,b,r,m,n=32,r2=None,bevel=0):
    a=Vector(a);b=Vector(b);d=b-a;q=d.to_track_quat('Z','Y');r2=r if r2 is None else r2
    v=[];
    for z,rr in((0,r),(d.length,r2)):
        for i in range(n):
            t=2*math.pi*i/n; v.append(tuple(a+q@Vector((rr*math.cos(t),rr*math.sin(t),z))))
    f=[tuple(range(n)),tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    return mesh('cyl',v,f,m,bevel=bevel)
def box(c,s,m,bevel=.03,rot=None,smooth=True):
    v=[Vector((x*s[0]/2,y*s[1]/2,z*s[2]/2)) for x in(-1,1) for y in(-1,1) for z in(-1,1)]
    if rot: v=[rot@p for p in v]
    v=[tuple(p+Vector(c)) for p in v]
    return mesh('box',v,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m,bevel=bevel,smooth=smooth)
def plate(outline,y0,y1,m,holes=(),bevel=.03):
    """outline in XZ, extruded along Y; holes: (x,z,r) or point lists"""
    c=bpy.data.curves.new('plate','CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=max(abs(y1-y0)/2-bevel,.001); c.bevel_depth=bevel; c.bevel_resolution=2; c.offset=-bevel
    def add(p):
        s=c.splines.new('POLY'); s.points.add(len(p)-1)
        for i,q in enumerate(p): s.points[i].co=(q[0],q[1],0,1)
        s.use_cyclic_u=True
    add(outline)
    for h in holes: add([(h[0]+h[2]*math.cos(2*math.pi*i/24),h[1]+h[2]*math.sin(2*math.pi*i/24)) for i in range(24)] if len(h)==3 and not isinstance(h[0],tuple) else h)
    c.materials.append(m); o=bpy.data.objects.new('plate',c); o.rotation_euler=(math.pi/2,0,0); o.location=(0,(y0+y1)/2,0); bpy.context.collection.objects.link(o); return o
def tube(pts,r,m,smooth=True,closed=False):
    c=bpy.data.curves.new('tube','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=8; c.use_fill_caps=True; c.resolution_u=16
    if smooth:
        s=c.splines.new('NURBS'); s.points.add(len(pts)-1); s.order_u=min(4,len(pts)); s.use_endpoint_u=True
    else: s=c.splines.new('POLY'); s.points.add(len(pts)-1)
    for i,p in enumerate(pts): s.points[i].co=(*p,1)
    s.use_cyclic_u=closed
    if smooth is False or True:
        for q in c.splines: q.use_smooth=True
    c.materials.append(m); o=bpy.data.objects.new('tube',c); bpy.context.collection.objects.link(o); return o
def arc(r,a0,a1,n=16,c=(0,0)): return [(c[0]+r*math.cos(math.radians(a0+(a1-a0)*i/n)),c[1]+r*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)]
def light(loc,target,size,power,color='#FFFFFF',size_y=None):
    d=bpy.data.lights.new('a','AREA'); d.energy=power; d.size=size; d.color=hexc(color)[:3]
    if size_y: d.shape='RECTANGLE'; d.size_y=size_y
    o=bpy.data.objects.new('a',d); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.collection.objects.link(o); o.visible_camera=False; return o
def camera(loc,target,lens=85,ortho=None,up='Y'):
    d=bpy.data.cameras.new('c'); d.lens=lens; d.clip_end=1000
    if ortho: d.type='ORTHO'; d.ortho_scale=ortho
    o=bpy.data.objects.new('c',d); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z',up).to_euler(); bpy.context.collection.objects.link(o); bpy.context.scene.camera=o; return o
def render(path):
    bpy.context.scene.render.filepath=path; bpy.ops.render.render(write_still=True)
