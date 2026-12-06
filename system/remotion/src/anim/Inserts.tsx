import React from 'react';
import {useStyle} from '../lib/style';
import {mix} from '../lib/look';
import {ellipsePath, handLine, handRect, rand} from '../lib/geom';
import {Ink} from '../components/Ink';
import {FactView, formatFact} from '../reel/BlockFrame';
import {clamp, ease, easeBack, easeInOut, lerp} from './rig';

// Inserts and figures of the animation test (session 06d): documents, the ledger, the money flow, counters,
// the timeline, the stage card. Values and dates come from facts.json (via the reel data); nothing typed here
// is a number. Everything animates in: the highlighter draws, the counter counts, the stamp lands, money flows.

const FPS = 30;
const sec = (t: number, t0: number) => t - t0;

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const asOfText = (f?: FactView) => {
  const m = (f?.as_of ?? '').match(/^(\d{4})(?:-(\d{2}))?/);
  if (!m) return '';
  return m[2] ? `${MONTHS[+m[2] - 1]} ${m[1]}` : m[1];
};

// counting figure: rises from 0 to the fact's value and lands exactly on the spoken figure (t1)
export const countedText = (f: FactView, t: number, t0: number, t1: number) => {
  const k = clamp((t - t0) / Math.max(t1 - t0, 0.1));
  const e = 1 - Math.pow(1 - k, 3);
  const v = (f.value ?? 0) * e;
  const shown = k >= 1 ? f.value : Math.round(v * 10) / 10;
  return formatFact({...f, value: shown});
};

export const Counter: React.FC<{fact: FactView; t: number; t0: number; t1: number; x: number; y: number; label: string}> = ({fact, t, t0, t1, x, y, label}) => {
  const s = useStyle();
  if (t < t0 - 0.2) return null;
  const inK = ease((t - t0 + 0.2) / 0.4);
  const land = t >= t1 ? easeBack(clamp((t - t1) / 0.35), 2.2) : 0;
  const pop = t >= t1 ? 1 + 0.12 * (1 - land) * Math.sin(clamp((t - t1) / 0.35) * Math.PI) : 1;
  const text = countedText(fact, t, t0, t1) ?? '';
  const w = 120 + text.length * 44;
  return (
    <g transform={`translate(${x} ${y + (1 - inK) * 40}) scale(${pop})`} opacity={inK}>
      <path d={handRect(-w / 2, -92, w, 184, 3, 777)} fill="rgba(16,22,25,0.84)" stroke={s.ink === '#141414' ? '#141414' : '#000'} strokeWidth={5} />
      <text x={0} y={18} textAnchor="middle" fontSize={92} fontFamily="Caveat Brush" fill="#ffb627" data-fact={fact.id}>{text}</text>
      <text x={0} y={66} textAnchor="middle" fontSize={26} fontFamily="Shantell Sans" fontWeight={500} fill="#f3ede4" opacity={0.85}>{label}</text>
    </g>
  );
};

