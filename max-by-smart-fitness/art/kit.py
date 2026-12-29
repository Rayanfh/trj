import sys,time,random; sys.path.insert(0,'.')
from rig import *
import bmesh
def studio(w,h,spp,ground='#2f302e',env=.25):
    s=reset(w,h,spp); world('#ffffff',env)
    # seamless backdrop
    m=mat('bg',ground,.92,0,.03,50); prof=[(-30,0)]+[(5+3*math.sin(a*math.pi/36),3-3*math.cos(a*math.pi/36)) for a in range(0,19)]+[(8,40)]
    vs=[(x,y,z) for y,z in prof for x in (-40,40)]; fs=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(prof)-1)]
    me=bpy.data.meshes.new('bg'); me.from_pydata(vs,[],fs); o=bpy.data.objects.new('bg',me); bpy.context.collection.objects.link(o); me.materials.append(m)
    for p in me.polygons: p.use_smooth=True
    return s
def lathe(name,prof,m,loc=(0,0,0),rot=(0,0,0),seg=96):
    vs=[];fs=[];n=len(prof)
    for k in range(seg):
        a=2*math.pi*k/seg; vs+=[(r*math.cos(a),r*math.sin(a),z) for r,z in prof]
    for k in range(seg):
        for i in range(n-1): fs.append((k*n+i,((k+1)%seg)*n+i,((k+1)%seg)*n+i+1,k*n+i+1))
    me=bpy.data.meshes.new(name); me.from_pydata(vs,[],fs); me.validate(); o=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(o); me.materials.append(m); o.location=loc; o.rotation_euler=rot
    for p in me.polygons:p.use_smooth=True
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bm.to_mesh(me); bm.free()
    e=o.modifiers.new('e','EDGE_SPLIT'); e.split_angle=math.radians(40); return o
