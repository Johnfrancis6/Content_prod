// Rig v2 (session 06d, D-60): a jointed skeleton driven by poses as numbers, so any two poses blend.
// Local units: the cast v2 proportions of rig v1 (head width 300, body 0.92 × 1.18, legs 0.64), y up = negative,
// origin at the feet. World = root + scale × local. Arms and legs are two-bone chains solved by IK, so a foot
// planted on the floor stays planted (no sliding) and a hand can reach a point in the set (a cup, a sheet).

export type P2 = [number, number];
export type HandShape = 'relax' | 'open' | 'fist' | 'point' | 'hold';
export type Brow = [number, number, number]; // lift, inner end, outer end (px, negative = up)

export type Pose = {
  x: number; // root x in the scene (px)
  px: number; // pelvis shift from the root, local units (weight shift, sitting back)
  pelvis: number; // pelvis height above the floor, local units (standing 182)
  lean: number; // torso rotation, degrees (+ = clockwise on screen)
  tw: number; // twist / facing: -1 profile to the left … 0 front … 1 profile to the right
  turn: number; // extra head turn, -1 … 1
  tilt: number; // head tilt, degrees
  nod: number; // head pitch, px (+ = down)
  hL: P2; // hand targets, torso frame, relative to the shoulder (local units)
  hR: P2;
  fL: P2; // feet: x relative to the root, y = lift (≤ 0)
  fR: P2;
  handL: HandShape;
  handR: HandShape;
  ex: number; // pupils, -1 … 1
  ey: number;
  blink: number; // 0 open … 1 closed
  bL: Brow;
  bR: Brow;
  open: number; // mouth opening 0 … 1
  smile: number; // -1 frown … 1 smile
  round: number; // 0 wide … 1 rounded ('o', 'oo')
  lid: number; // upper eyelids, 0 open … 1 half shut (tired, sly, angry); rig v3 (U5), 0 = rig v2 look
  pupil: number; // eye size, 0.6 narrow … 1 normal … 1.5 wide (shock, fear)
  skew: number; // mouth asymmetry, -1 … 1 (smirk, doubt); 0 = symmetric
  alpha: number;
};

export const STAND_PELVIS = 182;
export const L = {thigh: 90, shin: 89, upper: 88, fore: 86, torso: 354, neck: 18, hip: 38, shoulder: 104, shoulderY: 74, ankle: 14};

export const BROWS: Record<string, [Brow, Brow]> = {
  neutral: [[0, 0, 0], [0, 0, 0]],
  raised: [[-14, -4, -4], [-14, -4, -4]],
  worried: [[-4, -18, 5], [-4, -18, 5]],
  angry: [[4, 12, -10], [4, 12, -10]],
  skeptic: [[2, 2, 0], [-18, -2, -4]],
  soft: [[-4, -6, 2], [-4, -6, 2]],
  down: [[6, 4, 4], [6, 4, 4]],
};

