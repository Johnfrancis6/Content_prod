// An actor in a scene: rig v2 + action clips + the automatic layers that make a still body alive:
// breathing and weight shifts, blinks at natural intervals, eyes on whoever speaks, brows on the line's tone,
// a mouth that follows the voice (amplitude per frame + the word being said), listeners reacting.
import {CAST as CAST001, EXTRAS} from '../cast/nvidia001';
import {CAST002, EXTRAS002} from '../cast/anthropic002';

// every cast the rig can draw (ids do not overlap between videos: 001 = CH01–CH11, 002 adds CH20+)
const CAST = [...CAST001, ...CAST002.filter((c) => !CAST001.some((x) => x.id === c.id))];
import {buildClips, Action, CharState} from './actions';
import {Pose, Build, Clip, standPose, evaluate, solve, Joints, BROWS, P2, clamp, lerp, ease} from './rig';
import {FigLook, headRY} from './Figure';
import {rand} from '../lib/geom';

export type ActorSpec = {
  id: string; // CH01 …, or an extra id like CH13a
  cast: string; // cast id (CH01 …) or extra label prefix (CH13)
  look: string; // look label (era)
  x: number;
  ground: number;
  scale: number;
  tw: number;
  seated?: boolean;
  seat?: number;
  back?: boolean; // seen from behind (over-the-shoulder foreground)
  actions: Action[];
  silent?: boolean; // never lip-syncs (real people who do not speak, D-48)
  voiceover?: string[]; // line ids heard over the scene while this actor stays silent (a later memory)
  z?: number;
};

export type VoiceLine = {id: string; speaker: string; start: number; end: number; tone?: string; words: {w: string; s: number; e: number}[]};
export type Voice = {fps: number; amp: number[]; lines: VoiceLine[]};

export type Actor = {spec: ActorSpec; look: FigLook; build: Build; clips: Clip[]; seed: number};

export const lookOf = (cast: string, label: string): FigLook => {
  const c = CAST.find((x) => x.id === cast);
  if (c) {
    const l = c.looks.find((x) => x.label === label) ?? c.looks[0];
    return {...l, head: c.head, bodyW: c.bodyW};
  }
  // 002 extras (CH30, CH31, CH40) first; 001's extras ids (CH12–CH16) do not overlap
  const XS = [...(EXTRAS002 as unknown as typeof EXTRAS), ...EXTRAS];
  const e = XS.find((x) => x.label.startsWith(label)) ?? XS.find((x) => x.label.startsWith(cast)) ?? EXTRAS[0];
  return {...e, bodyW: 1};
};

export const makeActor = (spec: ActorSpec): Actor => {
  const look = lookOf(spec.cast, spec.look);
  const scale = spec.scale * (CAST.find((c) => c.id === spec.cast)?.looks.find((l) => l.label === spec.look)?.scale ?? 1);
  const build: Build = {scale, ground: spec.ground, bodyW: look.bodyW, headRY: headRY(look.head)};
  const st: CharState = {x: spec.x, tw: spec.tw, seated: !!spec.seated, seat: spec.seat ?? 112, scale};
  const {clips} = buildClips(st, spec.actions);
  let seed = 0;
  for (const ch of spec.id) seed = seed * 31 + ch.charCodeAt(0);
  return {spec, look, build, clips, seed: seed % 997};
};

const TONE_FACE: Record<string, {brows: string; smile: number}> = {
  calm: {brows: 'neutral', smile: 0.2},
  tension: {brows: 'worried', smile: -0.5},
  reveal: {brows: 'raised', smile: 0.4},
  question: {brows: 'raised', smile: 0},
  irony: {brows: 'skeptic', smile: 0.35},
};

// blinks: every 2.2–5 s, 6 frames, from a seeded schedule
const blinkAt = (seed: number, f: number) => {
  let t = Math.floor(rand(seed) * 60);
  let k = 0;
  while (t < f - 8 && k < 400) {
    t += 66 + Math.floor(rand(seed + k * 7.3) * 84);
    k++;
  }
  const d = f - t;
  if (d < 0 || d > 6) return 0;
  return d <= 2 ? d / 2 : 1 - (d - 2) / 4;
};

const voweliness = (w: string) => {
  const v = w.toLowerCase().replace(/[^a-z]/g, '');
  if (/oo|ou|ow|^o|o$|u/.test(v) && !/i/.test(v)) return 1;
  if (/o/.test(v)) return 0.6;
  return 0;
};

export type Ctx = {voice: Voice; positions: Record<string, P2>; tones: Record<string, string>};

export const currentLine = (voice: Voice, f: number) => {
  const t = f / voice.fps;
  return voice.lines.find((l) => t >= l.start && t <= l.end + 0.15) ?? null;
};

