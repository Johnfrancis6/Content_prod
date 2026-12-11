// Action library (session 06d): actions written as data in shots.json become clips on the rig.
// Each action has a time `f` (frame from the excerpt start, resolved by the scene from seconds or word times).
// Builders run in order and keep the character's state (where it stands, which way it faces, seated or not),
// so a walk starts where the last one ended. Every motion is eased; gestures overshoot a little and settle.
import {Clip, P2, Pose, Partial2, STAND_PELVIS, ease, easeInOut, easeBack, lerp, clamp, BROWS} from './rig';

export type Action = {
  do: string;
  f: number; // start frame
  d?: number; // duration, frames
  to?: number; // walk: target x (scene px)
  tw?: number; // facing after the action
  at?: P2; // a point in the set (scene px)
  hand?: 'L' | 'R';
  seat?: number; // sit: pelvis height, local units
  n?: number;
  amount?: number;
  shape?: string;
  set?: string; // brows / mood preset
  hold?: boolean;
};

export type CharState = {x: number; tw: number; seated: boolean; seat: number; scale: number};

// D-61 (session 06e): motion slowed and floored. Minimum frames for each kind of move, calibrated with check_reel
const STEP = 18; // frames per step (≈ 1.7 steps a second; brief floor 15)
export const MIN = {reach: 16, in: 12, out: 14, nod: 22, swing: 15, turn: 22, sit: 36, stand: 34, beat: 18};
const atLeast = (v: number | undefined, dflt: number, floor: number) => Math.max(v ?? dflt, floor);

const sideOf = (st: CharState, hand?: 'L' | 'R') => hand ?? (st.tw >= 0 ? 'R' : 'L');
const handKey = (h: 'L' | 'R') => (h === 'L' ? 'hL' : 'hR') as 'hL' | 'hR';
const shapeKey = (h: 'L' | 'R') => (h === 'L' ? 'handL' : 'handR') as 'handL' | 'handR';

// one walk: feet planted on the floor in turn, the root follows the feet, pelvis bobs, arms swing
const walkClip = (st: CharState, a: Action): Clip & {T: number} => {
  const x0 = st.x;
  const x1 = a.to ?? x0;
  const D = x1 - x0;
  const dir = D >= 0 ? 1 : -1;
  const sc = st.scale;
  const n = Math.max(2, Math.ceil(Math.abs(D) / (105 * sc)) + 1);
  const T = Math.max(a.d ? a.d / n : STEP, 17);
  const start = a.f;
  const end = start + n * T;
  const off = (foot: 'L' | 'R') => (foot === 'L' ? -40 : 40) * sc;
  const first: 'L' | 'R' = dir > 0 ? 'L' : 'R';
  const other: 'L' | 'R' = first === 'L' ? 'R' : 'L';
  const plants: {foot: 'L' | 'R'; from: number; to: number}[] = [];
  const pos = {L: x0 + off('L'), R: x0 + off('R')};
  for (let k = 0; k < n; k++) {
    const foot = k % 2 === 0 ? first : other;
    const target = k < n - 2 ? x0 + (D * (k + 1)) / (n - 1) : x1 + off(foot);
    plants.push({foot, from: pos[foot], to: target});
    pos[foot] = target;
  }
  const twFrom = st.tw;
  const twTo = a.tw ?? dir * 0.6;
  st.x = x1;
  st.tw = twTo;
  return {
    start, end, fin: 0, hold: true, layer: 'body', T,
    pose: (f) => {
      const t = f - start;
      const k = clamp(Math.floor(t / T), 0, n - 1);
      const u = clamp((t - k * T) / T);
      const feet: Record<'L' | 'R', [number, number]> = {L: [x0 + off('L'), 0], R: [x0 + off('R'), 0]};
      for (let i = 0; i < n; i++) {
        const pl = plants[i];
        if (i < k || (i === k && u >= 1) || t >= n * T) feet[pl.foot] = [pl.to, 0];
        else if (i === k) feet[pl.foot] = [lerp(pl.from, pl.to, 0.5 - 0.5 * Math.cos(Math.PI * u)), -Math.sin(Math.PI * u) * 22 * sc];
      }
      const rx = (feet.L[0] + feet.R[0]) / 2;
      const moving = t < n * T;
      const tTurn = Math.max(18, 20 * Math.abs(dir * 0.9 - twFrom)); // turning round takes time
      const tIn = ease(t / tTurn);
      const tOutF = Math.max(18, 20 * Math.abs(dir * 0.9 - twTo));
      const tOut = ease((t - (n * T - tOutF)) / tOutF);
      const tw = lerp(lerp(twFrom, dir * 0.9, tIn), twTo, tOut);
      const sw = moving ? Math.sin(Math.PI * (k + u)) * (k % 2 ? -1 : 1) : 0;
      const bob = moving ? Math.sin(Math.PI * u) : 0;
      return {
        x: rx, tw, fL: [(feet.L[0] - rx) / sc, feet.L[1] / sc], fR: [(feet.R[0] - rx) / sc, feet.R[1] / sc],
        pelvis: STAND_PELVIS - 5 + bob * 5, lean: moving ? dir * 4 * (1 - tOut) * tIn : 0, tilt: moving ? -dir * 1.5 * bob : 0,
      };
    },
  };
};

