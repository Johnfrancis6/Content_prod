// Hands that really hold. Each grip is a small 3D hand written in the frame of the object: the object belongs to the hand, the wrist follows, the arm finds its elbow.
// Object frame: X right, Y up, Z out of the side that is looked at (screen, page). s = 1 left hand, -1 right hand; its thumb is on the side X = -s.
import {umbrellaPaint} from './props.mjs';
import {D, add, cross, dot, mix, mul, norm, out, sub, turn} from './vec.mjs';
const INK = '#0b0b10', FR = .0088, TAU = Math.PI * 2;   // hands like twigs (D-157 to D-163): thin, and finer toward the tips
const row = [1.5, .5, -.5, -1.5];
// a line that gets thinner: P = screen points, R = radius in pixels at each of them
export const ribbon = (c, P, R, col, extra = 0) => { const n = P.length, q = []; if (n === 2) for (let i = 0; i <= 6; i++) q.push([mix(P[0][0], P[1][0], i / 6), mix(P[0][1], P[1][1], i / 6), mix(R[0], R[1], i / 6)]); else { let a = [...P[0].slice(0, 2), R[0]]; for (let i = 1; i < n - 1; i++) { const l = i === n - 2, e = l ? [...P[n - 1].slice(0, 2), R[n - 1]] : [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2, (R[i] + R[i + 1]) / 2], m = [P[i][0], P[i][1], R[i]]; for (let j = i === 1 ? 0 : 1; j <= 8; j++) { const t = j / 8, u = 1 - t; q.push([0, 1, 2].map((k) => u * u * a[k] + 2 * u * t * m[k] + t * t * e[k])); } a = e; } } c.strokeStyle = col; c.lineCap = c.lineJoin = 'round'; for (let i = 1; i < q.length; i++) { c.lineWidth = q[i - 1][2] + q[i][2] + 2 * extra; c.beginPath(); c.moveTo(q[i - 1][0], q[i - 1][1]); c.lineTo(q[i][0], q[i][1]); c.stroke(); } };
// parts: {p: points, r: radius, z: -1 behind the object, 1 in front}
const SK = {
  card: (s, {w, h, y = 0, wrap = 1}) => { const e = w / 2, t = -s; return {wrist: [t * e * .62, y - .15, -.05], palm: [[t * e * .62, y - .14, -.048, .013], [t * e * .3, y - .045, -.036, .016], [t * e * .78, y - .075, -.034, .015], [t * e * .6, y + .012, -.032, .012]],
    parts: [...row.map((k, i) => wrap ? {z: -1, p: [[t * e * .5, y - .02 + k * .012, -.03], [-t * e * .6, y + .008 + k * .02, -.03], [-t * (e + .008), y + .01 + k * .0225, -.012], [-t * (e + .006), y + .011 + k * .0235, .008]], tip: [[-t * (e + .007), y + .011 + k * .0235, .006], [-t * (e - .018), y + .013 + k * .0245, .014]]} : {z: -1, p: [[t * e * .8, y + k * .02, -.02], [t * (e - .07 + (i === 3 ? .02 : 0)), y + k * .021, -.014]]}),
      {z: 1, r: .0105, p: [[t * (e - .01), y - .085, -.03], [t * (e + .016), y - .05, -.004], [t * (e + .008), y - .008, .016], [t * (e - .03), y + .022, .018]]}]}; },
  ball: (s, {r: R}) => { const t = -s; return {wrist: [s * .02, -R - .09, -.045], palm: [[s * .015, -R - .08, -.042, .013], [s * .018, -R - .018, -.03, .016], [-s * .016, -R - .018, -.022, .016]],
    parts: [...row.map((k) => ({z: -1, p: [[k * .011, -R * 1.1, -.03], [k * .026, -R * .2, -R * .9], [k * .032, R * .45, -R * .85]]})), {z: 1, r: .0105, p: [[t * .012, -R - .03, -.01], [t * (R * .95), -R * .55, R * .6], [t * R * .5, R * .05, R * 1.02]]}]}; },
  pen: (s) => { const t = -s; return {wrist: [s * .085, .0, -.045], palm: [[s * .08, .0, -.044, .013], [s * .046, .034, -.03, .017], [s * .05, .004, -.022, .014]],
    parts: [{z: -1, p: [[s * .045, .02, -.02], [s * .0, .012, -.02], [s * .012, -.002, -.004]]}, {z: -1, p: [[s * .05, .035, -.022], [t * .012, .034, -.016], [s * .002, .02, -.006]]}, {z: 1, p: [[s * .04, .062, -.01], [s * .002, .078, .014], [t * .002, .046, .012]]}, {z: 1, r: .0105, p: [[s * .05, .022, -.01], [s * .035, .05, .02], [s * .008, .052, .014]]}]}; },
  bar: (s, {r: R = .016}) => { const t = -s, q = R + FR; return {wrist: [0, -.07, -.06], palm: [[0, -.06, -.056, .013], [-.016, -.012, -q - .01, .016], [.016, -.012, -q - .01, .016]],
    parts: [...row.map((k) => ({z: 1, p: [[k * .012, .006, -q], [k * .017, q + .003, -.004], [k * .018, .006, q], [k * .0185, -q * .8, q * .5]]})), {z: 1, r: .0105, p: [[t * .016, -.03, -q - .01], [t * .038, -q, .0], [t * .016, -q * .8, q * 1.15]]}]}; },
  // free hands: origin = wrist, Y = where the fingers go, Z = out of the palm
  free: (s, pose) => { const t = -s, K = {relax: [[.026, -.03, .9], [.034, .0, .93], [.042, .02, .92], [.045, .035, .8]], open: [[0, .05, 1.06], [0, .018, 1.14], [0, -.018, 1.12], [0, -.05, .96]], point: [[.0, .0, 1.2], [.07, 0, .25], [.07, 0, .22], [.066, 0, .2]], fist: [[.066, 0, .25], [.07, 0, .25], [.07, 0, .22], [.066, 0, .2]], flat: [[.008, .006, 1.1], [.006, .002, 1.16], [.006, -.002, 1.12], [.01, -.006, .98]]}[pose] || [];
    return {wrist: [0, 0, 0], palm: [[0, .008, 0, .013], [t * .013, .068, 0, .016], [-t * .014, .064, 0, .015]],
      parts: [...K.map(([z, dx, l], i) => { const x = t * (.021 - i * .0135), b = [x, .082 - Math.abs(i - 1.2) * .004, 0]; return {z: z > .05 ? 1 : 0, p: l < .4 ? [b, [x, .108, .016], [x, .098, .034], [x, .07, .03]] : [b, [x + t * dx * .5, .082 + .05 * l, z * .4], [x + t * dx, .082 + .088 * l, z]]}; }),
        {z: pose === 'fist' || pose === 'point' ? 2 : 0, r: .0105, p: pose === 'fist' || pose === 'point' ? [[t * .012, .028, .008], [t * .036, .06, .028], [t * .002, .084, .046]] : pose === 'open' ? [[t * .006, .022, .004], [t * .04, .05, .008], [t * .074, .094, .006]] : pose === 'flat' ? [[t * .006, .022, .004], [t * .034, .052, .008], [t * .042, .098, .006]] : [[t * .006, .02, .008], [t * .03, .052, .02], [t * .03, .096, .03]]}]}; },
};
export const OBJ = {
  phone: {k: 'card', w: .15, h: .29, d: .018, y: -.035, wrap: 1}, paper: {k: 'card', w: .24, h: .16, d: .001, y: -.01, wrap: 0}, coupon: {k: 'card', w: .2, h: .095, d: .001, y: 0, wrap: 0},
  apple: {k: 'ball', r: .055}, book: {k: 'card', w: .36, h: .26, d: .03, y: -.02, wrap: 1}, napkin: {k: 'card', w: .2, h: .2, d: .001, y: -.02, wrap: 0}, letter: {k: 'card', w: .2, h: .13, d: .001, y: 0, wrap: 0}, pen: {k: 'pen'}, handle: {k: 'bar', r: .014}, wheel: {k: 'bar', r: .018}, mop: {k: 'bar', r: .015}, wrench: {k: 'bar', r: .014}, torch: {k: 'bar', r: .022}, umbrella: {k: 'bar', r: .012}, keys: {k: 'bar', r: .012}, coupon: {k: 'card', w: .26, h: .13, d: .001, y: -.01, wrap: 0},
};
const lineTo = (c, pts) => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); if (pts.length === 2) c.lineTo(pts[1][0], pts[1][1]); else for (let i = 1; i < pts.length - 1; i++) { const e = i === pts.length - 2 ? pts[i + 1] : [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]; c.quadraticCurveTo(pts[i][0], pts[i][1], e[0], e[1]); } };
const st = (c, w, col) => { c.lineWidth = w; c.strokeStyle = col; c.lineJoin = c.lineCap = 'round'; c.stroke(); };

