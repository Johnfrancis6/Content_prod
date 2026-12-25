// Style review, step 1 (movement): the suitcase passage of 006 (9:11.5 to 9:19.1) in three versions.
// A = as in the final. B = calm bodies, one continuous camera; the suitcase still slides alone. C = B + the suitcase is really carried.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import raw from '../../../../videos/006-openai/05_production/animatic.json';
import {Camera, Layer} from '../camera/camera';
import {blink, breath, clamp, keys, lerp, mixPose, seg, walkPath} from '../characters/anim';
import {armReach, cariOf} from '../characters/caricature';
import {byId} from '../characters/cast';
import {Character} from '../characters/Character';
import {company} from '../characters/company';
import {CharacterLook} from '../characters/look';
import {reachTo, toLocal} from '../characters/plain';
import {ArmPose, Pose} from '../characters/types';
import {AnimaticData, BlockData, Final, ShotData, camOf} from '../v3/Animatic';
import {Element, FinalDefs, FinalLook} from '../v3/kit';
import {Finish6} from '../v3/fin006';

export const D006 = raw as unknown as AnimaticData;
const BLOCK = 'B10.02', T0 = 551.495, T1 = 559.111;
const GROUND = 985;

const calm = (b: BlockData, carried: boolean): BlockData => ({
  ...b,
  cast: b.cast.filter((_, i) => !carried || i > 1).map((a, i) => (!carried && i < 2 ? {...a, mv: undefined, beats: undefined, reach: undefined} : a)),
  els: b.els.filter((e) => !(carried && e.t === 'suitcase' && e.st === 'f')).map((e) => (e.t === 'day' ? {...e, y: 305} : e)),
});
const C0 = {x: 520, y: 600, zoom: 1.3}, C1 = {x: 1080, y: 585, zoom: 1.28};
const camShots: ShotData[] = [
  {id: '189', block: BLOCK, from: T0, to: 554, cam: C0, push: 0.05},
  {id: '190a', block: BLOCK, from: 554, to: 557.2, cam: {...C0, zoom: C0.zoom * 1.05}, pan: C1, pan_t: [0, 3.2]},
  {id: '190b', block: BLOCK, from: 557.2, to: T1, cam: C1, push: 0.05},
];
const LABEL = D006.overlays!.find((o) => o.text === 'announced September 2025')!;
const variant = (carried: boolean): AnimaticData => ({
  ...D006,
  overlays: carried ? D006.overlays!.filter((o) => o !== LABEL) : D006.overlays,
  blocks: D006.blocks.map((b) => (b.id === BLOCK ? calm(b, carried) : b)),
  shots: [...D006.shots.filter((s) => s.from < T0 - 0.01), ...camShots, ...D006.shots.filter((s) => s.from >= T1 - 0.01)],
});
const DB = variant(false), DC = variant(true);

// ---- C: who carries what (world px) ----
const N = {x: 520, s: 1.05, t0: 554, steps: 7, rate: 2.4}; // Nvidia's walk; it arrives at 556.92 s
const A = {x: 1430, s: 1};
const GRAB = 557.55, LET = 557.85; // "…to OpenAI"
const HANDLE = 34; // handle height above the case
const CASE = {w: 260, h: 160};
const nvidia = company('nvidia'), altman = byId('sam-altman');

