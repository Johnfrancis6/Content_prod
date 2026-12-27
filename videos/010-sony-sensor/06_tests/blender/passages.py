"""010: the 3D passages (D-136), cartoon with black outlines, own background, 24 fps.
SHOT=lens|lens2|stack|stadium  N=frames  HIT=second of the event, then argv: outdir width samples [frames]
Uses the 008 toolkit (videos/008-tesla-spacex/06_tests/blender/lib.py). bpy 5.3.1."""
import os, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "008-tesla-spacex/06_tests/blender"))
import math, random
from lib import *
SHOT = os.environ['SHOT']; N = int(os.environ['N']); HIT = float(os.environ.get('HIT', 1.5))
reset(toon=True); random.seed(7); INK = mat('#17130f'); W = mat('#fffdf6'); GREY = mat('#c3c9d1'); MID = mat('#8a919d'); DARK = mat('#1a2036'); GOLD = mat('#f0b63f'); GREEN = mat('#2f8f6a'); DGREEN = mat('#1c5a45')
def ol(o, w=.03): outline(o, w); return o
def ring(prof, m, p, n=64, w=.03, loc=(0, 0, 0)): return ol(lathe(prof, m, p, loc, n=n), w)
sun((.5, -.6, .6), 1.6); world('#ffffff', .75); cam = camera(50)