// flat object in the hand: rounded slab with a drawn face. face(ctx, w, h) draws in millimetres, origin top left.
const slab = (c, cam, W, {w, h, d}, rad, faceFn, backFn, col, L) => {
  const corner = (z, g = 0) => { const o = [], a = w / 2 - g, b = h / 2 - g, r = rad - g * .6; for (const [x, y, t0] of [[a - r, b - r, 0], [-a + r, b - r, 90], [-a + r, -b + r, 180], [a - r, -b + r, 270]]) for (let i = 0; i <= 5; i++) { const t = (t0 + i * 18) * D; o.push(cam.p(W([x + Math.cos(t) * r, y + Math.sin(t) * r, z]))); } return o; };
  const F = corner(d / 2), B = corner(-d / 2), k = cam.F / cam.p(W([0, 0, 0]))[2], lw = k * .0125, go = (q) => { c.beginPath(); q.forEach((a, i) => i ? c.lineTo(a[0], a[1]) : c.moveTo(a[0], a[1])); c.closePath(); };
  const front = dot(sub(cam.pos, W([0, 0, 0])), sub(W([0, 0, 1]), W([0, 0, 0]))) > 0, [a, b] = front ? [B, F] : [F, B];
  for (let i = 0; i < a.length; i++) { const j = (i + 1) % a.length; c.beginPath(); c.moveTo(a[i][0], a[i][1]); c.lineTo(a[j][0], a[j][1]); c.lineTo(b[j][0], b[j][1]); c.lineTo(b[i][0], b[i][1]); c.closePath(); c.fillStyle = col; c.fill(); st(c, lw, INK); }
  go(a); st(c, lw, INK); c.fillStyle = col; c.fill(); go(b); st(c, lw, INK); c.fillStyle = col; c.fill();
  const fn = front ? faceFn : backFn; if (!fn) return;
  c.save(); go(corner((front ? 1 : -1) * d / 2, front ? .0075 : 0)); c.clip(); const z = (front ? 1 : -1) * d / 2, m = front ? 1 : -1, o = cam.p(W([-w / 2 * m, h / 2, z])), x = cam.p(W([w / 2 * m, h / 2, z])), y = cam.p(W([-w / 2 * m, -h / 2, z])), e = cam.p(W([w / 2 * m, -h / 2, z])), ww = w * 1000, hh = h * 1000;
  // affine fit on the four corners (small objects: the perspective error stays under a pixel or two)
  const ax = (x[0] - o[0] + e[0] - y[0]) / 2 / ww, ay = (x[1] - o[1] + e[1] - y[1]) / 2 / ww, bx = (y[0] - o[0] + e[0] - x[0]) / 2 / hh, by = (y[1] - o[1] + e[1] - x[1]) / 2 / hh, mx = (o[0] + x[0] + y[0] + e[0]) / 4, my = (o[1] + x[1] + y[1] + e[1]) / 4;
  c.transform(ax, ay, bx, by, mx - ax * ww / 2 - bx * hh / 2, my - ay * ww / 2 - by * hh / 2); fn(c, ww, hh); c.restore();
  return front;
};

