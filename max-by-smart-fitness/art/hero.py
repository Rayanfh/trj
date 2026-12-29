import sys,time; sys.path.insert(0,'.')
from rig import *
def build(w,h,spp,mode):
    s=reset(w,h,spp); world('#ffffff',.42)
    M=dict(black=mat('black','#20201f',.46,.0,.25,500),cop=mat('cop','#c98a5c',.2,1,.02,300),steel=mat('steel','#d9d9d9',.2,1),amber=mat('amber','#ffb300',.32,0,coat=.6),rub=mat('rub','#1c1c1b',.6))
    wall(mat('wall','#dfbb9a',.9,0,.05,60),.66)
    O={}
    for k in S: O[k]=stroke(k,M['cop'] if k=='M_V' else M['black'],depth=.34)
    q=O['A_S'][1][5]; O['pin']=pin((q.x,-.17,q.y),M['steel'],M['amber'],M['rub'])
    sun((.66,.78,-.62),2.55,1.6,'#ffffff'); light_area((-8,-10,7),(0,0,0),7,205); light_area((9,-4,-3),(3,0,0),3,60,'#ffe9d6')
    # soft card for the polished copper to reflect
    light_area((-5,-3.2,4.5),(-4.6,0,.6),2.2,55,'#ffffff',.5)
    if mode=='wide': cam((-3.7,-13.9,-3.1),(-.42,0,-.72),37.5)
    elif mode=='tallA': cam((-9.6,-5.3,-1.9),(-1.95,0,-.1),24,(0,-.15))
    elif mode=='tallB':
        dx={'M':(4.62,3.3),'A':(-.12,0),'X':(-4.7,-3.3)}
        for k in S:
            o=O[k][0]; o.location.x+=dx[k[0]][0]+{'M':-1.0,'A':0,'X':1.0}[k[0]]; o.location.z+=dx[k[0]][1]
        O['pin'].location.x-=.12
        cam((-2.2,-15,-3.4),(0,0,-1.6),34)
    return s,O

# travel axis per stroke (x,z), start frame
DIR={'M_L':((0,-1),0),'M_R':((0,-1),3),'A_S':((.435,.9),5),'A_R':((.4,-.92),9),'X_S':((.62,.785),8),'X_R':((.6,-.8),13),'X_L':((-.585,.81),15),'M_V':((0,1),17)}
def ease(t):
    t=max(0,min(1,t)); return 1 if t>=1 else 1-2**(-9*t)*(1-t)
def animate(O,mode,F0=2,DUR=24):
    for k,((dx,dz),st) in DIR.items():
        o=O[k][0]; b=o.location.copy()
        for f in range(0,56):
            e=1-ease((f-F0-st)/DUR); d=(9.5 if mode=='wide' else 26)*e; o.location=b+Vector((dx*d,0,dz*d)); o.keyframe_insert('location',frame=f)
    p=O['pin']; b=p.location.copy()
    for f in range(0,56):
        x=(f-37)/9; e=1-ease(x) if x>0 else 1; p.location=b+Vector((0,-9*e if mode!='wide' else -14*e,0)); 
        p.keyframe_insert('location',frame=f); p.scale=(1,1,1)
if __name__=='__main__':
    mode=sys.argv[1]; w,h,spp=map(int,sys.argv[2:5]); s,O=build(w,h,spp,mode); a=sys.argv[6:] 
    t=time.time()
    if a:
        animate(O,mode); s.render.use_motion_blur=True; s.render.motion_blur_shutter=.4; s.cycles.adaptive_threshold=.08; s.cycles.max_bounces=3; s.cycles.denoising_prefilter='FAST'
        for f in range(int(a[0]),int(a[1]),int(a[2])):
            s.frame_set(f); s.render.filepath=f'{sys.argv[5]}{f:03d}.png'; bpy.ops.render.render(write_still=True)
    else:
        s.render.filepath=sys.argv[5]; bpy.ops.render.render(write_still=True)
    print('T',time.time()-t)