def tube(pts,r,m,cyc=False,res=8):
    c=bpy.data.curves.new('t','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=res; c.resolution_u=16; c.use_fill_caps=True
    sp=c.splines.new('BEZIER'); sp.bezier_points.add(len(pts)-1)
    for p,b in zip(pts,sp.bezier_points): b.co=p; b.handle_left_type=b.handle_right_type='AUTO'
    sp.use_cyclic_u=cyc; o=bpy.data.objects.new('t',c); bpy.context.collection.objects.link(o); c.materials.append(m); return o
def rounded(r,z0,z1,b,n=6,inner=0):
    p=[(inner,z0)]; p+=[(r-b+b*math.sin(a*math.pi/2/n),z0+b-b*math.cos(a*math.pi/2/n)) for a in range(n+1)]; p+=[(r-b+b*math.cos(a*math.pi/2/n),z1-b+b*math.sin(a*math.pi/2/n)) for a in range(n+1)]; p+=[(inner,z1)]; return p
def lights(k=1):
    light_area((-5,-4,7),(0,0,.8),3.5,620*k); light_area((6,-1,3),(0,0,1),2.5,170*k,'#ffe2c8'); light_area((0,4.5,6),(0,0,1.4),4,260*k)
COP='#d08f60'
def strength(w,h,spp):
    s=studio(w,h,spp); lights()
    iron=mat('iron','#1b1b1a',.55,.2,.35,45); cop=mat('cop',COP,.2,1,.02,300); st=mat('st','#cfcfcf',.22,1); rub=mat('rub','#191918',.6,0,.1,200)
    # kettlebell
    prof=[(0,0),(.40,0),(.43,.02),(.425,.05)]+[(.86*math.cos(a),.80+.86*math.sin(a)*1.0) for a in [math.radians(-62+ i*6.4) for i in range(24)]]+[(0,1.64)]
    k=lathe('kb',prof,iron)
    tube([(-.44,0,1.36),(-.55,0,1.8),(-.4,0,2.16),(0,0,2.26),(.4,0,2.16),(.55,0,1.8),(.44,0,1.36)],.125,cop)
    # leaning plates
    for i,(x,r,mm) in enumerate([(1.75,1.35,rub),(1.98,1.12,cop)]):
        pr=[(.17,-.1),(.3,-.1),(.32,-.06),(r*.72,-.05),(r*.76,-.12),(r-.03,-.12),(r,-.09),(r,.09),(r-.03,.12),(r*.76,.12),(r*.72,.05),(.32,.06),(.3,.1),(.17,.1),(.17,-.1)]
        lathe('pl',pr,mm,(x-.15+i*.12,1.35-i*.42,r*math.cos(math.radians(14))+.02),(math.radians(76),0,math.radians(-8)))
    cam((-1.6,-8.2,1.75),(.72,0,1.18),62,dof=8.3,f=3.2); return s
def combat(w,h,spp):
    s=studio(w,h,spp); lights()
    lea=mat('lea','#1e1e1d',.42,0,.25,30,coat=.25); cop=mat('cop','#b87446',.45,0,.2,40,coat=.3); st=mat('st','#cfcfcf',.2,1)
    e=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(e); L=[]
    L.append(lathe('bag',rounded(.72,0,3.3,.12),lea)); L.append(lathe('band',rounded(.735,2.45,2.9,.02,inner=.6),cop)); L.append(lathe('band',rounded(.735,.35,.5,.02,inner=.6),cop))
    for k in range(4):
        a=math.pi/4+k*math.pi/2; p0=Vector((.62*math.cos(a),.62*math.sin(a),3.3)); p1=Vector((0,0,5.0)); n=17
        for i in range(n):
            q=p0.lerp(p1,(i+.5)/n); bpy.ops.mesh.primitive_torus_add(major_radius=.062,minor_radius=.016,major_segments=20,minor_segments=8); o=bpy.context.object; o.data.materials.append(st)
            o.scale=(1,.62,1); d=(p1-p0).normalized(); o.rotation_mode='QUATERNION'
            from mathutils import Quaternion
            o.rotation_quaternion=d.to_track_quat('X','Z')@Quaternion((1,0,0),math.pi/2*(i%2)); o.location=q
            for p in o.data.polygons:p.use_smooth=True
            L.append(o)
    for o in L: o.parent=e
    e.location=(-.75,0,.55); piv=Vector((-.75,0,7)); ang=math.radians(-11)
    e.rotation_euler=(0,ang,0); off=Vector((0,0,-6.45)); off.rotate(e.rotation_euler); e.location=piv+off
    cam((-.6,-9.6,1.5),(.1,0,2.3),50,dof=9.6,f=3.5); return s
def cardio(w,h,spp):
    s=studio(w,h,spp); lights()
    rope=mat('rope','#e9e6e1',.4,0,0); cop=mat('cop',COP,.22,1,.02,300); bk=mat('bk','#1c1c1b',.5,0,.15,150); st=mat('st','#d5d5d5',.2,1)
    # rope caught mid-turn
    pts=[]; n=64
    for i in range(n+1):
        t=i/n; a=math.pi*(1.18-1.36*t); pts.append((-.05+1.75*math.cos(a)+.10*math.sin(7*t),-.55*math.sin(t*math.pi)+.1*math.sin(5*t),1.75+1.75*math.sin(a)))
    tube(pts,.034,rope)
    for end,nxt in ((pts[0],pts[2]),(pts[-1],pts[-3])):
        a=Vector(end); d=(a-Vector(nxt)).normalized(); q=d.to_track_quat('Z','Y').to_euler()
        lathe('h',[(0,0),(.05,0),(.07,.03),(.085,.1),(.08,.55),(.1,.95),(.1,1.02),(.085,1.05),(0,1.05)],bk,a,q); lathe('r',rounded(.092,.12,.2,.01,inner=.05),cop,a,q); lathe('r',rounded(.105,.84,.9,.01,inner=.05),cop,a,q)
    cam((-1.1,-9,1.5),(-.03,0,1.72),60,dof=9.2,f=4); return s
def balance(w,h,spp):
    s=studio(w,h,spp); lights()
    mm=mat('mat','#c98f66',.85,0,.25,90); ball=mat('ball','#232322',.38,0,.05,200,coat=.2); band=mat('b','#111110',.7)
    c=bpy.data.curves.new('sp','CURVE'); c.dimensions='2D'; c.fill_mode='NONE' if 'NONE' in [i.identifier for i in c.bl_rna.properties['fill_mode'].enum_items] else 'BOTH'; 
    sp=c.splines.new('POLY'); N=600; sp.points.add(N-1); r0=.09; pitch=.078
    P2=[]
    for i in range(N):
        a=i/N*2*math.pi*6.2; r=r0+pitch*a/(2*math.pi); P2.append((r*math.cos(a),r*math.sin(a)))
    for p,q in zip(sp.points,P2): p.co=(q[0],q[1],0,1)
    c.extrude=1.15; o=bpy.data.objects.new('mat',c); bpy.context.collection.objects.link(o); c.materials.append(mm); so=o.modifiers.new('s','SOLIDIFY'); so.thickness=.058; so.offset=0
    R=r0+pitch*6.2; o.rotation_euler=(math.pi/2,0,math.radians(62)); o.location=(-.75,-.75,R+.02)
    # swiss ball with ribs
    prof=[]; R2=1.42
    for i in range(361):
        a=math.radians(-90+i*.5); rr=R2+(.010*math.cos(a*46) if abs(math.degrees(a))<70 else 0); prof.append((max(0,rr*math.cos(a)),rr*math.sin(a)))
    lathe('ball',prof,ball,(.95,.9,R2),(math.radians(70),math.radians(18),0),128)
    cam((-1.3,-8.6,2.1),(.24,0,1.2),56,dof=8.6,f=3.2); return s
def aqua(w,h,spp):
    s=reset(w,h,spp); world('#cfe9ef',.55); s.cycles.max_bounces=10; s.cycles.transmission_bounces=8; s.cycles.caustics_refractive=False
    # pool floor: small mosaic tiles + painted light net
    m=bpy.data.materials.new('floor'); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; b=n['Principled BSDF']
    tc=n.new('ShaderNodeTexCoord'); br=n.new('ShaderNodeTexBrick'); br.offset=0; br.inputs['Scale'].default_value=1; br.inputs['Brick Width'].default_value=.34; br.inputs['Row Height'].default_value=.34; br.inputs['Mortar Size'].default_value=.012
    br.inputs['Color1'].default_value=lin('#1d6f7d'); br.inputs['Color2'].default_value=lin('#2f8896'); br.inputs['Mortar'].default_value=lin('#8fc4c9'); br.inputs['Bias'].default_value=-.2; l.new(tc.outputs['Object'],br.inputs['Vector']); l.new(br.outputs['Color'],b.inputs['Base Color'])
    no=n.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=.55; no.inputs['Detail'].default_value=2; mx=n.new('ShaderNodeVectorMath'); mx.operation='MULTIPLY_ADD'; mx.inputs[1].default_value=(1.5,1.5,0); l.new(tc.outputs['Object'],no.inputs['Vector']); l.new(no.outputs['Color'],mx.inputs[0]); l.new(tc.outputs['Object'],mx.inputs[2])
    em=None
    for sc,g in ((.62,1.0),(1.05,.55)):
        v=n.new('ShaderNodeTexVoronoi'); v.feature='SMOOTH_F1'; v.inputs['Scale'].default_value=sc; v.inputs['Smoothness'].default_value=.35
        v2=n.new('ShaderNodeTexVoronoi'); v2.feature='F1'; v2.inputs['Scale'].default_value=sc
        l.new(mx.outputs[0],v.inputs['Vector']); l.new(mx.outputs[0],v2.inputs['Vector'])
        d=n.new('ShaderNodeMath'); d.operation='SUBTRACT'; l.new(v2.outputs['Distance'],d.inputs[0]); l.new(v.outputs['Distance'],d.inputs[1])
        p=n.new('ShaderNodeMath'); p.operation='MULTIPLY'; p.inputs[1].default_value=5.5*g; p.use_clamp=True; l.new(d.outputs[0],p.inputs[0])
        q=n.new('ShaderNodeMath'); q.operation='POWER'; q.inputs[1].default_value=1.7; l.new(p.outputs[0],q.inputs[0])
        if em is None: em=q
        else:
            ad=n.new('ShaderNodeMath'); ad.operation='ADD'; l.new(em.outputs[0],ad.inputs[0]); l.new(q.outputs[0],ad.inputs[1]); em=ad
    b.inputs['Emission Color'].default_value=lin('#bfeef0'); k=n.new('ShaderNodeMath'); k.operation='MULTIPLY'; k.inputs[1].default_value=1.25; l.new(em.outputs[0],k.inputs[0]); l.new(k.outputs[0],b.inputs['Emission Strength'])
    bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,-2.4)); bpy.context.object.data.materials.append(m)
    wm=bpy.data.materials.new('water'); wm.use_nodes=True; n=wm.node_tree.nodes; l=wm.node_tree.links; out=n['Material Output']
    gl=n.new('ShaderNodeBsdfGlass'); gl.inputs['IOR'].default_value=1.33; gl.inputs['Roughness'].default_value=0; gl.inputs['Color'].default_value=(.86,.97,.98,1); tr=n.new('ShaderNodeBsdfTransparent'); tr.inputs[0].default_value=(.8,.95,.96,1); lp=n.new('ShaderNodeLightPath'); ms=n.new('ShaderNodeMixShader')
    l.new(lp.outputs['Is Shadow Ray'],ms.inputs[0]); l.new(gl.outputs[0],ms.inputs[1]); l.new(tr.outputs[0],ms.inputs[2]); l.new(ms.outputs[0],out.inputs['Surface'])
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=500,y_subdivisions=500,size=34); wo=bpy.context.object; wo.data.materials.append(wm)
    from mathutils import noise
    D=[((-3.3,.75),.55),((-1.05,-1.05),-.35)]
    for v in wo.data.vertices:
        x,y=v.co.x,v.co.y; z=.13*noise.noise(Vector((x*.55,y*.55,1.7)))+.05*noise.noise(Vector((x*1.5+3,y*1.5,4.1)))+.014*noise.noise(Vector((x*4,y*4,9)))
        for (cx,cy),_ in D:
            r=math.hypot(x-cx,y-cy); z+=.028*math.sin(r*5.2-1)*math.exp(-r*.55)
        v.co.z=z
    for p in wo.data.polygons:p.use_smooth=True
    foamc=mat('fc','#d29468',.8,0,.5,55); foamd=mat('fd','#2a2b29',.8,0,.5,55); bar=mat('bar','#efece7',.35)
    for i,((cx,cy),rot) in enumerate(D):
        e=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(e); A,Bm=((foamc,foamd),(foamd,foamc))[i]; L=[lathe('b',rounded(.115,-.7,.7,.03),bar)]
        for sgn in (-1,1):
            for j,(mm,r) in enumerate(((A,.62),(Bm,.62),(A,.62))):
                z0=.52+j*.235; L.append(lathe('f',rounded(r,min(sgn*z0,sgn*(z0+.225)),max(sgn*z0,sgn*(z0+.225)),.045),mm))
        for o in L:o.parent=e
        e.rotation_euler=(math.radians(90),math.radians(6 if i else -5),rot+math.pi/2*0+1.1*(1 if i else -.4)); e.location=(cx,cy,.17)
    sun((.45,.5,-.8),3.4,1,'#fff7ea'); cam((0,-5.0,10.6),(0,.05,0),44); return s
