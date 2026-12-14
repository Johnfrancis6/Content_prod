// Small acting helpers. All take time in seconds; none keeps state, so any frame renders alone.
import {ArmPose, Pose} from './types';
import {resolvePose} from './library';
import {PoseName} from './types';

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (t: number) => { const u = clamp(t); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
export const seg = (t: number, a: number, b: number) => ease((t - a) / (b - a));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
// hash → 0..1, for stable pseudo-randomness per character
export const rnd = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/** Numeric keyframes: [[t, value], …], eased between keys. */
export const keys = (t: number, k: [number, number][]) => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t <= k[i][0]) return lerp(k[i - 1][1], k[i][1], seg(t, k[i - 1][0], k[i][0]));
  return k[k.length - 1][1];
};

/** Blink: open 1, closed 0. Natural spacing 2.5–4.5 s, offset by seed. Extra blinks at `at` times. */
export const blink = (t: number, seed = 1, at: number[] = []) => {
  const times: number[] = [...at];
  for (let c = 0.4 + rnd(seed) * 1.5, i = 0; c < t + 1; i++) { times.push(c); c += 2.5 + rnd(seed + i) * 2; }
  let o = 1;
  for (const c of times) { const d = Math.abs(t - c); if (d < 0.09) o = Math.min(o, 0.05 + (d / 0.09) * 0.95); }
  return o;
};

/** Breathing offset in units (body), period ≈ 3 s. */
export const breath = (t: number, seed = 0) => Math.sin((2 * Math.PI * t) / 3 + seed) * 1.6;

/** Speech mouth: segments [[start, end], …] in seconds; ≈ 6 syllables/s, closes between words.
 *  When the voice exists, pass amplitude envelope values instead (talkFromEnvelope). */
export const talk = (t: number, segments: [number, number][], seed = 3) => {
  for (const [a, b] of segments) {
    if (t < a || t > b) continue;
    const env = Math.min(1, (t - a) / 0.06, (b - t) / 0.06);
    const sp = (t - a) * 6.2, i = Math.floor(sp), f = sp - i;
    const h0 = 0.25 + 0.75 * rnd(seed * 31 + i), h1 = 0.25 + 0.75 * rnd(seed * 31 + i + 1);
    return env * Math.max(0, lerp(h0, h1, f) * Math.sin(Math.PI * Math.min(1, f * 1.1 + 0.1)));
  }
  return 0;
};
export const talkFromEnvelope = (t: number, env: number[], fps: number) => clamp((env[Math.floor(t * fps)] ?? 0) * 1.4);

/** Walk cycle: two key poses blended (≈ 2 steps/s). Returns leg angles, bob and the x advance. */
export const walk = (t: number, speed = 220, steps = 2) => {
  const ph = 2 * Math.PI * steps * t;
  const s = Math.sin(ph);
  return {legs: [4 + 22 * s, 5 - 22 * s] as [number, number], bob: -5 * Math.abs(Math.cos(ph)), x: speed * t, arms: s};
};

/** Pose blend: angles interpolate; hand shape switches at the midpoint. */
export const mixPose = (a: PoseName | Pose, b: PoseName | Pose, k: number): Pose => {
  const A = resolvePose(a), B = resolvePose(b);
  const arm = (x: ArmPose, y: ArmPose): ArmPose => ({a: lerp(x.a, y.a, k), b: lerp(x.b, y.b, k), hand: k < 0.5 ? x.hand : y.hand, behind: k < 0.5 ? x.behind : y.behind, over: k < 0.5 ? x.over : y.over});
  return {L: arm(A.L, B.L), R: arm(A.R, B.R), crossed: k < 0.5 ? A.crossed : B.crossed, lean: lerp(A.lean ?? 0, B.lean ?? 0, k)};
};
/** Swinging arms for a walk (opposite to the legs). */
export const walkArms = (s: number): Pose => ({L: {a: 10 + 14 * s, b: -10, hand: 'fist'}, R: {a: 10 - 14 * s, b: -10, hand: 'fist'}});