// session 08: the page shows the source's own words (facts.json `quote`), typeset, never invented. Grey ruled lines
// stand for the text around the passage (not readable, not made up). The passage is highlighted as the voice reads it:
// the highlight entries share the quote's lines in order. Header: the document, its publisher and the locator.
const wrap = (text: string, max: number): string[] => {
  const out: string[] = [];
  let line = '';
  for (const w of text.split(/\s+/)) {
    if (line && (line + ' ' + w).length > max) {
      out.push(line);
      line = w;
    } else line = line ? line + ' ' + w : w;
  }
  if (line) out.push(line);
  return out;
};
export const DocPage: React.FC<{t: number; fact: FactView; doc: {quote: string | null; locator: string; title: string; publisher: string}; lines: number; highlights: {rows: number[]; t: number}[]}> = ({t, fact, doc, lines, highlights}) => {
  const s = useStyle();
  const x = 470;
  const y = 90;
  const w = 980;
  const h = 900;
  const q = (doc.quote ?? '').trim();
  const lead = q && /^[a-z]/.test(q) ? '\u2026' : '';
  const tail = q && !/[.!?]$/.test(q) ? '\u2026' : '';
  const qLines = wrap(`${lead}${q}${tail}`, 46);
  const fs = 34;
  const lh = 52;
  const before = 3;
  const after = Math.max(2, Math.min(4, lines - qLines.length - before));
  const textX = x + 70;
  const textW = w - 140;
  const top = y + 230;
  const qTop = top + before * lh;
  const nH = Math.max(highlights.length, 1);
  const startOf = (i: number) => {
    const k = Math.min(nH - 1, Math.floor((i * nH) / Math.max(qLines.length, 1)));
    const group = Array.from({length: qLines.length}, (_, j) => j).filter((j) => Math.min(nH - 1, Math.floor((j * nH) / qLines.length)) === k);
    return {t0: highlights[k]?.t ?? Infinity, order: group.indexOf(i)};
  };
  const ruled = (ly: number, i: number, frac: number) => (
    <path key={`r${i}`} d={handLine(textX, ly, textX + textW * frac, ly, 1.5, i + 90)} stroke="#55514a" strokeWidth={6} strokeLinecap="round" opacity={0.35} />
  );
  return (
    <g>
      <rect x={-500} y={-300} width={2920} height={1680} fill={mix(s.prop, '#000000', 0.45)} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={handLine(-500, 120 + i * 180, 2420, 140 + i * 180, 2, 950 + i)} stroke={mix(s.propShade, '#000000', 0.5)} strokeWidth={6} opacity={0.5} />)}
      <path d={handRect(x + 18, y + 22, w, h, 3, 80)} fill="#000" opacity={0.3} />
      <g transform={`rotate(-1.2 ${x + w / 2} ${y + h / 2})`}>
        <path d={handRect(x, y, w, h, 3, 81)} fill="#fbfaf6" stroke={s.ink} strokeWidth={5} />
        <text x={textX} y={y + 78} fontSize={30} fontFamily="Inter" fontWeight={400} fill="#1d1b18">{doc.title.length > 50 ? doc.title.slice(0, 48).replace(/\s+\S*$/, '') + '\u2026' : doc.title}</text>
        <text x={textX} y={y + 118} fontSize={22} fontFamily="Inter" fill="#55514a">{doc.publisher}</text>
        <text x={textX} y={y + 150} fontSize={20} fontFamily="Inter" fill="#7a756c">{doc.locator.length > 70 ? doc.locator.slice(0, 68) + '\u2026' : doc.locator}</text>
        <path d={handLine(textX, y + 176, textX + textW, y + 176, 1, 85)} stroke="#55514a" strokeWidth={2} opacity={0.6} />
        {Array.from({length: before}).map((_, i) => ruled(top + i * lh - 10, i, i % 3 === 2 ? 0.7 : 0.98))}
        {qLines.map((ln, i) => {
          const ly = qTop + i * lh;
          const {t0, order} = startOf(i);
          const p = clamp((t - t0) / 0.55 - order);
          const lw = Math.min(textW, ln.length * fs * 0.49);
          return (
            <g key={`q${i}`}>
              {p > 0 && <path d={`M ${textX - 10} ${ly - fs * 0.95} L ${textX - 10 + (lw + 20) * easeInOut(p)} ${ly - fs * 1.0} L ${textX - 10 + (lw + 20) * easeInOut(p)} ${ly + fs * 0.32} L ${textX - 10} ${ly + fs * 0.36} Z`} fill="#ffb627" opacity={0.78} />}
              <text x={textX} y={ly} fontSize={fs} fontFamily="Inter" fill="#141414" data-fact={fact.id}>{ln}</text>
            </g>
          );
        })}
        {Array.from({length: after}).map((_, i) => ruled(qTop + (qLines.length + i) * lh - 10, i + 20, i % 3 === 2 ? 0.62 : 0.97))}
        <text x={x + w - 40} y={y + 40} textAnchor="end" fontSize={18} fontFamily="Inter" fill="#7a756c">excerpt, in the source's own words</text>
      </g>
    </g>
  );
};

