// 002-anthropic, G1 look frames (A3, block B session 7, 2026-12-11; Franco OK'd drawing them, N0150).
// Four key scenes of plan v3.2 (S01, S03, S09, S12), each in the two look options of colour_script.json:
//   option 1 "Print for the life, Lamp for the desk": S03 and S09 in C Print (section keys), S01 and S12 desk in A Lamp (look v2);
//   option 2 (001's arc, baseline) "Lamp, then Daylight": S01-S05 in Lamp, from S06 on in Daylight (B line, pale walls, figures on a dark panel).
// S01 is the hook's frozen grey print (HookOpen002, last frame): the same in both options (the desk is Lamp in both).
// Coded in the channel line, no image generator, no logo; figures in the figure colour, values read from facts.json.
// Render: npx remotion still src/index.ts Frame002-S12-1 out.png
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {StyleCtx, Style} from '../../lib/style';
import {lookStyle, mix, V2} from '../../lib/look';
import {Ink} from '../../components/Ink';
import {handRect, handLine, smoothOpen, ellipsePath, rand} from '../../lib/geom';
import {Figure, FigLight, HANDS_V3, LIGHT_DAY, LIGHT_LAMP, headRY} from '../../anim/Figure';
import {lookOf} from '../../anim/actor';
import {Build, EXPRESSIONS, Pose, solve, standPose} from '../../anim/rig';
import {HookOpen, HOOK_OPEN_FRAMES} from './HookOpen';
import colourScript from '../../../../../videos/002-anthropic/02_story/colour_script.json';
import factsJson from '../../../../../videos/002-anthropic/01_research/facts.json';

export const FRAME002_IDS = ['S01', 'S03', 'S09', 'S12'] as const;
type SceneId = (typeof FRAME002_IDS)[number];
type Opt = 1 | 2;

const W = 1920;
const H = 1080;
const INK = '#2b1a12';
const PAPER = '#f6f0e2';
const FIG = (colourScript as any).money_colour as string; // cobalt, figures only
const fact = (id: string) => (factsJson as any).facts.find((x: any) => x.id === id);
const bn = (v: number) => `$${v.toFixed(1)} billion`;
const NET_LOSS = bn(Math.abs(fact('F027').value) / 1000); // F027, USD m → $104.0 billion
const CHARGE = bn(fact('F145').value / 1e9); // F145 → $94.3 billion
const OP_CASH = `+$${(fact('F031').value as number).toFixed(1)} billion`; // F031

const section = (id: string) => (colourScript as any).sections.find((s: any) => s.id === id);
// which look each scene takes in each option
const lookFor = (id: SceneId, opt: Opt): {style: Style; lamp: boolean; name: string} => {
  const s = section(id);
  const day = opt === 2 && ['S09', 'S12'].includes(id);
  const print = opt === 1 && ['S03', 'S09'].includes(id);
  const p = {key: s.key, accent: s.accent, light: s.light, mood: s.mood, day};
  if (print) return {style: lookStyle('C', p, FIG, true), lamp: false, name: 'option 1 · Print (the life)'};
  if (day) return {style: lookStyle('AB', p, FIG, true), lamp: false, name: 'option 2 · Daylight (001 arc)'};
  return {style: lookStyle('A', p, FIG, true), lamp: true, name: opt === 1 ? 'option 1 · Lamp (the desk)' : 'option 2 · Lamp (001 arc)'};
};

// ---------- shared pieces ----------
const Flag: React.FC<{t: string}> = ({t}) => (
  <>
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <path d={handRect(36, 30, Math.min(90 + t.length * 15.5, 1150), 64, 2, 7)} fill={PAPER} stroke={INK} strokeWidth={4} />
    </svg>
    <div style={{position: 'absolute', left: 62, top: 41, fontFamily: 'Caveat Brush', fontSize: 32, color: INK, whiteSpace: 'nowrap'}}>{t}</div>
  </>
);
// the stamped amount in the corner of every chapter card (plan device, N0101) [F003]
const Stamp: React.FC = () => (
  <g transform="rotate(-8 1760 980)">
    <path d={handRect(1630, 940, 260, 80, 3, 91)} fill="none" stroke={FIG} strokeWidth={6} opacity={0.85} />
    <text x={1760} y={995} textAnchor="middle" fontFamily="Shantell Sans" fontWeight={800} fontSize={40} fill={FIG} opacity={0.85}>$81 BN</text>
  </g>
);
const Label: React.FC<{t: string; dark: boolean}> = ({t, dark}) => (
  <div style={{position: 'absolute', right: 30, bottom: 18, fontFamily: 'Inter', fontSize: 20, color: dark ? '#f4efe2' : INK, opacity: 0.7}}>{t}</div>
);
const Deform: React.FC = () => (
  <defs>
    <filter id="f2deform" x="-3%" y="-3%" width="106%" height="106%">
      <feTurbulence type="fractalNoise" baseFrequency="0.008 0.011" numOctaves={2} seed={21} />
      <feDisplacementMap in="SourceGraphic" scale={V2.deform} xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </defs>
);
const person = (id: string, cast: string, label: string, x: number, ground: number, scale: number, over: Partial<Pose>, light?: FigLight, back = false) => {
  const look = {...lookOf(cast, label), hands: HANDS_V3};
  const b: Build = {scale, ground, bodyW: look.bodyW, headRY: headRY(look.head)};
  const p: Pose = {...standPose(x, over.tw ?? 0), ...over} as Pose;
  return <Figure id={id} pose={p} j={solve(p, b)} b={b} look={look} light={light} back={back} />;
};

