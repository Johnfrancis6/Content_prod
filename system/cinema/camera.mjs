import {D, add, cross, dot, mix, mul, norm, sub} from '../characters/cinema_v6/vec.mjs';
import {ease, noise, path} from '../characters/cinema_v6/acting.mjs';
// A shot as places and travels (docs/v4/camera.md, 3): rig([[t0, t1, {pos, to, fov, roll, focus, hand}], ...], t).
// Between t0 and t1 the camera is LOCKED: nothing moves, not even the focus. Between two rests it travels, soft start and soft landing; `via` in a place is a point of passage before it: [share of the travel, {pos, to}]; geo: [x, y, z] = it backs away from that point at an even rate (from very near to far); lead: 1.6 = it looks at the goal before it gets there.
export const rig = (k, t) => { const val = (o) => ({pos: o.pos, to: o.to, fov: o.fov ?? 34, roll: o.roll ?? 0, focus: o.focus ?? 3, ap: o.ap ?? .011, hand: o.hand ?? 0}); let i = 0; while (i + 1 < k.length && t >= k[i + 1][0]) i++; const a = val(k[i][2]), nx = k[i + 1]; if (!nx || t <= k[i][1]) return a; const b = val(nx[2]), T = nx[0] - k[i][1], u = ease((t - k[i][1]) / T), m = (x, y) => Array.isArray(x) ? x.map((v, j) => v + (y[j] - v) * u) : x + (y - x) * u, o = Object.fromEntries(Object.keys(a).map((q) => [q, m(a[q], b[q])])), b0 = nx[2], via = b0.via; if (b0.lead) o.to = mix(a.to, b.to, ease(Math.min(1, (t - k[i][1]) / T * b0.lead))); if (b0.geo) { const G = b0.geo, A = sub(a.pos, G), E = sub(b.pos, G), la = Math.log(Math.hypot(...A)), lb = Math.log(Math.hypot(...E)); o.pos = add(G, mul(norm(mix(norm(A), norm(E), u)), Math.exp(la + (lb - la) * u))); o.focus = Math.exp(Math.log(a.focus) + Math.log(b.focus / a.focus) * u); } if (via) for (const q of ['pos', 'to']) if (via[1][q]) o[q] = path([[0, a[q]], [via[0], via[1][q]], [1, b[q]]], linear(u)); o.hand = (nx[2].shake || 0) * Math.sin(Math.PI * (t - k[i][1]) / T); return o; };
const linear = (u) => u;
// every rest longer than 0.5 s, for `hold` in the plan
export const rests = (k, end) => k.map(([a, b]) => [a, Math.min(b, end)]).filter(([a, b]) => b - a >= .5);
// pos, to (world points), fov (vertical degrees), roll (degrees), hand (hand-held strength, 0 to 1), W, H in pixels
export const camera = ({pos, to, fov = 34, roll = 0, hand = 0, t = 0, W = 1920, H = 1080}) => {
  if (hand) { const a = .012 * hand; pos = add(pos, [noise(t * 1.1, 1) * a, noise(t * 1.3, 2) * a, 0]); to = add(to, [noise(t * .9, 3) * a * 1.6, noise(t * 1.2, 4) * a * 1.6, 0]); roll += noise(t * .8, 5) * .25 * hand; }
  const B = norm(sub(pos, to)); let R = norm(cross([0, 1, 0], B)), U = cross(B, R); const c = Math.cos(roll * D), s = Math.sin(roll * D); [R, U] = [add(mul(R, c), mul(U, s)), sub(mul(U, c), mul(R, s))];
  const F = H / 2 / Math.tan(fov * D / 2);
  return {pos, to, R, U, B, F, W, H, fov, p: (q) => { const d = sub(q, pos), z = Math.max(.05, -dot(d, B)); return [W / 2 + F * dot(d, R) / z, H / 2 - F * dot(d, U) / z, z]; }};
};
