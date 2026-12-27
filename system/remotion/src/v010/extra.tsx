// 010: 3D passages and the three calls, laid over the scenes (code of 009).
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {w, s0} from './clock';
import {Ev, clamp} from './lib';
import CLIPS from './clips3d.json';

const DIR = 'v3/010-sony-sensor';
const pad = (n: number) => String(Math.max(0, n)).padStart(4, '0');
type Over = {over: React.FC<{T: number}>; ev: Ev[]};
/** n = frames rendered (24 fps); 0 = not rendered yet, the 2D picture shows. */
const clip = (dir: keyof typeof CLIPS, at: number, sky: [string, string], ev: Ev[] = []): Over => ({ev, over: ({T}) => {
  const n = CLIPS[dir], u = T - at, len = n / 24; if (!n || u < 0 || u >= len) return null;
  return <AbsoluteFill style={{opacity: Math.min(at < 0.01 ? 1 : clamp(u / 0.25), clamp((len - u) / 0.25)), background: `linear-gradient(${sky[0]}, ${sky[1]})`}}><Img src={staticFile(`${DIR}/${dir}/f${pad(Math.min(n - 1, Math.floor(u * 24)))}.jpg`)} style={{width: '100%', height: '100%'}} /></AbsoluteFill>;
}});
// The seconds before each event are the HIT of passages.py (06_tests/blender): keep both together.
export const AT = {lens: 0, stack: w('L06.01.05', 'basement') - 1.15, stadium: w("L06.02.01", "other", 2) - 4.2, lens2: w("L10.02.03", "lens") - 1.1};
export const Lens3D = clip('lens', AT.lens, ['#2a3566', '#2a3566']);
export const Stack3D = clip('stack', AT.stack, ['#cfe9f5', '#cfe9f5']);
const Field = clip('stadium', AT.stadium, ['#ffe9b8', '#ffe9b8']), M0 = w('L06.02.01', 'hundred') - 0.1, M1 = w('L06.02.01', 'You', 2) + 0.1;
export const Stadium3D: Over = {ev: Field.ev, over: ({T}) => <><Field.over T={T} />{T > M0 && T < M1 && <AbsoluteFill><div style={{position: 'absolute', left: 660, top: 900, width: 600, textAlign: 'center', fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: 72, color: '#141414', background: '#fff', border: '7px solid #141414', borderRadius: 18, padding: '8px 0', transform: `scale(${clamp((T - M0) / 0.2) * clamp((M1 - T) / 0.15)})`}}>120 metres</div></AbsoluteFill>}</>};
export const Eye3D = clip('lens2', AT.lens2, ['#241f4a', '#241f4a']);