// ---------- S03 · the empty family workbench, late light (B03.01-B03.02; no person, no face of the father) ----------
const S03: React.FC<{s: Style; lamp: boolean}> = ({s, lamp}) => {
  const wb = mix(s.prop, s.wall, 0.35);
  const sun = lamp ? (s.light ?? '#ffd9a0') : '#fff4dc';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <Deform />
      <defs>
        <linearGradient id="s3sun" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={sun} stopOpacity={lamp ? 0.42 : 0.5} />
          <stop offset="1" stopColor={sun} stopOpacity={0} />
        </linearGradient>
      </defs>
      <g filter="url(#f2deform)">
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill={s.wall} />
        <rect x={-100} y={760} width={W + 200} height={500} fill={s.floor} />
        <path d={handLine(-100, 760, W + 100, 760, s.wobble, 3)} stroke={s.ink} strokeWidth={s.lineW} />
        {/* window on the left, low sun */}
        <Ink d={handRect(110, 150, 330, 400, s.wobble, 4)} fill={mix(s.window, sun, 0.4)} />
        <path d={handLine(275, 150, 275, 550, s.wobble, 5)} stroke={s.ink} strokeWidth={s.detailW} />
        <path d={handLine(110, 350, 440, 350, s.wobble, 6)} stroke={s.ink} strokeWidth={s.detailW} />
        {/* pegboard with tools, one hook empty */}
        <Ink d={handRect(760, 130, 760, 360, s.wobble, 7)} fill={mix(s.wallShade, s.prop, 0.15)} />
        {Array.from({length: 7}).map((_, r) => Array.from({length: 18}).map((_, c) => (
          <circle key={`${r}-${c}`} cx={790 + c * 41} cy={160 + r * 48} r={4} fill={mix(s.wallShade, '#000', 0.25)} />
        )))}
        <Ink d={`M 840 190 L 860 190 L 862 380 L 838 380 Z`} fill={s.propShade} />
        <Ink d={ellipsePath(850, 395, 24, 16, 1, 8)} fill={mix(s.propShade, '#000', 0.2)} />
        <Ink d={`M 950 180 L 1010 180 L 1000 230 L 985 420 L 975 420 L 960 230 Z`} fill={mix(s.prop, '#888', 0.5)} />
        <Ink d={`M 1080 200 Q 1150 170 1180 230 L 1160 240 Q 1140 210 1100 220 L 1105 410 L 1085 410 Z`} fill={mix(s.prop, '#666', 0.6)} />
        <Ink d={ellipsePath(1290, 300, 70, 70, 2, 9)} fill="none" w={s.detailW * 1.4} />
        <circle cx={1420} cy={200} r={6} fill={s.ink} />
        <path d={`M 1400 220 L 1440 220 L 1440 400 L 1400 400 Z`} fill="none" stroke={mix(s.wallShade, '#000', 0.12)} strokeWidth={3} strokeDasharray="10 8" />
        {/* workbench */}
        <Ink d={handRect(640, 560, 1000, 40, s.wobble, 10)} fill={wb} />
        <Ink d={handRect(670, 600, 50, 200, s.wobble, 11)} fill={mix(wb, '#000', 0.2)} />
        <Ink d={handRect(1560, 600, 50, 200, s.wobble, 12)} fill={mix(wb, '#000', 0.2)} />
        <Ink d={handRect(700, 690, 880, 22, s.wobble, 13)} fill={mix(wb, '#000', 0.15)} />
        {/* on the bench: a vice, a folded cloth, a mug left there */}
        <Ink d={handRect(700, 500, 120, 60, s.wobble, 14)} fill={mix(s.propShade, '#555', 0.5)} />
        <Ink d={handRect(1180, 530, 200, 30, s.wobble, 15)} fill={mix(s.wall, '#fff', 0.3)} />
        <Ink d={handRect(1440, 490, 60, 70, s.wobble, 16)} fill={mix(s.prop, s.wall, 0.6)} />
        {/* stool pushed in */}
        <Ink d={ellipsePath(1050, 640, 90, 22, 1, 17)} fill={s.propShade} />
        <path d={handLine(990, 650, 970, 800, s.wobble, 18)} stroke={s.ink} strokeWidth={s.lineW} />
        <path d={handLine(1110, 650, 1130, 800, s.wobble, 19)} stroke={s.ink} strokeWidth={s.lineW} />
        <path d={handLine(1050, 660, 1050, 800, s.wobble, 20)} stroke={s.ink} strokeWidth={s.lineW} />
        {/* dust in the light */}
        {Array.from({length: 26}).map((_, i) => <circle key={i} cx={420 + rand(i) * 900} cy={260 + rand(i + 40) * 420} r={2 + rand(i + 80) * 2.5} fill={sun} opacity={0.6} />)}
      </g>
      <path d="M 120 160 L 440 160 L 1500 1100 L 600 1100 Z" fill="url(#s3sun)" />
      {lamp && <rect width={W} height={H} fill="#000" opacity={0.1} />}
      {/* the chapter card, pinned */}
      <g transform="rotate(4 1720 150)">
        <path d={handRect(1600, 90, 240, 120, 2, 30)} fill={PAPER} stroke={INK} strokeWidth={4} />
        <circle cx={1720} cy={102} r={9} fill="#b8613f" stroke={INK} strokeWidth={3} />
        <text x={1720} y={180} textAnchor="middle" fontFamily="Caveat Brush" fontSize={66} fill={INK}>2006</text>
      </g>
      <Stamp />
    </svg>
  );
};

