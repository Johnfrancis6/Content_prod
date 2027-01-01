// The stage: painted planes placed in real depth (WebGL), characters drawn between them, one camera for all.
// Parallax, blur of what is out of focus, mist with distance: all come from the position, the distance and the focus of the camera.
import {camera} from './camera.mjs'; import {add, clamp, dot, mix, mul, norm, sub} from '../characters/cinema_v6/vec.mjs'; import {draw, pose} from '../characters/cinema_v6/puppet.mjs';
const VS = `#version 300 es
in vec3 p; in vec2 uv; uniform mat4 m; uniform vec3 eye, fwd; out vec2 v; out float d; void main(){ v=uv; d=dot(p-eye,fwd); gl_Position=m*vec4(p,1.); }`;
const FS = `#version 300 es
precision highp float; in vec2 v; in float d; uniform sampler2D t; uniform float focus, ap, a, add, fogD, emit, soft; uniform vec2 slice; uniform vec3 fog, tint; out vec4 o;
const vec2 K[5]=vec2[](vec2(.0,.0),vec2(.62,.28),vec2(-.28,.62),vec2(-.62,-.28),vec2(.28,-.62));
void main(){ if(d<slice.x||d>=slice.y) discard; float c=min(ap*abs(1./d-1./focus),60.); vec2 x=dFdx(v), y=dFdy(v); vec4 s=vec4(0.);
 if(soft>.5||c<1.) s=texture(t,v); else { vec2 z=vec2(textureSize(t,0)); float l=log2(max(1.,sqrt(length(x*z)*length(y*z))*c*.62)); for(int i=0;i<5;i++) s+=textureLod(t,v+x*K[i].x*c+y*K[i].y*c,l); s/=5.; }
 float f=(1.-exp(-max(0.,d-3.)*fogD))*(1.-emit); s.rgb=mix(s.rgb*tint,fog*s.a,f)*a; s.a*=a; if(s.a<.004&&max(s.r,max(s.g,s.b))<.004) discard; o=vec4(s.rgb,s.a*(1.-add)); }`;
