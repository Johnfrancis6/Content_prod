"""011: the three 3D passages (D-136), cartoon with black outlines, own background, 24 fps.
SHOT=block|souffle|tower  N=frames  HIT=second of the event, then argv: outdir width samples [frames]
Uses the 008 toolkit (videos/008-tesla-spacex/06_tests/blender/lib.py). bpy 5.3.1."""
import os, sys, math, random
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "008-tesla-spacex/06_tests/blender"))
from lib import *
SHOT = os.environ['SHOT']; N = int(os.environ['N']); HIT = float(os.environ.get('HIT', 1.5))
reset(toon=True); random.seed(11)
INK, W, GOLD, GREEN, DGREEN, RED, DRED, STEEL, DARK = [mat(c) for c in ('#17130f', '#f7f8fa', '#f5c84f', '#4a8f29', '#3a7320', '#e0413a', '#b02a26', '#b9c0cc', '#2a2622')]
def ol(o, w=.03): outline(o, w); return o
def rod(a, b, r, m, p=None):
    a, b = Vector(a), Vector(b); o = lathe([(0, 0), (r, 0), (r, (b-a).length), (0, (b-a).length)], m, p, tuple(a), n=16, smooth=False); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (b-a).to_track_quat('Z', 'Y'); return o
def room(floor, wall, y=4, z=0): box((60, 60, .1), mat(floor), loc=(0, 0, z-.05), bev=0); box((60, .2, 40), mat(wall), loc=(0, y, 10), bev=0)
def eyes(p, y, z, r=.2, gap=.27):
    """Two sticker eyes on a face looking to -Y; returns the pupils."""
    out = []
    for x in (-1, 1):
        e = empty('eye', p, (x*gap, y, z)); blob((r*1.13, r*.35, r*1.3), INK, e, (0, .012, 0)); blob((r, r*.38, r*1.16), W, e); q = empty('p', e); blob((r*.45, r*.14, r*.52), INK, q, (0, -r*.36, 0)); out.append((e, q))
    return out
def look(es, f, x, z, wide=1):
    for e, q in es: key(e, f, scale=(wide, 1, wide)); key(q, f, location=(x*.09, 0, z*.1))
def stove(p, green=True, s=1.0):
    r = empty('st', p); r.scale = (s, s, s); a, b = (GREEN, DGREEN) if green else (RED, DRED)
    ol(box((1.7, 1.3, 1.75), a, r, (0, 0, 1.05)), .035); ol(box((1.86, 1.42, .16), b, r, (0, 0, 1.98)), .03)
    for x in (-1, 1): box((.2, .9, .2), INK, r, (x*.6, 0, .1), 0)
    ol(box((.95, .06, .34), mat('#ff9a3c'), r, (0, -.67, .62)), .025); [ol(blob((.075, .06, .075), GOLD, r, (-.62+i*.2, -.68, 1.75), nu=16, nv=10), .015) for i in range(4)]
    return r, eyes(r, -.66, 1.22, .21, .33)
sun((.75, -.45, .5), 1.7); world('#ffffff', .75); cam = camera(60)