if SHOT in ('lens', 'lens2', 'thumb1'):
    c1, c2, bg = ('#f4f5f8', '#dfe3ea', '#ff8a1f') if SHOT == 'thumb1' else ('#d9743a', '#c9652f', '#2a3566') if SHOT == 'lens' else ('#5a6b8a', '#4d5d7a', '#241f4a')
    box((60, .2, 60), mat(bg), loc=(0, 3, 0), bev=0)
    F = empty('F'); F.rotation_euler = (math.pi/2, 0, 0)            # local +z looks at the camera (-Y)
    ol(box((6.4, 11, .8), mat(c1), F, (.9, -3.2, -.75), .38), .05); ol(box((5.7, 3.5, .35), mat(c2), F, (.75, 0, -.25), .17), .045)
    def lens(x, y, r, p=F, glass=True):
        q = empty('l', p, (x, y, 0)); ring([(r, -.1), (r*1.08, .05), (r*1.08, .34), (r*.98, .4), (r*.9, .34), (r*.9, -.1)], GREY, q, w=.03)
        if glass: g = empty('g', q); ring([(0, .1), (r*.9, .1), (r*.9, .24), (0, .3)], DARK, g, w=.0); lathe([(0, .31), (r*.45, .29)], mat('#0a0d18'), g, n=40); b = blob((r*.16, r*.09, .03), mat('#8fb8ff'), g, (-r*.42, r*.45, .27)); b.rotation_euler = (0, 0, .7); return q, g
        return q, None
    lens(-1.35, .85, .62); lens(-1.35, -.85, .62); ring([(0, .05), (.3, .05), (.3, .12), (0, .14)], mat('#fff4cf'), F, 40, .03, (2.75, .8, 0)); ring([(0, .05), (.2, .05), (.2, .12), (0, .13)], DARK, F, 40, .03, (2.75, -.8, 0))
    q, _ = lens(.75, 0, 1.2, glass=False); lathe([(0, -.04), (1.1, -.04)], mat('#070a14'), q, n=48)
    H = empty('H', q, (-1.24, 0, .38)); lid = empty('lid', H, (1.24, 0, 0)); ring([(0, -.03), (1.14, -.03), (1.2, .03), (1.14, .1), (0, .14)], DARK, lid, w=.035); ring([(1.02, .1), (1.2, .1), (1.2, .17), (1.02, .17)], GREY, lid, w=.02); lathe([(0, .145), (.5, .13)], mat('#0a0d18'), lid, n=40); b = blob((.2, .09, .03), mat('#8fb8ff'), lid, (-.5, .52, .13)); b.rotation_euler = (0, 0, .7); lathe([(0, -.05), (1.1, -.05)], MID, lid, n=48); ol(box((.2, .5, .16), GREY, H, (-.02, 0, 0), .04), .02)
    C = empty('C', q, (0, 0, .0)); ol(box((1.5, 1.5, .16), GREEN, C, (0, 0, .02), .05), .03)
    for i in range(7):
        for s in (-1, 1): ol(box((.07, .16, .06), GOLD, C, (-.57+i*.19, s*.8, 0), 0), .01); ol(box((.16, .07, .06), GOLD, C, (s*.8, -.57+i*.19, 0), 0), .01)
    lathe([(0, .11), (.64, .11)], DGREEN, C, n=48); text('SONY', .2, W, C, (0, -.64, .115), (0, 0, 0), .01)
    E = empty('E', C, (0, .06, .1)); E.location = (0, .06, -.02); ol(blob((.52, .52, .52), W, E), .025); I = empty('I', E); cap = lambda r0, r1, d: [(r0+(r1-r0)*k/6, math.sqrt((.52+d)**2-(r0+(r1-r0)*k/6)**2)) for k in range(7)]
    iris = empty('iris', I, (0, 0, 0)); lathe(cap(0, .27, .008), mat('#2f7fd6'), iris, n=48); lathe(cap(.262, .3, .012), INK, iris, n=48)
    for i in range(16): a = i*math.pi/8; o = box((.1, .012, .004), mat('#58a6e8'), iris, (.2*math.cos(a), .2*math.sin(a), .497), 0); o.rotation_euler = (0, .39, a)
    pup = empty('pup', iris); lathe(cap(0, .135, .016), INK, pup, n=40); blob((.06, .06, .02), W, iris, (-.09, .11, .53)); blob((.03, .03, .012), W, iris, (.08, -.08, .54))
    lids = []
    for s in (-1, 1): L = empty('L', E); ol(blob((.58, .58, .58), DGREEN if s > 0 else mat('#174a39'), L, el0=0), .022); L.rotation_euler = (0, 0, 0); lids.append((L, s))
    for f in range(N):
        t = f/FPS; u = back(t, HIT, HIT+.9, .9); key(H, f, rotation_euler=(0, -2.35*u, 0)); w = ss(t, HIT+.45, HIT+.95)*(1-blink(t, HIT+1.9, HIT+2.06))
        for L, s in lids: key(L, f, rotation_euler=(-s*(math.pi/2+(-.02+.95*w)), 0, 0))
        z = kf(t, (HIT+.1, -.75), (HIT+1.0, .42)); key(C, f, location=(0, 0, z), rotation_euler=(.0, .0, .06*ss(t, HIT, HIT+1)))
        lx, ly = kf(t, (HIT+.9, (.0, .0)), (HIT+1.25, (.34, -.12)), (HIT+1.8, (.34, -.12)), (HIT+2.15, (0, 0))); key(I, f, rotation_euler=(-ly, lx, 0)); k = kf(t, (HIT+.7, .7), (HIT+1.3, 1.25), (HIT+2.2, 1)); key(pup, f, scale=(k, k, 1))
        yaw = kf(t, (0, -.5), (HIT, -.25), (N/FPS, .06)); d = kf(t, (0, 7.6 if SHOT == 'lens' else 10), (HIT+.4, 8.2 if SHOT == 'lens' else 8.6), (N/FPS, 5.3)); X = .75-.35*(1-ss(t, HIT, HIT+1.4)); aim(cam, f, (X+d*math.sin(yaw), -d*math.cos(yaw), .5-.4*ss(t, 0, 2)), (X, -.3, 0))
        if SHOT == 'thumb1': key(C, f, location=(0, 0, 1.0), rotation_euler=(.1, -.12, .1)); key(I, f, rotation_euler=(.06, -.12, 0)); key(pup, f, scale=(.95, .95, 1)); C.scale = (1.25, 1.25, 1.25); aim(cam, f, (-4.1, -11.2, .9), (-2.05, -.3, -.1), roll=.0)

if SHOT == 'thumb2':
    box((60, .2, 60), mat('#12b3c4'), loc=(0, 3, 0), bev=0); F = empty('F'); F.rotation_euler = (math.pi/2-.42, .0, .32)
    ol(box((4.6, 4.6, .42), GREEN, F, bev=.12), .06); ol(box((3.7, 3.7, .12), DARK, F, (0, 0, .24), .04), .04)
    cols = ['#3a6df0', '#7a5cf0', '#c94fd0', '#f0567a', '#ff9a3a', '#f7d64a', '#55d28a', '#38b6e8']
    for i in range(16):
        for j in range(16): box((.185, .185, .05), mat(cols[int((i*.55+j*.35)) % 8]), F, (-1.58+i*.21, -1.58+j*.21, .32), .012)
    for i in range(9):
        for s in (-1, 1): ol(box((.24, .5, .14), GOLD, F, (-1.9+i*.475, s*2.5, -.02), .03), .03); ol(box((.5, .24, .14), GOLD, F, (s*2.5, -1.9+i*.475, -.02), .03), .03)
    for f in range(N): aim(cam, f, (-1.9, -10.6, .3), (-1.9, 0, 0))

