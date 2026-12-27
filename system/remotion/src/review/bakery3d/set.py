"""Trial (Franco, 2026-12-27, "Faire l'essai 3D"): the bakery of 009 as a lit 3D set, one still per plate, no outlines on the set.
python3 set.py OUTDIR back|counter WIDTH SAMPLES     needs bpy 5.3.1
Acting plane = Y 0; 1 unit = 100 px of the 2D world: X = (x-960)/100, Z = (985-y)/100. The plates cover x -500..2500, y -300..1200."""
import bpy, math, random, sys
OUT, WHAT, WIDTH, SPP = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
bpy.ops.wm.read_factory_settings(use_empty=True); random.seed(4); D, WALL = 18, 12
S = bpy.context.scene; C = bpy.context.collection
def rgb(h): return [(x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4) for x in (int(h[i:i+2], 16)/255 for i in (1, 3, 5))] + [1]
def mat(name, c, c2=None, kind='noise', rough=.6, scale=(1, 1, 1), bump=.15, emit=0, metal=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']; N = nt.nodes.new; L = nt.links.new
    b.inputs['Base Color'].default_value = rgb(c); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emit: b.inputs['Emission Color'].default_value = rgb(c); b.inputs['Emission Strength'].default_value = emit
    if c2:
        g = N('ShaderNodeNewGeometry'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = scale; L(g.outputs['Position'], mp.inputs[0])
        if kind == 'check': t = N('ShaderNodeTexChecker'); t.inputs['Scale'].default_value = 1; fac = t.outputs['Fac']; L(mp.outputs[0], t.inputs[0])
        elif kind == 'brick':
            mp.inputs['Rotation'].default_value = (math.pi/2, 0, 0); t = N('ShaderNodeTexBrick'); t.inputs['Scale'].default_value = 1.1; t.inputs['Mortar Size'].default_value = .025; t.inputs['Color1'].default_value = rgb(c); t.inputs['Color2'].default_value = rgb(c2); t.inputs['Mortar'].default_value = rgb('#d9b79a'); L(mp.outputs[0], t.inputs[0]); fac = t.outputs['Fac']; L(t.outputs['Color'], b.inputs['Base Color'])
        else: t = N('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 1; t.inputs['Detail'].default_value = 7; fac = t.outputs[0]; L(mp.outputs[0], t.inputs[0])
        if kind != 'brick':
            r = N('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = rgb(c); r.color_ramp.elements[1].color = rgb(c2)
            if kind == 'noise': r.color_ramp.elements[0].position = .35; r.color_ramp.elements[1].position = .65
            L(fac, r.inputs[0]); L(r.outputs[0], b.inputs['Base Color'])
        if bump: bp = N('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = .05; bp.invert = kind == 'brick'; L(fac, bp.inputs['Height']); L(bp.outputs[0], b.inputs['Normal'])
    return m
def add(o, m, bev=0.04, seg=3):
    o.data.materials.append(m)
    if bev: q = o.modifiers.new('b', 'BEVEL'); q.width = bev; q.segments = seg; q.limit_method = 'ANGLE'
    return o
def box(x0, x1, y0, y1, z0, z1, m, bev=.04):
    v = [(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)]; f = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    me = bpy.data.meshes.new('b'); me.from_pydata(v, [], f); me.update(); o = bpy.data.objects.new('b', me); C.objects.link(o); return add(o, m, bev)
def lathe(prof, m, loc, n=48, sc=(1, 1, 1), rot=(0, 0, 0)):
    v = [(r*math.cos(2*math.pi*i/n), r*math.sin(2*math.pi*i/n), z) for r, z in prof for i in range(n)]
    f = [(j*n+i, j*n+(i+1) % n, (j+1)*n+(i+1) % n, (j+1)*n+i) for j in range(len(prof)-1) for i in range(n)]
    me = bpy.data.meshes.new('l'); me.from_pydata(v, [], f); me.update(); me.polygons.foreach_set('use_smooth', [True]*len(me.polygons)); o = bpy.data.objects.new('l', me); C.objects.link(o); o.location = loc; o.scale = sc; o.rotation_euler = rot; o.data.materials.append(m)
    e = o.modifiers.new('e', 'EDGE_SPLIT'); e.split_angle = .7; return o
def ball(r, m, loc, sc=(1, 1, 1), rot=(0, 0, 0)): return lathe([(max(1e-4, r*math.sin(math.pi*i/20)), -r*math.cos(math.pi*i/20)) for i in range(21)], m, loc, 40, sc, rot)
WOOD = mat('wood', '#7a4524', '#a5683a', scale=(.35, 6, 6), rough=.42, bump=.25); WOOD2 = mat('wood2', '#5c3018', '#7d4526', scale=(5, 5, .5), rough=.5, bump=.25); TOP = mat('top', '#b27943', '#d29c62', scale=(.4, 7, 7), rough=.28, bump=.12)
PLAS = mat('plaster', '#eec685', '#f5d59b', scale=(1.3, 1.3, 1.3), rough=.9, bump=.3); BRICK = mat('brick', '#a9502f', '#c26a40', 'brick', rough=.85, bump=.6); TILE = mat('tile', '#f1e2c6', '#c4643d', 'check', rough=.25, scale=(.5, .5, .5), bump=0)
CREAM = mat('cream', '#fff4e6', rough=.45); PINK = mat('pink', '#f29bb0', rough=.4); RED = mat('red', '#d5302a', rough=.25); BREAD = mat('bread', '#b46a28', '#dd9c50', scale=(3, 3, 3), rough=.6, bump=.4); CUT = mat('cut', '#f7dcab', rough=.8); COP = mat('copper', '#c56b3b', rough=.25, metal=1); GRN = mat('green', '#3f7a4a', '#5da05a', scale=(4, 4, 4), rough=.6); DARK = mat('dark', '#1f120d', rough=.9); GREEN = mat('lamp', '#2f6f5c', rough=.35)
def loaf(x, y, z, s=1): ball(.42*s, BREAD, (x, y, z+.25*s), (1.22, .8, .68), (0, 0, random.uniform(-.2, .2))); [ball(.1*s, CUT, (x+q*s, y-.2*s, z+.44*s), (.4, 1.7, .5), (.7, 0, .35)) for q in (-.18, 0, .18)]
def cake(x, y, z, s):
    for i in range(3):
        r = (.95-.25*i)*s; h = .62*s; z0 = z+i*h; lathe([(1e-4, z0), (r, z0), (r, z0+h*.93), (r*.95, z0+h), (1e-4, z0+h)], CREAM, (x, y, 0)); n = 15-3*i
        for k in range(n): a = 2*math.pi*k/n; ball(.105*s, PINK, (x+r*.97*math.cos(a), y+r*.97*math.sin(a), z0+h*.9), (1, 1, 1.25))
    ball(.16*s, RED, (x, y, z+3*.62*s+.13*s))
def room():
    F = box(-30, 30, -9, WALL+1, -.3, 0, TILE, 0); wy = WALL
    # wall with a window hole x 1.2..6.2, z 4.2..8.4 (at the wall)
    a, b, z0, z1 = 1.0, 7.4, 4.0, 9.2
    for q in ((-30, a, 0, 24), (b, 30, 0, 24), (a, b, 0, z0), (a, b, z1, 24)): box(q[0], q[1], wy, wy+.8, q[2], q[3], PLAS, 0)
    box(-30, 30, wy-.12, wy, 0, 2.5, WOOD2, 0); box(-30, 30, wy-.28, wy, 2.45, 2.72, WOOD)
    for i in range(36): box(-30.5+i*1.7, -29.2+i*1.7, wy-.2, wy, .4, 2.1, WOOD2, .06)
    box(-30, 30, wy-.25, wy, 0, .28, WOOD)
    for q in ((a-.25, a+.1, z0-.2, z1), (b-.1, b+.25, z0-.2, z1), (a-.25, b+.25, z1-.05, z1+.3), ((a+b)/2-.1, (a+b)/2+.1, z0, z1), (a, b, 6.7, 6.86)): box(q[0], q[1], wy-.2, wy+.35, q[2], q[3], CREAM)
    box(a-.5, b+.5, wy-.7, wy+.3, z0-.28, z0, WOOD)
    for x in (1.9, 6.6): lathe([(1e-4, 0), (.28, 0), (.38, .55), (1e-4, .55)], mat('pot', '#c4643d', rough=.8), (x, wy-.35, z0)); [ball(.3, GRN, (x+random.uniform(-.3, .3), wy-.35, z0+.75+random.random()*.45), (.5, .5, 1), (random.uniform(-.6, .6), random.uniform(-.6, .6), 0)) for _ in range(9)]
    sky = mat('sky', '#a9d6ef', emit=1.1); o = box(-12, 24, wy+14, wy+14.2, -2, 24, sky, 0); o.visible_shadow = False
    for i in range(16): h = 4+random.random()*5.5; o = box(-8+i*1.6, -6.7+i*1.6, wy+10+random.random()*2, wy+13, -2, h, mat('city%d' % i, random.choice(['#e0b78c', '#c98d6c', '#b9a58e', '#d8c6a4']), emit=.45), .02); o.visible_shadow = False
    # brick oven
    x = -12.2; box(x-3.2, x+3.2, wy-3, wy, 0, 5.2, BRICK, .1); box(x-2.2, x+2.2, wy-2.2, wy, 5.2, 24, BRICK, .1); box(x-3.5, x+3.5, wy-3.4, wy, 5.1, 5.5, WOOD)
    arch = [(-1.5, 1.6), (-1.5, 3)] + [(-1.5*math.cos(math.pi*i/16), 3+1.2*math.sin(math.pi*i/16)) for i in range(1, 17)] + [(1.5, 1.6)]
    me = bpy.data.meshes.new('arch'); me.from_pydata([(x+p, wy-3.06, z) for p, z in arch], [], [list(range(len(arch)))]); o = bpy.data.objects.new('arch', me); C.objects.link(o); o.data.materials.append(DARK)
    for i in range(1, 16): an = math.pi*i/16; o = box(-.17, .17, -.12, .12, -.24, .24, mat('stone', '#d3a183', rough=.9) if i == 1 else bpy.data.materials['stone']); o.location = (x-1.75*math.cos(an), wy-3.08, 3+1.45*math.sin(an)); o.rotation_euler = (0, an-math.pi/2, 0)
    for c, k, yy, e in (('#ff4a0c', 1, 3.09, .9), ('#ff8412', .72, 3.12, 1.0), ('#ffc84a', .42, 3.15, 1.1)):
        p = [(-1.05, 0), (-1.1, .5), (-.8, 1.15), (-.62, .7), (-.35, 1.0), (-.05, 1.75), (.2, 1.0), (.42, .75), (.66, 1.25), (1.0, .55), (1.05, 0)]; me = bpy.data.meshes.new('fl'); me.from_pydata([(x+a*k, wy-yy, 1.62+h*k) for a, h in p], [], [list(range(len(p)))]); o = bpy.data.objects.new('fl', me); C.objects.link(o); o.data.materials.append(mat('fire'+c, c, emit=e))
    li('AREA', (x, wy-3.6, 2.4), 260, '#ff8a30', 1.6, (math.radians(-70), 0, 0))
    for i in range(6): ball(.16, WOOD, (x-2.4+.4*(i % 3), wy-3.2, .2+.32*(i//3)), (1, 3.4, 1))
    # shelves with bread, jars, copper pans
    for z in (4.6, 7.0):
        box(9.2, 17.2, wy-1.3, wy, z-.2, z, WOOD); [box(q, q+.18, wy-.9, wy, z-.75, z-.2, WOOD) for q in (9.9, 16.2)]
        for i in range(7): loaf(9.9+i*1.08, wy-.7, z, 1.12) if (i+int(z)) % 4 else lathe([(1e-4, 0), (.36, 0), (.36, .8), (.26, .95), (.3, 1.05), (1e-4, 1.1)], mat('jar', '#e9b04a', rough=.2), (9.9+i*1.08, wy-.7, z))
    box(-6.6, -1.2, wy-.14, wy, 7.2, 7.4, WOOD)
    for i in range(4): xx = -6+i*1.45; lathe([(1e-4, 0), (.5+.06*i, 0), (.56+.06*i, .3), (.5+.06*i, .3)], COP, (xx, wy-.3, 5.6), rot=(math.pi/2, 0, 0)); box(xx-.06, xx+.06, wy-.3, wy-.2, 6.0, 7.2, COP)
    # chalkboard, flour sacks, stool
    for sx, sz in ((8.4, 1), (9.7, .85), (9, .75)): ball(.95*sz, mat('sack', '#d8c19a', '#e6d3b0', scale=(6, 6, 6), rough=.95, bump=.5) if 'sack' not in bpy.data.materials else bpy.data.materials['sack'], (sx, wy-1.6-(sx == 9)*1.0, .85*sz), (.85, .7, 1.05)); ball(.3*sz, bpy.data.materials['sack'], (sx, wy-1.6-(sx == 9)*1.0, 1.9*sz), (1, 1, .8))
    # hanging lamps
    for lx, ly in ((-4.4, 5), (1.8, 5), (8, 5)):
        lathe([(.05, 0), (.05, 9)], DARK, (lx, ly, 8.2)); lathe([(.14, .75), (.3, .6), (1.0, 0), (.96, 0), (.28, .52)], GREEN, (lx, ly, 7.6)); ball(.24, mat('bulb', '#ffd9a0', emit=14), (lx, ly, 7.65)); li('POINT', (lx, ly, 7.2), 520, '#ffc98a', .5)
    for i in range(5): box(-22+i*9, -21.2+i*9, -9, wy, 11.4, 12.2, WOOD2)
def li(kind, loc, e, c, size, rot=(0, 0, 0)):
    d = bpy.data.lights.new('l', kind); d.energy = e; d.color = rgb(c)[:3]
    if kind == 'AREA': d.size = size
    elif kind == 'POINT': d.shadow_soft_size = size
    elif kind == 'SUN': d.angle = size
    o = bpy.data.objects.new('l', d); C.objects.link(o); o.location = loc; o.rotation_euler = rot; return o
def counter():
    o = [box(-5.2, 5.8, -1.45, -.3, 0, 1.36, WOOD2, .04), box(-5.55, 6.15, -1.75, -.05, 1.32, 1.5, TOP, .06), box(-5.3, 5.9, -1.55, -.3, 0, .16, WOOD)]
    for i in range(6): o.append(box(-5+i*1.8, -3.45+i*1.8, -1.52, -1.4, .3, 1.18, WOOD, .05))
    n = set(C.objects); cake(-4.1, -.85, 1.6, .62); lathe([(1e-4, 1.5), (.7, 1.5), (.75, 1.6), (1e-4, 1.6)], CREAM, (-4.1, -.85, 0))
    for i in range(3): loaf(4.3+i*.5, -.75+(i % 2)*.12, 1.5+(i == 1)*.3, .8)
    return o+[q for q in C.objects if q not in n]
room(); cn = counter()
from mathutils import Vector
li('SUN', (0, 0, 0), 5.5, '#ffd9a2', .02, Vector((-.42, -1, -.62)).to_track_quat('-Z', 'Y').to_euler())   # through the window, to the left and towards us
li('AREA', (3, -10, 11), 1500, '#ffe2bd', 9, (math.radians(48), 0, 0))
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = rgb('#8fa6c9'); w.node_tree.nodes['Background'].inputs[1].default_value = .22
if WHAT == 'back':
    for o in cn: o.hide_render = True
else:
    for o in C.objects:
        if o.type == 'MESH' and o not in cn: o.visible_camera = False
    S.render.film_transparent = True
cd = bpy.data.cameras.new('c'); cam = bpy.data.objects.new('c', cd); C.objects.link(cam); S.camera = cam; cam.location = (.4, -D, 4.85); cam.rotation_euler = (math.pi/2, 0, 0); cd.sensor_width = 30; cd.lens = D; cd.shift_y = 50/3000; cd.clip_end = 200
R = S.render; R.engine = 'CYCLES'; S.cycles.samples = SPP; S.cycles.use_denoising = True; S.cycles.max_bounces = 5; R.resolution_x = WIDTH; R.resolution_y = WIDTH//2; S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast'; S.view_settings.exposure = .35
R.image_settings.file_format = 'PNG'; R.image_settings.color_mode = 'RGBA' if WHAT != 'back' else 'RGB'; R.filepath = f'{OUT}/{WHAT}.png'; bpy.ops.render.render(write_still=True)
