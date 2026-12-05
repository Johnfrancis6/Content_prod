// Per-video look (Franco's visual session, D-43): a direction (A Lamp, B Daylight, C Print, or a mix)
// applied section by section from colour_script.json. The boards' styles (lib/style.ts) stay the starting
// points (D-20); this file only tints them with each section's key and light.
import {STYLES, Style} from './style';

export type LookOption = 'A' | 'AB' | 'C';
export type SectionPalette = {key: string; accent: string; light: string; mood: string; day: boolean};

export const LOOK_NAMES: Record<LookOption, string> = {
  A: 'Lamp everywhere',
  AB: 'Lamp, then daylight',
  C: 'Print everywhere',
};

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const toHex = (v: number[]) => '#' + v.map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('');
// mix(a, b, k): k = 0 → a, k = 1 → b
export const mix = (a: string, b: string, k: number) => {
  const A = hex(a);
  const B = hex(b);
  return toHex(A.map((x, i) => x + (B[i] - x) * k));
};

const DARK_PANEL = 'rgba(16,22,25,0.78)';

export const lookStyle = (option: LookOption, p: SectionPalette, money: string): Style => {
  if (option === 'C') {
    const s = STYLES.C;
    return {...s, wall: mix(s.wall, p.key, 0.28), wallShade: mix(s.wallShade, p.key, 0.36), floor: mix(s.floor, p.key, 0.12)};
  }
  if (option === 'AB' && p.day) {
    // daylight sections: B's clean black line and pale walls, figures stay amber on a dark panel
    const s = STYLES.B;
    return {
      ...s, wall: mix(p.key, '#ffffff', 0.62), wallShade: mix(p.key, '#ffffff', 0.45), floor: mix(s.floor, p.key, 0.15),
      floorShade: mix(s.floorShade, p.key, 0.2), window: '#f7fbfc', titleFont: STYLES.A.titleFont, titleWeight: STYLES.A.titleWeight,
      accent: money, onAccent: STYLES.A.onAccent, panel: DARK_PANEL, text: STYLES.A.text,
    };
  }
  const s = STYLES.A;
  return {
    ...s, wall: p.key, wallShade: mix(p.key, '#000000', 0.25), floor: mix(s.floor, p.key, 0.35), floorShade: mix(s.floorShade, p.key, 0.3),
    window: mix(p.key, '#ffffff', 0.15), light: p.accent, accent: money,
  };
};