// tools: the bar goes along X of the object, the hand is round it at 0; roll: -90 puts X upward (head of the wrench, lamp of the torch; the mop is at the other end). q(x, y, z) = a point of it on the picture, k = px per metre
const seg = (c, P, w, col, k) => { lineTo(c, P); st(c, (w + .011) * k, INK); lineTo(c, P); st(c, w * k, col); };
const TOOL = {
  mop: (c, q, k) => { seg(c, [q(-.72), q(.45)], .018, '#c98a4e', k); const a = q(-.7), b = q(-.89); for (let i = -3; i <= 3; i++) { const e = q(-.91 - .02 * (i % 2), i * .034); c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(...q(-.79, i * .03).slice(0, 2), e[0], e[1]); st(c, .05 * k, INK); } for (let i = -3; i <= 3; i++) { const e = q(-.91 - .02 * (i % 2), i * .034); c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(...q(-.79, i * .03).slice(0, 2), e[0], e[1]); st(c, .034 * k, i % 2 ? '#dfe7f2' : '#f7f9ff'); } },
  wrench: (c, q, k) => { seg(c, [q(-.07), q(.17)], .024, '#c0c6d4', k); const o = q(.2), r = .042 * k; c.beginPath(); c.arc(o[0], o[1], r, 0, TAU); c.fillStyle = '#c0c6d4'; c.fill(); st(c, .009 * k, INK); const a = q(.19), b = q(.262); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); st(c, .03 * k, INK); },
  torch: (c, q, k) => { seg(c, [q(-.06), q(.09)], .034, '#3d4660', k); seg(c, [q(.1), q(.135)], .062, '#fdb528', k); const o = q(.15); c.beginPath(); c.arc(o[0], o[1], .024 * k, 0, TAU); c.fillStyle = '#fff6cf'; c.fill(); st(c, .007 * k, INK); },
  umbrella: (c, q, k, h) => umbrellaPaint(c, ([x, y, z]) => q(y, x, z), k, h),
  keys: (c, q, k) => { const o = q(0, -.035), g = (x0, y0, x1, y1, w, col) => seg(c, [q(x0, y0), q(x1, y1)], w, col, k); c.beginPath(); c.arc(o[0], o[1], .026 * k, 0, TAU); st(c, .015 * k, INK); st(c, .007 * k, '#c0c6d4'); for (const e of [-1, 1]) { g(e * .012, -.062, e * .026, -.1, .03, '#3d4046'); g(e * .028, -.108, e * .044, -.165, .008, '#c0c6d4'); } },
};
/* h: {at: [x,y,z], space: 'chest' (default) or 'world', obj: name in OBJ or null, hand: 'relax'|'open'|'point'|'fist'|'flat',
      face: world point the screen or page looks at (default: their own head), roll, yaw, pitch: extra turns of the object, dir/palm: chest vectors for free hands, draw(c, w, h): what is on the screen} */
