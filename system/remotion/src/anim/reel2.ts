// Story reel v2 (session 06e, D-61, D-62): the pure logic shared by the composition `StoryReelV2` and the
// automatic checks (`check_reel.ts`): scenes and actors from shots.json, the camera (explicit or framed by the
// rules below), steady light, bubble placement away from faces. No React here, so a Node script can run it.
import reelJson from '@video/reel.json';
import {FactView} from '../reel/BlockFrame';
import factsJson from '@video/facts.json';
import type {ReelData} from '../reel/StoryReel';
// the selected video's reel data (WD_VIDEO, video_alias.mjs; default 001-nvidia)
export const REEL = reelJson as unknown as ReelData;
// 002 (colour_script option 1, N0154): Print (C) for the life, Lamp (A) for the desk (S01, S12, S13; a scene may say look: 'A').
// One rule for the renderer, the light and check_reel: a Print scene reads as daylight paper unless it says day: false.
export const lookOptOf = (sc: any, section: string): string =>
  REEL.video === '002-anthropic' ? sc.look ?? (['S01', 'S12', 'S13'].includes(section) ? 'A' : 'C') : 'AB';
export const dayOf = (sc: any, block: {section: string; palette: {day?: boolean}}): boolean =>
  REEL.video === '002-anthropic' ? sc.day ?? lookOptOf(sc, block.section) === 'C' : !!block.palette.day;
import {makeActor, poseOf, Actor, Voice, currentLine, ActorSpec} from './actor';
import {solve, evaluate, standPose, P2, clamp, ease, lerp, Joints, Pose} from './rig';
import {Furniture} from './Sets2';
import {Action} from './actions';

export const FPS = 30;
export const W = 1920;
export const H = 1080;

export type Frame = {size: 'wide' | 'medium' | 'close-up' | 'over-the-shoulder' | 'two-shot'; on: string[]; move?: string; side?: number; pan?: [number, number]; at?: number; snap_at?: number};
export type Shot = {id: string; block: string; scene: string; start: number; end: number; size: string; camera?: {from: number[]; to: number[]; move: string; why?: string};
  frame?: Frame; fg?: {actor: string; x: number; ground: number; scale: number}; layers?: any[]};
export type Scene = {id: string; block: string; start: number; end: number; set: string; cast: (ActorSpec & {actions: (Action & {t: number})[]; extraLook?: number; behind?: string})[];
  props: {id: string; kind: string; keys: {t: number; x?: number; y?: number; by?: string}[]}[]; items: any[];
  furniture?: Furniture[]; recon?: boolean; lamp?: string; lampKeys?: {t: number; level: number}[]; day?: boolean; dawn?: number; bench_front?: boolean; mode?: string; t_join?: number; dim?: number; bell?: number; [k: string]: any};
export type ReelV2Data = {fps: number; excerpt: [number, number]; scenes: Scene[]; shots: Shot[]};
export type Cam = {cx: number; cy: number; z: number};

export const TONES: Record<string, string> = {};
REEL.blocks.forEach((b) => b.lines.forEach((l) => (TONES[l.id] = l.tone)));
export const blockOf = (id: string) => REEL.blocks.find((b) => b.id === id)!;
// the quote and its locator, straight from facts.json (session 08: documents show the source's own words)
export const quoteOf = (id: string): {quote: string | null; locator: string; title: string; publisher: string} => {
  const fj = factsJson as any;
  const f = fj.facts.find((x: any) => x.id === id);
  if (!f) throw new Error(`fact ${id} not in facts.json`);
  const src = fj.sources.find((x: any) => x.id === f.source) ?? {};
  return {quote: f.quote ?? null, locator: f.locator ?? '', title: src.title ?? '', publisher: src.publisher ?? ''};
};
export const factOf = (id: string): FactView => {
  for (const b of REEL.blocks) for (const s of b.show) for (const f of s.facts) if (f.id === id) return f;
  // 06e: a fact spoken in a line (not in a `show`) comes straight from facts.json (PI1: never a typed number)
  const fj = factsJson as any;
  const f = fj.facts.find((x: any) => x.id === id);
  if (!f) throw new Error(`fact ${id} not in facts.json`);
  const src = fj.sources.find((x: any) => x.id === f.source) ?? {};
  return {id, value: f.value, unit: f.unit, as_of: f.as_of, claim: f.claim, risk: f.risk, type: f.type, status: f.status, source: src.title, publisher: src.publisher} as FactView;
};

