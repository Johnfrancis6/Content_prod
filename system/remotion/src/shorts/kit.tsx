// Shared parts of the vertical Shorts: camera, safe area, captions, big figures, hand contact.
import React from 'react';
import {CameraZoom, Character, CharacterProps} from '../characters/Character';
import {clamp, ease} from '../characters/anim';
import {resolvePose} from '../characters/library';
import {company, BrandId} from '../characters/company';
import {reachTo, toLocal} from '../characters/plain';
import {INK} from '../characters/style';
import {FR, tr} from './lang';
import {ArmPose, HandKind, Pose} from '../characters/types';

export const VW = 1080, VH = 1920;
/** Strictest of the published third-party figures (Socialync, Revid; read 2026-12-23, no official page found). */
export const SAFE = {x: 48, y: 288, w: 840, h: 960};
export const CX = SAFE.x + SAFE.w / 2; // 468: centre of what stays visible
const CY = SAFE.y + SAFE.h / 2;
export const FONT = 'Shantell Sans';

// ---------- camera: world px = screen px at zoom 1; the camera aims at the centre of the safe area ----------
export type VCam = {x: number; y: number; zoom: number};
export const HOME: VCam = {x: CX, y: CY, zoom: 1};
export const vpush = (c: VCam, t: number, a: number, b: number, amount = 0.06): VCam => ({...c, zoom: c.zoom * (1 + amount * ease((t - a) / (b - a)))});
export const vshake = (c: VCam, t: number, t0: number, amp = 12): VCam => {
  if (t < t0 || t > t0 + 0.35) return c;
  const d = 1 - (t - t0) / 0.35;
  return {...c, x: c.x + amp * d * Math.sin((t - t0) * 70), y: c.y + amp * 0.6 * d * Math.cos((t - t0) * 55)};
};
export const VCamera: React.FC<{cam: VCam; offset?: number; children: React.ReactNode}> = ({cam, offset = 0, children}) => (
  <g transform={`translate(${CX + offset} ${CY}) scale(${cam.zoom}) translate(${-cam.x} ${-cam.y})`}>
    <CameraZoom.Provider value={cam.zoom}>{children}</CameraZoom.Provider>
  </g>
);

// ---------- hands on objects ----------
export type Place = {x: number; y: number; s: number; flip?: boolean};
/** Profile: the near hand on a world point. */
export const near = (c: Place, wx: number, wy: number, hand: HandKind = 'fist'): ArmPose => reachTo(...toLocal(wx, wy, c), {profile: true, over: true, hand});
/** Front view: right-side or left-side hand (as drawn) on a world point. */
export const frontR = (c: Place, wx: number, wy: number, hand: HandKind = 'fist'): ArmPose => reachTo(...toLocal(wx, wy, c), {over: true, hand});
export const frontL = (c: Place, wx: number, wy: number, hand: HandKind = 'fist'): ArmPose => { const [lx, ly] = toLocal(wx, wy, c); return reachTo(402 - lx, ly, {over: true, hand}); };
export const withR = (R: ArmPose, lean = 0): Pose => ({...resolvePose('idle'), R, lean});
/** Company character with exact hand reach (look sticker2: same drawing for a logo head, no arm stretch). */
export const Co: React.FC<{id: BrandId} & Omit<CharacterProps, 'def'>> = ({id, ...p}) => <Character def={company(id)} drawStyle="sticker2" {...p} />;