// the ledger: one row per bet, a stamp lands on the row at the spoken word
// 06e: up to 5 rows (tighter spacing), a row can be written in at `t`, carry a small `flag` note (written at flag.t),
// and a stamp's lettering shrinks to fit its text
type LedgerRow = {label: string; t?: number; flag?: {text: string; t: number}};
export const Ledger: React.FC<{t: number; rows: LedgerRow[]; stamps: {row: number; text: string; t: number; tone: string}[]; dim?: number}> = ({t, rows, stamps, dim}) => {
  const s = useStyle();
  const x = 360;
  const y = 150;
  const w = 1200;
  const h = 780;
  const dk = dim ? ease((t - dim) / 1.2) : 0;
  const dense = rows.length > 3;
  const step = dense ? 140 : 220;
  return (
    <g>
      <rect x={-500} y={-300} width={2920} height={1680} fill={mix(s.prop, '#000000', 0.4)} />
      <path d={handRect(x + 20, y + 26, w, h, 3, 960)} fill="#000" opacity={0.3} />
      <path d={handRect(x - 20, y - 16, w + 40, h + 32, 3, 961)} fill="#5c2e22" stroke={s.ink} strokeWidth={5} />
      <path d={handRect(x, y, w / 2 - 6, h, 3, 962)} fill="#f4ecd8" stroke={s.ink} strokeWidth={4} />
      <path d={handRect(x + w / 2 + 6, y, w / 2 - 6, h, 3, 963)} fill="#f4ecd8" stroke={s.ink} strokeWidth={4} />
      {Array.from({length: 13}).map((_, i) => (
        <g key={i}>
          <path d={`M ${x + 30} ${y + 80 + i * 52} L ${x + w / 2 - 30} ${y + 80 + i * 52}`} stroke="#9fb6c4" strokeWidth={2} />
          <path d={`M ${x + w / 2 + 36} ${y + 80 + i * 52} L ${x + w - 30} ${y + 80 + i * 52}`} stroke="#9fb6c4" strokeWidth={2} />
        </g>
      ))}
      <path d={`M ${x + 150} ${y + 30} L ${x + 150} ${y + h - 30}`} stroke="#d98b8b" strokeWidth={2} />
      {rows.map((r, i) => {
        const ry = y + 170 + i * step;
        const wk = r.t !== undefined ? clamp((t - r.t) / 0.8) : 1;
        if (wk <= 0) return null;
        const fk = r.flag ? clamp((t - r.flag.t) / 0.6) : 0;
        return (
          <g key={i}>
            <text x={x + 70} y={ry} fontSize={rows.length > 3 ? 54 : 64} fontFamily="Caveat Brush" fill="#2b1a12" opacity={wk}>{r.label}</text>
            {Array.from({length: dense ? 1 : 3}).map((_, j) => <path key={j} d={handLine(x + 70, ry + 40 + j * 36, x + 70 + (400 - j * 60) * wk, ry + 40 + j * 36, 2, i * 10 + j)} stroke="#55514a" strokeWidth={4} opacity={0.45} />)}
            {fk > 0 && <text x={x + 74} y={ry + (dense ? 78 : 150)} fontSize={34} fontFamily="Caveat Brush" fill="#b0392b" opacity={fk} transform={`rotate(-1.5 ${x + 74} ${ry + 80})`}>{r.flag!.text}</text>}
          </g>
        );
      })}
      {stamps.map((st, i) => {
        const d = t - st.t;
        if (d < -0.05) return null;
        const k = clamp(d / 0.18);
        const sc = lerp(1.9, 1, easeInOut(k));
        const col = st.tone === 'down' ? '#b0392b' : st.tone === 'up' ? '#d98a00' : '#3d4a5c';
        const cx = x + w / 2 + 300;
        const cy = y + 150 + st.row * step;
        const fs = Math.min(dense ? 70 : 88, 560 / Math.max(st.text.length, 1) * 1.9);
        const bw = Math.max(dense ? 300 : 340, st.text.length * fs * 0.48 + 70);
        const bh = dense ? 104 : 130;
        return (
          <g key={i} transform={`translate(${cx} ${cy}) rotate(${-8 + (i % 4) * 4}) scale(${sc})`} opacity={clamp(k * 1.5)}>
            <path d={handRect(-bw / 2, -bh * 0.54, bw, bh, 4, 970 + i)} fill="none" stroke={col} strokeWidth={10} />
            <text x={0} y={fs * 0.32} textAnchor="middle" fontSize={fs} fontFamily="Caveat Brush" fill={col}>{st.text}</text>
            {k >= 1 && Array.from({length: 18}).map((_, j) => <circle key={j} cx={-bw / 2 + 10 + rand(j + i * 40) * (bw - 20)} cy={-bh * 0.46 + rand(j * 3 + i) * bh * 0.85} r={2 + rand(j) * 3} fill={col} opacity={0.5} />)}
          </g>
        );
      })}
      {dk > 0 && <rect x={-500} y={-300} width={2920} height={1680} fill="#05080a" opacity={0.45 * dk} />}
    </g>
  );
};

