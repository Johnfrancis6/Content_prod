import React from 'react';
import {useStyle} from '../lib/style';
import {mix} from '../lib/look';
import {ellipsePath, handLine, handRect, rand} from '../lib/geom';
import {Ink} from '../components/Ink';
import {FLOOR, Window, Door, Shelf, Lamp} from './Sets2';
import {clamp, ease, easeInOut, lerp} from './rig';
import {SET002B, FLAT002B, SetBack002b, Furniture002b, DeskFlat} from './Sets002b';

// 002-anthropic sets (block C session 2, A3): coded stand-ins in the channel's line (D-53), generic places only
// (no real school, home, office or logo; plan > art direction). Same three depths as Sets2 (back, furniture, front).
// Card-like sets (`prints`, `blackcard`, `whiteboard`, `filewall`) are flat pictures: the camera moves, no floor.
export const SET002 = ['familytable', 'classroom', 'teendesk', 'office', 'lab', 'lobby', 'serverroom', 'nightroom', 'prints', 'blackcard', 'whiteboard', ...SET002B];
export const FLAT002 = ['prints', 'blackcard', 'whiteboard', 'hookopen', ...FLAT002B];

const INK = '#2b1a12';
const PAPER = '#f6f0e2';

const Wall2: React.FC = () => {
  const s = useStyle();
  return <rect x={-400} y={-300} width={2720} height={FLOOR + 300} fill={s.wall} />;
};

// a desk or table top seen from the front: top board + two legs
export const Table: React.FC<{x0: number; x1: number; top: number; seed: number; fill?: string}> = ({x0, x1, top, seed, fill}) => {
  const s = useStyle();
  return (
    <g>
      <Ink d={handRect(x0, top, x1 - x0, 34, s.wobble, seed)} fill={fill ?? s.prop} />
      <Ink d={handRect(x0 + 30, top + 34, 26, FLOOR - top - 30, s.wobble, seed + 1)} fill={s.propShade} w={s.detailW} />
      <Ink d={handRect(x1 - 56, top + 34, 26, FLOOR - top - 30, s.wobble, seed + 2)} fill={s.propShade} w={s.detailW} />
    </g>
  );
};

const Screen: React.FC<{x: number; y: number; w: number; h: number; f: number; draw: 'protein' | 'servers' | 'text'; seed: number}> = ({x, y, w, h, f, draw, seed}) => {
  const s = useStyle();
  return (
    <g>
      <Ink d={handRect(x, y, w, h, s.wobble, seed)} fill="#20282c" />
      <rect x={x + 12} y={y + 12} width={w - 24} height={h - 24} fill="#2f4a4c" />
      {draw === 'protein' && Array.from({length: 7}).map((_, i) => {
        const cx = x + w * (0.2 + 0.1 * i) + 6 * Math.sin(f / 20 + i);
        const cy = y + h * (0.5 + 0.22 * Math.sin(i * 1.7));
        return <circle key={i} cx={cx} cy={cy} r={10 + 5 * rand(seed + i)} fill={i % 2 ? '#d8b4e2' : '#9fd3c9'} stroke="#e9f4f0" strokeWidth={2} />;
      })}
      {draw === 'protein' && <path d={`M ${x + w * 0.2} ${y + h * 0.5} ${Array.from({length: 7}).map((_, i) => `L ${x + w * (0.2 + 0.1 * i) + 6 * Math.sin(f / 20 + i)} ${y + h * (0.5 + 0.22 * Math.sin(i * 1.7))}`).join(' ')}`} stroke="#e9f4f0" strokeWidth={3} fill="none" />}
      {draw === 'text' && [0, 1, 2, 3, 4].map((i) => <path key={i} d={handLine(x + 30, y + 34 + i * (h - 60) / 5, x + 30 + (w - 60) * (0.5 + 0.5 * rand(seed + i)), y + 34 + i * (h - 60) / 5, 1, seed + i)} stroke="#9fd3c9" strokeWidth={5} />)}
    </g>
  );
};