// ---------- S09 · the stubborn bug: a developer at night, the test turns green (B09.02, CH02) ----------
const S09: React.FC<{s: Style; lamp: boolean; day: boolean}> = ({s, lamp, day}) => {
  const screenX = 1010;
  const screenY = 300;
  const lines = ['$ fix the bug I chased all week', '  reading src/sync/queue.ts', '  editing 3 files', '  writing test_queue_retry', '$ run tests'];
  const light: FigLight = day ? LIGHT_DAY : {side: 1, shade: 0.3, rim: '#bff0d0', rimA: 0.45};
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <Deform />
      <g filter="url(#f2deform)">
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill={day ? s.wall : mix(s.wall, '#1d2530', lamp ? 0.2 : 0.42)} />
        {/* window: night city */}
        <Ink d={handRect(120, 120, 420, 360, s.wobble, 40)} fill={day ? s.window : '#26324a'} />
        {!day && Array.from({length: 18}).map((_, i) => <rect key={i} x={150 + rand(i) * 360} y={260 + rand(i + 9) * 190} width={14} height={18} fill="#ffd9a0" opacity={0.55} />)}
        <path d={handLine(330, 120, 330, 480, s.wobble, 41)} stroke={s.ink} strokeWidth={s.detailW} />
        {/* shelf with mugs and a plant */}
        <Ink d={handRect(1450, 200, 380, 22, s.wobble, 42)} fill={s.prop} />
        <Ink d={handRect(1480, 140, 50, 60, s.wobble, 43)} fill={mix(s.prop, s.wall, 0.5)} />
        <Ink d={ellipsePath(1700, 160, 46, 42, 2, 44)} fill="#5f8a5a" />
        {/* desk */}
        <Ink d={handRect(560, 760, 1400, 50, s.wobble, 45)} fill={s.prop} />
        <Ink d={handRect(600, 810, 46, 300, s.wobble, 46)} fill={s.propShade} />
        <Ink d={handRect(1860, 810, 46, 300, s.wobble, 47)} fill={s.propShade} />
        {/* mug */}
        <Ink d={handRect(1700, 680, 70, 80, s.wobble, 48)} fill={mix(s.wall, '#fff', 0.4)} />
        <path d="M 1770 700 Q 1800 720 1770 740" stroke={s.ink} strokeWidth={s.detailW} fill="none" />
      </g>
      {/* desk lamp cone (night only) */}
      {!day && <path d="M 1620 300 L 1680 300 L 1860 770 L 1380 770 Z" fill={s.light ?? '#ffe9b8'} opacity={lamp ? 0.18 : 0.14} />}
      {!day && <Ink d="M 1610 300 L 1630 260 L 1670 260 L 1690 300 Z" fill={s.propShade} />}
      {/* laptop: the screen faces the developer and us at three quarters */}
      <path d={`M ${screenX - 20} ${screenY - 20} L ${screenX + 560} ${screenY - 20} L ${screenX + 560} ${screenY + 400} L ${screenX - 20} ${screenY + 400} Z`} fill="#1a1d20" stroke={s.ink} strokeWidth={s.lineW} />
      <rect x={screenX} y={screenY} width={540} height={380} fill="#101418" />
      <ellipse cx={screenX + 270} cy={screenY + 200} rx={560} ry={420} fill="#7fd1a0" opacity={0.07} />
      {lines.map((t, i) => (
        <text key={i} x={screenX + 24} y={screenY + 48 + i * 42} fontFamily="monospace" fontSize={24} fill={i % 2 ? '#8fa3b0' : '#dfe3d3'}>{t}</text>
      ))}
      <rect x={screenX + 18} y={screenY + 262} width={500} height={56} fill="#1f6b3a" rx={6} />
      <text x={screenX + 36} y={screenY + 300} fontFamily="monospace" fontWeight={700} fontSize={28} fill="#c9ffd9">✓ test_queue_retry passed</text>
      <path d={`M ${screenX - 60} ${screenY + 400} L ${screenX + 600} ${screenY + 400} L ${screenX + 640} ${screenY + 450} L ${screenX - 100} ${screenY + 450} Z`} fill="#2a2e33" stroke={s.ink} strokeWidth={s.lineW} />
      {/* the developer (CH02), close medium shot, three quarters to the screen, the reveal face */}
      {person('dev', 'CH02', '2008 laptop', 620, 1260, 1.0, {...EXPRESSIONS.surprised, tw: 0.55, ex: 0.9, ey: 0.1, hR: [150, -10], hL: [40, 120], handR: 'open', handL: 'relax'} as Partial<Pose>, light)}
    </svg>
  );
};

