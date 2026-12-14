// Session 15 (D-90, D-92): the v3 camera. A scene is acted once in "world" px (1080p units, any size);
// shots only move the camera over it: framing presets, eased push-in / pan, shake, cut or whip pan.
// Characters inside a <Layer> get the zoom automatically (constant line weight, CameraZoom context).
import React, {createContext, useContext} from 'react';
import {CameraZoom} from '../characters/Character';

export type Cam = {x: number; y: number; zoom: number}; // world point at the frame centre; zoom 1 = 1920 px of world across
export const W = 1920, H = 1080;

// ---------- shot sizes (the grammar of docs/v3/channel/animation.md) ----------
// Framing of a character standing at feet (x, y) with scale s (1 = 600 px tall):
//   wide: whole body + set · medium: waist up · close: head and shoulders · insert: one object / figure.
export const SIZE = {wide: 1, medium: 1.6, close: 2.6, insert: 3.4} as const;
export type ShotSize = keyof typeof SIZE;
/** Camera that frames a character: size, feet (x, y), scale; dx shifts the frame sideways (room to look into). */
export const frame = (size: ShotSize, x: number, y: number, s = 1, dx = 0): Cam => {
  const z = SIZE[size];
  const cy = size === 'wide' ? y - 250 * s : size === 'medium' ? y - 330 * s : y - 372 * s; // close: on the head
  return {x: x + dx, y: cy, zoom: z};
};
/** Two characters in one frame (two-shot): centre between them, zoom so both fit with margins. */
export const twoShot = (x1: number, x2: number, y: number, s = 1, tight = 1): Cam => {
  const span = Math.abs(x2 - x1) + 420 * s;
  const zoom = Math.max(1, Math.min(2, (W / span) * tight));
  return {x: (x1 + x2) / 2, y: y - (zoom > 1.4 ? 330 : 260) * s, zoom};
};

// ---------- moves ----------
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (u: number) => { const v = clamp(u); return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
const easeOut = (u: number) => 1 - Math.pow(1 - clamp(u), 3);
const mix = (a: Cam, b: Cam, k: number): Cam => ({x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, zoom: a.zoom * Math.pow(b.zoom / a.zoom, k)});
/** Push-in: zoom grows by `amount` (0.08 = +8 %) over [t0, t1], eased, toward the same centre. */
export const push = (c: Cam, t: number, t0: number, t1: number, amount = 0.1): Cam => ({...c, zoom: c.zoom * (1 + amount * ease((t - t0) / (t1 - t0)))});
/** Pan / move from one camera to another over [t0, t1] (eased in and out; stop ≥ 0.3 s before the cut). */
export const move = (a: Cam, b: Cam, t: number, t0: number, t1: number): Cam => mix(a, b, ease((t - t0) / (t1 - t0)));
/** Keyframed camera: [[t, cam], …]. */
export const camKeys = (t: number, k: [number, Cam][]): Cam => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t <= k[i][0]) return move(k[i - 1][1], k[i][1], t, k[i - 1][0], k[i][0]);
  return k[k.length - 1][1];
};
/** Shake on an impact at t0 (screen px, decays over dur). Use rarely. */
export const shake = (c: Cam, t: number, t0: number, amp = 10, dur = 0.35): Cam => {
  if (t < t0 || t > t0 + dur) return c;
  const d = 1 - (t - t0) / dur;
  return {...c, x: c.x + (amp * d * Math.sin((t - t0) * 70)) / c.zoom, y: c.y + (amp * 0.6 * d * Math.cos((t - t0) * 55)) / c.zoom};
};

// ---------- the edit: a list of shots over one acted timeline ----------
export type Shot = {id: string; from: number; size?: ShotSize; cam: (t: number) => Cam; trans?: 'cut' | 'whip'; note?: string};
export const WHIP = 0.3; // seconds, centred on the cut
/** Current shot, its camera and the whip offset (screen px) and blur at time t. Shots sorted by `from`. */
export const edit = (shots: Shot[], t: number) => {
  let i = 0;
  while (i + 1 < shots.length && t >= shots[i + 1].from) i++;
  const shot = shots[i];
  let offset = 0, blur = 0;
  const next = shots[i + 1];
  if (next?.trans === 'whip' && t > next.from - WHIP / 2) { const k = ease((t - (next.from - WHIP / 2)) / (WHIP / 2)); offset = -k * W * 0.9; blur = 60 * k; }
  if (shot.trans === 'whip' && t < shot.from + WHIP / 2) { const k = easeOut((t - shot.from) / (WHIP / 2)); offset = (1 - k) * W * 0.9; blur = 60 * (1 - k); }
  return {shot, index: i, cam: shot.cam(t), offset, blur};
};
/** Shot lengths and warnings against the timing defaults (2.5–6 s; a scene may break them on purpose). */
export const checkShots = (shots: Shot[], end: number) => shots.map((s, i) => {
  const d = (shots[i + 1]?.from ?? end) - s.from;
  return {id: s.id, dur: +d.toFixed(2), warn: d < 1 ? 'shorter than 1 s' : d > 7 ? 'longer than 7 s' : ''};
});

// ---------- rendering ----------
type CamState = {cam: Cam; offset: number};
const Ctx = createContext<CamState>({cam: {x: W / 2, y: H / 2, zoom: 1}, offset: 0});
/** The camera: put <Layer>s inside. `blur` (px) is the whip pan's horizontal motion blur. */
export const Camera: React.FC<{cam: Cam; offset?: number; blur?: number; children: React.ReactNode}> = ({cam, offset = 0, blur = 0, children}) => (
  <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>
    <defs><filter id="wd-whip" x="-10%" y="0" width="120%" height="100%"><feGaussianBlur stdDeviation={`${blur} 0`} /></filter></defs>
    <g filter={blur > 0.5 ? 'url(#wd-whip)' : undefined}>
      <Ctx.Provider value={{cam, offset}}>{children}</Ctx.Provider>
    </g>
  </svg>
);
/** A depth layer: depth 1 = the acting plane; < 1 = far (moves and zooms less: parallax); > 1 = foreground. */
export const Layer: React.FC<{depth?: number; children: React.ReactNode}> = ({depth = 1, children}) => {
  const {cam, offset} = useContext(Ctx);
  const z = 1 + (cam.zoom - 1) * depth;
  const x = W / 2 + (cam.x - W / 2) * depth, y = H / 2 + (cam.y - H / 2) * depth;
  return (
    <g transform={`translate(${W / 2 + offset * depth} ${H / 2}) scale(${z}) translate(${-x} ${-y})`}>
      <CameraZoom.Provider value={z}>{children}</CameraZoom.Provider>
    </g>
  );
};
/** Character time: smooth (30 i/s) or "on twos" (15 i/s, cut-out feel). The camera always stays smooth. */
export const actTime = (frame: number, fps: number, onTwos: boolean) => (onTwos ? Math.floor(frame / 2) * 2 : frame) / fps;