// camera easing: sine in-out (peak speed 1.57 × the mean, softer than the cubic of 06d, which peaked at 3 ×)
export const easeSine = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(t));

// ---------- framing rules (D-62) ----------
// zoom range per size; the shot builder only names the size and who is on screen, the camera is computed here
export const ZOOM: Record<string, [number, number]> = {
  // calibrated in 06e: the brief's starting ranges (medium 1.5–1.9, close-up 2.3–2.8) assumed larger figures; at the
  // wide-shot scale 0.62, "waist up" needs ≈ 2.2–2.4 and "head and shoulders" ≈ 2.8–3.1. The rule wins over the range.
  wide: [1.0, 1.2], 'two-shot': [1.3, 1.8], medium: [1.9, 2.5], 'over-the-shoulder': [1.9, 2.5], 'close-up': [2.6, 3.2],
};
// a smaller figure (a child, a far stage) needs proportionally more zoom for the same size of shot
export const REF_SCALE = 0.62;
export const zoomRange = (size: string, scale: number): [number, number] => {
  const [a, b] = ZOOM[size] ?? [1, 1.2];
  const k = size === 'wide' ? 1 : Math.max(1, REF_SCALE / Math.max(scale, 0.2));
  return [a * k, b * k];
};
export const SAFE = {x0: W * 0.05, x1: W * 0.95, y0: H * 0.05, y1: H * 0.95}; // 90 % safe area
export const MIN_SHOT_S = 1.5;
// how far a move travels over a shot (relative zoom), kept slow: the checks hold it under 0.12 × / s
const MOVE_Z: Record<string, number> = {'push-in': 0.06, 'pull-back': -0.06, hold: 0.015, drift: 0.015};
// shot vocabulary v2 (session 12, D-84 Q12): `snap-zoom` = from 1/SNAP_Z of the framed size to the size in SNAP_S, at
// `snap_at` seconds into the shot (default 0.3), then a hold. A reaction or an impact; the motion check (MO1) skips it.
// `hold` = a still frame (an impact held ≥ 0.8 s). Cut on action and hold on impact are checked in check_reel (FR1).
export const SNAP_Z = 1.35;
export const SNAP_S = 0.22;
export const CAMERA_MOVES = ['push-in', 'pull-back', 'hold', 'drift', 'snap-zoom'];

const LAMP_BASE: Record<string, number> = {flicker: 0.78, 'flicker-hard': 0.66, low: 0.62, dim: 0.45};
export const LAMP_RAMP_S = 2.5;
// D-62: no flicker. A mood is a steady level; a change is a slow ramp (2.5 s) ending at each key's time.
// `from` = the level the light had at the end of the previous scene in the same place (light continuous across a cut)
export const lampLevel = (sc: Scene, t: number, day: boolean, from?: number) => {
  if (day || sc.lamp === 'off') return 0;
  const base = LAMP_BASE[sc.lamp ?? ''] ?? 0.8;
  const keys = [...(from !== undefined && Math.abs(from - base) > 0.01 ? [{t: sc.start + LAMP_RAMP_S, level: base, from}] : []), ...(sc.lampKeys ?? [])];
  let lv = keys.length && (keys[0] as any).from !== undefined ? (keys[0] as any).from : base;
  for (const k of keys) {
    if (t >= k.t) lv = k.level;
    else if (t > k.t - LAMP_RAMP_S) return lerp(lv, k.level, easeSine((t - (k.t - LAMP_RAMP_S)) / LAMP_RAMP_S));
    else return lv;
  }
  return lv;
};

export const toScreen = (c: Cam, p: P2): P2 => [(p[0] - c.cx) * c.z + W / 2, (p[1] - c.cy) * c.z + H / 2];

export type Body = {id: string; head: P2; r: number; headTop: number; eyes: number; shoulders: number; pelvis: number; knees: number; ankles: number; feet: number; x: number; facing: number; hands: P2[]; neck: number};
export const bodyOf = (a: Actor, j: Joints, p: Pose): Body => {
  const r = a.build.headRY * a.build.scale;
  return {
    id: a.spec.id, head: j.head, r, headTop: j.head[1] - r * 1.08, eyes: j.head[1] + r * 0.05, neck: j.neck[1],
    shoulders: (j.shL[1] + j.shR[1]) / 2, pelvis: j.pelvis[1], knees: (j.kneeL[1] + j.kneeR[1]) / 2,
    ankles: (j.ankleL[1] + j.ankleR[1]) / 2, feet: a.build.ground, x: j.head[0], facing: p.tw >= 0 ? 1 : -1, hands: [j.haL, j.haR],
  };
};

