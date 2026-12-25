"""Shot 1, vinyl-toy look: Musk shakes hands with himself, and both pull away ("too slow")."""
from lib import *
reset(); N = 108
world('#cfe0f5', .55)
# set: two halves, one room
for x, wall, fl in ((-1, '#e8473f', '#f2b49c'), (1, '#2b4fa8', '#a9bfe8')):
    box((5, 6, .1), mat(fl, .35), loc=(x*2.5, .5, -.05), bev=0); box((5, .1, 4.4), mat(wall, .7), loc=(x*2.5, 2.2, 2.2), bev=0)
    box((5, .06, .16), mat('#fff4e2'), loc=(x*2.5, 2.13, .08))
box((.1, .12, 4.4), mat('#fff4e2'), loc=(0, 2.15, 2.2))
c = car(mat('#d5201f', .18)); c.location = (-2.15, 1.35, .22); c.rotation_euler = (0, 0, .5); lathe([(0, 0), (1.15, 0), (1.15, .2), (1.1, .22), (0, .22)], mat('#fff4e2'), loc=(-2.15, 1.35, 0))
r = rocket(mat('#f6f7f9', .25)); r.location = (2.2, 1.4, .22); lathe([(0, 0), (.75, 0), (.75, .2), (.7, .22), (0, .22)], mat('#fff4e2'), loc=(2.2, 1.4, 0))
text('TESLA', .42, mat('#fff4e2'), loc=(-2.2, 2.12, 2.75), ext=.03); text('SPACEX', .42, mat('#fff4e2'), loc=(2.2, 2.12, 2.75), ext=.03)
A = Char(badge=('TESLA', '#d5201f')); B = Char(coat='#f1f3f6', shirt='#2b4fa8', hand='#f1f3f6', limb='#dfe4ea', stripe='#2b4fa8', badge=('SPACEX', '#2b4fa8'))
area((-3, -4, 5), (0, 0, 1), 420, 2.5, '#fff0dc'); area((4, -3.5, 3), (0, 0, 1), 170, 3, '#d8e6ff'); area((0, 1.9, 4.4), (0, 0, 1), 160, 2)
cam = camera(50, 2.8)
for f in range(N):
    t = f/FPS
    for ch, s in ((A, -1), (B, 1)):
        yaw = -s*math.radians(58); X = s*.92
        M = (Matrix.Translation((X, 0, 0)) @ Matrix.Rotation(yaw, 4, 'Z')).inverted()
        W = lambda x, y, z: tuple(M @ Vector((s*x, y, z)))
        rest = (s*.36, -.05, .42); back_ = (s*.33, .1, .52); meet = W(.25, -.16, .78); near = W(.19, -.16, .78)
        temple = (s*.5, -.08, 1.72); nape = (s*.47, .2, 1.66); hip = (s*.33, -.06, .6)
        h = kf(t, (0, rest), (.45, rest), (.65, back_), (1.15, meet), (1.4, near), (1.62, temple), (1.95, nape), (2.2, temple), (2.55, nape), (2.75, nape), (3.05, hip))
        off = (-s*.36, -.03, .42+.01*math.sin(t*2.5))
        up = ss(t, 1.4, 1.6)-ss(t, 2.75, 3.0); el = tuple(Vector((s*.55, .0, 1.05))*up+(Vector((s*.34, -.12, .6)))*(1-up)) if t > 1.4 else None
        cam_y = ss(t, 2.75, 2.95)  # both heads turn to us
        surprise = ss(t, 2.5, 2.62)-ss(t, 3.35, 3.55)
        kw = dict(hR=h, elR=el, hL=off) if s < 0 else dict(hL=h, elL=el, hR=off)
        lean = .05-.0*t+kf(t, (.45, 0.), (.65, -.05), (1.15, .13), (1.4, .13), (1.62, -.1), (2.6, -.06), (2.9, 0.))
        ch.pose(f, x=X, yaw=yaw, bob=.008*math.sin(t*5+s), lean=lean, sq=.03*ss(t, .5, .65)-.03*ss(t, .7, .9),
            hy=s*(math.radians(52)*cam_y-.12*(ss(t, 1.5, 1.7)-cam_y)), hr=s*.13*(ss(t, 1.55, 1.8)-ss(t, 2.6, 2.8)), hp=-.1*(ss(t, 1.5, 1.7)-ss(t, 2.6, 2.8)),
            look=(-s*.25*(1-cam_y)-s*.9*(ss(t, 2.5, 2.58)-cam_y), .25*(ss(t, .8, 1.)-ss(t, 1.4, 1.5))),
            lid=max(kf(t, (0, .42), (1.4, .42), (1.6, .72), (2.45, .72), (2.6, .0), (3.4, .0), (3.6, .45)), blink(t, .35, 3.05)),
            brow=((.35, .35) if surprise > .5 else (0, 0)) if 0 else (surprise*.7+.5*ss(t, 3.5, 3.7)*(s < 0), surprise*.7+.5*ss(t, 3.5, 3.7)*(s > 0)), browt=(.2, .2),
            smile=kf(t, (0, .6), (1.4, .6), (1.7, 1.), (2.5, 1.), (2.65, -.2), (3.5, -.2), (3.7, -.5)), skew=.5*(1-surprise), **kw)
    k = ss(t, .1, 2.4); k2 = ss(t, 2.7, 4.4)
    aim(cam, f, (.5-.5*k, -5.5+.5*k+.45*k2, 1.45), (0, 0, 1.1+.08*k2))
run(N)
