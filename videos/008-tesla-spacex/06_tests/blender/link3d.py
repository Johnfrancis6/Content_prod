"""008 hook, 0:06.4 to 0:09.7 in 3D with black outlines: starts on the 2D framing, turns around the towers, the chains snap, ends on Musk's face in the 2D framing.
argv: outdir width samples [frames]. Transparent film (the sky is added in 2D)."""
import lib, math, random
from lib import *
from lib import _m
reset(toon=True); N = 80; SNAP = float(__import__('os').environ.get('SNAP', 1.6)); random.seed(4)
world('#ffffff', .7); INK = mat('#17130f')
box((90, 40, .4), mat('#8f8f98'), loc=(0, 0, -.62), bev=0); box((90, 9, .4), mat('#d6cfb2'), loc=(0, 3.2, -.2), bev=0)
for i in range(46):                                                       # far city
    x = -44+i*1.95; h = 2.5+random.random()*5; box((1.5, 1.2, h), mat('#93c0de'), loc=(x, 13+random.random()*5, h/2), bev=0)
def tower(x, w, h, cols, rows, front, dark, sign=None):
    p = empty('tower', None, (x, 0, 0)); d = 1.9
    b = box((w, d, h), mat(front), p, (0, 0, h/2), .02); outline(b, .05)
    r = box((w+.3, d+.3, .34), mat(dark), p, (0, 0, h+.05), .02); outline(r, .05)
    fh = (h-.25)/rows
    for j in range(rows):
        if j: box((w+.02, d+.02, .05), INK, p, (0, 0, .1+j*fh), 0)
        for i in range(cols):
            if j == 0 and i == cols//2: continue
            c = -w/2+w*(i+.5)/cols; z = .1+(j+.52)*fh
            box((w/cols*.74, .05, fh*.62), INK, p, (c, -d/2-.01, z), 0); box((w/cols*.62, .07, fh*.48), mat('#a9cfe4'), p, (c, -d/2-.02, z), 0)
        for s in (-1, 1):
            for c in (-.45, .45): box((.05, .6, fh*.62), INK, p, (s*(w/2+.01), c, .1+(j+.52)*fh), 0); box((.07, .48, fh*.48), mat('#93bcd4'), p, (s*(w/2+.02), c, .1+(j+.52)*fh), 0)
    box((w/cols*.8, .07, fh*.8), INK, p, (w*(cols//2+.5)/cols-w/2, -d/2-.01, .1+fh*.4), 0); box((w/cols*.66, .09, fh*.72), mat('#7a4a2c'), p, (w*(cols//2+.5)/cols-w/2, -d/2-.02, .1+fh*.37), 0)
    if sign:
        for s in (-.6, .6): box((.09, .09, .5), INK, p, (s, 0, h+.35), 0)
        b = box((2.1, .16, .72), mat('#fffdf5'), p, (0, 0, h+.78), .05); outline(b, .04); text(sign[0], .52, mat(sign[1]), p, (0, -.1, h+.78))
    return p
T = tower(-4.2, 2.9, 4.75, 4, 7, '#e8604f', '#a83a33', ('Tesla', '#d5281f')); X = tower(4.2, 2.9, 4.75, 4, 7, '#5f93dd', '#3f69ad', ('SpaceX', '#1c4a9a')); tower(0, 2.2, 2.65, 3, 4, '#ecdcb0', '#c2a878')
M = Char(coat='#1b1b1f', shirt='#ffffff', badge=('MUSK', '#d5281f')); K = 1.9; M.root.scale = (K,)*3
for o in list(M.root.children_recursive):
    if o.type == 'MESH' and max(o.dimensions) > .09 and min(o.dimensions) > .03 and o.parent.name[:3] not in ('eye', 'lid', 'pp.', 'bad'): outline(o, .017)
# chains: 2 x 9 links
G = mat('#a9adb8')
def linkmesh():
    v = []; f = []; nu, nv = 20, 8
    for i in range(nu):
        a = 2*math.pi*i/nu; c = Vector((.13*math.cos(a)+(.08 if math.cos(a) > 0 else -.08), 0, .12*math.sin(a))); n = Vector((math.cos(a), 0, math.sin(a)))
        for j in range(nv): b = 2*math.pi*j/nv; v.append(tuple(c+n*.042*math.cos(b)+Vector((0, .042*math.sin(b), 0))))
    for i in range(nu):
        for j in range(nv): f.append((i*nv+j, ((i+1) % nu)*nv+j, ((i+1) % nu)*nv+(j+1) % nv, i*nv+(j+1) % nv))
    return v, f
LV, LF = linkmesh(); C = [[mesh('l', LV, LF, G) for _ in range(7)] for _ in (0, 1)]
for r in C:
    for o in r: outline(o, .03); o.rotation_mode = 'QUATERNION'
V = [[(Vector((s*(.4+random.random()*2.2), -2.5-random.random()*4.5, 1.5+random.random()*4)), Vector((random.uniform(-9, 9), random.uniform(-9, 9), random.uniform(-9, 9)))) for _ in range(7)] for s in (1, -1)]
burst = [blob((.09, .09, .09), mat('#fff3c9' if i % 2 else '#ff9d2e')) for i in range(16)]
sun((.7, -.35, .4), 1.7)
cam = camera(85); B0 = 2.7
def chain(side, k, i, t):
    s = (-1, 1)[side]; a = Vector((s*(2.68-.25*k), -.3, 4.72-.02*k)); b = Vector((s*(1.0-.12*k), -.45, 4.28+.1*k)); u = (i+.5)/7; sag = .5*(1-k)
    f = lambda u: a+(b-a)*u-Vector((0, 0, sag*4*u*(1-u))); return f(u), (f(u+.03)-f(u-.03))
for f in range(N):
    t = f/FPS; k = ss(t, .35, SNAP-.05); a = t-SNAP; sn = a >= 0
    strain = .02*math.sin(t*46)*k*(not sn)
    lean = .10*k if not sn else .10*math.cos(a*11)*math.exp(-a*3.2)
    key(T, f, rotation_euler=(0, lean+strain*.3, 0)); key(X, f, rotation_euler=(0, -lean-strain*.3, 0))
    for sd in (0, 1):
        for i, o in enumerate(C[sd]):
            p, d = chain(sd, k, i, t); q = d.to_track_quat('X', 'Z')
            if i % 2: q = q @ Euler((math.pi/2, 0, 0)).to_quaternion()
            if sn:
                p0, d0 = chain(sd, 1, i, SNAP); v, w = V[sd][i]; p = p0+v*a+Vector((0, 0, -4.5*a*a)); q = Euler(tuple(w*a)).to_quaternion() @ q
            key(o, f, location=p, rotation_quaternion=q)
    for i, o in enumerate(burst):
        an = i*2*math.pi/16; u = cl(a/.45) if sn else 0; s = (-1, 1)[i % 2]; r = 1.5*(1-(1-u)**3)
        key(o, f, location=(s*1.75+r*math.cos(an), -.8, 4.5+r*math.sin(an)), scale=(max(.001, 1.5*math.sin(math.pi*u**.6) if 0 < u < 1 else 0),)*3)
    hx = (1.0-.12*k)/K; hz = (4.28+.1*k-B0)/K; af = ss(a, 0, .3) if sn else 0; sh = ss(a, .55, .9) if sn else 0
    hR = kf(af, (0, (-hx, -.22, hz)), (1, (-.42, -.1, .40))); hL = kf(af, (0, (hx, -.22, hz)), (1, (.42, -.1, .40)))
    j = .16*math.exp(-a*5)*abs(math.sin(a*13)) if sn else 0
    M.pose(f, x=strain, y=-.1, z=B0+j, sq=(.05*k if not sn else -.08*math.exp(-a*9)), side=strain*2, look=(0, 0) if not sn else (0, .05), lid=(.45-.1*k) if not sn else .02, brow=((-.2, .5) if not sn else (.9, .9)), browt=((-.9, .2) if not sn else (-.7, -.7)), smile=.8*(1-k*.5) if not sn else -.5, skew=.6*(not sn), mo=(0 if not sn else kf(a, (0, 0), (.12, .85), (.9, .7), (1.4, .15))), hR=hR, hL=hL, dR=None, dL=None)
    # camera: 2D framing -> low three-quarter turn -> face
    c = kf(t, (0, 0.), (SNAP, 1.)); e = ss(t, SNAP+.12, 3.0); yaw = .62*c*(1-e); el = .02+.0*c-.13*c*(1-e); dist = 37.8*(1-.40*c); dist += (19.6-dist)*e; tz = 3.32+.55*c; tz += (4.42-tz)*e
    aim(cam, f, (dist*math.sin(yaw)*math.cos(el), -dist*math.cos(yaw)*math.cos(el), tz+dist*math.sin(el)), (0, 0, tz), shake=(.10*math.exp(-a*7) if sn else 0))
r = bpy.context.scene.render; r.film_transparent = True; r.image_settings.color_mode = 'RGBA'
run(N, blur=False)
