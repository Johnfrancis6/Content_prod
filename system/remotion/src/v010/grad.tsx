// Sky gradient that keeps its last colour below, so that no background strip shows at the horizon.
import React from 'react';
export const Grad: React.FC<{id: string; a: string; b: string; y?: number; h?: number}> = ({id, a, b, y = -900, h = 1700}) => <><defs><linearGradient id={`g10${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs><rect x={-900} y={y + h - 2} width={3800} height={2600} fill={b} /><rect x={-900} y={y} width={3800} height={h} fill={`url(#g10${id})`} /></>;
