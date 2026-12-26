"""Small Blender toolkit for the 008 trials: sticker characters in 3D, sets, render. Needs bpy 5.3.1."""
import bpy, bmesh, math, sys, time, os
from mathutils import Vector, Matrix, Euler
FPS = 24
TOON = False
_m = {}

def reset(toon=False):
    global TOON
    TOON = toon; _m.clear()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.edit.keyframe_new_interpolation_type = 'LINEAR'

def rgb(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return [x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c] + [1]

def mat(h, rough=.45, emit=0):
    k = (h, rough, emit)
    if k in _m: return _m[k]
    m = bpy.data.materials.new(h); m.use_nodes = True
    nt = m.node_tree; n = nt.nodes; n.clear()
    out = n.new('ShaderNodeOutputMaterial')
    if TOON:
        t = n.new('ShaderNodeBsdfToon'); t.inputs['Color'].default_value = rgb(h)
        t.inputs['Size'].default_value = .75; t.inputs['Smooth'].default_value = .04
        e = n.new('ShaderNodeEmission'); e.inputs['Color'].default_value = rgb(h); e.inputs['Strength'].default_value = .5
        a = n.new('ShaderNodeAddShader'); nt.links.new(t.outputs[0], a.inputs[0]); nt.links.new(e.outputs[0], a.inputs[1])
        nt.links.new(a.outputs[0], out.inputs['Surface'])
    else:
        b = n.new('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = rgb(h); b.inputs['Roughness'].default_value = rough
        if emit: b.inputs['Emission Color'].default_value = rgb(h); b.inputs['Emission Strength'].default_value = emit
        nt.links.new(b.outputs[0], out.inputs['Surface'])
    _m[k] = m; return m

def ink():
    if 'ink' in _m: return _m['ink']
    m = bpy.data.materials.new('ink'); m.use_nodes = True; nt = m.node_tree; n = nt.nodes; n.clear()
    out = n.new('ShaderNodeOutputMaterial'); g = n.new('ShaderNodeNewGeometry'); tr = n.new('ShaderNodeBsdfTransparent')
    e = n.new('ShaderNodeEmission'); e.inputs['Color'].default_value = rgb('#15120f'); mx = n.new('ShaderNodeMixShader')
    lp = n.new('ShaderNodeLightPath'); mm = n.new('ShaderNodeMath'); mm.operation = 'MAXIMUM'  # the shell must not shade its own object
    nt.links.new(g.outputs['Backfacing'], mm.inputs[0]); nt.links.new(lp.outputs['Is Shadow Ray'], mm.inputs[1]); nt.links.new(mm.outputs[0], mx.inputs[0]); nt.links.new(e.outputs[0], mx.inputs[1]); nt.links.new(tr.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], out.inputs['Surface']); _m['ink'] = m; return m

def outline(o, w=.02):
    """Inverted hull: a black shell drawn only on its far side."""
    if o.type != 'MESH': return
    o.data.materials.append(ink())
    s = o.modifiers.new('ink', 'SOLIDIFY'); s.thickness = w; s.offset = 1; s.use_flip_normals = True
    s.material_offset = 1; s.use_rim = False

def link(o, parent=None, m=None):
    bpy.context.collection.objects.link(o)
    if parent: o.parent = parent
    if m: o.data.materials.append(m)
    return o

def empty(name, parent=None, loc=(0, 0, 0)):
    o = bpy.data.objects.new(name, None); o.location = loc; return link(o, parent)

def mesh(name, v, f, m, parent=None, loc=(0, 0, 0), smooth=True):
    me = bpy.data.meshes.new(name); me.from_pydata(v, [], f); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); me.update()
    if smooth: me.polygons.foreach_set('use_smooth', [True]*len(me.polygons))
    o = bpy.data.objects.new(name, me); o.location = loc; return link(o, parent, m)

def sup(d, dims, p):
    r = sum(abs(c)**p for c in d)**(-1/p); return [d[i]*r*dims[i] for i in range(3)]

