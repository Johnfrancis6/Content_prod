import React from 'react';
import {useStyle} from '../lib/style';
import {mix} from '../lib/look';
import {ellipsePath, handLine, handRect, rand} from '../lib/geom';
import {Ink} from '../components/Ink';
import {Wall, Window, Lamp, Door, FLOOR} from './Sets2';
import {clamp, ease, easeInOut, lerp} from './rig';
import {FactView, formatFact} from '../reel/BlockFrame';
import {asOfText, countedText} from './Inserts';

// Sets, props and inserts for S07-S13 of story reel v2 (session 06e). Same line, depths and slight deformation as
// Sets2/Sets3 (D-30, D-41, D-50, D-53). Light is steady (D-62): screens, LEDs and signs glow at a fixed level; only
// things that really move (fans, a coin, a curve being drawn) move. No logo anywhere; names are hand-lettered.

const BIG = {x: -500, y: -300, w: 2920, h: 1680};

export const SET4 = ['bedroom', 'rigs', 'letters', 'hearing', 'arcadestreet', 'arcade'];
export const NO_FLOOR4 = ['arcadestreet'];

// a computer fan seen from the side of the case: a ring and three blades turning (motion, not light)
const Fan: React.FC<{x: number; y: number; r: number; f: number; speed?: number; glow?: string}> = ({x, y, r, f, speed = 9, glow}) => {
  const s = useStyle();
  const a = (f * speed) % 360;
  return (
    <g>
      {glow && <circle cx={x} cy={y} r={r * 1.25} fill={glow} opacity={0.12} />}
      <circle cx={x} cy={y} r={r} fill="#14181c" stroke={s.ink} strokeWidth={4} />
      <g transform={`translate(${x} ${y}) rotate(${a})`}>
        {[0, 120, 240].map((b) => <path key={b} transform={`rotate(${b})`} d={`M 0 0 Q ${r * 0.5} ${-r * 0.15} ${r * 0.85} ${r * 0.1} Q ${r * 0.4} ${r * 0.3} 0 0 Z`} fill="#4a525a" opacity={0.9} />)}
      </g>
      <circle cx={x} cy={y} r={r * 0.18} fill="#2a3036" />
    </g>
  );
};