const Carried: React.FC<{t: number}> = ({t}) => {
  const w = walkPath(t, N.t0, N.steps, {rate: N.rate});
  const nx = N.x + w.adv * N.s, end = N.x + N.steps * 80 * N.s;
  const step = w.walking ? Math.sin(2 * Math.PI * N.rate * (t - N.t0)) : 0; // the load answers each step
  const offer = seg(t, 556.95, 557.4);
  // the handle: at the carrier's side, then held out, then down with its weight in Altman's hand
  const hx0 = nx + 44, hy0 = 792 + w.bodyDy * N.s + 2 * step;
  const hx1 = end + 122, hy1 = 772;
  const fall = clamp((t - LET) / 0.2), drop = fall * fall, down = GROUND - 5 - CASE.h - HANDLE;
  const bounce = t > LET + 0.2 ? -7 * Math.sin(Math.PI * clamp((t - LET - 0.2) / 0.14)) : 0;
  const hx = lerp(hx0, hx1, offer), hy = lerp(lerp(hy0, hy1, offer), down, drop) + bounce;
  const swing = w.walking ? 2.5 * Math.sin(2 * Math.PI * (N.rate / 2) * (t - N.t0)) : -1.5 * Math.sin(12 * (t - 556.92)) * Math.exp(-4 * Math.max(0, t - 556.92)) * (t > 556.92 ? 1 : 0);

  // Nvidia: near arm on the handle until LET
  const nBody = w.bodyDy + (w.walking ? 0 : breath(t, 0));
  const [lx, ly] = toLocal(hx, hy, {x: nx, y: GROUND, s: N.s});
  const hold = reachTo(lx, ly - nBody, {profile: true, hand: 'fist'});
  const free = seg(t, LET, LET + 0.45);
  const nPose: Pose = {...mixPose({...w.arms, R: hold}, {...w.arms}, free), lean: w.lean - (w.walking ? 5 : 3 * (1 - free))};

  // Altman: his hand comes to the handle, takes the weight
  const cari = cariOf(altman), s = A.s * cari.figure;
  const [ax, ay] = toLocal(hx, hy, {x: A.x, y: GROUND, s});
  let arm: ArmPose = reachTo(402 - ax, ay, {hand: 'fist'});
  for (let n = 0; n < 6; n++) { const q = armReach(arm.a); arm = reachTo(252 + (402 - ax - 252) / q, 302 + (ay - 302) / q, {hand: 'fist'}); }
  const u = seg(t, GRAB - 0.4, GRAB);
  const base = mixPose('idle', 'idle', 0);
  const aPose: Pose = {...mixPose(base, {...base, L: arm}, u), lean: -2 * u - 4 * drop};
  const e = {t: 'suitcase', x: 0, y: 0, at: T0, anim: 'none', text: '$', size: 80, fill: '#76b900', ...CASE} as any;
  const eye = keys(t, [[554, -0.7], [554.2, -1], [557.3, -1], [558.6, -0.8]]);
  return (
    <Layer>
      <ellipse cx={nx} cy={GROUND + 4} rx={92} ry={16} fill="#14121c" opacity={0.16} />
      <ellipse cx={A.x} cy={GROUND + 4} rx={92} ry={16} fill="#14121c" opacity={0.16} />
      <Character def={altman} x={A.x} y={GROUND} scale={A.s} turn={-0.6} look={eye} pose={aPose} bodyDy={breath(t, 1) + 5 * drop * (1 - 0.4 * seg(t, LET + 0.2, LET + 0.7))}
        expr={t > LET + 0.25 ? 'greedy' : 'happy'} blink={blink(t, 3)} prop={null} tilt={-3 * drop} />
      <Character def={nvidia} x={nx} y={GROUND} scale={N.s} view="profile" pose={nPose} feet={w.feet} narrow={w.narrow} bodyDy={nBody}
        headDy={w.headDy} tilt={w.tilt} prop={null} />
      <g transform={`rotate(${swing} ${hx} ${hy})`}><Element e={e} t={t} ox={hx} oy={hy + HANDLE + CASE.h} /></g>
    </Layer>
  );
};

export const Step1A: React.FC = () => <Final data={D006} lips={null} />;
export const Step1B: React.FC = () => <Final data={DB} lips={null} />;
export const Step1C: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const shot = camShots.find((s) => t >= s.from && t < s.to) ?? camShots[2];
  return (
    <AbsoluteFill>
      <Final data={DC} lips={null} />
      <FinalLook.Provider value={true}><Finish6.Provider value={true}><CharacterLook.Provider value="sticker3">
        <Camera cam={camOf(shot, t)}><FinalDefs /><Carried t={t} /></Camera>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0}}><Element e={{...LABEL, x: 690}} t={t} ox={0} /></svg>
      </CharacterLook.Provider></Finish6.Provider></FinalLook.Provider>
    </AbsoluteFill>
  );
};