export const grip = (h, p, s) => {
  const O = h.space === 'world' ? h.at : add(p.C, out(p.ch, mul(h.at, p.H))), o = OBJ[h.obj];
  let F; if (h.frame) F = h.frame; else if (o) { const Z = norm(sub(h.face || p.hc, O)), X = norm(cross([0, 1, 0], Z)); F = turn([X, cross(Z, X), Z], [h.yaw || 0, h.pitch || 0, h.roll || 0]); }
  else { const Y = norm(out(p.ch, h.dir || [s * .12, -1, .12])), Z0 = out(p.ch, h.palm || [-s, 0, .3]), Z = norm(sub(Z0, mul(Y, dot(Y, Z0)))); F = [cross(Y, Z), Y, Z]; }
  const k = (h.size || 1) * p.H, sk = o ? SK[o.k](s, o) : SK.free(s, h.hand || 'relax'), W = (v) => add(O, out(F, mul(v, k)));
  const objAt = {W, O, F};
  const parts = (c, cam, L, list, withPalm) => {
    const edge = L.edge || '#39426e', e = .0032, cap = (q, r, whole = 1) => { const P = q.map((v) => cam.p(W(v))), n = q.length - 1, R = P.map((z, i) => (r || FR) * mix(whole ? 1 : .72, .58, i / n) * k * cam.F / z[2]); ribbon(c, P, R, edge, e * .8 * k * cam.F / P[0][2]); ribbon(c, P, R, INK); };
    const palm = () => { const C = []; for (const [x, y, z, r] of sk.palm) { const q = cam.p(W([x, y, z])), R = r * k * cam.F / q[2]; for (let i = 0; i < 16; i++) C.push([q[0] + Math.cos(i * TAU / 16) * R, q[1] + Math.sin(i * TAU / 16) * R]); } const q = [...C].sort((a, b) => a[0] - b[0] || a[1] - b[1]), hl = (l) => { const o = []; for (const z of l) { while (o.length > 1 && (o.at(-1)[0] - o.at(-2)[0]) * (z[1] - o.at(-2)[1]) - (o.at(-1)[1] - o.at(-2)[1]) * (z[0] - o.at(-2)[0]) <= 0) o.pop(); o.push(z); } o.pop(); return o; }, H = [...hl(q), ...hl(q.reverse())]; c.beginPath(); H.forEach((z, i) => i ? c.lineTo(...z) : c.moveTo(...z)); c.closePath(); return () => { st(c, 2 * e * k * cam.F / cam.p(O)[2], edge); c.fillStyle = INK; c.fill(); }; };
    return {cap, palm: () => palm()()};
  };
  const obj = (c, cam, L) => {
    const kk = cam.F / cam.p(O)[2] * k;
    if (o?.k === 'card') slab(c, cam, W, o, h.obj === 'phone' ? .02 : .003, h.draw, h.obj === 'phone' ? phoneBack(h.shell || '#3a3f52') : h.drawBack, h.obj === 'phone' ? (h.shell || '#3a3f52') : h.paper || '#fffdf3', L);
    else if (h.obj === 'apple') { const q = cam.p(O), r = o.r * kk, f = () => { c.beginPath(); c.moveTo(q[0], q[1] - r * .8); c.bezierCurveTo(q[0] + r * .9, q[1] - r * 1.5, q[0] + r * 1.7, q[1] + r * .5, q[0] + r * .3, q[1] + r); c.quadraticCurveTo(q[0], q[1] + r * .85, q[0] - r * .3, q[1] + r); c.bezierCurveTo(q[0] - r * 1.7, q[1] + r * .5, q[0] - r * .9, q[1] - r * 1.5, q[0], q[1] - r * .8); c.closePath(); }; f(); c.fillStyle = h.color || '#d93a30'; c.fill(); st(c, kk * .012, INK); c.beginPath(); c.moveTo(q[0], q[1] - r * .75); c.quadraticCurveTo(q[0] + r * .1, q[1] - r * 1.2, q[0] + r * .3, q[1] - r * 1.35); st(c, kk * .012, '#4a2a16'); c.beginPath(); c.arc(q[0] - r * .45, q[1] - r * .25, r * .3, 3, 4.6); st(c, kk * .01, 'rgba(255,255,255,.75)'); }
    else if (TOOL[h.obj]) TOOL[h.obj](c, (x, y = 0, z = 0) => cam.p(W([x, y, z])), kk, h, s);
    else if (h.obj === 'pen') { const a = cam.p(W([0, -.05, 0])), b = cam.p(W([.02 * s, .16, -.05])), t = cam.p(W([.0015 * s, -.032, -.003])); for (const [w, col] of [[.022, L.edge || '#39426e'], [.015, '#c9352b']]) { c.beginPath(); c.moveTo(t[0], t[1]); c.lineTo(b[0], b[1]); st(c, kk * w, col); } c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(t[0], t[1]); st(c, kk * .007, INK); }
  };
  const facing = (cam) => dot(sub(cam.pos, O), F[2]) > 0;
  const palmFirst = (cam) => facing(cam);
  return {wrist: W(sk.wrist), objAt, thing: (c, cam, L) => { if (!o) return; obj(c, cam, L); const {cap} = parts(c, cam, L); if (facing(cam)) { sk.parts.forEach((q) => q.tip && cap(q.tip, q.r, 0)); sk.parts.filter((q) => q.z > 0).forEach((q) => cap(q.p, q.r)); } },
    back: (c, cam, L) => { const {cap} = parts(c, cam, L); if (!o) return; if (facing(cam)) { sk.parts.filter((q) => q.z < 0).reverse().forEach((q) => cap(q.p, q.r)); } else { sk.parts.filter((q) => q.z > 0).forEach((q) => cap(q.p, q.r)); sk.parts.forEach((q) => q.tip && cap(q.tip, q.r, 0)); obj(c, cam, L); } },
    front: (c, cam, L) => { const K = parts(c, cam, L);
      if (!o) { const ord = [...sk.parts].sort((a, b) => (a.z - b.z) * (palmFirst(cam) ? 1 : -1)); if (facing(cam)) { K.palm(); ord.forEach((q) => K.cap(q.p, q.r)); } else { ord.forEach((q) => K.cap(q.p, q.r)); K.palm(); } return; }
      if (facing(cam)) { K.palm(); obj(c, cam, L); sk.parts.forEach((q) => q.tip && K.cap(q.tip, q.r, 0)); sk.parts.filter((q) => q.z > 0).forEach((q) => K.cap(q.p, q.r)); }
      else { sk.parts.filter((q) => q.z < 0).forEach((q) => K.cap(q.p, q.r)); K.palm(); } }};
};
// a hand alone that writes on a page drawn in the plane z = 0 (sets/details.mjs, notebook): at = where the tip of the pen is
export const penHand = (at, {sleeve = '#d9ab6a', size = 4, s = 1, col = INK} = {}) => ({at: [at[0], at[1], .05], blur: false, draw: (c, cam) => { const k = size, a = -34 * D, X = [Math.cos(a), Math.sin(a) * .9, .1], Y = norm([-Math.sin(a), Math.cos(a), .55]), Z = norm(cross(X, Y)), F = [norm(cross(Y, Z)), Y, Z], g = grip({obj: 'pen', space: 'world', frame: F, size: k, at: add(at, mul(F[1], .05 * k))}, {C: [0, 0, 0], ch: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], H: 1, hc: [0, 0, 5]}, s), w = g.wrist, e = add(w, [.2 * k, -.3 * k, .03 * k]), L = {edge: '#4a4a66'}, pt = (u) => cam.p(mix(w, e, u)), f = cam.F / cam.p(w)[2] * k;
  ribbon(c, [pt(-.02), pt(1)], [.012 * f, .024 * f], col); ribbon(c, [pt(.3), pt(1.2)], [.041 * f, .06 * f], INK, .006 * f); ribbon(c, [pt(.3), pt(1.2)], [.041 * f, .06 * f], sleeve); ribbon(c, [pt(.3), pt(.36)], [.044 * f, .045 * f], '#b98a4b'); g.back(c, cam, L); g.front(c, cam, L); }});
