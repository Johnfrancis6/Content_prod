import React from 'react';
import {useStyle} from '../lib/style';
import {mix} from '../lib/look';
import {ellipsePath, handLine, handRect, rand} from '../lib/geom';
import {Ink} from '../components/Ink';
import {FLOOR, Window, Door, Shelf, Lamp} from './Sets2';
import {clamp, ease, easeInOut, lerp} from './rig';

// 002-anthropic sets for S05-S13 (block C session 3, A3). Generic places only, no logo or real interior (D-55).
// Stage sets (with floor and actors) + one flat set, `desk`: the file on the desk, where papers fall in and out
// (documents, charts, tickers, stamps, the dime). Every figure on a paper comes from the direction file, which names its fact.
export const SET002B = ['party', 'park', 'flat', 'engdesk', 'ipodesk', 'robots', 'govcorridor'];
export const NO_FLOOR002 = ['park'];
export const FLAT002B = ['desk'];

const INK = '#2b1a12';
const PAPER = '#f6f0e2';
const MONEY = '#3f6dff';
const RED = '#b8322a';
const HAND = 'Caveat Brush';

const Wall: React.FC<{fill?: string}> = ({fill}) => {
  const s = useStyle();
  return <rect x={-400} y={-300} width={2720} height={FLOOR + 300} fill={fill ?? s.wall} />;
};

const Desk: React.FC<{x0: number; x1: number; top: number; seed: number; fill?: string}> = ({x0, x1, top, seed, fill}) => {
  const s = useStyle();
  return (
    <g>
      <Ink d={handRect(x0, top, x1 - x0, 30, s.wobble, seed)} fill={fill ?? s.prop} />
      <Ink d={handRect(x0 + 30, top + 30, 24, FLOOR - top - 26, s.wobble, seed + 1)} fill={s.propShade} w={s.detailW} />
      <Ink d={handRect(x1 - 54, top + 30, 24, FLOOR - top - 26, s.wobble, seed + 2)} fill={s.propShade} w={s.detailW} />
    </g>
  );
};

// a laptop on a desk, seen from the front-side: the screen shows typed lines, a green test, or a self-filling form
const Laptop: React.FC<{x: number; top: number; t: number; f: number; mode?: string; t0?: number; seed: number}> = ({x, top, t, f, mode = 'text', t0 = 0, seed}) => {
  const s = useStyle();
  const green = mode === 'green' && t > t0;
  return (
    <g>
      <Ink d={handRect(x - 120, top - 150, 240, 150, s.wobble, seed)} fill="#20282c" />
      <rect x={x - 106} y={top - 138} width={212} height={126} fill={green ? '#2f6f4f' : '#2f4a4c'} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={x - 94} y={top - 126 + i * 26} width={(160 * (0.4 + 0.6 * rand(seed + i)) * clamp((t - t0 + 3) / 3 - i * 0.2, 0.15, 1))} height={8} fill="#9fd3c9" />)}
      {green && <text x={x} y={top - 34} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#e9f7ee">test passed ✓</text>}
      <rect x={x - 94 + (Math.floor(f / 15) % 2) * 0} y={top - 30} width={12} height={16} fill="#9fd3c9" opacity={Math.floor(f / 15) % 2} />
      <Ink d={handRect(x - 140, top - 10, 280, 14, s.wobble, seed + 3)} fill="#8c949a" w={s.detailW * 0.7} />
    </g>
  );
};

