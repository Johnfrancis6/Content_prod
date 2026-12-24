// Name badge on the jacket (D-119, Franco 2026-12-23, from 006): every named real person wears one, so the camera can
// zoom on it to say who this is ("It was Sam Altman"). Front view only; the name stays readable when the figure is flipped.
import React from 'react';
import {FEET, INK} from './style';
import {lw} from './parts';
import {cariOf} from './caricature';
import {CharacterDef} from './types';
import type {Cam} from '../camera/camera';

export const BADGE = {cx: 229, cy: 374, w: 58, h: 36}; // local units, on the chest, viewer's right
const FONT = "'Shantell Sans', sans-serif";
/** `gleam` 0…1: a light sweep across the plate while the camera arrives. */
export const NameBadge: React.FC<{def: CharacterDef; flip: boolean; gleam?: number}> = ({def, flip, gleam}) => {
  const words = def.name.split(' '), last = words[words.length - 1], first = words.slice(0, -1).join(' ');
  const {w, h} = BADGE, fit = (s: string, max: number) => Math.min(max, ((w - 9) / Math.max(1, s.length)) * 1.42);
  const id = `wd-badge-${def.id.replace(/[^a-z0-9]/gi, '')}`;
  return (
    <g transform={`translate(${BADGE.cx} ${BADGE.cy}) rotate(${flip ? 3 : -3}) scale(${flip ? -1 : 1} 1)`}>
      <rect x={-5} y={-h / 2 - 5} width={10} height={8} rx={2} fill="#c9ced4" stroke={INK} style={{strokeWidth: lw(2.5)}} />
      <clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#ffffff" />
        <rect x={-w / 2} y={-h / 2} width={w} height={7} fill={def.accent ?? def.outfit.tie ?? '#c1121f'} />
        {first && <text x={0} y={0.5} textAnchor="middle" fontFamily={FONT} fontWeight={500} fontSize={fit(first, 8.5)} fill="#444">{first}</text>}
        <text x={0} y={first ? 13.5 : 12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={fit(last, first ? 13.5 : 24)} fill={INK}>{last.toUpperCase()}</text>
        {gleam !== undefined && gleam > 0 && gleam < 1 && <path d={`M${-w / 2 - 26 + gleam * (w + 40)} ${-h / 2} h9 l-10 ${h} h-9Z`} fill="#fff6c9" opacity={0.85} />}
      </g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill="none" stroke={INK} style={{strokeWidth: lw(4)}} />
    </g>
  );
};
/** Camera on the badge of a character standing at feet (x, y) with scale s: the plate fills `fill` of the width. */
export const badgeCam = (def: CharacterDef, x: number, y: number, s = 1, flip = false, fill = 0.5): Cam => {
  const k = s * (cariOf(def).figure ?? 1);
  return {x: x + (flip ? -1 : 1) * (BADGE.cx - FEET[0]) * k, y: y + (BADGE.cy - FEET[1]) * k, zoom: (1920 * fill) / (BADGE.w * k)};
};
