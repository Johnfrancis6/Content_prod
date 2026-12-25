"""Shot 3, cartoon look with black outlines: the NO DEAL stamp comes down, everything on the table jumps."""
import lib
from lib import *
reset(toon=True); N = 96
world('#ffd23f', 1)
sheet = box((40, 40, .1), mat('#f29a2e'), loc=(0, 0, -.05), bev=0)
for i in range(-6, 7): box((40, .02, .004), mat('#d97f1c'), loc=(0, i*.62, .002), bev=0)
pap = empty('pap'); P = box((1.7, 2.1, .04), mat('#fffdf5'), pap, (0, 0, .03), .01)
text('MERGER', .24, mat('#1b1b1b'), pap, (0, .82, .056), (0, 0, 0)); 
for i in range(5): box((1.3-.18*(i % 2), .035, .006), mat('#b9b3a6'), pap, (-.06*(i % 2), .56-i*.13, .054), 0)
for x, n in ((-.42, 'TESLA'), (.42, 'SPACEX')): box((.6, .02, .006), mat('#1b1b1b'), pap, (x, -.72, .054), 0); text(n, .11, mat('#1b1b1b'), pap, (x, -.85, .056), (0, 0, 0))
no = empty('no', pap, (0, .02, .06)); no.rotation_euler = (0, 0, .2); R = mat('#d5131f')
text('NO DEAL', .37, R, no, rot=(0, 0, 0), ext=.006)
for x, y, w, h in ((0, .27, 1.62, .045), (0, -.27, 1.62, .045), (-.8, 0, .045, .58), (.8, 0, .045, .58)): box((w, h, .012), R, no, (x, y, 0), 0)
c0 = empty('c0'); c = car(mat('#e0231f'), c0); c.rotation_euler = (0, 0, math.pi-.55); c.scale = (.72,)*3
r0 = empty('r0'); r = rocket(mat('#f4f6fa'), r0); r.scale = (.78,)*3; r.rotation_euler = (0, 0, -.2)
st = empty('st'); box((1.9, .9, .16), mat('#d5131f'), st, (0, 0, .08), .03); box((1.96, .96, .22), mat('#8a4b25'), st, (0, 0, .27), .05)
lathe([(0, .36), (.3, .36), (.2, .5), (.14, .72), (.16, .95), (.27, 1.08), (.3, 1.22), (.22, 1.38), (0, 1.43)], mat('#b5642f'), st)
lathe([(.32, .37), (.36, .4), (.36, .44), (.32, .47), (.0, .47)], mat('#ffd34d'), st)
pen = empty('pen'); b = lathe([(0, 0), (.05, .14), (.05, .95), (.055, .95), (.055, 1.05), (0, 1.07)], mat('#2f6fe0'), pen); b.rotation_euler = (math.pi/2, 0, 0)
puff = [blob((.21, .21, .2), mat('#fff3c9')) for _ in range(12)]
for o in list(bpy.context.scene.objects):
    if o.type == 'MESH' and o not in (sheet,) and max(o.dimensions) > .06 and min(o.dimensions) > .013: outline(o, .022/max(.5, o.matrix_world.to_scale()[0]))
sun((.6, -.35, .5), 2.4)
cam = camera(38); hit = 1.0
def hop(t, a, h, d):
    """two decreasing bounces"""
    u = (t-a)/d
    if u < 0: return 0
    if u < 1: return h*4*u*(1-u)
    u = (u-1)/.55
    return h*.25*4*u*(1-u) if u < 1 else 0
for f in range(N):
    t = f/FPS
    z = kf(t, (0, 2.0), (.55, 2.0), (.86, 2.75)) if t < .86 else (2.75-2.69*((t-.86)/(hit-.86))**2 if t < hit else .06+3.6*max(0, ss(t, 1.55, 2.15)))
    sq = .28*math.exp(-(t-hit)*14)*math.cos((t-hit)*38) if t >= hit else -.12*ss(t, .86, hit)
    key(st, f, location=(0, .02+1.2*ss(t, 1.7, 2.3), z), scale=(1+sq*.5, 1+sq*.5, 1-sq), rotation_euler=(-.25*ss(t, 0, .8)*(t < .86)-.25*(1-ss(t, .86, .97))*(t >= .86)-.5*ss(t, 1.6, 2.1), 0, .2))
    key(no, f, scale=(1, 1, 1) if t >= hit else (.001,)*3)
    key(pap, f, location=(0, 0, hop(t, 1.62, .10, .3)), rotation_euler=(.05*(hop(t, 1.62, 1, .3)), 0, 0))
    h = hop(t, hit, .75, .55); key(c0, f, location=(-1.75-.12*ss(t, hit, 1.6), .15, h), rotation_euler=(.0, -.32*math.sin(math.pi*cl((t-hit)/.55)), .25*ss(t, hit, 1.55)))
    wob = math.exp(-(t-1.6)*2.2)*math.sin((t-1.6)*13)*.17 if t > 1.6 else 0
    h = hop(t, hit+.03, .95, .62); key(r0, f, location=(1.75+.1*ss(t, hit, 1.6), .2, h), rotation_euler=(0, wob+.22*math.sin(math.pi*cl((t-hit)/.62)), .6*ss(t, hit, 1.65)))
    key(pen, f, location=(.75+.25*ss(t, hit, 1.5), -1.15-.1*ss(t, hit, 1.5), .06+hop(t, hit, .6, .5)), rotation_euler=(0, 0, 1.1+5.6*out(t, hit, 1.9)))
    for i, o in enumerate(puff):
        a = i*2*math.pi/12+.2; u = cl((t-hit)/.55); d = .9+1.0*(1-(1-u)**3); k = (math.sin(math.pi*u**.55) if 0 < u < 1 else 0)*(.7+.5*(i % 3)/2)
        key(o, f, location=(d*1.15*math.cos(a), d*.8*math.sin(a), .1+.12*u), scale=(max(.001, k),)*3)
    k = ss(t, 1.9, 3.7); k0 = ss(t, 0, 1.); a = -.35+.12*k0+.33*k; dist = 5.6-.4*k0-.3*k; el = .42+.42*k
    aim(cam, f, (dist*math.sin(a)*math.cos(el), -dist*math.cos(a)*math.cos(el), .4+dist*math.sin(el)), (0, 0, .72-.62*k), shake=.07*math.exp(-(t-hit)*8) if t >= hit else 0)
run(N)