def cut(w,h,spp,pitch,width,center):
    s=reset(w,h,spp); world('#ffffff',.55); s.render.film_transparent=True
    d=bpy.data.cameras.new('c'); d.type='ORTHO'; d.ortho_scale=width; o=bpy.data.objects.new('c',d); bpy.context.collection.objects.link(o); s.camera=o
    a=math.radians(pitch); o.location=(center[0],center[1]-12*math.cos(a),center[2]+12*math.sin(a)); o.rotation_euler=(math.pi/2-a,0,0)
    light_area((-4,-6,6),(0,0,0),3,420); light_area((5,-5,2),(0,0,0),3,130,'#ffe2c8'); light_area((0,1,7),(0,0,0),5,300); return s
def plate(w,h,spp):
    s=cut(w,h,spp,9,7,(0,0,0)); m=mat('p','#262625',.42,.15,.22,70); st=mat('st','#cfcfcf',.2,1); dk=mat('dk','#0c0c0c',.9)
    bpy.ops.mesh.primitive_cube_add(size=1); o=bpy.context.object; o.scale=(6.8,1.25,.98); bpy.ops.object.transform_apply(scale=True); o.data.materials.append(m)
    b=o.modifiers.new('b','BEVEL'); b.width=.055; b.segments=5
    def cutc(r,d,loc,rot):
        c=cyl(r,d,loc,rot,m); c.modifiers.clear(); c.hide_render=True; c.display_type='WIRE'; q=o.modifiers.new('x','BOOLEAN'); q.object=c; q.operation='DIFFERENCE'; q.solver='EXACT'
    cutc(.15,1.0,(0,-.62,0),(math.pi/2,0,0))
    for x in (-2.55,2.55): cutc(.16,3,(x,.12,0),(0,0,0))
    cutc(.2,3,(0,.12,0),(0,0,0))
    # copper bush round the pin hole
    lathe('ring',[(.155,-.02),(.235,-.02),(.25,-.005),(.25,.03),(.155,.03),(.155,-.02)],mat('cop',COP,.22,1),(0,-.625,0),(math.pi/2,0,0))
    return s
