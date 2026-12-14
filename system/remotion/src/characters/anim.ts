import {FeetState} from './parts';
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
// Frontal body walking toward +x: the arm that swings forward goes +x and bends its elbow forward;
// s = +1 when the left leg is ahead (right arm ahead), −1 the other way.
export const walkArms = (s: number): Pose => ({
  L: {a: 20 + 10 * s, b: -10 - 26 * Math.max(0, -s), hand: 'fist'},
  R: {a: 20 + 10 * s, b: -10 + 30 * Math.max(0, s), hand: 'fist'},
});

// ======================= walk with planted feet =======================
// One cycle = 2 steps. Each foot: stance 60 % (planted: it does not slide), swing 40 % (arc, lift ≤ 16).
// The body moves at v = stride × steps/s, so feet and ground agree. Local units; screen = × scale.
export const WALK = {rate: 1.9, stride: 80, stance: 0.6, lift: 22, leg: 108, bob: 0.5};
const footRel = (p: number, S: number, st = WALK.stance, lift = WALK.lift) => {
  // p: 0..1 phase of this foot; returns [dx relative to the hip line, lift]
  const half = 0.5 * S * (2 * st); // half travel = v × stance time / 2 = 0.6 S
  if (p < st) return [half - (p / st) * 2 * half, 0] as [number, number];
  const u = (p - st) / (1 - st);
  return [-half + ease(u) * 2 * half, Math.sin(Math.PI * u) * lift] as [number, number];
};
const hipDrop = (f: FeetState) => {
  // the hip must stay within leg reach of every planted foot: natural bob, highest when passing
  let h = WALK.leg;
  for (const k of ['L', 'R'] as const) if (f[k][1] < 0.5) h = Math.min(h, Math.sqrt(Math.max(0, WALK.leg * WALK.leg - f[k][0] * f[k][0])));
  return (WALK.leg - h) * WALK.bob;
};
export type WalkState = {narrow: number; adv: number; feet: FeetState; bodyDy: number; headDy: number; tilt: number; lean: number; arms: Pose; walking: boolean};
const REST: FeetState = {L: [0, 0], R: [0, 0]};
/** Walk `steps` steps from t0 (whole steps; ends with a settle). adv = distance walked (local units). */
export const walkPath = (t: number, t0: number, steps: number, o: {rate?: number; stride?: number; stance?: number; lift?: number} = {}): WalkState => {
  const rate = o.rate ?? WALK.rate, S = o.stride ?? WALK.stride, v = S * rate, st = o.stance ?? WALK.stance, lf = o.lift ?? WALK.lift;
  const T = steps / rate, u = t - t0;
  const phase0 = 0.3; // start and end at "passing": the planted foot under the hip, the other mid-air
  const at = (uu: number) => {
    const ph = phase0 + (uu * rate) / 2;
    const fL = footRel(((ph % 1) + 1) % 1, S, st, lf), fR = footRel((((ph + 0.5) % 1) + 1) % 1, S, st, lf);
    return {L: fL, R: fR} as FeetState;
  };
  if (u <= 0) return {narrow: 0, adv: 0, feet: REST, bodyDy: 0, headDy: 0, tilt: 0, lean: 0, arms: resolvePose('idle'), walking: false};
  if (u >= T) {
    const k = seg(u, T, T + 0.25), end = at(T);
    const feet: FeetState = {L: [lerp(end.L[0], 0, k), lerp(end.L[1], 0, k)], R: [lerp(end.R[0], 0, k), lerp(end.R[1], 0, k)]};
    const settle = 4 * Math.sin(Math.PI * clamp((u - T) / 0.4)); // weight lands, knees give
    const ks = seg(u, T, T + 0.45);
    return {narrow: 1 - seg(u, T, T + 0.35), adv: v * T, feet, bodyDy: lerp(hipDrop(end), 0, k) + settle, headDy: 2 * Math.sin(Math.PI * clamp((u - T - 0.06) / 0.4)), tilt: 0, lean: lerp(3, 0, ks), arms: mixPose(walkArms(Math.cos(2 * Math.PI * (phase0 + (T * rate) / 2 - 0.06))), 'idle', ks), walking: false};
  }
  const k0 = seg(u, 0, 0.2); // first fifth of a second: ease out of the rest pose
  const f = at(u);
  const feet: FeetState = {L: [f.L[0] * k0, f.L[1] * k0], R: [f.R[0] * k0, f.R[1] * k0]};
  const ph = phase0 + (u * rate) / 2;
  return {
    narrow: k0, adv: v * u, feet, bodyDy: hipDrop(feet),
    headDy: 1.5 * Math.sin(4 * Math.PI * ph - 0.9), // follows the body a little late
    tilt: 1.2 * Math.sin(2 * Math.PI * ph), lean: 3 * k0,
    arms: walkArms(Math.cos(2 * Math.PI * (ph - 0.06)) * k0), walking: true,
  };
};
/** Distance in screen px for n steps at a given scale (to place where a walk ends). */
export const walkDistance = (steps: number, scale = 1, stride = WALK.stride) => steps * stride * scale;

