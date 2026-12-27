"""012: the three 3D passages (D-136), cartoon with black outlines, own background, 24 fps.
SHOT=bike|lamp|fold  N=frames  HIT=second of the event, then argv: outdir width samples [frames]
Uses the 008 toolkit (videos/008-tesla-spacex/06_tests/blender/lib.py). bpy 5.3.1."""
import os, sys, math, random
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "008-tesla-spacex/06_tests/blender"))
from lib import *
SHOT = os.environ['SHOT']; N = int(os.environ['N']); HIT = float(os.environ.get('HIT', 1))
reset(toon=True); random.seed(12)
INK, W, YEL, RED, STEEL, RUB, BROWN, GOLD = [mat(c) for c in ('#17130f', '#f7f8fa', '#ffb52e', '#e0413a', '#c3cad3', '#33353d', '#5a3a2c', '#f5c84f')]
def ol(o, w=.03): outline(o, w); return o
def rod(a, b, r, m, p=None, w=.025):
    a, b = Vector(a), Vector(b); o = lathe([(0, 0), (r, 0), (r, (b-a).length), (0, (b-a).length)], m, p, tuple(a), n=18, smooth=False); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (b-a).to_track_quat('Z', 'Y'); return ol(o, w) if w else o
def ring(R, r, m, p): return lathe([(R+r*math.cos(k*math.pi/6), r*math.sin(k*math.pi/6)) for k in range(13)], m, p, n=56)
def wheel(p, R, loc=(0, 0, 0)):
    """A wheel in the XZ plane; returns the empty that turns (rotation_euler y)."""
    e = empty('w', p, loc); k = empty('k', e); k.rotation_euler = (math.pi/2, 0, 0)
    ol(ring(R, .1, RUB, k), .025); ring(R-.12, .035, STEEL, k); ol(blob((.11, .11, .12), STEEL, k, nu=18, nv=12), .015)
    for i in range(5): a = i*math.pi/5; rod((math.cos(a)*(R-.12), math.sin(a)*(R-.12), 0), (-math.cos(a)*(R-.12), -math.sin(a)*(R-.12), 0), .012, STEEL, k, 0)
    blob((.07, .07, .04), RED, k, (R*.62, 0, .03), nu=14, nv=10); return e
def saddle(p, loc): s = empty('s', p, loc); ol(blob((.46, .2, .13), BROWN, s, nu=28, nv=16), .03); return s
def room(floor, wall, y=5): box((60, 60, .1), mat(floor), loc=(0, 0, -.05), bev=0); box((60, .2, 40), mat(wall), loc=(0, y, 10), bev=0)
def drawers(cols, y, z0=2.6):
    ms = [mat(c) for c in cols]
    for j in range(6):
        for i in range(15): box((1.42, .16, .98), ms[(i*2+j) % len(ms)], loc=(-11+i*1.56, y-.12, z0+j*1.1), bev=.03); blob((.08, .08, .08), GOLD, None, (-11+i*1.56, y-.26, z0+j*1.1), nu=12, nv=8)
sun((.75, -.45, .5), 1.7 if SHOT != 'fold' else 1.0); world('#ffffff', .75 if SHOT != 'fold' else .5); cam = camera(55)

