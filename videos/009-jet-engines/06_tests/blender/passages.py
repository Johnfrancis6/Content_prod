"""009: the four 3D passages (D-136), cartoon with black outlines, own background, 24 fps.
SHOT=plane|blade|fan|engine  N=frames  HIT=second of the event, then argv: outdir width samples [frames]
Uses the 008 toolkit (videos/008-tesla-spacex/06_tests/blender/lib.py). bpy 5.3.1."""
import os, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "008-tesla-spacex/06_tests/blender"))
import math, random
from lib import *
SHOT = os.environ['SHOT']; N = int(os.environ['N']); HIT = float(os.environ.get('HIT', 1.5))
reset(toon=True); random.seed(7); INK = mat('#17130f'); W = mat('#f7f8fa'); GREY = mat('#c3c9d1'); MID = mat('#8a919d'); DARK = mat('#2a2e38'); YEL = mat('#f0b63f')
def ol(o, w=.03): outline(o, w); return o
def glow(h, s=1.0, a=1.0):
    """Flat colour, optionally see-through."""
    m = bpy.data.materials.new('g'); m.use_nodes = True; nt = m.node_tree; n = nt.nodes; n.clear(); out = n.new('ShaderNodeOutputMaterial'); e = n.new('ShaderNodeEmission'); e.inputs[0].default_value = rgb(h); e.inputs[1].default_value = s
    if a < 1:
        t = n.new('ShaderNodeBsdfTransparent'); mx = n.new('ShaderNodeMixShader'); mx.inputs[0].default_value = a; nt.links.new(t.outputs[0], mx.inputs[1]); nt.links.new(e.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], out.inputs['Surface'])
    else: nt.links.new(e.outputs[0], out.inputs['Surface'])
    return m
def ring(prof, m, p, n=64, w=.03): return ol(lathe(prof, m, p, n=n), w)
def rod(a, b, r, m, p=None):
    a, b = Vector(a), Vector(b); o = lathe([(0, 0), (r, 0), (r, (b-a).length), (0, (b-a).length)], m, p, tuple(a), n=16, smooth=False); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (b-a).to_track_quat('Z', 'Y'); return o
