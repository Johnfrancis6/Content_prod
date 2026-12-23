// Block C (v3): the full-length animatic of a video, driven by videos/<id>/05_production/animatic.json
// (built by system/v3/make_shots.py from direction.json and the real voice timing in 04_audio/blocks.json).
// Each block is one acted world (stations side by side, characters, elements on the voice timeline); the shots
// only move the camera over it (docs/v3/channel/animation.md). Rendered at 540p for review (--scale 0.5).
import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Camera, Cam, Layer, Shot, edit, move, push, shake} from '../camera/camera';
import {Character} from '../characters/Character';
import {byId, extra} from '../characters/cast';
import {anon} from '../characters/plain';
import {BrandId, company} from '../characters/company';
import {Lips, blink, breath, lipsAt, perform, talk, walkPath} from '../characters/anim';
import {ExprName, PoseName, PropName, View} from '../characters/types';
import {Fx} from '../characters/symbols';
import {El, Element, FinalDefs, FinalLook, Station, StationBack, StationFront} from './kit';

export type Actor = {
  badge?: boolean; // D-119
  char: string; var?: string; seed?: number; dim?: boolean; // char 'anon' (D-117, from 006) or 'extra' (003–005)
  x: number; y: number; s?: number; view?: View; flip?: boolean;
  expr?: [number, ExprName][]; beats?: {t: number; pose: PoseName; hold?: number}[]; rest?: PoseName;
  talk?: [number, number][]; says?: [number, number][]; clip?: {at: number; lips?: Lips}; fx?: Fx[]; walk?: {t0: number; steps: number}; sil?: boolean; turn?: number; look?: number;
  prop?: PropName | null; at?: number; until?: number; depth?: number; views?: [number, View][];
};
export type BlockData = {id: string; from: number; to: number; stations: Station[]; cast: Actor[]; els: El[]};
export type ShotData = {id: string; block: string; from: number; to: number; cam: Cam; pan?: Cam | null; push?: number; shake?: number | null; trans?: 'cut' | 'whip'; size?: string; note?: string};
export type AnimaticData = {video: string; fps: number; duration: number; audio: string; audio_offset?: number; clips?: {file: string; at: number}[]; blocks: BlockData[]; shots: ShotData[]; overlays?: El[]};

const stepAt = <T,>(t: number, k: [number, T][] | undefined, d: T): T => { let v = d; for (const [a, x] of k ?? []) if (t >= a) v = x; return v; };

export const camOf = (s: ShotData, t: number): Cam => {
  let c = s.cam;
  if (s.pan) c = move(s.cam, s.pan, t, s.from + 0.15, Math.max(s.from + 0.6, s.to - 0.35));
  if (s.push) c = push(c, t, s.from, s.to, s.push);
  if (s.shake != null) c = shake(c, t, s.shake, 10);
  return c;
};

/** Block D: the final voice's mouth data (lipsync.py on voice.wav) and where the voice starts on the timeline. */
const LipsCtx = React.createContext<{lips: Lips | null; offset: number; fin: boolean}>({lips: null, offset: 0, fin: false});

const ActorView: React.FC<{a: Actor; t: number; i: number}> = ({a, t, i}) => {
  const L = React.useContext(LipsCtx);
  if ((a.at !== undefined && t < a.at) || (a.until !== undefined && t > a.until)) return null;
  const def = a.char.startsWith('company:') ? company(a.char.slice(8) as BrandId) : a.char === 'anon' ? anon(a.seed ?? i + 1, {dim: a.dim}) : a.char === 'extra' ? extra(a.seed ?? i + 1) : byId(a.char, a.var);
  const s = a.s ?? 1;
  const w = a.walk ? walkPath(t, a.walk.t0, a.walk.steps) : null;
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
  const dir = a.flip ? -1 : 1;
  const x = a.x + (w ? dir * w.adv * s : 0);
  const body = (
    <Character def={def} badge={a.badge} x={x} y={a.y} scale={s} flip={a.flip} view={view} turn={a.turn ?? 0} look={a.look ?? 0}
      pose={walking ? {...w!.arms, lean: w!.lean} : pf.pose} tilt={(w?.tilt ?? 0) + pf.tilt} headDy={(w?.headDy ?? 0) + pf.headDy}
      bodyDy={w ? w.bodyDy + (walking ? 0 : breath(t, i)) : breath(t, i)} feet={w?.feet} narrow={w?.narrow}
      expr={stepAt(t, a.expr, (def.default_expr ?? 'neutral') as ExprName)} talk={mouth} lip={lip} blink={blink(t, i + 2)} prop={a.prop}
      fx={a.fx?.map((f) => ({...f, t: t - f.t}))} />
  );
  const shadow = L.fin && !a.sil ? <ellipse cx={x} cy={a.y + 4 * s} rx={92 * s} ry={16 * s} fill="#14121c" opacity={0.16} /> : null;
  return a.sil ? <g filter="url(#wd-sil)">{body}</g> : <>{shadow}{body}</>;
};

export const BlockWorld: React.FC<{b: BlockData; t: number; cam: Cam}> = ({b, t, cam}) => {
  // draw only the stations near the camera (each is 1920 px wide)
  const half = 960 / cam.zoom + 400;
  const near = b.stations.filter((s) => s.x + 1920 > cam.x - half && s.x < cam.x + half);
  const ids = new Set(near.map((s) => s.id));
  const sx = Object.fromEntries(b.stations.map((s) => [s.id, s]));
  const els = (front: boolean) => b.els.filter((e) => !!e.front === front && (!e.st || ids.has(e.st))).map((e, i) => <Element key={i} e={e} t={t} ox={e.st ? sx[e.st].x : 0} oy={e.st ? sx[e.st].y ?? 0 : 0} />);
  const cast = b.cast.map((a, i) => ({a, i})).filter(({a}) => (a.depth ?? 1) === 1);
  const fg = b.cast.map((a, i) => ({a, i})).filter(({a}) => (a.depth ?? 1) !== 1);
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
      </Layer>
      {fg.length > 0 && <Layer depth={1.25}>{fg.map(({a, i}) => <ActorView key={i} a={a} t={t} i={i} />)}</Layer>}
    </>
  );
};

/** Block D: the final picture. Same animatic.json (same shots, same timing), final look, lip-sync from the voice, no label. */
export const Final: React.FC<{data: AnimaticData; lips: Lips | null}> = ({data, lips}) => (
  <FinalLook.Provider value={true}>
    <LipsCtx.Provider value={{lips, offset: data.audio_offset ?? 0, fin: true}}>
      <Animatic data={data} label={false} />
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
      <Camera cam={cam} offset={offset} blur={blur}>
        {b && <BlockWorld b={b} t={t} cam={cam} />}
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