// ======================= gestures: readable, not rushed =======================
// Studio timing at 30 fps: anticipation 0.15 s → move 0.45 s (eased, slight overshoot) → settle 0.25 s
// → hold ≥ 0.8 s (a living hold: small drift) → return 0.5 s. Leave ≥ 0.3 s between two gestures.
export const TIMING = {antic: 0.15, move: 0.45, settle: 0.25, holdMin: 0.8, back: 0.5, overshoot: 0.06, antiAmt: 0.1};
export type Beat = {t: number; pose: PoseName | Pose; hold?: number};
const beatK = (t: number, t0: number) => {
  const {antic, move, settle, overshoot, antiAmt} = TIMING;
  if (t < t0 + antic) return -antiAmt * seg(t, t0, t0 + antic);
  if (t < t0 + antic + move) return lerp(-antiAmt, 1 + overshoot, seg(t, t0 + antic, t0 + antic + move));
  return lerp(1 + overshoot, 1, seg(t, t0 + antic + move, t0 + antic + move + settle));
};
const drift = (p: Pose, t: number, amt: number): Pose => ({
  ...p,
  L: {...p.L, b: p.L.b + amt * 2.5 * Math.sin(2 * Math.PI * 0.6 * t)},
  R: {...p.R, b: p.R.b + amt * 2.5 * Math.sin(2 * Math.PI * 0.6 * t + 1.3)},
});
/** Play a list of gestures; returns the pose plus head/body accents to apply with it. */
export const perform = (t: number, beats: Beat[], rest: PoseName | Pose = 'idle') => {
  const {antic, move, settle, back} = TIMING;
  let pose = resolvePose(rest), from: PoseName | Pose = rest, accent = 0;
  for (let i = 0; i < beats.length; i++) {
    const b = beats[i];
    if (t < b.t) break;
    const inMove = clamp((t - b.t - antic) / move);
    accent = t < b.t + antic + move ? Math.sin(Math.PI * inMove) : 0;
    const held = t - (b.t + antic + move + settle);
    pose = drift(mixPose(from, b.pose, beatK(t, b.t)), t, clamp(held / 0.3));
    const end = b.hold !== undefined ? b.t + antic + move + settle + b.hold : Infinity;
    const next = beats[i + 1];
    if (t > end && (!next || t < next.t)) {
      pose = mixPose(b.pose, rest, seg(t, end, end + back));
      from = rest;
    } else from = b.pose;
    if (next && next.t > end + back) from = rest;
  }
  return {pose, tilt: 3 * accent, headDy: -3 * accent, lean: 1.5 * accent};
};
/** Warnings when a beat list is too rushed (hold < 0.8 s or gestures overlapping). */
export const checkBeats = (beats: Beat[]) => {
  const w: string[] = [];
  const {antic, move, settle, holdMin} = TIMING;
  beats.forEach((b, i) => {
    const n = beats[i + 1];
    const hold = n ? n.t - (b.t + antic + move + settle) : b.hold ?? Infinity;
    if (hold < holdMin) w.push(`beat ${i} at ${b.t}s: hold ${hold.toFixed(2)} s < ${holdMin} s`);
  });
  return w;
};

// ======================= lip-sync from the real voice =======================
// Data: system/characters/lipsync.py voice.wav → voice.lips.json (per frame: open 0..1, shape o/w/r/c).
export type Lips = {fps: number; open: number[]; shape: string; duration_s: number};
/** Mouth state at time t (seconds from the start of that audio): {talk, lip}. */
export const lipsAt = (lips: Lips | null, t: number) => {
  if (!lips || t < 0) return {talk: 0, lip: 'c' as const};
  const i = Math.floor(t * lips.fps);
  if (i >= lips.open.length) return {talk: 0, lip: 'c' as const};
  return {talk: lips.open[i], lip: (lips.shape[i] || 'c') as 'o' | 'w' | 'r' | 'c'};
};