// ---------- S12 · the loss: a paper tower, most of it a reflection in a mirror (B12.03, CH11 banker, CH03 investor) ----------
const S12: React.FC<{s: Style; lamp: boolean; day: boolean}> = ({s, lamp, day}) => {
  const tx = 960; // tower centre
  const desk = 720;
  const realTop = desk - 70; // the part on the desk (the rest of the loss)
  const top = 150; // the full tower: $104.0bn
  const mirror = {x: 760, y: 120, w: 400, h: desk - 70 - 120};
  const sheets = (y0: number, y1: number, seed: number, faded: boolean) => {
    const n = Math.round((y0 - y1) / 14);
    return Array.from({length: n}).map((_, i) => {
      const y = y0 - i * 14;
      const dx = (rand(seed + i) - 0.5) * 16;
      return <path key={i} d={handRect(tx - 120 + dx, y - 12, 240, 12, 1.5, seed + i)} fill={faded ? mix(PAPER, '#9fb9c8', 0.45) : PAPER} stroke={faded ? '#6f8794' : INK} strokeWidth={faded ? 2 : 3} opacity={faded ? 0.75 : 1} />;
    });
  };
  const light: FigLight = day ? LIGHT_DAY : LIGHT_LAMP;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <Deform />
      <g filter="url(#f2deform)">
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill={s.wall} />
        <rect x={-100} y={desk + 120} width={W + 200} height={400} fill={s.floor} />
        {/* the mirror on the wall behind the desk */}
        <Ink d={handRect(mirror.x - 26, mirror.y - 26, mirror.w + 52, mirror.h + 40, s.wobble, 60)} fill={s.propShade} />
        <rect x={mirror.x} y={mirror.y} width={mirror.w} height={mirror.h} fill={day ? '#dbe8ee' : '#8aa3ad'} />
      </g>
      {/* the tower: real sheets on the desk, the rest only inside the glass */}
      <clipPath id="s12glass"><rect x={mirror.x} y={mirror.y} width={mirror.w} height={mirror.h} /></clipPath>
      <g clipPath="url(#s12glass)">
        {sheets(realTop, top, 300, true)}
        {[0, 1, 2].map((k) => <path key={k} d={`M ${mirror.x + 40 + k * 120} ${mirror.y + mirror.h} L ${mirror.x + 160 + k * 120} ${mirror.y}`} stroke="#ffffff" strokeWidth={18 - k * 4} opacity={0.28} />)}
      </g>
      <g filter="url(#f2deform)">
        {/* desk */}
        <Ink d={handRect(300, desk, 1320, 46, s.wobble, 61)} fill={s.prop} />
        <Ink d={handRect(340, desk + 46, 40, 300, s.wobble, 62)} fill={s.propShade} />
        <Ink d={handRect(1540, desk + 46, 40, 300, s.wobble, 63)} fill={s.propShade} />
        {/* the prospectus, open */}
        <path d={handRect(1180, desk - 26, 300, 26, 1, 64)} fill={PAPER} stroke={INK} strokeWidth={3} />
      </g>
      {sheets(desk, realTop, 100, false)}
      {lamp && (
        <>
          <Ink d="M 560 -40 L 560 160" fill="none" w={s.detailW} />
          <Ink d="M 500 220 L 530 160 L 590 160 L 620 220 Z" fill={s.propShade} />
          <path d="M 500 220 L 620 220 L 860 760 L 260 760 Z" fill={s.light ?? '#ffd9a0'} opacity={0.2} />
        </>
      )}
      {/* labels: hand-lettered, figures in the figure colour (keys 1 and 2 of the beat) */}
      <path d={smoothOpen([[1180, 200], [1240, 175], [1300, 185]], 0, 1)} stroke={INK} strokeWidth={4} fill="none" />
      <g>
        <path d={handRect(1300, 130, 540, 120, 2, 70)} fill={PAPER} stroke={INK} strokeWidth={4} />
        <text x={1325} y={180} fontFamily="Kalam" fontWeight={700} fontSize={34} fill={INK}>net loss, nine months</text>
        <text x={1325} y={232} fontFamily="Shantell Sans" fontWeight={800} fontSize={44} fill={FIG}>{NET_LOSS}</text>
      </g>
      <g>
        <path d={handRect(80, 200, 600, 160, 2, 71)} fill={PAPER} stroke={INK} strokeWidth={4} />
        <text x={105} y={250} fontFamily="Kalam" fontWeight={700} fontSize={32} fill={INK}>in the mirror: an accounting charge</text>
        <text x={105} y={300} fontFamily="Shantell Sans" fontWeight={800} fontSize={44} fill={FIG}>{CHARGE}</text>
        <text x={105} y={342} fontFamily="Kalam" fontSize={28} fill={INK}>no cash went out for it</text>
        <path d={smoothOpen([[680, 280], [720, 270], [770, 280]], 0, 2)} stroke={INK} strokeWidth={4} fill="none" />
      </g>
      {/* the two characters: the investor (CH03) shocked, the banker (CH11) calm, pointing at the note */}
      {person('inv', 'CH03', '1995–1999', 420, 1100, 0.72, {...EXPRESSIONS.shocked, tw: 0.45, ex: 0.7, hL: [-40, 20], hR: [50, -40], handL: 'open', handR: 'open'} as Partial<Pose>, light)}
      {person('bnk', 'CH11', '2022', 1500, 1100, 0.72, {...EXPRESSIONS.determined, tw: -0.5, ex: -0.6, hL: [-150, -30], handL: 'point'} as Partial<Pose>, light)}
      {/* on screen only, a corner card [F031] */}
      <g>
        <path d={handRect(1380, 900, 500, 110, 2, 72)} fill={day ? 'rgba(16,22,25,0.82)' : PAPER} stroke={INK} strokeWidth={4} />
        <text x={1400} y={945} fontFamily="Kalam" fontWeight={700} fontSize={28} fill={day ? '#f4efe2' : INK}>operating cash flow, nine months</text>
        <text x={1400} y={992} fontFamily="Shantell Sans" fontWeight={800} fontSize={38} fill={FIG}>{OP_CASH}</text>
      </g>
    </svg>
  );
};

export const Frame002: React.FC<{scene: SceneId; opt: Opt}> = ({scene, opt}) => {
  if (scene === 'S01') return <HookOpen audio={false} />;
  const L = lookFor(scene, opt);
  const day = opt === 2 && ['S09', 'S12'].includes(scene);
  const dark = L.lamp;
  return (
    <StyleCtx.Provider value={L.style}>
      <AbsoluteFill style={{background: L.style.wall, overflow: 'hidden'}}>
        {scene === 'S03' && <S03 s={L.style} lamp={L.lamp} />}
        {scene === 'S09' && <S09 s={L.style} lamp={L.lamp} day={day} />}
        {scene === 'S12' && <S12 s={L.style} lamp={L.lamp} day={day} />}
        {scene === 'S09' && <Flag t="Reconstruction — illustration, fictional developer" />}
        {scene === 'S12' && <Flag t="Illustration — fictional banker and investor" />}
        <Label t={`${scene} · ${L.name}`} dark={dark} />
      </AbsoluteFill>
    </StyleCtx.Provider>
  );
};
export const FRAME002_S01_AT = HOOK_OPEN_FRAMES - 1;
