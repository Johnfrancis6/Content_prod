"""008 S10, the shareholders' vote in 3D (D-136): from Tesla's ballot box, down over the empty seats, up to the whole house. Starts and ends on the 2D framing
(100 px = 1 unit at the stage, x 960, stage floor y 800). argv: outdir width samples [frames]."""
import lib, math
from lib import *
reset(toon=True); N = 86; world('#ffffff', .62); INK = mat('#17130f')
def B(d, c, loc, p=None, w=.045, bev=.03): b = box(d, mat(c), p, loc, bev); outline(b, w); return b
box((60, .4, 26), mat('#4a5684'), loc=(0, 6.2, 9), bev=0)
for i in range(-13, 14): box((.28, .5, 26), mat('#3c4569'), loc=(i*1.35, 6.05, 9), bev=0)
for x in (-13.6, 13.6): B((8, .6, 26), '#2f3f78', (x, 3.2, 9))
B((60, 7.4, 1.5), '#b9824d', (0, 2.6, -.75)); box((60, 40, .2), mat('#3a2428'), loc=(0, -21, -1.75), bev=0)
v = lathe([(0, .02), (3.4, .02), (3.4, 0)], mat('#cda06b'), None, (0, 2.0, 0)); v.scale = (1.7, .55, 1)
def ballot(x, name, col, k, top, tc):
    p = empty(name, None, (x, 1.6, .1)); B((2.08, 1.5, 2.5), '#e3e5ea', (0, 0, 1.25), p, .05); box((2.11, 1.53, 2.5*k), mat(col), p, (0, 0, 1.25*k), 0)
    for i in range(9): box((.7+.5*(i*37 % 10)/10, .02, .03), mat('#6d7180'), p, (-.55+.06*(i % 3), -.79, .25+.25*i), 0)
    B((2.5, 1.9, .34), '#6b4a35', (0, 0, 2.67), p, .05); box((1.0, .1, .06), INK, p, (0, -.96, 2.7), 0)
    B((1.95, .12, .56), '#fffdf6', (0, -2.78, -.5), p); text(name, .38, mat('#17171a'), p, (0, -2.86, -.5))
    B((len(top)*.2+.4, .1, .5), '#fffdf6', (0, -.4, 3.12), p); text(top, .32, mat(tc), p, (0, -.47, 3.12)); return p
ballot(-2.0, 'SPACEX', '#6f9bd8', .82, 'VOTES > 80%', '#1d4f91'); T = ballot(2.1, 'TESLA', '#e2685e', .2, '= 1/5'.replace('=', '\u2248'), '#d8362f')
for i in range(7): box((.26, .04, .08), INK, T, (-1.45+i*.48, -.86, 1.25), 0)
B((3.1, .1, .54), '#fffdf6', (3.2, -.86, 1.25), T); text('half of ALL shares', .3, mat('#17171a'), T, (3.2, -.93, 1.25))
for x in (-6.6, 6.8): plant((x, 2.6, 0), None, 2.6)
M = Char(coat='#1b1b1f', shirt='#ffffff', badge=('MUSK', '#d5281f')); M.root.scale = (2.2,)*3
for o in list(M.root.children_recursive):
    if o.type == 'MESH' and max(o.dimensions) > .09 and min(o.dimensions) > .03 and o.parent.name[:3] not in ('eye', 'lid', 'pp.', 'bad'): outline(o, .017)
# one seat, baked with its outline, then instanced
def bake(o): e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = bpy.data.meshes.new_from_object(e); bpy.data.objects.remove(o); return me
bpy.context.view_layer.update(); Rm = '#8c2f3d'; P = [((.46, .1, .5), (0, -.1, .55), Rm), ((.46, .42, .13), (0, .1, .36), '#a33a4a'), ((.4, .36, .3), (0, .1, .15), '#5a1f2a')]
parts = [(bake(B(d, c, l, None, .02, .05 if i == 0 else .02))) for i, (d, l, c) in enumerate(P)]
D = 32.; ys = [-D+30*.5/(.5+.13*r) for r in range(8)]
for r, y in enumerate(ys):
    for i in range(30):
        for me, (d, l, c) in zip(parts, P): link(bpy.data.objects.new('seat', me)).location = ((i-14.5)*.7+(r % 2)*.35+l[0], y+l[1], -1.65+l[2])
sun((.8, -.35, .4), 1.6); cam = camera(60)
for f in range(N):
    t = f/FPS; M.pose(f, x=-4.95, y=1.4, yaw=.25, look=(.7, -.1), lid=.1+.8*blink(t, 1.6), brow=(.8, .8), browt=(-.7, -.7), smile=-.4, bob=.01*math.sin(t*2))
    p = kf(t, (0, (2.0, -18.0, 2.5)), (1.35, (4.6, -19.5, -.35)), (2.1, (2.2, -25, .5)), (3.45, (0, -32., 3.3))); q = kf(t, (0, (2.0, 0, 1.45)), (1.35, (.6, 0, .7)), (3.45, (0, 0, 0)))
    aim(cam, f, p, q)
run(N, blur=False)