// the parents as silhouettes only (plan: never faces), standing at the back of the family table
const Silhouette: React.FC<{x: number; h: number; seed: number}> = ({x, h, seed}) => (
  <g opacity={0.82}>
    <ellipse cx={x} cy={FLOOR - h + 40} rx={36} ry={42} fill="#3a3330" />
    <path d={`M ${x - 70} ${FLOOR} L ${x - 60} ${FLOOR - h + 110} Q ${x} ${FLOOR - h + 70} ${x + 60} ${FLOOR - h + 110} L ${x + 70} ${FLOOR} Z`} fill="#3a3330" />
    <path d={handLine(x - 60, FLOOR - h + 160, x + 52, FLOOR - h + 150, 2, seed)} stroke="#2a2422" strokeWidth={4} opacity={0.5} />
  </g>
);

export const SetBack002: React.FC<{kind: string; f: number; lamp: number; day: boolean; t: number; sc: any}> = ({kind, f, lamp, day, t, sc}) => {
  const s = useStyle();
  const W = s.wobble;
  switch (kind) {
    case 'familytable': // San Francisco, 1980s: leather tools on one side, library floor plans on the other (generic home)
      return (
        <g>
          <Wall2 />
          <Window x={1380} y={150} w={360} h={320} light={day ? '#fff8e6' : '#ffd9a0'} lightK={0.16} to={1000} />
          <Shelf x={180} y={280} w={460} seed={201} items={6} />
          {/* pinned floor plans on the wall */}
          {[0, 1].map((i) => (
            <g key={i}>
              <Ink d={handRect(760 + i * 260, 200, 220, 160, W, 210 + i)} fill="#e7eef2" w={s.detailW * 0.8} />
              {[0, 1, 2].map((k) => <path key={k} d={handLine(780 + i * 260, 230 + k * 42, 960 + i * 260 - k * 30, 230 + k * 42, 1, 220 + i * 3 + k)} stroke="#5d7a92" strokeWidth={3} />)}
              <path d={handLine(860 + i * 260, 210, 860 + i * 260, 350, 1, 230 + i)} stroke="#5d7a92" strokeWidth={3} />
            </g>
          ))}
          {!sc?.noParents && <><Silhouette x={520} h={470} seed={241} /><Silhouette x={1480} h={500} seed={242} /></>}
          <Lamp x={960} lamp={lamp} low={240} reach={380} />
        </g>
      );
    case 'classroom': // a generic 1990s classroom: chalkboard, the teacher's desk, a door
      return (
        <g>
          <Wall2 />
          <Ink d={handRect(560, 170, 860, 360, W, 301)} fill="#2f4a3c" />
          <Ink d={handRect(540, 530, 900, 22, W, 302)} fill={s.prop} w={s.detailW} />
          {sc?.equation && <text x={990} y={380} textAnchor="middle" fontFamily="Caveat Brush" fontSize={66} fill="#eef3ea"
            opacity={clamp((f / 30 - sc.equation.t) / 1.2)}>{sc.equation.text.slice(0, Math.floor(clamp((f / 30 - sc.equation.t) / 1.5) * sc.equation.text.length))}</text>}
          <Door x={160} w={230} open={sc?.doorOpen ?? 0} />
          <Window x={1560} y={190} w={260} h={300} light={'#fff8e6'} lightK={0.14} to={1300} />
        </g>
      );
    case 'teendesk': // a teenager's desk under the window; outside, a city busy with the dot-com boom
      return (
        <g>
          <Wall2 />
          <g>
            <Ink d={handRect(560, 130, 800, 400, W, 401)} fill={day ? '#cfe2ea' : '#2b3946'} />
            {Array.from({length: 9}).map((_, i) => {
              const hh = 120 + 200 * rand(410 + i);
              const bx = 590 + i * 84;
              return (
                <g key={i}>
                  <rect x={bx} y={530 - hh} width={66} height={hh} fill={mix('#6d7f8c', '#2b3946', rand(420 + i))} />
                  {Array.from({length: Math.floor(hh / 40)}).map((_, k) => <rect key={k} x={bx + 12 + (k % 2) * 24} y={545 - hh + k * 36} width={14} height={12} fill="#ffd9a0" opacity={0.3 + 0.6 * ((Math.floor(f / 18) + i + k) % 3 === 0 ? 1 : 0)} />)}
                </g>
              );
            })}
            {/* a construction crane: the boom years */}
            <path d={handLine(1240, 530, 1240, 170, 1, 430)} stroke={s.ink} strokeWidth={6} />
            <path d={handLine(1120, 180, 1340, 180, 1, 431)} stroke={s.ink} strokeWidth={6} />
            <path d={`M 1300 180 L 1300 ${260 + 20 * Math.sin(f / 40)}`} stroke={s.ink} strokeWidth={3} />
            <path d={handLine(560, 330, 1360, 330, W, 432)} stroke={s.ink} strokeWidth={s.detailW} />
            <path d={handLine(960, 130, 960, 530, W, 433)} stroke={s.ink} strokeWidth={s.detailW} />
            <Ink d={handRect(560, 130, 800, 400, W, 401)} />
          </g>
          <Shelf x={160} y={300} w={300} seed={441} items={5} />
          <Lamp x={1560} lamp={lamp} low={260} reach={320} />
        </g>
      );
    case 'office': // an academic office: bookshelves, a blackboard of equations, one window
      return (
        <g>
          <Wall2 />
          {[0, 1, 2].map((i) => <Shelf key={i} x={150} y={220 + i * 150} w={460} seed={501 + i * 7} items={7} />)}
          <Ink d={handRect(760, 170, 560, 300, W, 520)} fill="#2f3a3c" />
          {['∇·E = ρ/ε₀', 'iħ ∂ψ/∂t = Ĥψ', 'S = k ln W'].map((e, i) => <text key={i} x={800} y={240 + i * 80} fontFamily="Caveat Brush" fontSize={46} fill="#e6eee8" opacity={0.85}>{e}</text>)}
          <Window x={1460} y={170} w={300} h={320} light={day ? '#fff8e6' : undefined} lightK={0.14} to={1100} />
        </g>
      );
    case 'lab': // a medical-school lab: a screen of protein maps, a bench of sample racks
      return (
        <g>
          <Wall2 />
          <Screen x={720} y={170} w={560} h={340} f={f} draw="protein" seed={601} />
          <Shelf x={160} y={260} w={420} seed={611} items={6} />
          {[0, 1, 2, 3, 4, 5].map((i) => <Ink key={i} d={handRect(1420 + i * 56, 420, 34, 100, W, 620 + i)} fill={i % 2 ? '#cfe6ef' : '#e8d6ee'} w={s.detailW * 0.7} />)}
          <Ink d={handRect(1390, 520, 380, 20, W, 630)} fill={s.prop} w={s.detailW} />
        </g>
      );
    case 'lobby': // a generic tech-company lobby: glass, a long desk, a blank sign (no logo, D-55)
      return (
        <g>
          <Wall2 />
          {[0, 1, 2, 3, 4].map((i) => <Ink key={i} d={handRect(140 + i * 340, 120, 300, 520, W, 701 + i)} fill={mix(s.window, s.wall, 0.4)} w={s.detailW * 0.7} />)}
          <Ink d={handRect(760, 180, 400, 90, W, 710)} fill={PAPER} w={s.detailW} />
          {sc?.sign && <text x={960} y={242} textAnchor="middle" fontFamily="Caveat Brush" fontSize={50} fill={INK}>{sc.sign}</text>}
        </g>
      );
    case 'serverroom': // rows of server racks, lights blinking (the computing power of the GPT-3 project)
      return (
        <g>
          <Wall2 />
          {Array.from({length: 8}).map((_, i) => (
            <g key={i}>
              <Ink d={handRect(120 + i * 220, 150, 180, FLOOR - 150, W, 801 + i)} fill="#262d33" />
              {Array.from({length: 12}).map((_, k) => <rect key={k} x={140 + i * 220} y={180 + k * 52} width={140} height={30} fill="#323b42" />)}
              {Array.from({length: 12}).map((_, k) => <circle key={k} cx={265 + i * 220} cy={195 + k * 52} r={5} fill={(Math.floor(f / 6) + i * 3 + k * 7) % 5 === 0 ? '#9fe3c9' : '#41604f'} />)}
            </g>
          ))}
        </g>
      );
    case 'nightroom': // a meeting room at night: one long window on the city, no other chair or figure (plan)
      return (
        <g>
          <Wall2 />
          <Ink d={handRect(980, 120, 820, 560, W, 901)} fill="#1c2733" />
          {Array.from({length: 14}).map((_, i) => {
            const hh = 120 + 260 * rand(910 + i);
            return <g key={i}><rect x={1000 + i * 56} y={680 - hh} width={44} height={hh} fill="#25313d" />{[0, 1, 2].map((k) => <rect key={k} x={1010 + i * 56} y={700 - hh + k * 50} width={10} height={10} fill="#ffd9a0" opacity={rand(i * 3 + k) > 0.5 ? 0.7 : 0.15} />)}</g>;
          })}
          <path d={handLine(1390, 120, 1390, 680, W, 920)} stroke={s.ink} strokeWidth={s.detailW} />
          <Ink d={handRect(980, 120, 820, 560, W, 901)} />
          <path d={`M 980 680 L 1800 680 L 1900 ${FLOOR + 160} L 700 ${FLOOR + 160} Z`} fill="#9fb8d0" opacity={0.08} />
        </g>
      );
    default:
      return <SetBack002b kind={kind} f={f} lamp={lamp} day={day} t={t} sc={sc} />;
  }
};