def desk(p, x, y): g = empty('d', p, (x, y, 0)); ol(box((.5, .3, .06), mat('#a8683f'), g, (0, 0, .3), 0), .018); [box((.05, .24, .28), mat('#6b4a35'), g, (s*.2, 0, .14), 0) for s in (-1, 1)]; ol(box((.24, .06, .2), mat('#3a4a6e'), g, (0, .03, .44), .02), .015); box((.19, .02, .15), mat('#8dffb0'), g, (0, -.01, .44), 0); return g
def bucket(p, x, y, s=1.0, m='#c9d2dc'): g = empty('b', p, (x, y, 0)); g.scale = (s, s, s); ring([(.0, .02), (.17, .02), (.24, .46), (.27, .46), (.27, .5), (.22, .5), (.2, .4), (0, .4)], mat(m), g, 28, .016); lathe([(0, .43), (.215, .43)], mat('#4db2f7'), g, n=28); return g

if SHOT == 'stack':
    box((80, 80, .1), mat('#8c6d50'), loc=(0, 0, -.05), bev=0) if False else None
    box((80, .2, 60), mat('#bfe6f0'), loc=(0, 14, 0), bev=0)
    for i in range(16): h = 1.5+3.2*random.random(); ol(box((1.6, 1, h), mat('#9cc9d6'), loc=(-15+i*2, 11, h/2-2.6), bev=0), .04)
    G = [ol(box((16, 6.6, 3.0), mat('#8c6d50'), loc=(-10.4, 0, -1.72), bev=0), .05), ol(box((16, 6.6, 3.0), mat('#8c6d50'), loc=(10.4, 0, -1.72), bev=0), .05), ol(box((60, 8, 3), mat('#a98a68'), loc=(0, 7, -1.74), bev=0), .05), box((40, 14, .1), mat('#4d3a2c'), loc=(0, 0, -3.2), bev=0)]
    A = empty('A'); B = empty('B')
    ol(box((4.7, 4.4, .22), GREEN, A, (0, 0, -.11), .04), .035)
    for i in range(6):
        for j in range(6): bucket(A, -1.9+i*.76, -1.7+j*.68, 1.15)
    ol(box((4.7, 4.4, .22), mat('#e0a24a'), B, (0, 0, -.11), .04), .035)
    for i in range(4):
        for j in range(4): desk(B, -1.65+i*1.1, -1.5+j*1.0)
    for x, y, a in ((-2.3, 0, 0), (2.3, 0, 0), (0, 2.15, 1)): ol(box((.1, 4.4, .5) if not a else (4.7, .1, .5), mat('#ffe2a0'), B, (x, y, .25), 0), .02)
    wires = [ol(lathe([(0, -.9), (.05, -.9), (.05, 0), (0, 0)], GOLD, A, (-1.6+i*1.05, -2.0, -.2), n=12), .012) for i in range(4)]
    for f in range(N):
        t = f/FPS; u1 = ss(t, HIT, HIT+.5); u2 = ss(t, HIT+.4, HIT+1.15); u3 = ss(t, HIT+1.0, HIT+1.6)
        key(A, f, location=(-2.42*(1-u2), 0, .15+1.55*u1-.95*u3)); key(B, f, location=(2.42*(1-u2), 0, .15-1.55*u1+.0*u3))
        key(G[0], f, location=(-12.9+2.48*ss(t, HIT+.4, HIT+1.15), 0, -1.72)); key(G[1], f, location=(12.9-2.48*ss(t, HIT+1.5, HIT+2.3), 0, -1.72))
        for w in wires: k = max(.001, ss(t, HIT+1.3, HIT+1.8)); key(w, f, scale=(1, 1, k*.95))
        yaw = kf(t, (0, -.3), (N/FPS, .4)); d = kf(t, (0, 14), (HIT, 13), (N/FPS, 11.2)); aim(cam, f, (d*math.sin(yaw), -d*math.cos(yaw), 7.2-2.7*ss(t, HIT, HIT+1.6)), (0, 0, -.1-.5*u1), shake=.05*math.exp(-max(0, t-HIT-1.6)*6)*(t > HIT+1.6))