def pinhead(w,h,spp):
    s=cut(w,h,spp,9,1.1,(0,-.3,0)); am=mat('a','#ffb300',.3,0,coat=.7); bk=mat('b','#1b1b1a',.5)
    lathe('k',rounded(.33,0,.42,.1),am,(0,-.1,0),(math.pi/2,0,0)); lathe('c',rounded(.4,0,.1,.03),bk,(0,0,0),(math.pi/2,0,0))
    lathe('d',[(0,.425),(.13,.425),(.15,.415),(.17,.425),(.18,.42)],am,(0,-.1,0),(math.pi/2,0,0)); return s
def door(w,h,spp):
    # one steel door leaf, seen square on; the lettering is live text on the page
    s=reset(w,h,spp); world('#ffffff',.32); s.render.film_transparent=False
    W,Hh=4.0,4.0*h/w
    d=bpy.data.cameras.new('c'); d.type='ORTHO'; d.ortho_scale=max(W,Hh); o=bpy.data.objects.new('c',d); bpy.context.collection.objects.link(o); s.camera=o; o.location=(0,-10,0); o.rotation_euler=(math.pi/2,0,0)
    m=mat('door','#e0b692',.5,.12,.12,90); gap=mat('gap','#5a3a22',.8)
    wall(gap,.32)
    def slab(x0,x1,z0,z1,y=0,dep=.3,bv=.035):
        bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,y+dep/2,(z0+z1)/2)); q=bpy.context.object; q.scale=(x1-x0,dep,z1-z0); bpy.ops.object.transform_apply(scale=True); b=q.modifiers.new('b','BEVEL'); b.width=bv; b.segments=5; q.data.materials.append(m); return q
    X,Z=W/2,Hh/2
    q=slab(-X-.02,X+.02,-Z-.02,Z+.02)
    # a recessed field pressed into the sheet
    c=slab(-X+.26,X-.26,-Z+.26,Z-.26,-.1,.16,.05); c.hide_render=True; bo=q.modifiers.new('x','BOOLEAN'); bo.object=c; bo.operation='DIFFERENCE'; bo.solver='EXACT'
    for i in range(13):
        z=-Z+.6+i*(Hh-1.2)/12
        for x in (X-.13,):
            k=cyl(.052,1,(x,0,z),(math.pi/2,0,0),m); k.modifiers.clear(); k.hide_render=True; bo=q.modifiers.new('h','BOOLEAN'); bo.object=k; bo.operation='DIFFERENCE'; bo.solver='EXACT'
    light_area((-5,-5,6),(0,0,.4),2.4,560); light_area((5,-6,-2),(0,0,0),4,120,'#ffe6d0'); return s
if __name__=='__main__':
    n=sys.argv[1]; w,h,spp=map(int,sys.argv[2:5]); s=globals()[n](w,h,spp); s.render.filepath=sys.argv[5]; t=time.time(); bpy.ops.render.render(write_still=True); print('T',n,time.time()-t)
