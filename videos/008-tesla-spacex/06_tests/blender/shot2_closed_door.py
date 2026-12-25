"""Shot 2, one continuous camera move: the door shuts on Musk, then we fly over the wall to the two committees."""
from lib import *
reset(); N = 144
world('#dfe8f5', .6)
WALL = mat('#f2b632', .7); W2 = mat('#1f9a8f', .7); TR = mat('#fff6e6', .6)
box((4.4, 4.2, .1), mat('#c98a55', .4), loc=(-2.2, .3, -.05), bev=0)
for i in range(9): box((4.4, .015, .004), mat('#a96f40'), loc=(-2.2, -1.6+i*.47, .001), bev=0)
box((5.2, 4.2, .1), mat('#35508f', .8), loc=(2.6, .3, -.05), bev=0); box((3.9, 3.1, .02), mat('#e9eef8', .9), loc=(2.6, .3, .005), bev=.01)
H = 2.75
box((4.4, .1, H), WALL, loc=(-2.2, 2.45, H/2), bev=0); box((5.2, .1, H), W2, loc=(2.6, 2.45, H/2), bev=0); box((.1, 4.2, H), W2, loc=(5.2, .3, H/2), bev=0)
# wall with the door opening (y from -.55 to .65, 2.3 high)
D0, D1, DH = -.62, .62, 2.32
for y0, y1, z0, z1 in ((-1.8, D0, 0, H), (D1, 2.4, 0, H), (D0, D1, DH, H)):
    box((.07, y1-y0, z1-z0), WALL, loc=(-.035, (y0+y1)/2, (z0+z1)/2), bev=0); box((.07, y1-y0, z1-z0), W2, loc=(.035, (y0+y1)/2, (z0+z1)/2), bev=0)
box((.16, 4.24, .06), TR, loc=(0, .3, H+.03))
for y in (D0, D1): box((.2, .1, DH), TR, loc=(0, y, DH/2))
box((.2, D1-D0+.1, .1), TR, loc=(0, 0, DH))
hinge = empty('hinge', None, (.0, D1-.05, 0)); W = D1-D0-.1
box((.07, W, DH-.06), mat('#8c3b2a', .4), hinge, (0, -W/2, DH/2-.02)); 
for z in (.62, 1.72): box((.09, W*.72, .72 if z < 1 else .5), mat('#a64a36', .4), hinge, (0, -W/2, z), .03)
blob((.055, .055, .055), mat('#ffd34d', .2), hinge, (-.09, -W+.12, 1.05))
sg = empty('sign', hinge, (-.075, -W/2, 1.72)); box((.03, .86, .34), mat('#ffffff'), sg, bev=.01)
text('COMMITTEES', .125, mat('#c81e1e'), sg, (-.018, 0, .06), (math.pi/2, 0, -math.pi/2)); text('ONLY', .125, mat('#c81e1e'), sg, (-.018, 0, -.08), (math.pi/2, 0, -math.pi/2))
# corridor dressing
plant((-.55, 1.95, 0)); 
for i, c in enumerate(('#d5201f', '#2b4fa8')):
    x = -3.3+i*1.35; box((.95, .05, .75), mat('#4a2e1a'), loc=(x, 2.38, 1.65)); box((.83, .06, .63), mat('#fdf3da'), loc=(x, 2.375, 1.65), bev=0)
