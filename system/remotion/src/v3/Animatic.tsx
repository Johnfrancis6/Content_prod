// Block C (v3): the full-length animatic of a video, driven by videos/<id>/05_production/animatic.json
// (built by system/v3/make_shots.py from direction.json and the real voice timing in 04_audio/blocks.json).
// Each block is one acted world (stations side by side, characters, elements on the voice timeline); the shots
// only move the camera over it (docs/v3/channel/animation.md). Rendered at 540p for review (--scale 0.5).
import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Camera, Cam, Layer, Shot, edit, move, push, shake} from '../camera/camera';
import {Character} from '../characters/Character';
import {byId, extra} from '../characters/cast';
import {anon, reachTo, toLocal} from '../characters/plain';
import {CharacterLook, Look} from '../characters/look';
import {armReach, cariOf} from '../characters/caricature';
import {Finish6} from './fin006';
import {Finish7} from './fin007';
import {BrandId, company} from '../characters/company';
import {Lips, blink, breath, keys, lipsAt, mixPose, perform, seg, talk, walkPath} from '../characters/anim';
import {ArmPose, CharacterDef, ExprName, HandKind, Pose, PoseName, PropName, View} from '../characters/types';
import {Fx} from '../characters/symbols';
import {El, Element, FinalDefs, FinalLook, Station, StationBack, StationFront} from './kit';

export type Actor = {
  badge?: boolean; // D-119
  char: string; var?: string; seed?: number; dim?: boolean; // char 'anon' (D-117, from 006) or 'extra' (003–005)
  x: number; y: number; s?: number; view?: View; flip?: boolean;
  expr?: [number, ExprName][]; beats?: {t: number; pose: PoseName; hold?: number}[]; rest?: PoseName;
  talk?: [number, number][]; says?: [number, number][]; clip?: {at: number; lips?: Lips}; fx?: Fx[]; walk?: {t0: number; steps: number}; sil?: boolean; turn?: number; look?: number;
  // from 006: whole-body moves, hands on world points, keyed props / turn / look, badge light sweep, drawn after the front objects
  mv?: [number, number, number, number?, number?][]; reach?: Reach[]; props?: [number, PropName | null][]; turns?: [number, number][]; looks?: [number, number][];
  gleam?: number; top?: boolean; hair?: string; still?: [number, number][]; rate?: number;
  prop?: PropName | null; at?: number; until?: number; depth?: number; views?: [number, View][];
};
/** Hand on a world point from `a` to `b` (0.35 s to get there and to leave); `to`: the point moves there meanwhile. */
export type Reach = {a: number; b: number; x: number; y: number; to?: [number, number]; hand?: HandKind; side?: 'L' | 'R'};
export type BlockData = {id: string; from: number; to: number; stations: Station[]; cast: Actor[]; els: El[]};
export type ShotData = {id: string; block: string; from: number; to: number; cam: Cam; pan?: Cam | null; pan_t?: [number, number]; push?: number; shake?: number | null; trans?: 'cut' | 'whip'; size?: string; note?: string};
export type AnimaticData = {video: string; fps: number; duration: number; audio: string; audio_offset?: number; look?: Look; clips?: {file: string; at: number}[]; sfx?: {file: string; at: number; vol: number; len?: number}[]; blocks: BlockData[]; shots: ShotData[]; overlays?: El[]};

const stepAt = <T,>(t: number, k: [number, T][] | undefined, d: T): T => { let v = d; for (const [a, x] of k ?? []) if (t >= a) v = x; return v; };

export const camOf = (s: ShotData, t: number): Cam => {
  let c = s.cam;
  if (s.pan) c = s.pan_t ? move(s.cam, s.pan, t, s.from + s.pan_t[0], s.from + s.pan_t[0] + s.pan_t[1]) : move(s.cam, s.pan, t, s.from + 0.15, Math.max(s.from + 0.6, s.to - 0.35));
  if (s.push) c = push(c, t, s.from, s.to, s.push);
  if (s.shake != null) c = shake(c, t, s.shake, 10);
  return c;
};

