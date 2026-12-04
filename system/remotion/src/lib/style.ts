// Style tokens: one object per candidate direction (style session, D-32).
// The chosen direction becomes the channel base; each video adapts it (D-20, D-22).
import {createContext, useContext} from 'react';

export type Style = {
  id: 'A' | 'B' | 'C';
  name: string;
  // line grammar
  ink: string; // line colour
  lineW: number; // main outline width at 1080p, px
  detailW: number; // inner details (arms, features)
  wobble: number; // hand irregularity in px (0 = clean vector)
  misreg: [number, number]; // print offset of fills vs lines (0,0 = none)
  // palette
  wall: string;
  wallShade: string;
  floor: string;
  floorShade: string;
  prop: string; // furniture
  propShade: string;
  window: string;
  light: string | null; // warm cone colour, null = flat daylight
  shadow: string; // cast shadow under characters
  face: string;
  faceShade: string;
  wardrobe: string; // demo character clothing
  wardrobeShade: string;
  hair: string;
  // accent reserved for figures (bible §6, money_colour)
  accent: string;
  onAccent: string; // text colour on an accent fill
  chartGrid: string;
  // type
  titleFont: string;
  titleWeight: number;
  titleCase: 'none' | 'uppercase';
  bodyFont: string;
  bodyWeight: number;
  text: string; // body text colour on the background
  panel: string; // card behind title / data
};

export const STYLES: Record<Style['id'], Style> = {
  // A — "Lamp": dark workshop, warm cone light, brown hand line, amber figures
  A: {
    id: 'A',
    name: 'Lamp',
    ink: '#2b1a12',
    lineW: 9,
    detailW: 7,
    wobble: 2.2,
    misreg: [0, 0],
    wall: '#243238',
    wallShade: '#1a2428',
    floor: '#3a3430',
    floorShade: '#2a2522',
    prop: '#6b4a33',
    propShade: '#4f3524',
    window: '#2f4a55',
    light: '#ffd9a0',
    shadow: '#141b1e',
    face: '#fbf7f0',
    faceShade: '#cfc3b3',
    wardrobe: '#4f7f73',
    wardrobeShade: '#3a6157',
    hair: '#3a2418',
    accent: '#ffb627',
    onAccent: '#1b1208',
    chartGrid: '#5b6b70',
    titleFont: 'Archivo Black',
    titleWeight: 400,
    titleCase: 'uppercase',
    bodyFont: 'Inter',
    bodyWeight: 500,
    text: '#f3ede4',
    panel: 'rgba(16,22,25,0.72)',
  },
  // B — "Daylight": cool grey-blue, clean black vector line (cast v2), signal-orange figures
  B: {
    id: 'B',
    name: 'Daylight',
    ink: '#141414',
    lineW: 10,
    detailW: 8,
    wobble: 0,
    misreg: [0, 0],
    wall: '#c9d4d8',
    wallShade: '#b3c1c6',
    floor: '#e6ebec',
    floorShade: '#d2dadc',
    prop: '#ffffff',
    propShade: '#dfe5e7',
    window: '#eef4f6',
    light: null,
    shadow: '#9eabb0',
    face: '#ffffff',
    faceShade: '#c4c4c4',
    wardrobe: '#5b6cff',
    wardrobeShade: '#4352d6',
    hair: '#2a1d16',
    accent: '#e84a10',
    onAccent: '#ffffff',
    chartGrid: '#9aa9ae',
    titleFont: 'Bricolage Grotesque',
    titleWeight: 800,
    titleCase: 'none',
    bodyFont: 'Atkinson Hyperlegible',
    bodyWeight: 700,
    text: '#141414',
    panel: 'rgba(255,255,255,0.85)',
  },
  // C — "Print": sage paper, thin charcoal line, offset fills like a two-pass print, cobalt figures
  C: {
    id: 'C',
    name: 'Print',
    ink: '#262626',
    lineW: 6,
    detailW: 5,
    wobble: 1.2,
    misreg: [7, 5],
    wall: '#d7dfcf',
    wallShade: '#c3cdb9',
    floor: '#e9d9c4',
    floorShade: '#d8c2a6',
    prop: '#d9774e',
    propShade: '#b85f3a',
    window: '#f2f0e6',
    light: null,
    shadow: '#b9c2ac',
    face: '#fffdf6',
    faceShade: '#e6dccb',
    wardrobe: '#e2b43c',
    wardrobeShade: '#c79a26',
    hair: '#3b2f2a',
    accent: '#2c5bff',
    onAccent: '#ffffff',
    chartGrid: '#9aa58e',
    titleFont: 'Fraunces',
    titleWeight: 900,
    titleCase: 'none',
    bodyFont: 'Work Sans',
    bodyWeight: 600,
    text: '#262626',
    panel: 'rgba(255,253,246,0.9)',
  },
};

export const StyleCtx = createContext<Style>(STYLES.B);
export const useStyle = () => useContext(StyleCtx);
