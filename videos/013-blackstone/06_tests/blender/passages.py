"""013: the four 3D passages (D-136), cartoon with black outlines, own background, 24 fps.
SHOT=tower|cake|hotel|roofs  N=frames in the environment, then argv: outdir width samples [frames]
Uses the 008 toolkit (videos/008-tesla-spacex/06_tests/blender/lib.py). bpy 5.3.1. Everything is modelled here."""
import os, sys, math, random
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "008-tesla-spacex/06_tests/blender"))
from lib import *
SHOT = os.environ['SHOT']; N = int(os.environ['N'])
reset(toon=True); random.seed(13)
INK, W, GOLD, RED, NOIR, PINK, PINK2, WOOD = [mat(c) for c in ('#17130f', '#f7f8fa', '#f5c84f', '#e0413a', '#23242f', '#f59ab5', '#d9708f', '#8a5a3c')]
WARM = mat('#ffd98a', emit=1)
def ol(o, w=.03): outline(o, w); return o
def lit(h, k):
    """A flat light colour (window, lamp): pure emission."""
    m = bpy.data.materials.new('lit' + h); m.use_nodes = True; n = m.node_tree.nodes; n.clear(); e = n.new('ShaderNodeEmission'); e.inputs[0].default_value = rgb(h); e.inputs[1].default_value = k
    m.node_tree.links.new(e.outputs[0], n.new('ShaderNodeOutputMaterial').inputs[0]); return m
def rod(a, b, r, m, p=None, w=.025):
    a, b = Vector(a), Vector(b); o = lathe([(0, 0), (r, 0), (r, (b-a).length), (0, (b-a).length)], m, p, tuple(a), n=18, smooth=False); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (b-a).to_track_quat('Z', 'Y'); return ol(o, w) if w else o
def pig(p, loc, s=1.0, rz=0, c=PINK, c2=PINK2, tag=None, fine=True):
    """Piggy bank, looks to -Y; about 2 x 1.6 x 1.5 at s = 1."""
    g = empty('pig', p, loc); g.scale = (s,)*3; g.rotation_euler = (0, 0, rz); k = dict(nu=30, nv=18) if fine else dict(nu=14, nv=9); w = .045
    ol(blob((.72, .92, .66), c, g, (0, 0, .98), 2.3, **k), w); ol(blob((.27, .2, .22), c2, g, (0, -.98, 1.0), 2.6, **k), w)
    for x in (-1, 1):
        blob((.05, .04, .07), INK, g, (x*.1, -1.18, 1.0), nu=10, nv=8); ol(blob((.18, .18, .3), c2, g, (x*.24*1.6, -.42*1.0, .2), 2.6, **k), w); ol(blob((.18, .18, .3), c2, g, (x*.24*1.6, .48, .2), 2.6, **k), w)
        e = ol(blob((.17, .09, .26), c2, g, (x*.4, -.5, 1.66), 1.8, **k), w); e.rotation_euler = (.2, x*.35, 0)
        if fine: blob((.13, .06, .15), W, g, (x*.24, -.83, 1.3), **k); blob((.06, .03, .07), INK, g, (x*.24, -.89, 1.29), nu=12, nv=8)
    box((.34, .1, .05), INK, g, (0, .1, 1.63), .01)
    if tag: ol(box((1.0, .05, .34), W, g, (0, -1.02, .52), .02), .02); text(tag, .19, INK, g, (0, -1.06, .52))
    return g