if SHOT == 'bike':
    room('#c08a58', '#9a6238', 6); drawers(('#c98d55', '#bf8049', '#d49a63'), 6)
    B = empty('B'); P = {k: empty(k, B) for k in ('rear', 'front', 'frame', 'seat', 'bars', 'crank', 'bell')}
    wr = wheel(P['rear'], .84, (-1.24, 0, .94)); wf = wheel(P['front'], .84, (1.3, 0, .94))
    f_ = P['frame']; R, BB, S, H, F = (-1.24, 0, .94), (-.2, 0, .92), (-.66, 0, 2.0), (.9, 0, 2.1), (1.3, 0, .94)
    for a, b in ((R, BB), (R, S), (BB, S), (BB, H), (S, H), ((.92, 0, 2.25), F)): rod(a, b, .075, YEL, f_, .03)
    rod((-.66, 0, 1.9), (-.7, 0, 2.3), .05, STEEL, P['seat'], .02); saddle(P['seat'], (-.72, 0, 2.38))
    rod((.92, 0, 2.2), (.84, 0, 2.72), .05, STEEL, P['bars'], .02); rod((.84, -.42, 2.72), (.84, .42, 2.72), .055, STEEL, P['bars'], .02); [ol(rod((.84, k*.3, 2.72), (.84, k*.56, 2.72), .085, RUB, P['bars'], 0), .02) for k in (-1, 1)]
    ol(blob((.15, .15, .13), RED, P['bell'], (.98, -.2, 2.84), nu=20, nv=12), .02)
    ck = empty('ck', P['crank'], (-.2, -.12, .92)); kk = empty('kk', ck); kk.rotation_euler = (math.pi/2, 0, 0); ol(lathe([(0, -.03), (.27, -.03), (.27, .03), (0, .03)], STEEL, kk, n=24, smooth=False), .02); rod((0, 0, .06), (0, .4, .06), .045, STEEL, kk, .015); rod((0, 0, -.06), (0, -.4, -.06), .045, STEEL, kk, .015)
    links = [ol(box((.16, .05, .08), STEEL if i % 2 else mat('#8a939f'), P['crank'], bev=.01), .014) for i in range(26)]
    off = dict(rear=(-1.35, .2, .25), front=(1.5, -.2, .2), frame=(0, 0, .55), seat=(-.55, 0, 1.35), bars=(.65, 0, 1.2), crank=(-.1, -1.3, -.25), bell=(1.35, -.4, 1.5))
    for f in range(N):
        t = f/FPS; u = back(t, HIT, HIT+.55, 1.3) if t > HIT else 0; end = ss(t, N/FPS-.75, N/FPS-.4); u *= 1-end
        for i, (k, e) in enumerate(P.items()): b = .07*math.sin(t*2.2+i)*u; key(e, f, location=(off[k][0]*u, off[k][1]*u, off[k][2]*u+b))
        for w_, d in ((wr, 1), (wf, 1)): key(w_, f, rotation_euler=(0, t*2.2, .5*u*(1 if w_ is wf else -1)))
        key(ck, f, rotation_euler=(0, t*1.6, 0))
        for i, o in enumerate(links):
            s = (i/26+t*.12) % 1; a = s*2*math.pi; cx = -.72; x = cx+.62*math.cos(a)+.1*u*math.cos(a); z = .93+(.17+.05*(math.cos(a)))*math.sin(a)*(1+1.2*u); key(o, f, location=(x, -.12, z), rotation_euler=(0, -math.atan2(math.cos(a)*.24, -.62*math.sin(a)) if abs(math.sin(a)) > .01 else 0, 0))
        yaw = kf(t, (0, -.45), (N/FPS, .35)); d = kf(t, (0, 9.6), (HIT, 9.8), (HIT+.6, 13.6), (N/FPS, 12.2)); aim(cam, f, (d*math.sin(yaw), -d*math.cos(yaw), 2.5), (.05, 0, 1.5+.55*u))

if SHOT == 'lamp':
    room('#d9a066', '#9fd3c2', 5); RUG = mat('#d2553f'); box((9, 5, .04), RUG, loc=(1.5, -.4, .02), bev=.02)
    TB = mat('#a9713e'); ol(box((2.0, 1.4, .14), TB, loc=(-1.7, 0, 2.6)), .035); [rod((-1.7+x*.82, y*.52, 0), (-1.7+x*.82, y*.52, 2.55), .07, TB, None, .025) for x in (-1, 1) for y in (-1, 1)]
    L = empty('L'); base = empty('ba', L); ol(lathe([(0, 0), (.42, 0), (.42, .07), (.16, .16), (.24, .42), (.3, .62), (.16, .86), (.07, .92), (.07, 1.2), (0, 1.2)], mat('#e4574c'), base, n=44), .03)
    SH = empty('SH', L, (0, 0, 1.15)); ol(lathe([(.68, 0), (.36, .8), (.34, .8), (.66, 0)], mat('#ffe08a', emit=.35), SH, n=48), .035); blob((.13, .13, .17), mat('#fff6cf', emit=1.5), L, (0, 0, 1.32), nu=18, nv=12)
    ST = empty('ST'); ol(box((.24, .2, 1.1), W, ST, (0, 0, .55), .06), .03); ol(blob((.07, .04, .07), mat('#8fd3f5'), ST, (0, -.11, .85), nu=14, nv=10), .01)
    sh = [ol(box((random.uniform(.12, .3), .07, random.uniform(.12, .26)), mat('#e4574c'), None, bev=.01), .02) for _ in range(16)]; dr = [(random.uniform(-2.6, 2.6), random.uniform(-2.2, 1.0), random.uniform(1.6, 4.0)) for _ in sh]
    fall = HIT+.95; X = lambda a: -1.55+2.2*a+.25*a*a
    for f in range(N):
        t = f/FPS; a = max(0, t-HIT); g = min(a, .95); q = ss(t, fall, fall+.12)
        z = 2.67+.75*g-3.65*g*g if t < fall else 0; wob = .1*math.sin(t*20)*math.exp(-abs(t-HIT)*3)*(t > HIT-.05)
        key(L, f, location=(X(g), -.3*g, max(z, .28) if a else 2.67), rotation_euler=(0, 1.75*min(a, .95)/.95*(1 if a else 0)+wob*.3, 0))
        key(base, f, scale=(1-.999*q,)*3); r = max(0, t-fall)
        key(SH, f, location=(0, 0, 1.15+.9*out(t, fall, fall+.5)), rotation_euler=(.9*out(t, fall, fall+.6), .5*out(t, fall, fall+.8), 0))
        s = kf(t, (0, 0), (HIT-.3, 0), (HIT+.12, 1), (HIT+.6, 1.5)); key(ST, f, location=(-5.2+3.2*s, -.5, 3.6+.7*s-.6*s*s), rotation_euler=(0, -1.1+2.0*s, 0))
        for i, (o, (vx, vy, vz)) in enumerate(zip(sh, dr)): zz = .2+vz*r-5.2*r*r; land = min(r, vz/5.2+.02); key(o, f, location=(X(.95)+vx*land, -.4+vy*land, max(.08, zz)) if r > 0 else (0, 0, -3), rotation_euler=(land*9+i, land*7, i))
        yaw = kf(t, (0, -.12), (N/FPS, .22)); d = kf(t, (0, 10.2), (HIT, 9.8), (fall, 10.2), (N/FPS, 8.4)); tx = kf(t, (0, -1.3), (HIT, -1.2), (fall, .5), (N/FPS, .6)); tz = kf(t, (0, 3.35), (HIT, 3.35), (fall, 1.2), (N/FPS, 1.0)); aim(cam, f, (tx+d*math.sin(yaw), -d*math.cos(yaw), 2.0), (tx, 0, tz), shake=.08*math.exp(-r*7) if r > 0 else 0)