export const makeReel = (DATA: ReelV2Data, VOICE: Voice & {frames: number}) => {
  const X0 = DATA.excerpt[0];
  const fr = (t: number) => Math.round((t - X0) * FPS);
  const EXTRA_LABELS = ['CH13 staff', 'CH13 staff', 'CH13 staff'];
  const STAFF_TINT = [{wardrobe: '#5a6a72', hair: '#6a5038', hairStyle: 'bun'}, {wardrobe: '#6b5a4a', hair: '#2a2420', hairStyle: 'short'}, {wardrobe: '#4f6475', hair: '#8a6a44', hairStyle: 'side'}];
  const ACTORS: Record<string, Actor[]> = {};
  DATA.scenes.forEach((sc) => {
    ACTORS[sc.id] = sc.cast.map((c) => {
      const a = makeActor({...c, look: c.extraLook !== undefined ? EXTRA_LABELS[c.extraLook % 3] : c.look, actions: c.actions.map((x) => ({...x, f: fr(x.t)}))});
      if (c.extraLook !== undefined) a.look = {...a.look, ...(STAFF_TINT[c.extraLook % 3] as any), wardrobeShade: a.look.wardrobeShade, head: [{w: 0.95, h: 1.05, square: 2.2}, {w: 1.08, h: 0.95, square: 2.6}, {w: 0.92, h: 1.0, square: 2}][c.extraLook % 3]};
      if (c.cast === 'CH14') a.look = {...a.look, faceless: true};
      return a;
    });
  });
  const sceneOf = (id: string) => DATA.scenes.find((s) => s.id === id)!;
  const shotAt = (t: number) => DATA.shots.find((s) => t >= s.start && t < s.end) ?? DATA.shots[DATA.shots.length - 1];

  // positions of the heads (pass 1) and full poses (pass 2) of a scene at frame f
  const poseScene = (sc: Scene, f: number) => {
    const actors = ACTORS[sc.id];
    const positions: Record<string, P2> = {};
    actors.forEach((a) => (positions[a.spec.id] = solve(evaluate(standPose(a.spec.x, a.spec.tw), a.clips, f, a.build), a.build).head));
    return actors.map((a) => ({a, ...poseOf(a, f, {voice: VOICE, positions, tones: TONES})}));
  };

  // ---------- auto framing: camera from the size and the subjects' real poses ----------
  const camCache: Record<string, {from: Cam; to: Cam}> = {};
  const fitView = (c: Cam): Cam => {
    // never show outside the set: the view stays inside the 1920 x 1080 world
    const hw = W / 2 / c.z;
    const hh = H / 2 / c.z;
    return {z: c.z, cx: clamp(c.cx, hw, W - hw), cy: clamp(c.cy, hh, H - hh)};
  };
  const frameFor = (sh: Shot): {from: Cam; to: Cam} => {
    if (camCache[sh.id]) return camCache[sh.id];
    const fr0 = sh.frame!;
    const sc = sceneOf(sh.scene);
    const samples = [0, 0.25, 0.5, 0.75, 1].map((k) => fr(lerp(sh.start, sh.end - 1 / FPS, k)));
    const bodies: Body[] = [];
    for (const f of samples) for (const p of poseScene(sc, f)) if ((fr0.on.includes(p.a.spec.id) || fr0.on.includes(p.a.spec.cast)) && p.a.spec.id !== sh.fg?.actor) bodies.push(bodyOf(p.a, p.joints, p.pose));
    if (!bodies.length) throw new Error(`shot ${sh.id}: no subject ${fr0.on} in scene ${sc.id}`);
    const top = Math.min(...bodies.map((b) => b.headTop));
    const x0 = Math.min(...bodies.map((b) => b.head[0] - b.r * 1.6));
    const x1 = Math.max(...bodies.map((b) => b.head[0] + b.r * 1.6));
    const mid = bodies[Math.floor(bodies.length / 2)];
    const facing = fr0.side ?? (bodies.length && fr0.on.length === 1 ? mid.facing : 0);
    const [zl, zh] = zoomRange(fr0.size, Math.min(9, ...poseScene(sc, samples[0]).filter((p) => fr0.on.includes(p.a.spec.id) || fr0.on.includes(p.a.spec.cast)).map((p) => p.a.build.scale)));
    let c: Cam;
    if (fr0.size === 'wide' || fr0.size === 'two-shot') {
      // whole bodies and the floor under them, with head room
      const bot = Math.max(...bodies.map((b) => b.feet)) + 60;
      const t0 = top - 50;
      const z = clamp(Math.min((H * 0.9) / (bot - t0), (W * 0.86) / (x1 - x0 + 200)), zl, zh);
      c = {z, cx: (x0 + x1) / 2, cy: (t0 + bot) / 2};
      if (fr0.size === 'two-shot') c.cy = (t0 + Math.max(...bodies.map((b) => b.pelvis))) / 2 + 40 / z;
    } else if (fr0.size === 'close-up') {
      // head and shoulders, the eyes near the upper third
      const eyes = mid.eyes;
      const sh2 = Math.max(...bodies.map((b) => b.shoulders));
      const z = clamp((H * 0.86 - H * 0.36) / (sh2 + mid.r * 0.9 - eyes), zl, zh);
      c = {z, cx: mid.head[0] + (facing * W * 0.1) / z, cy: eyes + (H * 0.5 - H * 0.36) / z};
    } else {
      // medium / over-the-shoulder: from the waist up, head room ≈ 10 %
      const pel = Math.max(...bodies.map((b) => b.pelvis));
      const z = clamp((H * 1.04 - H * 0.1) / (pel - top), zl, zh);
      const cx = fr0.on.length > 1 ? (x0 + x1) / 2 : mid.head[0] + (facing * W * 0.12) / z;
      c = {z, cx, cy: top + (H * 0.5 - H * 0.1) / z};
      if (fr0.size === 'over-the-shoulder') c.cx = mid.head[0] + ((sh.fg && sh.fg.x > W / 2 ? 1 : -1) * W * 0.16) / z;
    }
    const mv = fr0.move ?? 'push-in';
    const dz = MOVE_Z[mv] ?? 0;
    if (mv === 'snap-zoom') {
      const to = fitView(c);
      return (camCache[sh.id] = {from: fitView({...c, z: c.z / SNAP_Z}), to});
    }
    let from: Cam = fitView(c);
    let to: Cam = fitView({...c, z: c.z * (1 + Math.abs(dz))});
    if (dz < 0) [from, to] = [to, from];
    if (fr0.pan) {
      from = fitView({...from, cx: fr0.pan[0]});
      to = fitView({...to, cx: fr0.pan[1]});
    }
    if (fr0.at !== undefined) {
      from = fitView({...from, cy: from.cy + fr0.at});
      to = fitView({...to, cy: to.cy + fr0.at});
    }
    return (camCache[sh.id] = {from, to});
  };
  const camAt = (sh: Shot, t: number): Cam => {
    let k = easeSine((t - sh.start) / Math.max(sh.end - sh.start, 0.1));
    if (sh.frame?.move === 'snap-zoom') {
      const u = clamp((t - sh.start - (sh.frame.snap_at ?? 0.3)) / SNAP_S);
      k = 1 - Math.pow(1 - u, 3); // fast out, settles
    }
    let a: Cam;
    let b: Cam;
    if (sh.frame) ({from: a, to: b} = frameFor(sh));
    else {
      const [x0, y0, z0] = sh.camera!.from;
      const [x1, y1, z1] = sh.camera!.to;
      a = {cx: x0, cy: y0, z: z0};
      b = {cx: x1, cy: y1, z: z1};
    }
    return {cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k), z: lerp(a.z, b.z, k)};
  };

  // the light at time t in a scene, continuous with the previous scene when it is the same place
  const lampAt = (sc: Scene, t: number): number => {
    const day = dayOf(sc, blockOf(sc.block));
    const i = DATA.scenes.indexOf(sc);
    const before = DATA.scenes.filter((s, k) => k < i && s.end <= sc.start + 0.01).sort((p, q) => q.end - p.end)[0];
    const from = before && before.set === sc.set && Math.abs(before.end - sc.start) < 0.05 ? lampLevel(before, before.end, dayOf(before, blockOf(before.block))) : undefined;
    return lampLevel(sc, t, day, from);
  };
  return {DATA, VOICE, X0, fr, ACTORS, sceneOf, shotAt, poseScene, camAt, frameFor, lampAt};
};
export type Reel2 = ReturnType<typeof makeReel>;