// ---------- expressions (rig v3, U5; L3b C3) ----------
// 14 named faces for model sheets and the acting pass (card 06). Each is a partial pose: brows, eyes, lids, mouth.
const br = (k: string) => ({bL: BROWS[k][0], bR: BROWS[k][1]});
export const EXPRESSIONS: Record<string, Partial<Pose>> = {
  neutral: {...br('neutral'), smile: 0.1, open: 0, round: 0, lid: 0, pupil: 1, skew: 0},
  happy: {...br('soft'), smile: 0.9, open: 0, lid: 0.15, pupil: 1, skew: 0},
  laugh: {...br('raised'), smile: 1, open: 0.7, round: 0, lid: 0.55, pupil: 0.9, skew: 0},
  proud: {...br('down'), smile: 0.6, open: 0, lid: 0.35, pupil: 1, skew: 0.25, nod: -8},
  smug: {...br('skeptic'), smile: 0.45, open: 0, lid: 0.5, pupil: 0.9, skew: 0.8},
  surprised: {...br('raised'), smile: 0, open: 0.45, round: 0.9, lid: 0, pupil: 1.25, skew: 0},
  shocked: {bL: [-22, -8, -6], bR: [-22, -8, -6], smile: -0.3, open: 0.85, round: 0.6, lid: 0, pupil: 1.5, skew: 0},
  afraid: {bL: [-10, -22, 6], bR: [-10, -22, 6], smile: -0.6, open: 0.35, round: 0.2, lid: 0, pupil: 1.35, skew: 0},
  worried: {...br('worried'), smile: -0.45, open: 0, lid: 0.1, pupil: 1.05, skew: -0.2},
  sad: {bL: [2, -14, 10], bR: [2, -14, 10], smile: -0.8, open: 0, lid: 0.45, pupil: 1, skew: 0, nod: 10},
  angry: {...br('angry'), smile: -0.7, open: 0.15, round: 0, lid: 0.35, pupil: 0.85, skew: 0},
  furious: {bL: [8, 18, -14], bR: [8, 18, -14], smile: -1, open: 0.6, round: 0, lid: 0.25, pupil: 0.7, skew: 0},
  skeptical: {...br('skeptic'), smile: -0.15, open: 0, lid: 0.4, pupil: 1, skew: -0.7},
  determined: {bL: [4, 8, -2], bR: [4, 8, -2], smile: -0.1, open: 0, lid: 0.3, pupil: 0.95, skew: 0},
  tired: {...br('down'), smile: -0.2, open: 0.05, lid: 0.75, pupil: 1, skew: 0, nod: 8},
  thinking: {bL: [0, 0, 0], bR: [-14, -4, -4], smile: 0, open: 0, round: 0.3, lid: 0.2, pupil: 1, skew: 0.5, ex: 0.6, ey: -0.8},
};
export const EXPRESSION_IDS = Object.keys(EXPRESSIONS);

export const standPose = (x: number, tw = 0): Pose => ({
  x, px: 0, pelvis: STAND_PELVIS, lean: 0, tw, turn: 0, tilt: 0, nod: 0,
  hL: [-14, 168], hR: [14, 168], fL: [-40, 0], fR: [40, 0], handL: 'relax', handR: 'relax',
  ex: 0, ey: 0, blink: 0, bL: [0, 0, 0], bR: [0, 0, 0], open: 0, smile: 0.25, round: 0, lid: 0, pupil: 1, skew: 0, alpha: 1,
});

// ---------- easing ----------
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (t: number) => {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
};
export const easeInOut = (t: number) => {
  const u = clamp(t);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
};
// overshoot (back-out), for the settle at the end of a gesture
export const easeBack = (t: number, k = 1.4) => {
  const u = clamp(t) - 1;
  return 1 + (k + 1) * u * u * u + k * u * u;
};
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// ---------- blending ----------
const NUM_KEYS = ['x', 'px', 'pelvis', 'lean', 'tw', 'turn', 'tilt', 'nod', 'ex', 'ey', 'blink', 'open', 'smile', 'round', 'lid', 'pupil', 'skew', 'alpha'] as const;
const VEC_KEYS = ['hL', 'hR', 'fL', 'fR', 'bL', 'bR'] as const;

export type Partial2 = Partial<Pose> & {reachL?: P2; reachR?: P2; pointL?: P2; pointR?: P2};

export const blend = (a: Pose, b: Partial<Pose>, w: number): Pose => {
  if (w <= 0) return a;
  const o: Pose = {...a};
  for (const k of NUM_KEYS) if (b[k] !== undefined) (o as any)[k] = lerp(a[k], b[k] as number, w);
  for (const k of VEC_KEYS)
    if (b[k] !== undefined) (o as any)[k] = (a[k] as number[]).map((v, i) => lerp(v, (b[k] as number[])[i], w));
  if (b.handL && w > 0.5) o.handL = b.handL;
  if (b.handR && w > 0.5) o.handR = b.handR;
  return o;
};

