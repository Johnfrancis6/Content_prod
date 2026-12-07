// Stage 10 (A5): thumbnail options for 001-nvidia, 1280x720. Text set by code in the
// channel fonts (D-41); backgrounds are frames of the locked picture (StoryReelV2,
// rendered to public/thumb/). No real person, no logo (bible §9.2, D-55).
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import '../fonts';
import {StyleCtx, STYLES} from '../lib/style';
import {makeActor, poseOf, Voice} from '../anim/actor';
import {Figure} from '../anim/Figure';
import {solve, evaluate, standPose, BROWS} from '../anim/rig';

const AMBER = '#ffb627';
const INK = '#141414';

const Big: React.FC<{x: number; y: number; size: number; color?: string; children: React.ReactNode; rotate?: number; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, size, color = '#fff', children, rotate = 0, anchor = 'start'}) => (
  <text x={x} y={y} fontFamily="Caveat Brush" fontSize={size} fill={color} stroke={INK} strokeWidth={size / 9}
    paintOrder="stroke" strokeLinejoin="round" textAnchor={anchor} transform={`rotate(${rotate} ${x} ${y})`}>{children}</text>
);

// frame cropped: show the 1920x1080 frame scaled by s, its point (cx, cy) at the centre
const Frame: React.FC<{file: string; s: number; cx: number; cy: number; dim?: number}> = ({file, s, cx, cy, dim = 0}) => (
  <AbsoluteFill style={{overflow: 'hidden', background: '#1a1410'}}>
    <Img src={staticFile(`thumb/${file}`)} style={{position: 'absolute', width: 1920 * s, height: 1080 * s,
      left: 640 - cx * s, top: 360 - cy * s}} />
    {dim > 0 && <AbsoluteFill style={{background: `rgba(10,8,6,${dim})`}} />}
  </AbsoluteFill>
);

const coin = (x: number, y: number, r: number, squash: number) => (
  <g transform={`translate(${x} ${y}) rotate(-18) scale(${squash} 1)`}>
    <circle r={r} fill={AMBER} stroke={INK} strokeWidth={10} />
    <circle r={r * 0.68} fill="none" stroke={INK} strokeWidth={5} opacity={0.55} />
    <path d={`M ${-r * 0.5} ${-r * 0.55} Q ${-r * 0.2} ${-r * 0.8} ${r * 0.25} ${-r * 0.7}`} stroke="#fff3c4" strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);

// A: the two dates (documented losses vs fiscal 2026 revenue)
const A: React.FC = () => (
  <AbsoluteFill>
    <div style={{position: 'absolute', left: 0, top: 0, width: 640, height: 720, overflow: 'hidden'}}>
      <Img src={staticFile('thumb/bg_7.png')} style={{position: 'absolute', width: 1920 * 0.75, height: 1080 * 0.75, left: 320 - 930 * 0.75, top: 360 - 480 * 0.75}} />
      <div style={{position: 'absolute', inset: 0, background: 'rgba(20,14,10,0.25)'}} />
    </div>
    <div style={{position: 'absolute', left: 640, top: 0, width: 640, height: 720, background: 'radial-gradient(circle at 55% 45%, #2a2f38 0%, #11141a 75%)'}} />
    <svg width={1280} height={720} style={{position: 'absolute'}}>
      <path d="M 30 350 L 605 344 M 30 390 L 565 386" stroke={AMBER} strokeWidth={30} opacity={0.45} strokeLinecap="round" />
      <path d="M 640 0 L 652 720" stroke={INK} strokeWidth={12} />
      <path d="M 720 560 C 860 545, 930 470, 1000 360 S 1130 170, 1220 140" stroke={AMBER} strokeWidth={14} fill="none" strokeLinecap="round" />
      <circle cx={1220} cy={140} r={18} fill={AMBER} stroke={INK} strokeWidth={6} />
      <Big x={40} y={130} size={120}>1997</Big>
      <Big x={40} y={650} size={92} color={AMBER}>LOSSES</Big>
      <Big x={1240} y={130} size={120} anchor="end">2026</Big>
      <Big x={960} y={650} size={128} color={AMBER} anchor="middle">$215.9B</Big>
    </svg>
  </AbsoluteFill>
);

