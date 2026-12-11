// 002-anthropic, hook 0–5 s animation test (Franco: "the first 5 s animated", 2026-12-11).
// hook_workshop.md rows 0–4 s and 4–7 s, compressed to 5 s: IPO day on a drawn exchange floor (0–3 s),
// freeze frame at 3.0 s, photo-print frame + Dutch tilt ~4° + punch-in (3.0–3.8 s), callout arrow and label (3.8–5.0 s).
// Everything is coded in the channel's line (no image generator); generic extras, no real logo (the name is
// hand-lettered, D-55); the price comes from facts.json (F001 IPO price → F011 first trade). Audio files are
// git-ignored (public/hook002/, made by hand with ffmpeg from the Freesound CC0 previews); the sounds and their licences are listed in the session report.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, getStaticFiles} from 'remotion';
import {StyleCtx} from '../../lib/style';
import {lookStyle, mix, V2} from '../../lib/look';
import {Ink} from '../../components/Ink';
import {handRect, handLine, smoothOpen, rand} from '../../lib/geom';
import {Figure, FigLook, FigLight, headRY, HANDS_V3} from '../../anim/Figure';
import {standPose, solve, Build, Pose, EXPRESSIONS, clamp, lerp} from '../../anim/rig';
import {HairStyle, Outfit} from '../../components/Character';
import colourScript from '../../../../../videos/002-anthropic/02_story/colour_script.json';
import factsJson from '../../../../../videos/002-anthropic/01_research/facts.json';

export const HOOK_OPEN_FRAMES = 150; // 5.0 s at 30 fps
const FREEZE = 90; // 3.0 s
const JUMP = 54; // 1.8 s: the price jumps (N0151)
const W = 1920;
const H = 1080;

const fact = (id: string) => (factsJson as any).facts.find((x: any) => x.id === id);
const IPO_PRICE = fact('F001').value as number; // 83.00
const FIRST_TRADE = fact('F011').value as number; // 111.50

const S01 = (colourScript as any).sections.find((s: any) => s.id === 'S01');
const FIGURE = (colourScript as any).money_colour as string; // cobalt, figures only
const STYLE = lookStyle('A', {key: S01.key, accent: S01.accent, light: S01.light, mood: S01.mood, day: false}, FIGURE, true);
const ACCENT = S01.accent as string; // #ffd9a0
const INK = '#2b1a12';
const PAPER = '#f6f0e2';
const BOARD = '#11181b';

// ---------- easing ----------
const easeOut = (t: number, k = 3) => 1 - Math.pow(1 - clamp(t), k);
const easeInOut = (t: number) => {
  const u = clamp(t);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
};
const seg = (f: number, a: number, b: number) => clamp((f - a) / (b - a));

// ---------- camera ----------
// 0–3 s: subtle drift (slow push-in and pan). Frozen at the freeze frame.
const cam = (f: number) => {
  const t = Math.min(f, FREEZE - 1) / 30;
  return {z: 1.03 + 0.012 * t, dx: -10 * t, dy: -4 * t};
};
const camTransform = (f: number) => {
  const c = cam(f);
  return `translate(${W / 2} ${H / 2}) scale(${c.z}) translate(${-W / 2 + c.dx} ${-H / 2 + c.dy})`;
};
const toPrint = (p: [number, number]): [number, number] => {
  const c = cam(FREEZE - 1);
  return [(p[0] - W / 2 + c.dx) * c.z + W / 2, (p[1] - H / 2 + c.dy) * c.z + H / 2];
};

// ---------- the set: a generic exchange floor (no real logo, no real name) ----------
const BX0 = 470;
const BX1 = 1450;
const BY0 = 92;
const BY1 = 520;
const NAME_AT: [number, number] = [960, 410]; // "Anthropic" lettering (world)