// a small drawn robot, unbranded (FS4, flagged as a picture: N0137 no mark, no logo)
const Robot: React.FC<{x: number; y: number; k: number; f: number; job: string; seed: number}> = ({x, y, k, f, job, seed}) => {
  const bob = 4 * Math.sin(f / 9 + seed);
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${k})`}>
      <path d={handLine(0, -150, 0, -175, 1, seed)} stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-180} r={7} fill={Math.floor(f / 20 + seed) % 2 ? '#9fe3c9' : '#e8d6a0'} stroke={INK} strokeWidth={3} />
      <path d={handRect(-44, -150, 88, 64, 2, seed + 1)} fill="#c9d3d8" stroke={INK} strokeWidth={5} />
      <circle cx={-16} cy={-120} r={7} fill={INK} /><circle cx={16} cy={-120} r={7} fill={INK} />
      <path d={handRect(-52, -84, 104, 84, 2, seed + 2)} fill="#aebbc2" stroke={INK} strokeWidth={5} />
      {job === 'phone' && <path d={`M -50 -130 Q -70 -110 -50 -95`} stroke={INK} strokeWidth={5} fill="none" />}
      {job === 'read' && <path d={handRect(-40, -70, 80, 56, 2, seed + 3)} fill={PAPER} stroke={INK} strokeWidth={4} />}
      {job === 'code' && <path d={handRect(-34, -64, 68, 40, 2, seed + 4)} fill="#2f4a4c" stroke={INK} strokeWidth={4} />}
    </g>
  );
};

const FoldingChair: React.FC<{x: number; seed: number; k?: number}> = ({x, seed, k = 1}) => (
  <g transform={`translate(${x} ${FLOOR}) scale(${k})`}>
    <path d={handRect(-50, -150, 100, 70, 2, seed)} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
    <path d={handRect(-54, -84, 108, 16, 2, seed + 1)} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
    <path d={handLine(-44, -70, 40, 0, 1, seed + 2)} stroke={INK} strokeWidth={6} />
    <path d={handLine(44, -70, -40, 0, 1, seed + 3)} stroke={INK} strokeWidth={6} />
  </g>
);

export const SetBack002b: React.FC<{kind: string; f: number; lamp: number; day: boolean; t: number; sc: any}> = ({kind, f, lamp, day, t, sc}) => {
  const s = useStyle();
  const W = s.wobble;
  switch (kind) {
    case 'party': // an office party at night: dark windows, a paper garland, no logo (FS2)
      return (
        <g>
          <Wall />
          {[0, 1, 2].map((i) => <Window key={i} x={260 + i * 520} y={150} w={380} h={330} lightK={0.08} to={900} />)}
          <path d={`M 120 120 Q 960 260 1800 120`} stroke={INK} strokeWidth={3} fill="none" />
          {Array.from({length: 18}).map((_, i) => {
            const x = 160 + i * 92;
            const y = 120 + 140 * Math.sin((i / 17) * Math.PI) * 0.98;
            return <path key={i} d={`M ${x - 20} ${y} L ${x + 20} ${y} L ${x} ${y + 40} Z`} fill={['#e8b04a', '#8fb3d6', '#d8b4e2', '#9fd3c9'][i % 4]} stroke={INK} strokeWidth={3} />;
          })}
        </g>
      );
    case 'park': { // Precita-style park, during Covid: grass, trees, sky (generic, no landmark)
      return (
        <g>
          <rect x={-400} y={-300} width={2720} height={1700} fill={day ? '#cfe2ea' : '#2b3946'} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-200 + i * 520} 640 Q ${60 + i * 520} 420 ${320 + i * 520} 640 Z`} fill={mix('#7fa36b', '#5f7f52', rand(1700 + i))} stroke={INK} strokeWidth={4} />)}
          <rect x={-400} y={600} width={2720} height={1000} fill="#9cbf7f" />
          <path d={handLine(-200, 600, 2200, 610, 3, 1710)} stroke={INK} strokeWidth={4} />
          {[300, 1600].map((x, i) => (
            <g key={i}>
              <path d={handRect(x - 18, 300, 36, 320, 2, 1720 + i)} fill="#6b4a33" stroke={INK} strokeWidth={5} />
              <path d={ellipsePath(x, 260, 150, 120, 6, 1730 + i)} fill="#6f9a5c" stroke={INK} strokeWidth={5} />
            </g>
          ))}
        </g>
      );
    }
    case 'flat': // a developer's flat: one window, a shelf, a plant (generic)
      return (
        <g>
          <Wall />
          <Window x={1320} y={160} w={400} h={340} light={day ? '#fff8e6' : undefined} lightK={0.16} to={900} />
          <Shelf x={200} y={300} w={420} seed={1801} items={6} />
          <path d={handRect(760, 520, 70, 90, 2, 1810)} fill="#b8613f" stroke={INK} strokeWidth={5} />
          {[0, 1, 2].map((i) => <path key={i} d={ellipsePath(795 + (i - 1) * 30, 480 - i * 10, 30, 50, 3, 1811 + i)} fill="#6f9a5c" stroke={INK} strokeWidth={4} />)}
          {!day && <Lamp x={1000} lamp={lamp} low={250} reach={340} />}
        </g>
      );
    case 'engdesk': // an open-plan office: desks in rows, a window, headphones (generic, no logo)
      return (
        <g>
          <Wall />
          {[0, 1, 2].map((i) => <Window key={i} x={180 + i * 600} y={140} w={440} h={320} light={'#fff8e6'} lightK={0.12} to={900} />)}
          {[0, 1, 2, 3].map((i) => <path key={i} d={handRect(120 + i * 460, 560, 300, 20, 2, 1901 + i)} fill={s.propShade} stroke={INK} strokeWidth={4} opacity={0.6} />)}
        </g>
      );
    case 'ipodesk': // the illustrated IPO desk at night: panelled wall, a phone, a screen with the order book (Lamp key)
      return (
        <g>
          <Wall fill="#2a2420" />
          {Array.from({length: 7}).map((_, i) => <path key={i} d={handRect(40 + i * 270, 120, 240, 520, 2, 2001 + i)} fill="#33291f" stroke="#1d1712" strokeWidth={4} />)}
          <Ink d={handRect(1260, 180, 460, 280, W, 2010)} fill="#1d2326" />
          {Array.from({length: 6}).map((_, i) => <rect key={i} x={1290} y={210 + i * 40} width={400 * (0.4 + 0.6 * rand(2011 + i))} height={14} fill={i === 0 ? MONEY : '#9fd3c9'} opacity={0.85} />)}
          <Lamp x={760} lamp={lamp} low={230} reach={360} />
        </g>
      );
    case 'robots': // a small office in the morning (FS4): windows, a wall planner
      return (
        <g>
          <Wall />
          {[0, 1].map((i) => <Window key={i} x={240 + i * 1000} y={150} w={460} h={330} light={'#fff8e6'} lightK={0.16} to={900} />)}
          <path d={handRect(820, 180, 300, 220, 2, 2101)} fill={PAPER} stroke={INK} strokeWidth={5} />
          {Array.from({length: 12}).map((_, i) => <rect key={i} x={840 + (i % 4) * 68} y={200 + Math.floor(i / 4) * 64} width={56} height={50} fill={i === 5 ? '#e8b04a' : '#e7eef2'} stroke={INK} strokeWidth={2} />)}
        </g>
      );
    case 'govcorridor': // a cold grey government corridor: doors, a notice board with the order (S11 cold grey key)
      return (
        <g>
          <Wall fill="#8e959a" />
          {[0, 1, 2, 3].map((i) => <Door key={i} x={120 + i * 480} w={200} open={0} />)}
          <path d={handRect(1300, 220, 260, 330, 2, 2201)} fill="#6d7479" stroke={INK} strokeWidth={5} opacity={clamp((t - (sc?.orderT ?? 0) + 0.6) / 0.6)} />{/* the board comes with the order: no blank panel (N0158) */}
          <path d={handRect(1330, 250, 200, 260, 2, 2202)} fill="#f1efe9" stroke={INK} strokeWidth={3} opacity={clamp((t - (sc?.orderT ?? 0)) / 0.6)} />
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={1350} y={300 + i * 30} width={150 * (0.5 + 0.5 * rand(2210 + i))} height={7} fill="#8c8579" opacity={clamp((t - (sc?.orderT ?? 0)) / 0.6)} />)}
          <text x={1430} y={285} textAnchor="middle" fontFamily={HAND} fontSize={30} fill={INK} opacity={clamp((t - (sc?.orderT ?? 0)) / 0.6)}>ORDER</text>
          <rect x={-400} y={-300} width={2720} height={160} fill="#c8d0d6" opacity={0.25} />
        </g>
      );
    default:
      return null;
  }
};