class Eng:
    """Fan seen from the front (-Y), radius about 1. s.hub turns; s.blades = loose parts; eyes and brows as in 2D."""
    def __init__(s, parent=None, blade='#8a919d', eyes=True, cradle=True, n=18):
        s.root = empty('eng', parent); f = s.f = empty('front', s.root); f.rotation_euler = (math.pi/2, 0, 0)
        s.cowl = ring([(.84, -.35), (.84, .12), (.9, .24), (.98, .26), (1.05, .18), (1.07, 0), (1.03, -.45), (.97, -.55), (.84, -.35)], GREY, f, w=.035)
        lathe([(0, -.3), (.85, -.3)], DARK, f, n=48)
        s.hub = empty('hub', f); s.blades = []
        for i in range(n):
            q = empty('q', s.hub); q.rotation_euler = (0, 0, 2*math.pi*i/n); v = []; fc = []
            for j in range(6):
                u = j/5; r = .2+.62*u; tw = .75-.45*u; wd = .055+.05*u; cx = -.10*math.sin(u*2.4)
                for k in (-1, 0, 1): v.append((cx+k*wd*math.cos(tw)*1.35, r, -.06+k*wd*math.sin(tw)*1.6+(.02 if k == 0 else 0)))
            for j in range(5):
                for k in (0, 1): a = j*3+k; fc.append((a, a+1, a+4, a+3))
            b = mesh('blade', v, fc, mat(blade), q); sd = b.modifiers.new('s', 'SOLIDIFY'); sd.thickness = .02; ol(b, .014); s.blades.append(b)
        ring([(0, .2), (.08, .19), (.17, .12), (.24, 0), (.24, -.1)], mat('#5d6470'), s.hub, n=32, w=.02)
        sp = tube(7, mat('#eef1f5'), .016, s.hub); setpts(sp, [((.03+.022*i)*math.cos(i*1.05), (.03+.022*i)*math.sin(i*1.05), .215-.0105*i*i*.28) for i in range(7)])
        s.eye = []; s.brow = []
        if eyes:
            for x in (-1, 1):
                e = empty('eye', s.root, (x*.31, -.24, .31)); blob((.225, .1, .26), INK, e, (0, .012, 0)); blob((.2, .1, .235), W, e); p = empty('p', e); blob((.085, .03, .1), INK, p, (0, -.095, -.02)); blob((.026, .012, .03), W, p, (.03, -.125, .03)); s.eye.append((e, p)); s.brow.append(tube(3, INK, .032, s.root))
        if cradle:
            for x in (-1, 1):
                for a, b in (((x*.95, 0, -.55), (x*1.1, -.3, -1.6)), ((x*.95, 0, -.55), (x*1.1, .4, -1.6)), ((x*1.15, -.3, -1.6), (x*.15, -.3, -1.6)), ((x*.95, 0, -.95), (x*.2, -.3, -1.6))): ol(rod(a, b, .05, YEL, s.root), .02)
            c = ol(box((.95, .2, .3), DARK, s.root, (0, -.28, -1.28)), .03); s.led = [box((.07, .02, .19), mat('#e23b34' if i < 4 else '#3a3f4a'), s.root, (-.4+i*.089, -.395, -1.28), 0) for i in range(10)]
    def face(s, f, look=(0, 0), wide=1, br=(0, .0)):
        for i, (e, p) in enumerate(s.eye):
            key(e, f, scale=(wide, 1, wide)); key(p, f, location=(look[0]*.08, 0, look[1]*.09)); sx = (-1, 1)[i]
            setpts(s.brow[i], [(sx*.14, -.33, .66+br[0]+br[1]), (sx*.32, -.35, .72+br[0]), (sx*.5, -.33, .66+br[0]-br[1])], f)
def floor(c, wall, y=3.2, z=-1.65): box((60, 60, .1), mat(c), loc=(0, 0, z-.05), bev=0); box((60, .2, 30), mat(wall), loc=(0, y, 10), bev=0); ol(box((60, .1, .5), mat('#6b727b'), loc=(0, y-.15, z+.25), bev=0), .03)
sun((.75, -.35, .4), 1.7); world('#ffffff', .75); cam = camera(60)

