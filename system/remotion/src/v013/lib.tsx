// 013: how a scene is written. A part = one place and what happens in it; its cams = shots, each a list of [second, x, y, zoom] eased one after the other.
import React from 'react';
import {Layer} from '../camera/camera';
import {Ev, Scene} from '../v008/lib';
import {s0} from './clock';
export * from '../v008/lib';
export {w, s0, s1} from './clock'; // this video's words win over 008's
export {Layer};
export {Person, Crowd, kick, no} from './act'; // this film's people react (D-148)
export type K = [number, number, number, number];
export type Part = {from: number; draw: React.FC<{t: number}>; cams: K[][]; note: string; ev?: Ev[]; hold?: boolean};
/** Cut just before a line. */
export const cut = (line: string, d = 0.3) => Math.max(0, s0(line) - d);
export const mk = (id: string, title: string, bg: string, parts: Part[]): Scene => ({
  id, title, bg, from: parts[0].from, ev: parts.flatMap((p) => p.ev ?? []),
  shots: parts.flatMap((p) => p.cams.map((c, i) => ({from: i ? c[0][0] : p.from, note: p.note, hold: p.hold, keys: c.map(([t, x, y, zoom], k) => [i === 0 && k === 0 ? p.from : t, {x, y, zoom}] as [number, {x: number; y: number; zoom: number}])}))),
  draw: ({t}) => { const p = parts.reduce((a, b) => (t >= b.from - 1e-6 ? b : a), parts[0]), D = p.draw; return <D t={t} />; },
});
export const Back: React.FC<{children: React.ReactNode; d?: number}> = ({children, d = 0.92}) => <Layer depth={d}>{children}</Layer>;
export {Lit, Grad, Fore, Cone, Lamp, Tiles, Floor, Pane, Dark, City, SHD} from '../v011/sets'; // light and room helpers of 011 (D-144)
export {G, pop, Sh, Plate, Note, STEEL, STEEL2, CREAM, GOLD, RED} from '../v011/props';