q = car(mat('#d5201f', .2)); q.location = (-3.3, 2.33, 1.43); q.scale = (.34, .1, .38)
q = rocket(mat('#8fa3c8', .3)); q.location = (-1.95, 2.33, 1.4); q.scale = (.26, .1, .26)
# meeting room
lathe([(0, .0), (.45, 0), (.45, .05), (.1, .1), (.1, .7), (0, .7)], mat('#2a2d36'), loc=(2.6, .3, 0))
tb = lathe([(0, .7), (.98, .7), (1.02, .74), (.98, .78), (0, .78)], mat('#c98a55', .25), loc=(2.6, .3, 0)); tb.scale = (1.15, .85, 1)
paper = box((.36, .48, .012), mat('#ffffff'), loc=(2.6, .2, .79), bev=.003)
for i in range(6): box((.26, .018, .004), mat('#8a93a3'), loc=(2.6, .38-i*.055, .797), bev=0)
box((.14, .02, .004), mat('#d5201f'), loc=(2.64, .02, .797), bev=0)
q = car(mat('#d5201f', .18)); q.location = (2.12, .62, .78); q.scale = (.2, .2, .2); q.rotation_euler = (0, 0, 2.4)
q = rocket(mat('#f6f7f9', .25)); q.location = (3.1, .62, .78); q.scale = (.24, .24, .24)
box((1.5, .05, .9), mat('#ffffff'), loc=(2.6, 2.38, 1.75)); 
for i, h in enumerate((.25, .4, .33, .55)): box((.18, .06, h), mat(('#d5201f', '#2b4fa8')[i % 2]), loc=(2.1+i*.33, 2.37, 1.38+h/2), bev=.01)
plant((4.75, 2.0, 0), s=1.2)
def chair(x, y, yaw, m):
    c = empty('chair', None, (x, y, 0)); c.rotation_euler = (0, 0, yaw); box((.6, .12, .85), m, c, (0, .3, .72), .06); box((.6, .55, .12), m, c, (0, .05, .36), .05); lathe([(0, 0), (.26, 0), (.05, .06), (.05, .32), (0, .32)], mat('#2a2d36'), c)
G = ['#d9d9d9', '#e2e2e2', '#c9c9c9', '#e6e6e6']; HC = ['#3b3b3b', '#8d8d8d', '#6b6b6b', '#1f1f1f']; mem = []
for i, (x, y, yaw) in enumerate(((1.15, -.15, 1.35), (1.45, 1.35, .95), (4.05, -.15, -1.35), (3.75, 1.35, -.95))):
    red = i < 2; chair(x, y, yaw, mat('#d5201f' if red else '#2b4fa8', .5))
    mem.append((Char(skin=G[i], hair=HC[i], coat='#4c4f57' if i % 2 else '#33353c', hand=G[i], tie='#d5201f' if red else '#2b4fa8', seated=True), x, y, yaw))
E_ = Char(badge=('MUSK', '#d5201f'))
area((-3.5, -3.5, 5.2), (-1.2, .2, .8), 330, 2.5, '#fff0dc'); area((3, -3, 5.6), (2.6, .3, .7), 330, 3); area((5, 1, 5), (2.6, .5, .5), 90, 2, '#d8e6ff'); area((-1.5, 1.2, 4.6), (-.6, 0, 1), 110, 2)
cam = camera(35)
X0, X1, T = -3.05, -.80, 1.30; ST = 5; hit = 1.38
def foot(t, k):
    """planted feet: alternate steps between X0 and X1; returns (world x, z, roll)."""
    L = (X1-X0)/ST; d = T/ST; x = X0
    for i in range(ST+1):
        if i % 2 != k: continue
        a, b = i*d, (i+1)*d; tgt = min(X1, X0+(i+1)*L)
        if t >= b: x = tgt; continue
        if t > a: u = ss(t, a, b); return x+(tgt-x)*u, .16*math.sin(math.pi*u), -.35*math.sin(2*math.pi*u)
        break
    return x, 0, 0
