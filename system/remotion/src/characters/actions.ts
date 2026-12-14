// Session 15: small two-hand actions and body positions. Time in seconds, stateless like anim.ts.
// Each returns what to pass to <Character> (pose, bodyDy, feet, y offset…); combine with blink/breath/lips.
import {ArmPose, Pose} from './types';
import {POSES} from './library';
import {clamp, ease, lerp, rnd, seg, walkPath} from './anim';
import {FeetState, armGeom} from './parts';

const arm = (p: ArmPose, da = 0, db = 0): ArmPose => ({...p, a: p.a + da, b: p.b + db});

/** Typing at a desk (front view, hands on the desk top ≈ local y 390): alternate quick taps, ≈ 7/s. */
export const typing = (t: number, seed = 1): Pose => {
  const tap = (k: number) => Math.max(0, Math.sin(t * 22 + k)) * (0.6 + 0.4 * rnd(Math.floor(t * 3.5) + seed + k));
  return {L: arm(POSES.type.L, 0, -7 * tap(0)), R: arm(POSES.type.R, 0, -7 * tap(Math.PI))};
};
/** Signing: left hand holds the sheet flat, right hand writes (pen prop in R) in small loops, then a flourish. */
export const signing = (t: number, t0 = 0, dur = 1.6): Pose => {
  const u = clamp((t - t0) / dur), w = u < 1 ? 1 : 0;
  return {L: POSES.sign.L, R: arm(POSES.sign.R, 6 * u - 3 + w * 2 * Math.sin(t * 15), w * 5 * Math.sin(t * 11) - (u > 0.85 && u < 1 ? 10 : 0))};
};
/** Counting banknotes: stack in the left hand (propL 'banknotes'), right thumb flicks a note every `every` s. */
export const counting = (t: number, every = 0.42) => {
  const u = (t % every) / every; // 0..1: reach (0–0.35), flick (0.35–0.6), back
  const k = u < 0.35 ? ease(u / 0.35) : u < 0.6 ? 1 - ease((u - 0.35) / 0.25) * 0.8 : 0.2 * (1 - (u - 0.6) / 0.4);
  const pose: Pose = {L: arm(POSES.count.L, 0, 3 * Math.sin(t * 2)), R: arm(POSES.count.R, -8 * k, -14 * k)};
  return {pose, flick: u > 0.35 && u < 0.75 ? (u - 0.35) / 0.4 : -1}; // flick ≥ 0: a note is flying (draw `note` prop)
};
/** Handshake: reach (0.4 s), three pumps over 1 s, release. Both characters use it; place them shakeGap() apart. */
export const handshake = (t: number, t0: number, hold = 1.2): Pose => {
  const reach = seg(t, t0, t0 + 0.4), back = seg(t, t0 + 0.4 + hold, t0 + 0.9 + hold);
  const pump = t > t0 + 0.4 && t < t0 + 0.4 + hold ? 6 * Math.sin((t - t0 - 0.4) * 2 * Math.PI * 2.5) * (1 - (t - t0 - 0.4) / hold) : 0;
  const k = reach * (1 - back);
  return {L: POSES.idle.L, R: {a: lerp(22, POSES.shake.R.a, k) + pump, b: lerp(-12, POSES.shake.R.b, k), hand: 'fist'}};
};
/** Distance between two characters' feet (scene px) so their right hands meet in a handshake. */
export const shakeGap = (scale: number, view: 'front' | 'profile' = 'profile') => {
  const sh: [number, number] | undefined = view === 'profile' ? [214, 300] : undefined;
  return 2 * (armGeom('R', POSES.shake.R, 0, sh).hand[0] - 200) * scale;
};

// ---------- body positions ----------
const SEAT = 52; // hips drop 52 units when seated (thigh level, shin down to the floor)
/** Seated (profile reads best: knees forward). feet = shins down to the floor in front of the seat. */
export const seated = (): {bodyDy: number; feet: FeetState} => ({bodyDy: SEAT, feet: {L: [60, 0], R: [48, 0]}});
/** Seat height above the floor, in scene px, for a chair under a seated character of that scale. */
export const seatHeight = (scale: number) => (552 - (446 + SEAT)) * scale;
/** Drop into a chair from standing at t0: quick fall (0.35 s), a bounce on the seat, a settle. */
export const sitDown = (t: number, t0: number) => {
  const k = seg(t, t0, t0 + 0.35);
  const bounce = t > t0 + 0.35 ? -7 * Math.sin(Math.PI * clamp((t - t0 - 0.35) / 0.3)) : 0;
  return {bodyDy: SEAT * k + bounce, feet: {L: [60 * k, 0], R: [48 * k, 0]} as FeetState, headDy: 6 * Math.sin(Math.PI * clamp((t - t0 - 0.3) / 0.4)), pose: POSES.idle};
};
/** Run: a walk with a flight phase (stance 38 %), long strides, forward lean, pumping bent arms. */
export const runPath = (t: number, t0: number, steps: number) => {
  const w = walkPath(t, t0, steps, {rate: 3.2, stride: 130, stance: 0.38, lift: 44});
  const c = Math.cos(2 * Math.PI * (0.3 + ((t - t0) * 3.2) / 2));
  const arms: Pose = w.walking ? {L: {a: 25 - 25 * c, b: -95, hand: 'fist'}, R: {a: 25 + 25 * c, b: -95, hand: 'fist'}} : w.arms;
  return {...w, arms, lean: w.walking ? 9 : w.lean, bodyDy: w.bodyDy - (w.walking ? 6 : 0)};
};
/** Jump at t0: crouch 0.2 s → flight `air` s (height h units) with tucked feet and arms up → landing squash 0.3 s. */
export const jump = (t: number, t0: number, h = 160, air = 0.6) => {
  const u = t - t0;
  const crouch = u < 0 ? 0 : u < 0.2 ? Math.sin((Math.PI / 2) * (u / 0.2)) * 20 : u < 0.28 ? lerp(20, 0, (u - 0.2) / 0.08) : 0;
  const fl = clamp((u - 0.2) / air);
  const inAir = u > 0.2 && u < 0.2 + air;
  const dy = inAir ? -4 * h * fl * (1 - fl) : 0;
  const land = u > 0.2 + air ? 16 * Math.sin(Math.PI * clamp((u - 0.2 - air) / 0.3)) : 0;
  const tuck = inAir ? Math.sin(Math.PI * fl) * 26 : 0;
  const armK = inAir ? Math.sin(Math.PI * clamp(fl * 1.4)) : seg(u, 0.05, 0.2) * (1 - seg(u, 0.2 + air, 0.5 + air)) * 0.3;
  const pose: Pose = {L: {a: lerp(22, 150, armK), b: lerp(-12, 20, armK), hand: 'open'}, R: {a: lerp(22, 150, armK), b: lerp(-12, 20, armK), hand: 'open'}};
  return {dy, bodyDy: crouch + land, feet: {L: [-6, tuck], R: [6, tuck * 0.8]} as FeetState, pose, airborne: inAir};
};
