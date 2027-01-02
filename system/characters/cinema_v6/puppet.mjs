// Style A puppet: a real 3D skeleton drawn as a flat cartoon with thick outlines, for any camera angle.
// draw(ctx, cam, look, state): cam from system/cinema/stage.mjs (cam.p(point) -> [x, y, depth], cam.pos, cam.R, cam.U, cam.F).
import {D, ID, add, clamp, cross, dot, into, joint, len, mix, mul, norm, out, sub, turn} from './vec.mjs';
import {grip, ribbon} from './hands.mjs';
export const INK = '#0b0b10', HR = .3;          // outline colour, head radius in metres
const TAU = Math.PI * 2;
const poly = (c, pts, close = true) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); if (close) c.closePath(); };
const curve = (c, p, close = false) => { c.beginPath(); const n = p.length; if (close) { const m = (i) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.moveTo(...m(0)); for (let i = 1; i <= n; i++) c.quadraticCurveTo(p[i % n][0], p[i % n][1], ...m(i)); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], ...(i === n - 2 ? [p[n - 1][0], p[n - 1][1]] : [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2])); if (n === 2) c.lineTo(p[1][0], p[1][1]); } };
const ink = (c, w, col = INK) => { c.lineWidth = w; c.strokeStyle = col; c.lineJoin = c.lineCap = 'round'; c.stroke(); };
const fill = (c, col) => { c.fillStyle = col; c.fill(); };
const hull = (pts) => { const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]), h = (l) => { const o = []; for (const q of l) { while (o.length > 1 && (o.at(-1)[0] - o.at(-2)[0]) * (q[1] - o.at(-2)[1]) - (o.at(-1)[1] - o.at(-2)[1]) * (q[0] - o.at(-2)[0]) <= 0) o.pop(); o.push(q); } o.pop(); return o; }; return [...h(p), ...h(p.reverse())]; };
export const shapes = {poly, curve, ink, fill, hull};

// fill a path with a flat colour, a shade on the side away from the light, a thin warm edge toward it
const shaded = (c, path, col, L, s, k = 1) => {
  c.save(); path(); fill(c, col); c.clip();
  const sh = (dx, dy, color) => { c.save(); c.beginPath(); c.rect(-1e4, -1e4, 3e4, 3e4); c.translate(dx, dy); path(1); c.restore(); c.fillStyle = color; c.fill('evenodd'); };
  sh(L[0] * s * .17 * k, L[1] * s * .17 * k, L.shade || 'rgba(20,16,70,.26)');
  if (L.warm) sh(-L[0] * s * .055 * k, -L[1] * s * .055 * k, L.warm);
  c.restore();
};

/* state (all optional but pos): pos [x,0,z]; yaw, pelvis {yaw, dx, dy, dz}; lean (forward), side, twist, squash (1 = none), breath;
   head {yaw, pitch, roll} relative to the chest, or aim (a world point) with aimK; gaze (world point); f (from acting.face); blink; mouth {o, s: 'o'|'w'|'r'|'c'};
   l, r: hands {at: world or chest point, frame, grip, obj, pole, over}; feet {l, r: [x, z] offsets, yaw}; hang {hood, skirt, hair}: 2D lags. */
export const pose = (look, st) => {
  const H = look.h || 1, s = {lean: 0, side: 0, twist: 0, squash: 1, yaw: 0, breath: 0, ...st}, q = s.squash;
  const base = turn(ID, [s.yaw, 0, 0]), pv = {dx: 0, dy: 0, dz: 0, yaw: 0, ...s.pelvis};
  const P0 = add(s.pos, out(base, [pv.dx, ((look.hip ?? .645) + pv.dy) * H * (1 - (1 - q) * .5), pv.dz])), pel = turn(base, [pv.yaw, 0, 0]);
  const ch = turn(turn(base, [s.twist, 0, 0]), [0, s.lean, s.side]), T = .5 * H * q * (1 + s.breath * .012);
  const up0 = norm(mix(base[1], ch[1], .25)), P1 = add(P0, mul(up0, T * .5)), C = add(P1, mul(ch[1], T * .5));
  const neck = add(C, out(ch, [0, .055 * H, .01])), hc = add(neck, out(turn(ch, [0, -s.lean * .5, -s.side * .4]), [0, .285 * H, .03 + (s.head?.out || 0)]));
  let hy = s.head?.yaw || 0, hp = s.head?.pitch || 0;
  const aimed = (pt, m = ch) => { const d = into(m, norm(sub(pt, hc))); return [Math.atan2(d[0], d[2]) / D, -Math.asin(clamp(d[1], -1, 1)) / D]; };
  if (s.aim) { const [a, b] = aimed(s.aim); const k = s.aimK ?? .8; hy += clamp(a * k, -78, 78); hp += clamp(b * k, -34, 24); }
  const head = turn(ch, [hy, hp, s.head?.roll || 0]);
  return {...s, H, base, pel, ch, P0, P1, C, T, neck, hc, headF: head, chestAt: (v) => add(C, out(ch, mul(v, H)))};
};

