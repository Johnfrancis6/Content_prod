// Small 3D vectors. World: metres, x right, y up, z toward a viewer placed in front; yaw 0 faces +z, yaw 90 faces +x. Angles in degrees.
export const D = Math.PI / 180, add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = (a) => Math.hypot(...a), norm = (a) => mul(a, 1 / (len(a) || 1)), mix = (a, b, t) => Array.isArray(a) ? a.map((v, i) => mix(v, b[i], t)) : a + (b - a) * t;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// A frame is [left, up, forward]: where the three local axes point in the world.
export const ID = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
export const out = (m, v) => add(add(mul(m[0], v[0]), mul(m[1], v[1])), mul(m[2], v[2])), into = (m, v) => [dot(m[0], v), dot(m[1], v), dot(m[2], v)];
export const turn = (m, [yaw, pitch, roll]) => {           // yaw to its left, pitch down, roll toward its left shoulder, in the frame's own axes
  const rot = (i, j, a) => { const c = Math.cos(a * D), s = Math.sin(a * D), r = [...m]; r[i] = add(mul(m[i], c), mul(m[j], s)); r[j] = sub(mul(m[j], c), mul(m[i], s)); m = r; };
  rot(2, 0, yaw); rot(2, 1, -pitch); rot(1, 0, roll); return m;
};
// two-bone joint: elbow or knee between a and b, bent toward `pole`
export const joint = (a, b, l1, l2, pole) => {
  let d = sub(b, a), L = len(d); const M = (l1 + l2) * .999; if (L > M) { d = mul(d, M / L); L = M; b = add(a, d); }
  const u = mul(d, 1 / (L || 1)), x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), p = norm(sub(pole, mul(u, dot(pole, u))));
  return [add(add(a, mul(u, x)), mul(p, h)), b];
};
