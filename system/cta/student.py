"""The channel's student (D-78) in 3D, black outlines: comes up, talks, points down to the button, drops out. Transparent film.
argv: outdir width samples [frames]"""
import lib, math
from lib import *
from lib import _m
lib.HD = (.46, .40, .445); lib.HP = 2.15
reset(toon=True); N = 24*7
world('#ffffff', .85)
S = Char(skin='#ffffff', hair='#151515', coat='#7a5a3f', shirt='#ffffff', tie='#8a2234', hand='#ffffff', bald=True, limb='#7a5a3f')
K = mat('#141414'); H = S.head
for e, p, l in S.eyes:                       # dot eyes instead of the big white ones
    for o in list(e.children_recursive): o.hide_render = True
for o in list(H.children):                   # no pink cheeks; no doubled brows under the hair
    if o.type == 'MESH' and o.data.materials and o.data.materials[0] == mat('#f0a08a', .7): o.hide_render = True
fin = blob((.026, .026, .11), mat('#ffffff', .5), S.hand[1], (0, -.01, .15))
for l in S.leg: l.data.materials[0] = mat('#23232b')
eyes = []
for x in (-1, 1):
    e = empty('dot', H, (x*.15, lib.face_y(.15, .03)-.012, .03)); blob((.036, .02, .056), K, e); blob((.012, .012, .016), mat('#ffffff'), e, (.012, -.016, .02)); eyes.append(e)
