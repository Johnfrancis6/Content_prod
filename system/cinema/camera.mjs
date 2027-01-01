import {D, add, cross, dot, mul, norm, sub} from '../characters/cinema_v6/vec.mjs';
import {noise} from '../characters/cinema_v6/acting.mjs';
// pos, to (world points), fov (vertical degrees), roll (degrees), hand (hand-held strength, 0 to 1), W, H in pixels
export const camera = ({pos, to, fov = 34, roll = 0, hand = 0, t = 0, W = 1920, H = 1080}) => {
  if (hand) { const a = .012 * hand; pos = add(pos, [noise(t * 1.1, 1) * a, noise(t * 1.3, 2) * a, 0]); to = add(to, [noise(t * .9, 3) * a * 1.6, noise(t * 1.2, 4) * a * 1.6, 0]); roll += noise(t * .8, 5) * .25 * hand; }
  const B = norm(sub(pos, to)); let R = norm(cross([0, 1, 0], B)), U = cross(B, R); const c = Math.cos(roll * D), s = Math.sin(roll * D); [R, U] = [add(mul(R, c), mul(U, s)), sub(mul(U, c), mul(R, s))];
  const F = H / 2 / Math.tan(fov * D / 2);
  return {pos, to, R, U, B, F, W, H, fov, p: (q) => { const d = sub(q, pos), z = Math.max(.05, -dot(d, B)); return [W / 2 + F * dot(d, R) / z, H / 2 - F * dot(d, U) / z, z]; }};
};