/** Block D: the final voice's mouth data (lipsync.py on voice.wav) and where the voice starts on the timeline. */
const LipsCtx = React.createContext<{lips: Lips | null; offset: number; fin: boolean}>({lips: null, offset: 0, fin: false});

const defOf = (a: Actor, i: number): CharacterDef => a.char.startsWith('company:') ? company(a.char.slice(8) as BrandId) : a.char === 'anon' ? anon(a.seed ?? i + 1, {dim: a.dim, ...(a.hair ? {hair: a.hair as any} : {})}) : a.char === 'extra' ? extra(a.seed ?? i + 1) : byId(a.char, a.var);
/** Body offset of an actor at t (walk + mv), world px, and its mv rotation / scale. */
const bodyAt = (a: Actor, t: number) => {
  const w = a.walk ? walkPath(t, a.walk.t0, a.walk.steps, a.rate ? {rate: a.rate} : {}) : null, s = a.s ?? 1, m = a.mv;
  const q = (j: number, d: number) => (m ? keys(t, m.map((k) => [k[0], (k[j] as number | undefined) ?? d] as [number, number])) : d);
  return {w, dx: (w ? (a.flip ? -1 : 1) * w.adv * s : 0) + q(1, 0), dy: q(2, 0), r: q(3, 0), k: q(4, 1)};
};
/** Arm whose hand lands on the world point, with the look's figure size and arm stretch taken into account. */
const armTo = (def: CharacterDef, look: Look, wx: number, wy: number, c: {x: number; y: number; s: number; flip?: boolean}, r: Reach, profile: boolean): [('L' | 'R'), ArmPose] => {
  const cari = look === 'sticker3' && !def.logo && !def.plain, s = c.s * (cari ? cariOf(def).figure : 1);
  const [lx, ly] = toLocal(wx, wy, {...c, s});
  const side = r.side ?? (profile || lx > 200 ? 'R' : 'L'), tx = side === 'L' ? 402 - lx : lx, sh = profile ? [214, 300] : [252, 302];
  let p = reachTo(tx, ly, {profile, over: true, hand: r.hand});
  if (cari) for (let n = 0; n < 6; n++) { const q = armReach(p.a); p = reachTo(sh[0] + (tx - sh[0]) / q, sh[1] + (ly - sh[1]) / q, {profile, over: true, hand: r.hand}); }
  return [side, p];
};