const spine = (p, v) => v < 0 ? add(p.P0, mul(p.base[1], v * p.T)) : v > 1 ? add(p.C, mul(p.ch[1], (v - 1) * p.T)) : (() => { const a = mix(p.P0, p.P1, v), b = mix(p.P1, p.C, v); return mix(a, b, v); })();
const frameAt = (p, v) => { const k = clamp(v), m = (i) => norm(mix(p.pel[i], p.ch[i], k)), up = norm(mix(p.pel[1], p.ch[1], k)), l = m(0), f = norm(cross(l, up)); return [norm(cross(up, f)), up, f]; };
const secAt = (secs, v) => { let i = 0; while (i < secs.length - 2 && v > secs[i + 1][0]) i++; const [v0, a0, b0] = secs[i], [v1, a1, b1] = secs[i + 1], u = clamp((v - v0) / (v1 - v0)); return [mix(a0, a1, u), mix(b0, b1, u)]; };

const torso = (c, cam, look, p, L) => {
  const secs = look.torso, sw = p.hang?.skirt || [0, 0], ctr = (v) => { const q = spine(p, v); return v < 0 ? add(q, out(p.base, [sw[0] * -v * 1.6, 0, sw[1] * -v * 1.6])) : q; };
  const sx = p.H / Math.sqrt(p.squash), at = (v) => { const [a, b] = secAt(secs, v), m = frameAt(p, v); return {c: ctr(v), A: mul(m[0], a * sx), B: mul(m[2], b * sx), m, a, b}; };
  const v0 = secs[0][0] * (1 - .8 * (p.sit || 0)), v1 = secs.at(-1)[0], N = 18, lft = [], rgt = [];
  const S = cam.p(p.C), k = cam.F / S[2], lw = .024 * k * p.H;
  for (let i = 0; i <= N; i++) {
    const v = mix(v0, v1, i / N), o = at(v), q = cam.p(o.c), e = cam.p(ctr(v + .02)), t = Math.hypot(e[0] - q[0], e[1] - q[1]) || 1, n = [-(e[1] - q[1]) / t, (e[0] - q[0]) / t];
    const a = cam.p(add(o.c, o.A)), b = cam.p(add(o.c, o.B)), w = Math.hypot((a[0] - q[0]) * n[0] + (a[1] - q[1]) * n[1], (b[0] - q[0]) * n[0] + (b[1] - q[1]) * n[1]);
    lft.push([q[0] + n[0] * w, q[1] + n[1] * w]); rgt.push([q[0] - n[0] * w, q[1] - n[1] * w]);
  }
  const o0 = at(v0), rim = []; for (let i = 0; i < 24; i++) rim.push(cam.p(add(o0.c, add(mul(o0.A, Math.cos(i / 24 * TAU)), mul(o0.B, Math.sin(i / 24 * TAU))))));
  const q0 = cam.p(o0.c), side = (z) => (z[0] - lft[0][0]) * (rgt[0][1] - lft[0][1]) - (z[1] - lft[0][1]) * (rgt[0][0] - lft[0][0]);
  const dn = [q0[0] + (q0[0] - cam.p(ctr(v0 + .1))[0]), q0[1] + (q0[1] - cam.p(ctr(v0 + .1))[1])], sg = Math.sign(side(dn)) || 1, dir = [rgt[0][0] - lft[0][0], rgt[0][1] - lft[0][1]];
  const hem = rim.filter((z) => side(z) * sg > 0).sort((a, b) => (b[0] - a[0]) * dir[0] + (b[1] - a[1]) * dir[1]);
  const body = [...lft, ...[...rgt].reverse(), ...hem];
  const path = (keep) => { if (!keep) c.beginPath(); const n = body.length, m = (i) => [(body[i % n][0] + body[(i + 1) % n][0]) / 2, (body[i % n][1] + body[(i + 1) % n][1]) / 2]; c.moveTo(...m(0)); for (let i = 1; i <= n; i++) c.quadraticCurveTo(...body[i % n].slice(0, 2), ...m(i)); c.closePath(); };
  shaded(c, () => path(), look.top, Object.assign([0, 0], {shade: 'rgba(0,0,0,0)'}), 1);
  // a point on the cloth: th = degrees from the front toward their left, v = height (0 hips, 1 shoulders). Hidden points slide to the edge.
  const surf = (th, v, r = 1) => { const o = at(v), V = into(o.m, norm(sub(cam.pos, o.c))), t0 = Math.atan2(V[0] * o.a, V[2] * o.b) / D; let d = ((th - t0 + 540) % 360) - 180; const vis = Math.abs(d) < 90; d = clamp(d, -90, 90); const a = (t0 + d) * D; return Object.assign(cam.p(add(o.c, add(mul(o.A, Math.sin(a) * r), mul(o.B, Math.cos(a) * r)))), {vis}); };
  const om = at(.5), Vm = into(om.m, norm(sub(cam.pos, om.c))), t0m = Math.atan2(Vm[0] * om.a, Vm[2] * om.b) / D;
  const K = {c, surf, lw, k, p, L, cam,
    patch: (pts, col, w = .6, line = INK) => { for (const sh of [-360, 0, 360]) { let q = pts.map(([a, b]) => [a + sh - t0m, b]); for (const [s, l] of [[1, 90], [-1, 90]]) { const o = []; q.forEach((z, i) => { const y = q[(i + q.length - 1) % q.length], zi = z[0] * s <= l, yi = y[0] * s <= l; if (zi !== yi) { const u = (l * s - y[0]) / (z[0] - y[0]); o.push([l * s, mix(y[1], z[1], u)]); } if (zi) o.push(z); }); q = o; } if (q.length < 3) continue;
      const e = []; q.forEach((z, i) => { const y = q[(i + 1) % q.length], n = Math.max(1, Math.ceil(Math.max(Math.abs(y[0] - z[0]) / 12, Math.abs(y[1] - z[1]) / .15))); for (let j = 0; j < n; j++) e.push(surf(mix(z[0], y[0], j / n) + t0m, mix(z[1], y[1], j / n))); }); poly(c, e); fill(c, col); if (w) ink(c, lw * w, line); } },
    line: (pts, w = .6, col = INK) => { let run = []; const go = () => { if (run.length > 1) { curve(c, run); ink(c, lw * w, col); } run = []; }; pts.forEach((z, i) => { const y = pts[i + 1] || z, n = y === z ? 1 : Math.max(1, Math.ceil(Math.abs(y[0] - z[0]) / 10)); for (let j = 0; j < n; j++) { const q = surf(mix(z[0], y[0], j / n), mix(z[1], y[1], j / n)); q.vis ? run.push(q) : go(); } }); go(); },
    dot: (a, b, r, col, w = .4) => { const q = surf(a, b); if (!q.vis) return; c.beginPath(); c.arc(q[0], q[1], r * k, 0, TAU); fill(c, col); if (w) ink(c, lw * w); }};
  c.save(); path(); c.clip(); look.cloth?.(K); c.restore();
  // light over the clothes too
  c.save(); path(); c.clip(); const sh = (d, col) => { c.beginPath(); c.rect(-1e4, -1e4, 3e4, 3e4); c.save(); c.translate(L[0] * d, L[1] * d); path(1); c.restore(); c.fillStyle = col; c.fill('evenodd'); };
  sh(.075 * k, L.shade); if (L.warm) sh(-.022 * k, L.warm); c.restore();
  path(); ink(c, lw); look.over?.(K); return K;
};