const ss = (t: number, a: number, b: number) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const bk = (t: number, a: number, b: number) => { const x = clamp((t - a) / (b - a)) - 1; return x * x * (2.5 * x + 1.5) + 1; };
const K = '#141414';
const Frame720: React.FC<{dark: number; children: React.ReactNode}> = ({dark, children}) => <AbsoluteFill style={{backgroundColor: `rgba(0,0,0,${dark})`}}><div style={{position: 'absolute', width: 1280, height: 720, transform: 'scale(1.5)', transformOrigin: '0 0', fontFamily: 'Inter, sans-serif', fontWeight: 800}}>{children}</div></AbsoluteFill>;
const Btn: React.FC<{x: number; y: number; on: boolean; k: number}> = ({x, y, on, k}) => <div style={{position: 'absolute', left: x, top: y, width: 380, height: 104, boxSizing: 'border-box', border: `7px solid ${K}`, borderRadius: 30, fontSize: on ? 42 : 46, letterSpacing: -1, color: '#fff', background: on ? '#5b5f66' : '#e5232b', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 0 #0004', transform: `scale(${k})`}}>{on ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div>;
const Hand: React.FC<{x: number; y: number; o: number; k: number}> = ({x, y, o, k}) => <svg style={{position: 'absolute', left: x, top: y, width: 110, height: 130, opacity: o, transform: `scale(${k})`}} viewBox="0 0 110 130"><path d="M38 8c10-6 20 0 20 12v38c4-6 14-5 16 2 5-5 14-2 15 5 6-3 14 1 14 9v22c0 20-14 32-34 32-18 0-27-8-35-22L14 74c-5-9 6-17 13-10l9 9V18c0-4 0-8 2-10z" fill="#fff" stroke={K} strokeWidth={7} strokeLinejoin="round" /></svg>;
const C1 = s0('L02.01.03') - 0.75;
export const CallStart: Over = {over: ({T}) => {
  const t = T - C1; if (t < 0 || t >= 5.8) return null;
  const g = Math.floor((t * 24) / 2) * 2, u = bk(t, 2.0, 2.4) - ss(t, 5.3, 5.7), a = ss(t, 2.7, 3.3) - ss(t, 3.9, 4.3), p = t > 3.4 && t < 3.62 ? 0.93 : 1;
  return <Frame720 dark={0.25 * (ss(t, 0.1, 0.5) - ss(t, 5.3, 5.8))}>{g <= 140 && <Img src={staticFile(`${DIR}/student/f${pad(g)}.png`)} style={{position: 'absolute', left: -170, bottom: 0, width: 1280}} />}<Btn x={760} y={760 - 190 * u} on={t >= 3.5} k={p} />{a > 0 && <Hand x={960 + 120 * (1 - a)} y={625 + 130 * (1 - a)} o={1} k={p} />}</Frame720>;
}, ev: [[C1 + 0.1, 'cta pop'], [C1 + 2.0, 'cta pop'], [C1 + 3.5, 'cta click']]};
const C2 = s0('L06.03.04') - 0.1;
export const CallMiddle: Over = {over: ({T}) => {
  const t = T - C2; if (t < 0 || t >= 4.8) return null;
  const u = bk(t, 0.4, 0.75) - ss(t, 2.0, 2.25), a = ss(t, 0.9, 1.4) - ss(t, 1.8, 2.1), p = t > 1.45 && t < 1.68 ? 0.93 : 1, k = bk(t, 2.2, 2.6) * (1 - ss(t, 4.4, 4.7));
  return <Frame720 dark={0.35 * (ss(t, 0, 0.4) - ss(t, 4.4, 4.8))}>{t < 2.3 && <Btn x={450} y={760 - 350 * u} on={t >= 1.55} k={p} />}{a > 0 && <Hand x={680 + 120 * (1 - a)} y={465 + 130 * (1 - a)} o={1} k={p} />}
    {t > 2.2 && <svg width={1280} height={720} viewBox="0 0 1280 720" style={{position: 'absolute', left: 0, top: 0}}><clipPath id="pf"><circle cx={0} cy={0} r={144} /></clipPath><g transform={`translate(640 355) scale(${k})`}><circle r={145} fill="#fff" /><image href={staticFile(`${DIR}/profile.png`)} x={-144} y={-144} width={288} height={288} clipPath="url(#pf)" /><circle r={145} fill="none" stroke={K} strokeWidth={9} />
      {t > 2.9 && <g transform={`translate(148 -130) scale(${bk(t, 2.9, 3.2)})`}><rect x={-62} y={-42} width={124} height={84} rx={40} fill="#e5232b" stroke={K} strokeWidth={7} /><text y={18} textAnchor="middle" fontSize={50} fill="#fff">+1</text></g>}</g></svg>}</Frame720>;
}, ev: [[C2 + 0.4, 'cta pop'], [C2 + 1.55, 'cta click'], [C2 + 2.2, 'cta swoosh'], [C2 + 2.9, 'cta blips']]};
const z = 'L10.02.05', C3 = w(z, 'Liked') - 0.1, HIT = [w(z, 'Bell'), w(z, 'like'), w(z, 'share')].map((x) => x - C3);
const ICON = [<><path d="M50 10c-18 0-26 14-26 30 0 22-12 26-12 34h76c0-8-12-12-12-34 0-16-8-30-26-30z" fill="#ffb627" stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d="M38 80a12 12 0 0 0 24 0z" fill={K} /></>,
  <><path d="M36 46l16-34c10 0 14 8 12 18l-3 12h20c8 0 12 6 10 14l-7 26c-2 6-6 8-12 8H36z" fill="#4aa3ff" stroke={K} strokeWidth={7} strokeLinejoin="round" /><rect x={10} y={46} width={22} height={44} rx={4} fill="#fff" stroke={K} strokeWidth={7} /></>,
  <path d="M56 16l34 32-34 32V62C34 62 20 68 10 84c2-28 18-46 46-48z" fill="#3fc46b" stroke={K} strokeWidth={7} strokeLinejoin="round" />];
export const CallEnd: Over = {over: ({T}) => {
  const t = T - C3; if (t < 0) return null; const off = ss(t, 3.6, 3.9), k = bk(t, 0.15, 0.5);
  return <Frame720 dark={0.35 * (ss(t, 0, 0.4) - off)}>{t > 0.15 && off < 1 && ICON.map((ic, i) => { const u = t - HIT[i], hit = u > 0, j = hit && u < 0.6 ? Math.sin(Math.PI * u / 0.6) : 0, e = Math.exp(-u * 3), x = 330 + i * 235;
    const m = !hit ? 'none' : i === 0 ? `rotate(${Math.sin(u * 28) * 24 * e}deg)` : i === 1 ? `translateY(${-16 * j}px) rotate(${-14 * j}deg)` : `translateX(${18 * j}px)`;
    return <React.Fragment key={i}><div style={{position: 'absolute', left: x, top: 285, width: 150, height: 150, boxSizing: 'border-box', border: `7px solid ${K}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: hit ? '#ffe48a' : '#fff', transform: `scale(${k * (1 + 0.2 * j) * (1 - off)})`}}><svg width={96} height={96} viewBox="0 0 100 100" style={{transform: m}}>{ic}</svg></div>
      <div style={{position: 'absolute', left: x - 35, top: 455, width: 220, textAlign: 'center', fontSize: 30, background: 'rgba(12,16,40,.82)', borderRadius: 12, padding: '4px 0', color: '#fff', WebkitTextStroke: `7px ${K}`, paintOrder: 'stroke fill', opacity: clamp(k) * (1 - off)}}>{['Bell on', 'Like', 'Share'][i]}</div></React.Fragment>; })}</Frame720>;
}, ev: [[C3 + 0.15, 'cta pop'], [C3 + HIT[0], 'cta bell'], [C3 + HIT[1], 'cta click'], [C3 + HIT[2], 'cta swoosh']]};