const ActorView: React.FC<{a: Actor; t: number; i: number}> = ({a, t, i}) => {
  const look = React.useContext(CharacterLook);
  const L = React.useContext(LipsCtx);
  if ((a.at !== undefined && t < a.at) || (a.until !== undefined && t > a.until)) return null;
  const def = defOf(a, i);
  const s = a.s ?? 1;
  const mb = bodyAt(a, t), w = mb.w;
  const walking = !!w?.walking;
  const pf = perform(t, (a.beats ?? []).map((b) => ({t: b.t, pose: b.pose, hold: b.hold ?? 1})), a.rest ?? 'idle');
  const view = walking ? 'profile' : stepAt(t, a.views, a.view ?? 'front');
  let mouth = talk(t, a.talk ?? [], i + 3);
  let lip: 'o' | 'w' | 'r' | 'c' | undefined;
  if (L.lips && (a.says ?? []).some(([x, y]) => t >= x && t <= y)) {
    const m = lipsAt(L.lips, t - L.offset);
    mouth = Math.min(1, m.talk * 1.15); lip = m.lip;
  }
  if (L.fin && a.clip?.lips && t >= a.clip.at && t <= a.clip.at + a.clip.lips.duration_s) {
    const m = lipsAt(a.clip.lips, t - a.clip.at);
    mouth = Math.min(1, m.talk * 1.15); lip = m.lip;
  }
  const x = a.x + mb.dx, y = a.y + mb.dy;
  let pose: Pose | PoseName = walking ? {...w!.arms, lean: w!.lean} : pf.pose;
  for (const r of a.reach ?? []) {
    const u = seg(t, r.a - 0.35, r.a) * (1 - seg(t, r.b, r.b + 0.35));
    if (u <= 0) continue;
    const g = r.to ? seg(t, r.a, r.b) : 0, base: Pose = mixPose(pose, 'idle', 0);
    const [side, arm] = armTo(def, look, r.x + (r.to ? (r.to[0] - r.x) * g : 0), r.y + (r.to ? (r.to[1] - r.y) * g : 0), {x, y, s, flip: a.flip}, r, view === 'profile');
    pose = mixPose(base, {...base, crossed: false, [side]: arm}, u);
  }
  const still = (a.still ?? []).some(([p, q]) => t >= p && t <= q) ? 0 : 1;
  const body = (
    <Character def={def} badge={a.badge} x={x} y={y} scale={s * mb.k} flip={a.flip} view={view} turn={a.turns ? keys(t, a.turns) : a.turn ?? 0} look={a.looks ? keys(t, a.looks) : a.look ?? 0}
      badgeGleam={a.gleam !== undefined ? (t - a.gleam) / 0.5 : undefined}
      pose={still ? pose : 'idle'} tilt={(w?.tilt ?? 0) + pf.tilt} headDy={(w?.headDy ?? 0) + pf.headDy}
      bodyDy={w ? w.bodyDy + (walking ? 0 : breath(t, i)) : still * breath(t, i)} feet={w?.feet} narrow={w?.narrow}
      expr={stepAt(t, a.expr, (def.default_expr ?? 'neutral') as ExprName)} talk={mouth} lip={lip} blink={blink(t, i + 2)} prop={a.props ? stepAt(t, a.props, a.prop ?? null) : a.prop}
      fx={a.fx?.map((f) => ({...f, t: t - f.t}))} />
  );
  const shadow = L.fin && !a.sil ? <ellipse cx={x} cy={y + 4 * s} rx={92 * s} ry={16 * s} fill="#14121c" opacity={0.16} /> : null;
  if (mb.r) return <g transform={`rotate(${mb.r} ${x} ${y - 280 * s})`}>{body}</g>;
  return a.sil ? <g filter="url(#wd-sil)">{body}</g> : <>{shadow}{body}</>;
};

export const BlockWorld: React.FC<{b: BlockData; t: number; cam: Cam}> = ({b, t, cam}) => {
  // draw only the stations near the camera (each is 1920 px wide)
  const half = 960 / cam.zoom + 400;
  const near = b.stations.filter((s) => s.x + 1920 > cam.x - half && s.x < cam.x + half);
  const ids = new Set(near.map((s) => s.id));
  const sx = Object.fromEntries(b.stations.map((s) => [s.id, s]));
  const els = (front: boolean) => b.els.filter((e) => !!e.front === front && (!e.st || ids.has(e.st))).map((e, i) => {
    if (e.on !== undefined) { const a = b.cast[e.on], m = bodyAt(a, t); return <Element key={i} e={e} t={t} ox={a.x + m.dx} oy={a.y + m.dy} />; }
    return <Element key={i} e={e} t={t} ox={e.st ? sx[e.st].x : 0} oy={e.st ? sx[e.st].y ?? 0 : 0} />;
  });
  const cast = b.cast.map((a, i) => ({a, i})).filter(({a}) => (a.depth ?? 1) === 1 && !a.top);
  const top = b.cast.map((a, i) => ({a, i})).filter(({a}) => a.top);
  const fg = b.cast.map((a, i) => ({a, i})).filter(({a}) => (a.depth ?? 1) !== 1 && !a.top);
  return (
    <>
      <Layer>
        <FinalDefs />
        <defs><filter id="wd-sil"><feFlood floodColor="#20202a" /><feComposite in2="SourceAlpha" operator="in" /><feGaussianBlur stdDeviation="4" /></filter></defs>
        {near.map((s) => <StationBack key={s.id} s={s} t={t} />)}
        {els(false)}
        {cast.map(({a, i}) => <ActorView key={i} a={a} t={t} i={i} />)}
        {near.map((s) => <StationFront key={s.id} s={s} t={t} />)}
        {els(true)}
        {top.map(({a, i}) => <ActorView key={i} a={a} t={t} i={i} />)}
      </Layer>
      {fg.length > 0 && <Layer depth={1.25}>{fg.map(({a, i}) => <ActorView key={i} a={a} t={t} i={i} />)}</Layer>}
    </>
  );
};