const limb = (c, cam, a, j, b, r, col, rimCol) => {
  const A = cam.p(a), J = cam.p(j), B = cam.p(b), w = 2 * r * cam.F / J[2], go = () => { c.beginPath(); c.moveTo(A[0], A[1]); const m = (p, q, t) => [mix(p[0], q[0], t), mix(p[1], q[1], t)]; c.lineTo(...m(A, J, .55)); c.quadraticCurveTo(J[0], J[1], ...m(J, B, .45)); c.lineTo(B[0], B[1]); };
  if (rimCol) { go(); ink(c, w * 1.16, rimCol); } go(); ink(c, w, col);
};
// arms: as thin as the legs, finer from the elbow to the wrist
const armLimb = (c, cam, a, j, b, H, col, edge) => { const A = cam.p(a), J = cam.p(j), B = cam.p(b), m = (p, q, t) => [mix(p[0], q[0], t), mix(p[1], q[1], t), mix(p[2], q[2], t)], P = [A, m(A, J, .6), J, m(J, B, .35), m(J, B, .7), B], R = [.025, .024, .0215, .018, .014, .011].map((r, i) => r * H * cam.F / P[i][2]); if (edge) ribbon(c, P, R, edge, .0028 * H * cam.F / J[2]); ribbon(c, P, R, col); };
const legs = (c, cam, look, p, L, which) => {
  const s = which === 'l' ? 1 : -1, ft = {...p.feet}[which] || [s * .1, 0], yaw = (p.feet?.yaw || 0) + s * 14;
  const hip = add(p.P0, out(p.pel, [s * .09 * p.H, 0, 0])), ank = add(p.pos, out(p.base, [ft[0] * p.H, .05 + (ft[2] || 0), ft[1] * p.H])), m = turn(p.base, [yaw, 0, 0]);
  const [kn, an] = joint(hip, ank, .303 * p.H, .3 * p.H, add(m[2], mul(p.base[1], .1)));
  limb(c, cam, hip, kn, an, .0265 * p.H, look.leg || INK, L.edge);
  const toe = cam.p(add(an, out(m, [0, -.02, .12 * p.H]))), heel = cam.p(add(an, out(m, [0, -.02, -.02]))), w = .06 * p.H * cam.F / toe[2];
  c.beginPath(); c.moveTo(heel[0], heel[1]); c.lineTo(toe[0], toe[1]); ink(c, w * 1.14, L.edge || INK); c.beginPath(); c.moveTo(heel[0], heel[1]); c.lineTo(toe[0], toe[1]); ink(c, w, look.shoe || INK);
};

