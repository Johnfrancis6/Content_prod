// Style review, step 4 (time passing), 9.2 s on its own time base. The street is a stand-in.
// 0-4.6 s ellipsis: one day and one night in the same place, the character waits. 4.6-9.2 s flash-forward 2010 -> 2019 on the voice
// of 007 (12:06.95, "Only nine more years, and it'll be in a phone"): the year board counts, the tree and the building grow, a phone advert rises.
// No quick day/night flashes in the flash-forward (flicker): seasons and light only.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Camera, Layer, move, push} from '../camera/camera';
import {blink, breath, clamp, lerp, seg} from '../characters/anim';
import {Character} from '../characters/Character';
import {company} from '../characters/company';
import {CharacterLook} from '../characters/look';
import {B, FH, Floor, Roof, Sign} from './Step3';

const INK = '#17181c', GY = 880, CUT = 4.6;
const st = (w: number) => ({stroke: INK, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});
const rgb = (h: string) => h.startsWith('rgb') ? h.slice(4, -1).split(',').map(Number) : [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mixC = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], clamp(k)))).join(',')})`; };
const HQ: B = {name: 'ASML', x: 1240, w: 330, floors: 7, cols: 4, wall: '#7fb2dd', side: '#507fa8', glass: '#dff3ff', sign: '#10239e', at: 0};
const asml = company('asml');
const SEASONS: [string, string][] = [['#79b665', '#79b665'], ['#e39a3b', '#e39a3b'], ['#eef3f7', '#eef3f7'], ['#a9d47c', '#a9d47c']]; // summer, autumn, winter, spring

export const Step4: React.FC = () => {
  const t = useCurrentFrame() / 30, u = t - CUT;
  // time of day: 0 = noon, 0.25 = sunset, 0.5 = midnight, 0.75 = sunrise
  const day = t < CUT ? lerp(-0.12, 0.9, seg(t, 0.5, 4.0)) : 0.02;
  const ph = ((day % 1) + 1) % 1, sunH = Math.cos(2 * Math.PI * ph);
  const night = clamp((0.12 - sunH) / 0.5), dusk = clamp(1 - Math.abs(sunH) / 0.45);
  // years: 0 → 9, eased, on "nine more years … in a phone"
  const y = u < 0 ? 0 : 9 * seg(u, 0.6, 2.7), year = 2010 + Math.floor(y + 0.02);
  const sv = (y / 9) * 8, si = Math.floor(sv) % 4, sk = clamp(((sv % 1) - 0.35) / 0.5);
  const leaf = mixC(SEASONS[si][0], SEASONS[(si + 1) % 4][0], sk);
  const snow = Math.max(0, 1 - Math.abs((sv % 4) - 2.15) / 0.75) * (y > 0 && y < 9 ? 1 : 0);
  const floors = lerp(3, 7, clamp(y / 8)), H = floors * FH, tree = lerp(0.55, 1.08, y / 9);
  const phone = clamp((u - 2.45) / 0.55), rise = 1 - Math.pow(1 - phone, 3);
  const cam = t < CUT ? push({x: 930, y: 610, zoom: 1.12}, t, 0, CUT, 0.05) : move({x: 930, y: 610, zoom: 1.176}, {x: 960, y: 560, zoom: 1.02}, u, 0.5, 2.9);
  const skyT = mixC(mixC('#8ecbee', '#5b5f9e', dusk), '#121a3d', night), skyB = mixC(mixC('#fdf1dc', '#ffb27a', dusk), '#2d3a6b', night);
  const arc = (p: number) => ({cx: lerp(180, 1740, p), cy: 640 - 470 * Math.sin(Math.PI * p)});
  const sunP = ph > 0.7 ? (ph - 0.75) / 0.5 : (ph + 0.25) / 0.5, moonP = (ph - 0.25) / 0.5;
  const shLen = clamp(sunH, 0.25, 1), shDir = (sunP - 0.5) * 2; // the shadow turns with the sun
  const cw = (HQ.w - 40) / HQ.cols;
  return (
    <AbsoluteFill style={{background: '#121a3d'}}>
      <CharacterLook.Provider value="sticker3"><Camera cam={cam}>
        <defs><linearGradient id="sky4" x1="0" y1="0" x2="0" y2="1"><stop offset="0.25" stopColor={skyT} /><stop offset="0.72" stopColor={skyB} /></linearGradient><clipPath id="gr4"><rect x={-800} y={-2000} width={3600} height={2000 + GY} /></clipPath></defs>
        <Layer depth={0.6}>
          <rect x={-800} y={-600} width={3600} height={2200} fill="url(#sky4)" />
          {sunP > -0.15 && sunP < 1.15 && <circle {...arc(sunP)} r={62} fill="#ffd95e" {...st(6)} />}
          <g fill={mixC(mixC('#b9d3e2', '#b98fa3', dusk), '#1c2750', night)}>{[180, 300, 230, 380, 260, 340, 210, 300, 250, 360, 220].map((h, i) => <rect key={i} x={-300 + i * 230} y={860 - h} width={190} height={h + 200} />)}</g>
        </Layer>
        <Layer>
          <rect x={-800} y={GY - 6} width={3600} height={60} fill={mixC('#d9d4c8', '#ffffff', snow)} {...st(7)} /><rect x={-800} y={GY + 54} width={3600} height={600} fill="#8f939c" {...st(7)} />
          <path d="M-800 1046 H2800" stroke="#fff" strokeWidth={10} strokeDasharray="90 70" />
          <g clipPath="url(#gr4)">
            {phone > 0 && <g transform={`translate(1655 ${GY + (1 - rise) * 620})`}><path d="M-60 0 V-150 M60 0 V-150" {...st(16)} /><rect x={-105} y={-540} width={210} height={400} rx={34} fill="#2b2d36" {...st(9)} /><rect x={-84} y={-505} width={168} height={330} rx={10} fill="#8fd6ff" {...st(5)} /><g transform="translate(0 -340)"><rect x={-42} y={-42} width={84} height={84} rx={10} fill="#76c893" {...st(6)} />{[-26, 0, 26].map((q) => <path key={q} d={`M${q} -42 v-20 M${q} 42 v20 M-42 ${q} h-20 M42 ${q} h20`} {...st(6)} />)}</g></g>}
            <g transform={`translate(${HQ.x} ${GY + (HQ.floors * FH - H)})`}>{Array.from({length: HQ.floors}, (_, i) => <g key={i} transform={`translate(0 ${-i * FH})`}><Floor b={i ? HQ : {...HQ}} i={i} lit={() => 0} /></g>)}<g transform={`translate(0 ${-HQ.floors * FH})`}><Roof b={HQ} /><g transform="translate(16 -24)"><Sign b={HQ} /></g></g></g>
          </g>
          <g transform={`translate(950 ${GY + 6}) scale(${tree})`} {...st(7)}><path d="M-9 0 L-6 -90 H8 L10 0Z" fill="#8a5a3c" /><path d="M-70 -110 Q-96 -170 -44 -196 Q-20 -256 36 -226 Q92 -210 74 -150 Q80 -96 20 -88 Q-40 -78 -70 -110Z" fill={leaf} /></g>
          {/* the year is a board of the street */}
          <g transform={`translate(690 ${GY + 8})`}><path d="M0 0 V-190" {...st(18)} /><rect x={-150} y={-320} width={300} height={136} rx={16} fill="#fffdf6" {...st(9)} /><path d="M-150 -286 H150" {...st(6)} /><rect x={-146} y={-316} width={292} height={28} rx={10} fill="#e4574c" /><text y={-207} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={86} fill={INK}>{year}</text></g>
          {snow > 0.05 && Array.from({length: 50}, (_, i) => <circle key={i} cx={(i * 311) % 2000} cy={((i * 173) + t * 700) % 1000} r={6} fill="#fff" opacity={snow} />)}
          {/* night falls on the set only: the character stays bright (D-93) */}
          <rect x={-800} y={-600} width={3600} height={2200} fill="#0d1540" opacity={0.55 * night} />
          {night > 0.05 && Array.from({length: 3 * HQ.cols}, (_, q) => { const i = Math.floor(q / HQ.cols), c = q % HQ.cols, on = clamp((night - 0.15 - ((q * 5) % 12) * 0.05) / 0.1); if ((i === 0 && c === 2) || (q * 5) % 7 > 4) return null; const top = HQ.floors - 3 + i; return <rect key={q} x={HQ.x - HQ.w / 2 + 29 + c * cw} y={GY + (HQ.floors * FH - H) - top * FH - 62} width={cw - 18} height={44} fill="#ffd95e" opacity={on} {...st(5)} />; })}
          {/* moon and stars over the night veil, high enough to stay clear of the roofs */}
          {night > 0.3 && Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 397) % 2200 - 140} cy={(i * 211) % 400 + 10} r={2.5 + (i % 3)} fill="#fff" opacity={(night - 0.3) * (0.7 + 0.3 * Math.sin(t * 2 + i))} />)}
          {moonP > -0.1 && moonP < 1.1 && <g opacity={clamp((night - 0.4) / 0.3)} transform={`translate(${arc(moonP).cx} ${arc(moonP).cy})`}><path d="M22 -56 A60 60 0 1 0 48 38 A50 50 0 0 1 22 -56Z" fill="#fdf6d8" {...st(6)} /></g>}
          <ellipse cx={400 - shDir * 70 * (1 - night)} cy={992} rx={95 + 60 * (1 - shLen) * (1 - night)} ry={15} fill="#14121c" opacity={0.22} />
          <Character def={asml} x={400} y={985} scale={0.95} turn={0.7} pose="idle" bodyDy={breath(t, 1)} blink={blink(t, 2)} prop={null} />
        </Layer>
      </Camera></CharacterLook.Provider>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 62%, rgba(10,8,20,0.22) 100%)'}} />
    </AbsoluteFill>
  );
};
