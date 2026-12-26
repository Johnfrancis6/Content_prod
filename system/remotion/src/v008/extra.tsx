// 008 animatic v2: what voice v3 added. Everything here is on the film's clock (T).
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Layer} from '../camera/camera';
import {N, W, say} from './clock';
import {Box, Ev, Folder, MUSK, Scene, Screen, Seated, T as Txt, Table, cam, clamp, seg, st} from './lib';
import {Room, cal7Dec} from './sets';
import {Hall} from './sc2';
import {TY} from './sc1';

// ================= hook, last questions (D-134) =================
const q = 'L01.04.03';
const Cash: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`}>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${(i % 2) * 8 - 4} ${-i * 24}) rotate(${i % 2 ? 1 : -1.5})`}><Box x={-88} y={-26} w={176} h={26} f="#8fd08c" sw={6} /><path d="M-18 -26 H18 V0 H-18Z" fill="#fffdf6" {...st(4)} /></g>)}</g>;
const Questions: React.FC<{T: number}> = ({T}) => T < say(q, 'And') - 0.14
  ? <Hall t={T} light={1}><Seated c={MUSK} x={820} y={975} s={1} t={T} seed={1} ex={[[0, 'blase'], [say(q, 'outside'), 'worried']]} lk={[[29.4, 0.1], [29.8, 0.8]]} hands={{R: [940, 830], L: [925, 832]}} /></Hall>
  : <><Layer depth={0.92}><Room cal={cal7Dec} screen={<Screen x={-70} y={190} w={350} h={214} on={0} />} /></Layer><Layer><Table x0={300} x1={1620} y={TY} /><Folder x={700} y={786} /><Cash x={960} y={782} /><Folder x={1220} y={786} f="#7fb2dd" />
      <g transform={`translate(960 600) scale(${seg(T, say(q, 'whose') - 0.15, say(q, 'whose') + 0.15)})`}><Box x={-74} y={-72} w={148} h={96} f="#fffdf6" sw={7} /><Txt x={0} y={0} z={78} f="#d8362f">?</Txt></g></Layer></>;
export const S01b: Scene = {
  id: 'S01', title: 'The questions', from: N(27.15), bg: '#6f87a8',
  shots: [
    {from: N(27.15), keys: [[N(27.15), cam(1290, 420, 1.55)], [N(28.4), cam(1270, 430, 1.6)], [N(29.9), cam(900, 660, 1.5)], [N(30.9), cam(880, 670, 1.7)]], note: 'the lit door, then the man outside it'},
    {from: W(q, 'And') - 0.14, keys: [[W(q, 'And') - 0.14, cam(960, 660, 1.35)], [N(32.95), cam(960, 680, 1.9)]], note: 'the money on the table', hold: true},
  ],
  ev: [[N(27.2), 'soft hit'], [W(q, 'whose'), 'pop']], draw: Questions,
};

// ================= 3D passages (D-136): transparent frames over a sky, 0.25 s cross-fades =================
const DARK: [string, string] = ['#2f3f78', '#2f3f78'];
const pad = (n: number) => String(Math.max(0, n)).padStart(4, '0');
export const Clip3D: React.FC<{T: number; at: number; dir: string; n: number; sky: [string, string]; fps?: number}> = ({T, at, dir, n, sky, fps = 24}) => {
  const u = T - at, len = n / fps; if (u < 0 || u >= len) return null;
  return <AbsoluteFill style={{opacity: Math.min(clamp(u / 0.25), clamp((len - u) / 0.25)), background: `linear-gradient(${sky[0]}, ${sky[1]})`}}><Img src={staticFile(`v3/008-tesla-spacex/${dir}/f${pad(Math.min(n - 1, Math.floor(u * fps)))}.png`)} style={{width: '100%', height: '100%'}} /></AbsoluteFill>;
};
export const Link3D: {over: React.FC<{T: number}>; ev: Ev[]} = {over: ({T}) => <Clip3D T={T} at={6.4} dir="link" n={80} sky={['#a2cbe0', '#c6d6cf']} />, ev: []};
export const Chair3D: {over: React.FC<{T: number}>; ev: Ev[]} = {over: ({T}) => <Clip3D T={T} at={104.12} dir="chair" n={80} sky={['#7b4a2c', '#7b4a2c']} />, ev: []};
export const Vote3D: {over: React.FC<{T: number}>; ev: Ev[]} = {over: ({T}) => <Clip3D T={T} at={410.85} dir="vote" n={86} sky={DARK} />, ev: [[N(411.0), 'cta swoosh']]};