if SHOT == 'fan':
    floor('#6f757d', '#8f979e'); lamp = [blob((.22, .12, .16), mat('#f08a3a'), None, (x, 3, 2.9)) for x in (-3.2, 3.2)]
    for i in range(9): box((.9, .05, .3), mat('#858d95'), loc=(-6+i*1.6, 3.05, .4+(i*7 % 5)*.55), bev=0)
    e = Eng(blade='#33363f'); pr = []
    for i, b in enumerate(e.blades):
        a = 2*math.pi*i/18; pr.append((Vector((random.uniform(-2.2, 2.2), random.uniform(-1.8, 2.2), random.uniform(1.8, 6))), Vector([random.uniform(-7, 7) for _ in range(3)])))
    bits = [ol(box((random.uniform(.05, .16), .03, random.uniform(.08, .24)), mat('#33363f'), None, (0, -9, -9), 0), .014) for _ in range(34)]; bv = [(random.random()*6.28, random.uniform(1.2, 4.6), random.uniform(-4.5, -.4), [random.uniform(-9, 9) for _ in range(3)]) for _ in bits]
    smoke = [ol(blob((.3, .3, .3), W, None, (0, 0, 0), nu=24, nv=14), .03) for _ in range(12)]
    for f in range(N):
        t = f/FPS; a = max(0, t-HIT); hit = t >= HIT; q = 1-math.exp(-a*1.1)   # slows down in the air
        key(e.hub, f, rotation_euler=(0, 0, 9*t+7*t*t if not hit else 9*HIT+7*HIT*HIT+2.5*(1-math.exp(-a*3))))
        for b, (v, w) in zip(e.blades, pr): key(b, f, location=v*q*1.0, rotation_euler=[x*q for x in w])
        for b, (an, r, y, w) in zip(bits, bv): k = q*r; key(b, f, location=(k*math.cos(an), -.3+y*q, k*math.sin(an)-.9*q*q) if hit else (0, 9, -9), rotation_euler=[x*q for x in w])
        for i, o in enumerate(smoke): an = i*.523; k = .25+1.5*(1-math.exp(-a*4)); z = max(.001, 1.5*math.sin(math.pi*min(1, a/.75)**.7)) if hit else .001; key(o, f, location=(k*math.cos(an), -.45, k*math.sin(an)), scale=(z, z, z))
        sh = .012*min(1, t/HIT) if not hit else .11*math.exp(-a*5); e.face(f, look=(-.2, .1) if not hit else (0, -.1), wide=1+.06*t/HIT if not hit else 1.18, br=(0, .05) if not hit else (.12, .06))
        yaw = kf(t, (0, -.12), (HIT, .3), (N/FPS, -.42)); d = kf(t, (0, 8.6), (HIT, 6.6), (HIT+.5, 8.0), (N/FPS, 7.2)); aim(cam, f, (d*math.sin(yaw), -d*math.cos(yaw), .1-.7*ss(t, 0, HIT)), (0, 0, -.25), shake=sh)

if SHOT == 'engine':
    floor('#aebbb8', '#5fa39c', 4); ol(box((60, .6, .3), YEL, loc=(0, .3, 3.3), bev=0), .04)
    for x in (-5, 5): ol(box((2.8, .1, 1.7), W, loc=(x, 3.9, 1.6)), .05); box((2.5, .12, 1.4), mat('#a9d8f0'), loc=(x, 3.87, 1.6), bev=0)
    R = empty('R'); R.rotation_euler = (0, 0, 0); mods = []
    def mod(x): p = empty('m', R, (0, 0, 0)); a = empty('a', p); a.rotation_euler = (0, -math.pi/2, 0); mods.append((p, x)); return p, a   # local +z = -X (front of the engine)
    p, a = mod(-3.1); E = Eng(p, cradle=False); E.root.rotation_euler = (0, 0, -math.pi/2+.0)
    p, a = mod(-1.35)
    for i in range(5): z = .4-.2*i; ring([(.16, z-.05), (.72-.05*i, z-.05), (.72-.05*i, z+.05), (.16, z+.05)], MID if i % 2 else GREY, a, n=48, w=.018); [ol(box((.05, .03, .12), W, empty('q', a, (0, 0, z)), ((.72-.05*i)+.02, 0, 0), 0), .008) for _ in ()]
    for i in range(5):
        for k in range(20):
            z = .4-.2*i; r = .78-.05*i; an = k*math.pi/10; o = box((.13, .035, .09), mat('#dfe4ea'), a, (r*math.cos(an), r*math.sin(an), z), 0); o.rotation_euler = (0, 0, an)
    p, a = mod(.2); ring([(.3, -.45), (.62, -.45), (.74, -.2), (.74, .2), (.62, .45), (.3, .45)], mat('#c97b3f'), a, w=.03)
    for k in range(12): an = k*math.pi/6; o = ol(lathe([(0, -.1), (.07, -.1), (.07, .1), (0, .1)], mat('#ffb347'), a, (.76*math.cos(an), .76*math.sin(an), 0), 14), .015); o.rotation_euler = (math.pi/2, 0, an+math.pi/2)
    p, a = mod(1.6); T = empty('T', a)
    for i in range(3):
        z = .3-.3*i; ring([(.1, z-.07), (.5+.05*i, z-.07), (.5+.05*i, z+.07), (.1, z+.07)], mat('#5d6470'), T, n=48, w=.018)
        for k in range(24): an = k*math.pi/12; o = box((.2, .03, .12), GREY, T, ((.6+.05*i)*math.cos(an), (.6+.05*i)*math.sin(an), z), 0); o.rotation_euler = (.5, 0, an)
    p, a = mod(3.0); ring([(.0, -.75), (.12, -.6), (.3, 0), (.34, .4), (.0, .4)], MID, a, w=.025); ring([(.52, -.35), (.8, .4), (.86, .4), (.58, -.35), (.52, -.35)], GREY, a, w=.03)
    cable = [rod((0, 0, .9), (0, 0, 6), .02, INK, m[0]) for m in mods]; shaft = ol(rod((-.9, 0, 0), (2.4, 0, 0), .09, YEL, R), .02)
    case = ring([(.98, 1.6), (1.02, 1.0), (.9, -.6), (.8, -2.6), (.84, -2.6), (.94, -.6), (1.06, 1.0), (1.02, 1.6), (.98, 1.6)], W, empty('c', R), w=.035); ca = case.parent; ca.rotation_euler = (0, -math.pi/2, 0)
    for f in range(N):
        t = f/FPS; u = ss(t, HIT-.35, HIT+1.0)
        for i, (p, x) in enumerate(mods): x0 = -1.3+i*.72; key(p, f, location=(x0+(x*1.0-x0)*u, 0, .04*math.sin(t*3+i)*u))
        key(ca, f, location=(0, 0, 0+4.5*ss(t, HIT-.45, HIT+.55))); key(E.hub, f, rotation_euler=(0, 0, t*1.5)); key(T, f, rotation_euler=(0, 0, t*2)); E.face(f, look=(0, .1), wide=1+.12*u, br=(.08*u, .05))
        yaw = kf(t, (0, -.75), (HIT, -.55), (N/FPS, -.25)); d = kf(t, (0, 9.0), (HIT, 8.6), (HIT+1.1, 14.6), (N/FPS, 14.0)); lx = -.7*u; aim(cam, f, (lx+d*math.sin(yaw), -d*math.cos(yaw), 1.4), (lx, 0, .0), shake=.03*math.exp(-max(0, t-HIT)*4)*(t > HIT))