for f in range(N):
    t = f/FPS
    ang = 1.75*(1-cl((t-1.0)/(hit-1.0))**2.2); ang += .05*math.sin((t-hit)*30)*math.exp(-(t-hit)*9) if t > hit else 0
    key(hinge, f, rotation_euler=(0, 0, ang))
    walk = cl(t/T); x = X0+(X1-X0)*walk; rec = ss(t, hit, hit+.12)-ss(t, 1.9, 2.2)
    ear = ss(t, 3.0, 3.45); x += -.16*rec+.2*ear; lx = -.16*ss(t, hit, hit+.12)
    ph = walk*ST*math.pi; mv = 1-ss(t, T-.12, T)
    yaw = math.pi/2-1.15*(ss(t, 1.95, 2.15)-ss(t, 2.75, 3.05))-.55*ear
    Mi = (Matrix.Translation((x, -.05, 0)) @ Matrix.Rotation(yaw, 4, 'Z')).inverted()
    ft = []
    for k in (0, 1):
        fx, fz, r = foot(t, k); fx += lx*(1 if k else .6)+.2*ear+.12*ear*k; p = Mi @ Vector((fx, -.05+(.12 if k else -.12)*math.sin(yaw), fz)); ft.append((tuple(p), r))
    sw = .2*math.sin(ph)*mv
    hR = kf(t, (hit, (-.34, -.06, .45)), (hit+.13, (-.5, -.22, 1.12)), (1.9, (-.46, -.2, 1.0)), (2.2, (-.42, -.1, .6)), (2.8, (-.36, -.06, .45)), (3.3, (-.36, -.1, .5)))
    hL = kf(t, (hit, (.34, -.06, .45)), (hit+.13, (.5, -.22, 1.12)), (1.9, (.46, -.2, 1.0)), (2.2, (.42, -.1, .6)), (2.9, (.36, -.06, .45)), (3.4, (.34, -.3, 1.0)))
    hR = (hR[0], hR[1]+sw, hR[2]+abs(sw)*.2); hL = (hL[0], hL[1]-sw, hL[2]+abs(sw)*.2)
    E_.pose(f, x=x, y=-.05, yaw=yaw, bob=.035*abs(math.sin(ph))*mv, lean=.06*mv-.24*rec+.16*ear, sq=-.05*rec, side=.12*ear, hy=.45*ear-.85*(ss(t, 1.8, 2.05)-ss(t, 2.7, 3.0)), hr=.22*ear, hp=.02*math.sin(ph)*mv,
        look=(-.5*(ss(t, 2.0, 2.15)-ss(t, 2.7, 2.9))*0+.6*ear, 0), lid=max(kf(t, (hit-.02, .35), (hit+.05, 0), (2.1, 0), (2.35, .5), (3., .5), (3.5, .3)), blink(t, .6, 2.6, 4.6)),
        brow=(1.1*rec+.5*ear, 1.1*rec+.7*ear), browt=(.2, .2), smile=kf(t, (hit, .9), (hit+.05, 0), (2.1, -.3), (2.4, -1.1), (3.2, -.4)), mo=.8*rec, hR=hR, hL=hL, feet=ft)
    for i, (c, mx, my, yw) in enumerate(mem):
        sp = (int(t/.75) % 4) in ((0, 2, 1, 3)[i],); a = t*2+i*1.7
        talk = abs(math.sin(t*17+i))*.7 if sp else 0; g = .5+.5*math.sin(t*6.5+i) if sp else 0
        far = -1 if i < 2 else 1
        c.pose(f, x=mx, y=my, z=.02, yaw=yw, bob=.01*math.sin(a), lean=.1+.05*sp*math.sin(t*6), hy=.25*math.sin(a*.6), hp=.05*math.sin(a*1.7)+(.07*math.sin(t*9) if not sp and i % 2 else 0),
            lid=max(.3, blink(t, .7+i*.6, 3.4+i*.45, 5.2+i*.1)), look=(.4*math.sin(a*.5), 0), brow=(.6*sp, .6*sp), browt=(-.3, -.3) if i % 2 else (.3, .3), mo=talk, smile=.2-.7*(i % 2),
            hR=(-.24, -.42, .86+.22*g*(far < 0)), hL=(.24, -.42, .86+.22*g*(far > 0)))
    u = ss(t, 2.55, 4.35); u2 = ss(t, 0, 2.4)
    p = Vector((-3.95+.45*u2, -3.5+.35*u2, 1.5)).lerp(Vector((-.25, -5.6, 5.3)), u)+Vector((0, 0, .5*math.sin(math.pi*u))); g = Vector((-.75, .1, 1.12)).lerp(Vector((.95, .3, .72)), ss(t, 2.45, 4.1))
    d = t-4.35; p += Vector((.03, .16, -.13))*max(0, ss(t, 4.2, 6.2))
    aim(cam, f, p, g, lens=33+2*u, shake=.035*math.exp(-(t-hit)*9) if t >= hit else 0)
run(N)