// A clip: a partial pose over a time range, faded in and out (frames). `hold` keeps it after `end` (a walk
// leaves the character where it arrived, a sit leaves it seated) until a later clip overrides it.
export type Clip = {
  start: number;
  end: number;
  fin?: number;
  fout?: number;
  hold?: boolean;
  layer?: 'body' | 'arms' | 'head' | 'face';
  // additive: numbers are added (× weight) to the pose so far, so a nod rides on a look-down instead of fighting it
  additive?: boolean;
  pose: (f: number) => Partial2;
};

export const weight = (c: Clip, f: number) => {
  const fin = c.fin ?? 8;
  const fout = c.fout ?? 10;
  if (f < c.start) return 0;
  const win = fin ? ease((f - c.start) / fin) : 1;
  if (c.hold || f <= c.end) return win;
  return win * (1 - ease((f - c.end) / Math.max(fout, 1)));
};

// ---------- skeleton ----------
export type Build = {scale: number; ground: number; bodyW: number; headRY: number};
export type Joints = {
  pelvis: P2; rot: number; headRot: number;
  hipL: P2; kneeL: P2; ankleL: P2; toeL: P2;
  hipR: P2; kneeR: P2; ankleR: P2; toeR: P2;
  shL: P2; elL: P2; haL: P2; shR: P2; elR: P2; haR: P2;
  neck: P2; head: P2; // head centre (world)
};

const rot = ([x, y]: P2, deg: number): P2 => {
  const a = (deg * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [x * c - y * s, x * s + y * c];
};
const add = (a: P2, b: P2): P2 => [a[0] + b[0], a[1] + b[1]];

// two-bone IK: root a, target t, lengths l1 l2, bend sign (-1 / 1) → middle joint and the reachable end
export const ik = (a: P2, t: P2, l1: number, l2: number, bend: number): [P2, P2] => {
  const dx = t[0] - a[0];
  const dy = t[1] - a[1];
  const d0 = Math.hypot(dx, dy) || 1e-3;
  const d = clamp(d0, Math.abs(l1 - l2) + 1, l1 + l2 - 0.5);
  const base = Math.atan2(dy, dx);
  const cosA = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1);
  const al = Math.acos(cosA);
  const m: P2 = [a[0] + l1 * Math.cos(base + bend * al), a[1] + l1 * Math.sin(base + bend * al)];
  const e: P2 = [a[0] + (dx / d0) * d, a[1] + (dy / d0) * d];
  return [m, e];
};

// local → world for the character's root
export const toWorld = (p: Pose, b: Build, q: P2): P2 => [p.x + q[0] * b.scale, b.ground + q[1] * b.scale];

// head lean lags the torso (follow-through): pass the pose of a few frames earlier as `prev`
export const solve = (p: Pose, b: Build, prev?: Pose): Joints => {
  const W = (q: P2) => toWorld(p, b, q);
  const dir = p.tw >= 0 ? 1 : -1;
  const prof = Math.abs(p.tw);
  const pelvisL: P2 = [p.px, -p.pelvis];
  // torso frame: origin at the pelvis, rotated by lean
  const T = (q: P2): P2 => add(pelvisL, rot(q, p.lean));
  const shX = (side: number) => side * L.shoulder * b.bodyW * (1 - 0.85 * prof) + p.tw * 12;
  const shLl = T([shX(-1), -L.torso + L.shoulderY]);
  const shRl = T([shX(1), -L.torso + L.shoulderY]);
  const armBend = (side: number) => (prof > 0.5 ? dir : side > 0 ? -1 : 1);
  const legBend = (side: number) => (prof > 0.5 ? -dir : side > 0 ? -1 : 1);
  const handT = (sh: P2, h: P2): P2 => add(sh, rot(h, p.lean));
  const [elLl, haLl] = ik(shLl, handT(shLl, p.hL), L.upper, L.fore, armBend(-1));
  const [elRl, haRl] = ik(shRl, handT(shRl, p.hR), L.upper, L.fore, armBend(1));
  const hipX = L.hip * (1 - 0.8 * prof);
  const hipLl: P2 = [p.px - hipX, -p.pelvis - 8];
  const hipRl: P2 = [p.px + hipX, -p.pelvis - 8];
  const ankL: P2 = [p.fL[0], -L.ankle + p.fL[1]];
  const ankR: P2 = [p.fR[0], -L.ankle + p.fR[1]];
  const [knLl, anLl] = ik(hipLl, ankL, L.thigh, L.shin, legBend(-1));
  const [knRl, anRl] = ik(hipRl, ankR, L.thigh, L.shin, legBend(1));
  const toe = (side: number): P2 => [lerp(side * 24, dir * 28, prof), 14];
  const lagLean = prev ? lerp(p.lean, prev.lean, 0.55) : p.lean;
  const headRot = lagLean + p.tilt;
  const neckL = T([0, -L.torso]);
  const headC = add(neckL, rot([0, -L.neck - b.headRY + p.nod * 0.25], headRot));
  return {
    pelvis: W(pelvisL), rot: p.lean, headRot,
    hipL: W(hipLl), kneeL: W(knLl), ankleL: W(anLl), toeL: W(add(anLl, toe(-1))),
    hipR: W(hipRl), kneeR: W(knRl), ankleR: W(anRl), toeR: W(add(anRl, toe(1))),
    shL: W(shLl), elL: W(elLl), haL: W(haLl), shR: W(shRl), elR: W(elRl), haR: W(haRl),
    neck: W(neckL), head: W(headC),
  };
};