if SHOT == 'plane':
    floor('#a9b0b6', '#4a818d', 6, -1.5); ol(box((10.5, .1, 6.2), mat('#9fd4ee'), loc=(0, 5.8, 1.6), bev=0), .08); box((10.3, .12, 1.4), mat('#8fc07a'), loc=(0, 5.72, -.8), bev=0)
    for x in (-6, 6): ol(box((1.9, .2, 6.2), mat('#d8dee2'), loc=(x, 5.6, 1.6), bev=0), .05)
    R = empty('P'); parts = []
    def part(v, w=(0, 0, 0), d=0): p = empty('part', R); parts.append((p, Vector(v), Vector(w), d)); return p
    body = lathe([(0, -3.2), (.2, -3.12), (.33, -2.8), (.43, -2.4), (.5, -2), (.56, -1.5), (.59, -1), (.6, 0), (.6, 1.7), (.585, 2.1), (.55, 2.45), (.48, 2.78), (.38, 3.03), (.25, 3.22), (.12, 3.32), (0, 3.36)], W, R); body.rotation_euler = (0, math.pi/2, 0); ol(body, .04)
    for s in (-1, 1):
        for i in range(15): o = blob((.075, .03, .1), mat('#3f86b8'), R, (-1.9+i*.27, s*.585, .12), nu=16, nv=10)
        ol(blob((.24, .05, .13), mat('#4a6478'), R, (2.78, s*.36, .22), nu=20, nv=12), .02)
        box((5.2, .03, .05), mat('#4f8fd0'), R, (0, s*.592, -.1), 0)
    def slab(pts, th, m, p): v = [(x, y, z+q*th/2) for q in (-1, 1) for x, y, z in pts]; n = len(pts); return ol(mesh('slab', v, [tuple(range(n)), tuple(range(2*n-1, n-1, -1))]+[(i, (i+1) % n, n+(i+1) % n, n+i) for i in range(n)], m, p, smooth=False), .035)
    for s in (-1, 1):
        w = part((-.3, s*1.5, -.15), (s*.35, 0, 0), .0); slab([(.7, s*.45, -.25), (-.55, s*.45, -.25), (-1.35, s*3.6, .1), (-.85, s*3.6, .1)], .1, GREY, w)
        g = part((.9, s*1.2, -1.0+.42), (0, 0, s*.5), .12); n = empty('n', g, (.35, s*1.55, -.62)); n.rotation_euler = (0, math.pi/2, 0); ring([(.24, .5), (.31, .5), (.35, .2), (.32, -.4), (.2, -.75), (0, -.75)], MID, n, n=32); lathe([(0, .4), (.27, .4)], DARK, n, n=24); ol(blob((.1, .1, .16), W, n, (0, 0, .42), nu=20, nv=12), .015)
        h = part((-1.3, s*.8, .3), (0, 0, s*.4), .2); slab([(-2.45, s*.2, .15), (-2.95, s*.2, .15), (-3.3, s*1.35, .25), (-3.0, s*1.35, .25)], .07, GREY, h)
        dr = part((1.2, s*1.3, .3), (0, .6, s*1.2), .3); ol(box((.32, .05, .62), W, dr, (2.0, s*.6, .02)), .03)
        k = part((-.2, s*.9, 0), (0, 0, 0), .35); rod((-.4, s*.4, -.5), (-.4, s*.4, -1.25), .05, INK, k); wh = ol(blob((.2, .12, .2), DARK, k, (-.4, s*.4, -1.28), nu=24, nv=14), .02)
    v_ = part((-1.5, 0, 1.0), (0, -.5, 0), .1); fin = [(-2.3, .5), (-2.95, .3), (-3.6, 1.95), (-3.05, 1.95)]; vv = [(x, y*.05, z) for y in (-1, 1) for x, z in fin]; ol(mesh('fin', vv, [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], mat('#4f8fd0'), v_, smooth=False), .035)
    nw = part((.9, 0, 0), (0, 0, 0), .3); rod((2.3, 0, -.5), (2.3, 0, -1.25), .045, INK, nw); ol(blob((.18, .11, .18), DARK, nw, (2.3, 0, -1.3), nu=24, nv=14), .02)
    for i in range(6): st_ = part((-1.6+i*.65, -.5-.3*(i % 2), 1.5+.25*(i % 3)), (.4, .5, .6), .25+.05*i); ol(box((.24, .24, .09), mat('#d8443c'), st_, (0, 0, -.05)), .02); ol(box((.07, .24, .34), mat('#d8443c'), st_, (-.13, 0, .1)), .02)
    for f in range(N):
        t = f/FPS
        for p, v, w, d in parts:
            u = back(t, HIT+d*.6, HIT+d*.6+.7, 1.2); fl = Vector((0, 0, .05*math.sin(t*2.5+d*20)*cl(u))); key(p, f, location=v*u+fl, rotation_euler=[x*u*.6 for x in w])
        key(R, f, location=(0, 0, .12*ss(t, HIT-.2, HIT+.4)))
        yaw = kf(t, (0, -.1), (N/FPS, .75)); d = kf(t, (0, 14.2), (HIT, 13.0), (N/FPS, 17.0)); aim(cam, f, (d*math.sin(yaw), -d*math.cos(yaw), 1.5+1.0*ss(t, 0, 3)), (0, 0, .15), shake=.05*math.exp(-max(0, t-HIT)*5)*(t > HIT))