/** Block D: the final picture. Same animatic.json (same shots, same timing), final look, lip-sync from the voice, no label. */
export const Final: React.FC<{data: AnimaticData; lips: Lips | null}> = ({data, lips}) => (
  <FinalLook.Provider value={true}>
    <LipsCtx.Provider value={{lips, offset: data.audio_offset ?? 0, fin: true}}>
      <Finish6.Provider value={data.video.startsWith('006')}><Finish7.Provider value={data.video.startsWith('007')}><Animatic data={data} label={false} /></Finish7.Provider></Finish6.Provider>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 62%, rgba(10,8,20,0.22) 100%)', pointerEvents: 'none'}} />
    </LipsCtx.Provider>
  </FinalLook.Provider>
);

export const Animatic: React.FC<{data: AnimaticData; label?: boolean}> = ({data, label = true}) => {
  const f = useCurrentFrame();
  const t = f / data.fps;
  const shots: Shot[] = useMemo(() => data.shots.map((s) => ({id: s.id, from: s.from, trans: s.trans, cam: (tt: number) => camOf(s, tt)})), [data]);
  const blocks = useMemo(() => Object.fromEntries(data.blocks.map((b) => [b.id, b])), [data]);
  const {cam, offset, blur, index} = edit(shots, t);
  const sd = data.shots[index];
  const b = blocks[sd.block];
  const mm = Math.floor(t / 60), ss = (t % 60).toFixed(1).padStart(4, '0');
  return (
    <AbsoluteFill style={{background: '#111'}}>
      <Sequence from={Math.round((data.audio_offset ?? 0) * data.fps)}><Audio src={staticFile(data.audio)} /></Sequence>
      {(data.clips ?? []).map((c, i) => <Sequence key={i} from={Math.round(c.at * data.fps)}><Audio src={staticFile(c.file)} /></Sequence>)}
      {(data.sfx ?? []).map((c, i) => <Sequence key={`s${i}`} from={Math.round(c.at * data.fps)} durationInFrames={Math.round((c.len ?? 3) * data.fps)}><Audio src={staticFile(c.file)} volume={(q) => c.vol * Math.min(1, ((c.len ?? 3) * data.fps - q) / 5)} /></Sequence>)}
      <Camera cam={cam} offset={offset} blur={blur}>
        <CharacterLook.Provider value={data.look ?? 'sticker'}>{b && <BlockWorld b={b} t={t} cam={cam} />}</CharacterLook.Provider>
      </Camera>
      {(data.overlays ?? []).length > 0 && <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <FinalDefs />
        {(data.overlays ?? []).map((e, i) => <Element key={i} e={e} t={t} ox={0} />)}
      </svg>}
      {label && <div style={{position: 'absolute', left: 24, bottom: 18, fontFamily: 'Inter, sans-serif', fontSize: 26, color: '#fff', background: 'rgba(0,0,0,0.45)', padding: '4px 12px', borderRadius: 8}}>
        {sd.id} · {sd.block} · {mm}:{ss}
      </div>}
    </AbsoluteFill>
  );
};