export const poseOf = (a: Actor, f: number, ctx: Ctx): {pose: Pose; joints: Joints; hairLag: number} => {
  const base = standPose(a.spec.x, a.spec.tw);
  const at = (g: number) => evaluate(base, a.clips, g, a.build);
  let p = at(f);
  const prev = at(f - 4);
  const seated = p.pelvis < 150;
  // breathing and weight shift (standing: slow sway over the hips; seated: only breath)
  const sd = a.seed;
  if (!seated) {
    p.px += Math.sin(f / 47 + sd) * 4;
    p.lean += Math.sin(f / 61 + sd * 2) * 1.1;
  }
  p.pelvis += Math.sin(f / 22 + sd) * 1.2;
  p.tilt += Math.sin(f / 83 + sd) * 1.2;
  // blink (and a blink when the eyes jump to a new speaker)
  p.blink = Math.max(p.blink, blinkAt(sd, f));
  const t = f / ctx.voice.fps;
  const line = currentLine(ctx.voice, f);
  const me = a.spec.cast;
  const speaking = line && line.speaker === me && !a.spec.silent && !(a.spec.voiceover ?? []).includes(line.id);
  // eyes and head towards whoever speaks (or the speaker towards the listener). D-61: the target changes at every
  // line, so the turn is averaged over the last 0.6 s (no snap of the head at a change of speaker)
  const self = ctx.positions[a.spec.id];
  const lookAt = (g: number): [number, number] | null => {
    const ln = currentLine(ctx.voice, g);
    let target: P2 | undefined;
    if (ln && ln.speaker !== me) {
      const sp = Object.entries(ctx.positions).find(([id]) => id === ln.speaker || id.startsWith(ln.speaker + ':'));
      if (sp) target = sp[1];
    } else if (ln && ln.speaker === me) {
      const other = Object.entries(ctx.positions).find(([id]) => id !== a.spec.id && !id.startsWith('CH13') && !id.startsWith('CH14'));
      if (other) target = other[1];
    }
    if (!target || !self) return null;
    return [clamp((target[0] - self[0]) / 500, -1, 1), clamp((target[1] - self[1]) / 400, -0.6, 0.8)];
  };
  let kx = 0;
  let ky = 0;
  let kn = 0;
  for (let g = f - 18; g <= f; g += 2) {
    const w = 1 - (f - g) / 22;
    const l = lookAt(g);
    kn += w;
    if (l) {
      kx += l[0] * w;
      ky += l[1] * w;
    }
  }
  kx /= kn;
  ky /= kn;
  const target = lookAt(f) ? true : undefined;
  p.ex = lerp(p.ex, kx, 0.9);
  p.ey = lerp(p.ey, ky, 0.6);
  p.turn += kx * 0.18;
  // brows and mouth on the tone of the line
  const tone = line ? ctx.tones[line.id] ?? 'calm' : 'calm';
  if (speaking) {
    const tf = TONE_FACE[tone] ?? TONE_FACE.calm;
    const [bl, br] = BROWS[tf.brows];
    const k = ease((t - line!.start) * 2.5) * (1 - ease((t - line!.end) * 3));
    p.bL = p.bL.map((v, i) => v + bl[i] * k) as any;
    p.bR = p.bR.map((v, i) => v + br[i] * k) as any;
    p.smile = lerp(p.smile, tf.smile, 0.7);
    const amp = ctx.voice.amp[f] ?? 0;
    const w = line!.words.find((x) => t >= x.s - 0.03 && t <= x.e + 0.02);
    const inWord = w ? 1 : 0.15;
    const jitter = 0.85 + 0.15 * Math.sin(f * 1.7 + sd);
    p.open = clamp(Math.pow(amp, 0.8) * inWord * jitter * 1.45, 0, 1);
    p.round = w ? voweliness(w.w) * clamp(p.open * 2, 0, 1) : 0;
    // head moves a little with the voice
    // head moves a little with the voice (amplitude smoothed over 7 frames, so it sways, never jitters)
    let am = 0;
    for (let g = f - 6; g <= f; g++) am += ctx.voice.amp[g] ?? 0;
    p.nod += (am / 7) * 2.2;
  } else if (line && line.speaker !== 'NARRATOR' && target) {
    // listening: a small reaction to the other's tone, a little late
    const react = ease((t - line.start - 0.5) * 2);
    const tf = tone === 'tension' ? 'worried' : tone === 'question' ? 'soft' : tone === 'irony' ? 'skeptic' : tone === 'reveal' ? 'raised' : 'neutral';
    const [bl, br] = BROWS[tf];
    p.bL = p.bL.map((v, i) => v + bl[i] * react * 0.6) as any;
    p.bR = p.bR.map((v, i) => v + br[i] * react * 0.6) as any;
    p.open = 0;
  } else {
    p.open = 0;
  }
  const joints = solve(p, a.build, prev);
  const hairLag = (p.lean - prev.lean) * 3 + (p.x - prev.x) * 0.35 / Math.max(a.build.scale, 0.2);
  return {pose: p, joints, hairLag};
};