// B: the wrong bet (the plan's thumbnail idea: the dime spinning on the workbench)
const B: React.FC = () => (
  <AbsoluteFill>
    <Frame file="bg_684.png" s={0.95} cx={980} cy={700} />
    <svg width={1280} height={720} style={{position: 'absolute'}}>
      <ellipse cx={622} cy={300} rx={80} ry={10} fill="#000" opacity={0.35} />
      {coin(622, 175, 105, 0.45)}
      <path d="M 520 120 q -28 -28 -8 -64 M 724 120 q 28 -28 8 -64" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} />
      <Big x={640} y={640} size={150} anchor="middle" rotate={-2}>THE WRONG BET</Big>
    </svg>
  </AbsoluteFill>
);

// C: two gaming cards (the AlexNet paper's sentence, F029)
const C: React.FC = () => (
  <AbsoluteFill>
    <Frame file="bg_385.png" s={1.3} cx={950} cy={490} />
    <svg width={1280} height={720} style={{position: 'absolute'}}>
      <Big x={640} y={150} size={130} anchor="middle" rotate={-2}>TWO GAMING CARDS</Big>
      <path d="M 700 330 L 1125 322 M 100 398 L 205 398" stroke={AMBER} strokeWidth={34} opacity={0.45} strokeLinecap="round" />
      <Big x={1220} y={680} size={150} color={AMBER} anchor="end" rotate={-3}>→ AI</Big>
    </svg>
  </AbsoluteFill>
);

// D/E (Franco's reference, 2026-12-06: a central figure in a night city, lines to the
// companies around it). Our own take: Lamp palette, hand line, names written (no third-party
// logo), only parties the video names (F017 Microsoft, F071 Sega, F037/F041 Washington and
// Beijing: the ties the story follows). E adds CH05 exactly as drawn in the video.
const TOWERS: {x: number; w: number; h: number; label: string; ax: number; ay: number}[] = [
  {x: 20, w: 230, h: 620, label: 'MICROSOFT', ax: 135, ay: 520},
  {x: 270, w: 200, h: 430, label: 'SEGA', ax: 370, ay: 700},
  {x: 1420, w: 240, h: 450, label: 'WASHINGTON', ax: 1550, ay: 680},
  {x: 1670, w: 230, h: 640, label: 'BEIJING', ax: 1785, ay: 500},
];
const City: React.FC<{hub: [number, number]}> = ({hub}) => (
  <g>
    <defs>
      <radialGradient id="sky" cx="50%" cy="40%" r="75%"><stop offset="0" stopColor="#2c3440" /><stop offset="1" stopColor="#0e1116" /></radialGradient>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor={AMBER} stopOpacity={0.55} /><stop offset="1" stopColor={AMBER} stopOpacity={0} /></radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#sky)" />
    {[[500, 300, 520], [1150, 280, 560], [760, 160, 380], [1000, 170, 420]].map(([x, w, h], i) => (
      <path key={i} d={`M ${x} 1080 L ${x + 4} ${1080 - h} L ${x + w} ${1080 - h - 6} L ${x + w - 3} 1080 Z`} fill="#161b22" stroke={INK} strokeWidth={8} />
    ))}
    <ellipse cx={hub[0]} cy={hub[1]} rx={520} ry={420} fill="url(#glow)" />
    {TOWERS.map((t) => (
      <path key={t.label} d={`M ${hub[0]} ${hub[1]} Q ${(hub[0] + t.ax) / 2} ${Math.min(hub[1], t.ay) - 260} ${t.ax} ${t.ay}`} stroke={AMBER} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.9} />
    ))}
    {TOWERS.map((t) => (
      <g key={'t' + t.label}>
        <path d={`M ${t.x} 1080 L ${t.x + 6} ${1080 - t.h} L ${t.x + t.w} ${1080 - t.h - 8} L ${t.x + t.w - 4} 1080 Z`} fill="#1d242d" stroke={INK} strokeWidth={10} />
        {Array.from({length: 12}).map((_, k) => (
          <rect key={k} x={t.x + 30 + (k % 3) * ((t.w - 60) / 3)} y={1080 - t.h + 150 + Math.floor(k / 3) * 90} width={28} height={40} fill={AMBER} opacity={(k * 7) % 5 === 0 ? 0.55 : 0.12} />
        ))}
        <circle cx={t.ax} cy={t.ay} r={14} fill={AMBER} stroke={INK} strokeWidth={5} />
        <g transform={`rotate(-3 ${t.x + t.w / 2} ${1080 - t.h + 70})`}>
          <rect x={t.x + 10} y={1080 - t.h + 30} width={t.w - 20} height={70} rx={10} fill="#f6f0e2" stroke={INK} strokeWidth={6} />
          <text x={t.x + t.w / 2} y={1080 - t.h + 82} textAnchor="middle" fontFamily="Caveat Brush" fontSize={t.label.length > 9 ? 38 : t.label.length > 7 ? 44 : 52} fill={INK}>{t.label}</text>
        </g>
      </g>
    ))}
  </g>
);