const SetBack: React.FC<{f: number}> = ({f}) => {
  const s = STYLE;
  const wallTop = mix(s.wall, '#000000', 0.18);
  return (
    <g>
      <defs>
        <linearGradient id="h2wall" x1={0} y1={0} x2={0} y2={1}>
          <stop offset={0} stopColor={wallTop} />
          <stop offset={1} stopColor={s.wall} />
        </linearGradient>
        <radialGradient id="h2glow" cx={0.5} cy={0.32} r={0.62}>
          <stop offset={0} stopColor={ACCENT} stopOpacity={0.34} />
          <stop offset={1} stopColor={ACCENT} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="url(#h2wall)" />
      {/* video wall panels behind the board */}
      {Array.from({length: 9}).map((_, i) => (
        <Ink key={`p${i}`} d={handRect(-60 + i * 230, 60, 214, 520, 3, 40 + i)} fill={mix(s.wall, '#000000', 0.3)} w={5} />
      ))}
      <rect x={-200} y={-200} width={W + 400} height={1000} fill="url(#h2glow)" />
      {/* side screens: rising scribbled lines, no numbers */}
      {[0, 1].map((k) => {
        const x = k ? 1530 : 40;
        const pts: [number, number][] = Array.from({length: 7}).map((_, i) => [x + 30 + i * 52, 470 - i * 38 - rand(i + k * 9) * 40]);
        return (
          <g key={`ss${k}`}>
            <Ink d={handRect(x, 150, 360, 360, 3, 70 + k)} fill={BOARD} w={8} />
            {[0, 1, 2].map((r) => <path key={r} d={handLine(x + 30, 220 + r * 90, x + 330, 220 + r * 90, 2, 80 + r)} stroke="#3a4a50" strokeWidth={3} fill="none" />)}
            <path d={smoothOpen(pts, 3, 90 + k)} stroke={k ? '#dfe3d3' : '#b8613f'} strokeWidth={7} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      {/* floor */}
      <Ink d={handRect(-120, 820, W + 240, 400, 4, 11)} fill={s.floor} w={8} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={`fl${i}`} d={handLine(-100 + i * 330, 830, -400 + i * 420, 1100, 3, 20 + i)} stroke={s.floorShade} strokeWidth={6} fill="none" />
      ))}
      {/* the big board frame */}
      <Ink d={handRect(BX0 - 18, BY0 - 18, BX1 - BX0 + 36, BY1 - BY0 + 36, 4, 5)} fill={s.prop} w={9} />
      <Ink d={handRect(BX0, BY0, BX1 - BX0, BY1 - BY0, 3, 6)} fill={BOARD} w={7} />
      {/* ticker band under the board */}
      <Ink d={handRect(-120, 560, W + 240, 70, 3, 12)} fill={BOARD} w={7} />
      {/* bunting */}
      <path d={smoothOpen([[-40, 30], [480, 70], [960, 40], [1440, 70], [1960, 30]], 0, 3)} stroke={INK} strokeWidth={4} fill="none" />
      {Array.from({length: 22}).map((_, i) => {
        const x = -20 + i * 92;
        const y = 30 + 30 * Math.abs(Math.sin(((x + 40) / 2000) * Math.PI * 2)) + 6;
        const c = [ACCENT, '#b8613f', '#dfe3d3', '#e2b43c'][i % 4];
        return <Ink key={`b${i}`} d={`M ${x - 20} ${y} L ${x + 20} ${y + 2} L ${x} ${y + 44} Z`} fill={c} w={3} />;
      })}
    </g>
  );
};

// text on the board and the ticker band, kept out of the deformation pass so it stays crisp
const BoardText: React.FC<{f: number}> = ({f}) => {
  // N0151 (Franco): the IPO price (F001), then a straight jump to the first trade (F011) at 1.8 s, no values in between
  const price = f < JUMP ? IPO_PRICE : FIRST_TRADE;
  const pop = f >= JUMP ? 1 + 0.25 * (1 - seg(f, JUMP, JUMP + 8)) : 1;
  const scroll = (f * 9) % 520;
  return (
    <g>
      <text x={960} y={160} textAnchor="middle" fontFamily="Shantell Sans" fontWeight={800} fontSize={34} fill="#dfe3d3" letterSpacing={6}>NEW LISTING</text>
      <text x={960} y={335} textAnchor="middle" fontFamily="Caveat Brush" fontSize={200} fill={PAPER}>ANT</text>
      <text x={NAME_AT[0]} y={NAME_AT[1] + 12} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={76} fill={ACCENT}>Anthropic</text>
      <text x={1075} y={492} textAnchor="end" fontFamily="Shantell Sans" fontWeight={800} fontSize={58} fill={FIGURE} transform={`translate(1075 475) scale(${pop}) translate(-1075 -475)`}>${price.toFixed(2)}</text>
      <path d="M 1092 486 L 1132 486 L 1112 450 Z" fill={FIGURE} />
      <g>
        {Array.from({length: 6}).map((_, i) => (
          <text key={i} x={-scroll + i * 520} y={608} fontFamily="Shantell Sans" fontWeight={800} fontSize={36} fill={ACCENT}>ANT ▲   ·   NEW LISTING   ·</text>
        ))}
      </g>
    </g>
  );
};

// ---------- the crowd: generic extras (no identifiable real person) ----------
const WARDROBE: [string, string][] = [
  ['#b8613f', '#96492c'], ['#4f7f73', '#3a6157'], ['#6b5a4a', '#55473a'], ['#e2b43c', '#c79a26'], ['#8b8fa0', '#6f7384'],
  ['#dfe3d3', '#c3c9b4'], ['#6a3f55', '#52304a'], ['#2e5a4a', '#22463a'], ['#c9cfb6', '#aab196'],
];
const HAIR = ['#2a1d16', '#3a2418', '#6a5038', '#1b1b1b', '#8a6a4a', '#b9a27a', '#5a5a5a'];
const HAIRSTYLE: HairStyle[] = ['short', 'side', 'bun', 'long', 'swept', 'bald', 'short', 'side'];
const OUTFIT: Outfit[] = ['jacket', 'hoodie', 'jacket', 'leather'];
const LIGHT: FigLight = {side: 1, shade: 0.22, rim: ACCENT, rimA: 0.4};

type Extra = {id: string; x: number; ground: number; scale: number; tw: number; kind: number; look: FigLook; seed: number};
const makeExtra = (i: number, x: number, ground: number, scale: number): Extra => {
  const r = (k: number) => rand(i * 17 + k);
  const [w, ws] = WARDROBE[Math.floor(r(1) * WARDROBE.length)];
  return {
    id: `x${i}`, x, ground, scale, tw: (r(2) - 0.5) * 0.4, kind: Math.floor(r(3) * 4), seed: i,
    look: {
      outfit: OUTFIT[Math.floor(r(4) * OUTFIT.length)], wardrobe: w, wardrobeShade: ws, hair: HAIR[Math.floor(r(5) * HAIR.length)],
      hairStyle: HAIRSTYLE[Math.floor(r(6) * HAIRSTYLE.length)], glasses: r(7) > 0.75 ? (r(8) > 0.5 ? 'round' : 'rect') : false,
      head: {w: 0.9 + r(9) * 0.2, h: 0.95 + r(10) * 0.12, square: 2 + r(11) * 0.8, taper: r(12) * 0.12}, bodyW: 0.9 + r(13) * 0.2, hands: HANDS_V3,
    },
  };
};
const BACK_ROW: Extra[] = [150, 360, 560, 770, 1150, 1360, 1560, 1770].map((x, i) => makeExtra(i, x + (rand(i + 50) - 0.5) * 40, 905, 0.4));
const FRONT_ROW: Extra[] = [120, 420, 720, 1020, 1320, 1620, 1890].map((x, i) => makeExtra(20 + i, x + (rand(i + 80) - 0.5) * 50, 1195, 0.56));

const cheerPose = (e: Extra, f: number): Pose => {
  const p = standPose(e.x, e.tw);
  const sp = 2 * Math.PI * (1.7 + rand(e.seed + 3) * 0.9) / 30;
  const ph = rand(e.seed + 4) * Math.PI * 2;
  const a = Math.sin(f * sp + ph);
  const b = Math.abs(Math.sin(f * sp * 1.1 + ph));
  const face = e.seed % 3 === 0 ? EXPRESSIONS.happy : EXPRESSIONS.laugh;
  const q: Pose = {...p, ...face, open: e.seed % 3 === 0 ? 0.7 + 0.3 * b : 1.1 + 0.4 * b, smile: 0.7, lid: 0.12, pupil: 1, blink: 0} as Pose;
  q.pelvis = 182 - 7 * b; // a small bounce
  q.handL = 'open';
  q.handR = 'open';
  if (e.kind === 0) {
    // both arms up, pumping
    q.hL = [-50 - 12 * a, -150 + 18 * a];
    q.hR = [50 + 12 * a, -150 + 18 * a];
    q.handL = q.handR = 'fist';
  } else if (e.kind === 1) {
    // wide V, waving
    q.hL = [-95 + 14 * a, -130 - 8 * a];
    q.hR = [95 + 14 * a, -130 + 8 * a];
  } else if (e.kind === 2) {
    // one arm up, the other clapping on the chest
    q.hR = [60 + 10 * a, -150 + 14 * a];
    q.hL = [70, 70];
    q.handR = 'fist';
  } else {
    // clapping, hands up in front
    const c = 0.5 + 0.5 * Math.sin(f * sp * 2 + ph);
    q.hL = [86 - 30 * c, -20];
    q.hR = [-86 + 30 * c, -20];
  }
  q.tilt = 4 * a;
  return q;
};

const CrowdRow: React.FC<{row: Extra[]; f: number}> = ({row, f}) => (
  <g>
    {row.map((e) => {
      const b: Build = {scale: e.scale, ground: e.ground, bodyW: e.look.bodyW, headRY: headRY(e.look.head)};
      const pose = cheerPose(e, f);
      const j = solve(pose, b);
      return (
        <g key={e.id}>
          <ellipse cx={e.x} cy={e.ground + 4} rx={120 * e.scale} ry={18 * e.scale} fill="#000" opacity={0.25} />
          <Figure id={e.id} pose={pose} j={j} b={b} look={e.look} light={LIGHT} />
        </g>
      );
    })}
  </g>
);

// ---------- confetti (falls from frame 0, stops dead at the freeze) ----------
const CONFETTI_COLOURS = [ACCENT, '#b8613f', '#f4efe2', '#e2b43c', '#dfe3d3', '#ffffff'];
const Confetti: React.FC<{f: number; n: number; seed: number; size: number}> = ({f, n, seed, size}) => (
  <g>
    {Array.from({length: n}).map((_, k) => {
      const r = (q: number) => rand(seed * 1000 + k * 13 + q);
      const v = (3.2 + r(1) * 3.5) * size;
      const y = ((r(2) * 1250 + f * v) % 1250) - 110;
      const x = -80 + r(3) * 2080 + 34 * Math.sin(f * (0.06 + r(4) * 0.06) + r(5) * 6.28);
      const rot = r(6) * 360 + f * (4 + r(7) * 8) * (r(8) > 0.5 ? 1 : -1);
      const flip = Math.cos(f * (0.15 + r(9) * 0.2) + r(10) * 6.28);
      const c = CONFETTI_COLOURS[Math.floor(r(11) * CONFETTI_COLOURS.length)];
      const w = (12 + r(12) * 8) * size;
      const h = (7 + r(13) * 4) * size;
      return (
        <g key={k} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(1 ${flip.toFixed(2)})`}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={c} stroke={INK} strokeWidth={1.4 * size} />
        </g>
      );
    })}
  </g>
);

// ---------- the callout arrow and its label (world coordinates, drawn on the print) ----------
const ARROW_PTS: [number, number][] = [[1350, 630], [1400, 560], [1365, 470], [1260, 415], [1165, 398]];
const Callout: React.FC<{f: number}> = ({f}) => {
  if (f < 115) return null;
  const p = easeInOut(seg(f, 115, 133));
  const h = easeOut(seg(f, 132, 138), 2);
  const lab = seg(f, 120, 138);
  const d = smoothOpen(ARROW_PTS, 0, 1);
  const tip = ARROW_PTS[ARROW_PTS.length - 1];
  // arrowhead: two strokes back along the last segment, ±32°
  const prev = ARROW_PTS[ARROW_PTS.length - 2];
  const ang = Math.atan2(prev[1] - tip[1], prev[0] - tip[0]);
  const head = (sgn: number) => {
    const a = ang + sgn * 0.56;
    const L = 46 * h;
    return `M ${tip[0]} ${tip[1]} L ${tip[0] + Math.cos(a) * L} ${tip[1] + Math.sin(a) * L}`;
  };
  const stroke = (w: number, c: string, dash = true) => ({
    stroke: c, strokeWidth: w, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
    ...(dash ? {pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - p} : {}),
  });
  const LX = 1150;
  const LY = 680;
  return (
    <g>
      <path d={d} {...stroke(17, INK)} />
      <path d={d} {...stroke(9, ACCENT)} />
      {h > 0 && [-1, 1].map((sg) => (
        <g key={sg}>
          <path d={head(sg)} {...stroke(17, INK, false)} />
          <path d={head(sg)} {...stroke(9, ACCENT, false)} />
        </g>
      ))}
      {lab > 0 && (
        <g transform={`rotate(-3 ${LX + 180} ${LY})`}>
          <defs>
            <clipPath id="h2lab">
              <rect x={LX - 20} y={LY - 70} width={(400 + 40) * easeOut(lab, 2)} height={120} />
            </clipPath>
          </defs>
          <path d={handRect(LX - 22, LY - 52, 404, 76, 2, 31)} fill={PAPER} stroke={INK} strokeWidth={4} opacity={clamp(lab * 4)} />
          <g clipPath="url(#h2lab)">
            <text x={LX} y={LY + 6} fontFamily="Caveat Brush" fontSize={56} fill={INK}>This is Anthropic</text>
          </g>
        </g>
      )}
    </g>
  );
};

// ---------- the scene (frozen after FREEZE) ----------
const Scene: React.FC<{f: number; real: number}> = ({f, real}) => (
  <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>
    <defs>
      {/* D-84 Q9 (v2): fixed deformation pass on the coded set, characters untouched */}
      <filter id="h2deform" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency="0.008 0.011" numOctaves={2} seed={21} />
        <feDisplacementMap in="SourceGraphic" scale={V2.deform} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
    <g transform={camTransform(f)}>
      <g filter="url(#h2deform)">
        <SetBack f={f} />
      </g>
      <BoardText f={f} />
      <Confetti f={f} n={70} seed={2} size={0.7} />
      <CrowdRow row={BACK_ROW} f={f} />
      <CrowdRow row={FRONT_ROW} f={f} />
      <Confetti f={f} n={95} seed={1} size={1.15} />
    </g>
  </svg>
);

// ---------- the table under the print ----------
const Table: React.FC = () => {
  const base = mix(S01.key, '#3a2a20', 0.45);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <defs>
        <radialGradient id="h2lamp" cx={0.42} cy={0.35} r={0.75}>
          <stop offset={0} stopColor={ACCENT} stopOpacity={0.22} />
          <stop offset={1} stopColor="#000" stopOpacity={0.25} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={base} />
      {Array.from({length: 16}).map((_, i) => (
        <path key={i} d={smoothOpen([[-50, 40 + i * 70], [600, 52 + i * 70 + rand(i) * 20], [1300, 34 + i * 70], [1990, 48 + i * 70]], 6, 60 + i)}
          stroke={mix(base, '#000000', 0.25)} strokeWidth={3} fill="none" opacity={0.6} />
      ))}
      <rect width={W} height={H} fill="url(#h2lamp)" />
    </svg>
  );
};

// ---------- the flag (screen space, from the first frame; same card as 001's reconstruction card) ----------
const FLAG = 'Illustration';
const Flag: React.FC = () => (
  <>
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <path d={handRect(36, 30, Math.min(90 + FLAG.length * 15.5, 1150), 64, 2, 7)} fill={PAPER} stroke={INK} strokeWidth={4} />
    </svg>
    <div style={{position: 'absolute', left: 62, top: 41, fontFamily: 'Caveat Brush', fontSize: 32, color: INK, whiteSpace: 'nowrap'}}>{FLAG}</div>
  </>
);

// ---------- composition ----------
const BORDER = 46;
export const HookOpen: React.FC<{audio?: boolean; frame?: number}> = ({audio = true, frame}) => {
  const cur = useCurrentFrame();
  const real = frame ?? cur; // the story reel passes its own frame (002 block C)
  const f = Math.min(real, FREEZE - 1); // freeze frame: the scene stops dead
  const frozen = real >= FREEZE;
  // print move: reveal (scale down + tilt), then punch-in to the board name
  // 3.0–3.27 s print reveal, 3.27–3.43 s the print lies on the table, 3.43–3.83 s punch-in (ease-out), then a slow push
  const rv = easeOut(seg(real, FREEZE, FREEZE + 8), 3);
  const pi = easeOut(seg(real, FREEZE + 13, FREEZE + 25), 3);
  const hold = seg(real, FREEZE + 25, HOOK_OPEN_FRAMES);
  const target = toPrint([1010, 383]); // near the board name; the print's top edge stays in frame
  const S = lerp(lerp(1, 0.8, rv), 1.32, pi) + 0.03 * hold;
  const R = -4 * rv;
  const P: [number, number] = [lerp(W / 2, target[0], pi), lerp(H / 2, target[1], pi)];
  const flash = frozen ? 1 - seg(real, FREEZE, FREEZE + 6) : 0;
  // Franco (2026-12-11): the print turns grey, an old moment; the arrow and label stay in colour (drawn today)
  const grey = frozen ? easeOut(seg(real, FREEZE + 4, FREEZE + 20), 2) : 0;
  const files = getStaticFiles().map((x) => x.name);
  const has = (n: string) => audio && files.includes(`hook002/${n}`);
  return (
    <StyleCtx.Provider value={STYLE}>
      <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
        {frozen && <Table />}
        <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0',
          transform: `translate(${W / 2}px, ${H / 2}px) rotate(${R}deg) scale(${S}) translate(${-P[0]}px, ${-P[1]}px)`}}>
          {frozen && (
            <div style={{position: 'absolute', left: -BORDER, top: -BORDER, width: W + 2 * BORDER, height: H + 2 * BORDER, background: '#f7f3ea',
              boxShadow: `0 ${26 * rv}px ${60 * rv}px rgba(0,0,0,${0.6 * rv})`, borderRadius: 3}} />
          )}
          <div style={{position: 'absolute', inset: 0, overflow: 'hidden', filter: grey ? `grayscale(${grey}) sepia(${0.18 * grey}) contrast(${1 - 0.08 * grey}) brightness(${1 - 0.04 * grey})` : undefined}}>
            <Scene f={f} real={real} />
            {frozen && <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(125deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 40%)', opacity: rv}} />}
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
            <g transform={camTransform(f)}><Callout f={real} /></g>
          </svg>
        </div>
        {flash > 0 && <AbsoluteFill style={{background: '#fffaf0', opacity: 0.8 * flash}} />}
        <Flag />
        {has('crowd.wav') && <Sequence from={0} durationInFrames={FREEZE}><Audio src={staticFile('hook002/crowd.wav')} /></Sequence>}
        {has('bell.wav') && <Sequence from={2} durationInFrames={FREEZE - 2}><Audio src={staticFile('hook002/bell.wav')} /></Sequence>}
        {has('shutter.wav') && <Sequence from={FREEZE}><Audio src={staticFile('hook002/shutter.wav')} /></Sequence>}
        {has('pen.wav') && <Sequence from={115}><Audio src={staticFile('hook002/pen.wav')} /></Sequence>}
      </AbsoluteFill>
    </StyleCtx.Provider>
  );
};