// what a standard is: games written for one shared language; a chip outside it gets nothing
export const Standard: React.FC<{t: number; mode: 'lost' | 'joined'; tJoin?: number; f: number}> = ({t, mode, tJoin = 0, f}) => {
  const s = useStyle();
  const hub: [number, number] = [700, 540];
  const join = mode === 'joined' ? easeInOut((t - tJoin) / 1.2) : 0;
  const chip: [number, number] = [lerp(1450, 960, join), 540];
  const games = Array.from({length: 7}).map((_, i) => {
    const a = (-0.95 + (i / 6) * 1.9) + Math.PI;
    return [hub[0] + Math.cos(a) * 470, hub[1] + Math.sin(a) * 330] as [number, number];
  });
  const day = s.light === null;
  return (
    <g>
      <rect x={-500} y={-300} width={2920} height={1680} fill={day ? mix(s.wall, '#ffffff', 0.2) : mix(s.wall, '#000000', 0.25)} />
      {games.map((g, i) => {
        const dash = (f * 3 + i * 17) % 40;
        return (
          <g key={i}>
            <path d={`M ${g[0]} ${g[1]} Q ${(g[0] + hub[0]) / 2} ${g[1] - 40} ${hub[0]} ${hub[1]}`} stroke={day ? '#2b5c6b' : '#ffd9a0'} strokeWidth={6} fill="none" strokeDasharray="18 22" strokeDashoffset={-dash} opacity={0.85} />
            <g transform={`translate(${g[0]} ${g[1]}) rotate(${(rand(i) - 0.5) * 10})`}>
              <Ink d={handRect(-44, -58, 88, 116, s.wobble, 980 + i)} fill={[ '#b0392b', '#3c5e8a', '#6b8f3a', '#8a5a9a', '#d98a00', '#2f6b6b', '#9a4a2f'][i]} w={s.detailW * 0.7} />
              <Ink d={handRect(-30, -40, 60, 46, s.wobble, 990 + i)} fill="#f3ede4" w={s.detailW * 0.5} />
            </g>
          </g>
        );
      })}
      <Ink d={ellipsePath(hub[0], hub[1], 88, 88, s.wobble, 995)} fill={day ? '#ffffff' : '#f3ede4'} />
      {[0, 1, 2].map((i) => <rect key={i} x={hub[0] - 36 + i * 28} y={hub[1] - 30} width={14} height={60} rx={4} fill={s.ink} />)}
      {/* the chip: alone (lost) or plugged in (joined) */}
      <path d={`M ${hub[0] + 88} ${hub[1]} L ${chip[0] - 90} ${chip[1]}`} stroke={join > 0.98 ? (day ? '#2b5c6b' : '#ffd9a0') : '#777'} strokeWidth={6} strokeDasharray={join > 0.98 ? '18 22' : '6 18'} strokeDashoffset={join > 0.98 ? -((f * 3) % 40) : 0} opacity={mode === 'lost' ? 0.4 : 0.9} />
      <g transform={`translate(${chip[0]} ${chip[1]})`}>
        <Ink d={handRect(-90, -90, 180, 180, s.wobble, 996)} fill="#1d1d1f" />
        <Ink d={handRect(-52, -52, 104, 104, s.wobble, 997)} fill="#3a3a3f" w={s.detailW * 0.6} />
        {Array.from({length: 6}).map((_, i) => (
          <g key={i} stroke="#c9a24a" strokeWidth={6}>
            <path d={`M ${-70 + i * 28} -90 L ${-70 + i * 28} -112`} />
            <path d={`M ${-70 + i * 28} 90 L ${-70 + i * 28} 112`} />
          </g>
        ))}
      </g>
      {mode === 'lost' && <rect x={1250} y={300} width={420} height={480} fill={mix(s.wall, '#000000', 0.6)} opacity={0.3} />}
    </g>
  );
};