// ================= the three calls (D-135); drawing and timing of system/cta/cta.html =================
const ss = (t: number, a: number, b: number) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const bk = (t: number, a: number, b: number) => { const x = clamp((t - a) / (b - a)) - 1; return x * x * (2.5 * x + 1.5) + 1; };
const K = '#141414';
const Frame720: React.FC<{dark: number; children: React.ReactNode}> = ({dark, children}) => <AbsoluteFill><AbsoluteFill style={{background: '#000', opacity: dark}} /><div style={{position: 'absolute', width: 1280, height: 720, transform: 'scale(1.5)', transformOrigin: '0 0', fontFamily: 'Inter, sans-serif', fontWeight: 800}}>{children}</div></AbsoluteFill>;
const Btn: React.FC<{x: number; y: number; on: boolean; k: number}> = ({x, y, on, k}) => <div style={{position: 'absolute', left: x, top: y, width: 380, height: 104, boxSizing: 'border-box', border: `7px solid ${K}`, borderRadius: 30, fontSize: on ? 42 : 46, letterSpacing: -1, color: '#fff', background: on ? '#5b5f66' : '#e5232b', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 0 #0004', transform: `scale(${k})`}}>{on ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div>;
const Hand: React.FC<{x: number; y: number; o: number; k: number}> = ({x, y, o, k}) => <svg style={{position: 'absolute', left: x, top: y, width: 110, height: 130, opacity: o, transform: `scale(${k})`}} viewBox="0 0 110 130"><path d="M38 8c10-6 20 0 20 12v38c4-6 14-5 16 2 5-5 14-2 15 5 6-3 14 1 14 9v22c0 20-14 32-34 32-18 0-27-8-35-22L14 74c-5-9 6-17 13-10l9 9V18c0-4 0-8 2-10z" fill="#fff" stroke={K} strokeWidth={7} strokeLinejoin="round" /></svg>;
const C1 = say('L02.01.03', 'Before') - 0.75;
export const CallStart: {over: React.FC<{T: number}>; ev: Ev[]} = {over: ({T}) => {
  const t = T - C1; if (t < 0 || t >= 5.8) return null;
  const g = Math.floor((t * 24) / 2) * 2, u = bk(t, 2.0, 2.4) - ss(t, 5.3, 5.7), a = ss(t, 2.7, 3.3) - ss(t, 3.9, 4.3), p = t > 3.4 && t < 3.62 ? 0.93 : 1;
  return <Frame720 dark={0.25 * (ss(t, 0.1, 0.5) - ss(t, 5.3, 5.8))}>{g <= 140 && <Img src={staticFile(`v3/008-tesla-spacex/student/f${pad(g)}.png`)} style={{position: 'absolute', left: -170, bottom: 0, width: 1280}} />}<Btn x={760} y={760 - 190 * u} on={t >= 3.5} k={p} />{a > 0 && <Hand x={960 + 120 * (1 - a)} y={625 + 130 * (1 - a)} o={1} k={p} />}</Frame720>;
}, ev: [[N(C1 + 0.1), 'cta pop'], [N(C1 + 2.0), 'cta pop'], [N(C1 + 3.5), 'cta click']]};
const C2 = say('L11.02.01', 'Still') - 0.1;
export const CallMiddle: {over: React.FC<{T: number}>; ev: Ev[]} = {over: ({T}) => {
  const t = T - C2; if (t < 0 || t >= 4.8) return null;
  const u = bk(t, 0.4, 0.75) - ss(t, 2.0, 2.25), a = ss(t, 0.9, 1.4) - ss(t, 1.8, 2.1), p = t > 1.45 && t < 1.68 ? 0.93 : 1, k = bk(t, 2.2, 2.6) * (1 - ss(t, 4.4, 4.7));
  return <Frame720 dark={0.35 * (ss(t, 0, 0.4) - ss(t, 4.4, 4.8))}>{t < 2.3 && <Btn x={450} y={760 - 350 * u} on={t >= 1.55} k={p} />}{a > 0 && <Hand x={680 + 120 * (1 - a)} y={465 + 130 * (1 - a)} o={1} k={p} />}
    {t > 2.2 && <div style={{position: 'absolute', left: 490, top: 205, width: 300, height: 300, transform: `scale(${k})`}}><Img src={staticFile('v3/008-tesla-spacex/profile.png')} style={{width: 300, height: 300, boxSizing: 'border-box', borderRadius: '50%', border: `9px solid ${K}`, background: '#fff'}} /><div style={{position: 'absolute', right: -60, top: -20, background: '#e5232b', color: '#fff', border: `7px solid ${K}`, borderRadius: 40, padding: '8px 24px', fontSize: 50, transform: `scale(${bk(t, 2.9, 3.2) * (t > 2.9 ? 1 : 0)})`}}>+1</div></div>}</Frame720>;
}, ev: [[N(C2 + 0.4), 'cta pop'], [N(C2 + 1.55), 'cta click'], [N(C2 + 2.2), 'cta swoosh'], [N(C2 + 2.9), 'cta blips']]};
const z = 'L14.05.01', C3 = say(z, 'Liked') - 0.1, HIT = [say(z, 'Bell'), say(z, 'like'), say(z, 'share')].map((x) => x - C3);
const ICON = [<><path d="M50 10c-18 0-26 14-26 30 0 22-12 26-12 34h76c0-8-12-12-12-34 0-16-8-30-26-30z" fill="#ffb627" stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d="M38 80a12 12 0 0 0 24 0z" fill={K} /></>,
  <><path d="M36 46l16-34c10 0 14 8 12 18l-3 12h20c8 0 12 6 10 14l-7 26c-2 6-6 8-12 8H36z" fill="#4aa3ff" stroke={K} strokeWidth={7} strokeLinejoin="round" /><rect x={10} y={46} width={22} height={44} rx={4} fill="#fff" stroke={K} strokeWidth={7} /></>,
  <path d="M56 16l34 32-34 32V62C34 62 20 68 10 84c2-28 18-46 46-48z" fill="#3fc46b" stroke={K} strokeWidth={7} strokeLinejoin="round" />];
export const CallEnd: {over: React.FC<{T: number}>; ev: Ev[]} = {over: ({T}) => {
  const t = T - C3; if (t < 0) return null; const off = ss(t, 3.6, 3.9), k = bk(t, 0.15, 0.5);
  return <Frame720 dark={0.35 * (ss(t, 0, 0.4) - off)}>{t > 0.15 && off < 1 && ICON.map((ic, i) => { const u = t - HIT[i], hit = u > 0, j = hit && u < 0.6 ? Math.sin(Math.PI * u / 0.6) : 0, e = Math.exp(-u * 3), x = 330 + i * 235;
    const m = !hit ? 'none' : i === 0 ? `rotate(${Math.sin(u * 28) * 24 * e}deg)` : i === 1 ? `translateY(${-16 * j}px) rotate(${-14 * j}deg)` : `translateX(${18 * j}px)`;
    return <React.Fragment key={i}><div style={{position: 'absolute', left: x, top: 285, width: 150, height: 150, boxSizing: 'border-box', border: `7px solid ${K}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: hit ? '#ffe48a' : '#fff', transform: `scale(${k * (1 + 0.2 * j) * (1 - off)})`}}><svg width={96} height={96} viewBox="0 0 100 100" style={{transform: m}}>{ic}</svg></div>
      <div style={{position: 'absolute', left: x - 35, top: 455, width: 220, textAlign: 'center', fontSize: 28, color: '#fff', WebkitTextStroke: `7px ${K}`, paintOrder: 'stroke fill', opacity: clamp(k) * (1 - off)}}>{['Bell on', 'Like', 'Share'][i]}</div></React.Fragment>; })}</Frame720>;
}, ev: [[N(C3 + 0.15), 'cta pop'], [N(C3 + HIT[0]), 'cta bell'], [N(C3 + HIT[1]), 'cta click'], [N(C3 + HIT[2]), 'cta swoosh']]};