// the training run on the bedroom screen: a loss curve drawn slowly left to right
const TrainingScreen: React.FC<{x: number; y: number; w: number; h: number; k: number}> = ({x, y, w, h, k}) => {
  const pts: string[] = [];
  const n = Math.max(2, Math.round(60 * k));
  for (let i = 0; i < n; i++) {
    const u = i / 59;
    const v = 0.85 * Math.exp(-u * 3.2) + 0.1 + (rand(i) - 0.5) * 0.04;
    pts.push(`${x + 20 + u * (w - 40)},${y + 20 + (1 - v) * (h - 40) * 0.95}`);
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#0f2a2c" />
      {[0.25, 0.5, 0.75].map((g) => <path key={g} d={`M ${x + 14} ${y + h * g} L ${x + w - 14} ${y + h * g}`} stroke="#7fd1c7" strokeWidth={1.5} opacity={0.2} />)}
      <polyline points={pts.join(' ')} fill="none" stroke="#7fd1c7" strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
};

export const SetBack4: React.FC<{kind: string; f: number; lamp: number; day: boolean; t: number; sc: any}> = ({kind, f, lamp, t, sc}) => {
  const s = useStyle();
  const W = s.wobble;
  switch (kind) {
    case 'bedroom': {
      // Krizhevsky's bedroom at night (F080): bed, posters without text, desk, the screen's steady glow, the computer's two fans
      const k = sc?.train ? clamp((t - sc.train[0]) / (sc.train[1] - sc.train[0])) : 0.5;
      return (
        <g>
          <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill={mix('#26324a', s.wall, 0.35)} />
          <Window x={1240} y={170} w={300} h={300} light="#9fb6d8" lightK={0.08} to={1000} />
          <circle cx={1440} cy={250} r={28} fill="#e9eef5" opacity={0.7} />
          {[[200, 220, 160, 220, '#5e3a5a'], [400, 260, 120, 160, '#3a5e5a']].map(([x, y, w, h, c], i) => <Ink key={i} d={handRect(x as number, y as number, w as number, h as number, W, 1200 + i)} fill={c as string} w={s.detailW * 0.7} />)}
          {/* bed on the right */}
          <Ink d={handRect(1500, 640, 520, 230, W, 1210)} fill={mix('#4a5e8a', s.wall, 0.2)} />
          <Ink d={handRect(1560, 600, 150, 60, W, 1211)} fill="#d9d2c0" w={s.detailW * 0.7} />
          <Ink d={handRect(1480, 520, 40, 360, W, 1212)} fill={s.propShade} w={s.detailW} />
          {/* desk, monitor, steady screen glow */}
          <ellipse cx={700} cy={560} rx={420} ry={260} fill="#7fd1c7" opacity={0.1} />
          <Ink d={handRect(520, 400, 360, 250, W, 1220)} fill="#1a1d20" />
          <TrainingScreen x={540} y={420} w={320} h={200} k={k} />
          <Ink d={handRect(680, 650, 40, 50, W, 1221)} fill={s.propShade} w={s.detailW * 0.8} />
          <Lamp x={430} lamp={lamp} low={420} reach={260} />
        </g>
      );
    }
    case 'rigs': {
      // a garage of mining rigs (S09): open frames of cards, fans turning, small LEDs at a steady level (D-62)
      return (
        <g>
          <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill={mix('#2a1f2e', s.wall, 0.25)} />
          {Array.from({length: 9}).map((_, i) => <path key={i} d={handLine(-100, 120 + i * 26, 2100, 120 + i * 26, 1, 1300 + i)} stroke="#1a141c" strokeWidth={3} opacity={0.5} />)}
          {[120, 700, 1280].map((x0, r) => (
            <g key={x0}>
              {[250, 470, 690].map((y0, j) => (
                <g key={y0}>
                  <Ink d={handRect(x0, y0, 520, 14, W, 1310 + r * 9 + j)} fill="#6d737a" w={s.detailW * 0.7} />
                  {Array.from({length: 6}).map((_, c) => (
                    <g key={c}>
                      <Ink d={handRect(x0 + 18 + c * 82, y0 - 150, 22, 150, 1.5, 1330 + r * 60 + j * 10 + c)} fill="#2f3a44" w={2.5} />
                      <circle cx={x0 + 29 + c * 82} cy={y0 - 16} r={4} fill={c % 2 ? '#c2577a' : '#7fd1c7'} opacity={0.85} />
                    </g>
                  ))}
                  {[0, 1, 2].map((c) => <Fan key={c} x={x0 + 90 + c * 170} y={y0 - 190} r={30} f={f + c * 7 + j * 3} speed={11} glow="#c2577a" />)}
                </g>
              ))}
              <path d={handLine(x0 + 4, 60, x0 + 4, FLOOR, W, 1390 + r)} stroke={s.ink} strokeWidth={9} />
              <path d={handLine(x0 + 516, 60, x0 + 516, FLOOR, W, 1395 + r)} stroke={s.ink} strokeWidth={9} />
            </g>
          ))}
          {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${150 + i * 260} ${FLOOR - 10} Q ${220 + i * 260} ${FLOOR + 30} ${300 + i * 260} ${FLOOR - 4}`} stroke="#111" strokeWidth={6} fill="none" />)}
        </g>
      );
    }
    case 'letters':
      // a pale office (S10): tall window, a filing cabinet; the letters cross the desk towards the regulators' tray
      return (
        <g>
          <Wall />
          <Window x={180} y={150} w={320} h={380} light="#eef3f6" lightK={0.14} to={900} />
          <Ink d={handRect(1560, 420, 220, 440, W, 1400)} fill={mix('#7a8a95', s.wall, 0.3)} />
          {[0, 1, 2].map((i) => <path key={i} d={handLine(1590, 520 + i * 120, 1750, 520 + i * 120, 1, 1401 + i)} stroke={s.ink} strokeWidth={4} />)}
          <Door x={1180} w={200} />
        </g>
      );
    case 'hearing':
      // a pale hearing room: tall windows, a long dais; no seal, no name (S10)
      return (
        <g>
          <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill={mix('#d9dfe3', s.wall, 0.35)} />
          {[220, 720, 1220].map((x, i) => <Window key={x} x={x} y={110} w={300} h={420} light="#f3f6f8" lightK={0.1} to={860} />)}
          <path d={handLine(BIG.x, 560, BIG.x + BIG.w, 560, W, 1410)} stroke={s.wallShade} strokeWidth={6} />
        </g>
      );
    case 'arcadestreet': {
      // Tokyo at night (S13 breath): facades, coloured signs without text or logo, a wet street; nobody
      const cols = ['#ff6fa8', '#7fd1c7', '#ffd36b', '#8f8cff', '#ff9a5c'];
      return (
        <g>
          <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill="#141a24" />
          {Array.from({length: 9}).map((_, i) => {
            const x = -120 + i * 250;
            const h = 520 + rand(i + 3) * 300;
            return (
              <g key={i}>
                <Ink d={handRect(x, 760 - h, 240, h, W, 1420 + i)} fill={mix('#1f2633', '#000000', rand(i) * 0.3)} w={s.detailW * 0.8} />
                {Array.from({length: 4}).map((_, j) => (
                  <g key={j}>
                    <rect x={x + 30} y={760 - h + 50 + j * 120} width={180} height={60} rx={8} fill={cols[(i + j) % 5]} opacity={0.75} />
                    <rect x={x + 10} y={760 - h + 30 + j * 120} width={220} height={100} rx={14} fill={cols[(i + j) % 5]} opacity={0.12} />
                  </g>
                ))}
              </g>
            );
          })}
          <rect x={BIG.x} y={760} width={BIG.w} height={900} fill="#1b2029" />
          {Array.from({length: 9}).map((_, i) => <rect key={i} x={-90 + i * 250} y={790} width={160} height={180} fill={cols[i % 5]} opacity={0.08} />)}
          {Array.from({length: 12}).map((_, i) => <ellipse key={i} cx={-50 + i * 180} cy={150 + (i % 3) * 20} rx={26} ry={34} fill="#ffcf7a" opacity={0.8} />)}
          <path d="M -100 140 Q 960 210 2020 140" stroke={s.ink} strokeWidth={4} fill="none" />
        </g>
      );
    }
    case 'arcade': {
      // a Tokyo arcade stage (S13): cabinets on both sides with steady coloured screens, a low stage, no logo
      const cols = ['#ff6fa8', '#7fd1c7', '#ffd36b', '#8f8cff'];
      return (
        <g>
          <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill="#1b2230" />
          <path d={`M 560 -100 L 1360 -100 L 1500 900 L 420 900 Z`} fill="#fff4dc" opacity={0.08} />
          {[-80, 150, 380, 1340, 1570, 1800].map((x, i) => (
            <g key={x}>
              <Ink d={handRect(x, 360, 200, 520, W, 1440 + i)} fill={mix('#2c3446', '#000000', 0.2)} />
              <rect x={x + 26} y={400} width={148} height={130} rx={10} fill={cols[i % 4]} opacity={0.8} />
              <rect x={x + 6} y={380} width={188} height={170} rx={14} fill={cols[i % 4]} opacity={0.12} />
              <Ink d={handRect(x + 20, 600, 160, 40, W, 1450 + i)} fill="#3a4256" w={s.detailW * 0.7} />
              {[0, 1, 2].map((b) => <circle key={b} cx={x + 60 + b * 40} cy={620} r={9} fill={cols[(i + b) % 4]} />)}
            </g>
          ))}
          <Ink d={handRect(560, 140, 800, 300, W, 1460)} fill="#11161f" />
          {Array.from({length: 18}).map((_, i) => <rect key={i} x={600 + (i % 6) * 125} y={180 + Math.floor(i / 6) * 85} width={95} height={60} rx={6} fill={cols[i % 4]} opacity={0.35} />)}
        </g>
      );
    }
  }
  return <Wall />;
};

export const SetFront4: React.FC<{kind: string; f: number}> = ({kind, f}) => {
  const s = useStyle();
  switch (kind) {
    case 'bedroom':
      // the computer: a tower beside the desk, its two fans turning (the hum of S08)
      return (
        <g>
          <Ink d={handRect(930, 560, 150, 300, s.wobble, 1500)} fill="#22272c" />
          <Fan x={1005} y={650} r={46} f={f} speed={8} glow="#7fd1c7" />
          <Fan x={1005} y={770} r={46} f={f + 11} speed={8} glow="#7fd1c7" />
          <circle cx={960} cy={590} r={5} fill="#7fd1c7" opacity={0.9} />
        </g>
      );
    case 'arcade':
    case 'hearing':
      if (kind === 'hearing') return null;
      return (
        <g>
          {Array.from({length: 24}).map((_, i) => (
            <g key={i}>
              <ellipse cx={-40 + i * 86 + (i % 2) * 20} cy={1020 + (i % 3) * 14} rx={46} ry={56} fill="#0a0d12" />
              <rect x={-90 + i * 86 + (i % 2) * 20} y={1060 + (i % 3) * 14} width={100} height={120} rx={30} fill="#0a0d12" />
            </g>
          ))}
        </g>
      );
    case 'letters':
      return <Ink d={handRect(-60, 930, 380, 220, s.wobble, 1510)} fill={mix(s.propShade, '#000000', 0.3)} />;
  }
  return null;
};

// furniture drawn by the new sets (mid plane)
export const Furniture4: React.FC<{kind: string; front?: boolean}> = ({kind, front}) => {
  const s = useStyle();
  const W = s.wobble;
  if (kind === 'bedroom' && !front)
    return (
      <g>
        <Ink d={handRect(440, 700, 470, 26, W, 1520)} fill={s.prop} />
        <Ink d={handRect(460, 726, 24, 140, W, 1521)} fill={s.propShade} w={s.detailW} />
        <Ink d={handRect(866, 726, 24, 140, W, 1522)} fill={s.propShade} w={s.detailW} />
        <Ink d={handRect(560, 684, 200, 16, W, 1523)} fill="#2a2e33" w={s.detailW * 0.7} />
      </g>
    );
  if (kind === 'arcade' && !front)
    return <Ink d={handRect(300, 860, 1320, 40, W, 1530)} fill={mix('#3a4256', s.prop, 0.3)} />;
  return null;
};

// ---------- props ----------
export const Prop4: React.FC<{kind: string; x: number; y: number; rot?: number; f: number; state?: number}> = ({kind, x, y, rot = 0, f, state = 0}) => {
  const s = useStyle();
  const W = s.wobble * 0.5;
  const g = (c: React.ReactNode) => <g transform={`translate(${x} ${y}) rotate(${rot})`}>{c}</g>;
  switch (kind) {
    case 'laptop': {
      // closed, or opened (state 0..1) on a black screen; the chip under the keyboard shows when state ≥ 2
      const open = clamp(state);
      const lid = lerp(0, 100, open);
      return g(<>
        <Ink d={handRect(-80, -12, 160, 12, W, 1600)} fill="#8a9098" w={s.detailW * 0.6} />
        {open > 0.05 ? (
          <g>
            <path d={`M -76 -12 L -70 ${-12 - lid} L 70 ${-12 - lid} L 76 -12 Z`} fill="#2a2e33" stroke={s.ink} strokeWidth={4} />
            <path d={`M -62 -18 L -58 ${-6 - lid} L 58 ${-6 - lid} L 62 -18 Z`} fill={state >= 3 ? '#1d3a2a' : '#050607'} />
            {state >= 3 && <circle cx={0} cy={-12 - lid * 0.55} r={9} fill="#d9d2c0" />}
          </g>
        ) : <Ink d={handRect(-80, -20, 160, 9, W, 1601)} fill="#9aa1a8" w={s.detailW * 0.5} />}
        {state >= 2 && state < 3 && <g><Ink d={handRect(-20, -11, 40, 8, 1, 1602)} fill="#3a3f45" w={2.5} /><circle cx={0} cy={-7} r={18} fill="none" stroke="#ffb627" strokeWidth={4} /></g>}
      </>);
    }
    case 'folder':
      return g(<>
        <Ink d={handRect(-46, -10, 92, 12, W, 1610)} fill="#d9b86a" w={s.detailW * 0.6} />
        <path d="M -40 -10 L -30 -15 L -6 -15 L 0 -10" fill="#d9b86a" stroke={s.ink} strokeWidth={3} />
      </>);
    case 'letter':
      return g(<>
        <Ink d={handRect(-36, -9, 72, 11, W, 1620 + Math.round(x) % 7)} fill="#f6f0e2" w={s.detailW * 0.5} />
        <path d="M -30 -6 L 0 -1 L 30 -6" stroke="#9a948a" strokeWidth={2} fill="none" />
      </>);
    case 'coin': {
      // spinning on its edge on the bench (B13.04): never lands
      const spin = Math.cos(f / 4.5);
      return g(<g transform={`translate(0 -30) scale(${Math.max(0.08, Math.abs(spin))} 1)`}>
        <circle r={28} fill={spin > 0 ? '#ffb627' : '#d9961a'} stroke="#141414" strokeWidth={4} />
        <circle r={19} fill="none" stroke="#141414" strokeWidth={2} opacity={0.6} />
      </g>);
    }
  }
  return null;
};

// ---------- inserts ----------
// growth curve / revenue bars: points from facts, each lands at its spoken time; `cold` freezes it in cold light (B11.03)
type Pt = {fact: FactView; t: number; label: string};
export const Curve: React.FC<{t: number; points: Pt[]; style?: 'curve' | 'bars'; cold?: number; tag?: {fact: FactView; t: number; label: string}; title?: string;
  back?: {at: number; t: number; fact: FactView}}> = ({t, points, style = 'curve', cold, tag, title, back}) => {
  const s = useStyle();
  const ck = cold !== undefined ? ease((t - cold) / 2.5) : 0;
  // session 08 (B11.03 'nine months before'): the story steps back in time; the curve after point `back.at` fades to
  // a ghost and a marker stands at that point with the fact's date (the sell-off came the day after fiscal 2025 closed)
  const gk = back ? ease((t - back.t) / 1.5) : 0;
  const later = (i: number) => (back && i > back.at ? 1 - 0.8 * gk : 1);
  const max = Math.max(...points.map((p) => p.fact.value ?? 0));
  const x0 = 300;
  const x1 = 1620;
  const yb = 860;
  const yt = 280;
  const X = (i: number) => (points.length === 1 ? (x0 + x1) / 2 : x0 + 120 + (i * (x1 - x0 - 240)) / (points.length - 1));
  const Y = (v: number) => yb - (v / max) * (yb - yt);
  const warm = '#ffb627';
  const col = mix(warm, '#8fb3c4', ck);
  const shown = points.map((p, i) => ({...p, i, k: ease((t - p.t + 0.5) / 0.7)}));
  // the line grows from one landed point to the next
  let d = '';
  let dLater = '';
  shown.forEach((p, i) => {
    if (i === 0 || p.k <= 0) return;
    const a = shown[i - 1];
    const ax = X(i - 1);
    const ay = Y(a.fact.value ?? 0);
    const bx = lerp(ax, X(i), p.k);
    const by = lerp(ay, Y(p.fact.value ?? 0), p.k);
    const seg = `M ${ax} ${ay} C ${ax + (bx - ax) * 0.5} ${ay} ${ax + (bx - ax) * 0.5} ${by} ${bx} ${by} `;
    if (back && i > back.at) dLater += seg;
    else d += seg;
  });
  const bx = back ? X(back.at) : 0;
  const byv = back ? Y(points[back.at]?.fact.value ?? 0) : 0;
  return (
    <g>
      <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill={mix(mix('#3b2a12', s.wall, 0.4), '#1c2a33', ck)} />
      <ellipse cx={960} cy={600} rx={900} ry={500} fill={col} opacity={0.08 * (1 - ck)} />
      <path d={handLine(x0, yb, x1, yb, 2, 1700)} stroke="#f3ede4" strokeWidth={5} />
      <path d={handLine(x0, yb, x0, yt - 40, 2, 1701)} stroke="#f3ede4" strokeWidth={5} />
      {title && <text x={x0 + 20} y={150} fontFamily="Shantell Sans" fontWeight={500} fontSize={34} fill="#f3ede4" opacity={0.85}>{title}</text>}
      {style === 'curve' && <path d={d} fill="none" stroke={col} strokeWidth={12} strokeLinecap="round" />}
      {style === 'curve' && dLater && <path d={dLater} fill="none" stroke={col} strokeWidth={12} strokeLinecap="round" opacity={1 - 0.8 * gk} strokeDasharray={gk > 0 ? `${40 - 14 * gk} ${14 * gk}` : undefined} />}
      {back && gk > 0 && (
        <g opacity={gk}>
          <path d={`M ${bx} ${yb} L ${bx} ${byv + 30}`} stroke="#f3ede4" strokeWidth={4} strokeDasharray="14 12" />
          <path d={`M ${bx} ${byv - 120} L ${bx} ${yt - 40}`} stroke="#f3ede4" strokeWidth={4} strokeDasharray="14 12" />
          <text x={bx} y={yt - 60} textAnchor="middle" fontFamily="Shantell Sans" fontWeight={800} fontSize={36} fill="#f3ede4">{asOfText(back.fact)}</text>
        </g>
      )}
      {shown.map((p) => {
        if (p.k <= 0) return null;
        const v = p.fact.value ?? 0;
        const x = X(p.i);
        const y = Y(v);
        const txt = p.k < 1 ? countedText(p.fact, t, p.t - 0.5, p.t) : formatFact(p.fact);
        return (
          <g key={p.i} opacity={p.k * later(p.i)}>
            {style === 'bars' ? <path d={handRect(x - 110, lerp(yb, y, p.k), 220, (yb - y) * p.k, 2, 1710 + p.i)} fill={p.i === 0 ? mix(col, '#f3ede4', 0.4) : col} stroke="#141414" strokeWidth={5} /> : <circle cx={x} cy={y} r={16} fill={col} stroke="#141414" strokeWidth={5} />}
            <text x={x} y={y - 36} textAnchor="middle" fontFamily="Caveat Brush" fontSize={66} fill={col}>{txt}</text>
            <text x={x} y={yb + 54} textAnchor="middle" fontFamily="Shantell Sans" fontWeight={500} fontSize={32} fill="#f3ede4">{p.label}</text>
          </g>
        );
      })}
      {tag && t > tag.t - 0.3 && (
        <g opacity={ease((t - tag.t + 0.3) / 0.5)}>
          <path d={handRect(460, 250, 360, 150, 3, 1720)} fill="rgba(16,22,25,0.84)" stroke="#141414" strokeWidth={5} />
          <text x={640} y={340} textAnchor="middle" fontFamily="Caveat Brush" fontSize={84} fill={col}>{formatFact(tag.fact)}</text>
          <text x={640} y={382} textAnchor="middle" fontFamily="Shantell Sans" fontSize={26} fill="#f3ede4">{tag.label}</text>
        </g>
      )}
    </g>
  );
};

// the network map on a blueprint board (S10): Nvidia, then Mellanox bought, Arm agreed then erased
type Node = {id: string; label: string; x: number; y: number; t: number; fact?: FactView; erase?: number};
export const NetMap: React.FC<{t: number; nodes: Node[]}> = ({t, nodes}) => {
  const s = useStyle();
  const hub = nodes[0];
  return (
    <g>
      <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill="#1e3a4f" />
      {Array.from({length: 40}).map((_, i) => <path key={i} d={`M ${-500 + i * 80} -300 L ${-500 + i * 80} 1400`} stroke="#a8c8dc" strokeWidth={1.5} opacity={0.12} />)}
      {Array.from({length: 24}).map((_, i) => <path key={i} d={`M -500 ${-300 + i * 80} L 2420 ${-300 + i * 80}`} stroke="#a8c8dc" strokeWidth={1.5} opacity={0.12} />)}
      {nodes.slice(1).map((n, i) => {
        const k = ease((t - n.t) / 1.2);
        if (k <= 0) return null;
        const er = n.erase !== undefined ? ease((t - n.erase) / 1.5) : 0;
        const ex = lerp(hub.x, n.x, k);
        const ey = lerp(hub.y, n.y, k);
        return (
          <g key={n.id}>
            <path d={`M ${hub.x} ${hub.y} L ${ex} ${ey}`} stroke="#e9f2f8" strokeWidth={8} strokeDasharray={er > 0 ? '18 16' : undefined} opacity={1 - 0.75 * er} />
            {er > 0 && <g opacity={er}><path d={`M ${(hub.x + n.x) / 2 - 50} ${(hub.y + n.y) / 2 - 50} l 100 100 M ${(hub.x + n.x) / 2 + 50} ${(hub.y + n.y) / 2 - 50} l -100 100`} stroke="#e0594a" strokeWidth={14} strokeLinecap="round" /></g>}
          </g>
        );
      })}
      {nodes.map((n, i) => {
        const k = ease((t - n.t - (i ? 0.9 : 0)) / 0.5);
        if (k <= 0) return null;
        const er = n.erase !== undefined ? ease((t - n.erase) / 1.5) : 0;
        const w = 120 + n.label.length * 30;
        return (
          <g key={n.id} opacity={k * (1 - 0.55 * er)}>
            <path d={handRect(n.x - w / 2, n.y - 60, w, 120, 3, 1800 + i)} fill={i ? '#f6f0e2' : '#ffb627'} stroke="#141414" strokeWidth={6} />
            <text x={n.x} y={n.y + 20} textAnchor="middle" fontFamily="Caveat Brush" fontSize={64} fill="#2b1a12">{n.label}</text>
            {n.fact && <text x={n.x} y={n.y + 120} textAnchor="middle" fontFamily="Caveat Brush" fontSize={58} fill="#ffb627">{formatFact(n.fact)}</text>}
          </g>
        );
      })}
    </g>
  );
};

// a map without borders (S12): two landmasses, two capitals, a chip pulled both ways
export const WorldMap: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const k = ease((t - t0) / 1.2);
  const pull = Math.sin(((t - t0) / 4) * Math.PI) * 18 * k;
  return (
    <g opacity={k}>
      <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill="#2b2f36" />
      <rect x={BIG.x} y={BIG.y} width={1460} height={BIG.h} fill="#ffcf7a" opacity={0.05} />
      <rect x={960} y={BIG.y} width={BIG.w / 2} height={BIG.h} fill="#8fb3c4" opacity={0.06} />
      <path d="M 120 300 Q 260 180 420 240 Q 560 300 520 430 Q 480 560 560 700 Q 520 820 420 780 Q 330 640 250 560 Q 120 470 120 300 Z" fill="#59636e" stroke="#141414" strokeWidth={5} />
      <path d="M 1160 260 Q 1400 160 1650 230 Q 1820 300 1790 440 Q 1740 560 1600 600 Q 1450 640 1360 560 Q 1220 480 1160 260 Z" fill="#59636e" stroke="#141414" strokeWidth={5} />
      <circle cx={430} cy={400} r={16} fill="#ffcf7a" stroke="#141414" strokeWidth={4} />
      <text x={430} y={360} textAnchor="middle" fontFamily="Caveat Brush" fontSize={54} fill="#f3ede4">Washington</text>
      <circle cx={1560} cy={380} r={16} fill="#8fb3c4" stroke="#141414" strokeWidth={4} />
      <text x={1560} y={340} textAnchor="middle" fontFamily="Caveat Brush" fontSize={54} fill="#f3ede4">Beijing</text>
      <path d={`M 450 400 Q 700 520 ${900 - pull} 560`} stroke="#ffcf7a" strokeWidth={6} fill="none" strokeDasharray="14 12" />
      <path d={`M 1540 380 Q 1240 520 ${1020 + pull} 560`} stroke="#8fb3c4" strokeWidth={6} fill="none" strokeDasharray="14 12" />
      <g transform={`translate(${960 + pull * 0.2} 560)`}>
        <path d={handRect(-60, -60, 120, 120, 2, 1900)} fill="#2f3a44" stroke="#141414" strokeWidth={6} />
        {[-36, -12, 12, 36].map((p) => <path key={p} d={`M ${p} -60 L ${p} -80 M ${p} 60 L ${p} 80 M -60 ${p} L -80 ${p} M 60 ${p} L 80 ${p}`} stroke="#c9a24a" strokeWidth={5} />)}
      </g>
    </g>
  );
};

// customer-share bars, one per row (B12.04: Diamond 1995 against two unnamed customers, fiscal 2026)
export const ShareBars: React.FC<{t: number; bars: {who: string; pct: number; label: string; t: number}[]; source?: string}> = ({t, bars, source}) => {
  const s = useStyle();
  const x = 360;
  const w = 1200;
  return (
    <g>
      <rect x={BIG.x} y={BIG.y} width={BIG.w} height={BIG.h} fill={mix(s.wall, '#000000', 0.25)} />
      {bars.map((b, i) => {
        const k = ease((t - b.t) / 1.0);
        if (t < b.t - 0.4) return null;
        const y = 190 + i * 230;
        return (
          <g key={i} opacity={clamp((t - b.t + 0.4) / 0.4)}>
            <text x={x} y={y - 18} fontFamily="Shantell Sans" fontWeight={500} fontSize={32} fill="#f3ede4">{b.label}</text>
            <path d={handRect(x, y, w, 110, s.wobble, 1950 + i)} fill="#d9d2c0" stroke="#141414" strokeWidth={5} />
            <path d={`M ${x + 6} ${y + 6} L ${x + 6 + (w - 12) * (b.pct / 100) * k} ${y + 6} L ${x + 6 + (w - 12) * (b.pct / 100) * k} ${y + 104} L ${x + 6} ${y + 104} Z`} fill={i === 0 ? '#c9a24a' : '#ffb627'} />
            <text x={x + 30} y={y + 76} fontFamily="Shantell Sans" fontWeight={800} fontSize={50} fill="#000">{b.who}{k > 0.02 ? ` ${k >= 1 ? b.pct : Math.round(b.pct * k)}%` : ''}</text>
          </g>
        );
      })}
      {source && <text x={x} y={900} fontFamily="Inter" fontSize={22} fill="#f3ede4" opacity={0.7}>Source: {source}</text>}
    </g>
  );
};