// ---------- bubbles: placed where they cover no face ----------
export type Box = {x: number; y: number; w: number; h: number};
// the reconstruction card (top-left band) and, in look v2, a bubble moved below it (session 12)
export const reconBoxOf = (text: string): Box => ({x: 36, y: 30, w: Math.min(90 + text.length * 15.5, 1150), h: 64});
export const belowCard = <T extends Box>(b: T, card: Box | null): T =>
  card && b.x < card.x + card.w && card.x < b.x + b.w && b.y < card.y + card.h + 8 && card.y < b.y + b.h ? {...b, y: card.y + card.h + 14} : b;
export const overlaps = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
export const faceBox = (head: P2, r: number): Box => ({x: head[0] - r * 1.05, y: head[1] - r * 1.1, w: r * 2.1, h: r * 2.25});

export const bubbleSize = (chars: number, font: number) => {
  const w = Math.min(760, Math.max(300, chars * font * 0.5 + 90));
  const lines = Math.ceil((chars * font * 0.52) / (w - 80));
  return {w, h: lines * font * 1.3 + 70};
};

// candidates in order: above the head, beside it (the open side first), high on the opposite side, top centre;
// the first that covers no face (on screen) and stays above the narration band wins
export const placeBubble = (head: P2, r: number, chars: number, font: number, faces: Box[]): Box => {
  const {w, h} = bubbleSize(chars, font);
  const right = head[0] < W / 2;
  const cands: Box[] = [
    {x: head[0] - w / 2, y: head[1] - r * 1.15 - 50 - h, w, h},
    {x: right ? head[0] + r * 1.2 + 50 : head[0] - r * 1.2 - 50 - w, y: head[1] - r - h * 0.35, w, h},
    {x: right ? head[0] - r * 1.2 - 50 - w : head[0] + r * 1.2 + 50, y: head[1] - r - h * 0.35, w, h},
    {x: right ? W - 40 - w : 40, y: 30, w, h},
    {x: right ? 40 : W - 40 - w, y: 30, w, h},
    {x: W / 2 - w / 2, y: 30, w, h},
    {x: right ? W - 40 - w : 40, y: H - 40 - h, w, h},
    {x: right ? 40 : W - 40 - w, y: H - 40 - h, w, h},
  ].map((b) => ({...b, x: clamp(b.x, 30, W - 30 - w), y: clamp(b.y, 24, H - 30 - h)}));
  return cands.find((b) => !faces.some((f) => overlaps(b, f))) ?? cands[0];
};