if SHOT == 'stadium':
    box((200, 200, .1), mat('#d8c9a6'), loc=(0, 0, -.1), bev=0); box((3, 200, .1), mat('#b3aca0'), loc=(-13, 0, -.06), bev=0); box((200, 3, .1), mat('#b3aca0'), loc=(0, 15, -.05), bev=0)
    for i in range(26): x = random.choice((-1, 1))*random.uniform(17, 34); y = random.uniform(-12, 40); h = random.uniform(1.2, 4); ol(box((2.4, 2.4, h), mat(random.choice(('#e6b98c', '#c98d6a', '#aebfca', '#e8dcc4'))), loc=(x, y, h/2), bev=0), .06)
    def park(c1, c2, st, poles=True):
        P = empty('P'); n = 40; a0, a1 = math.radians(45), math.radians(135)
        v = [(0, 0, z) for z in (0, .2)]+[(8*math.cos(a0+(a1-a0)*i/n), 8*math.sin(a0+(a1-a0)*i/n), z) for z in (0, .2) for i in range(n+1)]
        m = n+1; fc = [tuple([1]+[2+m+i for i in range(m)]), tuple([0]+[2+m-1-i for i in range(m)]), (0, 2, 2+m, 1), (0, 1, 2+2*m-1, 2+m-1)]+[(2+i, 3+i, 3+m+i, 2+m+i) for i in range(n)]
        ol(mesh('field', v, fc, mat(c1), P, (0, -4.4, 0), False), .06)
        d = box((3.1, 3.1, .04), mat('#d9a05f'), P, (0, -2.1, .22), 0); d.rotation_euler = (0, 0, math.pi/4); d = box((2.2, 2.2, .05), mat(c1), P, (0, -2.1, .235), 0); d.rotation_euler = (0, 0, math.pi/4); lathe([(0, .27), (.35, .27)], mat('#d9a05f'), P, (0, -2.1, 0), n=24)
        for x, y in ((0, -3.9), (1.7, -2.2), (0, -.5), (-1.7, -2.2)): b = ol(box((.3, .3, .08), W, P, (x, y, .28), 0), .02); b.rotation_euler = (0, 0, math.pi/4)
        for r in range(3):                                         # stands
            R0 = 8.05+.75*r; vv = []; ff = []
            for i in range(n+1):
                a = math.radians(40)+math.radians(100)*i/n
                for rr, z in ((R0, .0), (R0, .5+.5*r), (R0+.75, .5+.5*r), (R0+.75, 0)): vv.append((rr*math.cos(a), rr*math.sin(a), z))
            for i in range(n): k = i*4; ff += [(k, k+1, k+5, k+4), (k+1, k+2, k+6, k+5), (k+2, k+3, k+7, k+6)]
            ol(mesh('st', vv, ff+[(0, 1, 2, 3), (4*n+3, 4*n+2, 4*n+1, 4*n)], mat(st if r % 2 == 0 else '#eef1f4'), P, (0, -4.4, 0), False), .04)
            for i in range(34):
                a = math.radians(42)+math.radians(96)*(i+.5)/34; blob((.13, .13, .16), mat(random.choice(('#e0453a', '#f5c63a', '#58a6e8', '#fffdf6'))), P, ((R0+.38)*math.cos(a), (R0+.38)*math.sin(a)-4.4, .66+.5*r), nu=10, nv=6)
        for s in ((-1, 1) if poles else ()): ol(lathe([(0, 0), (.1, 0), (.1, 4.6), (0, 4.6)], MID, P, (s*6.6, 3.2, 0), n=12), .03); ol(box((1.5, .16, .8), W, P, (s*6.6, 3.2, 4.8), 0), .04)
        return P
    A = park('#5fae52', 0, '#2b63b8', False); B = park('#8fce78', 0, '#c2454a')
    for f in range(N):
        t = f/FPS; z = kf(t, (0, 13), (HIT-.5, 4.2), (HIT, 2.3)); wob = .22*math.exp(-max(0, t-HIT)*2.5)*math.sin(t*9)*(t < HIT+2); key(B, f, location=(wob+.6*(1-ss(t, 0, HIT)), 0, z), rotation_euler=(0, 0, .1*(1-ss(t, 0, HIT))))
        yaw = kf(t, (0, -.5), (N/FPS, .28)); d = kf(t, (0, 31), (HIT, 25), (N/FPS, 21)); aim(cam, f, (d*math.sin(yaw), -d*math.cos(yaw), kf(t, (0, 16), (HIT, 12), (N/FPS, 9.6))), (0, .5, 1.6))
run(N, blur=False)