def ring(r, w, parent, loc):
    c = bpy.data.curves.new('ring', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = w; c.bevel_resolution = 4; s = c.splines.new('NURBS'); s.points.add(23)
    for i, q in enumerate(s.points): a = i*2*math.pi/24; q.co = (r*math.cos(a), 0, r*math.sin(a), 1)
    s.use_cyclic_u = True; return link(bpy.data.objects.new('ring', c), parent, K) if False else _r(c, parent, loc)
def _r(c, parent, loc):
    o = bpy.data.objects.new('ring', c); o.location = loc; return link(o, parent, K)
yg = lib.face_y(.15, .03)-.06
for x in (-1, 1): ring(.135, .012, H, (x*.155, yg, .03))
setpts(tube(3, K, .011, H), ((-.03, yg-.0, .05), (0, yg-.01, .07), (.03, yg, .05)))
for x in (-1, 1): setpts(tube(3, K, .010, H), ((x*.285, yg, .05), (x*.40, -.16, .06), (x*.46, .0, .05)))
# hair: black cap, higher on the forehead with a side part, and the single strand
nu, nv = 80, 18; v = []; f = []
for j in range(nv+1):
    for i in range(nu):
        a = -math.pi+2*math.pi*i/nu; fr = cl(math.cos(a)); e0 = -.12+.95*fr**.7+.15*math.sin(a)*fr; el = e0+(math.pi/2-e0)*j/nv
        d = (math.sin(a)*math.cos(el), -math.cos(a)*math.cos(el), math.sin(el)); x, y, z = sup(d, lib.HD, lib.HP); v.append((x*1.045, y*1.045, z*1.05))
for j in range(nv):
    for i in range(nu): k = (i+1) % nu; f.append((j*nu+i, j*nu+k, (j+1)*nu+k, (j+1)*nu+i))
o = mesh('hair', v, f, mat('#151515'), H); q = o.modifiers.new('s', 'SOLIDIFY'); q.thickness = .04; q.offset = 0
setpts(tube(4, K, .012, H), ((.05, 0, .45), (.03, 0, .57), (.11, 0, .66), (.18, 0, .60)))
for x in (-1, 1): blob((.075, .03, .15), mat('#5f4430'), S.body, (x*.095, -.165, .86), 3).rotation_euler = (0, x*.35, 0)   # lapels
coin = empty('coin', S.root); G = mat('#ffb627')
c = lathe([(0, -.03), (.15, -.03), (.165, -.015), (.165, .015), (.15, .03), (0, .03)], G, coin); c.rotation_euler = (math.pi/2, 0, 0)
c = lathe([(.105, -.036), (.115, -.036), (.115, .036), (.105, .036)], mat('#b5760f'), coin); c.rotation_euler = (math.pi/2, 0, 0)
text('¢', .19, mat('#8a5406'), coin, (0, -.034, .0))
for o in list(bpy.context.scene.objects):
    if o.type == 'MESH' and not o.hide_render and max(o.dimensions) > .09 and min(o.dimensions) > .03: outline(o, .016)
sun((.62, -.2, .3), 1.2)
cam = camera(50)
talk = lambda t, a, b: max(0, math.sin((t-a)*2*math.pi*4.3))*.75*(ss(t, a, a+.1)-ss(t, b-.12, b)) if a < t < b else 0
for f in range(N):
    t = f/FPS; z = -2.0+2.0*(back(t, .1, .6, 1.4)) if t < 5.3 else -2.1*ss(t, 5.3, 5.75)**1.3
    sq = .10*math.exp(-(t-.6)*7)*math.cos((t-.6)*20) if t > .55 else 0
    pt = ss(t, 2.0, 2.45); un = ss(t, 4.5, 4.9); p = pt-un
    hL = tuple(a+(b-a)*p for a, b in zip((.40, -.10, .44), (.66, -.22, .36))); tap = .05*math.sin((t-2.45)*2*math.pi*1.6)*p if t > 2.45 else 0
    hL = (hL[0], hL[1], hL[2]-tap); hR = (-.50, -.16, 1.0+.02*math.sin(t*3))
    m = talk(t, .7, 1.95)+talk(t, 2.15, 4.3); gl = p
    S.pose(f, z=z, bob=.008*math.sin(t*4), sq=sq, lean=.05*p, side=.05*p, hy=.12*p-.05, hp=.10*p, hr=.05*p-.03, brow=(-.15+.35*p, -.15+.35*p), browt=(.15, .15), smile=.55, mo=cl(m), hR=hR, hL=hL, dL=(.55*p+.05, -.1, -1), dR=(0, 0, 1), elR=(-.52, -.05, .62))
    key(coin, f, location=(hR[0], hR[1]-.02, hR[2]+.24), rotation_euler=(0, 0, .25*math.sin(t*2.2)))
    b = max(.08, 1-blink(t, 1.2, 3.1, 4.9)); u = cl((t-4.75)/.3); 
    for i, e in enumerate(eyes): key(e, f, scale=(1, 1, b), location=((-1, 1)[i]*.15+.035*gl, lib.face_y(.15, .03)-.012, .03-.035*gl))
    aim(cam, f, (.1, -4.7, 1.2), (.1, 0, 1.12))
import bpy
k = _m['ink'].copy(); nt = k.node_tree; mx = [n for n in nt.nodes if n.type == 'MIX_SHADER'][0]   # tubes: same black shell, normals the other way
g = [n for n in nt.nodes if n.type == 'NEW_GEOMETRY'][0]; iv = nt.nodes.new('ShaderNodeMath'); iv.operation = 'SUBTRACT'; iv.inputs[0].default_value = 1; nt.links.new(g.outputs['Backfacing'], iv.inputs[1])
mm = [n for n in nt.nodes if n.type == 'MATH' and n.operation == 'MAXIMUM'][0]; nt.links.new(iv.outputs[0], mm.inputs[0])
for o in S.arm+S.leg:
    d = o.data.copy(); d.materials[0] = k; d.bevel_depth += .016
    if o.data.animation_data and not d.animation_data: d.animation_data_create(); d.animation_data.action = o.data.animation_data.action
    link(bpy.data.objects.new('ink', d), S.root)
r = bpy.context.scene.render; r.film_transparent = True; r.image_settings.color_mode = 'RGBA'
run(N, blur=False)