export const Furniture002: React.FC<{kind: string; front?: boolean; sc?: any; t?: number; f?: number}> = ({kind, front, sc, t = 0, f = 0}) => {
  const s = useStyle();
  const W = s.wobble;
  if (front) return null;
  switch (kind) {
    case 'familytable':
      return (
        <g>
          <Table x0={560} x1={1360} top={700} seed={251} />
          {/* leather tools (left), rolled floor plans (right) */}
          <Ink d={handRect(640, 664, 170, 36, W, 252)} fill="#8a5a36" w={s.detailW} />
          {[0, 1, 2].map((i) => <path key={i} d={handLine(840 + i * 26, 700, 860 + i * 26, 650, 1, 253 + i)} stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
          {[0, 1].map((i) => <Ink key={i} d={ellipsePath(1180 + i * 60, 684, 26, 16, W * 0.5, 256 + i)} fill="#e7eef2" w={s.detailW * 0.8} />)}
        </g>
      );
    case 'classroom':
      return <g>{[0, 1].map((i) => <Table key={i} x0={300 + i * 900} x1={700 + i * 900} top={740} seed={330 + i * 3} />)}</g>;
    case 'teendesk':
      return (
        <g>
          <Table x0={600} x1={1320} top={700} seed={451} />
          {Array.from({length: 7}).map((_, i) => <Ink key={i} d={handRect(640 + i * 92, 676 - (i % 3) * 4, 84, 26, W, 460 + i)} fill={PAPER} w={s.detailW * 0.6} />)}
        </g>
      );
    case 'office':
      return <Table x0={760} x1={1360} top={710} seed={551} />;
    case 'lab':
      return <Table x0={640} x1={1360} top={710} seed={651} fill="#d9dcd6" />;
    case 'lobby':
      return <Table x0={700} x1={1220} top={690} seed={751} />;
    default:
      return <Furniture002b kind={kind} sc={sc} t={t} f={f} />;
  }
};

// ---------- flat sets ----------
type Print = {art: string; label?: string; t: number; x: number; y: number; rot: number; tOut?: number; grey?: number};
const PrintArt: React.FC<{art: string; w: number; h: number; f: number}> = ({art, w, h, f}) => {
  const sky = '#dfe3d3';
  switch (art) {
    case 'park': return (<g><rect width={w} height={h} fill="#cfe0c0" />{[0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * Math.PI * 2; return <g key={i} transform={`translate(${w / 2 + Math.cos(a) * w * 0.25} ${h * 0.6 + Math.sin(a) * h * 0.15})`}><rect x={-14} y={-30} width={28} height={30} fill="#8a6a4a" /><rect x={-14} y={0} width={4} height={24} fill={INK} /><rect x={10} y={0} width={4} height={24} fill={INK} /></g>; })}<circle cx={w * 0.15} cy={h * 0.25} r={40} fill="#7fa36b" /></g>);
    case 'paper': return (<g><rect width={w} height={h} fill="#fbf8f0" />{Array.from({length: 9}).map((_, i) => <rect key={i} x={30} y={40 + i * 26} width={(w - 60) * (i === 0 ? 0.6 : 0.85 + 0.15 * rand(i))} height={i === 0 ? 14 : 7} fill={i === 0 ? INK : '#8c8579'} />)}</g>);
    case 'terminal': return (<g><rect width={w} height={h} fill="#1d2326" />{[0, 1, 2].map((i) => <rect key={i} x={24} y={36 + i * 34} width={(w - 48) * (0.4 + 0.4 * rand(i + 9))} height={10} fill="#9fd3c9" />)}<rect x={24} y={140} width={16} height={22} fill="#9fd3c9" opacity={Math.floor(f / 15) % 2} /></g>);
    case 'ruling': return (<g><rect width={w} height={h} fill="#f1efe9" />{Array.from({length: 7}).map((_, i) => <rect key={i} x={30} y={40 + i * 26} width={w - 60} height={7} fill="#8c8579" />)}<circle cx={w * 0.72} cy={h * 0.72} r={44} fill="none" stroke="#a33" strokeWidth={6} /><text x={w * 0.72} y={h * 0.72 + 8} textAnchor="middle" fontFamily="Caveat Brush" fontSize={24} fill="#a33">COURT</text></g>);
    case 'revenue': return (<g><rect width={w} height={h} fill="#fbf8f0" /><path d={`M 30 ${h - 40} C ${w * 0.5} ${h - 50}, ${w * 0.7} ${h * 0.5}, ${w - 30} 40`} stroke="#3f6dff" strokeWidth={7} fill="none" /><path d={`M 30 ${h - 30} L ${w - 30} ${h - 30}`} stroke={INK} strokeWidth={3} /></g>);
    case 'face': return (<g><rect width={w} height={h} fill={sky} /><ellipse cx={w / 2} cy={h * 0.42} rx={w * 0.17} ry={w * 0.2} fill="#e7c4a3" stroke={INK} strokeWidth={4} /><path d={`M ${w * 0.2} ${h} Q ${w / 2} ${h * 0.55} ${w * 0.8} ${h} Z`} fill="#2f3a4f" stroke={INK} strokeWidth={4} /></g>);
    case 'street': return (<g><rect width={w} height={h} fill="#e8dcc2" />{[0, 1, 2, 3].map((i) => <rect key={i} x={20 + i * (w - 40) / 4} y={h * (0.25 + 0.1 * (i % 2))} width={(w - 60) / 4} height={h} fill={['#c9a27a', '#d8c4a0', '#b88f6a', '#e0cfb0'][i]} stroke={INK} strokeWidth={3} />)}<path d={`M 0 ${h * 0.85} L ${w} ${h * 0.7}`} stroke={INK} strokeWidth={4} /></g>);
    default: return <rect width={w} height={h} fill={sky} />;
  }
};

const PrintCard: React.FC<{p: Print; t: number; f: number; i: number}> = ({p, t, f, i}) => {
  const k = easeInOut((t - p.t) / 0.45);
  if (k <= 0) return null;
  const out = p.tOut !== undefined ? easeInOut((t - p.tOut) / 0.5) : 0;
  const w = 520;
  const h = 380;
  const x = lerp(p.x - 260 + 900 * out, p.x, 1) + (1 - k) * 80;
  const y = p.y - (1 - k) * 420 - out * 700;
  const grey = p.grey !== undefined ? clamp((t - p.grey) / 0.8) : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${p.rot + (1 - k) * 12 - out * 25}) scale(${1 + (1 - k) * 0.15})`} opacity={1 - out}>
      <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} fill="#000" opacity={0.25} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#fdfcf8" stroke="#d8d2c4" strokeWidth={2} />
      <g transform={`translate(${-w / 2 + 22} ${-h / 2 + 22})`} style={{filter: grey ? `grayscale(${grey})` : undefined}}>
        <svg width={w - 44} height={h - 90} viewBox={`0 0 ${w - 44} ${h - 90}`}><PrintArt art={p.art} w={w - 44} h={h - 90} f={f} /></svg>
      </g>
      {p.label && <text x={0} y={h / 2 - 22} textAnchor="middle" fontFamily="Caveat Brush" fontSize={30} fill={INK}>{p.label}</text>}
      {i === 0 && null}
    </g>
  );
};

export const Flat002: React.FC<{kind: string; t: number; f: number; sc: any}> = ({kind, t, f, sc}) => {
  const s = useStyle();
  const item = (k: string) => (sc.items ?? []).find((i: any) => i.kind === k);
  if (kind === 'desk') return <DeskFlat t={t} f={f} sc={sc} />;
  if (kind === 'prints') {
    const prints: Print[] = item('prints')?.prints ?? [];
    return (
      <g>
        <rect x={-400} y={-300} width={2720} height={1680} fill="#6b4a33" />
        {Array.from({length: 14}).map((_, i) => <path key={i} d={handLine(-200, i * 90 - 40, 2200, i * 90 - 10 + 20 * rand(i), 3, 1200 + i)} stroke="#5a3d2a" strokeWidth={3} opacity={0.6} />)}
        {prints.map((p, i) => <PrintCard key={i} p={p} t={t} f={f} i={i} />)}
      </g>
    );
  }
  if (kind === 'blackcard') {
    const qs: {text: string; t: number; fig?: string}[] = item('questions')?.lines ?? [];
    return (
      <g>
        <rect x={-400} y={-300} width={2720} height={1680} fill="#111315" />
        {qs.map((q, i) => {
          const k = ease((t - q.t) / 0.5);
          if (k <= 0) return null;
          const parts = q.fig ? q.text.split(q.fig) : [q.text];
          return (
            <text key={i} x={960} y={420 + i * 150} textAnchor="middle" fontFamily="Caveat Brush" fontSize={92} fill="#f4efe2" opacity={k}>
              {parts[0]}{q.fig && <tspan fill={sc.money ?? '#3f6dff'}>{q.fig}</tspan>}{parts[1] ?? ''}
            </text>
          );
        })}
      </g>
    );
  }
  if (kind === 'whiteboard') {
    const wb = item('board') ?? {left: '', right: '', tl: 0, tr: 0};
    const k1 = clamp((t - wb.tl) / 1.2);
    const k2 = clamp((t - wb.tr) / 1.2);
    return (
      <g>
        <rect x={-400} y={-300} width={2720} height={1680} fill={s.wall} />
        <path d={handRect(200, 140, 1520, 760, 3, 1301)} fill="#fbfbf7" stroke={INK} strokeWidth={8} />
        <path d={handLine(960, 170, 960, 870, 3, 1302)} stroke={INK} strokeWidth={6} />
        <text x={580} y={300} textAnchor="middle" fontFamily="Caveat Brush" fontSize={96} fill="#2f5a8f">{wb.left.slice(0, Math.round(k1 * wb.left.length))}</text>
        <text x={1340} y={300} textAnchor="middle" fontFamily="Caveat Brush" fontSize={96} fill="#2f6f4f">{wb.right.slice(0, Math.round(k2 * wb.right.length))}</text>
        {/* tally marks, one per half-day, filling both halves equally */}
        {Array.from({length: 10}).map((_, i) => {
          const k = clamp((t - (wb.ttally ?? 1e9) - i * 0.35) / 0.3);
          return [0, 1].map((side) => <path key={`${i}-${side}`} d={handLine(330 + side * 760 + (i % 5) * 60 + Math.floor(i / 5) * 360, 460, 330 + side * 760 + (i % 5) * 60 + Math.floor(i / 5) * 360, 460 + 140 * k, 2, 1310 + i + side * 20)} stroke={INK} strokeWidth={7} opacity={k > 0 ? 1 : 0} />);
        })}
      </g>
    );
  }
  return null;
};

// file cards pinned in sequence (dates, schools, employers): one hand-lettered card per item, each replacing the last
export const FileCards: React.FC<{t: number; cards: {text: string; t0: number; t1?: number}[]}> = ({t, cards}) => (
  <g>
    {cards.map((c, i) => {
      const k = ease((t - c.t0) / 0.5) * (1 - ease((t - (c.t1 ?? 1e9)) / 0.4));
      if (k <= 0) return null;
      const w = Math.min(1100, c.text.length * 24 + 120);
      const x = 1860 - w;
      return (
        <g key={i} opacity={k} transform={`translate(0 ${(1 - k) * -24}) rotate(${i % 2 ? 1.2 : -1.2} ${x + w / 2} 140)`}>
          <path d={handRect(x, 92, w, 96, 2, 1400 + i)} fill="#f6f0e2" stroke={INK} strokeWidth={5} />
          <circle cx={x + w / 2} cy={104} r={9} fill="#b8613f" stroke={INK} strokeWidth={3} />
          <text x={x + w / 2} y={158} textAnchor="middle" fontFamily="Caveat Brush" fontSize={48} fill={INK}>{c.text}</text>
        </g>
      );
    })}
  </g>
);
