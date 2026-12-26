// Shorts drawn from 008 (D-139): the same scenes and voice, re-edited for 1080 x 1920. A Short is a list of pieces of the film; its camera is its own.
// Layout: title at the top, captions in the lower middle, nothing in the bottom 380 px nor the right 130 px (YouTube's own buttons and title).
import React from 'react';
import {AbsoluteFill, Composition, Img, staticFile, useCurrentFrame} from 'remotion';
import {Cam, Camera, camKeys} from '../camera/camera';
import {CharacterLook} from '../characters/look';
import {LIVE, toOld} from './clock';
import {SCENES} from './scenes';
import {cam, clamp} from './lib';
import words from '../../../../videos/008-tesla-spacex/04_audio/words.json';
import defs from './shorts.json';

type Def = {id: string; title: string[]; accent: number; call: number; pieces: [number, number][]; cams: [number, number, number, number, number?][]};
export const SHORTS = defs as unknown as Def[];
const K = '#141414';
const len = (d: Def) => d.pieces.reduce((a, [x, y]) => a + y - x, 0);
/** Short second -> film second, and the piece number. */
const film = (d: Def, s: number): [number, number] => { let a = 0; for (let i = 0; i < d.pieces.length; i++) { const [x, y] = d.pieces[i]; if (s < a + y - x || i === d.pieces.length - 1) return [Math.min(x + s - a, y - 0.001), i]; a += y - x; } return [0, 0]; };
const bk = (t: number, a: number, b: number) => { const x = clamp((t - a) / (b - a)) - 1; return x * x * (2.5 * x + 1.5) + 1; };
const ss = (t: number, a: number, b: number) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
type Wd = [string, number, number];
/** Captions: groups of at most 3 words, cut at punctuation; the spoken word is yellow. */
const groups = (() => { const out: Wd[][] = []; Object.values(words as unknown as Record<string, Wd[]>).forEach((l) => { let g: Wd[] = []; l.forEach((w, i) => { g.push(w); if (g.length === 3 || g.map((x) => x[0]).join(' ').length > 15 || /[.,:?!]$/.test(w[0]) || i === l.length - 1) { out.push(g); g = []; } }); }); return out; })();
const Caption: React.FC<{T: number; lo: number; hi: number}> = ({T, lo, hi}) => { const i = groups.findIndex((g, k) => T >= g[0][1] - 0.05 && T < Math.min(g[g.length - 1][2] + 0.35, groups[k + 1]?.[0][1] - 0.05 || 1e9)); if (i < 0) return null; const g = groups[i].filter((w) => w[1] >= lo - 0.05 && w[2] <= hi + 0.1); if (!g.length) return null;
  const p = 0.86 + 0.14 * bk(T, g[0][1] - 0.05, g[0][1] + 0.12);
  return <div style={{position: 'absolute', left: 60, width: 900, top: 1290, textAlign: 'center', fontSize: 88, lineHeight: 1.08, color: '#fff', WebkitTextStroke: `18px ${K}`, paintOrder: 'stroke fill', transform: `scale(${p})`}}>{g.map((w, k) => <span key={k} style={{color: T >= w[1] - 0.03 && T < (g[k + 1]?.[1] ?? 1e9) - 0.03 ? '#ffd83d' : '#fff'}}>{w[0].replace(/[.,:]$/, '')}{k < g.length - 1 ? ' ' : ''}</span>)}</div>; };
/** Call: the channel's picture and the button, 2.8 s, no words (Franco, D-139). */
const Call: React.FC<{t: number}> = ({t}) => { if (t < 0 || t > 2.8) return null; const k = bk(t, 0, 0.35) * (1 - ss(t, 2.5, 2.8)), on = t > 1.3, p = t > 1.2 && t < 1.42 ? 0.92 : 1;
  return <div style={{position: 'absolute', left: 60, width: 900, top: 230, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, transform: `scale(${k})`}}>
    <Img src={staticFile('v3/008-tesla-spacex/profile.png')} style={{width: 190, height: 190, boxSizing: 'border-box', borderRadius: '50%', border: `8px solid ${K}`, background: '#fff'}} />
    <div style={{width: 470, height: 124, boxSizing: 'border-box', border: `8px solid ${K}`, borderRadius: 36, fontSize: on ? 52 : 58, color: '#fff', background: on ? '#5b5f66' : '#e5232b', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`}}>{on ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div></div>; };
const Short: React.FC<{d: Def; s: number}> = ({d, s}) => {
  const [T, i] = film(d, s), sc = SCENES.reduce((k, x) => (T >= x.from - 1e-6 ? x : k), SCENES[0]), D = sc.draw; LIVE.T = T;
  // a camera key [short second, x, y, zoom, cut?]: cut = 1 starts a new shot
  const c = d.cams, n = c.reduce((k, q, j) => (q[4] && q[0] <= s + 1e-6 ? j : k), 0), e = c.findIndex((q, j) => j > n && q[4]), ks = c.slice(n, e < 0 ? undefined : e).map((q) => [q[0], cam(q[1], q[2], q[3])] as [number, Cam]);
  const T0 = 1 - 0.12 * ss(s, 0, 0.25);
  return <AbsoluteFill style={{background: sc.bg ?? '#111', overflow: 'hidden', fontFamily: 'Inter, sans-serif', fontWeight: 800}}>
    <style>{'.sv svg{overflow:visible}'}</style>
    <div className="sv" style={{position: 'absolute', left: -420, top: 420, width: 1920, height: 1080}}><CharacterLook.Provider value="sticker3"><Camera cam={camKeys(s, ks)}><D t={toOld(T)} T={T} /></Camera></CharacterLook.Provider></div>
    <AbsoluteFill style={{background: 'linear-gradient(rgba(10,8,30,.55) 0, rgba(10,8,30,0) 520px, rgba(10,8,30,0) 1150px, rgba(10,8,30,.5) 1920px)'}} />
    <div style={{position: 'absolute', left: 60, width: 960, top: 200, textAlign: 'center', fontSize: 104, lineHeight: 1.02, letterSpacing: -2, transform: `scale(${(T0 + 0.12) * (1 - ss(s, d.call - 0.3, d.call - 0.05))})`}}>{s < d.call - 0.05 && d.title.map((l, k) => <div key={k} style={{color: k === d.accent ? '#ffd83d' : '#fff', WebkitTextStroke: `20px ${K}`, paintOrder: 'stroke fill'}}>{l}</div>)}</div>
    <Caption T={T} lo={d.pieces[i][0]} hi={d.pieces[i][1]} /><Call t={s - d.call} />
  </AbsoluteFill>;
};
const One: React.FC<{id: string; at?: number[]}> = ({id, at}) => { const f = useCurrentFrame(), d = SHORTS.find((x) => x.id === id)!; return <Short d={d} s={at ? at[f] ?? 0 : f / 30} />; };
export const shorts = SHORTS.map((d) => <Composition key={d.id} id={d.id} component={One as any} fps={30} width={1080} height={1920} durationInFrames={Math.round(len(d) * 30)} defaultProps={{id: d.id}} calculateMetadata={({props}) => ((props as any).at ? {durationInFrames: (props as any).at.length} : {})} />);