export const draw = (c, cam, look, state, light = {}) => {
  const p = state.hc ? state : pose(look, state), H = p.H, hcS = cam.p(p.hc), R = look.hr || HR, k = cam.F / hcS[2] * R * H, lw = k * .062;
  if (hcS[2] < .15 && !look.pov) return p;
  const toL = light.at ? norm(sub(light.at, p.hc)) : [0, 1, 0], L = Object.assign([dot(toL, cam.R), -dot(toL, cam.U)], {shade: light.shade || 'rgba(16,12,74,.3)', warm: light.warm, edge: light.edge});
  const w = norm(sub(cam.pos, p.hc)), back = dot(p.ch[2], w) < 0;
  const depth = (q) => cam.p(q)[2], arm = (which) => {
    const s = which === 'l' ? 1 : -1, h = {...(p[which] || {at: [s * .24, -.5, .04]})}, sh = add(p.C, out(p.ch, [s * .15 * H, -.05 * H + (h.shrug || 0), 0]));
    const g = grip(h, p, s), wr = g.wrist, [el, w2] = joint(sh, wr, .27 * H, .26 * H, out(p.ch, h.pole || [s * .7, -1, -.5]));
    const near = h.over ?? (depth(mix(el, w2, .5)) < depth(add(p.C, mul(p.ch[1], -.2))) - .02 || (s > 0) === (dot(p.ch[0], w) > 0) && Math.abs(dot(p.ch[0], w)) > .55);
    return {near, only: () => g.thing?.(c, cam, L), draw: () => { globalThis.WD_CHECK?.push({hand: which, pos: p.pos, gap: Math.hypot(...sub(wr, w2)), at: cam.p(w2), obj: h.obj}); g.back?.(c, cam, L); armLimb(c, cam, sh, el, w2, H, look.arm || INK, L.edge); g.front(c, cam, L, w2); }};
  };
  // pov: we are this person, only the arms are seen
  if (look.pov) { [arm('l'), arm('r')].forEach((a, i) => (state[i ? 'r' : 'l']?.obj || state[i ? 'r' : 'l']?.space === 'world') && (look.only ? a.only() : a.draw())); return p; }
  // small forms (cast.mjs, MOUSE, CAT, FISH): bare = the head alone; behind and after: what is drawn before and after the body (tail, bowl)
  const X = {c, cam, p, L, k, lw, H, shaded, shapes}; if (look.bare) { look.behind?.(X); head(c, cam, look, p, L, {w, k, lw, hcS}); look.after?.(X); return p; }
  const A = look.noArms ? [] : [arm('l'), arm('r')], order = depth(add(p.P0, p.pel[0])) > depth(sub(p.P0, p.pel[0])) ? ['l', 'r'] : ['r', 'l'];
  look.behind?.(X); if (!look.noLegs) order.forEach((x) => legs(c, cam, look, p, L, x));
  A.filter((a) => !a.near).forEach((a) => a.draw());
  const hood = () => { if (!look.hood) return; const hg = p.hang?.hood || [0, 0], q = cam.p(add(p.C, out(p.ch, [0, .03 * H + hg[1], -.1 * H]))), e = Math.abs(dot(p.ch[2], w)), rx = mix(.14, .215, e) * H * cam.F / q[2], ry = .115 * H * cam.F / q[2], f = (keep) => { if (!keep) c.beginPath(); c.moveTo(q[0] + rx, q[1]); c.bezierCurveTo(q[0] + rx * 1.02, q[1] + ry * 1.5, q[0] - rx * 1.02, q[1] + ry * 1.5, q[0] - rx, q[1]); c.bezierCurveTo(q[0] - rx * .95, q[1] - ry * 1.1, q[0] + rx * .95, q[1] - ry * 1.1, q[0] + rx, q[1]); c.closePath(); };
    shaded(c, f, look.top, L, rx * .5); f(); ink(c, lw * .9); if (back) { c.beginPath(); c.ellipse(q[0], q[1] - ry * .28, rx * .72, ry * .42, 0, 0, TAU); fill(c, look.hoodIn || '#b9500c'); ink(c, lw * .7); } };
  const neck = () => { const a = cam.p(add(p.C, out(p.ch, [0, -.02, 0]))), b = cam.p(mix(p.neck, p.hc, .35)); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); ink(c, k * .42); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); ink(c, k * .32, look.neckC || look.skin2 || look.skin); };
  if (!back) hood();
  if (back) neck();
  torso(c, cam, look, p, L);
  if (back) hood(); else neck(), look.collar?.({c, cam, p, L, k, lw});
  head(c, cam, look, p, L, {w, k, lw, hcS});
  A.filter((a) => a.near).forEach((a) => a.draw()); look.after?.(X);
  return p;
};