const Chip: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y}) rotate(-4)`}>
    {Array.from({length: 7}).map((_, k) => {
      const o = -r * 0.75 + (k * r * 1.5) / 6;
      return <g key={k} stroke={INK} strokeWidth={9} strokeLinecap="round">
        <path d={`M ${o} ${-r} L ${o} ${-r - 40} M ${o} ${r} L ${o} ${r + 40} M ${-r} ${o} L ${-r - 40} ${o} M ${r} ${o} L ${r + 40} ${o}`} />
      </g>;
    })}
    <rect x={-r} y={-r} width={2 * r} height={2 * r} rx={22} fill="#2a2f37" stroke={INK} strokeWidth={12} />
    <rect x={-r * 0.62} y={-r * 0.62} width={r * 1.24} height={r * 1.24} rx={12} fill={AMBER} stroke={INK} strokeWidth={9} />
    <text x={0} y={r * 0.2} textAnchor="middle" fontFamily="Caveat Brush" fontSize={r * 0.55} fill={INK}>GPU</text>
  </g>
);

const Title: React.FC = () => (
  <g transform="rotate(-2 960 150)">
    <text x={960} y={200} textAnchor="middle" fontFamily="Caveat Brush" fontSize={220} fill="#fff" stroke={INK} strokeWidth={26} paintOrder="stroke" strokeLinejoin="round">NVIDIA</text>
  </g>
);

const D: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width={1280} height={720}>
      <City hub={[960, 620]} />
      <Chip x={960} y={640} r={190} />
      <Title />
      <text x={960} y={1040} textAnchor="middle" fontFamily="Caveat Brush" fontSize={110} fill={AMBER} stroke={INK} strokeWidth={16} paintOrder="stroke">AI DEPENDS ON IT</text>
    </svg>
  </AbsoluteFill>
);

const HUANG = makeActor({id: 'CH05', cast: 'CH05', look: '2024–26', x: 960, ground: 1500, scale: 1.25, tw: 0, actions: []});
const voice: Voice = {fps: 30, amp: [], lines: []};
const E: React.FC = () => {
  const positions: Record<string, [number, number]> = {CH05: solve(evaluate(standPose(HUANG.spec.x, HUANG.spec.tw), HUANG.clips, 0, HUANG.build), HUANG.build).head};
  const {pose, joints, hairLag} = poseOf(HUANG, 0, {voice, positions, tones: {}});
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1280} height={720}>
        <City hub={[960, 560]} />
        <StyleCtx.Provider value={STYLES.A}>
          <Figure id="CH05" pose={pose} j={joints} b={HUANG.build} look={HUANG.look} hairLag={hairLag} />
        </StyleCtx.Provider>
        <Title />
      </svg>
    </AbsoluteFill>
  );
};


// ---- E v2 (D-75, Franco 2026-12-06): Huang + the Nvidia mark in its green, buildings shaped
// by who they are. The mark is drawn by hand in the channel's line (D-55), identification only.
const NV_GREEN = '#76b900';
export const NvMark: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-2)`}>
    <rect x={0} y={0} width={230} height={170} rx={14} fill={NV_GREEN} stroke={INK} strokeWidth={9} />
    {/* the eye: a white almond with a swirl, spilling left of the box */}
    <path d="M -40 85 C 20 10, 130 0, 200 85 C 130 170, 20 160, -40 85 Z" fill="#fff" stroke={INK} strokeWidth={8} />
    <path d="M 160 85 C 120 40, 50 45, 40 90 C 35 125, 85 135, 105 105 C 118 85, 95 70, 80 85" fill="none" stroke={NV_GREEN} strokeWidth={22} strokeLinecap="round" />
    <circle cx={160} cy={85} r={4} fill={NV_GREEN} />
  </g>
);
const Brand: React.FC = () => (
  <g>
    <NvMark x={455} y={45} s={0.95} />
    <text x={1430} y={205} textAnchor="end" fontFamily="Caveat Brush" fontSize={210} fill="#fff" stroke={INK} strokeWidth={24} paintOrder="stroke" strokeLinejoin="round" transform="rotate(-2 1060 150)">NVIDIA</text>
  </g>
);
const Sign: React.FC<{x: number; y: number; w: number; label: string; size?: number}> = ({x, y, w, label, size = 48}) => (
  <g transform={`rotate(-3 ${x} ${y})`}>
    <rect x={x - w / 2} y={y - 40} width={w} height={66} rx={10} fill="#f6f0e2" stroke={INK} strokeWidth={6} />
    <text x={x} y={y + 10} textAnchor="middle" fontFamily="Caveat Brush" fontSize={size} fill={INK}>{label}</text>
  </g>
);
const win = (x: number, y: number, cols: number, rows: number, dx: number, dy: number, w = 26, h = 36, seed = 1) =>
  Array.from({length: cols * rows}).map((_, k) => (
    <rect key={k} x={x + (k % cols) * dx} y={y + Math.floor(k / cols) * dy} width={w} height={h} fill={AMBER} opacity={(k * 7 + seed) % 5 === 0 ? 0.6 : 0.13} />
  ));
