import React from 'react';
import {useStyle} from '../lib/style';
import {ellipsePath, smoothClosed, rand} from '../lib/geom';

// Speech and thought bubbles: always white fill, black text (Franco, 2026-12-04).
// Text comes from the script line; no digits (PI1).
export const BUBBLE = {fill: '#ffffff', text: '#000000'};

export const Bubble: React.FC<{kind: 'speech' | 'thought'; x: number; y: number; w: number; h: number; tail: [number, number]; text: string; size?: number; opacity?: number}> = ({kind, x, y, w, h, tail, text, size = 38, opacity = 1}) => {
  const s = useStyle();
  const W = Math.max(s.wobble, 1.5);
  const cx = x + w / 2;
  const cy = y + h / 2;
  const line = {stroke: '#000', strokeWidth: s.detailW, strokeLinejoin: 'round' as const};
  let body: React.ReactNode;
  if (kind === 'speech') {
    const [tx, ty] = tail;
    const a = Math.atan2(ty - cy, tx - cx);
    const n = 40;
    const pts: [number, number][] = [];
    for (let k = 0; k < n; k++) {
      const t = (k / n) * Math.PI * 2;
      pts.push([cx + (w / 2) * Math.cos(t) + (rand(k + 3) - 0.5) * W, cy + (h / 2) * Math.sin(t) + (rand(k + 9) - 0.5) * W]);
    }
    const d = smoothClosed(pts);
    const b1 = [cx + (w / 2) * 0.86 * Math.cos(a - 0.18), cy + (h / 2) * 0.86 * Math.sin(a - 0.18)];
    const b2 = [cx + (w / 2) * 0.86 * Math.cos(a + 0.18), cy + (h / 2) * 0.86 * Math.sin(a + 0.18)];
    const tailD = `M ${b1[0]} ${b1[1]} Q ${(b1[0] + tx) / 2} ${(b1[1] + ty) / 2 - 10} ${tx} ${ty} Q ${(b2[0] + tx) / 2} ${(b2[1] + ty) / 2} ${b2[0]} ${b2[1]} Z`;
    body = (
      <>
        <path d={tailD} fill={BUBBLE.fill} {...line} />
        <path d={d} fill={BUBBLE.fill} {...line} />
        <path d={tailD} fill={BUBBLE.fill} stroke="none" transform="translate(0 -6)" />
      </>
    );
  } else {
    const puffs = 11;
    const pts: [number, number][] = [];
    for (let k = 0; k < puffs; k++) {
      const t = (k / puffs) * Math.PI * 2;
      pts.push([cx + (w / 2) * Math.cos(t), cy + (h / 2) * Math.sin(t)]);
    }
    const r = (Math.PI * (w + h)) / 2 / puffs * 0.62;
    const [tx, ty] = tail;
    body = (
      <>
        {pts.map(([px, py], i) => <path key={i} d={ellipsePath(px, py, r, r * 0.85, W * 0.5, i + 5)} fill={BUBBLE.fill} {...line} />)}
        <ellipse cx={cx} cy={cy} rx={w / 2} ry={h / 2} fill={BUBBLE.fill} />
        {[0.45, 0.7, 0.9].map((k, i) => (
          <path key={k} d={ellipsePath(cx + (tx - cx) * k, cy + h / 2 * 0.8 + (ty - cy - h / 2 * 0.8) * k, 16 - i * 4, 13 - i * 3, 0.8, i)} fill={BUBBLE.fill} {...line} />
        ))}
      </>
    );
  }
  return (
    <g opacity={opacity}>
      {body}
      <text x={cx} y={cy + size * 0.35} textAnchor="middle" fontSize={size} fontFamily={s.bodyFont} fontWeight={700} fill={BUBBLE.text}>
        {text}
      </text>
    </g>
  );
};