if SHOT == 'fold':
    room('#4a4259', '#3d3a52', 6); drawers(('#5a5f78', '#525870', '#626782'), 6); area((0, -1, 8), (0, 0, 0), 900, 1.6, '#ffe2a8')
    B = empty('B'); RH = empty('RH', B); FH = empty('FH', B)  # rear half, front half (turns round the hinge at x=0)
    wr = wheel(RH, .6, (-1.2, 0, .7)); wf = wheel(FH, .6, (1.28, 0, .7)); HG = (0, 0, 1.2)
    rod((-1.2, 0, .7), (-.4, 0, .95), .08, YEL, RH, .03); rod((-.4, 0, .95), HG, .09, YEL, RH, .03); rod((-1.2, 0, .7), (-.78, 0, 1.5), .07, YEL, RH, .03); rod((-.5, 0, 1.0), (-.76, 0, 1.75), .08, YEL, RH, .03)
    SP = empty('SP', RH); rod((-.74, 0, 1.6), (-.88, 0, 2.3), .05, STEEL, SP, .02); saddle(SP, (-.9, 0, 2.38))
    ck = empty('ck', RH, (-.44, -.14, .92)); kk = empty('kk', ck); kk.rotation_euler = (math.pi/2, 0, 0); ol(lathe([(0, -.03), (.22, -.03), (.22, .03), (0, .03)], STEEL, kk, n=24, smooth=False), .02); rod((0, 0, .06), (0, .34, .06), .045, STEEL, kk, .015); rod((0, 0, -.06), (0, -.34, -.06), .045, STEEL, kk, .015)
    ol(lathe([(0, -.24), (.13, -.24), (.13, .24), (0, .24)], RED, B, HG, n=24), .025); rod(HG, (1.04, 0, 1.6), .09, YEL, FH, .03); rod((.96, 0, 1.92), (1.28, 0, .7), .075, YEL, FH, .03)
    BR = empty('BR', FH, (.96, 0, 1.9)); rod((0, 0, 0), (-.1, 0, .88), .05, STEEL, BR, .02); rod((-.1, -.42, .88), (-.1, .42, .88), .055, STEEL, BR, .02); [ol(rod((-.1, k*.28, .88), (-.1, k*.54, .88), .085, RUB, BR, 0), .02) for k in (-1, 1)]; ol(blob((.13, .13, .11), RED, BR, (.02, -.18, 1.0), nu=20, nv=12), .02)
    ray = [ol(box((.09, .09, .5), GOLD, empty('r', None), bev=.02), .02) for _ in range(9)]; done = HIT+.62
    for f in range(N):
        t = f/FPS; r = 1-ss(t, 0, HIT-.2); u = ss(t, HIT, done); hop = .3*math.sin(math.pi*cl((t-done)/.3))
        key(B, f, location=(-5*r**1.4, 0, hop), rotation_euler=(0, 0, 0)); [key(w_, f, rotation_euler=(0, -8*r, 0)) for w_ in (wr, wf)]; key(ck, f, rotation_euler=(0, -5*r, 0))
        key(FH, f, rotation_euler=(0, 0, -math.pi*.985*u), location=(0, -.32*u, 0)); key(BR, f, rotation_euler=(0, 2.6*ss(t, HIT+.12, done+.05), 0)); key(SP, f, location=(.16*u, 0, -.55*ss(t, HIT+.1, done)))
        q = cl((t-done)/.35); 
        for i, o in enumerate(ray): a = math.pi*(i+.5)/9; k = 1.9+.7*q; p = o.parent; key(p, f, location=(-.75+k*math.cos(a), .3, 1.1+k*math.sin(a)) if 0 < q < 1 else (0, 0, -4), rotation_euler=(0, math.pi/2-a, 0), scale=(1, 1, max(.01, math.sin(math.pi*q))))
        yaw = kf(t, (0, .35), (HIT, .15), (N/FPS, -.4)); d = kf(t, (0, 11.0), (HIT, 10.0), (done, 8.8), (N/FPS, 7.4)); aim(cam, f, (-.2+d*math.sin(yaw), -d*math.cos(yaw), 2.3+.5*u), (kf(t, (0, -.8), (HIT, 0), (done, -.5), (N/FPS, -.6)), 0, 1.45), shake=.03*math.exp(-abs(t-done)*9))