// Microsoft: a glass office tower with a slanted top and curtain-wall stripes
const MsTower: React.FC = () => (
  <g>
    <path d="M 20 1080 L 26 430 L 250 380 L 246 1080 Z" fill="#22303c" stroke={INK} strokeWidth={10} />
    {Array.from({length: 6}).map((_, k) => <path key={k} d={`M ${55 + k * 33} ${1080} L ${57 + k * 33} ${424 - k * 7}`} stroke="#6f8ea8" strokeWidth={4} opacity={0.5} />)}
    {win(45, 520, 5, 6, 38, 80, 22, 40, 2)}
    <Sign x={135} y={480} w={220} label="MICROSOFT" size={40} />
  </g>
);
// Sega: a low arcade hall with a neon marquee and bulbs
const SegaArcade: React.FC = () => (
  <g>
    <path d="M 265 1080 L 268 700 L 520 694 L 518 1080 Z" fill="#1d2232" stroke={INK} strokeWidth={10} />
    <path d="M 252 705 Q 392 590 532 700 Z" fill="#2a3b78" stroke={INK} strokeWidth={9} />
    {Array.from({length: 9}).map((_, k) => <circle key={k} cx={280 + k * 30} cy={712} r={7} fill={AMBER} stroke={INK} strokeWidth={2} />)}
    <rect x={300} y={830} width={190} height={150} rx={8} fill="#3aa0ff" opacity={0.35} stroke={INK} strokeWidth={6} />
    <path d="M 395 830 L 395 980" stroke={INK} strokeWidth={6} />
    <Sign x={392} y={760} w={150} label="SEGA" size={54} />
  </g>
);
// Washington: a domed capitol on columns
const Capitol: React.FC = () => (
  <g>
    <path d="M 1390 1080 L 1392 820 L 1680 816 L 1678 1080 Z" fill="#c9ccd0" stroke={INK} strokeWidth={10} />
    {Array.from({length: 7}).map((_, k) => <path key={k} d={`M ${1415 + k * 40} 1080 L ${1416 + k * 40} 850`} stroke="#8d9299" strokeWidth={10} />)}
    <path d="M 1380 822 L 1536 760 L 1690 818 Z" fill="#dfe2e5" stroke={INK} strokeWidth={9} />
    <path d="M 1450 760 L 1452 700 L 1618 698 L 1620 760 Z" fill="#d4d7db" stroke={INK} strokeWidth={8} />
    <path d="M 1462 702 Q 1535 560 1608 700 Z" fill="#e8eaec" stroke={INK} strokeWidth={9} />
    <path d="M 1535 585 L 1535 540" stroke={INK} strokeWidth={8} /><circle cx={1535} cy={535} r={10} fill="#e8eaec" stroke={INK} strokeWidth={5} />
    <Sign x={1535} y={1010} w={250} label="WASHINGTON" size={40} />
  </g>
);
// Beijing: a tiered tower with upturned red roofs
const Pagoda: React.FC = () => (
  <g>
    <path d="M 1730 1080 L 1732 560 L 1870 558 L 1868 1080 Z" fill="#3a1f1c" stroke={INK} strokeWidth={10} />
    {[560, 700, 840].map((y, k) => (
      <path key={k} d={`M ${1690 - k * 6} ${y + 10} Q ${1720} ${y - 10} ${1730} ${y - 40} L ${1870} ${y - 42} Q ${1880} ${y - 10} ${1912 + k * 4} ${y + 6} Z`} fill="#b3261e" stroke={INK} strokeWidth={8} />
    ))}
    <path d="M 1800 520 L 1800 470" stroke={INK} strokeWidth={8} />
    {win(1755, 600, 3, 4, 38, 130, 22, 40, 3)}
    <Sign x={1800} y={1010} w={190} label="BEIJING" size={46} />
  </g>
);
const City2: React.FC<{hub: [number, number]}> = ({hub}) => {
  const tips: [number, number][] = [[236, 386], [392, 648], [1535, 530], [1800, 470]];
  return (
    <g>
      <defs>
        <radialGradient id="sky2" cx="50%" cy="40%" r="75%"><stop offset="0" stopColor="#2c3440" /><stop offset="1" stopColor="#0e1116" /></radialGradient>
        <radialGradient id="glow2" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor={NV_GREEN} stopOpacity={0.45} /><stop offset="1" stopColor={NV_GREEN} stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#sky2)" />
      {[[560, 260, 470], [1110, 260, 520], [820, 140, 330], [980, 150, 380]].map(([x, w, h], i) => (
        <path key={i} d={`M ${x} 1080 L ${x + 4} ${1080 - h} L ${x + w} ${1080 - h - 6} L ${x + w - 3} 1080 Z`} fill="#161b22" stroke={INK} strokeWidth={8} />
      ))}
      <ellipse cx={hub[0]} cy={hub[1]} rx={560} ry={440} fill="url(#glow2)" />
      {tips.map(([x, y], i) => (
        <path key={i} d={`M ${hub[0]} ${hub[1]} Q ${(hub[0] + x) / 2} ${Math.min(hub[1], y) - 230} ${x} ${y}`} stroke={NV_GREEN} strokeWidth={10} fill="none" strokeLinecap="round" />
      ))}
      <MsTower /><SegaArcade /><Capitol /><Pagoda />
      {tips.map(([x, y], i) => <circle key={'c' + i} cx={x} cy={y} r={14} fill={NV_GREEN} stroke={INK} strokeWidth={5} />)}
    </g>
  );
};
const E2: React.FC = () => {
  const positions: Record<string, [number, number]> = {CH05: solve(evaluate(standPose(HUANG.spec.x, HUANG.spec.tw), HUANG.clips, 0, HUANG.build), HUANG.build).head};
  const {pose, joints, hairLag} = poseOf(HUANG, 0, {voice, positions, tones: {}});
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1280} height={720}>
        <City2 hub={[960, 560]} />
        <StyleCtx.Provider value={STYLES.A}>
          <Figure id="CH05" pose={pose} j={joints} b={HUANG.build} look={HUANG.look} hairLag={hairLag} />
        </StyleCtx.Provider>
        <Brand />
      </svg>
    </AbsoluteFill>
  );
};

