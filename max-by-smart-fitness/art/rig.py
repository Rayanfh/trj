import bpy, math, sys
from mathutils import Vector
# MAX wordmark traced from the club's own artwork; px units, y down, 115..395
S={
 'M_L':[(115,225),(143,252),(143,395),(115,395)],
 'M_R':[(377,225),(377,395),(349,395),(349,252)],
 'M_V':[(115,121),(246,253),(377,121),(377,160),(246,292),(115,160)],
 'A_S':[(720,121),(737,153),(627,395),(594,395)],
 'A_R':[(766,286),(797,286),(845,395),(813,395)],
 'X_S':[(1262,115),(1300,115),(1092,395),(1054,395)],
 'X_L':[(1054,115),(1090,115),(1144,190),(1108,190)],
 'X_R':[(1195,254),(1300,395),(1262,395),(1175,279)],
}
CX,CY=707.5,255
def P(p): return ((p[0]-CX)/100,(CY-p[1])/100)
# hole rows: centre-line start/end per stroke
H={'M_L':[((129,262),(129,381))],'M_R':[((363,262),(363,381))],
 'M_V':[((131,156),(228,254)),((264,254),(361,156))],
 'A_S':[((715,154),(616,381))],'A_R':[((788,300),(823,381))],
 'X_S':[((1271,129),(1083,381))],'X_L':[((1080,128),(1118,178))],'X_R':[((1197,279),(1271,381))]}
def lin(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
def mat(name,col,rough=.5,metal=0,bump=0,bscale=400,coat=0,spec=.5):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links
    b=n['Principled BSDF']; b.inputs['Base Color'].default_value=lin(col); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=coat; b.inputs['Specular IOR Level'].default_value=spec
    if bump:
        t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=bscale; t.inputs['Detail'].default_value=2
        tc=n.new('ShaderNodeTexCoord'); l.new(tc.outputs['Object'],t.inputs['Vector'])
        bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.01
        l.new(t.outputs['Fac'],bp.inputs['Height']); l.new(bp.outputs['Normal'],b.inputs['Normal'])
    return m
def reset(w,h,spp):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene
    s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=spp; s.cycles.use_denoising=True; s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=.03
    s.cycles.max_bounces=6; s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100
    s.view_settings.view_transform='Standard'; s.render.use_persistent_data=True; s.render.threads_mode='AUTO'
    s.world=bpy.data.worlds.new('w'); s.world.use_nodes=True
    return s
def world(col,strength):
    b=bpy.context.scene.world.node_tree.nodes['Background']; b.inputs[0].default_value=lin(col); b.inputs[1].default_value=strength
def stroke(name,m,depth=.3,bevel=.012,hole=.047,step=.19):
    c=bpy.data.curves.new(name,'CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=depth/2-bevel; c.bevel_depth=bevel; c.bevel_resolution=3; c.resolution_u=12; c.offset=-bevel
    sp=c.splines.new('POLY'); pts=[P(p) for p in S[name]]; sp.points.add(len(pts)-1)
    for i,p in enumerate(pts): sp.points[i].co=(p[0],p[1],0,1)
    sp.use_cyclic_u=True; holes=[]
    for a,b in H[name]:
        a,b=Vector(P(a)),Vector(P(b)); L=(b-a).length; n=max(1,int(L/step)); 
        for i in range(n+1):
            q=a.lerp(b,i/n); holes.append(q)
            s2=c.splines.new('POLY'); K=28; s2.points.add(K-1)
            for k in range(K):
                t=-2*math.pi*k/K; s2.points[k].co=(q.x+hole*math.cos(t),q.y+hole*math.sin(t),0,1)
            s2.use_cyclic_u=True
    o=bpy.data.objects.new(name,c); bpy.context.collection.objects.link(o); o.data.materials.append(m)
    o.rotation_euler=(math.pi/2,0,0); return o,holes
def cyl(r,d,loc,rot,m,bevel=0,verts=64):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d,location=loc,rotation=rot,vertices=verts); o=bpy.context.object; o.data.materials.append(m)
    if bevel:
        b=o.modifiers.new('b','BEVEL'); b.width=bevel; b.segments=4; b.limit_method='ANGLE'
    for p in o.data.polygons: p.use_smooth=True
    o.data.shade_smooth() if hasattr(o.data,'shade_smooth') else None
    e=o.modifiers.new('e','EDGE_SPLIT'); e.split_angle=math.radians(35)
    return o
def pin(loc,steel,amber,black):
    e=bpy.data.objects.new('pin',None); bpy.context.collection.objects.link(e)
    # axis along -y (towards camera); origin at the face of the upright
    parts=[cyl(.043,.62,(0,.16,0),(math.pi/2,0,0),steel,.008),cyl(.082,.05,(0,-.045,0),(math.pi/2,0,0),black,.01),cyl(.105,.26,(0,-.2,0),(math.pi/2,0,0),amber,.035)]
    for p in parts: p.parent=e
    e.location=loc; return e
def light_area(loc,target,size,energy,col='#ffffff',sy=None):
    d=bpy.data.lights.new('a','AREA'); d.energy=energy; d.size=size; d.color=lin(col)[:3]
    if sy: d.shape='RECTANGLE'; d.size_y=sy
    o=bpy.data.objects.new('a',d); o.location=loc; bpy.context.collection.objects.link(o)
    o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def sun(dirv,energy,angle,col='#ffffff'):
    d=bpy.data.lights.new('s','SUN'); d.energy=energy; d.angle=math.radians(angle); d.color=lin(col)[:3]
    o=bpy.data.objects.new('s',d); bpy.context.collection.objects.link(o); o.rotation_euler=Vector(dirv).to_track_quat('-Z','Y').to_euler(); return o
def cam(loc,target,lens,shift=(0,0),dof=None,f=4):
    d=bpy.data.cameras.new('c'); d.lens=lens; d.shift_x,d.shift_y=shift; o=bpy.data.objects.new('c',d); o.location=loc; bpy.context.collection.objects.link(o)
    o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.camera=o
    if dof: d.dof.use_dof=True; d.dof.focus_distance=dof; d.dof.aperture_fstop=f
    return o
def wall(m,y=.0,size=120):
    bpy.ops.mesh.primitive_plane_add(size=size,location=(0,y,0),rotation=(math.pi/2,0,0)); o=bpy.context.object; o.data.materials.append(m); return o