def blob(dims, m, parent=None, loc=(0, 0, 0), p=2, nu=48, nv=28, el0=-math.pi/2, name='blob'):
    """Super-ellipsoid: p=2 sphere, higher = squarer."""
    v = []; f = []
    for j in range(nv+1):
        el = el0 + (math.pi/2-el0)*j/nv
        for i in range(nu):
            a = 2*math.pi*i/nu; d = (math.cos(el)*math.cos(a), math.cos(el)*math.sin(a), math.sin(el))
            v.append(sup(d, dims, p))
    for j in range(nv):
        for i in range(nu):
            k = (i+1) % nu; f.append((j*nu+i, j*nu+k, (j+1)*nu+k, (j+1)*nu+i))
    return mesh(name, v, f, m, parent, loc)

def lathe(prof, m, parent=None, loc=(0, 0, 0), n=48, smooth=True):
    v = [(r*math.cos(2*math.pi*i/n), r*math.sin(2*math.pi*i/n), z) for r, z in prof for i in range(n)]
    f = [(j*n+i, j*n+(i+1) % n, (j+1)*n+(i+1) % n, (j+1)*n+i) for j in range(len(prof)-1) for i in range(n)]
    return mesh('lathe', v, f, m, parent, loc, smooth)

def box(dims, m, parent=None, loc=(0, 0, 0), bev=.02):
    x, y, z = [d/2 for d in dims]
    v = [(sx*x, sy*y, sz*z) for sz in (-1, 1) for sy in (-1, 1) for sx in (-1, 1)]
    f = [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)]
    o = mesh('box', v, f, m, parent, loc, False)
    if bev:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bev; b.segments = 3
    return o