// F/G (Franco 2026-12-06): backgrounds generated with Cloudflare Workers AI
// @cf/black-forest-labs/flux-1-schnell (Apache-2.0; no text, no logo, no person: bible §9.1, §9.3);
// Huang (CH05, as drawn in the video), the Nvidia mark and the name are placed in code.
const GEN: Record<'F' | 'G' | 'H', {bg: string; x: number; ground: number; scale: number; brand: [number, number, number]}> = {
  F: {bg: 'thumb/gen/city_flux1schnell.jpg', x: 960, ground: 1560, scale: 1.3, brand: [455, 45, 1]},
  H: {bg: 'thumb/gen/tower_flux1schnell.jpg', x: 300, ground: 1560, scale: 1.15, brand: [0, 0, 1]},
  G: {bg: 'thumb/gen/workshop_flux1schnell.jpg', x: 300, ground: 1480, scale: 1.2, brand: [700, 760, 1]},
};
const Gen: React.FC<{v: 'F' | 'G' | 'H'}> = ({v}) => {
  const g = GEN[v];
  const a = makeActor({id: 'CH05', cast: 'CH05', look: '2024–26', x: g.x, ground: g.ground, scale: g.scale, tw: v === 'G' ? 0.35 : 0, actions: []});
  const positions: Record<string, [number, number]> = {CH05: solve(evaluate(standPose(a.spec.x, a.spec.tw), a.clips, 0, a.build), a.build).head};
  const {pose, joints, hairLag} = poseOf(a, 0, {voice, positions, tones: {}});
  return (
    <AbsoluteFill>
      <Img src={staticFile(g.bg)} style={{position: 'absolute', width: 1280, height: 720}} />
      <svg viewBox="0 0 1920 1080" width={1280} height={720} style={{position: 'absolute'}}>
        {v === 'G' && <rect x={0} y={0} width={1920} height={1080} fill="url(#fadeG)" />}
        <defs><linearGradient id="fadeG" x1="0" y1="0" x2="0" y2="1"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.7} /></linearGradient></defs>
        <StyleCtx.Provider value={STYLES.A}>
          <Figure id="CH05" pose={pose} j={joints} b={a.build} look={a.look} hairLag={hairLag} />
        </StyleCtx.Provider>
        {v === 'H' ? (
          <g>
            <NvMark x={868} y={470} s={1.1} />
            <text x={1890} y={1040} textAnchor="end" fontFamily="Caveat Brush" fontSize={200} fill="#fff" stroke={INK} strokeWidth={24} paintOrder="stroke" strokeLinejoin="round" transform="rotate(-3 1550 980)">NVIDIA</text>
          </g>
        ) : v === 'F' ? <Brand /> : (
          <g>
            <NvMark x={1215} y={30} s={0.62} />
            <text x={1890} y={150} textAnchor="end" fontFamily="Caveat Brush" fontSize={160} fill="#fff" stroke={INK} strokeWidth={20} paintOrder="stroke" strokeLinejoin="round" transform="rotate(-2 1500 100)">NVIDIA</text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};


// R1-R3 (Franco 2026-12-07, after 342 impressions / 4 views on H): "Huang smiling, holding a graphics
// card on top of a tower, in front of the other builders", text "THE RISE OF NVIDIA". Backgrounds: Cloudflare
// Workers AI flux-1-schnell (D-75: no person, text or logo in the generation); Huang (CH05 as drawn in the video,
// smile and raised arm set in code), the card (generic, drawn in the channel's line), the mark and the words in code.
const GpuCard: React.FC<{x: number; y: number; s: number; rot: number; flip?: boolean}> = ({x, y, s, rot, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${flip ? -rot : rot}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={210} cy={-60} rx={330} ry={200} fill={NV_GREEN} opacity={0.28} />
    {/* bracket and PCB edge */}
    <path d="M -24 -118 L -2 -118 L -2 26 L -24 26 Z" fill="#b8bec6" stroke={INK} strokeWidth={8} />
    <path d="M 30 14 L 380 14 L 380 34 L 30 34 Z" fill="#1f6f3a" stroke={INK} strokeWidth={7} />
    {Array.from({length: 12}).map((_, k) => <rect key={k} x={60 + k * 22} y={30} width={12} height={14} fill="#e0b84a" stroke={INK} strokeWidth={3} />)}
    {/* shroud */}
    <rect x={0} y={-130} width={420} height={148} rx={22} fill="#2b3038" stroke={INK} strokeWidth={10} />
    <path d="M 14 -16 L 406 -16" stroke={NV_GREEN} strokeWidth={12} strokeLinecap="round" />
    {[110, 300].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={-62} r={56} fill="#15181d" stroke={INK} strokeWidth={8} />
        {Array.from({length: 7}).map((_, k) => <path key={k} d={`M ${cx} ${-62} q 30 -20 44 ${-8}`} transform={`rotate(${k * 51} ${cx} ${-62})`} stroke="#8b939e" strokeWidth={7} fill="none" strokeLinecap="round" />)}
        <circle cx={cx} cy={-62} r={14} fill={NV_GREEN} stroke={INK} strokeWidth={5} />
      </g>
    ))}
    <path d="M 30 -112 L 170 -116" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} />
  </g>
);
const Sparks: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g stroke="#fff" strokeWidth={9} strokeLinecap="round">
    {[-150, -110, -70, -30, 10].map((a, k) => {
      const t = (a * Math.PI) / 180;
      return <path key={k} d={`M ${x + Math.cos(t) * r} ${y + Math.sin(t) * r} L ${x + Math.cos(t) * (r + 55)} ${y + Math.sin(t) * (r + 55)}`} />;
    })}
  </g>
);
type RiseV = 'R1' | 'R2' | 'R3';
const RISE: Record<RiseV, {bg: string; dim: string; x: number; ground: number; scale: number; text: 'right' | 'top'}> = {
  R1: {bg: 'thumb/gen/rise_night_flux1schnell.jpg', dim: 'rgba(5,10,20,0.25)', x: 520, ground: 1330, scale: 1.0, text: 'right'},
  R2: {bg: 'thumb/gen/rise_dawn_flux1schnell.jpg', dim: 'rgba(20,10,0,0.12)', x: 560, ground: 1330, scale: 1.0, text: 'right'},
  R3: {bg: 'thumb/gen/rise_clouds_flux1schnell.jpg', dim: 'rgba(0,10,30,0.05)', x: 1400, ground: 1330, scale: 1.0, text: 'right'},
};
const Rise: React.FC<{v: RiseV}> = ({v}) => {
  const g = RISE[v];
  const flip = v === 'R3';
  const a = makeActor({id: 'CH05', cast: 'CH05', look: '2024–26', x: g.x, ground: g.ground, scale: g.scale, tw: 0, actions: []});
  const positions: Record<string, [number, number]> = {CH05: solve(evaluate(standPose(a.spec.x, a.spec.tw), a.clips, 0, a.build), a.build).head};
  const {pose} = poseOf(a, 0, {voice, positions, tones: {}});
  // the face and the raised arm (set here: a still, no clip)
  const [bl, br] = BROWS.raised;
  pose.bL = bl; pose.bR = br; pose.smile = 1; pose.open = 0.22; pose.round = 0; pose.blink = 0; pose.ex = flip ? -0.3 : 0.3; pose.ey = -0.2;
  pose.tilt = flip ? 4 : -4; pose.lean = flip ? 2 : -2;
  if (flip) { pose.hL = [-130, -135]; pose.handL = 'hold'; } else { pose.hR = [130, -135]; pose.handR = 'hold'; }
  pose.hL = flip ? pose.hL : [-40, 150];
  pose.hR = flip ? [40, 150] : pose.hR;
  const joints = solve(pose, a.build);
  const hand = flip ? joints.haL : joints.haR;
  const words = flip ? {x: 70, anchor: 'start' as const} : {x: 1880, anchor: 'end' as const};
  return (
    <AbsoluteFill>
      <Img src={staticFile(g.bg)} style={{position: 'absolute', width: 1280, height: 720}} />
      <AbsoluteFill style={{background: g.dim}} />
      <svg viewBox="0 0 1920 1080" width={1280} height={720} style={{position: 'absolute'}}>
        <Sparks x={hand[0] + (flip ? -260 : 260)} y={hand[1] - 200} r={210} />
        <GpuCard x={hand[0] + (flip ? 12 : -12)} y={hand[1] + 40} s={flip ? 1.0 : 1.15} rot={-28} flip={flip} />
        <StyleCtx.Provider value={STYLES.A}>
          <Figure id="CH05" pose={pose} j={joints} b={a.build} look={a.look} hairLag={0} />
        </StyleCtx.Provider>
        <g transform={`translate(0 ${flip ? -50 : 0}) rotate(-3 ${words.x} 400)`}>
          <text x={words.x} y={470} textAnchor={words.anchor} fontFamily="Caveat Brush" fontSize={150} fill="#fff" stroke={INK} strokeWidth={22} paintOrder="stroke" strokeLinejoin="round">THE RISE</text>
          <text x={words.x} y={600} textAnchor={words.anchor} fontFamily="Caveat Brush" fontSize={110} fill="#fff" stroke={INK} strokeWidth={18} paintOrder="stroke" strokeLinejoin="round">OF</text>
          <text x={words.x} y={800} textAnchor={words.anchor} fontFamily="Caveat Brush" fontSize={230} fill={NV_GREEN} stroke={INK} strokeWidth={28} paintOrder="stroke" strokeLinejoin="round">NVIDIA</text>
        </g>
        <NvMark x={flip ? 90 : 1580} y={80} s={0.9} />
      </svg>
    </AbsoluteFill>
  );
};

export const Thumbnail: React.FC<{variant: 'A' | 'B' | 'C' | 'D' | 'E' | 'E2' | 'F' | 'G' | 'H' | RiseV}> = ({variant}) =>
  variant === 'R1' || variant === 'R2' || variant === 'R3' ? <Rise v={variant} /> : variant === 'A' ? <A /> : variant === 'B' ? <B /> : variant === 'C' ? <C /> : variant === 'D' ? <D /> : variant === 'E2' ? <E2 /> : variant === 'F' || variant === 'G' || variant === 'H' ? <Gen v={variant} /> : <E />;