// ---------- text ----------
const outline = (w: number): React.CSSProperties => ({paintOrder: 'stroke', stroke: INK, strokeWidth: w, strokeLinejoin: 'round'});
export const popK = (u: number) => (u < 0 ? 0 : u < 0.15 ? (u / 0.15) * 1.12 : u < 0.27 ? 1.12 - ((u - 0.15) / 0.12) * 0.12 : 1);
/** Key figure at the top of the safe area; `sub` = the attribution or the unit. */
export const Figure: React.FC<{t: number; at: number; big: string; sub?: string; color?: string; size?: number; y?: number}> = ({t, at, big, sub, color = '#ffd23f', size = 128, y = 400}) => {
  const k = popK(t - at);
  if (!k) return null;
  const b = tr(big), u = sub && tr(sub), fit = (z: number, n: number, w: number) => (FR ? Math.min(z, 850 / (w * n)) : z);
  return (
    <g transform={`translate(${CX} ${y}) scale(${k})`} textAnchor="middle" style={{fontFamily: FONT, fontWeight: 800}}>
      <text fill={color} style={{fontSize: fit(size, b.length, 0.68), ...outline(22)}}>{b}</text>
      {u && <text y={62} fill="#fff" style={{fontSize: fit(44, u.length, 0.6), ...outline(13)}}>{u}</text>}
    </g>
  );
};
/** g: measured start of each caption group (written by shorts_voice.py); absent while the timing is estimated. */
export type Line = {id: string; start: number; end: number; text: string; g?: number[]; w?: (string | number)[][]; cue?: Record<string, number>};
/** w: measured start of every word. Start of a word (`word` or `word#n`, n-th time it is said), plus d seconds. */
export const onWord = (l: Line, key: string, d = 0) => {
  if (l.cue) { if (!(key in l.cue)) throw new Error(`${l.id}: no French cue for ${key}`); return l.cue[key] + d; }
  const [word, n] = key.split('#'), hits = (l.w ?? []).filter((x) => x[0] === word), h = hits[Number(n ?? 1) - 1];
  if (!h) throw new Error(`${l.id}: word ${key} not in "${l.text}"`);
  return (h[1] as number) + d;
};
/** Arrival with overshoot (0 → 1.12 → 1 in 0.27 s) on time a. */
export const pop = (t: number, a: number) => popK(t - a);
/** Head accent of a speaker: a small dip on the start of each caption group, 0…1. */
export const beats = (t: number, lines: Line[]) => { let b = 0; for (const l of lines) for (const g of l.g ?? []) { const u = t - g; if (u > 0 && u < 0.45) b = Math.max(b, Math.sin((Math.PI * u) / 0.45)); } return b; };
const groups = (l: Line) => {
  const g = l.text.split('|').map((x) => x.trim()), n = g.map((x) => x.length + 4), sum = n.reduce((a, b) => a + b, 0);
  let a = 0;
  const share = n.map((x) => { const v = a / sum; a += x; return v; }); // estimated start of each group, as a share of the line
  return {g, share, start: l.g ?? share.map((s) => l.start + s * (l.end - l.start))};
};
/** Moment inside a line. `k` is a share of the estimated line; with a measured voice it lands at the same place in the words. */
export const inLine = (l: Line, k: number) => {
  const {share, start} = groups(l), s = [...share, 1], m = [...start, l.end];
  let i = 0;
  while (i < share.length - 1 && k >= s[i + 1]) i++;
  return m[i] + ((k - s[i]) / (s[i + 1] - s[i])) * (m[i + 1] - m[i]);
};
/** Captions: one short group at a time, just above the area YouTube covers. */
export const Captions: React.FC<{t: number; lines: Line[]}> = ({t, lines}) => {
  const l = lines.find((x) => t >= x.start && t < x.end + 0.25);
  if (!l) return null;
  const {g, start} = groups(l);
  let i = 0;
  while (i < g.length - 1 && t >= start[i + 1]) i++;
  const k = 0.9 + 0.1 * clamp((t - start[i]) / 0.1);
  return <text transform={`translate(${CX} 1222) scale(${k})`} textAnchor="middle" fill="#fff" style={{fontFamily: FONT, fontWeight: 800, fontSize: Math.min(58, 1340 / g[i].length), ...outline(16)}}>{g[i]}</text>;
};
export const Guide: React.FC = () => (
  <g><rect x={SAFE.x} y={SAFE.y} width={SAFE.w} height={SAFE.h} fill="none" stroke="#00e5ff" strokeWidth={5} strokeDasharray="18 12" />
    <path d={`M0 0H${VW}V${VH}H0Z M${SAFE.x} ${SAFE.y}v${SAFE.h}h${SAFE.w}v${-SAFE.h}Z`} fillRule="evenodd" fill="#000" opacity={0.35} /></g>
);
