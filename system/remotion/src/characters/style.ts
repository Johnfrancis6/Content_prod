// Whose Dime character base v3 (session 14, Franco's pick 2026-12-14): the "sticker" grammar.
// Round head, thick dark outline, flat bright fills, stick limbs, mitten hands, no shading but darker lapels.
// One character = 400 × 600 local units, feet at FEET; every part is drawn in these units.
export const BASE_VERSION = '2.1'; // keep equal to characters.json "version" (2.1 = look 'sticker3' from 006, D-116; 2.0 = look 'sticker2' for 005, D-114; 003–004 drew with 1.2, look 'sticker')
export const INK = '#161616';
export const LW = 9; // head and body outline
export const LIMB = 7.5; // arms and legs
export const FEET: [number, number] = [200, 552];
export const NECK: [number, number] = [200, 282]; // head pivot
export const SHOULDER = {L: [150, 302] as [number, number], R: [252, 302] as [number, number]};
export const HIP = {L: [176, 446] as [number, number], R: [224, 446] as [number, number]};
export const ARM = {upper: 62, fore: 58};
export const LEG = 106;
export const FACE = {cx: 193, eyeY: 177, eyeGap: 43, mouthY: 228};

export const SKIN = {
  porcelain: '#f8dcc4', light: '#f3c9a2', peach: '#f0c6a4', tan: '#e7b48b', olive: '#d2a06c',
  brown: '#c68a5d', deep: '#8b4a2b', ebony: '#5e3320',
};
export const HAIR = {black: '#161616', brown: '#6b3b1f', dark: '#4a2e1a', blonde: '#f4d35e', red: '#c8552d', grey: '#a3a8ae', white: '#eeeeee'};

// darker shade of a hex colour (lapels, pockets, hood)
export const shade = (c: string, f = 0.75) => {
  const n = parseInt(c.slice(1), 16);
  const r = Math.round((n >> 16) * f), g = Math.round(((n >> 8) & 255) * f), b = Math.round((n & 255) * f);
  return `rgb(${r},${g},${b})`;
};
