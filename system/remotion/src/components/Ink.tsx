import React from 'react';
import {useStyle} from '../lib/style';

// One drawn shape: fill and line follow the style's grammar.
// With misregistration (style C) the fill is offset from the line, like a two-pass print.
export const Ink: React.FC<{d: string; fill?: string; line?: boolean; w?: number; opacity?: number; cap?: 'round' | 'butt'}> = ({
  d,
  fill,
  line = true,
  w,
  opacity = 1,
  cap = 'round',
}) => {
  const s = useStyle();
  const [dx, dy] = s.misreg;
  return (
    <g opacity={opacity}>
      {fill && <path d={d} fill={fill} transform={dx || dy ? `translate(${dx} ${dy})` : undefined} />}
      {line && <path d={d} fill="none" stroke={s.ink} strokeWidth={w ?? s.lineW} strokeLinecap={cap} strokeLinejoin="round" />}
    </g>
  );
};
