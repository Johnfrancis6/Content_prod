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

// ---------- look v2 (session 12, D-84 Q12; L3 F4.1) ----------
// 001 stays on v1 (reference). New videos default to v2: Lamp backgrounds never fall under LAMP_FLOOR luma
// (≈ 40/255 after the night overlays), a brighter lamp cone and lighter night overlays.
export const LOOK_V2_DEFAULT = true;
export const LAMP_FLOOR = 58; // luma 0–255 of the wall before overlays; the overlays below keep the frame ≥ ~40
export const V2 = {vignette: 0.32, darkMax: 0.12, lampMin: 0.55, deform: 11};
export const V1 = {vignette: 0.55, darkMax: 0.32, lampMin: 0, deform: 0};
export const luma = (c: string) => {
  const [r, g, b] = hex(c);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
// raise a colour to a minimum luma, keeping its hue (mix towards a warm light grey)
export const lift = (c: string, min: number) => {
  const l = luma(c);
  if (l >= min) return c;
  const target = '#d8cbb8';
  const k = (min - l) / (luma(target) - l);
  return mix(c, target, Math.min(1, k));
};

export const lookStyle = (option: LookOption, p: SectionPalette, money: string, v2 = false): Style => {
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
  const key = v2 ? lift(p.key, LAMP_FLOOR) : p.key;
  const L = (c: string, k: number) => (v2 ? lift(c, LAMP_FLOOR * k) : c);
  return {
    ...s, wall: key, wallShade: L(mix(key, '#000000', 0.25), 0.8), floor: L(mix(s.floor, key, 0.35), 0.85), floorShade: L(mix(s.floorShade, key, 0.3), 0.7),
    window: mix(key, '#ffffff', 0.15), light: v2 ? mix(p.accent, '#fff3d6', 0.35) : p.accent, accent: money,
  };
};