// the speech bubble of a line on screen (same code for the picture and the checks); null for narration / no speaker
export type Posed = {a: Actor; pose: Pose; joints: Joints}[];
export const speechBox = (posed: Posed, cam: Cam, line: {id: string; speaker: string; words: {w: string}[]}, fgId?: string) => {
  const speaker = posed.find((p) => p.a.spec.cast === line.speaker && !p.a.spec.back);
  if (line.speaker === 'NARRATOR' || !speaker) return null;
  const chars = line.words.map((w) => w.w).join(' ').length;
  const head = toScreen(cam, speaker.joints.head);
  const r = speaker.a.build.headRY * speaker.a.build.scale * cam.z;
  const faces: Box[] = posed.filter((p) => !p.a.spec.back && p.a.spec.id !== fgId).map((p) => faceBox(toScreen(cam, p.joints.head), p.a.build.headRY * p.a.build.scale * cam.z));
  const vo = (speaker.a.spec.voiceover ?? []).includes(line.id);
  if (vo) {
    // a memory (a real person's own words over a silent scene): wide and low, top band first, else the bottom band
    const w = Math.min(1240, Math.max(520, chars * 32 * 0.52 + 100));
    const h = Math.ceil((chars * 32 * 0.53) / (w - 90)) * 32 * 1.3 + 64;
    const cands: Box[] = [{x: W / 2 - w / 2, y: 40, w, h}, {x: W / 2 - w / 2, y: H - 36 - h, w, h}, {x: 40, y: 40, w, h}, {x: W - 40 - w, y: 40, w, h}, {x: 40, y: H - 36 - h, w, h}, {x: W - 40 - w, y: H - 36 - h, w, h}];
    const box = cands.find((b) => !faces.some((f) => overlaps(b, f))) ?? cands[0];
    return {box, head, r, vo, faces, speaker, font: 32};
  }
  const box = placeBubble(head, r, chars, 38, faces);
  return {box, head, r, vo, faces, speaker, font: 38};
};