def eyes(p, y, z, r=.2, gap=.27, at=(0, 0), lid=0):
    """Two sticker eyes on a face looking to -Y; lid > 0: angry brows."""
    for x in (-1, 1):
        e = empty('eye', p, (x*gap, y, z)); blob((r*1.13, r*.35, r*1.3), INK, e, (0, .012, 0)); blob((r, r*.38, r*1.16), W, e); blob((r*.45, r*.14, r*.52), INK, e, (at[0]*r*.45, -r*.36, at[1]*r*.5))
        if lid: b = box((r*2.7, r*.5, r*.5), INK, e, (0, -r*.35, r*1.15), .02); b.rotation_euler = (0, -x*lid, 0)
def limb(p, *pts, w=.05): c = tube(len(pts), INK, w, p); setpts(c, pts); return c
def small(p, s=1.0, at=(.6, .5), medal=True):
    L = .55 if medal else 0; g0 = empty('b0', p); g0.scale = (s,)*3; b = empty('b', g0, (0, 0, L)); ol(box((1.7, .9, 1.15), mat('#dfe4ec'), b, (0, 0, 1.05), .08), .05); box((.9, .03, .05), INK, b, (.1, -.46, .68), 0); blob((.06, .03, .06), mat('#3fc46b'), b, (.68, -.47, .68), nu=14, nv=10)
    eyes(b, -.47, 1.28, .2, .3, at); limb(b, (-.13, -.5, .96), (0, -.52, .9), (.13, -.5, .96), w=.025)
    for x in (-1, 1): limb(b, (x*.42, 0, .5), (x*.5, -.02, .25-L/2), (x*.52, -.1, .04-L))
    if medal: [setpts(ol(tube(3, RED, .09, b), .03), [(x*.42, -.3, .52), (x*.24, -.5, .4), (0, -.56, .2)]) for x in (-1, 1)]; k = empty('k', b, (0, -.62, -.02)); k.rotation_euler = (math.pi/2, 0, 0); ol(lathe([(0, -.05), (.42, -.05), (.42, .05), (0, .05)], GOLD, k, n=40, smooth=False), .035); text('1', .55, INK, b, (0, -.69, -.02))
    return b
def big(p, s=1.0, at=(-.7, -.8)):
    b = empty('b', p); b.scale = (s,)*3; DK, D2 = mat('#30333d'), mat('#4a4e5b'); ol(box((3.2, 1.8, 3.4), DK, b, (0, 0, 1.9), .1), .06)
    for i in range(4): box((2.5, .05, .07), D2, b, (0, -.92, .6+i*.2), 0)
    eyes(b, -.93, 2.7, .42, .62, at, .42); limb(b, (-.5, -.98, 1.62), (0, -1.0, 1.84), (.5, -.98, 1.62), w=.06)
    for x in (-1, 0, 1): rod((x*.9, .2, 3.6), (x*.9, .2, 4.5), .22, STEEL, b, .04); rod((x*.9, .2, 4.35), (x*.9, .2, 4.55), .26, RED, b, .03)
    for i, (x, z, r) in enumerate(((-.9, 5.0, .42), (-.6, 5.55, .55), (0, 5.1, .4), (.35, 5.7, .6), (.95, 5.05, .45), (1.35, 5.6, .5))): ol(blob((r, r, r), mat('#d8dbe2'), b, (x, .2, z), nu=24, nv=16), .04)
    for x in (-1, 1): limb(b, (x*1.6, 0, 2.0), (x*2.15, -.3, 1.7), (x*1.75, -.6, 1.15), w=.1); ol(blob((.24, .24, .24), W, b, (x*1.72, -.62, 1.08), nu=20, nv=14), .035)
    return b