const phoneBack = (col) => (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.roundRect(w - 52, 14, 38, 62, 12); c.fill(); c.fillStyle = INK; for (const y of [30, 58]) { c.beginPath(); c.arc(w - 33, y, 11, 0, TAU); c.fill(); c.fillStyle = '#7fb4e6'; c.beginPath(); c.arc(w - 36, y - 3, 3.5, 0, TAU); c.fill(); c.fillStyle = INK; } };
// the ride app on a phone: price, and the old price when there is one (millimetres, 150 x 290)
export const ride = ({price, old, color, font = 'Inter', tag, pop = 1, strike = 1, big = 0}) => (c, w, h) => {
  c.fillStyle = '#f7fbff'; c.fillRect(0, 0, w, h); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#16161c'; c.font = `800 ${big ? 34 : 25}px ${font}`; c.fillText('UBER', w / 2, big ? 31 : 30);
  if (old) { c.fillStyle = '#7c7c88'; c.font = `700 ${big ? 27 : 25}px ${font}`; c.fillText(old, w / 2, 64); const n = c.measureText(old).width / 2 + 5; c.beginPath(); c.moveTo(w / 2 - n, 66); c.lineTo(w / 2 - n + 2 * n * strike, 62); st(c, 4, '#d23b30'); }
  c.save(); c.translate(w / 2, big ? 108 : old ? 104 : 88); c.scale(pop, pop); c.fillStyle = color; c.font = `800 ${big ? 34 : old ? 32 : 33}px ${font}`; c.fillText(price, 0, 0); c.restore();
  const y = 140; c.fillStyle = '#dfe9df'; c.fillRect(12, y, w - 24, h - y - 14); c.save(); c.beginPath(); c.rect(12, y, w - 24, h - y - 14); c.clip(); for (const [a, b, d, e] of [[12, y + 40, w, y + 34], [12, y + 88, w, y + 92], [52, y, 48, h], [104, y, 108, h]]) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); st(c, 9, '#fff'); } c.beginPath(); c.moveTo(34, y + 100); c.lineTo(50, y + 89); c.lineTo(50, y + 38); c.lineTo(106, y + 36); st(c, 6, '#2f6fd0'); c.beginPath(); c.arc(106, y + 24, 12, 0, TAU); c.fillStyle = '#e03b30'; c.fill(); c.beginPath(); c.moveTo(95, y + 29); c.lineTo(106, y + 48); c.lineTo(117, y + 29); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(106, y + 24, 4.5, 0, TAU); c.fill(); c.restore();
};

// the old app (hook A, Halloween 2011): a large "2x" and a round YES button; press 0 to 1. The doorbell (sets/details.mjs) is round and as large: the click passes from one to the other.
export const surge = ({press = 0, pop = 1, font = 'Inter'} = {}) => (c, w, h) => { c.fillStyle = '#20243c'; c.fillRect(0, 0, w, h); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.font = `800 22px ${font}`; c.fillText('UBER', w / 2, 30); c.save(); c.translate(w / 2, 92); c.scale(pop, pop); c.fillStyle = '#ffb52e'; c.font = `800 74px ${font}`; c.fillText('2x', 0, 0); c.restore(); const r = 46 * (1 - .07 * press), y = 200; c.beginPath(); c.arc(w / 2, y + 7, 48, 0, TAU); c.fillStyle = '#0f3d22'; c.fill(); c.beginPath(); c.arc(w / 2, y + 6 * press, r, 0, TAU); c.fillStyle = press > .5 ? '#3fae62' : '#35c46a'; c.fill(); st(c, 4, INK); c.fillStyle = '#fff'; c.font = `800 30px ${font}`; c.fillText('YES', w / 2, y + 1 + 6 * press); };
