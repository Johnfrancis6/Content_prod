// Acting helpers (docs/v4/camera.md, 4). Everything is a pure function of time: any frame can be rendered alone, on any worker.
import {clamp, mix} from './vec.mjs';
export const ease = (t) => (t = clamp(t), t * t * (3 - 2 * t)), soft = (t) => (t = clamp(t), t * t * t * (t * (6 * t - 15) + 10));
// track: [[t, value, ease?], ...]; holds before and after. Values: numbers or arrays.
export const track = (k, t, e = soft) => { if (t <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (t < k[i][0]) return mix(k[i - 1][1], k[i][1], (k[i][2] || e)((t - k[i - 1][0]) / (k[i][0] - k[i - 1][0]))); return k[k.length - 1][1]; };
// smooth path through points, for the camera: no stop at the middle keys (monotone cubic, never overshoots)
export const path = (k, t) => {
  const n = k.length - 1; if (t <= k[0][0]) return k[0][1]; if (t >= k[n][0]) return k[n][1];
  let i = 0; while (t >= k[i + 1][0]) i++;
  const one = (f) => { const s = (a) => (f(k[a + 1][1]) - f(k[a][1])) / (k[a + 1][0] - k[a][0]), m = (a) => a === 0 || a === n ? 0 : s(a - 1) * s(a) <= 0 ? 0 : 2 * s(a - 1) * s(a) / (s(a - 1) + s(a)), h = k[i + 1][0] - k[i][0], u = (t - k[i][0]) / h, v = 1 - u;
    return f(k[i][1]) * (1 + 2 * u) * v * v + h * m(i) * u * v * v + f(k[i + 1][1]) * u * u * (3 - 2 * u) - h * m(i + 1) * u * u * v; };
  return Array.isArray(k[0][1]) ? k[0][1].map((_, j) => one((a) => a[j])) : one((a) => a);
};
// a gesture with weight: small move the other way, the move, a small overshoot, a settle. 0 -> 1 from t0, in `d` seconds.
export const act = (t, t0, d = .4, antic = .12, over = .12) => { const u = (t - t0) / d; return u <= 0 ? 0 : u < .28 ? -antic * ease(u / .28) : u < .78 ? mix(-antic, 1 + over, ease((u - .28) / .5)) : u < 1.5 ? 1 + over * Math.exp(-5 * (u - .78)) * Math.cos(9 * (u - .78)) * (1 - ease((u - .9) / .6)) : 1; };
export const pulse = (t, t0, up = .1, hold = .1, down = .25) => t < t0 ? 0 : t < t0 + up ? ease((t - t0) / up) : t < t0 + up + hold ? 1 : 1 - ease((t - t0 - up - hold) / down);
// what hangs or follows (hood, skirt, hair): a damped spring that runs after f(t). Returns the delay, target minus spring.
export const lag = (f, t, hz = 2.2, damp = .32) => { const w = hz * 2 * Math.PI, h = 1 / 90; let x = f(t - .9), v = 0; for (let s = t - .9; s < t; s += h) { v += (w * w * (f(s) - x) - 2 * damp * w * v) * h; x += v * h; } return f(t) - x; };
const hash = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
export const noise = (t, seed = 0) => { const i = Math.floor(t), u = ease(t - i); return mix(hash(i + seed * 57), hash(i + 1 + seed * 57), u) * 2 - 1; };
// looks: [[t, point], ...]. Eyes leave first, then the head, then the shoulders. point = [x, y, z] or a function of t.
const at = (p, t) => typeof p === 'function' ? p(t) : p;
export const look = (looks, t, delay = 0, d = .1) => { let i = 0; while (i + 1 < looks.length && t >= looks[i + 1][0] + delay) i++; const b = at(looks[i][1], t); if (!i) return b; const u = soft((t - looks[i][0] - delay) / d); return u >= 1 ? b : mix(at(looks[i - 1][1], t), b, u); };
// blinks: on each change of look, and every 2.5 to 4.5 s
export const blinks = (looks, t, seed = 1) => { const one = (b) => { const u = t - b; return u < 0 || u > .22 ? 0 : u < .07 ? u / .07 : u < .1 ? 1 : 1 - (u - .1) / .12; }; let m = 0; looks.slice(1).forEach(([b], i) => { if (i % 2 === 0) m = Math.max(m, one(b)); }); const k = Math.floor(t / 3.4); const own = k * 3.4 + 2.4 * hash(k + seed * 31); return looks.slice(1).some(([b]) => Math.abs(b - own) < .7) ? m : Math.max(m, one(own)); };

// Faces. lid: how much of the eye the upper lid covers (0 wide, 1 closed); low: lower lid; tilt: lid slope, + = stern, - = sad; brow: [height, slope]; L = their left.
export const FACES = {
  calm:    {lid: [.3, .3], low: 0, tilt: 0, L: [.0, 0], R: [.02, 0], smile: .25, skew: .1, w: .2, pupil: 1},
  smug:    {lid: [.46, .4], low: .12, tilt: -4, L: [.13, -14], R: [-.02, 8], smile: .75, skew: .75, w: .27, pupil: 1},
  joy:     {lid: [.24, .24], low: .26, tilt: 0, L: [.12, -6], R: [.09, -4], smile: 1.1, skew: .15, w: .3, pupil: 1.05},
  doubt:   {lid: [.5, .3], low: .1, tilt: 6, L: [-.07, 14], R: [.15, -10], smile: -.15, skew: -.6, w: .19, pupil: .95},
  wonder:  {lid: [.06, .06], low: 0, tilt: 0, L: [.17, -6], R: [.14, -6], smile: .0, skew: 0, w: .13, pupil: .8},
  worry:   {lid: [.26, .28], low: .08, tilt: -12, L: [.06, -22], R: [.03, -18], smile: -.5, skew: .15, w: .2, pupil: .9},
  sad:     {lid: [.44, .44], low: 0, tilt: -14, L: [.02, -20], R: [.02, -20], smile: -.8, skew: 0, w: .2, pupil: 1},
  stern:   {lid: [.42, .42], low: .14, tilt: 12, L: [-.08, 18], R: [-.07, 16], smile: -.35, skew: .1, w: .2, pupil: .95},
  dry:     {lid: [.54, .54], low: .06, tilt: 2, L: [-.01, 2], R: [.05, -2], smile: .1, skew: .5, w: .2, pupil: 1},
  amused:  {lid: [.42, .36], low: .2, tilt: -2, L: [.03, -4], R: [.13, -10], smile: .65, skew: -.6, w: .22, pupil: 1},
  think:   {lid: [.34, .26], low: .06, tilt: 2, L: [-.04, 8], R: [.1, -8], smile: -.05, skew: .5, w: .15, pupil: 1},
  closed:  {lid: [1, 1], low: .1, tilt: 0, L: [.04, -4], R: [.03, -4], smile: .5, skew: 0, w: .22, pupil: 1},
};
const blend = (a, b, t) => Object.fromEntries(Object.keys(a).map((k) => [k, mix(a[k], b[k], t)]));
// faces: [[t, name or {...}, seconds?], ...]
export const face = (k, t) => { const g = (f) => typeof f === 'string' ? FACES[f] : {...FACES[f.from || 'calm'], ...f}; let f = g(k[0][1]); for (let i = 1; i < k.length; i++) if (t > k[i][0]) { const u = act(t, k[i][0], k[i][2] || .3, 0, .1); f = blend(f, g(k[i][1]), u); } return f; };
