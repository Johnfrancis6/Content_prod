import React from 'react';
import {interpolate, Easing} from 'remotion';
import {useStyle} from '../lib/style';
import {smoothOpen, handRect} from '../lib/geom';

// Data graphic: growth curve + counter. Every figure comes from props carrying a fact id (PI1);
// the component never holds a number of its own.
export type FactValue = {value: number; fact: string};
export type Point = {x: string; y: FactValue};
export type GrowthChartProps = {
  label: string; // what is measured, no digits (PI1)
  unit: {prefix?: string; suffix?: string; divisor?: number; decimals?: number};
  points: Point[];
  counter: FactValue; // the figure shown big, in the accent colour
  progress: number; // 0 → 1, drawing of the curve
  box: {x: number; y: number; w: number; h: number};
  source: string; // shown on screen (bible §6)
};

export const formatValue = (v: number, u: GrowthChartProps['unit']) =>
  `${u.prefix ?? ''}${(v / (u.divisor ?? 1)).toFixed(u.decimals ?? 0)}${u.suffix ?? ''}`;

export const GrowthChart: React.FC<GrowthChartProps> = ({label, unit, points, counter, progress, box, source}) => {
  const s = useStyle();
  const pad = {l: 40, r: 40, t: 170, b: 90};
  const gx = box.x + pad.l;
  const gy = box.y + pad.t;
  const gw = box.w - pad.l - pad.r;
  const gh = box.h - pad.t - pad.b;
  const max = Math.max(...points.map((p) => p.y.value)) * 1.08;
  const pts = points.map((p, i) => [gx + (gw * i) / (points.length - 1), gy + gh - (gh * p.y.value) / max] as [number, number]);
  const d = smoothOpen(pts, s.wobble * 1.5, 42);
  const len = 2000;
  const shown = interpolate(progress, [0, 1], [0, 1], {easing: Easing.inOut(Easing.cubic)});
  const counterValue = counter.value * shown;
  const lastIdx = Math.min(points.length - 1, Math.floor(shown * (points.length - 1) + 0.0001));
  const head = pts[lastIdx];
  const title = {fontFamily: s.bodyFont, fontWeight: s.bodyWeight, fill: s.text};

  return (
    <g>
      <path d={handRect(box.x, box.y, box.w, box.h, s.wobble * 1.5, 41)} fill={s.panel} stroke={s.ink} strokeWidth={s.detailW * 0.7} strokeLinejoin="round" />
      <text x={box.x + pad.l} y={box.y + 58} fontSize={30} {...title} opacity={0.85}>
        {label}
      </text>
      {/* counter: accent reserved for figures */}
      <text x={box.x + pad.l} y={box.y + 140} fontSize={84} fontFamily={s.titleFont} fontWeight={s.titleWeight} fill={s.accent} data-fact={counter.fact}>
        {formatValue(counterValue, unit)}
      </text>
      {[0.25, 0.5, 0.75, 1].map((k) => (
        <line key={k} x1={gx} x2={gx + gw} y1={gy + gh - gh * k} y2={gy + gh - gh * k} stroke={s.chartGrid} strokeWidth={2} strokeDasharray="4 10" />
      ))}
      <path d={smoothOpen([[gx, gy + gh], [gx + gw / 3, gy + gh + s.wobble], [gx + (2 * gw) / 3, gy + gh - s.wobble], [gx + gw, gy + gh]])} fill="none" stroke={s.ink} strokeWidth={s.detailW * 0.7} strokeLinecap="round" />
      <path d={d} fill="none" stroke={s.accent} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - shown)} />
      <circle cx={head[0]} cy={head[1]} r={14} fill={s.accent} stroke={s.ink} strokeWidth={4} data-fact={points[lastIdx].y.fact} />
      {points.map((p, i) => (
        <text key={p.x} x={pts[i][0]} y={gy + gh + 46} fontSize={26} textAnchor="middle" {...title} opacity={0.8}>
          {p.x}
        </text>
      ))}
      <text x={box.x + box.w - pad.r} y={box.y + box.h - 18} fontSize={20} textAnchor="end" {...title} opacity={0.6}>
        {source}
      </text>
    </g>
  );
};