// money flow, left to right (bible §6): notes travel along an arc; the amount lands on the spoken figure
export const MoneyFlow: React.FC<{t: number; f: number; from: string; to: string; fact: FactView; t0: number; t1: number; label: string}> = ({t, f, from, to, fact, t0, t1, label}) => {
  const s = useStyle();
  const A: [number, number] = [420, 600];
  const B: [number, number] = [1500, 600];
  const node = (p: [number, number], name: string, k: number, seed: number) => (
    <g transform={`translate(${p[0]} ${p[1]})`}>
      <Ink d={handRect(-170, -140, 340, 280, s.wobble, seed)} fill={mix(s.wall, '#ffffff', 0.55)} />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={-130 + c * 66} y={-100 + r * 62} width={40} height={36} fill={s.window} stroke={s.ink} strokeWidth={3} />))}
      <text x={0} y={205} textAnchor="middle" fontSize={68} fontFamily="Caveat Brush" fill="#141414">{name}</text>
      {k > 0 && <ellipse cx={0} cy={0} rx={190 + 20 * k} ry={160 + 20 * k} fill="none" stroke="#ffb627" strokeWidth={6} opacity={k} />}
    </g>
  );
  const go = clamp((t - t0) / 0.6);
  const arrived = t >= t1 ? ease((t - t1) / 0.5) : 0;
  const notes = Array.from({length: 9}).map((_, i) => {
    const u = ((f * 0.012 + i / 9) % 1);
    const x = lerp(A[0] + 180, B[0] - 180, u);
    const y = A[1] - 40 - Math.sin(Math.PI * u) * 260;
    return {x, y, r: Math.sin(f / 9 + i) * 18, o: Math.sin(Math.PI * u)};
  });
  const text = t >= t0 ? countedText(fact, t, t0 + 0.3, t1) : '';
  return (
    <g>
      <rect x={-500} y={-300} width={2920} height={1680} fill={mix(s.wall, '#ffffff', 0.25)} />
      {node(A, from, 0, 1001)}
      {node(B, to, arrived * (1 - ease((t - t1 - 0.6) / 0.8)), 1002)}
      <path d={`M ${A[0] + 180} ${A[1] - 40} Q 960 ${A[1] - 560} ${B[0] - 180} ${B[1] - 40}`} stroke="#ffb627" strokeWidth={10} strokeDasharray="24 20" strokeDashoffset={-(f * 4) % 44} fill="none" opacity={go * 0.8} />
      <path d={`M ${B[0] - 200} ${B[1] - 70} L ${B[0] - 176} ${B[1] - 38} L ${B[0] - 214} ${B[1] - 30}`} stroke="#ffb627" strokeWidth={10} fill="none" strokeLinejoin="round" opacity={go} />
      {go > 0 && notes.map((n, i) => (
        <g key={i} transform={`translate(${n.x} ${n.y}) rotate(${n.r})`} opacity={n.o * go}>
          <rect x={-40} y={-22} width={80} height={44} rx={6} fill="#cfe3b8" stroke={s.ink} strokeWidth={4} />
          <circle cx={0} cy={0} r={11} fill="none" stroke="#6b8f3a" strokeWidth={4} />
        </g>
      ))}
      {t >= t0 && (
        <g transform={`translate(960 220)`}>
          <path d={handRect(-330, -90, 660, 180, 3, 1003)} fill="rgba(16,22,25,0.86)" stroke="#000" strokeWidth={5} />
          <text x={0} y={22} textAnchor="middle" fontSize={96} fontFamily="Caveat Brush" fill="#ffb627" data-fact={fact.id}>{text}</text>
          <text x={0} y={70} textAnchor="middle" fontSize={26} fontFamily="Shantell Sans" fill="#f3ede4">{label}</text>
        </g>
      )}
      <text x={1880} y={1050} textAnchor="end" fontSize={22} fontFamily="Shantell Sans" fill="#141414" opacity={0.8}>Source: {fact.publisher}, {fact.source}</text>
    </g>
  );
};