export const Furniture002b: React.FC<{kind: string; sc?: any; t: number; f: number}> = ({kind, sc, t, f}) => {
  const s = useStyle();
  switch (kind) {
    case 'party':
      return (
        <g>
          <Desk x0={560} x1={1360} top={720} seed={1650} fill="#f1efe9" />
          {Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${600 + i * 84} 720 L ${592 + i * 84} 672 L ${616 + i * 84} 672 Z`} fill="#fdf3c4" stroke={INK} strokeWidth={3} />)}
        </g>
      );
    case 'park': {
      const fold = sc?.folded !== undefined ? clamp((t - sc.folded) / 1.5) : 0;
      const names: {text: string; i: number}[] = sc?.names ?? [];
      const xs = [380, 640, 900, 1160, 1420, 1680, 160];
      const nChairs = sc?.chairs ?? 7;
      return (
        <g opacity={1 - fold}>
          {xs.slice(0, nChairs).map((x, i) => <FoldingChair key={i} x={x} seed={1750 + i * 5} k={0.95} />)}
          {names.map((n, j) => {
            const k = ease((t - (sc?.namesT ?? 0) - j * 0.6) / 0.5);
            const x = xs[n.i];
            return k > 0 ? (
              <g key={j} opacity={k}>
                <path d={handRect(x - 110, FLOOR - 250, 220, 56, 2, 1770 + j)} fill={PAPER} stroke={INK} strokeWidth={4} />
                <text x={x} y={FLOOR - 212} textAnchor="middle" fontFamily={HAND} fontSize={30} fill={INK}>{n.text}</text>
              </g>
            ) : null;
          })}
          {sc?.pinned && <g><path d={handRect(820, FLOOR - 160, 180, 60, 2, 1790)} fill={PAPER} stroke={INK} strokeWidth={4} /><circle cx={910} cy={FLOOR - 154} r={7} fill="#b8613f" /></g>}
        </g>
      );
    }
    case 'flat':
      return (
        <g>
          <Desk x0={700} x1={1320} top={700} seed={1850} />
          <Laptop x={1010} top={700} t={t} f={f} mode={sc?.screen ?? 'text'} t0={sc?.screenT ?? 0} seed={1860} />
          {sc?.tea && <path d={handRect(1210, 660, 40, 40, 2, 1870)} fill="#f1efe9" stroke={INK} strokeWidth={4} />}
        </g>
      );
    case 'engdesk':
      return (
        <g>
          <Desk x0={640} x1={1340} top={700} seed={1950} />
          <Laptop x={990} top={700} t={t} f={f} t0={sc?.screenT ?? 0} seed={1960} />
          <path d={`M 1180 690 Q 1220 620 1260 690`} stroke={INK} strokeWidth={8} fill="none" />
        </g>
      );
    case 'ipodesk':
      return (
        <g>
          <Desk x0={520} x1={1400} top={700} seed={2050} fill="#4a3424" />
          <path d={handRect(640, 676, 120, 24, 2, 2060)} fill="#1d1712" stroke={INK} strokeWidth={4} />
          <path d={handRect(1000, 670, 220, 30, 2, 2061)} fill={PAPER} stroke={INK} strokeWidth={4} />
        </g>
      );
    case 'robots': {
      const jobs = ['code', 'phone', 'code', 'read', 'phone'];
      return (
        <g>
          <Desk x0={260} x1={1660} top={720} seed={2150} />
          {jobs.map((j, i) => <Robot key={i} x={420 + i * 280} y={720} k={0.9} f={f} job={j} seed={2160 + i * 7} />)}
        </g>
      );
    }
    default:
      return null;
  }
};

// ---------- the flat `desk` set: the file, papers falling in ----------
export type Paper = {k: string; t0: number; t1?: number; x: number; y: number; w?: number; h?: number; rot?: number; [key: string]: any};

const PaperBody: React.FC<{p: Paper; t: number; f: number; w: number; h: number}> = ({p, t, f, w, h}) => {
  const lt = t - p.t0;
  switch (p.k) {
    case 'note': { // hand-lettered lines; `fig` parts in the figure colour; `ticks` adds a tick per line at its time
      const lines: {text: string; t?: number; fig?: string; tick?: number}[] = p.lines;
      const fs = p.font ?? 54;
      return (
        <g>
          {lines.map((l, i) => {
            const k = ease((t - (l.t ?? p.t0)) / 0.4);
            if (k <= 0) return null;
            const parts = l.fig ? l.text.split(l.fig) : [l.text];
            const y = h / 2 - ((lines.length - 1) * fs * 1.25) / 2 + i * fs * 1.25 + fs * 0.35;
            return (
              <g key={i} opacity={k}>
                <text x={w / 2} y={y} textAnchor="middle" fontFamily={HAND} fontSize={fs} fill={INK}>
                  {parts[0]}{l.fig && <tspan fill={MONEY}>{l.fig}</tspan>}{parts[1] ?? ''}
                </text>
                {l.tick !== undefined && t > l.tick && <path d={`M ${w - 70} ${y - 16} l 16 18 l 30 -40`} stroke="#2f6f4f" strokeWidth={8} fill="none" opacity={ease((t - l.tick) / 0.3)} />}
              </g>
            );
          })}
        </g>
      );
    }
    case 'doc': { // a printed page: title, grey lines, a highlighted row, an optional quote under it
      const rows = p.rows ?? 9;
      const hl = p.hl;
      return (
        <g>
          {p.title && <text x={36} y={58} fontFamily="Inter" fontWeight={400} fontSize={30} fill={INK}>{p.title}</text>}
          {Array.from({length: rows}).map((_, i) => {
            const y = p.quote ? 96 + i * Math.max(0, (h - 96 - 230) / Math.max(1, rows - 1)) : 96 + i * ((h - 130) / rows);
            if (p.quote && y > h - 226) return null; // with a quote, every row and its highlight stay above it (N0171)
            const on = hl && hl.row === i ? clamp((t - hl.t) / 0.6) : 0;
            return (
              <g key={i}>
                {on > 0 && <rect x={30} y={y - 8} width={(w - 60) * on} height={22} fill="#ffe27a" opacity={0.8} />}
                <rect x={36} y={y} width={(w - 72) * (0.7 + 0.3 * rand(i + (p.seed ?? 3)))} height={7} fill="#8c8579" />
              </g>
            );
          })}
          {p.quote && (
            <g opacity={ease((t - (p.qt ?? p.t0)) / 0.5)}>
              <foreignObject x={30} y={h - 200} width={w - 60} height={190}>
                <div style={{fontFamily: 'Shantell Sans', fontSize: p.qfont ?? 28, lineHeight: 1.2, color: INK}}>{p.plain ? p.quote : `“${p.quote}”`}<div style={{fontSize: 20, opacity: 0.7, marginTop: 6}}>{p.source}</div></div>
              </foreignObject>
            </g>
          )}
          {p.foot && <text x={w - 30} y={h - 18} textAnchor="end" fontFamily="Shantell Sans" fontSize={18} fill="#6b6257">{p.foot}</text>}
        </g>
      );
    }
    case 'chart': { // a line drawn by hand, from left to right between t0 and tDraw; optional reference line
      const pts: [number, number][] = p.pts;
      const k = clamp((t - (p.tDraw0 ?? p.t0)) / Math.max(0.1, (p.tDraw1 ?? p.t0 + 2) - (p.tDraw0 ?? p.t0)));
      const X = (u: number) => 40 + u * (w - 80);
      const Y = (v: number) => h - 50 - v * (h - 110);
      const n = Math.max(2, Math.ceil(k * (pts.length - 1)) + 1);
      const d = pts.slice(0, n).map((q, i) => `${i ? 'L' : 'M'} ${X(q[0])} ${Y(q[1])}`).join(' ');
      return (
        <g>
          <path d={`M 40 ${h - 50} L ${w - 40} ${h - 50}`} stroke={INK} strokeWidth={3} />
          {p.ref !== undefined && <g><path d={`M 40 ${Y(p.ref)} L ${w - 40} ${Y(p.ref)}`} stroke={MONEY} strokeWidth={3} strokeDasharray="10 8" /><text x={w - 40} y={Y(p.ref) - 10} textAnchor="end" fontFamily={HAND} fontSize={30} fill={MONEY}>{p.refLabel}</text></g>}
          <path d={d} stroke={p.colour ?? MONEY} strokeWidth={7} fill="none" strokeLinejoin="round" />
          {(p.labels ?? []).map((l: any, i: number) => t > l.t ? <text key={i} x={X(pts[l.i][0]) + (l.dx ?? 0)} y={Y(pts[l.i][1]) + (l.dy ?? -18)} textAnchor={l.anchor ?? 'middle'} fontFamily={HAND} fontSize={l.size ?? 34} fill={l.fig ? MONEY : INK} opacity={ease((t - l.t) / 0.4)}>{l.text}</text> : null)}
          {p.title && <text x={40} y={44} fontFamily={HAND} fontSize={34} fill={INK}>{p.title}</text>}
        </g>
      );
    }
    case 'cutouts': { // three paper cut-outs of growing size, each with its label; arrows under
      const items: {label: string; t: number}[] = p.items;
      return (
        <g>
          {items.map((c, i) => {
            const k = ease((t - c.t) / 0.4);
            const s = 0.55 + i * 0.25;
            const cx = w * (0.2 + i * 0.3);
            return k > 0 ? (
              <g key={i} opacity={k} transform={`translate(${cx} ${h - 120}) scale(${s * (0.8 + 0.2 * k)})`}>
                <path d={handRect(-90, -260, 180, 260, 3, 2300 + i)} fill={['#e8d6a0', '#cfe2ea', '#d8b4e2'][i]} stroke={INK} strokeWidth={6} />
                <text x={0} y={-110} textAnchor="middle" fontFamily={HAND} fontSize={52} fill={INK}>{c.label}</text>
              </g>
            ) : null;
          })}
          {p.tArrows && t > p.tArrows && (
            <g opacity={ease((t - p.tArrows) / 0.5)}>
              <path d={`M ${w * 0.75} ${h - 50} L ${w * 0.2} ${h - 50}`} stroke={INK} strokeWidth={5} markerEnd="url(#arrowhead002)" />
              <text x={w * 0.24} y={h - 64} fontFamily={HAND} fontSize={32} fill={INK}>faster, cheaper</text>
              <path d={`M ${w * 0.25} ${h - 14} L ${w * 0.8} ${h - 14}`} stroke={INK} strokeWidth={5} markerEnd="url(#arrowhead002)" />
              <text x={w * 0.8} y={h - 22} textAnchor="end" fontFamily={HAND} fontSize={32} fill={INK}>more capable</text>
            </g>
          )}
        </g>
      );
    }
    case 'screen': { // a computer screen: a cursor that moves by itself and fills a form, or typed terminal lines
      const lines: {text: string; t: number}[] = p.lines ?? [];
      const term = p.mode === 'terminal';
      return (
        <g>
          <rect x={10} y={10} width={w - 20} height={h - 20} fill={term ? '#1d2326' : '#eef1f3'} />
          {term ? lines.map((l, i) => {
            const n = Math.floor(clamp((t - l.t) / Math.max(0.6, l.text.length / 28)) * l.text.length);
            return n > 0 ? <text key={i} x={36} y={64 + i * 46} fontFamily="monospace" fontSize={28} fill="#9fd3c9">{(l.text.startsWith('"') ? '' : '> ') + l.text.slice(0, n)}</text> : null;
          }) : (
            <g>
              {[0, 1, 2].map((i) => {
                const fill = clamp((lt - 1.5 - i * 1.2) / 1.0);
                return (
                  <g key={i}>
                    <text x={60} y={110 + i * 110} fontFamily="Shantell Sans" fontSize={24} fill="#4a4a4a">{['Name', 'Order', 'Date'][i]}</text>
                    <rect x={200} y={80 + i * 110} width={w - 300} height={48} fill="#fff" stroke="#9aa3a8" strokeWidth={3} />
                    <rect x={214} y={98 + i * 110} width={(w - 340) * 0.7 * fill} height={12} fill="#4a5a66" />
                  </g>
                );
              })}
              {(() => {
                const path = [[w * 0.8, h * 0.8], [w * 0.5, 104], [w * 0.5, 214], [w * 0.5, 324], [w * 0.75, h - 70]];
                const u = clamp(lt / 6) * (path.length - 1);
                const i = Math.min(path.length - 2, Math.floor(u));
                const q = easeInOut(u - i);
                const cx = lerp(path[i][0], path[i + 1][0], q);
                const cy = lerp(path[i][1], path[i + 1][1], q);
                return <path d={`M ${cx} ${cy} l 0 34 l 9 -9 l 8 16 l 6 -3 l -8 -15 l 13 0 Z`} fill="#fff" stroke={INK} strokeWidth={3} />;
              })()}
              {p.tag && t > p.tagT && <g opacity={ease((t - p.tagT) / 0.4)}><path d={handRect(w - 330, h - 64, 300, 48, 2, 2401)} fill="#ffe27a" stroke={INK} strokeWidth={3} /><text x={w - 180} y={h - 30} textAnchor="middle" fontFamily={HAND} fontSize={30} fill={INK}>{p.tag}</text></g>}
            </g>
          )}
          {term && <rect x={36} y={64 + lines.filter((l) => t > l.t).length * 46 - 26} width={14} height={28} fill="#9fd3c9" opacity={Math.floor(f / 15) % 2} />}
        </g>
      );
    }
    case 'tickers': { // a wall of tickers; each falls to red at its time
      const rows: {name: string; pct?: string; label?: string; fact?: string; t: number}[] = p.rows;
      return (
        <g>
          <rect x={10} y={10} width={w - 20} height={h - 20} fill="#15191c" />
          {rows.map((r, i) => {
            const k = clamp((t - r.t) / 0.8);
            return (
              <g key={i}>
                <text x={40} y={80 + i * 74} fontFamily="monospace" fontSize={40} fill="#e9ece8">{r.name}</text>
                <text x={w - 40} y={80 + i * 74} textAnchor="end" fontFamily="monospace" fontSize={40} fill={k > 0 ? mix('#9fe3c9', '#ff5a4f', k) : '#9fe3c9'}>{k > 0 ? (r.label ?? r.pct) : '·'}</text>
              </g>
            );
          })}
        </g>
      );
    }
    case 'rounds': { // funding-round cards stacked, each higher than the last
      const cards: {date: string; val: string; t: number}[] = p.cards;
      return (
        <g>
          {cards.map((c, i) => {
            const k = ease((t - c.t) / 0.45);
            const x = 30 + i * (w - 380) / Math.max(1, cards.length - 1);
            const y = h - 200 - i * (h - 260) / Math.max(1, cards.length - 1);
            return k > 0 ? (
              <g key={i} opacity={k} transform={`translate(${x} ${y - (1 - k) * 60})`}>
                <path d={handRect(0, 0, 330, 160, 2, 2500 + i)} fill={PAPER} stroke={INK} strokeWidth={5} />
                <text x={165} y={56} textAnchor="middle" fontFamily={HAND} fontSize={36} fill={INK}>{c.date}</text>
                <text x={165} y={124} textAnchor="middle" fontFamily={HAND} fontSize={56} fill={MONEY}>{c.val}</text>
              </g>
            ) : null;
          })}
        </g>
      );
    }
    case 'tower': { // the loss as a paper tower; at tMirror most of it shows as a reflection (accounting charge)
      const m = clamp((t - (p.tMirror ?? 1e9)) / 0.8);
      const full = h - 120;
      const part = full * (p.share ?? 0.9);
      return (
        <g>
          {Array.from({length: 14}).map((_, i) => {
            const y = h - 60 - (i + 1) * (full / 14);
            const inMirror = h - 60 - y > full - part ? 1 : 0;
            const g = clamp((t - p.t0 - i * 0.08) / 0.3);
            return g > 0 ? <path key={i} d={handRect(w / 2 - 110, y, 220, full / 14 - 4, 2, 2600 + i)} fill={inMirror && m > 0 ? mix('#f1efe9', '#bcd3e6', m) : '#f1efe9'} stroke={INK} strokeWidth={4} opacity={inMirror ? 1 - 0.45 * m : 1} /> : null;
          })}
          {m > 0 && <g opacity={m}><path d={`M ${w / 2 + 130} ${h - 60 - full} L ${w / 2 + 130} ${h - 60 - (full - part)}`} stroke={MONEY} strokeWidth={4} /><text x={w / 2 + 145} y={h - 60 - full + part / 2} fontFamily={HAND} fontSize={34} fill={MONEY}>{p.mirrorLabel}</text></g>}
          <text x={w / 2 - 130} y={h - 60 - full / 2} textAnchor="end" fontFamily={HAND} fontSize={40} fill={MONEY}>{p.label}</text>
          {p.cash && t > p.cashT && <text x={w / 2} y={h - 16} textAnchor="middle" fontFamily={HAND} fontSize={34} fill="#2f6f4f" opacity={ease((t - p.cashT) / 0.4)}>{p.cash}</text>}
        </g>
      );
    }
    case 'list': { // a list of names, one circled
      const items: string[] = p.items;
      const c = clamp((t - (p.tCircle ?? 1e9)) / 0.8);
      return (
        <g>
          {items.map((it, i) => <text key={i} x={60} y={70 + i * 56} fontFamily={HAND} fontSize={44} fill={INK} opacity={clamp((t - p.t0 - i * 0.15) / 0.3)}>{it}</text>)}
          {c > 0 && <path d={ellipsePath(170, 70 + p.circle * 56 - 14, 150, 36, 5, 2701)} stroke={RED} strokeWidth={6} fill="none" strokeDasharray={1000} strokeDashoffset={1000 * (1 - c)} />}
        </g>
      );
    }
    case 'loop': { // answer → critique → revise → learn, drawn by hand
      const labels: string[] = p.labels;
      const cx = w / 2;
      const cy = h / 2 + 10;
      const R = Math.min(w, h) * 0.32;
      return (
        <g>
          {labels.map((l, i) => {
            const a = -Math.PI / 2 + (i / labels.length) * Math.PI * 2;
            const k = ease((t - p.ts[i]) / 0.4);
            const a2 = a + (Math.PI * 2) / labels.length;
            return k > 0 ? (
              <g key={i} opacity={k}>
                <text x={cx + Math.cos(a) * R} y={cy + Math.sin(a) * R + 14} textAnchor="middle" fontFamily={HAND} fontSize={44} fill={INK}>{l}</text>
                <path d={`M ${cx + Math.cos(a + 0.35) * R} ${cy + Math.sin(a + 0.35) * R} A ${R} ${R} 0 0 1 ${cx + Math.cos(a2 - 0.35) * R} ${cy + Math.sin(a2 - 0.35) * R}`} stroke={INK} strokeWidth={5} fill="none" markerEnd="url(#arrowhead002)" />
              </g>
            ) : null;
          })}
        </g>
      );
    }
    default:
      return null;
  }
};

const PaperCard: React.FC<{p: Paper; t: number; f: number}> = ({p, t, f}) => {
  const k = easeInOut((t - p.t0) / 0.45);
  if (k <= 0) return null;
  const out = p.t1 !== undefined ? easeInOut((t - p.t1) / 0.5) : 0;
  if (out >= 1) return null;
  const w = p.w ?? 760;
  const h = p.h ?? 480;
  const x = p.x - w / 2 + (1 - k) * 60 + out * 900;
  const y = p.y - h / 2 - (1 - k) * 380 - out * 200;
  const flat = ['stamp', 'dime', 'card'].includes(p.k);
  if (p.k === 'stamp') {
    const s = 1 + 0.6 * (1 - ease((t - p.t0) / 0.25));
    return (
      <g transform={`translate(${p.x} ${p.y}) rotate(${p.rot ?? -8}) scale(${s})`} opacity={clamp((t - p.t0) / 0.15) * (1 - out)}>
        <path d={handRect(-(p.w ?? 520) / 2, -60, p.w ?? 520, 120, 3, 2801)} fill="none" stroke={p.colour ?? RED} strokeWidth={9} />
        <text x={0} y={18} textAnchor="middle" fontFamily={HAND} fontSize={p.font ?? 58} fill={p.colour ?? RED}>{p.text}</text>
      </g>
    );
  }
  if (p.k === 'dime') { // the dime, spinning (cos width), a soft shadow
    const sp = Math.cos(f / (p.slow ?? 4));
    return (
      <g transform={`translate(${p.x} ${p.y})`} opacity={k * (1 - out)}>
        <ellipse cx={0} cy={110} rx={90} ry={16} fill="#000" opacity={0.25} />
        <ellipse cx={0} cy={0} rx={Math.max(6, 100 * Math.abs(sp))} ry={100} fill={sp > 0 ? '#c9ccd0' : '#aeb2b6'} stroke={INK} strokeWidth={5} />
        {Math.abs(sp) > 0.5 && <text x={0} y={16} textAnchor="middle" fontFamily={HAND} fontSize={44 * Math.abs(sp)} fill={INK}>10¢</text>}
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${(p.rot ?? 0) + (1 - k) * 8 + out * 10} ${w / 2} ${h / 2})`} opacity={1 - out}>
      {!flat && <rect x={12} y={16} width={w} height={h} fill="#000" opacity={0.25} />}
      <path d={handRect(0, 0, w, h, 2, 2900 + Math.round(p.x))} fill={p.k === 'tickers' || (p.k === 'screen' && p.mode === 'terminal') ? '#2a3034' : p.paper ?? '#fdfcf8'} stroke="#d8d2c4" strokeWidth={2} />
      <PaperBody p={p} t={t} f={f} w={w} h={h} />
      {p.caption && <text x={w / 2} y={h + 46} textAnchor="middle" fontFamily={HAND} fontSize={32} fill="#f6f0e2">{p.caption}</text>}
    </g>
  );
};

// papers shown inside a place (a screen on the wall, a sheet on the table): A3 v3, N0174 'illustrate at the place'
export const PlacePapers: React.FC<{t: number; f: number; sc: any}> = ({t, f, sc}) => {
  const papers: Paper[] = (sc.items ?? []).find((i: any) => i.kind === 'papers')?.papers ?? [];
  return <g>{papers.map((p, i) => <PaperCard key={i} p={p} t={t} f={f} />)}</g>;
};

export const DeskFlat: React.FC<{t: number; f: number; sc: any}> = ({t, f, sc}) => {
  const papers: Paper[] = (sc.items ?? []).find((i: any) => i.kind === 'papers')?.papers ?? [];
  const lamp = sc.lampCone; // a Lamp cone on the desk (S13 the dime)
  const grey = sc.key === 'grey';
  return (
    <g>
      <defs><marker id="arrowhead002" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 Z" fill={INK} /></marker></defs>
      <rect x={-400} y={-300} width={2720} height={1680} fill={grey ? '#6d7479' : '#6b4a33'} />
      {Array.from({length: 14}).map((_, i) => <path key={i} d={handLine(-200, i * 90 - 40, 2200, i * 90 - 10 + 20 * rand(i), 3, 1200 + i)} stroke={grey ? '#5d6468' : '#5a3d2a'} strokeWidth={3} opacity={0.6} />)}
      {sc.file && <g><path d={handRect(360, 150, 1200, 800, 3, 2990)} fill="#c9a66b" stroke={INK} strokeWidth={6} /><path d={handRect(360, 110, 320, 60, 3, 2991)} fill="#c9a66b" stroke={INK} strokeWidth={6} /></g>}
      {lamp && <g><radialGradient id="deskcone002"><stop offset="0" stopColor="#fff1c9" stopOpacity={0.4} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient><rect x={-400} y={-300} width={2720} height={1680} fill="#000" opacity={0.4} /><ellipse cx={lamp.x} cy={lamp.y} rx={560} ry={440} fill="url(#deskcone002)" /></g>}
      {papers.map((p, i) => <PaperCard key={i} p={p} t={t} f={f} />)}
      {lamp && lamp.fade !== undefined && <rect x={-400} y={-300} width={2720} height={1680} fill="#000" opacity={0.75 * clamp((t - lamp.fade) / 2.5)} />}
    </g>
  );
};
