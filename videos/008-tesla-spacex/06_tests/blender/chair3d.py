"""008 S03, the empty chair in 3D (D-136): the usher pulls Musk's chair back. Starts and ends on the 2D framing (100 px = 1 unit, floor y 985, x 420).
argv: outdir width samples [frames]."""
import lib, math
from lib import *
reset(toon=True); N = 80; world('#ffffff', .72); INK = mat('#17130f')
def B(d, c, loc, p=None, w=.045, bev=.03): b = box(d, mat(c), p, loc, bev); outline(b, w); return b
box((70, 40, .4), mat('#c9b79a'), loc=(0, 0, -.2), bev=0); box((70, .3, 22), mat('#7b4a2c'), loc=(0, 11, 11), bev=0)
for i in range(-5, 7): box((.05, 24, .02), mat('#b3a286'), loc=(i*3.1, -2, .01), bev=0).rotation_euler = (0, 0, -.05*i)
for i in range(-7, 9): B((2.3, .2, 8.2), '#8f5835', (i*2.9+.6, 10.8, 5.4))
B((70, .3, .5), '#a86a40', (0, 10.6, 10.4)); box((3.3, .3, 7.6), INK, loc=(-1.9, 10.6, 6.6), bev=0); box((3.0, .34, 7.3), mat('#fff3cf'), loc=(-1.9, 10.58, 6.6), bev=0)
for d, l in (((.12, .4, 7.4), (-1.9, 10.5, 6.6)), ((3.1, .4, .12), (-1.9, 10.5, 6.6)), ((3.1, .4, .12), (-1.9, 10.5, 8.6))): box(d, INK, loc=l, bev=0)
v = [(-1.5, 9, .02), (1.0, 9, .02), (6.5, -8, .02), (1.0, -8, .02)]; mesh('light', v, [(0, 1, 2, 3)], mat('#e2d2b1'))
# the exhibit on its easel
E = empty('easel', None, (5.7, 2.5, 0)); B((2.3, .16, 1.9), '#8a5a3c', (0, 0, 3.0), E); box((1.8, .2, 1.4), mat('#cfe6f3'), E, (0, -.02, 3.0), 0); box((.9, .24, .5), mat('#e4574c'), E, (-.4, -.03, 2.75), .1); box((.9, .24, .5), mat('#f0b63f'), E, (.4, -.03, 2.75), .1); blob((.26, .16, .22), mat('#f3c4a2'), E, (0, -.1, 2.9))
for x in (-.7, .7): B((.13, .13, 2.4), '#6b4a35', (x, .1, 1.1), E).rotation_euler = (0, -x*.18, 0)
C = empty('chair'); R = '#c8413a'
B((1.35, 1.25, .28), R, (.0, 0, .68), C, .05, .1); b = B((.26, 1.2, 1.75), R, (-.62, 0, 1.55), C, .05, .12); b.rotation_euler = (0, -.13, 0)
for x in (-.48, .52):
    for y in (-.45, .45): B((.13, .13, .6), '#4a4c55', (x, y, .3), C, .035, .02)
def ch(k, **a):
    c = Char(**a); c.root.scale = (k,)*3
    for o in list(c.root.children_recursive):
        if o.type == 'MESH' and max(o.dimensions) > .09 and min(o.dimensions) > .03 and o.parent.name[:3] not in ('eye', 'lid', 'pp.', 'bad'): outline(o, .017)
    return c
M = ch(3.1, coat='#1b1b1f', shirt='#ffffff', badge=('MUSK', '#d5281f')); U = ch(2.4, skin='#ffffff', hair='#17171a', coat='#6f7074', shirt='#ffffff', tie='#17171a')
for o in U.head.children:                                                # short hair, as the 2D extras
    if o.name.startswith('hair'):
        for q in o.data.vertices: q.co.z = max(q.co.z, .13+.1*(q.co.y < 0))
sun((.75, -.4, .35), 1.6); cam = camera(85); D = 85/36
for f in range(N):
    t = f/FPS; mv = ss(t, .35, 2.35); cx = -.2-2.1*mv; st = 2*math.pi*1.5*mv
    key(C, f, location=(cx, 0, .03*abs(math.sin(t*30))*(.35 < t < 2.35)), rotation_euler=(0, -.05*math.sin(math.pi*mv), 0))
    s = lambda q: (((-.12, .10*math.sin(st)*q, .05*max(0, math.cos(st))*(0 < mv < 1)), 0), ((.12, -.10*math.sin(st)*q, .05*max(0, -math.cos(st))*(0 < mv < 1)), 0))
    ux = cx-1.55; U.pose(f, x=ux, y=-.1, yaw=math.pi/2, bob=.012*math.sin(st*2), lean=.10*math.sin(math.pi*mv), look=(0, .1), lid=.3, smile=-.05, brow=(.2, .2), hR=(-.2, -.40, .82), hL=(.2, -.40, .82), feet=s(1))
    look = kf(t, (.4, (.1, 0)), (1.0, (-.9, -.35)), (2.6, (-.9, -.2)), (3.1, (-.5, 0)))
    M.pose(f, x=1.4, y=.1, yaw=-.45*ss(t, .5, 1.1)*(1-ss(t, 2.4, 3.1)), hy=-.35*ss(t, .5, 1.0)*(1-ss(t, 2.4, 3.1)), look=look, lid=.12+.3*ss(t, 2.3, 2.8)+.6*blink(t, 1.9), brow=(.7, .7), browt=(-.7, -.7), smile=-.35)
    # camera: 2D framing, down to the empty seat and round it, back
    a = ss(t, .1, 1.5)*(1-ss(t, 2.0, 3.15)); w = 12.6+(11.7-12.6)*ss(t, 1.5, 3.2); w += (9.6-w)*a; d = w*D; yaw = .68*a; el = .13-.06*a
    x = -.1-.7*ss(t, .5, 3.1); x += (cx+.75-x)*a*.8; z = 2.25-.15*ss(t, 1, 3); z += (2.0-z)*a
    aim(cam, f, (x+d*math.sin(yaw)*math.cos(el), -d*math.cos(yaw)*math.cos(el), z+d*math.sin(el)), (x, 0, z))
bpy.context.scene.render.film_transparent = False
run(N, blur=False)