if SHOT == 'block':
    room('#c08a58', '#6b4a35', 7); PCB = mat('#2f8a63'); TR = mat('#8fd9b4')
    B = empty('B'); ol(box((6.4, 4.2, .22), PCB, B, (0, 0, .2)), .045)
    for i in range(7):
        for sx in (-1, 1): box((.9+.2*(i % 3), .05, .02), TR, B, (sx*(2.2-.1*(i % 3)), -1.5+i*.5, .32), 0)
    ol(box((1.9, 1.9, .3), mat('#79808c'), B, (-.7, 0, .46)), .04); box((1.2, 1.2, .04), mat('#a7afba'), B, (-.7, 0, .62), 0)
    for i in range(9): ol(box((.16, .26, .16), GOLD if i % 2 else STEEL, B, (-2.4+i*.58, -1.75, .39), .02), .012)
    pad_ = box((.86, 1.16, .04), mat('#ff8a2a'), B, (1.05, 0, .33), 0)
    K = empty('K'); lay = [ol(box((.8, 1.1, .13), GOLD if i % 2 == 0 else mat('#d79a2c'), K, (0, 0, .07+i*.15), .015), .022) for i in range(6)]
    T = empty('T', K, (0, 0, .5)); [rod((x*.5, 0, 0), (x*.12, .5, 4.4), .06, STEEL, T) for x in (-1, 1)]; [ol(rod((x*.5, 0, 0), (x*.12, .5, 4.4), .06, STEEL, T), .02) for x in (-1, 1)]
    st_ = [tube(5, mat('#ffb347'), .035, None) for _ in range(12)]; dr = [ol(blob((.07, .07, .09), mat('#ffb347'), None, nu=14, nv=10), .01) for _ in range(12)]; ps = [(1.05+random.uniform(-.34, .34), random.uniform(-.48, .48), random.uniform(.5, 1.3)) for _ in range(12)]
    smoke = [ol(blob((.3, .3, .3), W, None, nu=20, nv=12), .02) for _ in range(6)]
    for f in range(N):
        t = f/FPS; u = ss(t, HIT, HIT+1.3); h = .33+2.0*u; tw = .05*math.sin(t*9)*(1-u)
        key(K, f, location=(1.05, 0, h), rotation_euler=(.18*u, tw, .5*u+.12*math.sin(t*1.5)*u))
        for c, d, (x, y, m) in zip(st_, dr, ps):
            sn = min(h-.33, m); br = h-.33 > m; q = max(0, (h-.33-m)); setpts(c, [(x, y, .34+(sn if not br else sn*math.exp(-q*4))*k/4*(1 if not br else .8)) for k in range(5)], f); key(d, f, location=(x, y, max(.34, .34+m-q*3)) if br else (x, y, .3))
        for i, o in enumerate(smoke): v = (t*.5+i/6) % 1; k = .15+.9*v; z = k*math.sin(math.pi*v)*.6; key(o, f, location=(1.05+.25*math.sin(i*2+t), .3, .5+2.6*v), scale=(max(.001, z),)*3)
        yaw = kf(t, (0, .75), (N/FPS, -.35)); d = kf(t, (0, 7.6), (HIT, 7.4), (N/FPS, 10.4)); aim(cam, f, (.5+d*math.sin(yaw), -d*math.cos(yaw), 3.0+.7*u), (.6, 0, .7+.95*u))