// timeline strip: each event appears at its spoken date (dates from facts)
export const TimelineStrip: React.FC<{t: number; events: {fact: FactView; t: number; label: string}[]}> = ({t, events}) => {
  if (t < events[0].t - 0.3) return null;
  const x = 360;
  const w = 1200;
  const y = 120;
  const k = ease((t - events[0].t + 0.3) / 0.6);
  return (
    <g>
      <path d={handRect(x - 40, y - 80, w + 80, 190, 3, 1010)} fill="rgba(16,22,25,0.82)" opacity={k} />
      <path d={`M ${x} ${y + 20} L ${x + w * k} ${y + 20}`} stroke="#f3ede4" strokeWidth={6} strokeLinecap="round" />
      {events.map((e, i) => {
        const ek = ease((t - e.t) / 0.4);
        if (ek <= 0) return null;
        const ex = x + (w * (i + 0.5)) / events.length;
        const val = formatFact(e.fact);
        return (
          <g key={i} opacity={ek} transform={`translate(0 ${(1 - ek) * 16})`}>
            <circle cx={ex} cy={y + 20} r={14} fill="#ffb627" stroke="#000" strokeWidth={4} />
            <text x={ex} y={y - 16} textAnchor="middle" fontSize={44} fontFamily="Caveat Brush" fill="#ffb627" data-fact={e.fact.id}>{asOfText(e.fact)}</text>
            <text x={ex} y={y + 76} textAnchor="middle" fontSize={32} fontFamily="Shantell Sans" fontWeight={500} fill="#f3ede4">{e.label}{val ? ` ${val} a share` : ''}</text>
          </g>
        );
      })}
    </g>
  );
};

// the trade-show card turning under the spotlight; the screen behind draws pictures fast
export const StageCard: React.FC<{t: number; f: number; tSpot: number; tDraw: number}> = ({t, f, tSpot, tDraw}) => {
  // D-62: the spotlight comes up smoothly over 1.5 s (no switch-on flicker)
  const on = ease((t - tSpot) / 1.5);
  const ang = (f / FPS) * 0.9;
  const sx = Math.cos(ang);
  const draw = clamp((t - tDraw) / 3.2);
  const tris = Array.from({length: 90}).map((_, i) => {
    const r = Math.floor(i / 15);
    const c = i % 15;
    const x = 600 + c * 48 + (r % 2) * 24;
    const y = 470 - r * 52 - 40 * Math.sin(c / 3 + r / 2);
    return {x, y, i};
  });
  return (
    <g>
      {/* screen behind */}
      {draw > 0 && tris.slice(0, Math.floor(draw * tris.length)).map(({x, y, i}) => (
        <path key={i} d={`M ${x} ${y} L ${x + 48} ${y + 6} L ${x + 22} ${y - 46} Z`} fill={`hsl(${190 + (i % 15) * 6}, 55%, ${40 + (i % 7) * 5}%)`} stroke="#d8fff4" strokeWidth={2} opacity={0.9} />
      ))}
      {/* spotlight */}
      <path d={`M 900 -40 L 1020 -40 L 1180 ${760} L 740 ${760}`} fill="#fff8e6" opacity={0.28 * on} />
      <ellipse cx={960} cy={735} rx={230} ry={30} fill="#fff8e6" opacity={0.4 * on} />
      {/* stand + card */}
      <path d="M 960 735 L 960 640" stroke="#141414" strokeWidth={10} />
      <path d="M 900 740 L 1020 740" stroke="#141414" strokeWidth={12} strokeLinecap="round" />
      <g transform={`translate(960 600) scale(${Math.max(0.06, Math.abs(sx))} 1)`}>
        <path d={handRect(-160, -60, 320, 110, 2, 1020)} fill={sx > 0 ? '#2f5b7a' : '#1f3b52'} stroke="#141414" strokeWidth={7} />
        {sx > 0 && <path d={handRect(-50, -40, 100, 64, 2, 1021)} fill="#1d1d1f" stroke="#141414" strokeWidth={5} />}
        <path d="M -140 50 L -140 66 M -110 50 L -110 66 M -80 50 L -80 66 M -50 50 L -50 66 M -20 50 L -20 66" stroke="#c9a24a" strokeWidth={6} />
      </g>
      {on > 0.5 && [0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2 + f / 20;
        return <path key={i} d={`M ${960 + Math.cos(a) * 200} ${600 + Math.sin(a) * 90} l 8 0`} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.45} />;
      })}
    </g>
  );
};