// world point → hand target (torso frame, relative to the shoulder) for the given side
export const reachTarget = (p: Pose, b: Build, side: 'L' | 'R', world: P2): P2 => {
  const prof = Math.abs(p.tw);
  const shX = (s: number) => s * L.shoulder * b.bodyW * (1 - 0.85 * prof) + p.tw * 12;
  const sh = add([p.px, -p.pelvis], rot([shX(side === 'L' ? -1 : 1), -L.torso + L.shoulderY], p.lean));
  const local: P2 = [(world[0] - p.x) / b.scale, (world[1] - b.ground) / b.scale];
  return rot([local[0] - sh[0], local[1] - sh[1]], -p.lean);
};

// evaluate a character's clips at frame f; `reach*` and `lookAt` are resolved against the pose built so far
export const evaluate = (base: Pose, clips: Clip[], f: number, b: Build): Pose => {
  let p = base;
  for (const c of clips) {
    const w = weight(c, f);
    if (w <= 0) continue;
    const q = c.pose(Math.min(f, c.hold ? Math.max(f, c.end) : f));
    if (c.additive) {
      const o: any = {...p};
      for (const k of NUM_KEYS) if ((q as any)[k] !== undefined) o[k] = (p as any)[k] + (q as any)[k] * w;
      p = o;
      continue;
    }
    const part: Partial<Pose> = {...q};
    // reaching: if the point is beyond the arm, the torso leans towards it (up to 28°)
    const reach = (side: 'L' | 'R', at: P2) => {
      let h = reachTarget(p, b, side, at);
      const d = Math.hypot(h[0], h[1]);
      if (d > L.upper + L.fore - 8) {
        const extra = clamp((d - (L.upper + L.fore - 8)) * 0.18, 0, 18) * (h[0] >= 0 ? 1 : -1);
        part.lean = (part.lean ?? p.lean) + extra;
        h = reachTarget({...p, lean: part.lean}, b, side, at);
      }
      return h;
    };
    if (q.reachL) part.hL = reach('L', q.reachL);
    if (q.reachR) part.hR = reach('R', q.reachR);
    // pointing: a straight arm towards a point in the set
    const straight = (h: P2): P2 => {
      const d = Math.hypot(h[0], h[1]) || 1;
      return [(h[0] / d) * 168, (h[1] / d) * 168];
    };
    if (q.pointL) part.hL = straight(reachTarget(p, b, 'L', q.pointL));
    if (q.pointR) part.hR = straight(reachTarget(p, b, 'R', q.pointR));
    p = blend(p, part, w);
  }
  return p;
};