const head = (c, cam, look, p, L, {w, k, lw, hcS}) => {
  // screen frame of the head: U' and R' seen from the camera
  const Rr = norm(cross(cam.U, w)), Ur = cross(w, Rr), M = p.headF, ro = Math.atan2(dot(M[1], Rr), dot(M[1], Ur)), cr = Math.cos(ro), sr = Math.sin(ro), sq = p.headSq || 1, sy = sq, sx = 1 / Math.sqrt(sq);
  const back2 = (x, y, z) => into(M, add(add(mul(Rr, x * cr + y * sr), mul(Ur, -x * sr + y * cr)), mul(w, z)));         // view -> head
  const view = (v) => { const g = out(M, v), x = dot(g, Rr), y = dot(g, Ur); return [x * cr - y * sr, x * sr + y * cr, dot(g, w)]; };          // head -> view, roll removed
  const P2 = (x, y) => { x *= sx; y *= sy; return [hcS[0] + k * (x * cr + y * sr), hcS[1] - k * (-x * sr + y * cr)]; };
  const P = (v, edge = 0) => { let [x, y, z] = view(v); if (edge && z < 0) { const n = Math.hypot(x, y) || 1, r = len(v); x *= r / n; y *= r / n; } return Object.assign(P2(x, y), {z}); };
  const on = (u, v, r = 1) => mul([u, v, Math.sqrt(Math.max(.02, 1 - u * u - v * v))], r);                // face map: u toward their left, v up
  const ring = (f, n = 72) => Array.from({length: n}, (_, i) => f(i / n * TAU));
  const jaw = (x, y) => { const d = back2(x, y, 0); return 1 + (look.jaw || 0) * Math.max(0, -d[1]) * Math.max(0, d[2]); };
  const skull = (keep) => { const q = ring((a) => { const x = Math.cos(a), y = Math.sin(a), r = jaw(x, y); return P2(x * r, y * r * (look.tall || 1)); }); if (!keep) c.beginPath(); q.forEach((z, i) => i ? c.lineTo(...z) : c.moveTo(...z)); c.closePath(); };
  const K = {hcS, cam, c, P, P2, on, view, back2, ring, k, lw, L, look, p, w, hull, poly, curve, ink, fill, shaded, clamp, mix};
  if (look.mask) return look.mask(K);
  const hr = look.hair, rho = (d) => hr.r + (hr.bump ? hr.bump(d) : 0);
  // ears
  const ear = (s, front) => { if (look.noEars) return; const v = view([s * 1.0, -.02, -.04]); if ((v[2] > .12) !== front) return; const q = P2(v[0] * 1.03, v[1]), rx = k * .13 * (front ? .85 : 1), ry = k * .19; const f = (keep) => { if (!keep) c.beginPath(); c.ellipse(q[0], q[1], rx, ry, ro, 0, TAU); }; shaded(c, f, look.skin, L, k * .2); f(); ink(c, lw * .9); if (front) { c.beginPath(); c.arc(q[0], q[1], rx * .5, 1, 4.4); ink(c, lw * .5); } look.ring && (c.beginPath(), c.arc(q[0], q[1] + ry * 1.15, k * .045, 0, TAU), fill(c, '#fdb528'), ink(c, lw * .5)); };
  look.backHead?.(K); hr?.back?.(K); look.hat?.back?.(K); ear(1, false); ear(-1, false);
  skull(); fill(c, INK); shaded(c, skull, look.skin, L, k); skull(); ink(c, lw);
  K.brows = []; face(K);
  // hair: everything above a hairline drawn on the skull, with its own outline
  if (hr?.line) {
    const loop = ring((a) => { const y = hr.line(Math.abs(a > Math.PI ? a - TAU : a) / D, (a > Math.PI ? a - TAU : a) / D, K), s = Math.sqrt(Math.max(0, 1 - y * y)); return mul([Math.sin(a) * s, y, Math.cos(a) * s], 1.03); }, 120), vis = loop.map((v) => view(v)[2] > 0), n = loop.length, st = vis.findIndex((b, i) => b && !vis[(i + n - 1) % n]);
    const arc = []; if (st >= 0) for (let i = 0; i < n && vis[(st + i) % n]; i++) arc.push(loop[(st + i) % n]);
    const limbPt = (a) => { const x = Math.cos(a), y = Math.sin(a), r = rho(back2(x, y, 0)); return P2(x * r, y * r); };
    let pts = null;
    if (arc.length > 2) {
      const e = view(arc.at(-1)), b = view(arc[0]), a0 = Math.atan2(e[1], e[0]), a1 = Math.atan2(b[1], b[0]); let d = ((a1 - a0) % TAU + TAU) % TAU; const t = back2(Math.cos(a0 + d / 2), Math.sin(a0 + d / 2), 0), az = Math.atan2(t[0], t[2]) / D; if (t[1] < hr.line(Math.abs(az), az)) d -= TAU;
      pts = [...arc.map((v) => P(v)), ...Array.from({length: 61}, (_, i) => limbPt(a0 + d * i / 60))];
    } else if (view([0, 1, 0])[2] > -.2 || dot(M[2], w) < 0) pts = ring(limbPt);
    if (pts) { const f = (keep) => { if (!keep) c.beginPath(); pts.forEach((z, i) => i ? c.lineTo(z[0], z[1]) : c.moveTo(z[0], z[1])); c.closePath(); }; shaded(c, f, hr.c, L, k * .8); c.save(); f(); c.clip(); hr.in?.(K); c.restore(); f(); ink(c, lw); }
  }
  c.save(); K.brows.forEach((b) => b()); c.restore(); ear(1, true); ear(-1, true); hr?.front?.(K); look.hat?.front?.(K);
};