if SHOT == 'thumb1':  # object alone: the small box has the gold medal, the big one is furious
    Y = '#ffd21f'; room(Y, Y, 9); g = empty('g', None, (4.1, 1.8, 0)); g.rotation_euler = (0, 0, .12); big(g, 1.28, (-.8, -.9)); q = empty('q', None, (.95, -2.2, .1)); q.rotation_euler = (0, 0, -.12); small(q, 1.35, (-.5, .3))
    aim(cam, 0, (.2, -19.5, 4.6), (.2, 0, 2.85))
if SHOT == 'thumb3':  # the narrator (laid over it afterwards) points at the small box; the big one lies broken behind
    Y = '#2f7de0'; room(Y, Y, 11); q = empty('q', None, (2.6, -2.6, .9)); q.rotation_euler = (0, 0, -.1); small(q, 1.25, (-.7, .5)); ol(lathe([(0, 0), (1.5, 0), (1.5, .85), (0, .85)], GOLD, empty('pd', None, (2.6, -2.6, 0)), n=56, smooth=False), .05)
    g = empty('g', None, (5.0, 3.6, .7)); g.rotation_euler = (0, .5, .15); big(g, .95, (-.6, -.3)); aim(cam, 0, (.2, -19, 4.6), (.2, 0, 2.75))
if SHOT == 'thumb5':  # one object, one number: the old bicycle under a museum light
    room('#8f2030', '#5c1420', 8); ol(box((6.6, 3.4, .5), mat('#f1e6cf'), None, (2.6, 0, .25), .06), .05); area((2.6, -3, 11), (2.6, 0, 0), 2600, 2.0, '#fff0c0')
    B = empty('B', None, (2.5, 0, .5)); B.scale = (1.45,)*3; B.rotation_euler = (0, 0, -.15); wheel(B, .84, (-1.24, 0, .94)); wheel(B, .84, (1.3, 0, .94)); R, BB, S, H, F = (-1.24, 0, .94), (-.2, 0, .92), (-.66, 0, 2.0), (.9, 0, 2.1), (1.3, 0, .94)
    for a, b in ((R, BB), (R, S), (BB, S), (BB, H), (S, H), ((.92, 0, 2.25), F)): rod(a, b, .085, YEL, B, .035)
    rod((-.66, 0, 1.9), (-.7, 0, 2.3), .05, STEEL, B, .02); saddle(B, (-.72, 0, 2.38)); rod((.92, 0, 2.2), (.84, 0, 2.72), .05, STEEL, B, .02); rod((.84, -.42, 2.72), (.84, .42, 2.72), .055, STEEL, B, .02); [ol(rod((.84, k*.3, 2.72), (.84, k*.56, 2.72), .085, RUB, B, 0), .02) for k in (-1, 1)]
    kk = empty('kk', B, (-.2, -.12, .92)); kk.rotation_euler = (math.pi/2, 0, 0); ol(lathe([(0, -.03), (.27, -.03), (.27, .03), (0, .03)], STEEL, kk, n=24, smooth=False), .02); rod((0, 0, .06), (0, .4, .06), .045, STEEL, kk, .015); rod((0, 0, -.06), (0, -.4, -.06), .045, STEEL, kk, .015)
    rod((-1.75, 0, 1.95), (-.75, 0, 1.95), .04, STEEL, B, .02); q = empty('q', B, (-1.45, 0, 1.75)); small(q, .62, (.4, .2), False)
    for x in (-1.3, 6.4): rod((x, -3.0, 0), (x, -3.0, 1.7), .09, GOLD, None, .03); ol(blob((.18, .18, .18), GOLD, None, (x, -3.0, 1.8), nu=20, nv=14), .03)
    c = tube(5, mat('#e0413a'), .1, None); setpts(c, [(-1.3, -3, 1.55), (.6, -3, .95), (2.55, -3, .78), (4.5, -3, .95), (6.4, -3, 1.55)]); ol(c, .03) if False else None
    aim(cam, 0, (.2, -19, 5.2), (.2, 0, 2.9))
run(N, blur=False)