if SHOT == 'blade':
    world('#e8622a', 1.0); bg = glow('#d9481c'); 
    B = empty('B'); v = []; fc = []; nu, nv = 40, 16
    def sec(q, z, k=1.0):
        """Aerofoil section: thick nose at -x, thin tail at +x, bent; q in 0..1 around."""
        a = 2*math.pi*q; x = -.62*math.cos(a); th = .24*(1-((x+.35)/1.05)**2)*k if x > -.35 else .24*math.sqrt(max(0, 1-((x+.35)/.27)**2))*k
        y = (1 if a < math.pi else -1)*th+.35*(x*x)-.12; tw = .28*(z/3.2-.5); return (x*k*math.cos(tw)-y*math.sin(tw), x*math.sin(tw)+y*math.cos(tw), z)
    def skin(k, z0, z1, m, top=True):
        v = [sec(i/nu, z0+(z1-z0)*j/nv, k) for j in range(nv+1) for i in range(nu)]; f = [(j*nu+i, j*nu+(i+1) % nu, (j+1)*nu+(i+1) % nu, (j+1)*nu+i) for j in range(nv) for i in range(nu)]
        if top: f.append(tuple(range(nv*nu, nv*nu+nu)))
        return mesh('skin', v, f, m, B)
    ol(skin(1, 0, 3.2, GREY), .035); film = glow('#8fdcff', 1.0, .34); F = skin(1.32, .02, 3.32, film, False)
    ol(box((1.9, 1.0, .3), MID, B, (0, 0, -.12)), .035); ol(box((1.4, .8, .5), mat('#6d7480'), B, (0, 0, -.5)), .035)
    AIR = glow('#4fc0ff'); jets = []
    for j in range(7):
        for q in (.06, .16, .27, .73, .84, .94):
            z = .35+.42*j; p = Vector(sec(q, z)); q2 = Vector(sec(q+.001, z)); nrm = Vector((p.x+.05, p.y*2.2, 0)).normalized(); o = blob((.045, .045, .045), INK, B, tuple(p), nu=14, nv=8); tl = (1 if q < .5 else -1)
            k = 0.1; pts = [p, Vector(sec(q+tl*.035, z+.05, 1.12)), Vector(sec(q+tl*.09, z+.12, 1.2)), Vector(sec(min(.49, q+.16) if tl > 0 else max(.51, q-.16), z+.2, 1.22))]; c = tube(4, AIR, .026, B); setpts(c, pts); jets.append((c, j*.09+random.random()*.12))
    inn = [ol(blob((.07, .07, .16), AIR, B, (0, 0, 0), nu=16, nv=10), .0) for _ in range(0)]
    hot = [blob((.55+random.random()*.6, .03, .03), glow('#ffd25e' if i % 2 else '#fff0b0', 1.1), None, (0, 0, 0), nu=10, nv=8) for i in range(60)]; hp = [(random.uniform(-9, 9), random.choice((-1, 1))*random.uniform(1.0, 5.5), random.uniform(-1.6, 4.6), random.uniform(7, 11)) for _ in hot]
    for f in range(N):
        t = f/FPS; u = ss(t, HIT, HIT+1.2)
        for o, (x, y, z, sp) in zip(hot, hp): key(o, f, location=(((x+sp*t+9) % 18)-9, y, z))
        for c, d in jets: c.data.bevel_factor_end = cl((t-HIT*.55-d)/.55); c.data.keyframe_insert('bevel_factor_end', frame=f)
        key(F, f, scale=(1, 1, max(.001, u)))
        yaw = kf(t, (0, -.55), (N/FPS, 1.25)); d = kf(t, (0, 11.6), (HIT, 8.2), (N/FPS, 10.8)); z = kf(t, (0, 1.5), (HIT, 1.95), (N/FPS, 1.6)); aim(cam, f, (d*math.sin(yaw), -d*math.cos(yaw), z+.5), (0, 0, z-.1))
run(N, blur=False)