if SHOT == 'souffle':
    room('#39415e', '#4c587c', 13); box((30, 3.2, .2), mat('#c9cede'), loc=(0, 0, -.1+.6), bev=0); ol(box((30, .3, .5), mat('#7d86a4'), loc=(0, -1.6, .4)), .04)
    DISH = mat('#fdfaf2'); D = empty('D', None, (0, 0, .6)); ol(lathe([(0, 0), (1.32, 0), (1.5, 1.15), (1.36, 1.15), (1.25, .3), (0, .3)], DISH, D, n=64), .04); [box((.05, .05, .95), mat('#ddd6c4'), empty('q', D), (0, 0, .57), 0) for _ in ()]
    for i in range(28): a = i*math.pi/14; o = box((.05, .06, .8), mat('#d9d2c0'), D, (1.42*math.cos(a), 1.42*math.sin(a), .58), 0); o.rotation_euler = (0, .1, a)
    H = empty('H', D, (0, 0, .9)); top = ol(lathe([(0, 1.0), (.4, .985), (.8, .93), (1.15, .82), (1.42, .6), (1.5, .35), (1.42, .1), (1.34, 0), (0, 0)], mat('#eeb04e'), H, n=64), .04); cr = [ol(blob((.34, .2, .05), mat('#c9812c'), H, (.55*math.cos(k*2.1), .5*math.sin(k*2.1), .9), nu=20, nv=10), .012) for k in range(3)]
    es = []; R = []
    for r in range(3):
        for i in range(9): p = empty('p', None, ((i-4)*2.15+(r % 2)*1.0, 5.2+r*2.4, .9*r)); s, e = stove(p, False, .82); R.append(p); es.append(e); 
        box((30, 2.3, .1), mat('#4a5272'), loc=(0, 5.2+r*2.4, .9*r-.05), bev=0)
    puff = [ol(blob((.34, .34, .34), W, None, nu=20, nv=12), .025) for _ in range(12)]
    for f in range(N):
        t = f/FPS; hit = t >= HIT; a = max(0, t-HIT); u = ss(t, 0, HIT-.15) if not hit else 1
        z = (.25+1.75*u)*(1+.02*math.sin(t*8)) if not hit else max(.26, 2.0*(1-ss(a, 0, .22))+.06*math.exp(-a*3)*math.sin(a*26)); sx = 1+.05*u if not hit else .9
        key(H, f, scale=(sx, sx, z), location=(0, 0, .9 if not hit else .9-.12*ss(a, 0, .25)))
        for i, o in enumerate(puff): an = i*.523; k = 1.2+2.0*(1-math.exp(-a*3)); v = max(.001, .8*math.sin(math.pi*min(1, a/.8)**.6)) if hit else .001; key(o, f, location=(k*math.cos(an), k*math.sin(an)*.8, 1.9+.7*a), scale=(v, v, v))
        for i, (e, p) in enumerate(zip(es, R)): look(e, f, -.6*p.location.x/8, -.4+.3*u if not hit else -.9, 1 if not hit else 1.18); key(p, f, location=(p.location.x, p.location.y, .9*(i//9)+(.03*abs(math.sin(t*9+i)) if not hit else .0)))
        yaw = kf(t, (0, -.4), (HIT, .12), (N/FPS, .3)); d = kf(t, (0, 9.0), (HIT, 11.6), (HIT+.4, 10.4), (N/FPS, 9.4)); aim(cam, f, (d*math.sin(yaw), -d*math.cos(yaw), 2.7+1.1*u-.2*min(1, a)), (0, .6, 1.5+.5*u-(.5*ss(a, 0, .5) if hit else 0)), shake=.07*math.exp(-a*5) if hit else 0)

if SHOT == 'tower':
    room('#46607f', '#7f97b4', 5); 
    for i in range(12): box((.05, .06, 12), mat('#6d86a5'), loc=(-9+i*1.6, 4.88, 5), bev=0)
    P = empty('P', None, (-1.35, 0, 0)); s, e = stove(P, True, 1.5); fl = [ol(lathe([(0, .55), (.1, .3), (.15, .12), (.1, 0), (0, 0)], mat('#58b4ff'), s, (-.5+i*.5, 0, 2.08), n=20), .02) for i in range(3)]
    TW = empty('T', None, (0, 0, 0)); ol(box((1.5, 1.35, .14), mat('#33405a'), TW, (0, 0, .09)), .03); drw = []
    for i in range(8): ol(box((1.4, 1.2, .3), mat('#bfe0f2'), TW, (0, 0, .32+i*.36), .02), .028); q = empty('d', TW, (0, 0, .32+i*.36)); ol(box((1.22, .9, .22), mat('#62b1de'), q, (0, -.16, 0), .02), .022); ol(box((.36, .06, .06), W, q, (0, -.66, 0), .01), .012); drw.append(q)
    egg = [ol(blob((.1, .1, .13), W, None, nu=18, nv=12), .014) for _ in range(44)]; ep = [(i % 8, HIT+.25+i*.055, random.uniform(-.5, .5), random.uniform(.2, .9)) for i in range(44)]
    for f in range(N):
        t = f/FPS; sl = ss(t, 0, HIT*.62); x = 4.6-3.45*sl; key(TW, f, location=(x, 0, .05*abs(math.sin(t*16))*(sl < 1)), rotation_euler=(0, -.07*math.sin(math.pi*sl), 0))
        for i, q in enumerate(drw): key(q, f, location=(0, -.62*back(t, HIT+i*.05, HIT+.3+i*.05, 1.6), .32+i*.36))
        for o, (r, t0, y, h) in zip(egg, ep): v = cl((t-t0)/.55); a = Vector((x, -.95, .4+r*.36)); b = Vector((-1.35+y, -.2, 3.25)); p = a.lerp(b, v)+Vector((0, -.5, 1.0+h))*4*v*(1-v)*.55; key(o, f, location=tuple(p) if 0 < v < 1 else (0, 0, -3))
        for i, o in enumerate(fl): k = (.8 if t < HIT else 1.6+.25*math.sin(t*17+i)); key(o, f, scale=(k, k, k*(1+.12*math.sin(t*13+i*2))))
        look(e, f, .8, .1 if t < HIT else -.1, 1 if t < HIT else 1.15)
        yaw = kf(t, (0, -.35), (HIT, .1), (N/FPS, .5)); d = kf(t, (0, 12.6), (HIT, 11.6), (N/FPS, 12.4)); aim(cam, f, (d*math.sin(yaw), -d*math.cos(yaw), 3.2), (-.1, 0, 1.85), shake=.04*math.exp(-abs(t-HIT*.62)*8))
if SHOT == 'thumb1':  # thumbnail 1: the golden memory taken, the processor in the bin
    Y = '#ffd21f'; room(Y, Y, 9); PCB = mat('#2f8a63'); TR = mat('#8fd9b4')
    B = empty('B', None, (1.5, 0, 0)); ol(box((6.0, 3.8, .3), PCB, B, (0, 0, .25)), .06)
    for i in range(6):
        for sx in (-1, 1): box((1.0, .07, .02), TR, B, (sx*2.2, -1.3+i*.52, .42), 0)
    ol(box((2.0, 1.9, .08), mat('#1c5239'), B, (-1.1, .1, .43), 0), .03)
    K = empty('K', None, (2.75, -.1, 2.1)); K.rotation_euler = (.12, .1, .35); [ol(box((1.5, 1.5, .24), GOLD if i % 2 == 0 else mat('#d79a2c'), K, (0, 0, i*.27), .02), .045) for i in range(5)]
    for x in (-1, 1): ol(rod((2.75+x*.95, -.1, 2.6), (3.6+x*.12, .6, 7.2), .11, STEEL), .04)
    Q = empty('Q', None, (-1.0, -3.6, .1)); ol(lathe([(0, 0), (.95, 0), (1.25, 1.9), (1.32, 1.9), (1.32, 2.0), (1.12, 2.0), (.85, .1), (0, .1)], STEEL, Q, n=48), .05)
    G = empty('G', Q, (0, 0, 2.25)); G.rotation_euler = (.75, .5, .3); ol(box((1.6, 1.6, .24), GREEN, G), .05); box((.95, .95, .05), mat('#9be36a'), G, (0, 0, .13), 0)
    aim(cam, 0, (.2, -19, 8.6), (.3, 0, 1.9))
if SHOT == 'thumb5':  # thumbnail 5: the huge green stove, the tiny red one
    Y = '#2f7de0'; room(Y, Y, 9); P = empty('P', None, (-2.6, .5, 0)); s, e = stove(P, True, 2.6); P.rotation_euler = (0, 0, .15); look(e, 0, .9, -.7)
    [ol(lathe([(0, .75), (.13, .4), (.2, .15), (.13, 0), (0, 0)], mat('#58b4ff'), s, (-.55+i*.55, 0, 2.08), n=20), .03) for i in range(3)]
    R = empty('R', None, (3.0, -1.6, 0)); s2, e2 = stove(R, False, .62); R.rotation_euler = (0, 0, -.2); look(e2, 0, -.7, .8, 1.25)
    aim(cam, 0, (.6, -22, 4.2), (.6, 0, 2.6))
if SHOT == 'thumb3':  # thumbnail 3: the opened chip, the narrator is laid over it afterwards
    Y = '#e2352f'; room(Y, Y, 9); PCB = mat('#2f8a63'); TR = mat('#8fd9b4'); B = empty('B', None, (2.6, 0, 1.75)); B.rotation_euler = (1.25, -.12, -.12)
    ol(box((4.6, 3.3, .3), PCB, B), .06); ol(box((1.7, 1.7, .4), GREEN, B, (-.9, 0, .3)), .05); box((1.0, 1.0, .05), mat('#9be36a'), B, (-.9, 0, .52), 0); ol(box((1.05, 1.5, .08), mat('#1c5239'), B, (1.1, 0, .18), 0), .03)
    for i in range(5): box((.28, .08, .02), TR, B, (.17, -1+i*.5, .17), 0)
    K = empty('K', None, (4.6, -2.6, .25)); K.rotation_euler = (0, 0, .5); [ol(box((1.0, 1.2, .2), GOLD if i % 2 == 0 else mat('#d79a2c'), K, (0, 0, i*.22), .02), .04) for i in range(5)]
    for x, y in ((.6, -3.2), (1.6, -3.6), (2.6, -3.1)): ol(blob((.16, .16, .1), STEEL, None, (x, y, .1)), .03); box((.24, .05, .02), INK, None, (x, y, .2), 0)
    aim(cam, 0, (.2, -19, 5), (.3, 0, 2.0))
run(N, blur=False)