const face = (K) => {
  const {c, P, P2, on, view, k, lw, look, p, back2} = K, f = look.open ? {...p.f, lid: p.f.lid.map((v) => v >= .97 ? v : Math.max(0, v - look.open) * 1.2), w: p.f.w * 1.3} : p.f, blink = p.blink || 0;
  if (view([0, 0, 1])[2] < -.55) return;
  const ey = look.eye || {u: .33, v: .06, a: .25, b: .27};
  c.save();
  look.beard?.(K);
  // eyes
  const g0 = p.gaze ? into(p.headF, norm(sub(p.gaze, p.hc))) : [0, 0, 1], gz = Math.max(g0[2], .3), gx = clamp(g0[0] / gz * 1.15, -.66, .66), gy = clamp(g0[1] / gz * 1.3, -.62, .5);
  const eyes = [1, -1].map((s) => { const i = s > 0 ? 0 : 1, E = (u, v, r = 1) => P(on(s * ey.u + u * ey.a, ey.v + v * ey.b, r), 1); return {s, i, E, z: view(on(s * ey.u, ey.v))[2]}; }).sort((a, b) => a.z - b.z);
  for (const {s, i, E, z} of eyes) {
    if (z < .02) continue;
    const lidC = look.lid || look.skin2 || look.skin, cl = Math.max(blink, p.wink?.[i] || 0), up = mix(mix(1, -.8, clamp(f.lid[i])), -.8, cl), lo = mix(-1 + f.low * 2, -.82, cl), tl = f.tilt * (1 - cl) * D, bow = mix(.1, -.3, clamp(cl + f.lid[i] - .55));
    const outl = () => poly(c, K.ring((a) => E(Math.cos(a), Math.sin(a)), 40)), top = (u) => up + Math.tan(tl) * u * s * 1.3 + bow * (1 - u * u), bot = (u) => lo - f.low * .25 * u * u;
    const nn = look.glasses ? look.glasses : null;
    c.save(); outl(); fill(c, '#fff'); c.clip();
    const pr = (look.pupil || .28) * f.pupil, px = gx, py = clamp(gy, -.6, .55);
    poly(c, K.ring((a) => E(px + Math.cos(a) * pr, py + Math.sin(a) * pr * (look.pupilTall || 1.05)), 24)); fill(c, INK);
    const hl = E(px + .07 - .14 * (s > 0 ? 0 : 0), py + pr * .45); c.beginPath(); c.arc(hl[0], hl[1], k * .019, 0, TAU); fill(c, '#fff');
    const U = [-1.2, -.8, -.4, 0, .4, .8, 1.2]; c.beginPath(); [...U.map((u) => E(u, top(u))), E(1.2, 1.5), E(0, 1.5), E(-1.2, 1.5)].forEach((q, j) => j ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); fill(c, lidC);
    if (f.low > .02) { c.beginPath(); [...U.map((u) => E(u, bot(u))), E(1.2, -1.5), E(-1.2, -1.5)].forEach((q, j) => j ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); fill(c, lidC); curve(c, U.map((u) => E(u, bot(u)))); ink(c, lw * .55); }
    c.restore();
    if (!nn) { outl(); ink(c, lw * .72); }
    const e = 1.06, xs = (v) => Math.sqrt(Math.max(0, 1 - clamp(v, -1, 1) ** 2)) * e + .02, a = xs(top(-.9)), b = xs(top(.9)), q = Array.from({length: 9}, (_, j) => { const u = mix(-a, b, j / 8); return E(u, top(u)); });
    if (!(f.lid[i] < (nn ? .2 : .1) && cl < .05)) { curve(c, q); ink(c, lw * .95); }
    if (look.lash) { const o = s > 0 ? b : -a, r = E(o, top(o)), r2 = E(o * 1.28, top(o) + .22); c.beginPath(); c.moveTo(r[0], r[1]); c.lineTo(r2[0], r2[1]); ink(c, lw * .8); }
    if (nn) { poly(c, K.ring((a) => E(Math.cos(a) * nn.r, Math.sin(a) * nn.r, 1.03), 40)); ink(c, lw * (nn.w || .95)); }
    // brow: drawn over the hair
    const [bh, ba] = s > 0 ? f.L : f.R, w = look.brow || 1.5; if (!look.noBrow) K.brows.push(() => { const V = (u) => ((nn ? nn.r + .1 : 1.2) + bh * 3.2 + .16 * (1 - u * u)) + Math.tan(ba * D) * u * s * .95; curve(c, [-.85, -.4, .1, .5, .85].map((u) => E(u * .95, V(u), 1.02))); ink(c, lw * w, look.browC || INK); });
  }
  if (look.glasses) { const b = [-1, -.4, .4, 1].map((u) => P(on(u * (ey.u - ey.a * look.glasses.r), ey.v + .07 * (1 - u * u), 1.05), 1)); curve(c, b); ink(c, lw * (look.glasses.arm || .9)); for (const s of [1, -1]) { const v = view([s, 0, .2]); if (v[2] > 0) { const a = P(on(s * (ey.u + ey.a * look.glasses.r), ey.v, 1.03), 1), b2 = P([s * 1.0, .04, -.02], 1); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b2[0], b2[1]); ink(c, lw * .8); } } }
  // the glint of the detective (D-159): glint {side: 1 his left lens or -1, u: 0 to 1}
  if (look.glasses && p.glint && p.glint.u > 0 && p.glint.u < 1) { const s = p.glint.side, u = p.glint.u, E = (a, b) => P(on(s * ey.u + a * ey.a, ey.v + b * ey.b, 1.02), 1); c.save(); poly(c, K.ring((a) => E(Math.cos(a), Math.sin(a)), 40)); c.clip(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = clamp(Math.min(u / .15, (1 - u) / .3)); fill(c, '#7fd0ee'); c.globalCompositeOperation = 'source-over'; const x = mix(-1.9, 1.9, clamp(u / .75)); for (const [a, b] of [[0, .6], [-.5, .2]]) { poly(c, [E(x + a - .3, -1.1), E(x + a + .4, 1.1), E(x + a + .4 + b, 1.1), E(x + a - .3 + b, -1.1)]); fill(c, '#fff'); } c.restore(); const q = Math.sin(Math.PI * clamp((u - .35) / .65)) * k * .3, o = E(.8, .85); if (q > .5) { c.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? q * .2 : q, a = i * Math.PI / 4 + u * .5; c.lineTo(o[0] + Math.cos(a) * r, o[1] + Math.sin(a) * r); } c.closePath(); fill(c, '#ffe98a'); ink(c, lw * .6 * clamp(q / (k * .15))); } }
  // mouth
  const m = p.mouth || {o: 0, s: 'c'}, o = clamp(m.o), W = f.w * (m.s === 'r' ? mix(1, .55, Math.min(1, o * 3)) : m.s === 'w' ? 1.1 : 1), my = look.mouthV || -.42, mu = f.skew * .09;
  const F = (u, dv = 0) => P(on(mu + u * W, my + dv, 1.005), 1), cv = (u) => f.smile * .13 * (u * u - .45) + f.skew * u * .07, half = Array.from({length: 17}, (_, i) => i / 8 - 1);
  if (view(on(0, my))[2] > -.3) {
    if (look.mouthBack) look.mouthBack(K);
    if (o > .05) {
      const op = (m.s === 'r' ? .2 : m.s === 'w' ? .17 : .27) * o + .03, hi = half.map((u) => F(u, cv(u) * .55 + (m.s === 'r' ? .05 * (1 - u * u) : 0))), loo = half.map((u) => F(u * .94, cv(u) * .55 - op * (1 - u ** 4 * .95)));
      const mo = () => { c.beginPath(); hi.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); [...loo].reverse().forEach((q) => c.lineTo(q[0], q[1])); c.closePath(); };
      mo(); fill(c, '#3c0f18'); c.save(); c.clip(); if (m.s !== 'r') { c.beginPath(); [...half.map((u) => F(u, cv(u) * .55 + .04)), ...[...half].reverse().map((u) => F(u, cv(u) * .55 - .055))].forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); fill(c, '#fff'); } const tq = F(.05, cv(0) * .55 - op * 1.02); c.beginPath(); c.ellipse(tq[0], tq[1], k * W * .55, k * op * .42, 0, 0, TAU); fill(c, '#e0575f'); c.restore(); mo(); ink(c, lw * .85);
    } else { curve(c, half.map((u) => F(u, cv(u)))); ink(c, lw * .95); }
    if (Math.abs(f.skew) > .4 || f.smile > .7) { const s = f.skew >= 0 ? 1 : -1, d = f.smile > .9 ? [1, -1] : [s]; for (const e of d) { const a = F(e * 1.16, cv(e) + .06), b = F(e * 1.2, cv(e) - .05); c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(...F(e * 1.32, cv(e)).slice(0, 2), b[0], b[1]); ink(c, lw * .55); } }
  }
  c.restore();
  // nose: a bump that turns with the head and breaks the outline in profile
  const nz = look.nose || {r: .085, out: 1.2, v: -.13}, inF = clamp(Math.min(K.hcS[0] + k, K.cam.W - K.hcS[0] + k) / (k * .35)), tipR = 1 + (nz.out - 1) * .42 * inF, bs = P([0, nz.v + .1, .98]), tp = P([0, nz.v, tipR]);
  if (view([0, 0, 1])[2] > -.25 && inF > .05) { let ox = bs[0] - tp[0], oy = bs[1] - tp[1]; const u0 = P2(0, .1), u1 = P2(0, 0), n = Math.hypot(ox, oy) || 1; ox = ox / k * 2.4 + (u0[0] - u1[0]) / k * .9; oy = oy / k * 2.4 + (u0[1] - u1[1]) / k * .9; const a = Math.atan2(oy, ox), r = nz.r * k * inF, far = clamp(n / k * 5);
    const g = mix(1.0, 1.35, far), e1 = [tp[0] + r * Math.cos(a + g), tp[1] + r * Math.sin(a + g)], e2 = [tp[0] + r * Math.cos(a - g), tp[1] + r * Math.sin(a - g)], b1 = P([0, nz.v + .24, .95]), b2 = P([0, nz.v - nz.r - .03, .97]), up = (z, y) => z[1] < y[1], [t1, t2] = up(b1, b2) === up(e1, e2) ? [b1, b2] : [b2, b1], m = far * .95;
    const q1 = [mix(e1[0], t1[0], m), mix(e1[1], t1[1], m)], q2 = [mix(e2[0], t2[0], m), mix(e2[1], t2[1], m)];
    const go = () => { c.beginPath(); c.moveTo(q1[0], q1[1]); c.quadraticCurveTo(mix(q1[0], e1[0], .7), mix(q1[1], e1[1], .5), e1[0], e1[1]); c.arc(tp[0], tp[1], r, a + g, a - g + TAU); c.quadraticCurveTo(mix(q2[0], e2[0], .6), mix(q2[1], e2[1], .6), q2[0], q2[1]); };
    if (r) { go(); c.lineTo(mix(q2[0], bs[0], far), mix(q2[1], bs[1], far)); fill(c, look.skin); go(); ink(c, lw * .8); } }
  look.moust?.(K);
};
