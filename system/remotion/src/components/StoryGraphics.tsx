import React from 'react';
import {useStyle} from '../lib/style';
import {handLine, handRect, ellipsePath} from '../lib/geom';

// Story graphics (D-37): timeline, org chart, real-document highlight.
// Dates and figures come from props with fact ids (PI1); labels carry no digits.
type Fact = {fact: string};

export type TimelineEvent = Fact & {date: string; label: string; mood?: 'up' | 'down' | 'neutral'};
export const Timeline: React.FC<{events: TimelineEvent[]; x: number; y: number; w: number; progress: number}> = ({events, x, y, w, progress}) => {
  const s = useStyle();
  const n = events.length;
  const shown = Math.floor(progress * n + 0.001);
  return (
    <g>
      <path d={handLine(x, y, x + w * Math.min(1, progress), y, s.wobble, 51)} stroke={s.ink === '#2b1a12' ? s.text : s.ink} strokeWidth={s.lineW} strokeLinecap="round" fill="none" />
      {events.slice(0, shown).map((e, i) => {
        const ex = x + (w * (i + 0.5)) / n;
        const col = e.mood === 'down' ? '#d9534f' : e.mood === 'up' ? s.accent : s.text;
        return (
          <g key={e.fact}>
            <path d={ellipsePath(ex, y, 16, 16, s.wobble * 0.5, 60 + i)} fill={col} stroke={s.ink} strokeWidth={4} />
            <text x={ex} y={y - 40} textAnchor="middle" fontSize={50} fontFamily={s.titleFont} fontWeight={s.titleWeight} fill={s.accent} data-fact={e.fact}>
              {e.date}
            </text>
            <text x={ex} y={y + 70} textAnchor="middle" fontSize={34} fontFamily={s.bodyFont} fontWeight={s.bodyWeight} fill={s.text}>
              {e.label}
            </text>
          </g>
        );
      })}
    </g>
  );
};

export type OrgNode = {id: string; label: string; role: string; parent?: string; highlight?: boolean};
export const OrgChart: React.FC<{nodes: OrgNode[]; x: number; y: number; w: number}> = ({nodes, x, y, w}) => {
  const s = useStyle();
  const levels: OrgNode[][] = [];
  const depth = (n: OrgNode): number => (n.parent ? 1 + depth(nodes.find((m) => m.id === n.parent)!) : 0);
  nodes.forEach((n) => (levels[depth(n)] ??= []).push(n));
  const pos: Record<string, [number, number]> = {};
  levels.forEach((lv, d) =>
    lv.forEach((n, i) => {
      if (!n.parent) return void (pos[n.id] = [x + (w * (i + 0.5)) / lv.length, y]);
      const sib = lv.filter((m) => m.parent === n.parent);
      const k = sib.indexOf(n);
      const spread = d === 1 ? w / Math.max(sib.length, 1) : 340;
      pos[n.id] = [pos[n.parent][0] + (k - (sib.length - 1) / 2) * spread, y + d * 190];
    }),
  );
  const bw = 300;
  const bh = 110;
  return (
    <g>
      {nodes.filter((n) => n.parent).map((n) => {
        const [cx, cy] = pos[n.id];
        const [px, py] = pos[n.parent!];
        return <path key={`l${n.id}`} d={handLine(px, py + bh / 2, cx, cy - bh / 2, s.wobble, n.id.length)} stroke={s.text} strokeWidth={4} fill="none" opacity={0.7} />;
      })}
      {nodes.map((n, i) => {
        const [cx, cy] = pos[n.id];
        return (
          <g key={n.id}>
            <path d={handRect(cx - bw / 2, cy - bh / 2, bw, bh, s.wobble, 70 + i)} fill={s.panel} stroke={n.highlight ? s.accent : s.text} strokeWidth={n.highlight ? 6 : 3} />
            <text x={cx} y={cy - 4} textAnchor="middle" fontSize={38} fontFamily={s.titleFont} fontWeight={s.titleWeight} fill={s.text}>
              {n.label}
            </text>
            <text x={cx} y={cy + 34} textAnchor="middle" fontSize={25} fontFamily={s.bodyFont} fill={s.text} opacity={0.8}>
              {n.role}
            </text>
          </g>
        );
      })}
    </g>
  );
};

// Real document: a captured page (image in production; scribbled lines here) with the key passage
// highlighted in the accent colour and the source on screen (bible §6).
export const DocHighlight: React.FC<{x: number; y: number; w: number; h: number; lines: number; highlight: [number, number]; progress: number; source: string; image?: string}> = ({x, y, w, h, lines, highlight, progress, source, image}) => {
  const s = useStyle();
  const lh = (h - 120) / lines;
  return (
    <g>
      <path d={handRect(x + 10, y + 12, w, h, s.wobble, 80)} fill="#000" opacity={0.25} />
      <path d={handRect(x, y, w, h, s.wobble, 81)} fill="#fbfaf6" stroke={s.ink} strokeWidth={4} />
      {image ? (
        <image href={image} x={x + 20} y={y + 20} width={w - 40} height={h - 100} preserveAspectRatio="xMidYMin slice" />
      ) : (
        Array.from({length: lines}).map((_, i) => {
          const ly = y + 50 + i * lh;
          const lw = (w - 80) * (i % 4 === 3 ? 0.6 : 0.95);
          const hl = i >= highlight[0] && i <= highlight[1];
          return (
            <g key={i}>
              {hl && <rect x={x + 34} y={ly - lh * 0.45} width={lw * Math.min(1, Math.max(0, progress * (highlight[1] - highlight[0] + 1) - (i - highlight[0])))} height={lh * 0.8} fill={s.accent} opacity={0.75} />}
              <path d={handLine(x + 40, ly, x + 40 + lw, ly, 1.5, i + 90)} stroke="#55514a" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
            </g>
          );
        })
      )}
      <text x={x + w - 24} y={y + h - 26} textAnchor="end" fontSize={20} fontFamily={s.bodyFont} fill="#333">
        {source}
      </text>
    </g>
  );
};