// the arms of a walk, as their own clip: it fades in and out and sits under every other arm clip, so a hand
// that carries something keeps it (06e: in 06d the walk replaced the arms in one frame)
const walkArms = (w: Clip): Clip => {
  const T = (w as any).T as number;
  return {start: w.start, end: w.end, fin: 12, fout: 14, layer: 'arms', pose: (f) => {
    const t = f - w.start;
    const k = Math.floor(t / T);
    const u = clamp((t - k * T) / T);
    const sw = t < w.end - w.start ? Math.sin(Math.PI * (k + u)) * (k % 2 ? -1 : 1) : 0;
    return {hL: [sw * 30, 164], hR: [-sw * 30, 164]};
  }};
};

const SEATED = (st: CharState): Partial2 => {
  const dir = st.tw >= 0 ? 1 : -1;
  return {pelvis: st.seat, px: -dir * 8, lean: dir * 3, fL: [dir * 58, 0], fR: [dir * 74, 0], hL: [dir * 70, 120], hR: [dir * 84, 124]};
};

export const buildClips = (init: CharState, actions: Action[]): {clips: Clip[]; state: CharState} => {
  const st: CharState = {...init};
  const clips: Clip[] = [];
  if (st.seated) clips.push({start: -1e6, end: -1e6, fin: 0, hold: true, layer: 'body', pose: () => SEATED(st)});
  for (const a of [...actions].sort((p, q) => p.f - q.f)) {
    const f = a.f;
    const dir = st.tw >= 0 ? 1 : -1;
    switch (a.do) {
      case 'walk': {
        const w = walkClip(st, a);
        clips.push(w);
        clips.unshift(walkArms(w));
        break;
      }
      case 'turn': {
        const from = st.tw;
        const to = a.tw ?? -from;
        const d = atLeast(a.d, MIN.turn, MIN.turn);
        st.tw = to;
        clips.push({start: f, end: f + d, fin: 0, hold: true, layer: 'body', pose: (g) => ({tw: lerp(from, to, easeInOut((g - f) / d)), pelvis: STAND_PELVIS - 4 * Math.sin(Math.PI * clamp((g - f) / d))})});
        break;
      }
      case 'sit': {
        const d = atLeast(a.d, MIN.sit, MIN.sit);
        const seat = a.seat ?? 112;
        st.seat = seat;
        st.seated = true;
        const target = SEATED(st);
        clips.push({start: f, end: f + d, fin: 0, hold: true, layer: 'body', pose: (g) => {
          const u = clamp((g - f) / d);
          const e = easeInOut(u);
          return {...target, pelvis: lerp(STAND_PELVIS, seat, e), lean: dir * (16 * Math.sin(Math.PI * u) + 3 * e), px: lerp(0, target.px as number, e),
            fL: [lerp(-40, (target.fL as P2)[0], e), -Math.sin(Math.PI * u) * 8], fR: [lerp(40, (target.fR as P2)[0], e), 0],
            hL: [lerp(-14, (target.hL as P2)[0], e), lerp(168, (target.hL as P2)[1], e)], hR: [lerp(14, (target.hR as P2)[0], e), lerp(168, (target.hR as P2)[1], e)]};
        }});
        break;
      }
      case 'stand': {
        const d = atLeast(a.d, MIN.stand, MIN.stand);
        const seat = st.seat;
        const from = SEATED(st);
        st.seated = false;
        clips.push({start: f, end: f + d, fin: 0, hold: true, layer: 'body', pose: (g) => {
          const u = clamp((g - f) / d);
          const e = easeInOut(u);
          return {pelvis: lerp(seat, STAND_PELVIS, e), lean: dir * (18 * Math.sin(Math.PI * Math.min(1, u * 1.3)) * (1 - e) + 3 * (1 - e)), px: lerp(from.px as number, 0, e),
            fL: [lerp((from.fL as P2)[0], -40, e), 0], fR: [lerp((from.fR as P2)[0], 40, e), 0], hL: [lerp((from.hL as P2)[0], -14, e), lerp((from.hL as P2)[1], 168, e)], hR: [lerp((from.hR as P2)[0], 14, e), lerp((from.hR as P2)[1], 168, e)]};
        }});
        break;
      }
      case 'reach': {
        // a hand goes to a point in the set (a cup, a sheet, a box) and stays there while `hold`
        const h = sideOf(st, a.hand);
        const d = a.d ?? 24;
        const at = a.at!;
        clips.push({start: f, end: f + d, fin: Math.max(a.amount ?? MIN.reach, MIN.reach), fout: MIN.out + 2, hold: !!a.hold, layer: 'arms',
          pose: () => ({[h === 'L' ? 'reachL' : 'reachR']: at, [shapeKey(h)]: (a.shape as any) ?? 'hold', lean: (a.hold ? 0 : 0)} as Partial2)});
        break;
      }
      case 'carry': {
        // hold an object in front of the chest
        const h = sideOf(st, a.hand);
        const d = a.d ?? 30;
        clips.push({start: f, end: f + d, fin: MIN.reach + 6, fout: MIN.out + 4, hold: !!a.hold, layer: 'arms', pose: () => ({[handKey(h)]: [dir * 46 * (h === 'R' ? 1 : 0.4), 92], [shapeKey(h)]: 'hold'} as Partial2)});
        break;
      }
      case 'point': {
        const h = sideOf(st, a.hand);
        const d = a.d ?? 30;
        clips.push({start: f, end: f + d, fin: Math.max(a.amount ?? MIN.in + 2, MIN.in + 2), fout: Math.max(a.out ?? MIN.out, MIN.out), layer: 'arms', pose: () => ({[h === 'L' ? 'pointL' : 'pointR']: a.at!, [shapeKey(h)]: 'point', lean: dir * 3} as Partial2)});
        break;
      }
      case 'cross':
        clips.push({start: f, end: f + (a.d ?? 60), fin: MIN.in + 4, fout: MIN.out + 2, hold: !!a.hold, layer: 'arms', pose: () => ({hR: [-112, 62], hL: [112, 70], handL: 'fist', handR: 'fist'})});
        break;
      case 'chin': {
        const h = sideOf(st, a.hand);
        clips.push({start: f, end: f + (a.d ?? 50), fin: Math.max(a.amount ?? MIN.in + 4, MIN.in + 4), fout: MIN.out + 2, layer: 'arms', pose: () => ({[handKey(h)]: [h === 'R' ? -86 : 86, -112], [shapeKey(h)]: 'fist', tilt: (h === 'R' ? -1 : 1) * 3} as Partial2)});
        break;
      }
      case 'shrug': {
        const d = atLeast(a.d, 34, 30);
        clips.push({start: f, end: f + d, fin: MIN.in, fout: MIN.out, layer: 'arms', pose: (g) => {
          const u = clamp((g - f) / d);
          const up = Math.sin(Math.PI * Math.min(1, u * 1.2));
          return {hL: [-90, 74 - 16 * up], hR: [90, 74 - 16 * up], handL: 'open', handR: 'open', tilt: dir * 4 * up, nod: -4 * up};
        }});
        break;
      }
      case 'open': {
        // palm up towards the listener
        const h = sideOf(st, a.hand);
        const d = atLeast(a.d, 32, 24);
        clips.push({start: f, end: f + d, fin: Math.max(a.amount ?? MIN.in, MIN.in), fout: MIN.out, layer: 'arms', pose: (g) => ({[handKey(h)]: [dir * (86 + 3 * easeBack((g - f) / 16, 0.8)), 66], [shapeKey(h)]: 'open', lean: dir * 2} as Partial2)});
        break;
      }
      case 'beat': {
        // a short emphatic hand on a stressed word (keyword, figure)
        const h = sideOf(st, a.hand);
        // the hand rises before the word and lands on it (lead-in 8 frames), softer than 06d
        const d = atLeast(a.d, MIN.beat, MIN.beat);
        clips.push({start: f - 8, end: f + d, fin: 10, fout: MIN.out, layer: 'arms', pose: (g) => {
          const u = clamp((g - f + 8) / (d + 8));
          return {[handKey(h)]: [dir * 64, 94 - 22 * Math.sin(Math.PI * u)], [shapeKey(h)]: (a.shape as any) ?? 'open', nod: 3 * Math.sin(Math.PI * u)} as Partial2;
        }});
        break;
      }
      case 'nod': {
        const n = a.n ?? 1;
        const d = Math.max(a.d ?? 26 * n, MIN.nod * n);
        const amt = Math.min(a.amount ?? 10, 11);
        clips.push({start: f, end: f + d, fin: 4, fout: 8, layer: 'head', additive: true, pose: (g) => ({nod: amt * Math.sin(Math.PI * n * clamp((g - f) / d)) ** 2})});
        break;
      }
      case 'shake': {
        // one cycle = two swings of ≥ MIN.swing frames each (≈ 0.5 s)
        const n = a.n ?? 1;
        const d = Math.max(a.d ?? 2 * MIN.swing * n, 2 * MIN.swing * n);
        clips.push({start: f, end: f + d, fin: 6, fout: 8, layer: 'head', additive: true, pose: (g) => ({turn: 0.24 * Math.sin(2 * Math.PI * n * clamp((g - f) / d)) * (1 - clamp((g - f) / d) * 0.5)})});
        break;
      }
      case 'lean': {
        const d = a.d ?? 40;
        clips.push({start: f, end: f + d, fin: 18, fout: 20, hold: !!a.hold, layer: 'body', pose: () => ({lean: dir * (a.amount ?? 8)})});
        break;
      }
      case 'look-down':
        clips.push({start: f, end: f + (a.d ?? 40), fin: 14, fout: 16, layer: 'head', pose: () => ({nod: 10, ey: 0.9, tilt: dir * 2})});
        break;
      case 'face': {
        // brows and mouth set for a while (reaction): a preset from BROWS plus a smile value
        const [bl, br] = BROWS[a.set ?? 'neutral'] ?? BROWS.neutral;
        clips.push({start: f, end: f + (a.d ?? 45), fin: 10, fout: 14, hold: !!a.hold, layer: 'face', pose: () => ({bL: bl, bR: br, smile: a.amount ?? 0})});
        break;
      }
      case 'enter':
        clips.push({start: f, end: f + (a.d ?? 10), fin: 0, hold: true, layer: 'body', pose: (g) => ({alpha: clamp((g - f) / (a.d ?? 10))})});
        break;
      case 'exit':
        clips.push({start: f, end: f + (a.d ?? 10), fin: 0, hold: true, layer: 'body', pose: (g) => ({alpha: 1 - clamp((g - f) / (a.d ?? 10))})});
        break;
      case 'mop': {
        // both hands on a mop handle, a slow sway left and right (one sway ≈ 1.8 s), the head down
        const d = a.d ?? 150;
        clips.push({start: f, end: f + d, fin: 16, fout: 16, layer: 'arms', pose: (g) => {
          const sw = Math.sin(((g - f) / 54) * Math.PI * 2);
          return {hR: [dir * (40 + 34 * sw), 120], hL: [dir * (70 + 34 * sw), 150], handL: 'hold', handR: 'hold', lean: dir * (6 + 3 * sw), nod: 6};
        }});
        break;
      }
      case 'drink': {
        // cup to the mouth and back (hand R): the scene attaches the cup prop to the hand
        const h = sideOf(st, a.hand);
        const d = atLeast(a.d, 66, 60);
        clips.push({start: f, end: f + d, fin: 16, fout: 16, layer: 'arms', pose: (g) => {
          const u = clamp((g - f) / d);
          const up = Math.sin(Math.PI * u);
          return {[handKey(h)]: [h === 'R' ? -40 : 40, -40 * up + 60 * (1 - up)], [shapeKey(h)]: 'hold', nod: -6 * up} as Partial2;
        }});
        break;
      }
    }
  }
  return {clips, state: st};
};

export type {Pose};