def tube(n, m, w=.03, parent=None):
    c = bpy.data.curves.new('tube', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = w; c.bevel_resolution = 4; c.use_fill_caps = True; c.resolution_u = 10
    s = c.splines.new('BEZIER'); s.bezier_points.add(n-1)
    return link(bpy.data.objects.new('tube', c), parent, m)

def setpts(o, pts, f=None):
    bp = o.data.splines[0].bezier_points; P = [Vector(p) for p in pts]
    for i, b in enumerate(bp):
        a, c = P[max(0, i-1)], P[min(len(P)-1, i+1)]; t = (c-a)*(.3 if 0 < i < len(P)-1 else .33)
        b.co = P[i]; b.handle_left = P[i]-t*.55; b.handle_right = P[i]+t*.55
        if f is not None:
            for k in ('co', 'handle_left', 'handle_right'): b.keyframe_insert(k, frame=f)

FONT = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
def text(s, size, m, parent=None, loc=(0, 0, 0), rot=(math.pi/2, 0, 0), ext=.004):
    c = bpy.data.curves.new('t', 'FONT'); c.body = s; c.size = size; c.extrude = ext; c.align_x = 'CENTER'; c.align_y = 'CENTER'
    if os.path.exists(FONT): c.font = bpy.data.fonts.load(FONT, check_existing=True)
    o = bpy.data.objects.new('t', c); o.location = loc; o.rotation_euler = rot; return link(o, parent, m)

# ---------- motion helpers
def cl(x): return max(0, min(1, x))
def ss(t, a, b): x = cl((t-a)/(b-a)); return x*x*(3-2*x)
def out(t, a, b): x = cl((t-a)/(b-a)); return 1-(1-x)**3
def back(t, a, b, k=1.7): x = cl((t-a)/(b-a))-1; return x*x*((k+1)*x+k)+1
def kf(t, *ks):
    """ks = (time, value)…; eased between keys; values are numbers or tuples."""
    if t <= ks[0][0]: return ks[0][1]
    for (a, u), (b, v) in zip(ks, ks[1:]):
        if t <= b:
            k = ss(t, a, b); return tuple(p+(q-p)*k for p, q in zip(u, v)) if isinstance(u, tuple) else u+(v-u)*k
    return ks[-1][1]
def blink(t, *at): return max([0]+[1-abs(t-a)/.09 for a in at if abs(t-a) < .09])
def key(o, f, **kw):
    for k, v in kw.items(): setattr(o, k, v); o.keyframe_insert(k, frame=f)

# ---------- character
HD = (.45, .39, .5); HP = 2.7
def face_y(x, z): return -HD[1]*max(0, 1-abs(x/HD[0])**HP-abs(z/HD[2])**HP)**(1/HP)

class Char:
    """Channel sticker (big square head, stick limbs) in 3D. Faces -Y; its right hand is on -X."""
    def __init__(s, skin='#f3c4a2', hair='#4a2e1a', coat='#1d1d22', shirt='#f4f4f4', hand=None, tie=None, badge=None, stripe=None, seated=False, bald=False, limb='#17171a'):
        s.seated = seated
        s.root = empty('root'); s.body = empty('body', s.root); s.head = empty('head', s.body, (0, 0, 1.33))
        K = mat('#151212', .35); S = mat(skin, .5); C = mat(coat, .6)
        blob((.25, .19, .33), C, s.body, (0, 0, .67), 3.2)
        blob((.09, .05, .12), mat(shirt), s.body, (0, -.155, .88), 2)
        if stripe:
            blob((.256, .196, .03), mat(stripe), s.body, (0, 0, .62), 4)
        if tie: blob((.03, .03, .13), mat(tie), s.body, (0, -.187, .82), 2)
        if badge:
            b = empty('badge', s.body, (.0, -.205, .66)); w = .3
            box((w, .015, .15), mat('#ffffff'), b, bev=.006); box((w, .017, .04), mat(badge[1]), b, (0, 0, .057), .004)
            text(badge[0], .066, mat('#111111'), b, (0, -.01, -.018))
        blob(HD, S, s.head, p=HP, nu=72, nv=44)
        for x in (-1, 1): blob((.05, .07, .1), S, s.head, (x*.455, .02, -.03))
        blob((.05, .07, .055), S, s.head, (0, face_y(0, -.1)-.02, -.1))
        for x in (-1, 1): blob((.075, .012, .045), mat('#f0a08a', .7), s.head, (x*.27, face_y(.27, -.15)+.002, -.15))
        if not bald: s._hair(mat(hair, .4))
        s.eyes = []
        for x in (-1, 1):
            e = empty('eye', s.head, (x*.145, face_y(.145, .06)+.055, .06))
            blob((.115, .1, .13), K, e, (0, .012, 0)); blob((.103, .1, .118), mat('#ffffff', .2), e)
            p = empty('pp', e); blob((.044, .02, .05), K, p, (0, -.097, 0)); blob((.012, .008, .014), mat('#ffffff', .2, 1), p, (.014, -.117, .018))
            lid = empty('lid', e); blob((.112, .112, .127), S, lid, el0=0, nv=14); s.eyes.append((e, p, lid))
        s.brow = [tube(3, mat(hair if not bald else '#333333'), .023, s.head) for _ in (0, 1)]
        s.mouth = tube(5, K, .013, s.head)
        s.open = blob((.09, .03, .075), mat('#3a0f12'), s.head, (0, face_y(0, -.27), -.27))
        L = mat(limb, .5); s.arm = [tube(3, L, .034, s.root) for _ in (0, 1)]; s.hand = []
        H = mat(hand or skin, .5)
        for x in (-1, 1):
            h = empty('hand', s.root); blob((.05, .068, .085), H, h, (0, 0, .055)); blob((.024, .024, .05), H, h, (0, -.06, .045)).rotation_euler = (.6, 0, 0)
            lathe([(.04, -.03), (.047, -.02), (.047, .015), (.04, .02)], mat(shirt), h); s.hand.append(h)
        if not seated:
            s.leg = [tube(3, L, .036, s.root) for _ in (0, 1)]
            s.foot = [blob((.075, .13, .055), K, s.root, el0=-.35) for _ in (0, 1)]
    def _hair(s, m):
        nu, nv = 96, 26; v = []; f = []
        def line(a):
            b = abs(a)
            return kf(b, (0, .56), (.3, .6), (.5, .72), (.8, .54), (1.12, .05), (1.4, -.02), (1.75, .1), (2.2, -.35), (3.2, -.45))
        for j in range(nv+1):
            for i in range(nu):
                a = -math.pi+2*math.pi*i/nu; e0 = line(a); q = j/nv; el = e0+(math.pi/2-e0)*q
                d = (math.sin(a)*math.cos(el), -math.cos(a)*math.cos(el), math.sin(el)); x, y, z = sup(d, HD, HP)
                up = cl(z/.5); front = cl(-y/.39); k = 1.05+.03*math.sin(math.pi*min(1, q*1.4))
                ridge = .010*math.sin(x*34+y*7)*up
                v.append((x*k+.05*up*up+.0, y*k-.035*front*up, z*(k+.02)+(.1+.05*front)*up**3*(1+.35*x/.45)+ridge))
        for j in range(nv):
            for i in range(nu): k = (i+1) % nu; f.append((j*nu+i, j*nu+k, (j+1)*nu+k, (j+1)*nu+i))
        o = mesh('hair', v, f, m, s.head); sd = o.modifiers.new('s', 'SOLIDIFY'); sd.thickness = .055; sd.offset = 0
        b = o.modifiers.new('ss', 'SUBSURF'); b.levels = b.render_levels = 1
    def pose(s, f, x=0, y=0, z=0, yaw=0, bob=0, lean=0, side=0, sq=0, hy=0, hp=0, hr=0, look=(0, 0), lid=.25, brow=(0, 0), browt=(0, 0), smile=.3, skew=0, mo=0, hR=(-.36, -.04, .42), hL=(.36, -.04, .42), elR=None, elL=None, dR=None, dL=None, feet=None):
        key(s.root, f, location=(x, y, z), rotation_euler=(0, 0, yaw))
        key(s.body, f, location=(0, 0, bob), rotation_euler=(lean, side, 0), scale=(1+sq*.5, 1+sq*.5, 1-sq))
        key(s.head, f, rotation_euler=(hp, hr, hy))
        for i, (e, p, l) in enumerate(s.eyes):
            key(p, f, rotation_euler=(look[1]*.5, 0, look[0]*.55)); q = lid[i] if isinstance(lid, tuple) else lid
            key(l, f, rotation_euler=(-.95+1.55*q+.0, 0, 0))
        for i, o in enumerate(s.brow):
            sx = (-1, 1)[i]; h = .225+brow[i]*.07; t = browt[i]*.05; pts = []
            for u, dz in ((.055, -t), (.145, .022), (.235, t)): pts.append((sx*u, face_y(sx*u, h)-.014, h+dz))
            setpts(o, pts, f)
        pts = []
        for u in (-1, -.5, 0, .5, 1):
            xx = u*(.12-.05*mo); zz = -.28+smile*.04*(u*u-.35)*2+skew*u*.03; pts.append((xx, face_y(xx, zz)-.006, zz))
        setpts(s.mouth, pts, f)
        key(s.open, f, scale=(.75+.25*mo, 1, max(.01, mo)), location=(0, face_y(0, -.27)+(.0 if mo > .03 else .06), -.28))
        B = Matrix.Translation((0, 0, bob)) @ Euler((lean, side, 0)).to_matrix().to_4x4()
        for i, (h, el, d) in enumerate(((hR, elR, dR), (hL, elL, dL))):
            sx = (-1, 1)[i]; sh = B @ Vector((sx*.22, 0, .9*(1-sq*.6))); h = Vector(h)
            if el is None:
                mid = (sh+h)/2; L = (h-sh).length; sl = max(0, .62-L)*.6; el = mid+Vector((sx*sl, .02, -sl*.75-.02))
            el = Vector(el); setpts(s.arm[i], (sh, el, h), f)
            dr = Vector(d) if d else (h-el); q = dr.to_track_quat('Z', 'X' if abs(dr.normalized().z) > .9 else 'Y')
            s.hand[i].rotation_mode = 'QUATERNION'; key(s.hand[i], f, location=h, rotation_quaternion=q)
        if not s.seated:
            feet = feet or (((-.12, -.02, 0), 0), ((.12, -.02, 0), 0))
            for i, (p, r) in enumerate(feet):
                sx = (-1, 1)[i]; hip = B @ Vector((sx*.11, 0, .38)); p = Vector(p); an = p+Vector((0, .03, .07))
                k = (hip+an)/2+Vector((sx*.01, -.05-.35*max(0, .3-(hip-an).length), 0)); setpts(s.leg[i], (hip, k, an), f)
                key(s.foot[i], f, location=p+Vector((0, -.03, .022)), rotation_euler=(r, 0, 0))

# ---------- props
def car(m, parent=None):
    """Generic electric saloon, no logo. Nose toward -X, length about 2."""
    r = empty('car', parent)
    prof = [(-1, .2), (-1.02, .36), (-.93, .47), (-.5, .56), (-.18, .8), (.22, .84), (.62, .68), (.95, .58), (1, .4), (.97, .2)]
    def ext(pr, w, mm, iw=0):
        n = len(pr); v = [(x, sy*(w-(iw if z > .57 else 0)), z) for sy in (-1, 1) for x, z in pr]
        f = [tuple(range(n))[::-1], tuple(range(n, 2*n))]+[(i, (i+1) % n, n+(i+1) % n, n+i) for i in range(n)]
        f = [tuple(reversed(q)) for q in f]
        o = mesh('ext', v, f, mm, r, smooth=False); b = o.modifiers.new('b', 'BEVEL'); b.width = .05; b.segments = 4
        o.modifiers.new('w', 'WEIGHTED_NORMAL'); return o
    ext(prof, .43, m, .07)
    G = mat('#20303c', .1)
    ext([(-.42, .585), (-.17, .775), (.2, .81), (.52, .69), (.6, .585)], .372, G)
    v = [(-.505, y*.31, .575) for y in (-1, 1)]+[(-.2, y*.29, .805) for y in (-1, 1)]; mesh('ws', v, [(0, 2, 3, 1)], G, r, (-.022, 0, .012), False)
    for x in (-.6, .62):
        for y in (-1, 1):
            w = lathe([(.0, -.06), (.17, -.06), (.19, -.03), (.19, .03), (.17, .06), (0, .06)], mat('#17171a', .7), r, (x, y*.4, .19)); w.rotation_euler = (math.pi/2, 0, 0)
            h = lathe([(.0, -.07), (.11, -.07), (.11, .07), (0, .07)], mat('#d7dde2', .3), r, (x, y*.4, .19)); h.rotation_euler = (math.pi/2, 0, 0)
    for y in (-1, 1): blob((.05, .1, .035), mat('#fff6d8', .2, 1.2), r, (-.96, y*.27, .42))
    return r
def rocket(m, parent=None, acc='#20242b'):
    """Generic rocket, no logo, about 2 high."""
    r = empty('rocket', parent)
    lathe([(0, .16), (.2, .16), (.235, .3), (.25, .8), (.245, 1.25), (.2, 1.62), (.11, 1.88), (.03, 1.99), (0, 2)], m, r)
    lathe([(.2505, .5), (.262, .52), (.262, .62), (.2505, .64)], mat(acc), r)
    lathe([(0, 0), (.15, 0), (.09, .17), (0, .17)], mat('#5a6069', .3), r)
    w = lathe([(.0, -.03), (.09, -.03), (.115, 0), (.09, .03), (.075, .035), (0, .02)], mat('#2f86d8', .15), r, (0, -.245, 1.2)); w.rotation_euler = (math.pi/2, 0, 0)
    for i in range(4):
        a = math.pi/4+i*math.pi/2; v = [(x, y*.025, z) for y in (-1, 1) for x, z in ((.2, .75), (.47, .28), (.47, .02), (.2, .24))]
        o = mesh('fin', v, [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], mat(acc), r, smooth=False); o.rotation_euler = (0, 0, a)
        b = o.modifiers.new('b', 'BEVEL'); b.width = .015; b.segments = 2
    return r
def plant(loc, parent=None, s=1):
    r = empty('plant', parent, loc); r.scale = (s, s, s); lathe([(0, 0), (.14, 0), (.19, .32), (.21, .32), (.21, .37), (0, .35)], mat('#e8833a'), r)
    for i in range(11):
        a = i*2.4; q = .25+.5*(i % 4)/4; b = blob((.055, .016, .3), mat('#2f9e57' if i % 2 else '#3fb56a'), r, (.16*math.cos(a)*q*2, .16*math.sin(a)*q*2, .62+.08*(i % 3))); b.rotation_euler = (-q*math.sin(a), q*math.cos(a), a)

# ---------- light, camera, render
def area(loc, tgt, e, size, col='#ffffff'):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = e; l.size = size; l.color = rgb(col)[:3]
    o = bpy.data.objects.new('a', l); o.location = loc; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return link(o)
def sun(rot, e, ang=.05):
    l = bpy.data.lights.new('s', 'SUN'); l.energy = e; l.angle = ang; o = bpy.data.objects.new('s', l); o.rotation_euler = rot; return link(o)
def world(h, s=1):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; b = w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground')
    b.inputs[0].default_value = rgb(h); b.inputs[1].default_value = s
def camera(lens=45, dof=None):
    c = bpy.data.cameras.new('c'); c.lens = lens; o = link(bpy.data.objects.new('c', c)); o.rotation_mode = 'QUATERNION'; bpy.context.scene.camera = o
    if dof: c.dof.use_dof = True; c.dof.aperture_fstop = dof
    return o
def aim(cam, f, p, t, lens=None, roll=0, shake=0):
    p = Vector(p); t = Vector(t); s = Vector((math.sin(f*2.9), 0, math.cos(f*3.7)))*shake
    q = (t-p).to_track_quat('-Z', 'Y'); key(cam, f, location=p+s, rotation_quaternion=q)
    if cam.data.dof.use_dof: cam.data.dof.focus_distance = (t-p).length; cam.data.dof.keyframe_insert('focus_distance', frame=f)
    if lens: cam.data.lens = lens; cam.data.keyframe_insert('lens', frame=f)

def run(n, blur=True):
    """argv: outdir width samples [frames as a,b,c | start-end]"""
    d, w, sm = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); s = bpy.context.scene; os.makedirs(d, exist_ok=True)
    a = sys.argv[4] if len(sys.argv) > 4 else f'0-{n-1}'
    fr = [int(x) for x in a.split(',')] if '-' not in a else range(int(a.split('-')[0]), int(a.split('-')[1])+1)
    s.render.engine = 'CYCLES'; c = s.cycles; c.samples = sm; c.use_denoising = True; c.max_bounces = 3; c.diffuse_bounces = 1; c.glossy_bounces = 1; c.transparent_max_bounces = 12
    c.use_adaptive_sampling = True; c.adaptive_threshold = .05; c.sample_clamp_indirect = 3
    s.render.use_persistent_data = True; s.render.use_motion_blur = blur; s.render.motion_blur_shutter = .4
    s.render.resolution_x = w; s.render.resolution_y = w*9//16; s.render.fps = FPS; s.view_settings.view_transform = 'Standard'
    s.render.image_settings.file_format = 'PNG'
    for f in fr:
        p = f'{d}/f{f:04d}.png'
        t = time.time(); s.frame_set(f); s.render.filepath = p; bpy.ops.render.render(write_still=True); print('FRAME', f, round(time.time()-t, 2), flush=True)