def tower(p, x, y, w, d, h, name, step, litm, pigs=0, seed=0, dark=mat('#12131b')):
    g = empty('tw', p, (x, y, 0)); ol(box((w, d, h), NOIR, g, (0, 0, h/2), .04), .07); random.seed(seed); n = int((w-.5)//step); out_ = []
    for j in range(int((h-3.4)//step)):
        for i in range(n):
            wx, wz = (i-(n-1)/2)*step, 2.2+j*step; box((step*.72, .05, step*.72), dark, g, (wx, -d/2-.02, wz), 0); b = box((step*.72, .05, step*.72), litm, g, (wx, -d/2-.04, wz), 0); out_.append((b, wz, i))
            if pigs and j < pigs: q = pig(g, (wx, -d/2+.1, wz-step*.33), step*.3, (-.5, .4, 0)[(i+j) % 3], mat(('#f59ab5', '#9cc9ec', '#b7de9e', '#f3bf6b', '#c5b0ea')[(i*2+j) % 5]), mat(('#d9708f', '#6fa6d0', '#8fbf74', '#d99a3f', '#9c84cb')[(i*2+j) % 5]), None, False); out_.append((q, wz, i))
        if j % 3 == 0:
            for q in range(3): box((.05, d*.22, step*.62), dark, g, (w/2+.02, (q-1)*d*.3, 2.2+j*step), 0)
    ol(box((w+.5, d+.4, 1.3), mat('#0c0d14'), g, (0, 0, h+.3), .04), .06); text(name, .92 if len(name) < 11 else .8, lit('#ffffff', 1), g, (0, -d/2-.24, h+.3)); return g, out_
T = N/FPS
if SHOT == 'tower':
    world('#5a4a86', .85); sun((.9, -.3, .5), 1.6); cam = camera(30); box((400, 400, .1), mat('#3d3b5e'), None, (0, 0, -.05), 0)
    sky = box((400, .2, 200), lit('#e58a6a', .9), None, (0, 120, 20), 0); box((400, .2, 200), lit('#3a3578', 1), None, (0, 119, 130), 0); box((400, .2, 26), lit('#8a5a86', 1), None, (0, 118.5, 44), 0)
    g, win = tower(None, 0, 0, 7.4, 6, 40, 'BLACKROCK', 1.2, lit('#ffd98a', 1.0), 16, 3)
    ol(box((2.4, .1, 1.9), lit('#ffe9b0', 1), g, (0, -3.12, .95), 0), .06)
    random.seed(5)
    for i in range(46):
        x = random.uniform(-70, 70); y = random.uniform(16, 70); h = random.uniform(6, 22)
        if abs(x) < 7: continue
        ww = random.uniform(4, 8); box((ww, 6, h), mat(('#4a3f78', '#5a4a86', '#3f3870')[i % 3]), None, (x, y, h/2), 0)
        for q in range(5): box((.7, .05, .9), lit('#ffc46a', .9), None, (x+random.uniform(-ww*.36, ww*.36), y-3.05, random.uniform(2, h-1.4)), 0)
    for f in range(N):
        t = f/FPS; u = ss(t, 0, T); z = 1.2+34*u**1.25
        aim(cam, f, (6.5-6*u, -13.5-13*u, z), (-.2, 0, 6.5+32*u), lens=26+4*u)
        for o, wz, i in win: on = t > .15+wz/40*2.5+.13*((i*7) % 4); key(o, f, scale=(1, 1, 1) if on and o.type != 'EMPTY' else ((.36,)*3 if on else (.001,)*3))
if SHOT == 'cake':
    world('#2a2848', .55); cam = camera(40); box((60, 60, .1), mat('#3f3758'), None, (0, 0, -3), 0); wall = mat('#4a4468')
    for x, z, w, h in ((-11, 3, 16, 24), (13, 3, 12, 24), (2, 12, 14, 8), (2, -3.6, 14, 6)): box((w, .3, h), wall, None, (x, 9, z), 0)
    for x in (-3, 7): ol(box((.4, .5, 8.8), mat('#6a6090'), None, (x, 8.9, 3.6), .03), .05)
    for z in (-.7, 8): ol(box((10.4, .5, .4), mat('#6a6090'), None, (2, 8.9, z), .03), .05)
    box((.2, .3, 8.6), mat('#6a6090'), None, (2, 8.9, 3.6), 0); box((200, .1, 100), lit('#1a1e4a', 1), None, (0, 60, 0), 0); random.seed(2)
    for i in range(24): x = -26+i*2.6; h = random.uniform(2, 6); box((2.3, 2, 20), mat('#262c5c'), None, (x, 44, h-10), 0); box((.5, .05, .6), lit('#f0c869', .9), None, (x+.3, 42.9, h-1.3), 0)
    tw, win = tower(None, 6.2, 34, 7.4, 6, 40, 'BLACKROCK', 1.2, lit('#ffd98a', 1), 0, 3)
    ol(box((13, 5.4, .4), mat('#c08a58'), None, (0, 0, -.2), .05), .06); ol(lathe([(0, .02), (1.5, .02), (2.25, .16), (2.25, .22), (1.45, .1), (0, .1)], W, None, (-.4, -.4, 0), n=72), .045)
    random.seed(9)
    for i in range(26):
        a, r = random.uniform(0, 6.28), random.uniform(.1, 1.3); s = random.uniform(.05, .15); ol(blob((s, s*.9, s*.7), (NOIR, mat('#e9c58a'), mat('#e4574c'))[i % 3], None, (-.4+r*math.cos(a), -.4+r*math.sin(a), .1+s*.6), 2.6, 14, 9), .018)
    k = empty('kn', None, (2.9, -.9, .08)); k.rotation_euler = (0, 0, .5); ol(box((.36, 2.2, .06), mat('#c3cad3'), k, (0, .6, 0), .02), .025); ol(box((.3, 1.1, .16), WOOD, k, (0, -1.05, .04), .04), .03)
    lamp = area((-.4, -1.2, 7.5), (-.4, -.4, 0), 620, 1.4, '#ffe2a0')
    for f in range(N):
        t = f/FPS; u = ss(t, 0, T); key(tw, f, location=(6.2, 34, -40+39*ss(t, .2, T-.2))); aim(cam, f, (-1.3+1.0*u, -10.5+1.2*u, 3.3+.3*u), (.9+.6*u, 9, 1.3+.5*u), lens=34-5*u)
if SHOT == 'hotel':
    world('#4a3f78', .8); sun((.8, -.4, .4), 1.5); cam = camera(34); box((200, 200, .1), mat('#4a4368'), None, (0, 0, -.05), 0); box((300, .2, 160), lit('#2a2458', 1), None, (0, 60, 40), 0); box((300, .2, 26), lit('#7a4a7a', 1), None, (0, 59, 6), 0)
    random.seed(4)
    for i in range(26): x = -52+i*4.1; h = random.uniform(3, 11); box((3.6, 3, h), mat('#2a2a5c'), None, (x, 48, h/2), 0); box((.6, .05, .7), lit('#f0c869', .9), None, (x+.5, 46.4, h-1.3), 0)
    H = empty('H'); ol(box((9.5, 5, 9), mat('#b97a4c'), H, (0, 0, 4.5), .05), .07); ol(box((10.1, 5.6, .5), mat('#8a5230'), H, (0, 0, 9.2), .04), .06); wl = lit('#ffe08a', 1)
    for j in range(6):
        for i in range(8): ol(box((.68, .06, .72), wl, H, (-4.02+i*1.15, -2.53, 2.5+j*1.1), 0), .035)
    ol(box((2.6, .3, 1.7), lit('#fff0c0', 1), H, (0, -2.5, .85), 0), .05); ol(box((3.6, 1.5, .28), RED, H, (0, -3.0, 1.9), .05), .05); s_ = empty('s', H, (0, -1.6, 10.6)); ol(box((7.4, .4, 1.9), mat('#0f1836'), s_, (0, 0, 0), .05), .06); text('HILTON', 1.6, lit('#ffe28a', 1.1), s_, (0, -.24, 0))
    pg = pig(H, (3.0, -1.2, 9.45), 1.05, .35); notes = []
    for j in range(17):
        o = ol(box((11.5, 6.4, .5), mat('#8fcf95' if j < 4 else ('#8aa6d8', '#7b98cc')[j % 2]), None, (random.uniform(-.18, .18), random.uniform(-.15, .15), 0), .05), .05); o.rotation_euler = (0, 0, random.uniform(-.03, .03)); ol(lathe([(0, -.03), (.13, -.03), (.13, .03), (0, .03)], W, o, (0, -3.22, 0), n=20), 0).rotation_euler = (math.pi/2, 0, 0); notes.append(o)
    for f in range(N):
        t = f/FPS; n = 17*ss(t, .35, T-.35); top = 0
        for j, o in enumerate(notes): u = cl(n-j); key(o, f, location=(o.location.x, o.location.y, .26+.53*j-(1-u)*.6 if u > 0 else -3)); top += .53*u
        key(H, f, location=(0, 0, top), rotation_euler=(0, .035*math.sin(t*4.2)*ss(t, .6, T), 0)); key(pg, f, location=(3.0, -1.2, 9.45+.25*abs(math.sin(t*5))*(t < 1.2))); u = ss(t, 0, T); aim(cam, f, (-7+6*u, -21-15*u, 2.2+5*u), (0, 0, 5.8+5.0*u), lens=30)
if SHOT == 'roofs':
    world('#3a4488', .75); sun((.7, -.5, .7), 1.3, .02); cam = camera(32); box((600, 600, .1), mat('#343c68'), None, (0, 0, -.05), 0); random.seed(8)
    cols = [mat(c) for c in ('#5b6aa8', '#6a5a94', '#4d6a9c', '#76608c')]; ro = [mat(c) for c in ('#a4573a', '#7a4c5a', '#4a5890')]; w0 = lit('#ffd27a', 1); hv = []
    def proto(c, r, l):
        g = [box((2.6, 2.2, 1.5), c, None, (0, 0, .75), 0)]; v = [(-1.6, -1.45, 1.45), (1.6, -1.45, 1.45), (1.6, 1.45, 1.45), (-1.6, 1.45, 1.45), (-1.0, 0, 2.5), (1.0, 0, 2.5)]; g.append(ol(mesh('r', v, [(0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5), (0, 3, 2, 1)], r, None, smooth=False), .06)); ol(g[0], .06)
        for x in (-.75, .75): g.append(box((.6, .05, .6), l, None, (x, -1.12, .85), 0))
        g.append(box((.5, .05, 1.0), mat('#3f2f3a'), None, (0, -1.12, .5), 0)); return g
    P = [proto(cols[i % 4], ro[i % 3], w0 if i % 6 == 0 else mat('#2a3058')) for i in range(12)]
    for a in range(-17, 18):
        for b in range(-4, 30):
            x, y = a*4.2+random.uniform(-.25, .25), b*5.4+(1.8 if b % 2 else 0)
            for o in P[random.randrange(12)]: q = bpy.data.objects.new('h', o.data); q.location = (x+o.location.x, y+o.location.y, o.location.z); [setattr(q.modifiers.new('ink', 'SOLIDIFY'), k2, v2) for k2, v2 in ()]; link(q); hv.append(q)
        if a % 3 == 0: box((1.0, 200, .06), mat('#4a5488'), None, (a*4.2+2.1, 60, .02), 0)
    for g in P:
        for o in g: o.location.z = -50
    for f in range(N): t = f/FPS; u = ss(t, 0, T); aim(cam, f, (2.1, -22+16*u, 5.0+30*u*u+1*u), (2.1, 2+20*u, 2.2-1.8*u), lens=30)
run(N, blur=False)