export class Stage {
  constructor(W, H, bg = .6667) {        // bg: size of the painted set, drawn smaller then enlarged (it is soft, and it costs the most)
    this.W = W; this.H = H; this.bg = bg; this.gc = document.createElement('canvas'); this.gc.width = Math.round(W * bg); this.gc.height = Math.round(H * bg); const g = this.g = this.gc.getContext('webgl2', {alpha: true, antialias: false, premultipliedAlpha: true, preserveDrawingBuffer: true});
    const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(x)); return x; }, pr = this.pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, VS)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr); g.useProgram(pr);
    this.u = Object.fromEntries(['m', 'eye', 'fwd', 'focus', 'ap', 'a', 'add', 'fogD', 'emit', 'soft', 'slice', 'fog', 'tint'].map((k) => [k, g.getUniformLocation(pr, k)])); this.buf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, this.buf); for (const [n, s, o] of [['p', 3, 0], ['uv', 2, 12]]) { const l = g.getAttribLocation(pr, n); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, s, g.FLOAT, false, 20, o); }
    g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); this.ani = g.getExtension('EXT_texture_filter_anisotropic'); this.tex = new Map();
    this.cv = document.createElement('canvas'); this.cv.width = W; this.cv.height = H; this.c = this.cv.getContext('2d'); this.tmp = document.createElement('canvas'); this.tmp.width = W; this.tmp.height = H; this.x = this.tmp.getContext('2d');
  }
  texture(src) { if (this.tex.has(src)) return this.tex.get(src); const g = this.g, t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); const w = src.repeat ? g.REPEAT : g.CLAMP_TO_EDGE; g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, w); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, w); if (this.ani) g.texParameterf(g.TEXTURE_2D, this.ani.TEXTURE_MAX_ANISOTROPY_EXT, src.repeat ? 1 : 2); this.tex.set(src, t); return t; }
  // planes: {q: [top left, top right, bottom right, bottom left], tex, rep: [u, v], a, add (light), emit (ignores the mist), tint, face (turns to the camera: {at, w, h, base}), near (can pass in front of a character)}
  planes(list, cam, o, slice) {
    const g = this.g, {W, H, bg} = this, n = .05, f = 200, F = cam.F, {R, U, B, pos} = cam, tr = [-dot(R, pos), -dot(U, pos), -dot(B, pos)], sx = 2 * F / W, sy = 2 * F / H, a = -(f + n) / (f - n), b = -2 * f * n / (f - n);
    g.viewport(0, 0, this.gc.width, this.gc.height); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.uniformMatrix4fv(this.u.m, false, [sx * R[0], sy * U[0], a * B[0], -B[0], sx * R[1], sy * U[1], a * B[1], -B[1], sx * R[2], sy * U[2], a * B[2], -B[2], sx * tr[0], sy * tr[1], a * tr[2] + b, -tr[2]]);
    g.uniform3fv(this.u.eye, pos); g.uniform3fv(this.u.fwd, mul(B, -1)); g.uniform1f(this.u.focus, cam.focus || 3); g.uniform1f(this.u.ap, (cam.ap ?? .02) * F * bg); g.uniform3fv(this.u.fog, o.fog); g.uniform2fv(this.u.slice, slice);
    for (const e of list) {
      let q = e.q; if (e.face) { const {at, w, h} = e.face, r = e.face.flat ? R : norm([R[0], 0, R[2]]), u = e.face.flat ? U : [0, 1, 0], c = e.face.base ? add(at, mul(u, h / 2)) : at, x = mul(r, w / 2 * (e.flip ? -1 : 1)), y = mul(u, h / 2); q = [add(sub(c, x), y), add(add(c, x), y), sub(add(c, x), y), sub(sub(c, x), y)]; }
      const ds = q.map((v) => dot(sub(v, pos), B) * -1), lo = Math.min(...ds), hi = Math.max(...ds); if (hi <= slice[0] || lo >= slice[1] || hi < n) continue;
      const sc = q.map((v) => cam.p(v)); if (lo > n && (sc.every((v) => v[0] < 0) || sc.every((v) => v[0] > W) || sc.every((v) => v[1] < 0) || sc.every((v) => v[1] > H))) continue;
      const [ru, rv] = e.rep || [1, 1], uv = [[0, 0], [ru, 0], [ru, rv], [0, rv]], d = []; for (const i of [0, 1, 2, 0, 2, 3]) d.push(...q[i], ...uv[i]);
      g.bufferData(g.ARRAY_BUFFER, new Float32Array(d), g.STREAM_DRAW); g.bindTexture(g.TEXTURE_2D, this.texture(e.tex)); g.uniform1f(this.u.a, e.a ?? 1); g.uniform1f(this.u.add, e.add ? 1 : 0); g.uniform1f(this.u.emit, e.emit || 0); g.uniform1f(this.u.soft, e.add || e.soft ? 1 : 0); g.uniform1f(this.u.fogD, e.fog ?? o.fogD); g.uniform3fv(this.u.tint, e.tint || [1, 1, 1]); g.drawArrays(g.TRIANGLES, 0, 6);
    }
  }
  // scene: {set(t) -> {planes, fog, fogD, sky}, camera(t), cast(t) -> [{look, st, light, tint, warm}], over(c, cam, t)}
  frame(scene, t) {
    const {W, H, c, x} = this, cd = scene.camera(t), cam = Object.assign(camera({...cd, t, W, H}), {focus: cd.focus, ap: cd.ap}), s = scene.set(t, cam), C = scene.cast(t, cam).map((a) => { const p = pose(a.look, a.st); return {...a, p, d: cam.p(p.C)[2]}; }).map((a) => a.look.pov || cam.p(a.p.hc)[2] < .5 && ['l', 'r'].some((k) => a.p[k]?.obj && a.p[k].space === 'world' && cam.p(a.p[k].at)[2] > .2) ? {...a, look: {...a.look, pov: 1}, d: .2} : a).filter((a) => a.d > .15).sort((a, b) => b.d - a.d);
    c.setTransform(1, 0, 0, 1, 0, 0); c.filter = 'none'; c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; s.sky(c, W, H, cam);
    const shadows = C.flatMap((a) => shadow(a)), near = s.planes.filter((e) => e.near); let far = 1e3; const split = s.planes.findIndex((e) => e.above), base = split < 0 ? s.planes : s.planes.slice(0, split), rest = split < 0 ? [] : s.planes.slice(split);
    C.forEach((a, i) => { const l = i ? near : [...base, ...shadows, ...rest]; if (l.length) { this.planes(l, cam, s, [a.d, far]); if (!i) { this.slice0 = 1; } c.drawImage(this.gc, 0, 0, W, H); if (!i) { const fr = [...base, ...shadows, ...rest].filter((e) => !e.near); this.planes(fr, cam, s, [0, a.d]); c.drawImage(this.gc, 0, 0, W, H); } } far = a.d; this.actor(a, cam); });
    const l = C.length ? near : [...base, ...rest]; if (l.length) { this.planes(l, cam, s, [0, far]); c.drawImage(this.gc, 0, 0, W, H); }
    scene.over?.(c, cam, t, W, H); return cam;
  }
  actor(a, cam) {
    const {W, H, c, x} = this, ds = [a.look.pov ? 0 : a.d, a.look.pov ? 0 : cam.p(a.p.hc)[2], ...['l', 'r'].map((k) => a.p[k]?.obj && a.p[k].space === 'world' ? cam.p(a.p[k].at)[2] : 0)].filter((d) => d > .15), blur = Math.min(40, (cam.ap ?? .02) * cam.F * Math.min(...ds.map((d) => Math.abs(1 / d - 1 / (cam.focus || 3))))); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
    draw(x, cam, a.look, a.p, a.light);
    if (a.glow?.length) { this.mk ||= Object.assign(document.createElement('canvas'), {width: W, height: H}); this.m2 ||= this.mk.getContext('2d'); this.m2.globalCompositeOperation = 'copy'; this.m2.drawImage(this.tmp, 0, 0); }
    x.globalCompositeOperation = 'source-atop'; if (a.tint) { x.fillStyle = a.tint; x.fillRect(0, 0, W, H); }
    for (const g of a.glow || []) { const q = cam.p(g.at), r = g.r * cam.F / q[2], k = x.createRadialGradient(q[0], q[1], 0, q[0], q[1], r); k.addColorStop(0, g.col); k.addColorStop(1, g.col.replace(/[\d.]+\)$/, '0)')); x.globalCompositeOperation = 'soft-light'; x.fillStyle = k; x.fillRect(0, 0, W, H); }
    if (a.glow?.length) { x.globalCompositeOperation = 'destination-in'; x.drawImage(this.mk, 0, 0); }
    x.globalCompositeOperation = 'source-over'; c.save(); if (blur > .8) c.filter = `blur(${(blur * .55).toFixed(2)}px)`; c.drawImage(this.tmp, 0, 0); c.restore();
  }
}
export const paint = (w, h, fn, repeat) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); c.repeat = repeat; return c; };
const blob = paint(256, 256, (c) => { const g = c.createRadialGradient(128, 128, 0, 128, 128, 126); g.addColorStop(0, 'rgba(6,6,30,.85)'); g.addColorStop(.45, 'rgba(6,6,30,.5)'); g.addColorStop(1, 'rgba(6,6,30,0)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); });
const shadow = (a) => { const [x, , z] = a.p.P0, y = a.st.pos[1] + .006, r = .34, l = a.light?.at, out = [{q: [[x - r, y, z - r * .8], [x + r, y, z - r * .8], [x + r, y, z + r * .8], [x - r, y, z + r * .8]], tex: blob, soft: 1}]; if (l) { const d = norm([x - l[0], 0, z - l[2]]), n = [-d[2], 0, d[0]], L = 1.7, w = .3, p = [x, y, z]; out.push({q: [add(add(p, mul(d, L)), mul(n, -w * 1.3)), add(add(p, mul(d, L)), mul(n, w * 1.3)), add(add(p, mul(d, -.3)), mul(n, w)), add(add(p, mul(d, -.3)), mul(n, -w))], tex: blob, soft: 1, a: .7}); } return out; };
